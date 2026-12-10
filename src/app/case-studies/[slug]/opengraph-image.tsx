import { renderOgCard, OG_SIZE } from "@/lib/og-card";
import { getCaseStudyBySlug } from "@/lib/case-studies-content";
export const alt = "Case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  return renderOgCard({
    label: "Case study",
    title: study?.title ?? "Case study",
    kicker: study?.industry ?? "Torq Studio",
    accent: "#1c1410",
  });
}
