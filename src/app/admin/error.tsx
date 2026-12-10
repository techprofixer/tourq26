"use client";

import { StatusBanner } from "@/components/admin/StatusBanner";

/** Admin error boundary: keeps the shell usable and shows what went wrong instead of the generic Next error page. */
export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl space-y-4 py-10">
      <h1 className="display-sm text-foreground">Something went wrong</h1>
      <StatusBanner kind="error">{error.message || "Unexpected error."}</StatusBanner>
      {error.digest ? <p className="mono-label text-muted-foreground">REF {error.digest}</p> : null}
      <button type="button" onClick={reset} className="btn-base btn-primary">
        Try again
      </button>
    </div>
  );
}
