import { NextResponse } from "next/server";
import { readSiteContent } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

/** RFC 9116 security contact file. The contact is the site's own configured email — never invented. */
export async function GET() {
  const [site, siteUrl] = await Promise.all([readSiteContent(), getSiteUrl()]);
  const email = site.org.email.trim();
  if (!email) return new NextResponse("Not found", { status: 404 });

  // Expires is required by the RFC; a rolling 1-year window means it never silently goes stale.
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();
  const body = [
    `Contact: mailto:${email}`,
    `Expires: ${expires}`,
    "Preferred-Languages: en",
    `Canonical: ${siteUrl.replace(/\/$/, "")}/.well-known/security.txt`,
    "",
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
