/**
 * Loads editorial content into the database (idempotent upsert by slug).
 *
 *   npx tsx prisma/load-content.ts --section blog            # publish
 *   npx tsx prisma/load-content.ts --section blog --draft    # load as drafts to review first
 *   npx tsx prisma/load-content.ts --section blog --dry      # validate only, no DB writes
 *   npx tsx prisma/load-content.ts --section solutions       # pages that exist are skipped; add --force to overwrite
 *   npx tsx prisma/load-content.ts --section industries      # same options as solutions; also: services
 *   npx tsx prisma/load-content.ts --section casestudies     # always isIllustrative = true
 *   npx tsx prisma/load-content.ts --section testimonials    # real quotes only (prisma/content/testimonials.ts)
 *   ... --only build-erp,build-pos                           # limit to specific slugs
 */
import { join } from "node:path";
import { prisma } from "../src/lib/prisma";
import { createPage, getPageByPathAnyStatus, updatePage } from "../src/lib/cms/pages";
import type { CmsBlock } from "../src/lib/cms/blocks";
import { normaliseBlogInput } from "../src/lib/blog-server";
import { DEFAULT_AUTHOR_NAME } from "../src/lib/contact-topics";
import type { BlogEntry, CaseStudyEntry, EntityPageEntry, TestimonialEntry } from "./content/types";
import { readTimeFromWordCount, countWords } from "../src/lib/blog-server";
import { loadDir } from "./content/shared";

const args = process.argv.slice(2);
const section = args[args.indexOf("--section") + 1];
const draft = args.includes("--draft");
const dry = args.includes("--dry");

async function loadBlog() {
  const entries = await loadDir<BlogEntry>(join(__dirname, "content/blog"));
  for (const e of entries) {
    const blocks = [
      { type: "summary", id: "takeaways", heading: "Key takeaways", items: e.takeaways },
      { type: "faq", id: "faq", heading: "Frequently asked questions", items: e.faqs },
      { type: "cta", id: "cta", heading: e.ctaHeading, body: e.ctaBody, primaryCtaLabel: "Talk to our team", primaryCtaHref: "/contact" },
    ];
    const data = normaliseBlogInput({
      ...e,
      authorName: DEFAULT_AUTHOR_NAME,
      status: draft ? "draft" : "published",
      blocks,
    });
    const { slug, ...rest } = data;
    if (dry) { console.log(`ok  ${slug}  ${rest.wordCount} words (body+blocks)`); continue; }
    await prisma.blogPost.upsert({
      where: { slug: slug! },
      create: { slug: slug!, ...rest, blocks: rest.blocks as never } as never,
      update: { ...rest, blocks: rest.blocks as never } as never,
    });
    console.log(`${draft ? "draft" : "published"}  ${slug}  ${rest.wordCount} words`);
  }
}

/** Per-section config for CMS entity pages. Each page links to its Solution/Industry entity row. */
const ENTITY_SECTIONS = {
  solutions: { dir: "solutions", pathPrefix: "/solutions/", type: "SOLUTION", model: "solution", label: "Solution" },
  industries: { dir: "industries", pathPrefix: "/industries/", type: "INDUSTRY", model: "industry", label: "Industry" },
  services: { dir: "services", pathPrefix: "/services/", type: "SERVICE", model: "service", label: "Service" },
} as const;

/** Assembles an entity entry into CMS blocks: hero, takeaways, sections, feature grid, process, FAQ, CTA. */
function entityBlocks(e: EntityPageEntry, kind: string): CmsBlock[] {
  const sections = e.sections.map<CmsBlock>((s, i) => ({
    type: "contentSection",
    id: `section_${e.slug}_${i}`,
    eyebrow: `${String(i + 1).padStart(2, "0")} · ${e.name.toUpperCase()}`,
    heading: s.heading,
    bodyHtml: s.bodyHtml,
  }));
  const grid: CmsBlock = { type: "featureGrid", id: `features_${e.slug}`, heading: e.featuresHeading ?? `What ${e.name.toLowerCase()} includes`, items: e.features };
  const process: CmsBlock = { type: "process", id: `process_${e.slug}`, eyebrow: "HOW WE DELIVER", heading: "From discovery to launch", steps: e.process };
  void kind;
  return [
    { type: "hero", id: `hero_${e.slug}`, eyebrow: e.eyebrow, heading: e.h1, subheading: e.subheading, primaryCtaLabel: "Book a consultation", primaryCtaHref: "/contact", secondaryCtaLabel: "See case studies", secondaryCtaHref: "/case-studies" },
    { type: "summary", id: `takeaways_${e.slug}`, heading: "Key takeaways", items: e.takeaways },
    ...sections.slice(0, 3), grid, ...sections.slice(3), process,
    { type: "faq", id: `faq_${e.slug}`, heading: "Frequently asked questions", items: e.faqs },
    { type: "cta", id: `cta_${e.slug}`, eyebrow: "START THE CONVERSATION", heading: e.ctaHeading, primaryCtaLabel: "Book a free consultation", primaryCtaHref: "/contact", secondaryCtaLabel: "See case studies →", secondaryCtaHref: "/case-studies", dark: true },
  ];
}

/** Creates or updates an entity Page and links it to its entity row. Existing pages are only
 *  overwritten with --force so edits made in Admin are never lost silently. */
