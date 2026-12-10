"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AdminBadgeCounts } from "@/lib/admin-counts";

type Item = { href: string; label: string; badge?: number };
type Group = { id: string; label: string; items: Item[] };

function buildGroups(c: AdminBadgeCounts): Group[] {
  return [
    {
      id: "overview",
      label: "Overview",
      items: [
        { href: "/admin/dashboard", label: "Dashboard" },
        { href: "/admin/activity", label: "Activity" },
      ],
    },
    {
      id: "content",
      label: "Content",
      items: [
        { href: "/admin/home", label: "Homepage" },
        { href: "/admin/cms/pages", label: "Pages" },
        { href: "/admin/cms/entities", label: "Entities" },
        { href: "/admin/blog", label: "Blog", badge: c.blog },
        { href: "/admin/case-studies", label: "Case studies", badge: c.caseStudies },
        { href: "/admin/testimonials", label: "Testimonials" },
        { href: "/admin/pricing", label: "Pricing" },
        { href: "/admin/media", label: "Media" },
      ],
    },
    {
      id: "inbox",
      label: "Inbox & leads",
      items: [
        { href: "/admin/contact", label: "Contact form", badge: c.contact },
        { href: "/admin/leads", label: "Business systems audit", badge: c.newLeads },
      ],
    },
    {
      id: "chatbot",
      label: "Chatbot",
      items: [
        { href: "/admin/knowledge-base", label: "Knowledge base" },
        { href: "/admin/chat-feedback", label: "Feedback", badge: c.chatFeedback },
        { href: "/admin/chat-logs", label: "Logs" },
      ],
    },
    {
      id: "site",
      label: "Site",
      items: [
        { href: "/admin/brand", label: "Brand & SEO" },
        { href: "/admin/seo", label: "SEO health" },
        { href: "/admin/navigation", label: "Navigation" },
        { href: "/admin/footer", label: "Footer" },
        { href: "/admin/redirects", label: "Redirects" },
        { href: "/admin/feature-flags", label: "Feature flags" },
      ],
    },
  ];
}

/** Admin navigation list, shared by the desktop sidebar and the mobile drawer. */
export function AdminNav({ counts, onNavigate }: { counts: AdminBadgeCounts; onNavigate?: () => void }) {
  const pathname = usePathname() || "";
  return (
    <nav aria-label="Admin" className="flex flex-col gap-5">
      {buildGroups(counts).map((group) => (
        <div key={group.id}>
          <p className="mono-eyebrow px-3 text-muted-foreground/80">{group.label}</p>
          <ul className="mt-1.5 space-y-0.5">
            {group.items.map((item) => {
              const active =
                pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(`${item.href}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-9 items-center justify-between rounded-md px-3 py-1.5 text-[13.5px] transition-colors ${
                      active
                        ? "bg-foreground text-background"
                        : "text-foreground/80 hover:bg-muted/60 hover:text-foreground"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && item.badge > 0 ? (
                      <span
                        className={`mono-label rounded-full px-1.5 py-0.5 tabular-nums ${
                          active ? "bg-background/15 text-background" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
