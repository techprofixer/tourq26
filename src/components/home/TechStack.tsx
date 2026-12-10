import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import SectionHeader from "@/components/marketing/SectionHeader";
import { TECH_STACK } from "@/data/home-sections";

/** Technology capabilities grouped by discipline; links to the technologies hub. */
export default function TechStack() {
  return (
    <section id="technologies" className="band-light border-t border-hairline" aria-labelledby="tech-stack-heading">
      <div className="container-page section">
        <SectionHeader
          id="tech-stack-heading"
          eyebrow="TECHNOLOGY"
          heading="A modern stack, chosen for your problem."
          intro="We recommend the technology that fits your product, team and budget, not the one we happen to prefer."
          href="/technologies"
          linkLabel="ALL TECHNOLOGIES"
        />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TECH_STACK.map((g, i) => (
            <li key={g.title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="card-flat h-full">
                  <h3 className="display-sm text-foreground">{g.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {g.items.map((t) => (
                      <li key={t} className="rounded-full bg-muted px-2.5 py-1 text-[13px] text-foreground/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[14px] text-muted-foreground">
          Not sure what fits? <Link href="/contact" className="text-foreground underline underline-offset-4">Ask an engineer</Link>.
        </p>
      </div>
    </section>
  );
}