async function loadEntityPages(key: keyof typeof ENTITY_SECTIONS) {
  const cfg = ENTITY_SECTIONS[key];
  const delegate = prisma[cfg.model] as unknown as {
    findUnique(a: unknown): Promise<{ id: string; pageId: string | null } | null>;
    update(a: unknown): Promise<unknown>;
  };
  const force = args.includes("--force");
  const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;
  const entries = (await loadDir<EntityPageEntry>(join(__dirname, "content", cfg.dir))).filter((e) => !only || only.includes(e.slug));
  for (const e of entries) {
    const path = `${cfg.pathPrefix}${e.slug}`;
    const blocks = entityBlocks(e, key);
    if (dry) { console.log(`ok  ${path}  ${blocks.length} blocks`); continue; }
    const entity = await delegate.findUnique({ where: { slug: e.slug } });
    if (!entity) throw new Error(`No ${cfg.label} entity "${e.slug}" — run prisma/seed-cms.ts first`);
    const status = draft ? "DRAFT" : "PUBLISHED";
    const seo = { metaTitle: e.metaTitle, metaDescription: e.metaDescription, focusKeyword: e.focusKeyword, breadcrumbLabel: e.name, authorName: DEFAULT_AUTHOR_NAME };
    const brief = { targetKeyword: e.focusKeyword, secondaryKeywords: e.secondaryKeywords, searchIntent: "COMMERCIAL" as const, targetAudience: e.targetAudience, buyerStage: "CONSIDERATION" as const };
    const existing = await getPageByPathAnyStatus(path);
    if (existing && !force) { console.log(`skip  ${path} (exists; use --force to overwrite)`); continue; }
    if (existing) {
      await updatePage(existing.id, { title: e.title, blocks, excerpt: e.metaDescription, status, seo, brief });
      if (!entity.pageId) await delegate.update({ where: { id: entity.id }, data: { pageId: existing.id } });
      console.log(`updated  ${path}`);
      continue;
    }
    const page = await createPage({ title: e.title, slug: e.slug, type: cfg.type, status, path, excerpt: e.metaDescription, blocks, primaryEntityKind: cfg.type, primaryEntityId: entity.id, seo, brief });
    await delegate.update({ where: { id: entity.id }, data: { pageId: page.id } });
    console.log(`${draft ? "draft" : "published"}  ${path}`);
  }
}

/** Case studies are composite, anonymised scenarios: always stored with isIllustrative = true so the site labels them. */
async function loadCaseStudies() {
  const entries = await loadDir<CaseStudyEntry>(join(__dirname, "content/casestudies"));
  // Covers: reuse the cover images already used by existing case studies (rotated) until real art is uploaded.
  const covers = (await prisma.caseStudyPost.findMany({ where: { isIllustrative: null }, select: { coverImage: true }, orderBy: { sortOrder: "asc" } }))
    .map((c) => c.coverImage);
  const base = await prisma.caseStudyPost.count();
  for (const [i, e] of entries.entries()) {
    const { slug, ...rest } = e;
    const data = { ...rest, readTime: readTimeFromWordCount(countWords(e.body)), isIllustrative: true, coverImage: covers.length ? covers[i % covers.length] : "" };
    if (dry) { console.log(`ok  /case-studies/${slug}  ${countWords(e.body)} words`); continue; }
    const existing = await prisma.caseStudyPost.findUnique({ where: { slug } });
    if (existing) {
      const { coverImage: _keep, ...update } = data; void _keep;
      await prisma.caseStudyPost.update({ where: { slug }, data: update });
      console.log(`updated  /case-studies/${slug}`);
    } else {
      await prisma.caseStudyPost.create({ data: { slug, sortOrder: base + i, ...data } });
      console.log(`published  /case-studies/${slug}`);
    }
  }
}

/** Real testimonials only (see prisma/content/testimonials.ts). Matched on name + company. */
async function loadTestimonials() {
  const entries = (await import("./content/testimonials")).default as TestimonialEntry[];
  if (!entries.length) { console.log("No testimonials in prisma/content/testimonials.ts — nothing to load."); return; }
  for (const [i, t] of entries.entries()) {
    if (dry) { console.log(`ok  ${t.name}${t.company ? ` · ${t.company}` : ""}`); continue; }
    const existing = await prisma.testimonial.findFirst({ where: { name: t.name, company: t.company ?? null } });
    const data = { quote: t.quote, result: t.result ?? null, name: t.name, role: t.role ?? null, company: t.company ?? null, rating: t.rating ?? 5, sortOrder: 100 + i };
    if (existing) await prisma.testimonial.update({ where: { id: existing.id }, data });
    else await prisma.testimonial.create({ data });
    console.log(`${existing ? "updated" : "created"}  ${t.name}`);
  }
}

async function main() {
  if (section === "blog") await loadBlog();
  else if (section === "solutions" || section === "industries" || section === "services") await loadEntityPages(section);
  else if (section === "casestudies") await loadCaseStudies();
  else if (section === "testimonials") await loadTestimonials();
  else throw new Error(`Unknown --section "${section}" (supported: blog, solutions, industries, services, casestudies, testimonials)`);
}
main().finally(() => prisma.$disconnect());
