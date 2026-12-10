import { DEFAULT_AUTHOR_NAME } from "@/lib/contact-topics";
import type { Metadata } from "next";
import type { PageWithSeo } from "@/lib/cms/pages";
import { getPageBlocks } from "@/lib/cms/pages";
import {
  DEFAULT_OG_IMAGE,
  fitDescription,
  seoTitle,
  articleJsonLd,
  breadcrumbListJsonLd,
  definedTermJsonLd,
  faqPageJsonLd,
  howToJsonLd,
  serviceJsonLd,
  webPageJsonLd,
} from "@/lib/seo";
import { stripHtmlToText } from "@/lib/seo-generate";


const SEGMENT_LABELS: Record<string, string> = {
  services: "Services",
  solutions: "Solutions",
  industries: "Industries",
  technologies: "Technologies",
  locations: "Locations",
};

/** Intermediate crumb paths that resolve to a real page. Segments like /resources, /resources/guides
 *  or /compare have no hub route (they 404), so they are skipped rather than linked. */
const BREADCRUMB_HUB_PATHS = new Set([
  "/services",
  "/solutions",
  "/industries",
  "/technologies",
  "/locations",
  "/resources/glossary",
]);

function titleCaseSegment(segment: string): string {
  return segment
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Breadcrumb trail for a CMS page — shared by the visible hero trail and BreadcrumbList JSON-LD
 *  so the two never disagree. The leaf uses the SEO breadcrumb label, then the page title. */
export function buildPageBreadcrumbs(page: Pick<PageWithSeo, "path" | "title" | "seo">) {
  const parts = page.path.split("/").filter(Boolean);
  const crumbs: { name: string; path: string }[] = [{ name: "Home", path: "/" }];
  let acc = "";
  parts.forEach((part, i) => {
    acc += `/${part}`;
    const isLeaf = i === parts.length - 1;
    if (!isLeaf && !BREADCRUMB_HUB_PATHS.has(acc)) return;
    crumbs.push({
      name: isLeaf
        ? page.seo?.breadcrumbLabel || page.title
        : SEGMENT_LABELS[part] ?? titleCaseSegment(part),
      path: acc,
    });
  });
  return crumbs;
}
/** Page types rendered as long-form editorial content (Article schema, `og:type=article`). */
const ARTICLE_TYPES = new Set(["GUIDE", "COMPARISON", "RESEARCH", "WHITEPAPER", "NEWS", "BLOG"]);
/** Page types describing something Torq Studio sells (Service schema). */
const SERVICE_TYPES = new Set(["SERVICE", "SOLUTION", "LOCATION", "INDUSTRY", "TECHNOLOGY"]);

/** schema.org `serviceType` per CMS page type. */
const SERVICE_TYPE_LABEL: Record<string, string> = {
  SERVICE: "Software development service",
  SOLUTION: "Custom software solution",
  INDUSTRY: "Industry software development",
  TECHNOLOGY: "Technology engineering services",
  LOCATION: "Software development company",
};

/** First hero subheading / paragraph on the page — a better fallback than an empty meta description. */
function firstBlockText(page: PageWithSeo): string | undefined {
  for (const b of getPageBlocks(page)) {
    if (b.type === "hero" && b.subheading) return b.subheading;
    if (b.type === "contentSection") {
      const t = stripHtmlToText(b.bodyHtml);
      if (t) return t;
    }
  }
  return undefined;
}

function pageDates(page: PageWithSeo) {
  return {
    published: (page.publishedAt ?? page.createdAt).toISOString(),
    modified: page.updatedAt.toISOString(),
  };
}

/** Normalises the stored custom JSON-LD (object or array; `[]` means "none") to a list of objects. */
function customJsonLd(raw: unknown): Record<string, unknown>[] {
  const items = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return items.filter(
    (x): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x),
  );
}

