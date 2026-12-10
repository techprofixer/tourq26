import Link from "next/link";

/** Shared section heading block: eyebrow + H2 on the left, intro + optional "view all" link on the right. */
export default function SectionHeader({
  id,
  eyebrow,
  heading,
  intro,
  href,
  linkLabel,
  dark = false,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: string;
  href?: string;
  linkLabel?: string;
  /** Use on `band-dark` sections. */
  dark?: boolean;
}) {
  return (
    <header className="grid gap-4 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-7">
        <p className={`mono-eyebrow ${dark ? "text-white/60" : "text-muted-foreground"}`}>{eyebrow}</p>
        <h2 id={id} className={`display-xl mt-3 ${dark ? "text-white" : "text-foreground"}`}>
          {heading}
        </h2>
      </div>
      {intro || href ? (
        <div className="flex flex-col justify-end gap-2 lg:col-span-5">
          {intro ? (
            <p className={`text-[16px] leading-[1.5] ${dark ? "text-white/70" : "text-muted-foreground"}`}>{intro}</p>
          ) : null}
          {href && linkLabel ? (
            <Link href={href} className={`mono-button inline-flex items-center gap-1 hover:underline ${dark ? "text-white" : "text-foreground"}`}>
              {linkLabel} →
            </Link>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
