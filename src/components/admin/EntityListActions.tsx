"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { confirmAction } from "@/components/admin/ConfirmDialog";

export function EntityListActions({
  editHref,
  deleteUrl,
  confirmMessage,
}: {
  editHref: string;
  deleteUrl: string;
  confirmMessage: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (!(await confirmAction({ title: "Delete this item?", description: confirmMessage, confirmLabel: "Delete", danger: true }))) return;
    setBusy(true);
    setError("");
    const res = await fetch(deleteUrl, { method: "DELETE" });
    setBusy(false);
    if (res.ok) router.refresh();
    else setError("Failed to delete");
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <Link
        href={editHref}
        className="mono-button rounded-sm border border-border bg-background px-2.5 py-1 text-foreground transition-colors hover:border-foreground"
      >
        EDIT
      </Link>
      <button
        type="button"
        onClick={handleDelete}
        disabled={busy}
        className="mono-button rounded-sm border border-transparent bg-destructive/10 px-2.5 py-1 text-destructive transition-colors hover:bg-destructive/20 disabled:opacity-50"
      >
        {busy ? "…" : "DELETE"}
      </button>
      {error ? <span role="alert" className="text-xs text-destructive">{error}</span> : null}
    </div>
  );
}
