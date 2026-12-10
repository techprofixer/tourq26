"use client";

/**
 * Accessible on/off switch. Without `description` it renders just the switch (the label is its
 * accessible name, for use beside a heading); with one it renders a label + helper text row.
 */
export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  const switchEl = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        checked ? "bg-primary" : "bg-border"
      }`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
  if (description === undefined) return switchEl;
  return (
    <div className="flex items-start justify-between gap-3">
      <span>
        <span className="block text-[13px] font-medium text-foreground">{label}</span>
        <span className="block text-[12px] leading-snug text-muted-foreground">{description}</span>
      </span>
      {switchEl}
    </div>
  );
}
