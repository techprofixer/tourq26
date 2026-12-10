"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import FormField from "@/components/FormField";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { PROJECT_TOPICS, buildWhatsAppMessage, topicLabel } from "@/lib/contact-topics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { readStoredUtmParams } from "@/lib/utm";
import { track } from "@/lib/analytics";

/** Seconds on the page before the popup appears. */
const DELAY_MS = 6000;
const STORAGE_KEY = "lead-popup:v1";
const SNOOZE_AFTER_DISMISS_MS = 7 * 24 * 60 * 60 * 1000;
const SNOOZE_AFTER_SUBMIT_MS = 90 * 24 * 60 * 60 * 1000;
const SESSION_KEY = "lead-popup:shown";
/** Pages where an interruption would hurt: they already are (or lead to) a form, or aren't marketing. */
const EXCLUDED_PREFIXES = ["/contact", "/admin", "/business-systems/audit", "/privacy", "/terms", "/maintenance"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Stored = { dismissedAt?: number; submittedAt?: number };

function readStored(): Stored {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Stored;
  } catch {
    return {};
  }
}
function writeStored(patch: Stored) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readStored(), ...patch }));
  } catch {
    /* storage unavailable (private mode) — the popup just may reappear next visit */
  }
}
function isSnoozed(): boolean {
  const { dismissedAt, submittedAt } = readStored();
  const now = Date.now();
  return Boolean(
    (submittedAt && now - submittedAt < SNOOZE_AFTER_SUBMIT_MS) || (dismissedAt && now - dismissedAt < SNOOZE_AFTER_DISMISS_MS),
  );
}

/**
 * Timed lead-capture popup: a few seconds after landing (or on desktop exit intent) it asks what the
 * visitor is looking for, then stores the answer as a lead via `/api/contact` or hands it to WhatsApp.
 * Polite by design — once per session, snoozed 7 days after dismissal and 90 after a submission,
 * skipped on form/legal/admin pages, a bottom sheet on mobile (no full-screen interstitial).
 */
