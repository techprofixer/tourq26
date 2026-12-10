import { ImageResponse } from "next/og";
import { ogLogoDataUri } from "@/lib/og-logo";

export const OG_SIZE = { width: 1200, height: 630 } as const;

/** Shared 1200x630 share card for the per-slug `opengraph-image` routes (blog, freebies, case studies). */
export async function renderOgCard(params: {
  /** Small label next to the logo, e.g. "Blog". */
  label: string;
  title: string;
  description?: string;
  /** Optional accent line above the title (e.g. a case study's industry). */
  kicker?: string;
  /** Second colour stop of the background gradient. */
  accent?: string;
}) {
  const { label, title, description, kicker, accent = "#161c26" } = params;
  const logo = await ogLogoDataUri();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 56,
          background: `linear-gradient(145deg, #07090e 0%, ${accent} 42%, #0f172a 100%)`,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
          <img src={logo} alt="" height={44} style={{ height: 44 }} />
          <span style={{ fontSize: 18, color: "#64748b", marginLeft: 12 }}>{label}</span>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 20 }}>
          {kicker ? <div style={{ fontSize: 18, color: "#fbbf24", fontWeight: 600 }}>{kicker}</div> : null}
          <div
            style={{
              fontSize: title.length > 70 ? 40 : 52,
              fontWeight: 700,
              color: "#f1f5f9",
              lineHeight: 1.15,
              maxHeight: 280,
              overflow: "hidden",
            }}
          >
            {title.length > 160 ? `${title.slice(0, 157)}…` : title}
          </div>
          {description ? (
            <div style={{ fontSize: 22, color: "#94a3b8", lineHeight: 1.4, maxHeight: 100, overflow: "hidden" }}>
              {description.length > 140 ? `${description.slice(0, 137)}…` : description}
            </div>
          ) : null}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
