import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { readSiteContent } from "@/lib/content";
import FloatingWidgets from "@/components/FloatingWidgets";
import MetaPixel from "@/components/MetaPixel";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import AnalyticsClickTracker from "@/components/AnalyticsClickTracker";
import UtmCapture from "@/components/UtmCapture";
import { isFeatureEnabled } from "@/lib/feature-flags";
import { readBrandContent } from "@/lib/brand-content";
import { absoluteAssetUrl } from "@/lib/brand-assets";
import { buildThemeVars, themeFontSlugs, themeVarsToCss } from "@/lib/theme";
import JsonLd from "@/components/JsonLd";
import { INDEXABLE_ROBOTS, organizationId, websiteId, organizationJsonLd as organizationJsonLdFor } from "@/lib/seo";

// Display sans — closest open-source match to the brand's custom "The Future"
// face (DESIGN.md → typography). Inter at 400/500 with negative tracking is
// the canonical substitute.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Uppercase mono — substitute for PP Neue Montreal Mono.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Safety net: on-demand revalidation (revalidatePath("/", "layout")) covers site-setting
// edits, but this bounds staleness to an hour even if that call is ever missed.
export const revalidate = 3600;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export async function generateMetadata(): Promise<Metadata> {
  const [site, brand] = await Promise.all([readSiteContent(), readBrandContent()]);
  const siteUrl = site.siteUrl.replace(/\/$/, "");
  return {
    metadataBase: new URL(siteUrl),
    ...(brand.faviconUrl ? { icons: { icon: brand.faviconUrl } } : {}),
    title: {
      default: site.defaultTitle,
      template: site.titleTemplate,
    },
    description: site.defaultDescription,
    keywords: site.keywords?.length ? site.keywords : undefined,
    authors: [{ name: site.siteName, url: siteUrl }],
    creator: site.siteName,
    robots: site.robotsNoIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : INDEXABLE_ROBOTS,
    ...(site.googleSiteVerification || site.bingSiteVerification
      ? {
          verification: {
            ...(site.googleSiteVerification ? { google: site.googleSiteVerification } : {}),
            ...(site.bingSiteVerification
              ? { other: { "msvalidate.01": site.bingSiteVerification } }
              : {}),
          },
        }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: site.siteName,
      title: site.ogTitle,
      description: site.ogDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${site.siteName} | Your Trusted Technology Partner`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.twitterTitle,
      description: site.twitterDescription,
      images: ["/opengraph-image"],
      ...(site.twitterSite
        ? { site: `@${site.twitterSite}`, creator: `@${site.twitterSite}` }
        : {}),
    },
    // No root-level `alternates.canonical`: it would be inherited by every page that doesn't set
    // its own, silently canonicalising them to the homepage. Each indexable page sets its own.
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [site, showWhatsApp, showChatAssistant, leadPopupFlag, contactFormFlag, brand] = await Promise.all([
    readSiteContent(),
    isFeatureEnabled("floating_whatsapp"),
    isFeatureEnabled("floating_chat_assistant"),
    isFeatureEnabled("lead_popup"),
    isFeatureEnabled("marketing_contact_form"),
    readBrandContent(),
  ]);
  const siteUrl = site.siteUrl.replace(/\/$/, "");

  const themeCss = themeVarsToCss(buildThemeVars(brand));
  const googleFontsSlugs = themeFontSlugs(brand);

  const organizationJsonLd = organizationJsonLdFor({
    siteUrl,
    siteName: site.siteName,
    description: site.defaultDescription,
    logo: absoluteAssetUrl(siteUrl, brand.logoUrl || "/icon.png"),
    sameAs: site.sameAs,
    org: site.org,
  });

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(siteUrl),
    name: site.siteName,
    url: siteUrl,
    description: site.defaultDescription,
    publisher: { "@id": organizationId(siteUrl) },
    inLanguage: "en",
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      {googleFontsSlugs.length || themeCss ? (
        <head>
          {googleFontsSlugs.length ? (
            <>
              <link rel="preconnect" href="https://fonts.googleapis.com" />
              <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </>
          ) : null}
          {googleFontsSlugs.map((slug) => (
            // Non-render-blocking: fetched as print media, switched to all by the script below.
            <link
              key={slug}
              rel="stylesheet"
              href={`https://fonts.googleapis.com/css2?family=${slug}&display=swap`}
              media="print"
              data-brand-font=""
            />
          ))}
          {googleFontsSlugs.length ? (
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "document.querySelectorAll('link[data-brand-font]').forEach(function(l){l.media='all'})",
              }}
            />
          ) : null}
          {googleFontsSlugs.length ? (
            <noscript>
              {googleFontsSlugs.map((slug) => (
                <link key={slug} rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${slug}&display=swap`} />
              ))}
            </noscript>
          ) : null}
          {themeCss ? <style id="brand-theme" dangerouslySetInnerHTML={{ __html: themeCss }} /> : null}
        </head>
      ) : null}
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-white px-4 py-2 text-sm font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <MetaPixel />
        <GoogleAnalytics />
        <AnalyticsClickTracker />
        <UtmCapture />
        {children}
        <FloatingWidgets whatsapp={showWhatsApp} chat={showChatAssistant} leadPopup={leadPopupFlag && contactFormFlag} />
      </body>
    </html>
  );
}
