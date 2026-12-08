"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Mobile-only booking button on conversion pages. Appears once the visitor has read past the hero
 * and tucks away near the page end, where the page's own call to action takes over. Leaves the
 * right edge free for the chat bubble.
 */
export function StickyMobileCta({ href, label = "Book a free call" }: { href: string; label?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(window.scrollY > 700 && window.scrollY < max - 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 left-4 right-20 z-40 transition-all duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <Link
        href={href}
        tabIndex={show ? 0 : -1}
        className="btn-base btn-primary w-full justify-center shadow-lg"
      >
        {label} <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
