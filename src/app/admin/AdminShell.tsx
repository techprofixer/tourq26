"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { DEFAULT_LOGO_URL } from "@/lib/brand-assets";
import type { AdminBadgeCounts } from "@/lib/admin-counts";
import { AdminNav } from "./AdminNav";
import { LogoutButton } from "./LogoutButton";

/** Admin chrome: top bar, desktop sidebar, mobile drawer and the scrolling content area. */
export function AdminShell({
  counts,
  maintenanceOn,
  children,
}: {
  counts: AdminBadgeCounts;
  maintenanceOn: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-background text-foreground">
      <header className="shrink-0 border-b border-border/60 bg-background/95 backdrop-blur">
        <div className="flex h-12 items-center justify-between gap-3 px-4 lg:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="admin-drawer"
              onClick={() => setOpen((v) => !v)}
              className="-ml-2 flex h-10 w-10 items-center justify-center rounded-md hover:bg-muted lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
            <Link href="/admin/dashboard" className="flex items-center gap-2 text-foreground">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={DEFAULT_LOGO_URL} alt="Torq Studio" height={24} className="h-6 w-auto" />
              <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">Admin</span>
            </Link>
          </div>
          <div className="flex items-center gap-4 text-[13px]">
            {maintenanceOn ? (
              <Link
                href="/admin/feature-flags"
                className="rounded-full bg-destructive/10 px-2.5 py-1 text-[12px] font-medium text-destructive"
              >
                Maintenance on
              </Link>
            ) : null}
            <Link href="/" target="_blank" className="text-muted-foreground transition-colors hover:text-foreground">
              View site <span aria-hidden>↗</span>
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className="hidden w-56 shrink-0 overflow-y-auto border-r border-border/60 bg-muted/30 px-3 py-4 lg:block">
          <AdminNav counts={counts} />
        </aside>

        {open ? (
          <div className="fixed inset-0 top-12 z-40 lg:hidden">
            <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
            <div id="admin-drawer" className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-background px-3 py-4 shadow-xl">
              <AdminNav counts={counts} onNavigate={() => setOpen(false)} />
            </div>
          </div>
        ) : null}

        <main id="main-content" className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-background">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-5 lg:px-6 lg:py-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
