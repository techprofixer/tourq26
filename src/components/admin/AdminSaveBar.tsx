import { StatusBanner } from "@/components/admin/StatusBanner";

/** Submit button plus error/success feedback for an admin form. Sticks to the bottom of the scroll area. */
export function AdminSaveBar({
  saving,
  error,
  success,
  label,
  successMessage = "Saved.",
  dirty,
}: {
  saving: boolean;
  error?: string;
  success?: boolean;
  label: string;
  successMessage?: string;
  /** When provided, the button is disabled until there are unsaved changes. */
  dirty?: boolean;
}) {
  return (
    <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-border/60 bg-background/95 px-4 py-3 backdrop-blur lg:-mx-6 lg:px-6">
      <button type="submit" disabled={saving || dirty === false} className="btn-base btn-primary">
        {saving ? "Saving…" : label}
      </button>
      {error ? <StatusBanner kind="error">{error}</StatusBanner> : null}
      {success && !error ? <StatusBanner kind="success">{successMessage}</StatusBanner> : null}
    </div>
  );
}
