/**
 * Checks editorial content: word count, heading structure, banned words, unique slugs/keywords.
 *   npx tsx prisma/validate-content.ts [--section blog|solutions|industries|services|casestudies]   (default: blog)
 */
import { join } from "node:path";
import { countWords } from "../src/lib/blog-server";
import type { BlogEntry, CaseStudyEntry, EntityPageEntry } from "./content/types";
import { loadDir } from "./content/shared";

const BANNED = /\b(seed|sample|lorem|ipsum|todo|tbd)\b|\[REPLACE\]/i;
const MIN_WORDS = 1900;
const MIN_CASE_WORDS = 950;
/** Case studies are illustrative, so they must not read as measured results. */
const FABRICATED_RESULT = /\d\s?%|\bpercent\b|[$€£₹]\s?\d|\b\d+(\.\d+)?\s?x\b|\b(AED|SAR|USD|EUR|INR)\s?\d/i;
const args = process.argv.slice(2);
const section = args.includes("--section") ? args[args.indexOf("--section") + 1] : "blog";

type Normalised = {
  id: string; focusKeyword: string; titleField: string; titleMax: number;
  description: string; faqs: { question: string; answer: string }[];
  text: string; h2: number; headingHtml: string; extra: string[];
};

function fromBlog(e: BlogEntry): Normalised {
  return {
    id: e.slug, focusKeyword: e.focusKeyword, titleField: e.seoTitle, titleMax: 60, description: e.description,
    faqs: e.faqs, text: `${e.body} ${e.takeaways.join(" ")}`, h2: (e.body.match(/<h2/gi) ?? []).length,
    headingHtml: e.body, extra: /<h1/i.test(e.body) ? ["body contains <h1>"] : [],
  };
}

function fromCaseStudy(e: CaseStudyEntry): Normalised {
  const extra: string[] = [];
  if (/<h1/i.test(e.body)) extra.push("body contains <h1>");
  if (FABRICATED_RESULT.test(`${e.body} ${e.metric} ${e.metricLabel} ${e.outcome} ${e.challenge}`)) extra.push("contains %/currency/multiplier figure");
  if (e.metric.length > 40) extra.push("metric too long");
  return {
    id: e.slug, focusKeyword: e.slug, titleField: e.seoTitle, titleMax: 60, description: e.description, faqs: [],
    text: `${e.body} ${e.challenge} ${e.outcome}`, h2: (e.body.match(/<h2/gi) ?? []).length, headingHtml: e.body, extra,
  };
}

function fromEntityPage(e: EntityPageEntry): Normalised {
  const html = e.sections.map((s) => s.bodyHtml).join("\n");
  const feats = e.features.map((f) => `${f.title} ${f.description}`).join(" ");
  const steps = e.process.map((f) => `${f.title} ${f.description}`).join(" ");
  const extra: string[] = [];
  if (/<h[12]/i.test(html)) extra.push("bodyHtml contains <h1>/<h2> (section heading is the H2)");
  if (e.sections.length < 6) extra.push(`only ${e.sections.length} sections`);
  if (e.features.length < 6) extra.push(`${e.features.length} feature cards`);
  if (e.process.length < 4 || e.process.length > 6) extra.push(`${e.process.length} process steps`);
  if (e.h1.length < 20) extra.push("h1 too short");
  return {
    id: e.slug, focusKeyword: e.focusKeyword, titleField: e.metaTitle, titleMax: 60, description: e.metaDescription,
    faqs: e.faqs, text: `${html} ${e.sections.map((s) => s.heading).join(" ")} ${e.subheading} ${e.takeaways.join(" ")} ${feats} ${steps}`,
    h2: e.sections.length, headingHtml: html, extra,
  };
}

async function main() {
  if (!["blog", "solutions", "industries", "services", "casestudies"].includes(section)) throw new Error(`Unknown --section "${section}"`);
  const entries: Normalised[] =
    section === "blog"
      ? (await loadDir<BlogEntry>(join(__dirname, "content/blog"))).map(fromBlog)
      : section === "casestudies"
        ? (await loadDir<CaseStudyEntry>(join(__dirname, "content/casestudies"))).map(fromCaseStudy)
        : (await loadDir<EntityPageEntry>(join(__dirname, "content", section))).map(fromEntityPage);
  const isCase = section === "casestudies";
  const slugs = new Set<string>(), kws = new Set<string>();
  let bad = 0;
  for (const e of entries) {
    const problems = [...e.extra];
    const faqText = e.faqs.map((q) => `${q.question} ${q.answer}`).join(" ");
    const words = countWords(`${e.text} ${faqText}`);
    if (words < (isCase ? MIN_CASE_WORDS : MIN_WORDS)) problems.push(`only ${words} words`);
    if (e.h2 < (isCase ? 4 : 5)) problems.push(`only ${e.h2} <h2>`);
    if (!/<h3/i.test(e.headingHtml)) problems.push("no <h3>");
    if (section === "blog" && /<h3/i.test(e.headingHtml.split(/<h2/i)[0] ?? "")) problems.push("<h3> before first <h2>");
    if (BANNED.test(JSON.stringify(e))) problems.push("banned word");
    if (e.titleField.length > e.titleMax) problems.push(`title ${e.titleField.length} chars`);
    if (e.description.length < 120 || e.description.length > 165) problems.push(`description ${e.description.length} chars`);
    if (!isCase && (e.faqs.length < 4 || e.faqs.length > 6)) problems.push(`${e.faqs.length} faqs`);
    if (slugs.has(e.id)) problems.push("duplicate slug");
    slugs.add(e.id);
    if (!isCase && kws.has(e.focusKeyword)) problems.push("duplicate focus keyword");
    kws.add(e.focusKeyword);
    console.log(`${problems.length ? "FAIL" : "ok  "} ${e.id} (${words} words)${problems.length ? " — " + problems.join("; ") : ""}`);
    if (problems.length) bad++;
  }
  console.log(`\n${entries.length} files, ${bad} failing`);
  process.exit(bad ? 1 : 0);
}
main();
