/**
 * Per-page-type content blueprints for whole-page generation. A service page, an industry page and
 * a glossary entry answer different search intents, so each gets its own required sections,
 * intent and tone instead of one generic template. Pure data + one lookup — no DB, no network.
 */

export type PageBlueprint = {
  /** What the searcher wants, in one line. */
  intent: string;
  /** Sections the page must cover, in order (headings are written by the model, keyword-aware). */
  sections: string[];
  /** Extra rules for this type. */
  rules: string[];
};

const BLUEPRINTS: Record<string, PageBlueprint> = {
  SERVICE: {
    intent: "commercial investigation: a buyer is comparing providers for this service",
    sections: [
      "What the service is and who it is for (definition in the first sentence)",
      "Problems it solves and the outcomes to expect (qualitative)",
      "Deliverables: what the client receives",
      "How we deliver it: the process, phase by phase",
      "Technology and architecture choices, with trade-offs",
      "When NOT to choose this service, and what to do instead",
      "How to choose a provider: criteria a buyer should check",
      "Engagement models and what drives cost and timeline (no invented numbers)",
    ],
    rules: ["Lead with the buyer's problem, not the company.", "End with a concrete next step, not a hard sell."],
  },
  SOLUTION: {
    intent: "solution-aware buyer: wants a specific system built (e.g. a CRM, an ERP) and needs to scope it",
    sections: [
      "What this solution is and what it replaces",
      "Core modules and features a team actually needs",
      "Build vs buy vs customise: an honest comparison",
      "Architecture, integrations and data considerations",
      "Delivery approach: MVP first, then phases",
      "Risks and mistakes to avoid",
      "What drives cost and timeline (qualitative)",
    ],
    rules: ["Name real integration types (payments, accounting, messaging) only as categories, not vendors you cannot verify."],
  },
  INDUSTRY: {
    intent: "sector-specific buyer: wants a provider who understands their regulations, workflows and data",
    sections: [
      "Software challenges specific to this industry",
      "Regulatory and compliance considerations (name frameworks only if the brief's facts include them)",
      "Typical systems and workflows we build for this sector",
      "Integration landscape: the legacy and third-party systems involved",
      "How we adapt delivery to this industry's constraints",
      "Where custom software beats off-the-shelf here, and where it does not",
    ],
    rules: ["Use sector vocabulary naturally.", "Never claim clients, certifications or results in the industry unless given in the brief's facts."],
  },
  TECHNOLOGY: {
    intent: "technology-aware evaluator: wants to know if this stack suits their project and who can build it",
    sections: [
      "What the technology is best at, in one clear definition",
      "Project types it fits, and the ones it does not",
      "How we use it: architecture patterns and project structure",
      "Performance, security and scalability considerations",
      "Common pitfalls we plan around",
      "Alternatives and when to pick them instead",
    ],
    rules: ["Be balanced: a page that admits limits earns trust and gets cited."],
  },
  LOCATION: {
    intent: "local intent: a buyer in this city or region wants a nearby or region-aware provider",
    sections: [
      "What we deliver for businesses in this location",
      "Local market context: the industries and company types here",
      "How we work with teams in this region (time zones, meetings, on-site options)",
      "Services most requested by businesses here",
      "Why a local-aware partner helps (without unverifiable claims)",
    ],
    rules: ["Only state office presence, addresses or local clients if the brief's facts say so.", "Include the place name naturally in headings."],
  },
  COMPARISON: {
    intent: "decision stage: the reader is choosing between two or more options",
    sections: [
      "The short answer: who should pick which option",
      "Side-by-side criteria: cost drivers, speed, flexibility, risk, maintenance",
      "Option A in depth: strengths and limits",
      "Option B in depth: strengths and limits",
      "Scenarios: which option wins for which situation",
      "How to decide: a checklist",
    ],
    rules: ["Open with the verdict.", "Be even-handed; no invented benchmarks or statistics."],
  },
  GUIDE: {
    intent: "informational: the reader wants to learn how to do or understand something thoroughly",
    sections: [
      "Quick answer or definition up front",
      "Why it matters and who needs it",
      "Step-by-step approach, numbered",
      "Common mistakes and how to avoid them",
      "Tools, templates or checklists",
      "What to do next",
    ],
    rules: ["Write for skimmers: short paragraphs, lists for steps.", "At least three headings phrased as questions."],
  },
  GLOSSARY: {
    intent: "definition query: 'what is X' answered precisely so it can be quoted",
    sections: [
      "One-sentence definition (the first sentence of the page, self-contained)",
      "Explanation in plain language",
      "How it works, with a concrete example",
      "Why it matters for a business",
      "Related terms and how they differ",
    ],
    rules: ["Keep it tight: definition pages win by clarity, not length.", "Name the term explicitly in every takeaway."],
  },
  LANDING: {
    intent: "campaign visitor: one offer, one action",
    sections: [
      "The offer and who it is for",
      "Problems it removes",
      "How it works in three to four steps",
      "What is included",
      "Objections answered",
    ],
    rules: ["Single focus; make the primary call to action unmissable and repeat it."],
  },
  COMPANY: {
    intent: "trust check: who are these people and can I rely on them",
    sections: ["Who we are and what we do", "How we work", "What clients can expect", "How to reach us"],
    rules: ["Only state facts present in the brief; no invented history, team size or awards."],
  },
  CUSTOM: {
    intent: "category hub: orient the visitor and route them to the right detail page",
    sections: ["What this category covers", "How to choose between the options", "Where to start"],
    rules: ["Link generously (using only the allowed internal paths) with descriptive anchors."],
  },
  PRICING: {
    intent: "cost research: a buyer wants to understand what drives price and how engagements are structured",
    sections: [
      "How pricing works at a glance (models, not numbers you cannot verify)",
      "What drives cost: scope, integrations, team, timeline, compliance",
      "Engagement models compared: fixed scope, time and materials, dedicated team",
      "What is included, and what is billed separately",
      "How to get an accurate estimate: what to prepare",
      "Ways to control cost without cutting quality",
    ],
    rules: ["Never invent prices, ranges or discounts; use only figures given in the brief's facts.", "Explain cost drivers qualitatively and end with how to request a quote."],
  },
  CASE_STUDY: {
    intent: "proof check: a buyer wants evidence the provider has solved a similar problem",
    sections: [
      "The client's situation and the problem (anonymised unless the brief names the client)",
      "Constraints: time, systems, compliance, team",
      "The approach and key decisions, with the trade-offs considered",
      "What was built: architecture and features",
      "Results (only figures given in the brief's facts; otherwise describe outcomes qualitatively)",
      "Lessons learned",
    ],
    rules: ["Never invent metrics, client names or quotes.", "Mark illustrative examples as illustrative."],
  },
  BLOG: {
    intent: "informational: the reader wants an expert answer to a specific question",
    sections: [
      "Direct answer in the opening",
      "Context: why this question matters",
      "The reasoning or framework, step by step",
      "A worked example or scenario",
      "Common mistakes",
      "Next steps",
    ],
    rules: ["Editorial voice, not a sales page. A soft call to action only."],
  },
};

/** Blueprint for a page-type key (e.g. "SERVICE"); null for unknown types. */
export function blueprintFor(pageTypeKey: string | undefined | null): PageBlueprint | null {
  return (pageTypeKey && BLUEPRINTS[pageTypeKey.toUpperCase()]) || null;
}

/** Brief block describing the blueprint, or "" when the type has none. */
export function blueprintBrief(pageTypeKey: string | undefined | null): string {
  const bp = blueprintFor(pageTypeKey);
  if (!bp) return "";
  return [
    `Page blueprint (${String(pageTypeKey).toUpperCase()}) — search intent: ${bp.intent}.`,
    "Cover these in order, as the page's sections (merge or split to fit the section count in the brief; keep the order):",
    ...bp.sections.map((s, i) => `${i + 1}. ${s}`),
    ...bp.rules.map((r) => `Rule: ${r}`),
  ].join("\n");
}
