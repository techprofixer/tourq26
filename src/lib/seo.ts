import { DEFAULT_AUTHOR_NAME } from "@/lib/contact-topics";

/** Site-wide share image from `app/opengraph-image.tsx`. File-based OG images only merge into the
 *  segment that owns the file — any page that sets its own `openGraph` object replaces it and must
 *  repeat this, or it ships with no og:image at all. (Twitter inherits from openGraph.images.) */
/** `robots` for indexable pages. A page-level `robots` object replaces the layout's, so pages that
 *  set one must repeat the googleBot directives — these allow full-length snippets and large image
 *  previews, which gate how much of a page Search, Discover and AI Overviews may show. */
export const INDEXABLE_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large" as const,
    "max-video-preview": -1,
  },
};

export const DEFAULT_OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630 } as const;

/**
 * Full `openGraph` + `twitter` for a page. Next replaces `openGraph` wholesale when a page sets
 * it (dropping the layout's siteName/locale/type) and only inherits `twitter` from the layout —
 * which would stamp the homepage's Twitter title on every page — so pages spread this instead of
 * hand-writing an `openGraph` object.
 */
export function socialMeta(params: {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  siteName?: string;
}) {
  const { title, description, url, type = "website", siteName = "Torq Studio" } = params;
  return {
    openGraph: {
      type,
      siteName,
      locale: "en_US",
      title,
      description,
      url,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbListJsonLd(siteUrl: string, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path.startsWith("/") ? it.path : `/${it.path}`}`,
    })),
  };
}

/** Author as a schema.org Person tied to the organization, so AI/search engines can attribute content. */
export function authorPersonJsonLd(siteUrl: string, name: string) {
  return {
    "@type": "Person" as const,
    name: name.trim(),
    url: `${siteUrl}/about`,
    worksFor: { "@id": organizationId(siteUrl) },
  };
}

export function blogPostingJsonLd(params: {
  siteUrl: string;
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  siteName: string;
  authorName?: string;
  /** Public cover image URL (preferred) or path under siteUrl. */
  image?: string;
  /** Topic tags — serialised to `keywords` + `articleSection`. */
  keywords?: string[];
  /** Word count of the article body. */
  wordCount?: number;
}) {
  const url = `${params.siteUrl}/blog/${params.slug}`;
  const author = authorPersonJsonLd(params.siteUrl, params.authorName || DEFAULT_AUTHOR_NAME);

  const resolvedImage =
    params.image && params.image.trim()
      ? params.image.startsWith("http")
        ? params.image
        : `${params.siteUrl}${params.image.startsWith("/") ? "" : "/"}${params.image}`
      : `${params.siteUrl}/blog/${params.slug}/opengraph-image`;

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: params.title,
    description: params.description,
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    author,
    isPartOf: { "@id": websiteId(params.siteUrl) },
    // Reference the Organization emitted in layout.tsx (which carries the real logo) by @id.
    publisher: {
      "@type": "Organization",
      "@id": organizationId(params.siteUrl),
      name: params.siteName,
      url: params.siteUrl,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: resolvedImage,
    inLanguage: "en",
  };
  if (params.keywords && params.keywords.length > 0) {
    ld.keywords = params.keywords.join(", ");
    ld.articleSection = params.keywords[0];
  }
  if (typeof params.wordCount === "number" && params.wordCount > 0) {
    ld.wordCount = params.wordCount;
  }
  return ld;
}

/** Stable `@id`s so every page's JSON-LD links into one entity graph (Organization → WebSite →
 *  WebPage → main entity). Search engines and LLM crawlers resolve these into a single brand entity
 *  instead of many disconnected anonymous Organizations. Must match the ids emitted in layout.tsx. */
export function organizationId(siteUrl: string): string {
  return `${siteUrl.replace(/\/$/, "")}/#organization`;
}

export function websiteId(siteUrl: string): string {
  return `${siteUrl.replace(/\/$/, "")}/#website`;
}

function absoluteUrl(siteUrl: string, pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${siteUrl.replace(/\/$/, "")}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export function webPageJsonLd(params: {
  siteUrl: string;
  path: string;
  name: string;
  description: string;
  /** Schema.org WebPage subtype, e.g. "CollectionPage", "AboutPage", "FAQPage". */
  type?: string;
  datePublished?: string;
  dateModified?: string;
  /** Absolute URL or site-relative path of the page's lead/share image. */
  image?: string;
  /** Marks the on-page `[data-speakable="summary"]` block as the passage for voice/AI answers. */
  speakable?: boolean;
}) {
  const url = absoluteUrl(params.siteUrl, params.path);
  return {
    "@context": "https://schema.org",
    "@type": params.type ?? "WebPage",
    ...(params.speakable
      ? { speakable: { "@type": "SpeakableSpecification", cssSelector: ['[data-speakable="summary"]'] } }
      : {}),
    "@id": url,
    url,
    name: params.name,
    description: params.description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId(params.siteUrl) },
    publisher: { "@id": organizationId(params.siteUrl) },
    ...(params.datePublished ? { datePublished: params.datePublished } : {}),
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
    ...(params.image
      ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(params.siteUrl, params.image) } }
      : {}),
  };
}