export default function LeadPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [topic, setTopic] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<{ name?: string; email?: string; topic?: string }>({});
  const [serverError, setServerError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  const waAvailable = Boolean(buildWhatsAppUrl("x"));
  const excluded = EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  const show = useCallback(() => {
    if (sessionStorage.getItem(SESSION_KEY) || isSnoozed()) return;
    sessionStorage.setItem(SESSION_KEY, "1");
    returnFocusTo.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    track("lead_popup_view", { page: window.location.pathname });
  }, []);

  // Trigger: timer, or desktop exit intent (cursor leaves through the top edge).
  useEffect(() => {
    if (excluded) return;
    let timer: number | undefined;
    const arm = () => {
      timer = window.setTimeout(() => {
        // Don't interrupt someone who is typing in a field.
        const el = document.activeElement;
        if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT")) arm();
        else show();
      }, DELAY_MS);
    };
    arm();
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && e.relatedTarget === null) show();
    };
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [excluded, show]);

  const close = useCallback((dismissed = true) => {
    setOpen(false);
    if (dismissed) {
      writeStored({ dismissedAt: Date.now() });
      track("lead_popup_dismiss", { page: window.location.pathname });
    }
    returnFocusTo.current?.focus?.();
  }, []);

  // Dialog a11y: Esc closes, Tab stays inside, background doesn't scroll.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close(status !== "done");
      if (e.key !== "Tab") return;
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([tabindex='-1'])");
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, status]);

  if (!open || excluded) return null;

  const validate = (needEmail: boolean) => {
    const next: typeof errors = {};
    if (!topic) next.topic = "Pick what you're looking for.";
    if (!name.trim()) next.name = "Please enter your name.";
    if (needEmail && !EMAIL_RE.test(email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const saveLead = (keepalive: boolean) => {
    const utm = readStoredUtmParams();
    const label = topicLabel(topic) ?? topic;
    return fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive,
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        message: `Topic: ${label}\nSource: Lead popup (${window.location.pathname})\n\nLooking for: ${label}`,
        website,
        utmSource: utm?.utmSource,
        utmMedium: utm?.utmMedium,
        utmCampaign: utm?.utmCampaign,
        utmTerm: utm?.utmTerm,
        utmContent: utm?.utmContent,
        landingPage: utm?.landingPage ?? window.location.pathname,
      }),
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate(true)) return;
    setStatus("sending");
    setServerError("");
    try {
      const res = await saveLead(false);
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error || "Something went wrong. Please try again.");
      }
      track("lead_submitted", { method: "email", form: "popup", topic });
      writeStored({ submittedAt: Date.now() });
      setStatus("done");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  const whatsapp = () => {
    if (!validate(false)) return;
    const url = buildWhatsAppUrl(
      buildWhatsAppMessage({
        name: name.trim(),
        topic: topicLabel(topic),
        category: "Website popup",
        from: window.location.pathname,
        email: email.trim(),
      }),
    );
    if (!url) return;
    // Synchronous inside the click so popup blockers allow it.
    window.open(url, "_blank", "noopener,noreferrer");
    track("lead_submitted", { method: "whatsapp", form: "popup", topic });
    writeStored({ submittedAt: Date.now() });
    if (EMAIL_RE.test(email.trim())) void saveLead(true).catch(() => {});
    setStatus("done");
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close"
        className="animate-fade-in absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={() => close(status !== "done")}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-popup-title"
        className="form-modern animate-sheet-up relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border border-hairline bg-background shadow-2xl sm:max-w-[30rem] sm:rounded-3xl"
      >
        <div aria-hidden className="h-1.5 w-full bg-gradient-to-r from-[var(--brand-secondary)] via-[var(--brand-accent)] to-[var(--brand-accent-2)]" />
        <button
          type="button"
          onClick={() => close(status !== "done")}
          aria-label="Close"
          className="absolute right-3 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {status === "done" ? (
          <div className="px-6 pb-8 pt-8 text-center" role="status">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </div>
            <h2 id="lead-popup-title" className="display-sm mt-4 text-foreground">
              Thanks{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""} — we&apos;ve got it.
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
              An engineer will reply within 24 hours to set up your free 30-minute call.
            </p>
            <button type="button" className="btn-base btn-primary mt-6" onClick={() => close(false)}>
              Keep browsing
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="px-5 pb-6 pt-6 sm:px-7 sm:pb-7">
            <p className="mono-eyebrow text-muted-foreground">FREE 30-MIN CONSULTATION</p>
            <h2 id="lead-popup-title" className="display-md mt-2 pr-8 text-foreground">
              What are you looking to build?
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">Takes 20 seconds. We reply within 24 hours.</p>

            <div className="mt-5" role="group" aria-label="What are you looking for?">
              <div className="flex flex-wrap gap-2">
                {PROJECT_TOPICS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    className="form-chip"
                    aria-pressed={topic === t.key}
                    onClick={() => {
                      setTopic(t.key);
                      setErrors((p) => ({ ...p, topic: undefined }));
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {errors.topic ? <p role="alert" className="mt-2 text-xs text-destructive">{errors.topic}</p> : null}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <FormField id="lp-name" label="Name" required autoComplete="name" value={name} onChange={setName} error={errors.name} />
              <FormField id="lp-email" label="Email" type="email" required autoComplete="email" value={email} onChange={setEmail} error={errors.email} />
            </div>
            {/* Honeypot: hidden from people and assistive tech. */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
            </div>

            {serverError ? <p role="alert" className="mt-3 text-sm text-destructive">{serverError}</p> : null}

            <div className="mt-5 flex flex-col gap-2.5">
              <button type="submit" disabled={status === "sending"} className="btn-base btn-primary btn-shine w-full !py-3.5">
                {status === "sending" ? "Sending…" : "Get my free consultation"} <span aria-hidden>→</span>
              </button>
              {waAvailable ? (
                <button type="button" onClick={whatsapp} className="btn-base w-full !bg-whatsapp !py-3.5 text-white hover:brightness-95">
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp instead
                </button>
              ) : null}
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">No spam. You own the code. NDA on request.</p>
          </form>
        )}
      </div>
    </div>
  );
}
