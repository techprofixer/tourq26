import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { readContactSubmissions } from "@/lib/content";
import { AdminPageHeader } from "../AdminPageHeader";
import { FeedList } from "@/components/admin/FeedList";

export default async function AdminContactPage() {
  const ok = await isAdmin();
  if (!ok) redirect("/admin");

  const submissions = await readContactSubmissions();

  return (
    <div>
      <AdminPageHeader
        crumbs={[
          { label: "Admin", href: "/admin/dashboard" },
          { label: "Contact" },
        ]}
        title="Contact submissions"
        description="Form submissions from the contact page. Newest first."
      />

      <FeedList
        title="Submissions"
        emptyTitle="No submissions yet"
        items={submissions.map((s) => ({
          id: s.id,
          createdAt: s.createdAt,
          content: (
            <>
              <p className="font-medium text-foreground">{s.name}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                <a href={`mailto:${s.email}`} className="text-foreground underline underline-offset-2">
                  {s.email}
                </a>
                {s.company ? ` · ${s.company}` : null}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{s.message}</p>
              {s.source || s.medium || s.campaign ? (
                <p className="mono-label mt-1.5 text-muted-foreground">
                  {[s.source, s.medium, s.campaign].filter(Boolean).join(" / ")}
                </p>
              ) : null}
            </>
          ),
        }))}
      />
    </div>
  );
}