/** Long-form editorial page (guide, comparison, glossary entry, research). */
export function articleJsonLd(params: {
  siteUrl: string;
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  authorName?: string;
  image?: string;
  /** Schema.org Article subtype — "Article", "TechArticle", "Report"… */
  type?: string;
}) {
  const url = absoluteUrl(params.siteUrl, params.path);
  return {
    "@context": "https://schema.org",
    "@type": params.type ?? "Article",
    "@id": `${url}#article`,
    headline: params.headline,
    description: params.description,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: authorPersonJsonLd(params.siteUrl, params.authorName || DEFAULT_AUTHOR_NAME),
    publisher: { "@id": organizationId(params.siteUrl) },
    mainEntityOfPage: { "@id": url },
    url,
    inLanguage: "en",
    ...(params.image ? { image: absoluteUrl(params.siteUrl, params.image) } : {}),
  };
}

/** Glossary entry — DefinedTerm is the type answer engines use for "what is X" definitions. */
export function definedTermJsonLd(params: {
  siteUrl: string;
  path: string;
  name: string;
  description: string;
}) {
  const url = absoluteUrl(params.siteUrl, params.path);
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    "@id": `${url}#term`,
    inDefinedTermSet: absoluteUrl(params.siteUrl, "/resources/glossary"),
    name: params.name,
    description: params.description,
    url,
  };
}

export function serviceJsonLd(params: {
  siteUrl: string;
  path: string;
  name: string;
  description: string;
  siteName: string;
  areaServed?: string;
  /** What kind of service this is ("Software development", …) — Google uses it to classify the page. */
  serviceType?: string;
  /** Who it is for, e.g. an industry name — emitted as a BusinessAudience. */
  audience?: string;
}) {
  const url = absoluteUrl(params.siteUrl, params.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(params.serviceType ? { serviceType: params.serviceType } : {}),
    ...(params.audience ? { audience: { "@type": "BusinessAudience", audienceType: params.audience } } : {}),
    "@id": `${url}#service`,
    name: params.name,
    description: params.description,
    url,
    provider: {
      "@type": "Organization",
      "@id": organizationId(params.siteUrl),
      name: params.siteName,
      url: params.siteUrl,
    },
    areaServed: params.areaServed
      ? { "@type": "Place", name: params.areaServed }
      : { "@type": "Country", name: "India" },
  };
}

