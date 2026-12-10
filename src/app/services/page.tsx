import { makeHubPage } from "@/components/cms/EntityHubPage";

// Safety net: on-demand revalidation covers CMS/entity edits, but this bounds staleness
// to an hour even if a revalidatePath call is ever missed.
export const revalidate = 3600;

const hub = makeHubPage({
  kind: "SERVICE",
  title: "Services",
  metaTitle: "Software Development Services: Mobile, Web, AI & Consulting",
  description:
    "Mobile apps, websites and web APIs, AI, remote engineering, and technical consulting — delivered by senior Torq Studio engineers with clear ownership and measurable outcomes.",
  eyebrow: "WHAT WE BUILD & ADVISE ON",
  showProcess: true,
  prose: {
    id: "services-how-to-choose",
    eyebrow: "CHOOSING AN ENGAGEMENT",
    heading: "Match the model to the problem, not the budget.",
    paragraphs: [
      "Each service page explains how Torq Studio delivers outcomes — not just a feature list. You will find typical engagement shapes (MVP, retainer, advisory), what good looks like for that discipline, and FAQs drawn from real client conversations.",
      "If you are unsure where to start, contact us with your constraints. We will recommend a sensible first step — often a short discovery or architecture review — before proposing a long build contract.",
    ],
  },
});

export const generateMetadata = hub.generateMetadata;
export default hub.Page;
