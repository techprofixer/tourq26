/** Static content for the pinned home-page sections (tech marquee, proof band, stack, engagement models). */

export const TECH_MARQUEE = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Swift", "Kotlin", "React Native", "Flutter",
  "PostgreSQL", "MongoDB", "AWS", "Azure", "Google Cloud", "Docker", "OpenAI", "LangChain",
] as const;

/** Commitments we state elsewhere on the site, shown as a compact proof band (no unverifiable stats). */
export const PROOF_ITEMS = [
  { value: 24, suffix: "h", label: "Reply to every enquiry" },
  { value: 100, suffix: "%", label: "Code and cloud ownership is yours" },
  { value: 1, suffix: "wk", label: "Demo cadence on staging" },
  { value: 30, suffix: "min", label: "Free discovery call" },
] as const;

export const TECH_STACK = [
  { title: "Web & frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Backend & APIs", items: ["Node.js", "Python", "REST & GraphQL", "Webhooks & integrations"] },
  { title: "Mobile", items: ["iOS (Swift)", "Android (Kotlin)", "React Native", "Flutter"] },
  { title: "Cloud & DevOps", items: ["AWS", "Azure", "Google Cloud", "Docker & CI/CD"] },
  { title: "Data & AI", items: ["PostgreSQL", "MongoDB", "LLM workflows", "RAG & automation"] },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-scope project",
    description: "A defined build with written scope, milestones and acceptance criteria. Best for MVPs and bounded features.",
    points: ["Written estimate after discovery", "Milestone-based delivery", "Staging demo each sprint"],
    href: "/services",
    cta: "See services",
  },
  {
    title: "Dedicated team",
    description: "Engineers embedded in your rituals and tooling for ongoing roadmaps and continuous delivery.",
    points: ["Works in your tracker and repos", "Scale up or down monthly", "Shared ownership of outcomes"],
    href: "/services/remote-it",
    cta: "Remote engineering",
  },
  {
    title: "Advisory & audits",
    description: "Architecture reviews, build-vs-buy decisions and delivery planning before you commit budget.",
    points: ["Written assessment and risk register", "Vendor and stack comparison", "Hands-on, not slideware"],
    href: "/services/technical-consulting",
    cta: "Technical consulting",
  },
] as const;
