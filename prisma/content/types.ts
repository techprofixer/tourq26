/** Authoring shape for editorial blog content loaded by prisma/load-content.ts. */
export type BlogEntry = {
  slug: string;
  title: string; // the page H1
  seoTitle: string; // <= 60 chars
  description: string; // meta description, 140-160 chars
  excerpt: string;
  date: string; // YYYY-MM-DD
  focusKeyword: string;
  tags: string[];
  takeaways: string[]; // 3-5 answer-first lines
  /** HTML body: <h2> sections, <h3> subsections, <p>, <ul>/<ol>, <table>, <a href="/...">. No <h1>. */
  body: string;
  faqs: { question: string; answer: string }[]; // 4-6
  ctaHeading: string;
  ctaBody: string;
};

/** Authoring shape for a CMS entity page: /solutions/<slug> or /industries/<slug>. Rendered as hero, takeaways,
 *  content sections, feature grid, process, FAQ and CTA blocks by prisma/load-content.ts. */
export type EntityPageEntry = {
  slug: string; // must match an existing Solution/Industry entity, e.g. "build-erp" or "retail"
  name: string; // entity name, e.g. "Build ERP"
  title: string; // page title (breadcrumb/admin)
  h1: string; // hero heading — the single H1
  metaTitle: string; // <= 60 chars
  metaDescription: string; // 140-160 chars
  focusKeyword: string;
  secondaryKeywords: string[];
  targetAudience: string;
  eyebrow: string; // e.g. "SOLUTION · BUILD ERP"
  subheading: string; // 1-2 sentence hero intro
  takeaways: string[]; // 3-5
  /** 6-8 sections. `heading` renders as the H2; bodyHtml uses <h3> subsections, <p>, <ul>/<ol>, <table>.
   *  Never <h1>/<h2> inside bodyHtml. */
  sections: { heading: string; bodyHtml: string }[];
  featuresHeading?: string; // defaults to "What <name> includes"
  features: { title: string; description: string }[]; // 6 cards
  process: { title: string; description: string }[]; // 4-6 steps
  faqs: { question: string; answer: string }[]; // 5-6
  ctaHeading: string;
};

/** Authoring shape for a case study (/case-studies/<slug>). Always loaded with isIllustrative: true —
 *  these are composite, anonymised scenarios, not claims about named real clients. */
export type CaseStudyEntry = {
  slug: string;
  title: string; // the page H1
  seoTitle: string; // <= 60 chars
  client: string; // anonymised, e.g. "Confidential · Healthcare"
  industry: string; // e.g. "Healthcare · Multi-site clinics"
  industries: string[];
  challenge: string; // 1-2 sentences
  outcome: string; // 1-2 sentences, qualitative
  metric: string; // short qualitative headline, e.g. "One platform" — NO percentages, currency or invented results
  metricLabel: string; // e.g. "replacing five disconnected tools"
  icon: "/images/icons/web.svg" | "/images/icons/ai.svg" | "/images/icons/mobile.svg" | "/images/icons/team.svg";
  coverAlt: string;
  description: string; // meta description, 140-160 chars
  date: string; // YYYY-MM-DD
  services: string[]; // names, e.g. "Web & API development"
  /** HTML body ~1,000+ words: <h2> sections (Context, Challenge, Approach, Delivery, Outcome, Lessons) with <h3>/<p>/<ul>. */
  body: string;
};

/** A real client testimonial. Only add quotes a client actually gave you, with their permission. */
export type TestimonialEntry = {
  quote: string;
  result?: string;
  name: string;
  role?: string;
  company?: string;
  rating?: number;
};
