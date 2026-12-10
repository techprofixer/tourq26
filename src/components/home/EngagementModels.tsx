import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/marketing/SectionHeader";
import { ENGAGEMENT_MODELS } from "@/data/home-sections";

/** Three ways to work together, each linking to the relevant service page. */
export default function EngagementModels() {
  return (
    <section id="engagement" className="border-t border-hairline bg-[var(--app-muted)]" aria-labelledby="engagement-heading">
      <div className="container-page section">
        <SectionHeader
          id="engagement-heading"
          eyebrow="HOW WE WORK TOGETHER"
          heading="Pick the engagement that fits where you are."
          intro="From a first MVP to a long-running product team, the model follows your roadmap."
          href="/contact"
          linkLabel="TALK TO US"
        />
        <ul className="mt-6 grid gap-3 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((m, i) => (
            <li key={m.title}>
              <Reveal delay={i * 70} className="h-full">
                <article className="card-flat card-hover flex h-full flex-col">
                  <h3 className="display-md text-foreground">{m.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{m.description}</p>
                  <ul className="mt-4 space-y-1.5 text-[14px] text-foreground/80">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-accent)]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={m.href} className="mono-button mt-auto pt-5 text-foreground hover:underline">
                    {m.cta.toUpperCase()} →
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
