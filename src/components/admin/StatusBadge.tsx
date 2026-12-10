type Tone = "success" | "warning" | "danger" | "neutral" | "info";

const TONES: Record<Tone, string> = {
  success: "bg-success/10 text-success",
  warning: "bg-[var(--app-accent-muted)] text-foreground",
  danger: "bg-destructive/10 text-destructive",
  info: "bg-primary/10 text-primary",
  neutral: "bg-muted text-muted-foreground",
};

/** Small pill for statuses (draft, published, lead state, score bands). */
export function StatusBadge({ tone = "neutral", children }: { tone?: Tone; children: React.ReactNode }) {
  return <span className={`mono-label inline-flex items-center rounded-full px-2 py-0.5 ${TONES[tone]}`}>{children}</span>;
}
