import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { listChatQueryLog } from "@/lib/content";
import { AdminPageHeader } from "../AdminPageHeader";
import { FeedList } from "@/components/admin/FeedList";

export default async function AdminChatLogsPage() {
  const ok = await isAdmin();
  if (!ok) redirect("/admin");

  const logs = await listChatQueryLog(200);

  return (
    <div>
      <AdminPageHeader
        crumbs={[
          { label: "Admin", href: "/admin/dashboard" },
          { label: "Chat logs" },
        ]}
        title="Chat logs"
        description="Every question visitors have asked the assistant — typed or picked from a suggestion. Most recent 200, newest first."
      />

      <FeedList
        title="Queries"
        emptyTitle="No queries logged yet"
        items={logs.map((l) => ({
          id: l.id,
          createdAt: l.createdAt,
          content: (
            <>
              <p className="text-sm leading-relaxed text-foreground/90">{l.query}</p>
              {l.fromSuggestion ? <span className="mono-label mt-1 inline-block text-muted-foreground">via suggestion</span> : null}
            </>
          ),
        }))}
      />
    </div>
  );
}
