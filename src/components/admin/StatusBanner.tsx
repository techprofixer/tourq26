type Kind = "error" | "success" | "info";

const STYLES: Record<Kind, string> = {
  error: "border-destructive/30 bg-destructive/10 text-destructive",
  success: "border-success/30 bg-success/10 text-success",
  info: "border-border bg-muted text-foreground",
};

/** Inline status message. Errors are announced assertively, others politely. */
export function StatusBanner({ kind, children }: { kind: Kind; children: React.ReactNode }) {
  return (
    <p role={kind === "error" ? "alert" : "status"} className={`rounded-md border px-3 py-2 text-sm ${STYLES[kind]}`}>
      {children}
    </p>
  );
}
