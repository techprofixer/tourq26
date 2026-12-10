import { publishedBlogPosts, readBlogPosts } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";
import { readSiteContent } from "@/lib/content";
import { getResolvedFeatureFlags } from "@/lib/feature-flags";

export const revalidate = 3600;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RSS 2.0 of the newest blog posts — for feed readers, aggregators and AI crawlers. */
export async function GET() {
  const [baseUrl, site, blog, flags] = await Promise.all([
    getSiteUrl(),
    readSiteContent(),
    readBlogPosts(),
    getResolvedFeatureFlags(),
  ]);

  const items = [
    ...(flags.marketing_blog
      ? publishedBlogPosts(blog).map((p) => ({
          path: `/blog/${p.slug}`,
          title: p.title,
          description: p.description,
          body: p.body,
          date: p.dateUpdated ?? p.date,
          category: "Blog",
        }))
      : []),
  ]
    .map((i) => ({ ...i, ts: new Date(i.date).getTime() }))
    .filter((i) => !Number.isNaN(i.ts))
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 30);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
<title>${esc(site.siteName)}</title>
<link>${esc(baseUrl)}</link>
<description>${esc(site.defaultDescription)}</description>
<language>en</language>
<lastBuildDate>${new Date(items[0]?.ts ?? Date.now()).toUTCString()}</lastBuildDate>
<atom:link href="${esc(baseUrl)}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${esc(baseUrl + i.path)}</link>
<guid isPermaLink="true">${esc(baseUrl + i.path)}</guid>
<pubDate>${new Date(i.ts).toUTCString()}</pubDate>
<category>${esc(i.category)}</category>
<description>${esc(i.description ?? "")}</description>
${i.body ? `<content:encoded><![CDATA[${i.body.replace(/]]>/g, "]]&gt;")}]]></content:encoded>\n` : ""}</item>`,
  )
  .join("\n")}
</channel>
</rss>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
