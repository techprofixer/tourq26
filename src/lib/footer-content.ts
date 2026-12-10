import { CONTACT_EMAIL } from "@/lib/contact-topics";
import { prisma, readSingletonSetting, writeSingletonSetting, SINGLETON_KEY } from "@/lib/db";

export type FooterColumn = {
  eyebrow: string;
  links: { label: string; href: string }[];
};

export type FooterContent = {
  blurb: string;
  tagline: string;
  columns: FooterColumn[];
};

/** Fallback used when the DB is empty/unavailable — `Footer.tsx` renders whatever
 *  `readFooterContent()` returns, it has no separate hardcoded copy of its own. */
function getDefaultFooterContent(): FooterContent {
  return {
    blurb:
      "Torq Studio helps businesses turn ideas into powerful digital solutions: custom software, mobile apps, web platforms, API integration, AI-powered automation and technology consulting.",
    tagline: "SOFTWARE · MOBILE · WEB · AI",
    columns: [
      {
        eyebrow: "SERVICES",
        links: [
          { href: "/services/mobile-app-development", label: "Mobile applications" },
          { href: "/services/web-development", label: "Web & APIs" },
          { href: "/services/crm-development", label: "CRM development" },
          { href: "/services/ai-solutions", label: "AI workflows" },
          { href: "/services/remote-it", label: "Remote engineering" },
          { href: "/services/technical-consulting", label: "Technical consulting" },
          { href: "/business-systems", label: "Business systems & automation" },
          { href: "/torqos", label: "torqOS platform" },
        ],
      },
      {
        eyebrow: "EXPLORE",
        links: [
          { href: "/services", label: "All services" },
          { href: "/solutions", label: "Solutions" },
          { href: "/industries", label: "Industries" },
          { href: "/technologies", label: "Technologies" },
          { href: "/locations", label: "Locations" },
        ],
      },
      {
        eyebrow: "EVIDENCE",
        links: [
          { href: "/case-studies", label: "Case studies" },
          { href: "/blog", label: "Blog & guides" },
          { href: "/resources/glossary", label: "Software glossary" },
          { href: "/freebies", label: "Free templates" },
          { href: "/#testimonials", label: "Client testimonials" },
        ],
      },
      {
        eyebrow: "COMPANY",
        links: [
          { href: "/about", label: "About Torq Studio" },
          { href: "/#why-us", label: "Why us" },
          { href: "/contact", label: "Book a consultation" },
          { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
          { href: "/privacy", label: "Privacy" },
          { href: "/terms", label: "Terms" },
        ],
      },
    ],
  };
}

function isFooterColumnArray(v: unknown): v is FooterColumn[] {
  return (
    Array.isArray(v) &&
    v.every(
      (c) =>
        c &&
        typeof c === "object" &&
        typeof (c as FooterColumn).eyebrow === "string" &&
        Array.isArray((c as FooterColumn).links),
    )
  );
}

export async function readFooterContent(): Promise<FooterContent> {
  return readSingletonSetting(
    () => prisma.footer.findUnique({ where: { key: SINGLETON_KEY } }),
    getDefaultFooterContent,
    (row, d) => ({
      blurb: row.blurb || d.blurb,
      tagline: row.tagline || d.tagline,
      columns: isFooterColumnArray(row.columns) ? row.columns : d.columns,
    }),
  );
}

export async function writeFooterContent(data: FooterContent): Promise<void> {
  await writeSingletonSetting((args) => prisma.footer.upsert(args), {
    blurb: data.blurb,
    tagline: data.tagline,
    columns: data.columns,
  });
}
