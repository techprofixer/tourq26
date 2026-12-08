"use client";

import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { draftWordCount, lintDraft, type FullPageResult } from "@/lib/ai/full-page";

/**
 * Review step shown after a whole-page / whole-post AI draft finishes. Nothing touches the editor
 * until the editor clicks Insert, so a long generation is never lost to a misclick or a native
 * browser confirm box.
 */
export function AiDraftReviewDialog({
  draft,
  noun,
  replacing,
  autoLink,
  onInsert,
  onDiscard,
}: {
  draft: FullPageResult | null;
  /** "post" or "page" — used in the copy. */
  noun: string;
  /** What Insert will overwrite (e.g. "your current body and 3 content blocks"); empty when nothing. */
  replacing: string;
  /** When given, shows a checkbox for linking related pages automatically after insert. */
  autoLink?: { checked: boolean; onChange: (checked: boolean) => void };
  onInsert: () => void;
  onDiscard: () => void;
}) {
  const warnings = draft ? lintDraft(draft) : [];
  const audit = draft?.audit;
  const needsWork = audit?.remaining.filter((r) => r.status === "fail") ?? [];

  return (
    <Dialog open={draft !== null} onClose={onDiscard} className="relative z-50">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" aria-hidden />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="flex max-h-[calc(100dvh-2rem)] w-full max-w-2xl flex-col rounded-2xl border border-border bg-surface p-6 text-foreground shadow-2xl">
          {draft ? (
            <>
              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
                <div>
                  <DialogTitle className="font-display text-lg font-semibold">
                    Your {noun} is ready — insert it?
                  </DialogTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Review the draft below. Nothing changes in the editor until you insert it.
                  </p>
                </div>

                <div className="rounded-lg border border-border/60 bg-muted/20 p-3.5">
                  <p className="mono-label text-muted-foreground">HEADLINE</p>
                  <p className="mt-1 text-[15px] font-medium">{draft.hero.heading}</p>
                  <p className="mono-label mt-3 text-muted-foreground">META DESCRIPTION</p>
                  <p className="mt-1 text-[13px] text-muted-foreground">{draft.seo.metaDescription}</p>
                  <p className="mono-label mt-3 text-muted-foreground">STRUCTURE</p>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    ~{draftWordCount(draft).toLocaleString()} words · {draft.sections.length} sections ·{" "}
                    {draft.faqs.length} FAQs · {draft.takeaways.length} key takeaways
                  </p>
                  <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-[13px]">
                    {draft.sections.map((s, i) => (
                      <li key={i}>{s.heading}</li>
                    ))}
                  </ol>
                </div>

                {audit ? (
                  <div className="rounded-lg border border-border/60 bg-muted/20 p-3.5">
                    <p className="mono-label text-muted-foreground">SEO CHECK</p>
                    <p className="mt-1 text-[14px] font-medium">
                      {audit.passed}/{audit.total} checks passing
                    </p>
                    {needsWork.length > 0 ? (
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[12.5px] text-muted-foreground">
                        {needsWork.slice(0, 4).map((r) => (
                          <li key={r.id}>
                            {r.label}: {r.detail}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : null}

                {warnings.length > 0 ? (
                  <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5">
                    <p className="mono-label text-muted-foreground">CHECK BEFORE PUBLISHING</p>
                    <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[12.5px]">
                      {warnings.map((w) => (
                        <li key={w.code}>{w.message}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {autoLink ? (
                  <label className="flex items-start gap-2.5 text-[13px]">
                    <input
                      type="checkbox"
                      checked={autoLink.checked}
                      onChange={(e) => autoLink.onChange(e.target.checked)}
                      className="mt-0.5"
                    />
                    <span>
                      <span className="font-medium">Add internal links automatically</span>
                      <span className="block text-muted-foreground">
                        Links the first natural mention of related published pages (services, case studies,
                        other posts) — up to a few links, never inside existing links.
                      </span>
                    </span>
                  </label>
                ) : null}

                {replacing ? (
                  <p className="text-[13px] text-[color:var(--app-destructive)]">
                    Inserting will replace {replacing}.
                  </p>
                ) : null}
              </div>

              <div className="mt-4 flex shrink-0 justify-end gap-2 border-t border-border/60 pt-4">
                <button type="button" onClick={onDiscard} className="btn-base btn-outline">
                  Discard
                </button>
                <button type="button" onClick={onInsert} className="btn-base btn-primary">
                  {replacing ? `Replace & insert` : `Insert into ${noun}`}
                </button>
              </div>
            </>
          ) : null}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
