"use client";

import Link from "next/link";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/** CTA link that fires an analytics event before navigating (audit, demo/booking, …). */
export default function TrackedCtaLink({
  href,
  event,
  ctaId,
  params,
  className,
  children,
}: {
  href: string;
  event: AnalyticsEvent;
  ctaId: string;
  /** Extra analytics params, e.g. `{ product: "torqos" }`. */
  params?: Record<string, unknown>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={className} onClick={() => track(event, { cta_id: ctaId, ...params })}>
      {children}
    </Link>
  );
}
