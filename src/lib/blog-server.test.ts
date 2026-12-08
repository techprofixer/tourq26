import { describe, expect, it } from "vitest";
import { countWords } from "./blog-server";

describe("countWords", () => {
  it("counts real words across body HTML and blocks", () => {
    const blocks = [
      { type: "summary", id: "s", heading: "Key takeaways", items: ["One two three."] },
    ] as Parameters<typeof countWords>[1];
    expect(countWords("<p>Hello <strong>big</strong> world</p>", blocks)).toBe(3 + 2 + 3);
  });

  it("ignores stray punctuation and HTML entities", () => {
    expect(countWords("<p>Fast &mdash; cheap | good &amp; safe &nbsp; – done</p>")).toBe(5);
  });

  it("is zero for empty content", () => {
    expect(countWords("", [])).toBe(0);
    expect(countWords(undefined)).toBe(0);
  });
});
