import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketingHeader from "@/components/MarketingHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { BlockRenderer, type BlockVariant } from "@/components/cms/BlockRenderer";
import { RelatedContentSection } from "@/components/marketing/RelatedContentSection";
import { ProofStrip } from "@/components/marketing/ProofStrip";
import { StickyMobileCta } from "@/components/marketing/StickyMobileCta";
import { getPublishedPageByPath, getPageBlocks } from "@/lib/cms/pages";
import { buildPageBreadcrumbs, buildPageJsonLd, buildPageMetadata } from "@/lib/cms/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { readSiteContent } from "@/lib/content";
import { getRelatedContentGroups } from "@/lib/related-links";
import CategoryContact from "@/components/CategoryContact";
import { categoryFromPath, topicForSlug } from "@/lib/contact-topics";

type CmsPage = NonNullable<Awaited<ReturnType<typeof getPublishedPageByPath>>>;

/**
 * Published CMS page for `path`, or null when no such page exists. DB errors are rethrown (not
 * turned into null) so a transient outage during ISR regeneration keeps serving the last good
 * page instead of caching a 404 + noindex for up to `revalidate` seconds.
 * Pass `tolerateDbError` only where a static fallback exists.
 */
export async function findPublishedPage(
  path: string,
  opts: { tolerateDbError?: boolean } = {},
): Promise<CmsPage | null> {
  try {
    return await getPublishedPageByPath(path);
  } catch (err) {
    // Callers with a static fallback (services, hubs) can opt in to degrade instead of failing.
    if (opts.tolerateDbError) return null;
    throw err;
  }
}

/** Metadata for a CMS page; `fallback` is used when no published page exists. */
export async function cmsPageMetadata(
  path: string,
  fallback: Metadata = { title: "Not found", robots: { index: false, follow: false } },
): Promise<Metadata> {
  const page = await findPublishedPage(path);
  if (!page) return fallback;
  const [siteUrl, site] = await Promise.all([getSiteUrl(), readSiteContent()]);
  return buildPageMetadata(page, siteUrl, site.siteName);
}

/** Renders a published CMS page with header, JSON-LD and footer. */
export async function CmsPageView({
  page,
  showRelated = true,
}: {
  page: CmsPage;
  showRelated?: boolean;
}) {
  const [siteUrl, site, relatedGroups] = await Promise.all([
    getSiteUrl(),
    readSiteContent(),
    showRelated ? getRelatedContentGroups({ path: page.path }) : Promise.resolve(null),
  ]);
  const schemas = buildPageJsonLd(page, siteUrl, site.siteName);
  const blocks = getPageBlocks(page);
  const category = categoryFromPath(page.path);
  // Industries, technologies and locations are commercial pages too: they get the conversion layout
  // (at-a-glance, stacked short sections, proof before the ask) rather than the blog-style article.
  const variant: BlockVariant =
    category === "solutions"
      ? "solution"
      : category && ["services", "industries", "technologies", "locations"].includes(category)
        ? "service"
        : "article";

  // Conversion pages (service, solution): evidence comes before the ask. Order is
  // content → related case studies → FAQ → closing call to action → "keep exploring" links.
  const conversion = variant !== "article";
  let tail = 0;
  while (tail < blocks.length && ["faq", "cta"].includes(blocks[blocks.length - 1 - tail].type)) tail += 1;
  const head = conversion ? blocks.slice(0, blocks.length - tail) : blocks;
  const trailing = conversion ? blocks.slice(blocks.length - tail) : [];
  const proof = conversion ? relatedGroups?.find((g) => g.key === "case-studies") : undefined;
  const exploreGroups = relatedGroups && proof ? relatedGroups.filter((g) => g !== proof) : relatedGroups;
  // The page's own CTA block already closes the page; a second contact card right below it is noise.
  const hasCtaBlock = blocks.some((b) => b.type === "cta");

  return (
    <div className="min-h-screen bg-background">
      {schemas.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <MarketingHeader />
      <main id="main-content">
        <BlockRenderer blocks={head} breadcrumbs={buildPageBreadcrumbs(page)} variant={variant} />
        {proof ? <ProofStrip group={proof} /> : null}
        {trailing.length > 0 ? <BlockRenderer blocks={trailing} variant={variant} /> : null}
        {exploreGroups ? <RelatedContentSection groups={exploreGroups} /> : null}
        {page.updatedAt ? (
          <p className="container-page pb-6 text-xs text-muted-foreground">
            Last updated{" "}
            <time dateTime={new Date(page.updatedAt).toISOString()}>
              {new Date(page.updatedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </time>
          </p>
        ) : null}
        {category && (category === "services" || !(conversion && hasCtaBlock)) ? (
          <CategoryContact
            category={category}
            pageTitle={page.path === `/${page.path.split("/")[1]}` ? undefined : page.title}
            path={page.path}
            topic={category === "services" ? topicForSlug(page.path.split("/").pop()) : undefined}
          />
        ) : null}
      </main>
      {conversion && category ? (
        <StickyMobileCta href={`/contact?category=${category}&from=${encodeURIComponent(page.path)}`} />
      ) : null}
      <Footer />
    </div>
  );
}

/** CMS-only route: 404s when the page isn't published. */
export async function CmsEntityPage({ path }: { path: string }) {
  const page = await findPublishedPage(path);
  if (!page) notFound();
  return <CmsPageView page={page} />;
}
