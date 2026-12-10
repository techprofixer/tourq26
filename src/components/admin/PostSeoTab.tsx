"use client";

import { AiGenerateButton } from "@/components/admin/AiGenerateButton";
import { SerpPreview } from "@/components/admin/SerpPreview";
import { SocialPreview } from "@/components/admin/SocialPreview";
import { BlogEditorInsights } from "@/components/admin/BlogEditorInsights";

/** "SEO" tab of the post editor: generate meta, SERP/social previews and on-page insights. */
export function PostSeoTab(p: {
  siteUrl: string;
  siteName: string;
  cfg: { publicBase: string; kicker: string; seoHint: string };
  title: string;
  description: string;
  seoTitle: string;
  focusKeyword: string;
  excerpt: string;
  body: string;
  bodyText: string;
  coverImage: string;
  effectiveSlug: string;
  noContent: boolean;
  generateSeo: () => void;
  applyAiMeta: (r: { metaTitle: string; metaDescription: string }) => void;
}) {
  const {
    siteUrl, siteName, cfg, title, description, seoTitle, focusKeyword, excerpt, body, bodyText, coverImage,
    effectiveSlug, noContent, generateSeo, applyAiMeta,
  } = p;
  return (
  <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground">{cfg.seoHint}</p>
      <div className="flex items-center gap-2">
        <button type="button" className="btn-base btn-secondary" onClick={generateSeo} disabled={noContent}>
          Generate from content
        </button>
        <AiGenerateButton<{ metaTitle: string; metaDescription: string }>
          task="seoMetaPair"
          context={{ title, focusKeyword, bodyText: bodyText || excerpt || description }}
          onResult={applyAiMeta}
          label="Generate with AI"
          disabled={noContent}
        />
      </div>
    </div>
    <SerpPreview
      siteUrl={siteUrl}
      path={effectiveSlug ? `${cfg.publicBase}/${effectiveSlug}` : cfg.publicBase}
      title={(seoTitle.trim() || title) + (siteName ? ` | ${siteName}` : "")}
      description={description}
    />
    <SocialPreview
      siteUrl={siteUrl}
      path={`${cfg.publicBase}/${effectiveSlug || "your-slug"}`}
      title={seoTitle.trim() || title}
      description={description}
      coverImage={coverImage.trim() || undefined}
      siteName={siteName}
      kicker={cfg.kicker}
    />
    <BlogEditorInsights
      title={title}
      description={description}
      bodyHtml={body}
      focusKeyword={focusKeyword}
      slug={effectiveSlug}
      hasCoverImage={!!coverImage.trim()}
    />
  </div>
  );
}
