import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketingHeader from "@/components/MarketingHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/site-url";
import { getEntityCatalogCards, ENTITY_HUB_PATH, type EntityCatalogKind } from "@/lib/entity-catalog";
import { breadcrumbListJsonLd, webPageJsonLd, socialMeta, INDEXABLE_ROBOTS } from "@/lib/seo";
import { readSiteContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { createDefaultBlock } from "@/lib/cms/blocks";
import { CmsPageView, findPublishedPage } from "@/components/cms/CmsEntityPage";
import { BlockRenderer } from "@/components/cms/BlockRenderer";
import { SupportingProseSection } from "@/components/marketing/SupportingProseSection";
import SpotlightGrid from "@/components/motion/SpotlightGrid";
import CategoryContact from "@/components/CategoryContact";
import { categoryFromPath } from "@/lib/contact-topics";

type HubCard = Awaited<ReturnType<typeof getEntityCatalogCards>>[number];

/** Cards under a category heading when the catalogue has several categories, else one flat grid. */
function groupCards(items: HubCard[], kind: EntityCatalogKind): { label: string | null; items: HubCard[] }[] {
  const labels = new Set(items.map((i) => i.category).filter(Boolean));
  if (kind === "SERVICE" || labels.size < 2 || labels.size > 6) return [{ label: null, items }];
  const groups = new Map<string, HubCard[]>();
  for (const item of items) {
    const key = item.category ?? "Other";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return [...groups].map(([label, list]) => ({ label, items: list }));
}

export function makeHubPage(opts: {
  kind: EntityCatalogKind;
  title: string;
  /** `<title>` for the hub (defaults to `title`); make it descriptive, the h1 can stay short. */
  metaTitle?: string;
  description: string;
  eyebrow: string;
  /** Services / solutions: adds the "how we work" timeline and a closing CTA band after the grid. */
  showProcess?: boolean;
  /** Optional crawlable intro copy rendered between the hero and the grid. */
  prose?: { id: string; eyebrow: string; heading: string; paragraphs: string[] };
}) {
  async function generateMetadata(): Promise<Metadata> {
    const siteUrl = (await getSiteUrl()).replace(/\/$/, "");
    const path = ENTITY_HUB_PATH[opts.kind];
    // A published CMS page at the hub path (Admin → CMS → Pages) owns the SEO metadata too.
    const cms = await findPublishedPage(path, { tolerateDbError: true });
    if (cms) return buildPageMetadata(cms, siteUrl, (await readSiteContent()).siteName);
    return {
      title: opts.metaTitle ?? opts.title,
      description: opts.description,
      alternates: { canonical: `${siteUrl}${path}` },
      robots: INDEXABLE_ROBOTS,
      ...socialMeta({ title: `${opts.title} | Torq Studio`, description: opts.description, url: `${siteUrl}${path}` }),
    };
  }

  async function Page() {
    const cms = await findPublishedPage(ENTITY_HUB_PATH[opts.kind], { tolerateDbError: true });
    if (cms) return <CmsPageView page={cms} showRelated={false} />;

    const [siteUrl, items] = await Promise.all([getSiteUrl(), getEntityCatalogCards(opts.kind)]);
    const prefix = ENTITY_HUB_PATH[opts.kind];
    const groups = groupCards(items, opts.kind);
    const closing = opts.showProcess
      ? [createDefaultBlock("process"), { ...createDefaultBlock("cta"), heading: `Ready to talk about your ${opts.title.toLowerCase()} needs?` }]
      : [];

    return (
      <div className="min-h-screen bg-background">
        <JsonLd data={breadcrumbListJsonLd(siteUrl, [{ name: "Home", path: "/" }, { name: opts.title, path: prefix }])} />
        <JsonLd data={webPageJsonLd({ siteUrl, path: prefix, name: `${opts.title} | Torq Studio`, description: opts.description })} />
        <MarketingHeader />
        <main id="main-content">
          <section className="hero-band hero-grid">
            <div className="relative z-10 mx-auto grid w-full max-w-[1280px] gap-10 px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:grid-cols-12 lg:px-8 lg:pb-20 lg:pt-40">
              <div className="lg:col-span-8">
                <p className="mono-eyebrow text-white/55">{opts.eyebrow}</p>
                <h1 className="display-xxl mt-5 max-w-[18ch] text-white">{opts.title}</h1>
                <p className="mt-6 max-w-2xl text-[17px] leading-[1.5] text-white/70">{opts.description}</p>
              </div>
              {opts.showProcess ? (
                <div className="flex flex-col items-start justify-end gap-3 lg:col-span-4 lg:items-end">
                  <Link href="/contact" className="btn-base btn-mint btn-shine">
                    Book a free consultation <span aria-hidden>→</span>
                  </Link>
                  <Link href="/case-studies" className="btn-base btn-ghost-on-dark">
                    See case studies
                  </Link>
                </div>
              ) : null}
            </div>
          </section>

          {opts.prose ? <SupportingProseSection {...opts.prose} /> : null}

          <section className="band-light border-t border-hairline">
            <div className="mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-[80px]">
              {items.length === 0 ? (
                <p className="text-muted-foreground">
                  Hub pages will appear after CMS entities are seeded and published.
                </p>
              ) : (
                groups.map((group, gi) => (
                  <div key={group.label ?? "all"} className={gi > 0 ? "mt-14" : undefined}>
                    {group.label ? (
                      <p className="mono-eyebrow flex items-center gap-3 text-muted-foreground">
                        <span className="h-px w-8 bg-foreground/30" aria-hidden /> {group.label}
                      </p>
                    ) : null}
                    <SpotlightGrid className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${group.label ? "mt-6" : ""}`}>
                      {group.items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`${prefix}/${item.slug}`}
                            className="card-flat card-hover spotlight-card group flex h-full flex-col"
                          >
                            <div className="flex items-center justify-between">
                              <p className="mono-eyebrow text-muted-foreground">{item.category ?? opts.kind}</p>
                              {item.icon ? (
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-hairline bg-background">
                                  <Image src={item.icon} alt="" width={20} height={20} className="opacity-80" unoptimized />
                                </span>
                              ) : null}
                            </div>
                            <h2 className="display-md mt-6 text-foreground">{item.title}</h2>
                            {item.description ? (
                              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                                {item.description}
                              </p>
                            ) : null}
                            <span className="mono-button mt-6 inline-flex items-center gap-1 border-t border-hairline pt-4 text-foreground transition-transform group-hover:translate-x-0.5">
                              EXPLORE →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </SpotlightGrid>
                  </div>
                ))
              )}
            </div>
          </section>
          {closing.length ? <BlockRenderer blocks={closing} variant="service" /> : null}
          <CategoryContact category={categoryFromPath(prefix) ?? "solutions"} path={prefix} />
        </main>
        <Footer />
      </div>
    );
  }

  return { generateMetadata, Page };
}
