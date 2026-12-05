/** Final Torq Studio logo files (public/images/brand). The dark variant has white "torq" for dark backgrounds. */
export const DEFAULT_LOGO_URL = "/images/brand/torq-logo.png";
export const DEFAULT_LOGO_DARK_URL = "/images/brand/torq-logo-dark.png";
export const DEFAULT_ICON_URL = "/images/brand/torq-icon.png";

/** Turns a site-relative path into an absolute URL (crawlers and JSON-LD need absolute logo URLs). */
export function absoluteAssetUrl(siteUrl: string, url: string): string {
  return /^https?:\/\//i.test(url) ? url : `${siteUrl.replace(/\/$/, "")}${url.startsWith("/") ? "" : "/"}${url}`;
}
