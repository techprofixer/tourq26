import Link from "next/link";
import type { RelatedLinkGroup } from "@/lib/related-links";
import Reveal from "@/components/motion/Reveal";
import SpotlightGrid from "@/components/motion/SpotlightGrid";

/**
 * Case studies surfaced right before the FAQ and closing call to action on service and solution
 * pages: a visitor weighing an engagement wants evidence before the ask, not after it.
 */
export function ProofStrip({ group }: { group: RelatedLinkGroup | undefined }) {
  const links = group?.links.slice(0, 3) ?? [];
  if (links.length === 0) return null;

  return (
    <section className="border-t border-hairline band-light" aria-labelledby="proof-heading">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-eyebrow flex items-center gap-3 text-muted-foreground">
              <span className="h-px w-8 bg-foreground/30" aria-hidden /> RELATED WORK
            </p>
            <h2 id="proof-heading" className="display-md mt-4 max-w-[26ch] text-balance text-foreground">
              See how we&apos;ve approached similar problems
            </h2>
          </div>
          <Link href="/case-studies" className="mono-button text-foreground hover:underline">
            ALL CASE STUDIES →
          </Link>
        </div>
        <SpotlightGrid className="mt-8 grid gap-4 md:grid-cols-3">
          {links.map((link, i) => (
            <li key={link.href}>
              <Reveal delay={i * 80} className="h-full">
                <Link
                  href={link.href}
                  className="card-flat card-hover spotlight-card group flex h-full flex-col gap-3 sm:p-7"
                >
                  <span className="mono-label text-muted-foreground">CASE STUDY</span>
                  <span className="text-[18px] font-medium leading-snug text-foreground">{link.title}</span>
                  {link.description ? (
                    <span className="line-clamp-3 text-[14.5px] leading-relaxed text-muted-foreground">
                      {link.description}
                    </span>
                  ) : null}
                  <span className="mono-label mt-auto pt-2 text-foreground transition-transform group-hover:translate-x-0.5">
                    READ THE STORY →
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </SpotlightGrid>
      </div>
    </section>
  );
}
