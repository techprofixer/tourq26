import Link from "next/link";
import { readFooterContent } from "@/lib/footer-content";
import { readBrandContent } from "@/lib/brand-content";
import { filterAvailableLinks } from "@/lib/nav-content";

/**
 * Footer (DESIGN.md → footer + footer-wordmark-banner).
 * 4-column nav on canvas-white, mono uppercase eyebrows for each column.
 * Below the nav, a faint "torq.studio" wordmark stretches edge-to-edge as
 * the brand's terminal sign-off (rendered in the display sans at hairline
 * tint).
 */

export default async function Footer() {
  const [{ blurb, tagline, columns: rawColumns }, brand] = await Promise.all([readFooterContent(), readBrandContent()]);
  const navColumns = await Promise.all(
    rawColumns.map(async (col) => ({ ...col, links: await filterAvailableLinks(col.links) })),
  );
  const year = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="band-light border-t border-hairline"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      {/* Brand summary + columns */}
      <div className="mx-auto w-full max-w-[1280px] px-4 pt-16 pb-12 sm:px-6 sm:pt-20 lg:px-8 lg:pt-[80px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Torq Studio home"
              className="inline-flex items-center font-display text-[24px] font-medium tracking-[-0.02em] text-foreground transition-opacity hover:opacity-80"
            >
              {brand.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brand.logoUrl} alt="Torq Studio" height={40} className="h-10 w-auto" loading="lazy" />
              ) : (
                <>
                  torq<span className="brand-gradient-text">.studio</span>
                </>
              )}
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-[1.5] text-muted-foreground">
              {blurb}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-base btn-primary">
                Talk to an engineer
              </Link>
              <Link href="/services" className="btn-base btn-outline">
                Our services
              </Link>
            </div>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {navColumns.map((col, ci) => (
              <div key={col.eyebrow}>
                <p id={`footer-col-${ci}`} className="mono-eyebrow text-muted-foreground">{col.eyebrow}</p>
                <ul aria-labelledby={`footer-col-${ci}`} className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={`${col.eyebrow}-${link.href}`}>
                      <Link
                        href={link.href}
                        className="text-[15px] leading-snug text-foreground/85 transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-muted-foreground">
            © {year} TORQ STUDIO · ALL RIGHTS RESERVED
          </p>
          <p className="mono-label text-muted-foreground">
            {tagline}
          </p>
        </div>
      </div>

      {/* Wordmark banner — terminal sign-off */}
      <div aria-hidden className="overflow-hidden">
        <span className="wordmark-banner">torq.studio</span>
      </div>
    </footer>
  );
}