export function buildPageMetadata(
  page: PageWithSeo,
  siteUrl: string,
  siteName?: string,
): Metadata {
  const seo = page.seo;
  const rawTitle = seo?.metaTitle || page.title;
  const title = seoTitle(rawTitle, siteName);
  // Editors often skip the meta description; fall back to the page's own copy rather than ship none.
  const description = fitDescription(seo?.metaDescription || page.excerpt || firstBlockText(page));
  const canonical = seo?.canonical || `${siteUrl.replace(/\/$/, "")}${page.path}`;
  const index = seo?.robotsIndex ?? page.status === "PUBLISHED";
  const follow = seo?.robotsFollow ?? true;
  const isArticle = ARTICLE_TYPES.has(page.type);
  const dates = pageDates(page);
  const image = seo?.ogImageUrl
    ? { url: seo.ogImageUrl, width: 1200, height: 630, alt: seo.ogTitle || rawTitle }
    : { ...DEFAULT_OG_IMAGE, alt: seo?.ogTitle || rawTitle };

  const socialTitle = rawTitle.replace(/\s*[|\-–—]\s*Torq Studio\s*$/i, "");
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: seo?.ogTitle || socialTitle,
      description: seo?.ogDescription || description,
      url: canonical,
      locale: "en_US",
      ...(siteName ? { siteName } : {}),
      images: [image],
      ...(isArticle
        ? {
            type: "article" as const,
            publishedTime: dates.published,
            modifiedTime: dates.modified,
            authors: [{ name: seo?.authorName || DEFAULT_AUTHOR_NAME }],
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.twitterTitle || socialTitle,
      description: seo?.twitterDescription || description,
      images: [image.url],
    },
    robots: {
      index,
      follow,
      // Let Google show full-length snippets / large image previews — these directives gate how
      // much of the page AI Overviews and Discover may quote or display.
      googleBot: {
        index,
        follow,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export function buildPageJsonLd(page: PageWithSeo, siteUrl: string, siteName: string) {
  const blocks = getPageBlocks(page);
  const schemas: Record<string, unknown>[] = [];
  // Entity name, not the SEO <title> (which can carry a "| Site" suffix or a long marketing line).
  const name = page.title;
  const description = fitDescription(page.seo?.metaDescription || page.excerpt || firstBlockText(page)) ?? "";
  const dates = pageDates(page);
  // Article / WebPage rich results want an image; fall back to the site's share image.
  const image = page.seo?.ogImageUrl || DEFAULT_OG_IMAGE.url;

  schemas.push(
    webPageJsonLd({
      siteUrl,
      path: page.path,
      name,
      description,
      datePublished: dates.published,
      dateModified: dates.modified,
      image,
      speakable: blocks.some((b) => b.type === "summary"),
    }),
  );

  if (SERVICE_TYPES.has(page.type)) {
    schemas.push(
      serviceJsonLd({
        siteUrl,
        path: page.path,
        name,
        description,
        siteName,
        areaServed: page.type === "LOCATION" ? page.seo?.breadcrumbLabel || page.title : undefined,
        serviceType: SERVICE_TYPE_LABEL[page.type],
        audience: page.type === "INDUSTRY" ? page.seo?.breadcrumbLabel || page.title : undefined,
      }),
    );
  } else if (ARTICLE_TYPES.has(page.type)) {
    schemas.push(
      articleJsonLd({
        siteUrl,
        path: page.path,
        headline: page.title,
        description,
        datePublished: dates.published,
        dateModified: dates.modified,
        authorName: page.seo?.authorName || undefined,
        image,
      }),
    );
  } else if (page.type === "GLOSSARY") {
    schemas.push(
      definedTermJsonLd({ siteUrl, path: page.path, name: page.title, description }),
    );
  }

  schemas.push(breadcrumbListJsonLd(siteUrl, buildPageBreadcrumbs(page)));

  const process = blocks.find((b) => b.type === "process");
  // HowTo is for instructional content; a service's delivery "process" block is marketing, not a how-to.
  if (process && page.type === "GUIDE") {
    schemas.push(howToJsonLd({ siteUrl, path: page.path, name: process.heading || `How we deliver ${page.title}`, steps: process.steps }));
  }

  const faqItems = blocks.flatMap((b) => (b.type === "faq" ? b.items : []));
  if (faqItems.length > 0) {
    schemas.push(
      faqPageJsonLd(
        faqItems.map((item) => ({
          question: item.question,
          answer: stripHtmlToText(item.answer),
        })),
        { siteUrl, path: page.path },
      ),
    );
  }

  schemas.push(...customJsonLd(page.seo?.jsonLdCustom));

  return schemas;
}
