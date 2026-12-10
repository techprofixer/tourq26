"use client";

import { type CmsBlock } from "@/lib/cms/blocks";
import { TextField } from "@/components/admin/TextField";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { AiGenerateButton, longFormExtraFields } from "@/components/admin/AiGenerateButton";

export function BlockFields({
  block,
  pageTitle,
  pageContext,
  pageFocusKeyword,
  pageSecondaryKeywords,
  onChange,
}: {
  block: CmsBlock;
  pageTitle: string;
  pageContext: string;
  pageFocusKeyword: string;
  pageSecondaryKeywords: string;
  onChange: (patch: Partial<CmsBlock>) => void;
}) {
  if (block.type === "hero") {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2 flex justify-end">
          <AiGenerateButton<{ eyebrow: string; heading: string; subheading: string }>
            task="heroCopy"
            variant="inline"
            context={{
              topic: [pageTitle, pageContext].filter(Boolean).join(" — ") || "this page",
              purpose: "convert a first-time visitor into a lead",
            }}
            onResult={({ eyebrow, heading, subheading }) => onChange({ eyebrow, heading, subheading })}
          />
        </div>
        <TextField label="Eyebrow" value={block.eyebrow ?? ""} onChange={(v) => onChange({ eyebrow: v })} />
        <TextField label="Heading" value={block.heading} onChange={(v) => onChange({ heading: v })} />
        <TextField
          label="Subheading"
          value={block.subheading ?? ""}
          onChange={(v) => onChange({ subheading: v })}
          className="sm:col-span-2"
          textarea
          rows={4}
        />
        <TextField
          label="Primary CTA label"
          value={block.primaryCtaLabel ?? ""}
          onChange={(v) => onChange({ primaryCtaLabel: v })}
        />
        <TextField
          label="Primary CTA href"
          value={block.primaryCtaHref ?? ""}
          onChange={(v) => onChange({ primaryCtaHref: v })}
        />
        <TextField
          label="Secondary CTA label"
          value={block.secondaryCtaLabel ?? ""}
          onChange={(v) => onChange({ secondaryCtaLabel: v })}
        />
        <TextField
          label="Secondary CTA href"
          value={block.secondaryCtaHref ?? ""}
          onChange={(v) => onChange({ secondaryCtaHref: v })}
        />
      </div>
    );
  }

  if (block.type === "summary") {
    return (
      <div className="space-y-4">
        <TextField
          label="Heading"
          value={block.heading ?? ""}
          onChange={(v) => onChange({ heading: v })}
        />
        <p className="text-xs text-muted-foreground">
          2–5 standalone sentences that directly answer the page&apos;s main question. Each should make sense
          quoted on its own — this is the text AI Overviews, ChatGPT and Perplexity are most likely to cite.
        </p>
        <ul className="space-y-2">
          {block.items.map((item, i) => (
            <li key={`${block.id}-sum-${i}`} className="flex items-start gap-2">
              <span className="mono-label pt-2.5 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <textarea
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                rows={2}
                value={item}
                onChange={(e) =>
                  onChange({ items: block.items.map((it, idx) => (idx === i ? e.target.value : it)) })
                }
              />
              <button
                type="button"
                className="btn-base btn-secondary !px-2 !py-1 text-xs"
                disabled={block.items.length <= 1}
                onClick={() => onChange({ items: block.items.filter((_, idx) => idx !== i) })}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn-base btn-secondary"
          onClick={() => onChange({ items: [...block.items, ""] })}
        >
          Add takeaway
        </button>
      </div>
    );
  }

  if (block.type === "contentSection") {
    return (
      <div className="grid gap-3">
        <TextField label="Eyebrow" value={block.eyebrow ?? ""} onChange={(v) => onChange({ eyebrow: v })} />
        <TextField label="Heading" value={block.heading ?? ""} onChange={(v) => onChange({ heading: v })} />
        <div className="block text-sm">
          <span className="flex items-baseline justify-between gap-2">
            <span className="mono-label text-muted-foreground">Body</span>
            <AiGenerateButton<string>
              task="longFormBody"
              variant="inline"
              context={{
                title: block.heading || pageTitle,
                contentType: pageTitle ? `section of the page "${pageTitle}"` : "page section",
                brief: pageContext || block.heading || pageTitle,
              }}
              onResult={(html) => onChange({ bodyHtml: html })}
              extraFields={longFormExtraFields({
                primaryKeyword: pageFocusKeyword,
                secondaryKeywords: pageSecondaryKeywords,
              })}
            />
          </span>
          <div className="mt-1.5">
            <RichTextEditor
              value={block.bodyHtml}
              onChange={(html) => onChange({ bodyHtml: html })}
              placeholder="Write the section body…"
              minHeight="12rem"
            />
          </div>
        </div>
        <ImageUploadField
          label="Image (optional)"
          value={block.image?.url ?? ""}
          onChange={(url, asset) =>
            onChange({
              image: url
                ? {
                    url,
                    alt: asset?.alt || block.image?.alt || "",
                    title: asset?.title || block.image?.title || undefined,
                  }
                : undefined,
            })
          }
          helpText="Shown on the right side of this section, next to the body text."
          meta={block.image?.url ? { alt: block.image.alt ?? "", title: block.image.title ?? "" } : undefined}
          onMetaChange={({ alt, title }) =>
            onChange({ image: block.image?.url ? { ...block.image, alt, title: title || undefined } : block.image })
          }
        />
      </div>
    );
  }

  if (block.type === "cta") {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2 flex justify-end">
          <AiGenerateButton<{ heading: string; body: string; primaryCtaLabel: string }>
            task="ctaCopy"
            variant="inline"
            context={{
              purpose: pageTitle
                ? `Convince a visitor to take the next step on the "${pageTitle}" page`
                : "Convince a visitor to take the next step",
              audience: "a prospective client evaluating this page",
            }}
            onResult={({ heading, body, primaryCtaLabel }) => onChange({ heading, body, primaryCtaLabel })}
          />
        </div>
        <TextField label="Eyebrow" value={block.eyebrow ?? ""} onChange={(v) => onChange({ eyebrow: v })} />
        <TextField label="Heading" value={block.heading} onChange={(v) => onChange({ heading: v })} />
        <div className="block text-sm sm:col-span-2">
          <span className="mono-label text-muted-foreground">Body</span>
          <div className="mt-1.5">
            <RichTextEditor
              value={block.body ?? ""}
              onChange={(html) => onChange({ body: html })}
              placeholder="Optional supporting copy…"
              minHeight="8rem"
            />
          </div>
        </div>
        <TextField
          label="Primary CTA label"
          value={block.primaryCtaLabel ?? ""}
          onChange={(v) => onChange({ primaryCtaLabel: v })}
        />
        <TextField
          label="Primary CTA href"
          value={block.primaryCtaHref ?? ""}
          onChange={(v) => onChange({ primaryCtaHref: v })}
        />
        <TextField
          label="Secondary CTA label"
          value={block.secondaryCtaLabel ?? ""}
          onChange={(v) => onChange({ secondaryCtaLabel: v })}
        />
        <TextField
          label="Secondary CTA href"
          value={block.secondaryCtaHref ?? ""}
          onChange={(v) => onChange({ secondaryCtaHref: v })}
        />
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input
            type="checkbox"
            checked={!!block.dark}
            onChange={(e) => onChange({ dark: e.target.checked })}
          />
          Dark band
        </label>
      </div>
    );
  }

  if (block.type === "entityGrid") {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mono-label text-muted-foreground">Catalogue</span>
          <select
            className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2"
            value={block.kind}
            onChange={(e) => onChange({ kind: e.target.value as typeof block.kind })}
          >
            <option value="SERVICE">Services</option>
            <option value="SOLUTION">Solutions</option>
            <option value="INDUSTRY">Industries</option>
            <option value="TECHNOLOGY">Technologies</option>
            <option value="LOCATION">Locations</option>
          </select>
          <span className="mt-1 block text-xs text-muted-foreground">
            Cards are pulled live from Admin → CMS → Entities — only entries with a
            published page show up.
          </span>
        </label>
        <TextField label="Eyebrow" value={block.eyebrow ?? ""} onChange={(v) => onChange({ eyebrow: v })} />
        <TextField
          label="Heading"
          value={block.heading ?? ""}
          onChange={(v) => onChange({ heading: v })}
          className="sm:col-span-2"
        />
      </div>
    );
  }

  if (block.type === "faq") {
    return (
      <div className="space-y-4">
        <TextField
          label="Heading"
          value={block.heading ?? ""}
          onChange={(v) => onChange({ heading: v })}
        />
        <ul className="space-y-4">
          {block.items.map((item, i) => (
            <li
              key={`${block.id}-faq-${i}`}
              className="rounded-md border border-border/50 bg-background/60 p-3"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="mono-label text-muted-foreground">
                  Q{String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <AiGenerateButton<{ question: string; answer: string }>
                    task="faqItem"
                    variant="inline"
                    context={{
                      topic: pageTitle || block.heading,
                      pageContext,
                      existing: block.items
                        .filter((_, idx) => idx !== i)
                        .map((it) => it.question)
                        .join(" | "),
                    }}
                    onResult={({ question, answer }) => {
                      const items = block.items.map((it, idx) =>
                        idx === i ? { ...it, question, answer } : it,
                      );
                      onChange({ items });
                    }}
                  />
                  <button
                    type="button"
                    className="btn-base btn-secondary !px-2 !py-1 text-xs"
                    onClick={() =>
                      onChange({
                        items: block.items.filter((_, idx) => idx !== i),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
              <TextField
                label="Question"
                value={item.question}
                onChange={(v) => {
                  const items = block.items.map((it, idx) =>
                    idx === i ? { ...it, question: v } : it,
                  );
                  onChange({ items });
                }}
              />
              <div className="mt-3 block text-sm">
                <span className="mono-label text-muted-foreground">Answer</span>
                <div className="mt-1.5">
                  <RichTextEditor
                    value={item.answer}
                    onChange={(html) => {
                      const items = block.items.map((it, idx) =>
                        idx === i ? { ...it, answer: html } : it,
                      );
                      onChange({ items });
                    }}
                    placeholder="Write the answer…"
                    minHeight="7rem"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn-base btn-secondary"
          onClick={() =>
            onChange({
              items: [
                ...block.items,
                { question: "New question?", answer: "<p>Answer goes here.</p>" },
              ],
            })
          }
        >
          Add FAQ item
        </button>
      </div>
    );
  }

  if (block.type === "featureGrid") {
    return (
      <div className="space-y-4">
        <TextField
          label="Heading"
          value={block.heading ?? ""}
          onChange={(v) => onChange({ heading: v })}
        />
        <ul className="space-y-3">
          {block.items.map((item, i) => (
            <li
              key={`${block.id}-feat-${i}`}
              className="rounded-md border border-border/50 bg-background/60 p-3"
            >
              <div className="mb-2 flex justify-end gap-2">
                <AiGenerateButton<{ title: string; description: string }>
                  task="itemCopy"
                  variant="inline"
                  context={{
                    theme: [block.heading, pageTitle].filter(Boolean).join(" — "),
                    kind: "feature",
                    existing: block.items.filter((_, idx) => idx !== i).map((it) => it.title),
                  }}
                  onResult={({ title: t, description }) => {
                    const items = block.items.map((it, idx) =>
                      idx === i ? { ...it, title: t, description } : it,
                    );
                    onChange({ items });
                  }}
                />
                <button
                  type="button"
                  className="btn-base btn-secondary !px-2 !py-1 text-xs"
                  onClick={() =>
                    onChange({
                      items: block.items.filter((_, idx) => idx !== i),
                    })
                  }
                >
                  Remove
                </button>
              </div>
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => {
                  const items = block.items.map((it, idx) =>
                    idx === i ? { ...it, title: v } : it,
                  );
                  onChange({ items });
                }}
              />
              <TextField
                label="Description"
                value={item.description}
                onChange={(v) => {
                  const items = block.items.map((it, idx) =>
                    idx === i ? { ...it, description: v } : it,
                  );
                  onChange({ items });
                }}
                textarea
          rows={4}
                className="mt-2"
              />
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn-base btn-secondary"
          onClick={() =>
            onChange({
              items: [
                ...block.items,
                { title: "New feature", description: "Short description." },
              ],
            })
          }
        >
          Add feature
        </button>
      </div>
    );
  }

  if (block.type === "stats" || block.type === "process") {
    const isStats = block.type === "stats";
    const rows: { a: string; b: string }[] = isStats
      ? block.items.map((it) => ({ a: it.value, b: it.label }))
      : block.steps.map((st) => ({ a: st.title, b: st.description }));
    const commit = (next: { a: string; b: string }[]) =>
      onChange(
        isStats
          ? { items: next.map((r) => ({ value: r.a, label: r.b })) }
          : { steps: next.map((r) => ({ title: r.a, description: r.b })) },
      );
    const max = isStats ? 4 : 8;
    return (
      <div className="space-y-4">
        <TextField label="Eyebrow" value={block.eyebrow ?? ""} onChange={(v) => onChange({ eyebrow: v })} />
        <TextField label="Heading" value={block.heading ?? ""} onChange={(v) => onChange({ heading: v })} />
        <ul className="space-y-3">
          {rows.map((row, i) => (
            <li key={`${block.id}-row-${i}`} className="rounded-md border border-border/50 bg-background/60 p-3">
              <div className="mb-2 flex justify-end">
                <button
                  type="button"
                  className="btn-base btn-secondary !px-2 !py-1 text-xs"
                  onClick={() => commit(rows.filter((_, idx) => idx !== i))}
                >
                  Remove
                </button>
              </div>
              <TextField
                label={isStats ? "Value (e.g. 40%)" : "Step title"}
                value={row.a}
                onChange={(v) => commit(rows.map((r, idx) => (idx === i ? { ...r, a: v } : r)))}
              />
              <TextField
                label={isStats ? "Label" : "Description"}
                value={row.b}
                textarea={!isStats}
                rows={4}
                className="mt-2"
                onChange={(v) => commit(rows.map((r, idx) => (idx === i ? { ...r, b: v } : r)))}
              />
            </li>
          ))}
        </ul>
        {rows.length < max ? (
          <button
            type="button"
            className="btn-base btn-secondary"
            onClick={() =>
              commit([...rows, isStats ? { a: "00%", b: "New metric" } : { a: "New step", b: "Short description." }])
            }
          >
            {isStats ? "Add metric" : "Add step"}
          </button>
        ) : null}
      </div>
    );
  }

  return null;
}

