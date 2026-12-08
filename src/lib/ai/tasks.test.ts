import { describe, expect, it } from "vitest";
import { deriveFullPageBrief, targetWordsFromBrief } from "./tasks";

describe("deriveFullPageBrief", () => {
  it("reads the target length from the brief", () => {
    expect(targetWordsFromBrief("Page title: x\nTarget length (words): 2000")).toBe(2000);
    expect(targetWordsFromBrief("Page title: x")).toBe(0);
  });

  it("works out words per section from the target, section and FAQ counts", () => {
    const out = deriveFullPageBrief("Target length (words): 2000\nNumber of sections: 8\nNumber of FAQs: 6");
    expect(out).toMatch(/Words per section: about 180/);
  });

  it("keeps an editor-chosen words-per-section and does nothing without a target", () => {
    const own = "Target length (words): 2000\nWords per section: 300";
    expect(deriveFullPageBrief(own)).toBe(own);
    expect(deriveFullPageBrief("Page title: x")).toBe("Page title: x");
  });
});
