import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { readChatFeedback } from "@/lib/content";
import { AdminPageHeader } from "../AdminPageHeader";
import { FeedList } from "@/components/admin/FeedList";

export default async function AdminChatFeedbackPage() {
  const ok = await isAdmin();
  if (!ok) redirect("/admin");

  const feedback = await readChatFeedback();

  return (
    <div>
      <AdminPageHeader
        crumbs={[
          { label: "Admin", href: "/admin/dashboard" },
          { label: "Chat feedback" },
        ]}
        title="Chat feedback"
        description="Thumbs up/down ratings visitors left on assistant replies. Newest first."
      />

      <FeedList
        title="Ratings"
        emptyTitle="No feedback yet"
        items={feedback.map((f) => ({
          id: f.id,
          createdAt: f.createdAt,
          content: (
            <>
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <span aria-hidden>{f.rating === "up" ? "👍" : "👎"}</span>
                {f.rating === "up" ? "Good response" : "Bad response"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                <span className="font-medium text-foreground">Q: </span>
                {f.userQuery}
              </p>
              <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
                <span className="font-medium text-foreground">A: </span>
                {f.assistantReply}
              </p>
            </>
          ),
        }))}
      />
    </div>
  );
}
