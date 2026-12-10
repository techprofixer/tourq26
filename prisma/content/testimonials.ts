import type { TestimonialEntry } from "./types";

/**
 * Real client testimonials, loaded with:  npx tsx prisma/load-content.ts --section testimonials
 *
 * Add only quotes a client has actually given and approved for publication. Example entry:
 *   { quote: "…", result: "…", name: "First Last", role: "CTO", company: "Company", rating: 5 }
 * Entries are matched on name + company, so re-running updates in place. Empty list = nothing happens.
 */
const testimonials: TestimonialEntry[] = [];

export default testimonials;
