"use client";

import type { CmsBlock } from "@/lib/cms/blocks";
import { extractTextFromCmsBlocks } from "@/lib/seo-generate";
import { AiGenerateButton } from "@/components/admin/AiGenerateButton";
import { SerpPreview } from "@/components/admin/SerpPreview";
import { Icon, ICON } from "./block-icons";

const INPUT = "mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2";

function CharCount({ value, max }: { value: number; max: number }) {
  return (
    <span
      className={`mono-label tabular-nums ${value > max ? "text-[color:var(--app-destructive)]" : "text-muted-foreground"}`}
    >
      {value} / {max}
    </span>
  );
}

type Setter = (v: string) => void;

/** "Search appearance" card of the page editor: meta title/description, keywords, canonical and custom JSON-LD. */
export function PageSearchSection(p: {
  siteUrl: string;
  siteName: string;
  previewPath: string;
  title: string;
  excerpt: string;
  blocks: CmsBlock[];
  metaTitle: string;
  setMetaTitle: Setter;
  metaDescription: string;
  setMetaDescription: Setter;
  focusKeyword: string;
  setFocusKeyword: Setter;
  targetKeyword: string;
  setTargetKeyword: Setter;
  secondaryKeywords: string;
  setSecondaryKeywords: Setter;
  canonical: string;
  setCanonical: Setter;
  jsonLdCustom: string;
  setJsonLdCustom: Setter;
  jsonLdError: string | null;
  generateSeo: () => void;
}) {
  const {
    siteUrl, siteName, previewPath, title, excerpt, blocks, metaTitle, setMetaTitle, metaDescription, setMetaDescription,
    focusKeyword, setFocusKeyword, targetKeyword, setTargetKeyword, secondaryKeywords, setSecondaryKeywords,
    canonical, setCanonical, jsonLdCustom, setJsonLdCustom, jsonLdError, generateSeo,
  } = p;
  return (
  <section className="card-flat space-y-5 p-5 sm:p-6" aria-labelledby="search-heading">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 id="search-heading" className="display-sm text-foreground">
          Search appearance
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">How this page shows up in Google and AI answers.</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="btn-base btn-outline"
          onClick={generateSeo}
          disabled={!title.trim() && !excerpt.trim() && blocks.length === 0}
        >
          From content
        </button>
        <AiGenerateButton<{ metaTitle: string; metaDescription: string }>
          task="seoMetaPair"
          context={{
            title,
            focusKeyword: focusKeyword || targetKeyword,
            bodyText: extractTextFromCmsBlocks(blocks) || excerpt,
          }}
          onResult={({ metaTitle: mt, metaDescription: md }) => {
            setMetaTitle(mt);
            setMetaDescription(md);
          }}
          label="Write with AI"
          disabled={!title.trim() && !excerpt.trim() && blocks.length === 0}
        />
      </div>
    </div>

    <SerpPreview
      siteUrl={siteUrl}
      path={previewPath}
      title={(metaTitle.trim() || title || "Page title") + (siteName ? ` | ${siteName}` : "")}
      description={metaDescription || excerpt}
    />

    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block text-sm sm:col-span-2">
        <span className="flex items-center justify-between gap-2">
          <span className="mono-label text-muted-foreground">Meta title</span>
          <CharCount value={(metaTitle || title).length} max={60} />
        </span>
        <input
          className={INPUT}
          value={metaTitle}
          placeholder={title || "Defaults to page title"}
          onChange={(e) => setMetaTitle(e.target.value)}
        />
      </label>
      <label className="block text-sm sm:col-span-2">
        <span className="flex items-center justify-between gap-2">
          <span className="mono-label text-muted-foreground">Meta description</span>
          <CharCount value={metaDescription.length} max={160} />
        </span>
        <textarea
          className={INPUT}
          rows={3}
          value={metaDescription}
          placeholder="Write or generate from page content"
          onChange={(e) => setMetaDescription(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="mono-label text-muted-foreground">Focus keyword</span>
        <input
          className={INPUT}
          value={focusKeyword}
          placeholder="e.g. crm development"
          onChange={(e) => setFocusKeyword(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="mono-label text-muted-foreground">Brief target keyword</span>
        <input
          className={INPUT}
          value={targetKeyword}
          placeholder={focusKeyword || "Defaults to focus keyword"}
          onChange={(e) => setTargetKeyword(e.target.value)}
        />
      </label>
      <label className="block text-sm sm:col-span-2">
        <span className="flex items-baseline justify-between gap-2">
          <span className="mono-label text-muted-foreground">Secondary keywords</span>
          <AiGenerateButton<{ keywords: string[] }>
            task="keywordSuggestions"
            variant="inline"
            label="Suggest"
            context={{ title, bodyText: extractTextFromCmsBlocks(blocks) || excerpt }}
            onResult={({ keywords }) =>
              setSecondaryKeywords(
                Array.from(
                  new Set([
                    ...secondaryKeywords.split(",").map((s) => s.trim()).filter(Boolean),
                    ...keywords,
                  ]),
                ).join(", "),
              )
            }
            disabled={!title.trim() && blocks.length === 0}
          />
        </span>
        <input
          className={INPUT}
          value={secondaryKeywords}
          placeholder="Comma-separated"
          onChange={(e) => setSecondaryKeywords(e.target.value)}
        />
      </label>
    </div>

    <details className="group rounded-md border border-border/70">
      <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5">
        <span className="mono-label text-muted-foreground">Advanced — canonical & custom schema</span>
        <span className="text-muted-foreground transition-transform group-open:rotate-180">
          <Icon d={ICON.chevron} />
        </span>
      </summary>
      <div className="space-y-4 border-t border-border/70 p-3">
        <label className="block text-sm">
          <span className="mono-label text-muted-foreground">Canonical URL override</span>
          <input
            className={`${INPUT} font-mono text-[13px]`}
            value={canonical}
            placeholder={`${siteUrl.replace(/\/$/, "")}${previewPath}`}
            onChange={(e) => setCanonical(e.target.value)}
          />
          <span className="mt-1 block text-xs text-muted-foreground">
            Leave blank (self-canonical). Only set this when the page duplicates another URL — it is then
            left out of the sitemap and llms.txt.
          </span>
        </label>
        <label className="block text-sm">
          <span className="mono-label text-muted-foreground">Custom JSON-LD</span>
          <textarea
            className={`${INPUT} font-mono text-[12px]`}
            rows={6}
            value={jsonLdCustom}
            placeholder={'{ "@context": "https://schema.org", "@type": "HowTo", ... }'}
            onChange={(e) => setJsonLdCustom(e.target.value)}
            spellCheck={false}
          />
          <span
            className={`mt-1 block text-xs ${jsonLdError ? "text-[color:var(--app-destructive)]" : "text-muted-foreground"}`}
          >
            {jsonLdError ??
              "Appended after the auto-generated WebPage, Service/Article, Breadcrumb and FAQ schema."}
          </span>
        </label>
      </div>
    </details>
  </section>
  );
}
