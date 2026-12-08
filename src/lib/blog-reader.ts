import type { CmsBlock } from "@/lib/cms/blocks";
import { slugify } from "@/lib/slug";

/**
 * Pure helpers for the blog reading layout: heading anchors, the "In this article" index, and the
 * section order. No React, no DB — unit-tested in blog-reader.test.ts.
 */

export type TocItem = { id: string; heading: string };

const HEADING_RE = /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi;

const textOf = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

/** Returns an id not yet in `taken` (and records it), so anchors stay unique across body + blocks. */
export function uniqueId(base: string, taken: Set<string>): string {
  const root = slugify(base) || "section";
  let id = root;
  for (let n = 2; taken.has(id); n += 1) id = `${root}-${n}`;
  taken.add(id);
  return id;
}

/**
 * Adds `id`s to the `<h2>`/`<h3>` of already-sanitized HTML (the sanitizer strips ids) and returns
 * the h2 list for the index. Headings that already carry an id keep it.
 */
export function addHeadingIds(html: string, taken: Set<string>): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const out = html.replace(HEADING_RE, (_m, level: string, attrs: string, inner: string) => {
    const text = textOf(inner);
    const existing = attrs.match(/\sid\s*=\s*["']([^"']+)["']/i)?.[1];
    const id = existing ?? uniqueId(text, taken);
    if (existing) taken.add(existing);
    if (level === "2" && text) toc.push({ id, heading: text });
    return existing ? `<h${level}${attrs}>${inner}</h${level}>` : `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
  });
  return { html: out, toc };
}

/** Block types the reading column renders itself; everything else falls back to the generic renderer. */
const READER_TYPES = new Set<CmsBlock["type"]>(["summary", "contentSection", "featureGrid", "faq", "cta"]);

export type ReaderBlocks = {
  /** Key takeaways, shown first inside the article column. */
  summary: Extract<CmsBlock, { type: "summary" }> | null;
  /** Ordered content: sections, feature lists and the inline CTA, in editor order. */
  flow: CmsBlock[];
  faq: Extract<CmsBlock, { type: "faq" }> | null;
  /** Blocks the reader has no editorial layout for (e.g. catalogue grids). */
  other: CmsBlock[];
};

/** Splits a post's blocks into the pieces of the reading layout. Hero blocks are never rendered. */
export function splitReaderBlocks(blocks: CmsBlock[]): ReaderBlocks {
  const usable = blocks.filter((b) => b.type !== "hero");
  const summary = usable.find((b): b is Extract<CmsBlock, { type: "summary" }> => b.type === "summary") ?? null;
  const faq = usable.find((b): b is Extract<CmsBlock, { type: "faq" }> => b.type === "faq") ?? null;
  const flow = usable.filter((b) => b.type === "contentSection" || b.type === "featureGrid" || b.type === "cta");
  const other = usable.filter((b) => !READER_TYPES.has(b.type));
  return { summary, flow, faq, other };
}

/** Minutes to read from a word count (220 wpm), never below 1. */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 220));
}
