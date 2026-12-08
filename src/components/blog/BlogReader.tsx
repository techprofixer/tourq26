import type { ReactNode } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/content";
import type { CmsBlock } from "@/lib/cms/blocks";
import { sanitizeBlogHtml } from "@/lib/blog-sanitize";
import { addHeadingIds, splitReaderBlocks, uniqueId, type TocItem } from "@/lib/blog-reader";
import { authorInitials, formatBlogDate } from "@/lib/blog-display";
import { ServiceSectionNav } from "@/components/marketing/ServiceSectionNav";
import { BlockRenderer } from "@/components/cms/BlockRenderer";
import Faq from "@/components/Faq";

const looksLikeHtml = (v: string) => /<\/?[a-z][\s\S]*>/i.test(v);

function KeyTakeaways({ block }: { block: Extract<CmsBlock, { type: "summary" }> }) {
  return (
    <section
      aria-labelledby={`${block.id}-heading`}
      data-speakable="summary"
      className="rounded-[var(--radius-md)] border border-hairline bg-[var(--app-muted)] p-5 sm:p-7"
    >
      <h2 id={`${block.id}-heading`} className="mono-eyebrow flex items-center gap-3 text-muted-foreground">
        <span className="h-2 w-2 rounded-full bg-[var(--brand-mint)]" aria-hidden />
        {(block.heading || "In short").toUpperCase()}
      </h2>
      <ul className="mt-4 space-y-3 text-[16.5px] leading-[1.6] text-foreground">
        {block.items.map((item, i) => (
          <li key={`${block.id}-${i}`} className="flex gap-3">
            <span className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/35" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Feature cards as a scannable list: long descriptions read badly in narrow multi-column cards. */
function AtAGlance({ block, id }: { block: Extract<CmsBlock, { type: "featureGrid" }>; id: string }) {
  return (
    <section id={id} className="reader-section scroll-mt-28">
      {block.heading ? <h2 className="reader-h2">{block.heading}</h2> : null}
      <ul className="mt-5 divide-y divide-[var(--app-border)] rounded-[var(--radius-md)] border border-hairline">
        {block.items.map((item, i) => (
          <li key={i} className="flex gap-4 p-4 sm:p-5">
            <span className="mono-label flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/15 text-foreground">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="text-[16.5px] font-medium text-foreground">{item.title}</p>
              <p className="mt-1 text-[15.5px] leading-[1.6] text-muted-foreground">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function InlineCta({ block }: { block: Extract<CmsBlock, { type: "cta" }> }) {
  return (
    <aside className="hero-band relative overflow-hidden rounded-[var(--radius-md)] p-7 sm:p-9" aria-label="Next step">
      <div className="relative z-10">
        {block.eyebrow ? <p className="mono-eyebrow text-white/55">{block.eyebrow}</p> : null}
        <h2 className="display-md mt-3 max-w-[26ch] text-balance text-white">{block.heading}</h2>
        {block.body ? (
          looksLikeHtml(block.body) ? (
            <div
              className="blog-article mt-3 max-w-xl text-[15.5px] [&_*]:!text-white/70"
              dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(block.body) }}
            />
          ) : (
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-white/70">{block.body}</p>
          )
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {block.primaryCtaLabel && block.primaryCtaHref ? (
            <Link href={block.primaryCtaHref} className="btn-base btn-mint">
              {block.primaryCtaLabel} <span aria-hidden>→</span>
            </Link>
          ) : null}
          {block.secondaryCtaLabel && block.secondaryCtaHref ? (
            <Link href={block.secondaryCtaHref} className="btn-base btn-ghost-on-dark">
              {block.secondaryCtaLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { label: "Email", href: `mailto:?subject=${t}&body=${u}` },
  ];
  return (
    <div>
      <p className="mono-eyebrow text-muted-foreground">SHARE</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="mono-label inline-flex rounded-full border border-hairline px-3 py-1.5 text-foreground transition-colors hover:border-foreground"
            >
              {l.label.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The blog reading experience, in one continuous column:
 *   key takeaways → intro/body → sections (feature list, inline CTA) → author → FAQ.
 * Left: sticky "In this article" index. Right (wide screens): share + related reading.
 * Every heading gets an anchor so the index and shared links land on the right spot.
 */
export function BlogReader({
  post,
  authorLabel,
  postUrl,
  rail,
}: {
  post: BlogPost;
  authorLabel: string;
  postUrl: string;
  rail?: ReactNode;
}) {
  const taken = new Set<string>();
  const parts = splitReaderBlocks(post.blocks ?? []);

  const body = addHeadingIds(sanitizeBlogHtml(post.body || ""), taken);
  const toc: TocItem[] = [...body.toc];

  const flow = parts.flow.map((block) => {
    if (block.type === "contentSection") {
      const html = addHeadingIds(sanitizeBlogHtml(block.bodyHtml), taken);
      const heading = block.heading?.trim() && !/^section heading$/i.test(block.heading.trim()) ? block.heading.trim() : "";
      const id = heading ? uniqueId(heading, taken) : undefined;
      if (id) toc.push({ id, heading });
      return { block, id, heading, html: html.html };
    }
    if (block.type === "featureGrid") {
      const id = block.heading ? uniqueId(block.heading, taken) : uniqueId(`${block.id}-glance`, taken);
      if (block.heading) toc.push({ id, heading: block.heading });
      return { block, id, heading: block.heading ?? "", html: "" };
    }
    return { block, id: undefined, heading: "", html: "" };
  });

  const faqId = parts.faq ? `faq-${parts.faq.id}` : null;
  if (parts.faq && faqId) toc.push({ id: faqId, heading: parts.faq.heading || "Frequently asked questions" });

  const showToc = toc.length >= 3;
  const updated = post.dateUpdated && post.dateUpdated.slice(0, 10) !== post.date ? post.dateUpdated : null;

  return (
    <>
      <section className="band-light border-t border-hairline">
        <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div
            className={`grid gap-10 lg:gap-12 ${
              showToc ? "lg:grid-cols-[210px_minmax(0,1fr)]" : ""
            } ${rail ? "xl:grid-cols-[210px_minmax(0,720px)_minmax(0,1fr)]" : ""}`}
          >
            {showToc ? (
              <aside>
                <ServiceSectionNav sections={toc} />
                <details className="rounded-[var(--radius-sm)] border border-hairline p-4 lg:hidden">
                  <summary className="mono-eyebrow cursor-pointer text-muted-foreground">IN THIS ARTICLE</summary>
                  <ol className="mt-3 space-y-2 text-[15px]">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="text-foreground underline-offset-4 hover:underline">
                          {t.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              </aside>
            ) : null}

            <div className="min-w-0 max-w-[720px] space-y-10">
              {parts.summary ? <KeyTakeaways block={parts.summary} /> : null}

              {body.html.trim() ? (
                <div className="blog-article reader-prose" dangerouslySetInnerHTML={{ __html: body.html }} />
              ) : null}

              {flow.map(({ block, id, heading, html }) => {
                if (block.type === "contentSection") {
                  return (
                    <section key={block.id} id={id} className="reader-section scroll-mt-28">
                      {heading ? <h2 className="reader-h2">{heading}</h2> : null}
                      <div className="blog-article reader-prose" dangerouslySetInnerHTML={{ __html: html }} />
                    </section>
                  );
                }
                if (block.type === "featureGrid" && id) return <AtAGlance key={block.id} block={block} id={id} />;
                if (block.type === "cta") return <InlineCta key={block.id} block={block} />;
                return null;
              })}

              <footer className="flex flex-wrap items-center justify-between gap-6 border-t border-hairline pt-8">
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-hairline bg-[var(--app-muted)] font-display text-[14px] font-medium text-foreground"
                    aria-hidden
                  >
                    {authorInitials(authorLabel)}
                  </div>
                  <div>
                    <p className="mono-label text-muted-foreground">WRITTEN BY</p>
                    <p className="text-[15.5px] font-medium text-foreground">{authorLabel}</p>
                    <p className="text-[13.5px] text-muted-foreground">
                      Published {formatBlogDate(post.date)}
                      {updated ? ` · Updated ${formatBlogDate(updated)}` : ""}
                    </p>
                  </div>
                </div>
                <ShareLinks url={postUrl} title={post.title} />
              </footer>
            </div>

            {rail ? <aside className="hidden xl:block">{rail}</aside> : null}
          </div>
        </div>
      </section>

      {parts.faq ? (
        <Faq
          id={faqId ?? "faq"}
          groupName={`faq-${parts.faq.id}`}
          heading={parts.faq.heading ?? "Frequently asked questions"}
          intro="Quick answers to what readers ask next."
          items={parts.faq.items}
          openFirst
        />
      ) : null}

      {parts.other.length > 0 ? <BlockRenderer blocks={parts.other} /> : null}
    </>
  );
}
