import { TECH_MARQUEE } from "@/data/home-sections";

/** Slim technology strip under the hero. Duplicated list is aria-hidden; reduced-motion shows a static wrap. */
export default function TechMarquee() {
  return (
    <section aria-label="Technologies we build with" className="border-b border-hairline bg-[var(--app-muted)]">
      <div className="container-page flex items-center gap-4 py-3">
        <p className="mono-label hidden shrink-0 text-muted-foreground sm:block">BUILT WITH</p>
        <div className="marquee-mask min-w-0 flex-1 overflow-hidden">
          <ul className="marquee-track flex w-max items-center gap-6">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((t, i) => (
              <li
                key={`${t}-${i}`}
                data-clone={i >= TECH_MARQUEE.length ? "" : undefined}
                aria-hidden={i >= TECH_MARQUEE.length ? true : undefined}
                className="whitespace-nowrap text-[14px] font-medium text-foreground/70"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
