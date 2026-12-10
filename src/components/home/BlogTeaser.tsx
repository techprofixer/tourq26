import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/marketing/SectionHeader";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { publishedBlogPosts, readBlogPosts } from "@/lib/content";
import { isFeatureEnabled } from "@/lib/feature-flags";

/** Three latest posts: fresh internal links and topical depth for the home page. Hidden when the blog is off. */
export default async function BlogTeaser() {
  if (!(await isFeatureEnabled("marketing_blog"))) return null;
  const posts = publishedBlogPosts(await readBlogPosts()).slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <section id="insights" className="band-light border-t border-hairline" aria-labelledby="insights-heading">
      <div className="container-page section">
        <SectionHeader
          id="insights-heading"
          eyebrow="INSIGHTS"
          heading="Practical guides from our engineers."
          href="/blog"
          linkLabel="ALL ARTICLES"
        />
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {posts.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 70} className="h-full">
                <BlogPostCard post={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
