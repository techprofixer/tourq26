import { prisma, withDbTimeout } from "@/lib/db";
import { countNewAuditLeads } from "@/lib/audit-leads-content";

export type AdminBadgeCounts = {
  blog: number;
  contact: number;
  caseStudies: number;
  chatFeedback: number;
  newLeads: number;
};

const safe = (p: Promise<number>) => withDbTimeout(p).catch(() => 0);

/** Sidebar badge counts via `count` queries (the layout runs on every admin navigation, so it must not load whole collections). */
export async function readAdminBadgeCounts(): Promise<AdminBadgeCounts> {
  const [blog, contact, caseStudies, chatFeedback, newLeads] = await Promise.all([
    safe(prisma.blogPost.count()),
    safe(prisma.contactSubmission.count()),
    safe(prisma.caseStudyPost.count()),
    safe(prisma.chatFeedback.count()),
    countNewAuditLeads(),
  ]);
  return { blog, contact, caseStudies, chatFeedback, newLeads };
}
