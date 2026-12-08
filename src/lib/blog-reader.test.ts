import { describe, expect, it } from "vitest";
import { addHeadingIds, readingMinutes, splitReaderBlocks, uniqueId } from "./blog-reader";
import type { CmsBlock } from "@/lib/cms/blocks";

describe("addHeadingIds", () => {
  it("anchors h2/h3, lists only h2 in the index, and keeps ids unique", () => {
    const taken = new Set<string>();
    const { html, toc } = addHeadingIds("<h2>Why it matters</h2><p>x</p><h3>Detail</h3><h2>Why it matters</h2>", taken);
    expect(html).toContain('<h2 id="why-it-matters">');
    expect(html).toContain('<h3 id="detail">');
    expect(html).toContain('<h2 id="why-it-matters-2">');
    expect(toc.map((t) => t.heading)).toEqual(["Why it matters", "Why it matters"]);
  });

  it("keeps an existing id and decodes entities in the label", () => {
    const { html, toc } = addHeadingIds('<h2 id="custom">Build &amp; buy</h2>', new Set());
    expect(html).toContain('id="custom"');
    expect(toc[0]).toEqual({ id: "custom", heading: "Build & buy" });
  });

  it("shares uniqueness with later block headings", () => {
    const taken = new Set<string>();
    addHeadingIds("<h2>Pricing</h2>", taken);
    expect(uniqueId("Pricing", taken)).toBe("pricing-2");
  });
});

describe("splitReaderBlocks", () => {
  const b = (type: string, extra = {}) => ({ type, id: type, ...extra }) as unknown as CmsBlock;
  it("separates takeaways, FAQ and unsupported blocks, preserving flow order", () => {
    const parts = splitReaderBlocks([
      b("hero"),
      b("contentSection", { id: "a" }),
      b("summary", { items: ["x"] }),
      b("featureGrid"),
      b("entityGrid"),
      b("faq", { items: [] }),
      b("cta"),
    ]);
    expect(parts.summary?.type).toBe("summary");
    expect(parts.faq?.type).toBe("faq");
    expect(parts.flow.map((x) => x.type)).toEqual(["contentSection", "featureGrid", "cta"]);
    expect(parts.other.map((x) => x.type)).toEqual(["entityGrid"]);
  });
});

describe("readingMinutes", () => {
  it("rounds at 220 wpm with a 1-minute floor", () => {
    expect(readingMinutes(887)).toBe(4);
    expect(readingMinutes(40)).toBe(1);
  });
});
