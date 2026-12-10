import { renderOgCard, OG_SIZE } from "@/lib/og-card";
import { freebies } from "@/data/freebies";
export const alt = "Free resource";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const freebie = freebies.find((f) => f.slug === slug);
  return renderOgCard({
    label: "Free resource",
    title: freebie?.title ?? "Free resource",
    description: freebie?.description,
    accent: "#1e1b4b",
  });
}
