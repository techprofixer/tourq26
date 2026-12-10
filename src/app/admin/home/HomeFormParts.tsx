"use client";

import { Toggle } from "@/components/admin/Toggle";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Children } from "react";
import { confirmAction } from "@/components/admin/ConfirmDialog";

// ---------------------------------------------------------------------------
// Icons (inline SVG — no icon library in this project)
// ---------------------------------------------------------------------------

export type IconProps = React.SVGProps<SVGSVGElement>;

export function RocketIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5c3 1.5 5 4.5 5 8.5 0 2-.5 3.5-1.5 5L12 19l-3.5-3c-1-1.5-1.5-3-1.5-5 0-4 2-7 5-8.5Z" />
      <circle cx="12" cy="10.5" r="1.75" />
      <path d="M8.5 15 6 21l3.5-2M15.5 15 18 21l-3.5-2" />
    </svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m21 16-5.5-5.5L4 21" />
    </svg>
  );
}

export function CarouselIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="6" y="5" width="12" height="14" rx="1.5" />
      <path d="M2 8v8M22 8v8" />
    </svg>
  );
}

export function MegaphoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 11v2a2 2 0 0 0 2 2h1l2.5 5 1.8-.9L8.8 15H10l8 4V5l-8 4H5a2 2 0 0 0-2 2Z" />
      <path d="M18 9.5a4 4 0 0 1 0 5" />
    </svg>
  );
}

export function TagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M11.5 3H5a2 2 0 0 0-2 2v6.5a2 2 0 0 0 .59 1.41l8.5 8.5a2 2 0 0 0 2.82 0l6.5-6.5a2 2 0 0 0 0-2.82l-8.5-8.5A2 2 0 0 0 11.5 3Z" />
      <circle cx="8" cy="8" r="1.5" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="7.5" width="19" height="12" rx="2" />
      <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5M2.5 13h19" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3 2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.9 6.4 20.1l1.4-6.3-4.8-4.3 6.4-.6Z" />
    </svg>
  );
}

export function FolderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.6l2 2.5H19.5A1.5 1.5 0 0 1 21 9v8.5A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  );
}

export function DocIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 3.5h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" />
      <path d="M14 3.5v4h4M8 12h8M8 15.5h8M8 8.5h3" />
    </svg>
  );
}

export const ACCENT: Record<string, { badge: string; icon: string }> = {
  rose: { badge: "bg-destructive/10", icon: "text-destructive" },
  indigo: { badge: "bg-indigo-500/10", icon: "text-indigo-600" },
  blue: { badge: "bg-primary/10", icon: "text-primary" },
  amber: { badge: "bg-warning/10", icon: "text-warning" },
  emerald: { badge: "bg-success/10", icon: "text-success" },
  sky: { badge: "bg-primary/10", icon: "text-primary" },
  purple: { badge: "bg-purple-500/10", icon: "text-purple-600" },
  teal: { badge: "bg-teal-500/10", icon: "text-teal-600" },
  slate: { badge: "bg-slate-500/10", icon: "text-slate-600" },
};

export function IconBadge({ icon: Icon, accent }: { icon: (p: IconProps) => React.ReactElement; accent: keyof typeof ACCENT }) {
  const c = ACCENT[accent];
  return (
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${c.badge} ${c.icon}`}>
      <Icon className="h-[18px] w-[18px]" aria-hidden />
    </span>
  );
}

export function SectionCard({ id, active, children }: { id: string; active: boolean; children: React.ReactNode }) {
  const [header, ...body] = Children.toArray(children);
  return (
    <section id={id} hidden={!active} className="card-flat !p-0">
      <div className="border-b border-border/60 px-6 py-5">{header}</div>
      <div className="space-y-5 px-6 pb-6 pt-5">{body}</div>
    </section>
  );
}

/** Title block for a SectionCard: icon, title, description and live/hidden status. */
export function SectionHeader({
  icon,
  accent,
  title,
  description,
  enabled,
}: {
  icon: (p: IconProps) => React.ReactElement;
  accent: keyof typeof ACCENT;
  title: string;
  description?: string;
  enabled?: boolean;
}) {
  return (
    <span className="flex items-start gap-3">
      <IconBadge icon={icon} accent={accent} />
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-display text-lg font-semibold text-foreground">{title}</span>
          {enabled === undefined ? null : <StatusBadge tone={enabled ? "success" : "neutral"}>{enabled ? "Live" : "Hidden"}</StatusBadge>}
        </span>
        {description ? <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span> : null}
      </span>
    </span>
  );
}

/** Toolbar row inside a card body: optional on/off switch + AI action. */
export function SectionToolbar({
  enabled,
  onEnabledChange,
  enabledLabel,
  action,
}: {
  enabled?: boolean;
  onEnabledChange?: (v: boolean) => void;
  enabledLabel?: string;
  action?: React.ReactNode;
}) {
  if (enabled === undefined && !action) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted/30 px-4 py-2.5">
      {enabled !== undefined && onEnabledChange ? (
        <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground">
          <Toggle checked={enabled} onChange={onEnabledChange} label={enabledLabel ?? "Show this section"} />
          {enabledLabel ?? "Show this section on the homepage"}
        </label>
      ) : (
        <span />
      )}
      {action}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared field / list helpers
// ---------------------------------------------------------------------------

export function ReorderButtons({ index, count, onMove, onRemove }: { index: number; count: number; onMove: (from: number, to: number) => void; onRemove: (index: number) => void }) {
  const btn =
    "flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground disabled:opacity-30 disabled:hover:bg-transparent";
  return (
    <div className="flex items-center gap-1.5">
      <button type="button" aria-label="Move up" title="Move up" disabled={index === 0} onClick={() => onMove(index, index - 1)} className={btn}>
        ↑
      </button>
      <button type="button" aria-label="Move down" title="Move down" disabled={index === count - 1} onClick={() => onMove(index, index + 1)} className={btn}>
        ↓
      </button>
      <button
        type="button"
        aria-label="Remove item"
        title="Remove"
        onClick={() => {
          void confirmAction({
            title: "Remove this item?",
            description: "You can still discard unsaved changes before saving.",
            confirmLabel: "Remove",
            danger: true,
          }).then((ok) => ok && onRemove(index));
        }}
        className={`${btn} text-[color:var(--app-destructive)] hover:text-[color:var(--app-destructive)]`}
      >
        ✕
      </button>
    </div>
  );
}

export function ImagePreview({ src, alt }: { src: string; alt: string }) {
  if (!src.trim()) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="mt-2 h-24 w-full rounded-md border border-border object-cover"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

