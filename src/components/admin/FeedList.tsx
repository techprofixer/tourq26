import { EmptyState } from "@/components/admin/EmptyState";
import { formatDateTime } from "@/lib/date-format";

export type FeedItem = { id: string; createdAt: string; content: React.ReactNode };

/** Compact timestamped list for inbox-style admin pages (contact form, chat feedback, chat logs). */
export function FeedList({
  title,
  items,
  emptyTitle,
}: {
  title: string;
  items: FeedItem[];
  emptyTitle: string;
}) {
  if (items.length === 0) return <div className="mt-6"><EmptyState title={emptyTitle} /></div>;
  return (
    <section className="mt-6">
      <h2 className="text-base font-semibold text-foreground">
        {title} <span className="text-muted-foreground">({items.length})</span>
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li
            key={it.id}
            className="flex flex-col gap-2 rounded-lg border border-border/50 bg-muted/30 px-4 py-3 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="min-w-0 pr-4">{it.content}</div>
            <time className="mono-label shrink-0 text-muted-foreground" dateTime={it.createdAt}>
              {formatDateTime(it.createdAt)}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
