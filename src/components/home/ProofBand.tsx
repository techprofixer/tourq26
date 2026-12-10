import CountUp from "@/components/motion/CountUp";
import { PROOF_ITEMS } from "@/data/home-sections";

/** Compact band of delivery commitments (the same ones stated on service and contact pages). */
export default function ProofBand() {
  return (
    <section aria-label="How we work" className="band-dark border-t border-[var(--brand-hairline-on-dark)]">
      <dl className="container-page grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
        {PROOF_ITEMS.map((p) => (
          <div key={p.label}>
            <dt className="order-2 mt-1 text-[14px] leading-snug text-white/65">{p.label}</dt>
            <dd className="stat-number text-[36px] leading-none text-white tabular-nums sm:text-[44px]">
              <CountUp value={String(p.value)} />
              <span className="ml-0.5 text-[20px] text-[var(--brand-accent)]">{p.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