export function caseStudyArticleJsonLd(params: {
  siteUrl: string;
  slug: string;
  headline: string;
  description: string;
  datePublished: string;
  siteName: string;
  /** Verified result sentence. Omit for illustrative stories so unverifiable figures are never quoted. */
  result?: string;
  illustrative?: boolean;
}) {
  const url = `${params.siteUrl}/case-studies/${params.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: params.headline,
    description: params.description,
    image: `${params.siteUrl}/case-studies/${params.slug}/opengraph-image`,
    inLanguage: "en",
    isPartOf: { "@id": websiteId(params.siteUrl) },
    ...(params.result
      ? {
          abstract: params.result,
          speakable: { "@type": "SpeakableSpecification", cssSelector: ['[data-speakable="summary"]'] },
        }
      : {}),
    ...(params.illustrative ? { creativeWorkStatus: "Illustrative example" } : {}),
    datePublished: params.datePublished,
    dateModified: params.datePublished,
    author: { "@type": "Organization", "@id": organizationId(params.siteUrl), name: params.siteName, url: params.siteUrl },
    publisher: { "@type": "Organization", "@id": organizationId(params.siteUrl), name: params.siteName, url: params.siteUrl },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    about: params.description,
  };
}

/** Ordered list of pages on a hub/index (e.g. all case studies). */
export function itemListJsonLd(siteUrl: string, name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(siteUrl, it.path),
    })),
  };
}

/** `page` ties the FAQ to its URL (`@id`, `url`) so it joins the page's entity graph. */
export function faqPageJsonLd(
  faqs: { question: string; answer: string }[],
  page?: { siteUrl: string; path: string },
) {
  const url = page ? absoluteUrl(page.siteUrl, page.path) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(url ? { "@id": `${url}#faq`, url, isPartOf: { "@id": url } } : {}),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Ordered delivery steps ("how we deliver X"), from a `process` block. */
export function howToJsonLd(params: {
  siteUrl: string;
  path: string;
  name: string;
  steps: { title: string; description: string }[];
}) {
  const url = absoluteUrl(params.siteUrl, params.path);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#process`,
    name: params.name,
    step: params.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.title,
      text: s.description,
      url: `${url}#process`,
    })),
  };
}

/** Truncate at a word boundary with an ellipsis (never mid-word). */
function truncateWords(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[\s,;:.\-–—|]+$/, "")}…`;
}

/**
 * `<title>` that fits a SERP (~60 chars) once the layout's "%s | Site" template is applied.
 * - strips a site-name suffix already baked into the stored title (avoids "X | Site | Site")
 * - keeps the suffix when it fits, drops it when it would overflow, truncates as a last resort.
 */
export function seoTitle(title: string, siteName = "Torq Studio", max = 60): string | { absolute: string } {
  const escaped = siteName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const clean = title.replace(new RegExp(`\\s*[|\\-–—]\\s*${escaped}\\s*$`, "i"), "").trim();
  if (`${clean} | ${siteName}`.length <= max) return clean;
  return { absolute: truncateWords(clean, max) };
}

/** Meta description trimmed to ~160 chars so Google doesn't cut it mid-sentence. */
export function fitDescription(text: string | undefined | null, max = 160): string | undefined {
  const t = text?.replace(/\s+/g, " ").trim();
  return t ? truncateWords(t, max) : undefined;
}


/** Site-wide Organization JSON-LD. Shared by the layout and the admin preview so they never drift.
 *  Empty profile fields are omitted rather than emitted blank. */
export function organizationJsonLd(opts: {
  siteUrl: string;
  siteName: string;
  description: string;
  logo: string;
  sameAs?: string[];
  org: {
    legalName: string;
    email: string;
    phone: string;
    streetAddress: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    foundingYear: string;
    knowsAbout: string[];
  };
}) {
  const { org } = opts;
  const siteUrl = opts.siteUrl.replace(/\/$/, "");
  const address = {
    "@type": "PostalAddress",
    ...(org.streetAddress ? { streetAddress: org.streetAddress } : {}),
    ...(org.locality ? { addressLocality: org.locality } : {}),
    ...(org.region ? { addressRegion: org.region } : {}),
    ...(org.postalCode ? { postalCode: org.postalCode } : {}),
    ...(org.country ? { addressCountry: org.country } : {}),
  };
  const hasAddress = Object.keys(address).length > 1;
  const hasContact = Boolean(org.email || org.phone);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(siteUrl),
    name: opts.siteName,
    ...(org.legalName ? { legalName: org.legalName } : {}),
    url: siteUrl,
    description: opts.description,
    areaServed: org.country
      ? { "@type": "Country", name: org.country === "IN" ? "India" : org.country }
      : { "@type": "Place", name: "Worldwide" },
    ...(hasAddress ? { address } : {}),
    ...(org.foundingYear ? { foundingDate: org.foundingYear } : {}),
    ...(org.knowsAbout.length ? { knowsAbout: org.knowsAbout } : {}),
    logo: opts.logo,
    ...(hasContact
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(org.email ? { email: org.email } : {}),
            ...(org.phone ? { telephone: org.phone } : {}),
            availableLanguage: ["English"],
            ...(org.country ? { areaServed: org.country } : {}),
          },
        }
      : {}),
    ...(opts.sameAs?.length ? { sameAs: opts.sameAs } : {}),
  };
}
