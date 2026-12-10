import { renderOgCard, OG_SIZE } from "@/lib/og-card";
import { readBlogPosts } from "@/lib/content";
export const alt = "Blog post";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await readBlogPosts()).find((p) => p.slug === slug);
  return renderOgCard({ label: "Blog", title: post?.title ?? "Blog", description: post?.description });
}
