"use client";

import { Children, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { HomeContent, HomeSectionKey, ServiceItem, WhyUsItem, SlideItem, OfferItem } from "@/lib/home-content";
import { AiGenerateButton, COPY_EXTRA_FIELDS } from "@/components/admin/AiGenerateButton";
import { ADMIN_INPUT_CLASS as inputClass } from "@/components/admin/form-styles";
import { HomeSeoSection, type SiteSeoDefaults } from "./HomeSeoSection";

// ---------------------------------------------------------------------------
// Icons (inline SVG — no icon library in this project)
// ---------------------------------------------------------------------------

type IconProps = React.SVGProps<SVGSVGElement>;

function RocketIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5c3 1.5 5 4.5 5 8.5 0 2-.5 3.5-1.5 5L12 19l-3.5-3c-1-1.5-1.5-3-1.5-5 0-4 2-7 5-8.5Z" />
      <circle cx="12" cy="10.5" r="1.75" />
      <path d="M8.5 15 6 21l3.5-2M15.5 15 18 21l-3.5-2" />
    </svg>
  );
}

function ImageIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m21 16-5.5-5.5L4 21" />
    </svg>
  );
}

function CarouselIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="6" y="5" width="12" height="14" rx="1.5" />
      <path d="M2 8v8M22 8v8" />
    </svg>
  );
}

function MegaphoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 11v2a2 2 0 0 0 2 2h1l2.5 5 1.8-.9L8.8 15H10l8 4V5l-8 4H5a2 2 0 0 0-2 2Z" />
      <path d="M18 9.5a4 4 0 0 1 0 5" />
    </svg>
  );
}

function TagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M11.5 3H5a2 2 0 0 0-2 2v6.5a2 2 0 0 0 .59 1.41l8.5 8.5a2 2 0 0 0 2.82 0l6.5-6.5a2 2 0 0 0 0-2.82l-8.5-8.5A2 2 0 0 0 11.5 3Z" />
      <circle cx="8" cy="8" r="1.5" />
    </svg>
  );
}

function BriefcaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="7.5" width="19" height="12" rx="2" />
      <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5M2.5 13h19" />
    </svg>
  );
}

function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3 2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.9 6.4 20.1l1.4-6.3-4.8-4.3 6.4-.6Z" />
    </svg>
  );
}

function FolderIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.6l2 2.5H19.5A1.5 1.5 0 0 1 21 9v8.5A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5Z" />
    </svg>
  );
}

function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </svg>
  );
}

function DocIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 3.5h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" />
      <path d="M14 3.5v4h4M8 12h8M8 15.5h8M8 8.5h3" />
    </svg>
  );
}

const ACCENT: Record<string, { badge: string; icon: string }> = {
  rose: { badge: "bg-rose-500/10", icon: "text-rose-600" },
  indigo: { badge: "bg-indigo-500/10", icon: "text-indigo-600" },
  blue: { badge: "bg-blue-500/10", icon: "text-blue-600" },
  amber: { badge: "bg-amber-500/10", icon: "text-amber-600" },
  emerald: { badge: "bg-emerald-500/10", icon: "text-emerald-600" },
  sky: { badge: "bg-sky-500/10", icon: "text-sky-600" },
  purple: { badge: "bg-purple-500/10", icon: "text-purple-600" },
  teal: { badge: "bg-teal-500/10", icon: "text-teal-600" },
  slate: { badge: "bg-slate-500/10", icon: "text-slate-600" },
};

