export type Tone = "secondary" | "accent" | "neutral";

const TONE_CLASSES: Record<Tone, string> = {
  secondary: "border-[var(--brand-secondary)]/40 text-[var(--brand-secondary)]",
  accent: "border-[var(--brand-accent)]/50 text-[var(--brand-accent)]",
  neutral: "border-white/20 text-white/60",
};

/** Status pill used inside the dark product mock-ups (torqOS). Colours follow the brand theme. */
export function ToneChip({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={`mono-label shrink-0 rounded-full border px-2 py-1 text-[11px] ${TONE_CLASSES[tone]}`}>
      {children}
    </span>
  );
}
