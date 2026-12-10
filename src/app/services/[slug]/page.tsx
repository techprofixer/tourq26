import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketingHeader from "@/components/MarketingHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { CmsPageView, findPublishedPage } from "@/components/cms/CmsEntityPage";
import { getServicePage, servicePages, serviceContentToBlocks } from "@/data/services-content";
import { readSiteContent } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";
import { breadcrumbListJsonLd, faqPageJsonLd, serviceJsonLd, webPageJsonLd, howToJsonLd, socialMeta, INDEXABLE_ROBOTS, seoTitle, fitDescription } from "@/lib/seo";
import { BlockRenderer } from "@/components/cms/BlockRenderer";
import { RelatedContentSection } from "@/components/marketing/RelatedContentSection";
import { buildPageMetadata } from "@/lib/cms/metadata";
import { getRelatedContentGroups } from "@/lib/related-links";
import CategoryContact from "@/components/CategoryContact";
import { topicForSlug } from "@/lib/contact-topics";

// Safety net: on-demand revalidation covers CMS/site-setting edits, but this bounds
// staleness to an hour even if a revalidatePath call is ever missed.
export const revalidate = 3600;

export async function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const site = await readSiteContent();
  const baseUrl = site.siteUrl.replace(/\/$/, "");

  const cms = await findPublishedPage(`/services/${slug}`, { tolerateDbError: true });
  if (cms) return buildPageMetadata(cms, baseUrl, site.siteName);

  const page = getServicePage(slug);
  if (!page) return { title: "Service not found", robots: { index: false, follow: false } };
  return {
    title: seoTitle(page.title, site.siteName),
    description: fitDescription(page.description),
    alternates: { canonical: `${baseUrl}/services/${page.slug}` },
    ...socialMeta({ title: `${page.title} | Torq Studio`, description: page.description, url: `${baseUrl}/services/${page.slug}` }),
    robots: INDEXABLE_ROBOTS,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cms = await findPublishedPage(`/services/${slug}`, { tolerateDbError: true });
  if (cms) return <CmsPageView page={cms} />;

  const page = getServicePage(slug);
  if (!page) notFound();

  const [siteUrl, site, relatedGroups] = await Promise.all([
    getSiteUrl(),
    readSiteContent(),
    getRelatedContentGroups({ path: `/services/${page.slug}` }),
  ]);

  const faqLd = faqPageJsonLd(page.faqs, { siteUrl, path: `/services/${page.slug}` });
  const breadcrumbLd = breadcrumbListJsonLd(siteUrl, [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: page.title, path: `/services/${page.slug}` },
  ]);
  const webLd = webPageJsonLd({
    siteUrl,
    path: `/services/${page.slug}`,
    name: `${page.title} | Torq Studio`,
    description: page.description,
  });
  const processBlock = serviceContentToBlocks(page).find((b) => b.type === "process");
  const processSteps = processBlock?.type === "process" ? processBlock.steps : [];
  // HowTo with no steps is invalid structured data, so skip it entirely.
  const howToLd = processSteps.length
    ? howToJsonLd({
        siteUrl,
        path: `/services/${page.slug}`,
        name: `How we deliver ${page.title.toLowerCase()}`,
        steps: processSteps,
      })
    : null;
  const serviceLd = serviceJsonLd({
    siteUrl,
    path: `/services/${page.slug}`,
    name: page.title,
    description: page.description,
    siteName: site.siteName,
  });

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={webLd} />
      <JsonLd data={serviceLd} />
      {howToLd ? <JsonLd data={howToLd} /> : null}
      <MarketingHeader />
      <main id="main-content">
        <BlockRenderer
          blocks={serviceContentToBlocks(page)}
          variant="service"
          breadcrumbs={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: page.title, path: `/services/${page.slug}` },
          ]}
        />
        <RelatedContentSection groups={relatedGroups} />
        <CategoryContact category="services" pageTitle={page.title} path={`/services/${page.slug}`} topic={topicForSlug(page.slug)} />
      </main>
      <Footer />
    </div>
  );
}