function IconBadge({ icon: Icon, accent }: { icon: (p: IconProps) => React.ReactElement; accent: keyof typeof ACCENT }) {
  const c = ACCENT[accent];
  return (
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${c.badge} ${c.icon}`}>
      <Icon className="h-[18px] w-[18px]" aria-hidden />
    </span>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        checked ? "bg-primary" : "bg-border"
      }`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
}

function StatusBadge({ live }: { live: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ${
        live ? "bg-emerald-500/10 text-emerald-700" : "bg-muted text-muted-foreground"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-500" : "bg-muted-foreground/50"}`} />
      {live ? "Live" : "Hidden"}
    </span>
  );
}

/**
 * One editor pane. The first child is the header (a <SectionHeader>); everything after it is the body.
 * Inactive panes stay mounted but hidden, so unsaved edits are never lost when switching sections.
 */
function SectionCard({ id, active, children }: { id: string; active: boolean; children: React.ReactNode }) {
  const [header, ...body] = Children.toArray(children);
  return (
    <section id={id} hidden={!active} className="card-flat !p-0">
      <div className="border-b border-border/60 px-6 py-5">{header}</div>
      <div className="space-y-5 px-6 pb-6 pt-5">{body}</div>
    </section>
  );
}

/** Title block for a SectionCard: icon, title, description and live/hidden status. */
function SectionHeader({
  icon,
  accent,
  title,
  description,
  enabled,
}: {
  icon: (p: IconProps) => React.ReactElement;
  accent: keyof typeof ACCENT;
  title: string;
  description?: string;
  enabled?: boolean;
}) {
  return (
    <span className="flex items-start gap-3">
      <IconBadge icon={icon} accent={accent} />
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-display text-lg font-semibold text-foreground">{title}</span>
          {enabled === undefined ? null : <StatusBadge live={enabled} />}
        </span>
        {description ? <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span> : null}
      </span>
    </span>
  );
}

/** Toolbar row inside a card body: optional on/off switch + AI action. */
function SectionToolbar({
  enabled,
  onEnabledChange,
  enabledLabel,
  action,
}: {
  enabled?: boolean;
  onEnabledChange?: (v: boolean) => void;
  enabledLabel?: string;
  action?: React.ReactNode;
}) {
  if (enabled === undefined && !action) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted/30 px-4 py-2.5">
      {enabled !== undefined && onEnabledChange ? (
        <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground">
          <Toggle checked={enabled} onChange={onEnabledChange} label={enabledLabel ?? "Show this section"} />
          {enabledLabel ?? "Show this section on the homepage"}
        </label>
      ) : (
        <span />
      )}
      {action}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared field / list helpers
// ---------------------------------------------------------------------------

function Field({
  label,
  value,
  onChange,
  textarea,
  rows = 3,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground/90">{label}</span>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} className={inputClass} />
      ) : (
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      )}
      {hint ? <span className="mt-1 block text-xs text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

function ReorderButtons({ index, count, onMove, onRemove }: { index: number; count: number; onMove: (from: number, to: number) => void; onRemove: (index: number) => void }) {
  const btn =
    "flex h-7 w-7 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted/40 hover:text-foreground disabled:opacity-30 disabled:hover:bg-transparent";
  return (
    <div className="flex items-center gap-1.5">
      <button type="button" aria-label="Move up" title="Move up" disabled={index === 0} onClick={() => onMove(index, index - 1)} className={btn}>
        ↑
      </button>
      <button type="button" aria-label="Move down" title="Move down" disabled={index === count - 1} onClick={() => onMove(index, index + 1)} className={btn}>
        ↓
      </button>
      <button
        type="button"
        aria-label="Remove item"
        title="Remove"
        onClick={() => {
          if (window.confirm("Remove this item? You can still discard unsaved changes before saving.")) onRemove(index);
        }}
        className={`${btn} text-[color:var(--app-destructive)] hover:text-[color:var(--app-destructive)]`}
      >
        ✕
      </button>
    </div>
  );
}

function reorder<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function ImagePreview({ src, alt }: { src: string; alt: string }) {
  if (!src.trim()) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="mt-2 h-24 w-full rounded-md border border-border object-cover"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}

type SectionDef = {
  id: string;
  label: string;
  /** Boolean HomeContent field that shows/hides the section; omit for always-on sections. */
  enabledKey?:
    | "offerBannerEnabled"
    | "sliderEnabled"
    | "offersEnabled"
    | "servicesEnabled"
    | "caseStudiesEnabled"
    | "whyUsEnabled"
    | "processEnabled"
    | "industriesEnabled"
    | "testimonialsEnabled"
    | "faqEnabled";
  /** One-line description of what the section currently contains, shown in the structure list. */
  summary: (d: HomeContent) => string;
};

const clip = (t: string, n = 44) => (t.trim().length > n ? `${t.trim().slice(0, n - 1)}…` : t.trim());
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const SECTIONS: SectionDef[] = [
  { id: "section-offer-banner", label: "Offer banner", enabledKey: "offerBannerEnabled", summary: (d) => clip(d.offerBannerText) || "No text yet" },
  { id: "section-hero", label: "Hero", summary: (d) => clip(d.heroHeading) },
  { id: "section-slider", label: "Image slider", enabledKey: "sliderEnabled", summary: (d) => count(d.sliderItems.length, "slide") },
  { id: "section-offers", label: "Offers", enabledKey: "offersEnabled", summary: (d) => count(d.offersItems.length, "offer") },
  { id: "section-services", label: "Services", enabledKey: "servicesEnabled", summary: (d) => count(d.servicesItems.length, "service") },
  { id: "section-case-studies", label: "Case studies", enabledKey: "caseStudiesEnabled", summary: (d) => clip(d.caseStudiesHeading) },
  { id: "section-whyus", label: "Why choose us", enabledKey: "whyUsEnabled", summary: (d) => count(d.whyUsItems.length, "reason") },
  { id: "section-process", label: "How we work", enabledKey: "processEnabled", summary: (d) => count(d.processSteps.length, "step") },
  { id: "section-industries", label: "Industries", enabledKey: "industriesEnabled", summary: (d) => clip(d.industriesHeading) },
  { id: "section-testimonials", label: "Testimonials", enabledKey: "testimonialsEnabled", summary: (d) => clip(d.testimonialsHeading) },
  { id: "section-faq", label: "FAQ", enabledKey: "faqEnabled", summary: (d) => (d.faqItems.length ? count(d.faqItems.length, "question") : "Auto-built from services") },
  { id: "section-cta", label: "Closing CTA", summary: (d) => clip(d.ctaHeading) },
  { id: "section-seo", label: "SEO & schema", summary: (d) => (d.seoMetaTitle.trim() ? clip(d.seoMetaTitle) : "Using site defaults") },
];

const SECTION_BY_KEY: Record<HomeSectionKey, string> = {
  services: "section-services",
  caseStudies: "section-case-studies",
  whyUs: "section-whyus",
  process: "section-process",
  industries: "section-industries",
  testimonials: "section-testimonials",
  faq: "section-faq",
};
const SECTION_DEF = new Map(SECTIONS.map((sec) => [sec.id, sec]));
const FIXED_TOP = ["section-offer-banner", "section-hero", "section-slider", "section-offers"];
const FIXED_BOTTOM = ["section-cta", "section-seo"];

// ---------------------------------------------------------------------------

export function HomeContentForm({ initialData, site }: { initialData: HomeContent; site: SiteSeoDefaults }) {
  const router = useRouter();
  const [data, setData] = useState(initialData);
  const [savedSnapshot, setSavedSnapshot] = useState(() => JSON.stringify(initialData));
  const dirty = JSON.stringify(data) !== savedSnapshot;

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Master/detail: the list on the left picks which section the editor on the right shows.
  const [activeId, setActiveId] = useState("section-hero");
  const selectSection = (id: string) => {
    setActiveId(id);
    // On small screens the editor sits below the list, so bring it into view.
    if (window.innerWidth < 1024) requestAnimationFrame(() => document.getElementById("home-editor")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  // Full top-to-bottom order: pinned top sections, the editable middle order, then pinned bottom sections.
  const ordered = useMemo(() => [...FIXED_TOP, ...data.sectionOrder.map((k) => SECTION_BY_KEY[k])].concat(FIXED_BOTTOM).map((id) => SECTION_DEF.get(id)!), [data.sectionOrder]);
  const isLive = (sec: SectionDef) => (sec.enabledKey ? data[sec.enabledKey] : true);
  const liveCount = ordered.filter(isLive).length;
  const moveSection = (key: HomeSectionKey, dir: -1 | 1) => {
    const pos = data.sectionOrder.indexOf(key);
    update("sectionOrder", reorder(data.sectionOrder, pos, pos + dir));
  };

  const update = <K extends keyof HomeContent>(key: K, value: HomeContent[K]) => {
    setSuccess(false);
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const save = async () => {
    setError("");
    setSuccess(false);
    setSaving(true);
    const res = await fetch("/api/admin/content/home", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setError(body.error || "Save failed");
      return;
    }
    setSavedSnapshot(JSON.stringify(data));
    setSuccess(true);
    router.refresh();
  };

  const discard = () => {
    if (!window.confirm("Discard all unsaved changes?")) return;
    setData(JSON.parse(savedSnapshot) as HomeContent);
    setError("");
    setSuccess(false);
  };

  // Ctrl/Cmd+S saves.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !saving) void save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dirty, saving, data]);

  type SectionCopy = { eyebrow: string; heading: string; intro: string };
  /** "Write intro with AI" for a section whose copy lives in `${prefix}Eyebrow/Heading/Intro`. */
  const sectionCopyAi = (prefix: "offers" | "services" | "caseStudies" | "whyUs" | "process" | "industries" | "testimonials" | "faq", section: string, items: string[]) => {
    const k = (suffix: "Eyebrow" | "Heading" | "Intro") => `${prefix}${suffix}` as keyof HomeContent;
    const set = (suffix: "Eyebrow" | "Heading" | "Intro", v: string) => {
      if (k(suffix) in data) update(k(suffix), v as never);
    };
    return (
      <AiGenerateButton<SectionCopy>
        task="sectionCopy"
        label="Write intro with AI"
        extraFields={COPY_EXTRA_FIELDS}
        context={{ section, items, currentHeading: data[k("Heading")], currentIntro: data[k("Intro")] }}
        onResult={(r) => {
          set("Eyebrow", r.eyebrow);
          set("Heading", r.heading);
          set("Intro", r.intro);
        }}
      />
    );
  };

  const updateServiceItem = (index: number, patch: Partial<ServiceItem>) => {
    update(
      "servicesItems",
      data.servicesItems.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  };

  const updateWhyUsItem = (index: number, patch: Partial<WhyUsItem>) => {
    update(
      "whyUsItems",
      data.whyUsItems.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  };

  const updateSlideItem = (index: number, patch: Partial<SlideItem>) => {
    update(
      "sliderItems",
      data.sliderItems.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  };

  const updateOfferItem = (index: number, patch: Partial<OfferItem>) => {
    update(
      "offersItems",
      data.offersItems.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
      className="mt-8 grid gap-6 lg:grid-cols-[21rem_minmax(0,1fr)] lg:items-start"
    >
      {/* Left: the page structure, top to bottom, exactly as visitors see it */}
      <aside className="lg:sticky lg:top-4">
        <div className="card-flat !p-0">
          <div className="border-b border-border/60 px-4 py-3.5">
            <h2 className="font-display text-base font-semibold text-foreground">Page structure</h2>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {liveCount} of {ordered.length} sections live. Click a section to edit it. Switch it off to hide it, use the arrows to move it.
            </p>
          </div>
          <ol className="max-h-[calc(100vh-14rem)] divide-y divide-border/50 overflow-y-auto">
            {ordered.map((sec, i) => {
              const live = isLive(sec);
              const active = activeId === sec.id;
              const key = (Object.keys(SECTION_BY_KEY) as HomeSectionKey[]).find((k) => SECTION_BY_KEY[k] === sec.id);
              const pos = key ? data.sectionOrder.indexOf(key) : -1;
              const arrow =
                "flex h-6 w-6 items-center justify-center rounded border border-border text-xs text-muted-foreground hover:bg-muted/40 hover:text-foreground disabled:opacity-25 disabled:hover:bg-transparent";
              return (
                <li key={sec.id} className={`flex items-center gap-2 px-3 py-2.5 ${active ? "bg-primary/[0.07]" : ""}`}>
                  <span className="w-5 shrink-0 text-center text-xs tabular-nums text-muted-foreground/70">{i + 1}</span>
                  <button
                    type="button"
                    onClick={() => selectSection(sec.id)}
                    aria-current={active ? "true" : undefined}
                    className="min-w-0 flex-1 rounded text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span className={`block truncate text-sm ${active ? "font-semibold text-foreground" : "font-medium text-foreground/90"} ${live ? "" : "opacity-60"}`}>
                      {sec.label}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">{live ? sec.summary(data) : "Hidden from the homepage"}</span>
                  </button>
                  {key ? (
                    <span className="flex shrink-0 flex-col gap-0.5">
                      <button type="button" aria-label={`Move ${sec.label} up`} disabled={pos === 0} onClick={() => moveSection(key, -1)} className={arrow}>
                        ↑
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${sec.label} down`}
                        disabled={pos === data.sectionOrder.length - 1}
                        onClick={() => moveSection(key, 1)}
                        className={arrow}
                      >
                        ↓
                      </button>
                    </span>
                  ) : (
                    <span className="w-6 shrink-0 text-center text-xs text-muted-foreground/50" title="Fixed position">
                      📌
                    </span>
                  )}
                  {sec.enabledKey ? (
                    <Toggle checked={live} onChange={(v) => update(sec.enabledKey!, v)} label={`Show ${sec.label}`} />
                  ) : (
                    <span className="w-11 shrink-0 text-center text-[11px] text-muted-foreground">Always on</span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <div id="home-editor" className="flex min-w-0 max-w-3xl scroll-mt-4 flex-col gap-4">
        <SectionCard id="section-offer-banner" active={activeId === "section-offer-banner"}>
          <SectionHeader
            icon={MegaphoneIcon}
            accent="amber"
            title="Offer banner"
            description="Slim promo strip above the hero, site-wide on the homepage."
            enabled={data.offerBannerEnabled}
          />
          <SectionToolbar
            enabled={data.offerBannerEnabled}
            onEnabledChange={(v) => update("offerBannerEnabled", v)}
            action={
              <AiGenerateButton<string>
                task="shortCopy"
                label="Write banner with AI"
                extraFields={COPY_EXTRA_FIELDS}
                context={{
                  purpose: "a slim promo banner above a software studio's homepage announcing a time-boxed offer — one line, max ~15 words, no emoji",
                  siteContext: data.offerBannerText,
                }}
                onResult={(text) => update("offerBannerText", text.trim())}
              />
            }
          />
          <Field label="Banner text" value={data.offerBannerText} onChange={(v) => update("offerBannerText", v)} textarea rows={2} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="CTA label" value={data.offerBannerCtaLabel} onChange={(v) => update("offerBannerCtaLabel", v)} />
            <Field label="CTA link" value={data.offerBannerCtaHref} onChange={(v) => update("offerBannerCtaHref", v)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground/90">Last day to show (optional)</label>
            <input type="date" value={data.offerBannerEndsAt} onChange={(e) => update("offerBannerEndsAt", e.target.value)} className={inputClass} />
            <p className="mt-1 text-xs text-foreground/60">The banner hides itself after this day (UTC). Leave blank for no expiry — set one for any dated offer.</p>
          </div>
          {data.offerBannerText.trim() ? (
            <div
              className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-md px-4 py-2.5 text-center text-[13px] font-medium text-white"
              style={{ background: "var(--brand-gradient)" }}
            >
              <span>{data.offerBannerText}</span>
              {data.offerBannerCtaLabel ? <span className="underline underline-offset-2">{data.offerBannerCtaLabel}</span> : null}
            </div>
          ) : null}
        </SectionCard>

        <SectionCard id="section-hero" active={activeId === "section-hero"}>
          <SectionHeader icon={RocketIcon} accent="rose" title="Hero" description="The top banner — first thing every visitor sees." />
          <SectionToolbar
            action={
              <AiGenerateButton<{
                eyebrow: string;
                heading: string;
                subheading: string;
              }>
                task="heroCopy"
                extraFields={COPY_EXTRA_FIELDS}
                context={{
                  topic: "a software studio's homepage",
                  purpose: "convert a first-time visitor into a lead",
                }}
                onResult={({ eyebrow, heading, subheading }) => {
                  update("heroEyebrow", eyebrow);
                  update("heroHeading", heading);
                  update("heroSubheading", subheading);
                }}
              />
            }
          />
          <Field label="Eyebrow" value={data.heroEyebrow} onChange={(v) => update("heroEyebrow", v)} />
          <Field label="Headline" value={data.heroHeading} onChange={(v) => update("heroHeading", v)} textarea rows={2} />
          <Field label="Subheading" value={data.heroSubheading} onChange={(v) => update("heroSubheading", v)} textarea />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Primary CTA label" value={data.heroPrimaryCtaLabel} onChange={(v) => update("heroPrimaryCtaLabel", v)} />
            <Field label="Primary CTA link" value={data.heroPrimaryCtaHref} onChange={(v) => update("heroPrimaryCtaHref", v)} />
            <Field label="Secondary CTA label" value={data.heroSecondaryCtaLabel} onChange={(v) => update("heroSecondaryCtaLabel", v)} />
            <Field label="Secondary CTA link" value={data.heroSecondaryCtaHref} onChange={(v) => update("heroSecondaryCtaHref", v)} />
            <Field label="Tertiary CTA label" value={data.heroTertiaryCtaLabel} onChange={(v) => update("heroTertiaryCtaLabel", v)} />
            <Field label="Tertiary CTA link" value={data.heroTertiaryCtaHref} onChange={(v) => update("heroTertiaryCtaHref", v)} />
          </div>
          <Field
            label="Tag ticker (one per line — e.g. Mobile apps, Web platforms…)"
            value={data.heroTags.join("\n")}
            onChange={(v) =>
              update(
                "heroTags",
                v
                  .split("\n")
                  .map((t) => t.trim())
                  .filter(Boolean),
              )
            }
            textarea
            rows={5}
          />
          <Field
            label="Rotating words — “Right now we’re building …” (one per line; blank = your service names)"
            value={data.heroRotatingWords.join("\n")}
            onChange={(v) =>
              update(
                "heroRotatingWords",
                v
                  .split("\n")
                  .map((t) => t.trim())
                  .filter(Boolean),
              )
            }
            textarea
            rows={4}
          />

          <div className="rounded-lg border border-border/60 bg-muted/20 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <IconBadge icon={ImageIcon} accent="indigo" />
                <div>
                  <p className="text-sm font-medium text-foreground">Hero image</p>
                  <p className="text-[13px] text-muted-foreground">Replaces the decorative gradient panel with a real image on the right of the hero.</p>
                </div>
              </div>
              <Toggle checked={data.heroImageEnabled} onChange={(v) => update("heroImageEnabled", v)} label="Show hero image" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Image URL" value={data.heroImageUrl} onChange={(v) => update("heroImageUrl", v)} />
              <Field label="Alt text" value={data.heroImageAlt} onChange={(v) => update("heroImageAlt", v)} />
            </div>
            <ImagePreview src={data.heroImageUrl} alt={data.heroImageAlt} />
          </div>
        </SectionCard>

        <SectionCard id="section-slider" active={activeId === "section-slider"}>
          <SectionHeader icon={CarouselIcon} accent="blue" title="Image slider" description="Optional carousel shown right after the hero." enabled={data.sliderEnabled} />
          <SectionToolbar
            enabled={data.sliderEnabled}
            onEnabledChange={(v) => update("sliderEnabled", v)}
            action={
              <AiGenerateButton<string>
                task="shortCopy"
                label="Suggest section label"
                extraFields={COPY_EXTRA_FIELDS}
                context={{ purpose: "a 2-4 word uppercase label above an image carousel of featured work on a software studio's homepage", siteContext: data.sliderHeading }}
                onResult={(text) => update("sliderHeading", text.trim())}
              />
            }
          />
          <Field label="Section label" value={data.sliderHeading} onChange={(v) => update("sliderHeading", v)} />
          <div className="space-y-4">
            {data.sliderItems.map((item, i) => (
              <div key={i} className="rounded-lg border border-border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-muted-foreground">SLIDE {i + 1}</p>
                  <div className="flex items-center gap-2">
                    <AiGenerateButton<{ title: string; description: string }>
                      task="itemCopy"
                      variant="inline"
                      context={{ theme: item.heading || data.sliderHeading || "featured studio work", kind: "image-slide overlay (heading + one-line caption)" }}
                      onResult={({ title, description }) => updateSlideItem(i, { heading: title, caption: description })}
                    />
                    <ReorderButtons
                      index={i}
                      count={data.sliderItems.length}
                      onMove={(from, to) => update("sliderItems", reorder(data.sliderItems, from, to))}
                      onRemove={(idx) =>
                        update(
                          "sliderItems",
                          data.sliderItems.filter((_, j) => j !== idx),
                        )
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Image URL" value={item.imageUrl} onChange={(v) => updateSlideItem(i, { imageUrl: v })} />
                  <Field label="Alt text" value={item.alt} onChange={(v) => updateSlideItem(i, { alt: v })} />
                </div>
                <ImagePreview src={item.imageUrl} alt={item.alt} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Overlay heading" value={item.heading} onChange={(v) => updateSlideItem(i, { heading: v })} />
                  <Field label="CTA label" value={item.ctaLabel} onChange={(v) => updateSlideItem(i, { ctaLabel: v })} />
                  <Field label="Overlay caption" value={item.caption} onChange={(v) => updateSlideItem(i, { caption: v })} />
                  <Field label="CTA link" value={item.ctaHref} onChange={(v) => updateSlideItem(i, { ctaHref: v })} />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                update("sliderItems", [
                  ...data.sliderItems,
                  {
                    imageUrl: "",
                    alt: "",
                    heading: "",
                    caption: "",
                    ctaLabel: "",
                    ctaHref: "",
                  },
                ])
              }
              className="btn-base btn-outline text-sm"
            >
              + Add slide
            </button>
          </div>
        </SectionCard>

        <SectionCard id="section-offers" active={activeId === "section-offers"}>
          <SectionHeader icon={TagIcon} accent="emerald" title="Offers" description="Promo-card grid — good for time-boxed or seasonal deals." enabled={data.offersEnabled} />
          <SectionToolbar
            enabled={data.offersEnabled}
            onEnabledChange={(v) => update("offersEnabled", v)}
            action={sectionCopyAi(
              "offers",
              "Current offers",
              data.offersItems.map((o) => o.title),
            )}
          />
          <Field label="Heading" value={data.offersHeading} onChange={(v) => update("offersHeading", v)} />
          <Field label="Intro" value={data.offersIntro} onChange={(v) => update("offersIntro", v)} textarea rows={2} />
          <div className="space-y-4">
            {data.offersItems.map((item, i) => (
              <div key={i} className="rounded-lg border border-border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-muted-foreground">OFFER {i + 1}</p>
                  <div className="flex items-center gap-2">
                    <AiGenerateButton<{ title: string; description: string }>
                      task="itemCopy"
                      variant="inline"
                      context={{
                        theme: item.badge || data.offersHeading || "a limited-time studio offer",
                        kind: "offer",
                      }}
                      onResult={({ title, description }) => updateOfferItem(i, { title, description })}
                    />
                    <ReorderButtons
                      index={i}
                      count={data.offersItems.length}
                      onMove={(from, to) => update("offersItems", reorder(data.offersItems, from, to))}
                      onRemove={(idx) =>
                        update(
                          "offersItems",
                          data.offersItems.filter((_, j) => j !== idx),
                        )
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Badge (e.g. LIMITED TIME)" value={item.badge} onChange={(v) => updateOfferItem(i, { badge: v })} />
                  <Field label="Title" value={item.title} onChange={(v) => updateOfferItem(i, { title: v })} />
                  <Field label="CTA label" value={item.ctaLabel} onChange={(v) => updateOfferItem(i, { ctaLabel: v })} />
                  <Field label="CTA link" value={item.ctaHref} onChange={(v) => updateOfferItem(i, { ctaHref: v })} />
                </div>
                <Field label="Description" value={item.description} onChange={(v) => updateOfferItem(i, { description: v })} textarea rows={2} />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                update("offersItems", [
                  ...data.offersItems,
                  {
                    title: "New offer",
                    description: "",
                    badge: "LIMITED TIME",
                    ctaLabel: "Claim offer",
                    ctaHref: "/contact",
                  },
                ])
              }
              className="btn-base btn-outline text-sm"
            >
              + Add offer
            </button>
          </div>
        </SectionCard>

        <SectionCard id="section-services" active={activeId === "section-services"}>
          <SectionHeader
            icon={BriefcaseIcon}
            accent="sky"
            title="Services"
            description="The service grid. Each card links to its own /services page."
            enabled={data.servicesEnabled}
          />
          <SectionToolbar
            enabled={data.servicesEnabled}
            onEnabledChange={(v) => update("servicesEnabled", v)}
            action={sectionCopyAi(
              "services",
              "Services",
              data.servicesItems.map((x) => x.title),
            )}
          />
          <Field label="Eyebrow" value={data.servicesEyebrow} onChange={(v) => update("servicesEyebrow", v)} />
          <Field label="Heading" value={data.servicesHeading} onChange={(v) => update("servicesHeading", v)} />
          <Field label="Intro" value={data.servicesIntro} onChange={(v) => update("servicesIntro", v)} textarea rows={2} />
          <div className="space-y-4">
            {data.servicesItems.map((item, i) => (
              <div key={i} className="rounded-lg border border-border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-muted-foreground">SERVICE {i + 1}</p>
                  <div className="flex items-center gap-2">
                    <AiGenerateButton<{ title: string; description: string }>
                      task="itemCopy"
                      variant="inline"
                      context={{
                        theme: item.category || data.servicesHeading || "software studio services",
                        kind: "service",
                      }}
                      onResult={({ title, description }) => updateServiceItem(i, { title, description })}
                    />
                    <ReorderButtons
                      index={i}
                      count={data.servicesItems.length}
                      onMove={(from, to) => update("servicesItems", reorder(data.servicesItems, from, to))}
                      onRemove={(idx) =>
                        update(
                          "servicesItems",
                          data.servicesItems.filter((_, j) => j !== idx),
                        )
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Category label" value={item.category} onChange={(v) => updateServiceItem(i, { category: v })} />
                  <Field label="Slug (/services/…)" value={item.slug} onChange={(v) => updateServiceItem(i, { slug: v })} />
                  <Field label="Title" value={item.title} onChange={(v) => updateServiceItem(i, { title: v })} />
                  <Field label="Result tag" value={item.result} onChange={(v) => updateServiceItem(i, { result: v })} />
                </div>
                <Field label="Description" value={item.description} onChange={(v) => updateServiceItem(i, { description: v })} textarea rows={2} />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                update("servicesItems", [
                  ...data.servicesItems,
                  {
                    slug: "",
                    title: "New service",
                    description: "",
                    result: "",
                    category: "NEW",
                    icon: "/images/icons/web.svg",
                  },
                ])
              }
              className="btn-base btn-outline text-sm"
            >
              + Add service
            </button>
          </div>
        </SectionCard>

        <SectionCard id="section-case-studies" active={activeId === "section-case-studies"}>
          <SectionHeader
            icon={FolderIcon}
            accent="teal"
            title="Case studies (teaser copy)"
            description="Only this section's intro copy is editable here — the case-study cards themselves are managed separately."
            enabled={data.caseStudiesEnabled}
          />
          <SectionToolbar
            enabled={data.caseStudiesEnabled}
            onEnabledChange={(v) => update("caseStudiesEnabled", v)}
            action={sectionCopyAi("caseStudies", "Case studies (client results)", [])}
          />
          <Field label="Eyebrow" value={data.caseStudiesEyebrow} onChange={(v) => update("caseStudiesEyebrow", v)} />
          <Field label="Heading" value={data.caseStudiesHeading} onChange={(v) => update("caseStudiesHeading", v)} />
          <Field label="Intro" value={data.caseStudiesIntro} onChange={(v) => update("caseStudiesIntro", v)} textarea rows={2} />
        </SectionCard>

        <SectionCard id="section-whyus" active={activeId === "section-whyus"}>
          <SectionHeader icon={StarIcon} accent="purple" title="Why Choose Us" description="Three to four proof points with a headline stat each." enabled={data.whyUsEnabled} />
          <SectionToolbar
            enabled={data.whyUsEnabled}
            onEnabledChange={(v) => update("whyUsEnabled", v)}
            action={sectionCopyAi(
              "whyUs",
              "Why choose us",
              data.whyUsItems.map((x) => x.title),
            )}
          />
          <Field label="Eyebrow" value={data.whyUsEyebrow} onChange={(v) => update("whyUsEyebrow", v)} />
          <Field label="Heading" value={data.whyUsHeading} onChange={(v) => update("whyUsHeading", v)} />
          <Field label="Intro" value={data.whyUsIntro} onChange={(v) => update("whyUsIntro", v)} textarea rows={2} />
          <div className="space-y-4">
            {data.whyUsItems.map((item, i) => (
              <div key={i} className="rounded-lg border border-border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-muted-foreground">REASON {i + 1}</p>
                  <div className="flex items-center gap-2">
                    <AiGenerateButton<{ title: string; description: string }>
                      task="itemCopy"
                      variant="inline"
                      context={{
                        theme: item.eyebrow || data.whyUsHeading || "why choose this studio",
                        kind: "why-choose-us",
                      }}
                      onResult={({ title, description }) => updateWhyUsItem(i, { title, description })}
                    />
                    <ReorderButtons
                      index={i}
                      count={data.whyUsItems.length}
                      onMove={(from, to) => update("whyUsItems", reorder(data.whyUsItems, from, to))}
                      onRemove={(idx) =>
                        update(
                          "whyUsItems",
                          data.whyUsItems.filter((_, j) => j !== idx),
                        )
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label="Eyebrow" value={item.eyebrow} onChange={(v) => updateWhyUsItem(i, { eyebrow: v })} />
                  <Field label="Stat (e.g. 40%)" value={item.stat} onChange={(v) => updateWhyUsItem(i, { stat: v })} />
                  <Field label="Title" value={item.title} onChange={(v) => updateWhyUsItem(i, { title: v })} />
                </div>
                <Field label="Description" value={item.description} onChange={(v) => updateWhyUsItem(i, { description: v })} textarea rows={2} />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                update("whyUsItems", [
                  ...data.whyUsItems,
                  {
                    eyebrow: "NEW",
                    stat: "",
                    title: "New reason",
                    description: "",
                  },
                ])
              }
              className="btn-base btn-outline text-sm"
            >
              + Add reason
            </button>
          </div>
        </SectionCard>

        <SectionCard id="section-process" active={activeId === "section-process"}>
          <SectionHeader
            icon={BriefcaseIcon}
            accent="indigo"
            title="How we work (process)"
            description="Steps that de-risk the buy. 3–6 steps look best."
            enabled={data.processEnabled}
          />
          <SectionToolbar
            enabled={data.processEnabled}
            onEnabledChange={(v) => update("processEnabled", v)}
            action={sectionCopyAi(
              "process",
              "How we work (process)",
              data.processSteps.map((x) => x.title),
            )}
          />
          <Field label="Eyebrow" value={data.processEyebrow} onChange={(v) => update("processEyebrow", v)} />
          <Field label="Heading" value={data.processHeading} onChange={(v) => update("processHeading", v)} />
          <Field label="Intro" value={data.processIntro} onChange={(v) => update("processIntro", v)} textarea rows={2} />
          <div className="space-y-4">
            {data.processSteps.map((st, i) => (
              <div key={i} className="space-y-3 rounded-lg border border-border p-4">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-muted-foreground">STEP {i + 1}</p>
                  <div className="flex items-center gap-2">
                    <AiGenerateButton<{ title: string; description: string }>
                      task="itemCopy"
                      variant="inline"
                      context={{ theme: st.title || data.processHeading || "a step in a software delivery process", kind: "process step" }}
                      onResult={({ title, description }) =>
                        update(
                          "processSteps",
                          data.processSteps.map((x, j) => (j === i ? { ...x, title, body: description } : x)),
                        )
                      }
                    />
                    <ReorderButtons
                      index={i}
                      count={data.processSteps.length}
                      onMove={(from, to) => update("processSteps", reorder(data.processSteps, from, to))}
                      onRemove={(idx) =>
                        update(
                          "processSteps",
                          data.processSteps.filter((_, j) => j !== idx),
                        )
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
                  <Field
                    label="Title"
                    value={st.title}
                    onChange={(v) =>
                      update(
                        "processSteps",
                        data.processSteps.map((x, j) => (j === i ? { ...x, title: v } : x)),
                      )
                    }
                  />
                  <Field
                    label="Timing tag"
                    value={st.tag}
                    onChange={(v) =>
                      update(
                        "processSteps",
                        data.processSteps.map((x, j) => (j === i ? { ...x, tag: v } : x)),
                      )
                    }
                  />
                </div>
                <Field
                  label="Description"
                  value={st.body}
                  onChange={(v) =>
                    update(
                      "processSteps",
                      data.processSteps.map((x, j) => (j === i ? { ...x, body: v } : x)),
                    )
                  }
                  textarea
                  rows={2}
                />
              </div>
            ))}
            <button type="button" onClick={() => update("processSteps", [...data.processSteps, { title: "New step", body: "", tag: "" }])} className="btn-base btn-outline text-sm">
              + Add step
            </button>
          </div>
        </SectionCard>

        <SectionCard id="section-industries" active={activeId === "section-industries"}>
          <SectionHeader
            icon={FolderIcon}
            accent="emerald"
            title="Industries"
            description="Cards come from published industries in Admin → CMS → Entities; only the intro copy lives here."
            enabled={data.industriesEnabled}
          />
          <SectionToolbar
            enabled={data.industriesEnabled}
            onEnabledChange={(v) => update("industriesEnabled", v)}
            action={sectionCopyAi("industries", "Industries we serve", [])}
          />
          <Field label="Eyebrow" value={data.industriesEyebrow} onChange={(v) => update("industriesEyebrow", v)} />
          <Field label="Heading" value={data.industriesHeading} onChange={(v) => update("industriesHeading", v)} />
          <Field label="Intro" value={data.industriesIntro} onChange={(v) => update("industriesIntro", v)} textarea rows={2} />
        </SectionCard>

        <SectionCard id="section-testimonials" active={activeId === "section-testimonials"}>
          <SectionHeader
            icon={StarIcon}
            accent="purple"
            title="Testimonials (section copy)"
            description="The quotes themselves are managed on the Testimonials page."
            enabled={data.testimonialsEnabled}
          />
          <SectionToolbar
            enabled={data.testimonialsEnabled}
            onEnabledChange={(v) => update("testimonialsEnabled", v)}
            action={sectionCopyAi("testimonials", "Client testimonials", [])}
          />
          <Field label="Eyebrow" value={data.testimonialsEyebrow} onChange={(v) => update("testimonialsEyebrow", v)} />
          <Field label="Heading" value={data.testimonialsHeading} onChange={(v) => update("testimonialsHeading", v)} />
          <Field label="Intro" value={data.testimonialsIntro} onChange={(v) => update("testimonialsIntro", v)} textarea rows={2} />
        </SectionCard>

        <SectionCard id="section-faq" active={activeId === "section-faq"}>
          <SectionHeader
            icon={DocIcon}
            accent="sky"
            title="FAQ"
            description="Leave the list empty to auto-build it from your service pages. Whatever shows here is also what FAQPage schema describes."
            enabled={data.faqEnabled}
          />
          <SectionToolbar
            enabled={data.faqEnabled}
            onEnabledChange={(v) => update("faqEnabled", v)}
            action={sectionCopyAi(
              "faq",
              "Frequently asked questions",
              data.faqItems.map((x) => x.question),
            )}
          />
          <Field label="Heading" value={data.faqHeading} onChange={(v) => update("faqHeading", v)} />
          <Field label="Intro" value={data.faqIntro} onChange={(v) => update("faqIntro", v)} textarea rows={2} />
          <div className="space-y-4">
            {data.faqItems.map((f, i) => (
              <div key={i} className="space-y-3 rounded-lg border border-border p-4">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-muted-foreground">QUESTION {i + 1}</p>
                  <div className="flex items-center gap-2">
                    <AiGenerateButton<{ question: string; answer: string }>
                      task="faqItem"
                      variant="inline"
                      context={{
                        topic: f.question || "a software studio's services, pricing, timelines and process",
                        pageContext: data.servicesItems.map((x) => x.title).join(", "),
                      }}
                      onResult={({ question, answer }) =>
                        update(
                          "faqItems",
                          data.faqItems.map((x, j) => (j === i ? { ...x, question, answer } : x)),
                        )
                      }
                    />
                    <ReorderButtons
                      index={i}
                      count={data.faqItems.length}
                      onMove={(from, to) => update("faqItems", reorder(data.faqItems, from, to))}
                      onRemove={(idx) =>
                        update(
                          "faqItems",
                          data.faqItems.filter((_, j) => j !== idx),
                        )
                      }
                    />
                  </div>
                </div>
                <Field
                  label="Question"
                  value={f.question}
                  onChange={(v) =>
                    update(
                      "faqItems",
                      data.faqItems.map((x, j) => (j === i ? { ...x, question: v } : x)),
                    )
                  }
                />
                <Field
                  label="Answer (plain text or simple HTML)"
                  value={f.answer}
                  onChange={(v) =>
                    update(
                      "faqItems",
                      data.faqItems.map((x, j) => (j === i ? { ...x, answer: v } : x)),
                    )
                  }
                  textarea
                  rows={3}
                />
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => update("faqItems", [...data.faqItems, { question: "", answer: "" }])} className="btn-base btn-outline text-sm">
                + Add question
              </button>
              {data.faqItems.length === 0 ? <span className="text-[13px] text-muted-foreground">Currently auto-built from your service pages.</span> : null}
            </div>
          </div>
        </SectionCard>

        <SectionCard id="section-cta" active={activeId === "section-cta"}>
          <SectionHeader icon={MailIcon} accent="rose" title="Closing CTA" />
          <SectionToolbar
            action={
              <AiGenerateButton<{
                heading: string;
                body: string;
                primaryCtaLabel: string;
              }>
                task="ctaCopy"
                extraFields={COPY_EXTRA_FIELDS}
                context={{
                  purpose: "close a homepage visit with a booked call or contact form submission",
                  audience: "a prospective client evaluating the studio",
                }}
                onResult={({ heading, body, primaryCtaLabel }) => {
                  update("ctaHeading", heading);
                  update("ctaBody", body);
                  update("ctaPrimaryLabel", primaryCtaLabel);
                }}
              />
            }
          />
          <Field label="Eyebrow" value={data.ctaEyebrow} onChange={(v) => update("ctaEyebrow", v)} />
          <Field label="Heading" value={data.ctaHeading} onChange={(v) => update("ctaHeading", v)} />
          <Field label="Body" value={data.ctaBody} onChange={(v) => update("ctaBody", v)} textarea />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Primary CTA label" value={data.ctaPrimaryLabel} onChange={(v) => update("ctaPrimaryLabel", v)} />
            <Field label="Primary CTA link" value={data.ctaPrimaryHref} onChange={(v) => update("ctaPrimaryHref", v)} />
            <Field label="Secondary CTA label" value={data.ctaSecondaryLabel} onChange={(v) => update("ctaSecondaryLabel", v)} />
            <Field label="Secondary CTA link" value={data.ctaSecondaryHref} onChange={(v) => update("ctaSecondaryHref", v)} />
            <Field label="Contact email" value={data.ctaEmail} onChange={(v) => update("ctaEmail", v)} />
            <Field label="Footnote" value={data.ctaFootnote} onChange={(v) => update("ctaFootnote", v)} />
          </div>
        </SectionCard>

        <SectionCard id="section-seo" active={activeId === "section-seo"}>
          <SectionHeader
            icon={TagIcon}
            accent="rose"
            title="SEO & schema"
            description="How the homepage appears in Google and when shared, plus its structured data. Blank fields fall back to the site defaults in Brand & SEO."
          />
          <SectionToolbar
            action={
              <AiGenerateButton<{ metaTitle: string; metaDescription: string }>
                task="seoMetaPair"
                label="Suggest meta title & description"
                extraFields={COPY_EXTRA_FIELDS}
                context={{
                  title: data.heroHeading,
                  focusKeyword: data.seoMetaTitle || "software development company",
                  bodyText: [data.heroSubheading, ...data.servicesItems.map((x) => `${x.title}: ${x.description}`)].join(" "),
                }}
                onResult={({ metaTitle, metaDescription }) => {
                  update("seoMetaTitle", metaTitle);
                  update("seoMetaDescription", metaDescription);
                }}
              />
            }
          />
          <HomeSeoSection data={data} update={update} site={site} />
        </SectionCard>

        <div className="sticky bottom-0 z-10 -mx-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 bg-background/95 px-5 py-3 backdrop-blur lg:mx-0 lg:rounded-lg lg:border lg:px-4">
          <p className="text-sm" role="status">
            {error ? (
              <span className="text-destructive">{error}</span>
            ) : success && !dirty ? (
              <span className="text-success">Saved. The homepage updates on the next page load.</span>
            ) : dirty ? (
              <span className="text-amber-700">● Unsaved changes</span>
            ) : (
              <span className="text-muted-foreground">All changes saved</span>
            )}
          </p>
          <div className="flex items-center gap-2">
            {dirty ? (
              <button type="button" onClick={discard} disabled={saving} className="btn-base btn-outline text-sm">
                Discard
              </button>
            ) : null}
            <a href="/" target="_blank" rel="noopener noreferrer" className="btn-base btn-outline text-sm">
              View homepage ↗
            </a>
            <button type="submit" disabled={saving || !dirty} className="btn-base btn-primary" title="Ctrl/⌘ + S">
              {saving ? "Saving…" : "Save homepage"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
