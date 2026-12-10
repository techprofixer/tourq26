import type { ReactNode } from "react";

/** Centered closing dark band with a slot for the action(s). For the split layout see `components/CTA.tsx`. */
export default function CtaBand({
  eyebrow,
  heading,
  body,
  footnote,
  children,
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  footnote?: string;
  children: ReactNode;
}) {
  return (
    <section className="hero-band">
      <div className="container-page section relative z-10 text-center">
        {eyebrow ? <p className="mono-eyebrow text-white/55">{eyebrow}</p> : null}
        <h2 className="display-lg mx-auto mt-4 max-w-2xl text-white">{heading}</h2>
        {body ? <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.5] text-white/70">{body}</p> : null}
        <div className="mt-8 flex flex-col items-center gap-3">
          {children}
          {footnote ? <span className="mono-label text-white/45">{footnote}</span> : null}
        </div>
      </div>
    </section>
  );
}
