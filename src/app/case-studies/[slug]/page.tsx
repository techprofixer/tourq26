import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarketingHeader from "@/components/MarketingHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { readCaseStudies, getCaseStudyBySlug } from "@/lib/case-studies-content";
import { readSiteContent } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";
import { breadcrumbListJsonLd, caseStudyArticleJsonLd, INDEXABLE_ROBOTS, seoTitle, fitDescription } from "@/lib/seo";
import { sanitizeBlogHtml } from "@/lib/blog-sanitize";
import { RelatedContentSection } from "@/components/marketing/RelatedContentSection";
import { getRelatedContentGroups } from "@/lib/related-links";
import { formatLongDate } from "@/lib/date-format";
import CategoryContact from "@/components/CategoryContact";

// Safety net: on-demand revalidation covers CMS/site-setting edits, but this bounds
// staleness to an hour even if a revalidatePath call is ever missed.
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const caseStudies = await readCaseStudies();
    return caseStudies.map((c) => ({ slug: c.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) return { title: "Case study not found", robots: { index: false, follow: false } };
  const site = await readSiteContent();
  const metaTitle = study.seoTitle?.trim() || study.title;
  const baseUrl = site.siteUrl.replace(/\/$/, "");
  const ogImage = `/case-studies/${study.slug}/opengraph-image`;
  return {
    title: seoTitle(metaTitle, site.siteName),
    description: fitDescription(study.description),
    alternates: { canonical: `${baseUrl}/case-studies/${study.slug}` },
    openGraph: {
      title: `${metaTitle} | Torq Studio`,
      description: study.description,
      url: `${baseUrl}/case-studies/${study.slug}`,
      type: "article",
      publishedTime: study.date,
      images: [{ url: ogImage, width: 1200, height: 630, alt: metaTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: study.description,
      images: [ogImage],
      ...(site.twitterSite
        ? { site: `@${site.twitterSite}`, creator: `@${site.twitterSite}` }
        : {}),
    },
    robots: INDEXABLE_ROBOTS,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) notFound();

  const [site, siteUrl, relatedGroups] = await Promise.all([
    readSiteContent(),
    getSiteUrl(),
    getRelatedContentGroups({ path: `/case-studies/${study.slug}`, caseStudySlug: study.slug }),
  ]);
  const articleLd = caseStudyArticleJsonLd({
    siteUrl,
    slug: study.slug,
    headline: study.title,
    description: study.description,
    datePublished: study.date,
    siteName: site.siteName,
    illustrative: study.illustrative,
    // Only verified engagements put their figures into structured data / speakable answers.
    result: study.illustrative
      ? undefined
      : `${study.metricLabel}: ${study.metric}. ${study.outcome}`.replace(/\s+/g, " ").trim(),
  });
  const breadcrumbLd = breadcrumbListJsonLd(siteUrl, [
    { name: "Home", path: "/" },
    { name: "Case studies", path: "/case-studies" },
    { name: study.title, path: `/case-studies/${study.slug}` },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd} />
      <MarketingHeader />
      <main id="main-content">
        <section className="hero-band hero-grid">
          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-32 pb-14 sm:px-6 sm:pt-36 sm:pb-16 lg:px-8 lg:pt-40 lg:pb-[72px]">
            <Link
              href="/case-studies"
              className="mono-button inline-flex items-center gap-1 text-white/65 transition-colors hover:text-white"
            >
              ← ALL CASE STUDIES
            </Link>
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <p className="mono-eyebrow flex flex-wrap items-center gap-3 text-white/55">
                  <span>
                    {study.industry.toUpperCase()} · {study.client.toUpperCase()}
                  </span>
                  {study.illustrative ? (
                    <span className="rounded-full border border-white/25 px-2 py-0.5 text-white/75">ILLUSTRATIVE</span>
                  ) : null}
                </p>
                <h1 className="display-xxl mt-5 text-white">{study.title}</h1>
                <p className="mt-6 max-w-2xl text-[17px] leading-[1.5] text-white/70">{study.description}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="#contact" className="btn-base btn-mint btn-shine">
                    Discuss a similar project <span aria-hidden>→</span>
                  </Link>
                  <Link href="/services" className="btn-base btn-ghost-on-dark">
                    Explore services
                  </Link>
                </div>
              </div>
              <aside className="rounded-[var(--radius-md)] border border-white/12 bg-white/[0.07] p-6 backdrop-blur-xl sm:p-8 lg:col-span-5">
                <p className="mono-eyebrow text-white/55">
                  {study.illustrative ? "ILLUSTRATIVE RESULT" : "HEADLINE RESULT"}
                </p>
                <p className="stat-number mt-3 text-[56px] leading-none text-white sm:text-[72px]">{study.metric}</p>
                <p className="mono-label mt-3 text-white/65">{study.metricLabel.toUpperCase()}</p>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {study.services.map((svc) => (
                    <span
                      key={svc}
                      className="mono-label rounded-[var(--radius-xs)] border border-white/15 px-2 py-1 text-white/75"
                    >
                      {svc.toUpperCase()}
                    </span>
                  ))}
                </div>
                <p className="mono-label mt-5 text-white/50">
                  <time dateTime={study.date}>{formatLongDate(study.date).toUpperCase()}</time> ·{" "}
                  {study.readTime.toUpperCase()}
                </p>
              </aside>
            </div>
          </div>
        </section>

        {study.illustrative ? (
          <section className="border-t border-hairline bg-[var(--app-muted)]">
            <p className="mx-auto w-full max-w-[1280px] px-4 py-4 text-[14px] text-muted-foreground sm:px-6 lg:px-8">
              <strong className="text-foreground">Illustrative example.</strong> This story is a composite of patterns
              we see repeatedly. Its figures show the kind of outcome to expect, not a specific client&apos;s result.
            </p>
          </section>
        ) : null}

        <section className="band-light border-t border-hairline">
          <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
            <figure className="relative aspect-[21/9] w-full overflow-hidden rounded-[var(--radius-sm)] border border-hairline">
              <Image
                src={study.coverImage}
                alt={study.coverAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            </figure>
          </div>
        </section>

        <section className="border-t border-hairline bg-[var(--app-muted)]" aria-labelledby="cs-challenge">
          <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-[80px]">
            <p className="mono-eyebrow flex items-center gap-3 text-muted-foreground lg:col-span-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-[11px] text-white">01</span>
              THE CHALLENGE
            </p>
            <div className="lg:col-span-8">
              <h2 id="cs-challenge" className="sr-only">The challenge</h2>
              <p className="display-lg max-w-[34ch] text-balance text-foreground">{study.challenge}</p>
            </div>
          </div>
        </section>

        <section className="band-light border-t border-hairline" aria-labelledby="cs-approach">
          <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-[80px]">
            <div className="lg:col-span-4">
              <p className="mono-eyebrow flex items-center gap-3 text-muted-foreground lg:sticky lg:top-28">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 text-[11px] text-foreground">02</span>
                OUR APPROACH
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 id="cs-approach" className="sr-only">Our approach</h2>
              <article
                className="blog-article max-w-none lg:max-w-[680px]"
                dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(study.body) }}
              />
            </div>
          </div>
        </section>

        <section
          className="band-dark border-t border-[var(--brand-hairline-on-dark)]"
          aria-labelledby="cs-outcome"
          {...(study.illustrative ? {} : { "data-speakable": "summary" })}
        >
          <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-[80px]">
            <p className="mono-eyebrow flex items-center gap-3 text-white/55 lg:col-span-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-mint)] text-[11px] text-black">03</span>
              {study.illustrative ? "THE OUTCOME" : "KEY RESULTS"}
            </p>
            <div className="lg:col-span-8">
              <h2 id="cs-outcome" className="sr-only">Outcome</h2>
              <p className="stat-number text-[64px] leading-none text-white sm:text-[88px]">{study.metric}</p>
              <p className="mono-label mt-3 text-[var(--brand-mint)]">{study.metricLabel.toUpperCase()}</p>
              <p className="display-md mt-8 max-w-[40ch] text-white/90">{study.outcome}</p>
            </div>
          </div>
        </section>

        <RelatedContentSection groups={relatedGroups} />

        <div id="contact" className="scroll-mt-24">
          <CategoryContact category="case-studies" pageTitle={study.title} path={`/case-studies/${study.slug}`} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
