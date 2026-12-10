"use client";

import { createRoot } from "react-dom/client";

type Options = { title: string; description?: string; confirmLabel?: string; danger?: boolean };

function ConfirmModal({ opts, onResult }: { opts: Options; onResult: (v: boolean) => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="presentation">
      <button type="button" aria-label="Cancel" className="absolute inset-0 bg-black/40" onClick={() => onResult(false)} />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="relative w-full max-w-sm rounded-lg border border-border bg-background p-5 shadow-xl"
        onKeyDown={(e) => e.key === "Escape" && onResult(false)}
      >
        <h2 id="confirm-title" className="display-sm text-foreground">
          {opts.title}
        </h2>
        {opts.description ? <p className="mt-2 text-sm text-muted-foreground">{opts.description}</p> : null}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" autoFocus className="btn-base btn-outline" onClick={() => onResult(false)}>
            Cancel
          </button>
          <button
            type="button"
            className={`btn-base ${opts.danger ? "bg-destructive text-white hover:opacity-90" : "btn-primary"}`}
            onClick={() => onResult(true)}
          >
            {opts.confirmLabel ?? "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Styled replacement for `window.confirm`: mounts a modal on `document.body` and resolves with the
 * user's choice. No per-component state or JSX needed:
 *   if (!(await confirmAction({ title: "Delete?", danger: true }))) return;
 */
export function confirmAction(opts: Options): Promise<boolean> {
  return new Promise((resolve) => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);
    const done = (v: boolean) => {
      root.unmount();
      host.remove();
      resolve(v);
    };
    root.render(<ConfirmModal opts={opts} onResult={done} />);
  });
}
