import { describe, expect, it } from "vitest";
import { blueprintBrief, blueprintFor } from "./page-blueprints";

describe("page blueprints", () => {
  it("gives every CMS page type an intent-specific structure", () => {
    for (const t of ["SERVICE", "SOLUTION", "INDUSTRY", "TECHNOLOGY", "LOCATION", "COMPARISON", "GUIDE", "GLOSSARY", "LANDING", "COMPANY", "CUSTOM", "BLOG", "PRICING", "CASE_STUDY"]) {
      expect(blueprintFor(t)?.sections.length).toBeGreaterThanOrEqual(3);
    }
    expect(blueprintBrief("industry")).toMatch(/INDUSTRY/);
    expect(blueprintBrief("INDUSTRY")).not.toBe(blueprintBrief("SERVICE"));
  });

  it("keeps industry pages free of invented case studies and duplicate process sections", () => {
    const brief = blueprintBrief("INDUSTRY");
    expect(brief).toMatch(/Never write a case study/);
    expect(brief).toMatch(/Do not write a section about the delivery process/);
    expect(brief).toMatch(/"process" object/);
  });

  it("returns nothing for unknown types", () => {
    expect(blueprintBrief("HOME")).toBe("");
    expect(blueprintBrief(undefined)).toBe("");
  });
});
