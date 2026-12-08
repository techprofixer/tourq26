import type { Metadata } from "next";
import Link from "next/link";
import MarketingHeader from "@/components/MarketingHeader";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { loadCaseStudies } from "@/lib/case-studies-content";
import { getSiteUrl } from "@/lib/site-url";
import { breadcrumbListJsonLd, itemListJsonLd, webPageJsonLd, DEFAULT_OG_IMAGE, INDEXABLE_ROBOTS } from "@/lib/seo";
import { SupportingProseSection } from "@/components/marketing/SupportingProseSection";
import { CaseStudiesFilterGrid } from "./CaseStudiesFilterGrid";
import CategoryContact from "@/components/CategoryContact";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = await getSiteUrl();
  return {
    title: "Case studies",
    description:
      "How Torq Studio delivers mobile apps, web platforms, AI solutions, and remote engineering teams—real outcomes across fintech, logistics, e-commerce, and B2B SaaS.",
    alternates: { canonical: `${baseUrl}/case-studies` },
    openGraph: {
      images: [DEFAULT_OG_IMAGE],
      title: "Case studies | Torq Studio",
      description:
        "Deep dives into delivery: architecture, AI in support, platform rebuilds, and API modernisation.",
      url: `${baseUrl}/case-studies`,
    },
    robots: INDEXABLE_ROBOTS,
  };
}

export default async function CaseStudiesIndexPage() {
  const [siteUrl, { items: caseStudies, failed }] = await Promise.all([getSiteUrl(), loadCaseStudies()]);
  const breadcrumbLd = breadcrumbListJsonLd(siteUrl, [
    { name: "Home", path: "/" },
    { name: "Case studies", path: "/case-studies" },
  ]);
  const webLd = webPageJsonLd({
    siteUrl,
    path: "/case-studies",
    name: "Case studies | Torq Studio",
    type: "CollectionPage",
    description:
      "How we deliver outcomes for fintech, logistics, e-commerce, and B2B SaaS clients.",
  });
  const listLd = itemListJsonLd(
    siteUrl,
    "Torq Studio case studies",
    caseStudies.map((c) => ({ name: c.title, path: `/case-studies/${c.slug}` })),
  );
  const verifiedCount = caseStudies.filter((c) => !c.illustrative).length;

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={webLd} />
      {caseStudies.length > 0 ? <JsonLd data={listLd} /> : null}
      <MarketingHeader />
      <main>
        <section className="hero-band hero-grid">
          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 px-4 pt-32 pb-14 sm:px-6 sm:pt-36 sm:pb-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-40 lg:pb-[72px]">
            <div className="lg:col-span-8">
              <p className="mono-eyebrow text-white/55">PROOF IN PRACTICE</p>
              <h1 className="display-xxl mt-5 text-white">Case studies.</h1>
              <p className="mt-6 max-w-2xl text-[17px] leading-[1.5] text-white/70">
                Context, approach and outcome for each engagement. Client names are anonymised where required, and
                every study is labelled as a real engagement or an illustrative example.
              </p>
            </div>
            <div className="flex flex-col items-start justify-end gap-3 lg:col-span-4 lg:items-end">
              <Link href="/contact" className="btn-base btn-mint btn-shine">
                Talk to an engineer <span aria-hidden>→</span>
              </Link>
              <Link href="/services" className="btn-base btn-ghost-on-dark">
                Service catalogue
              </Link>
            </div>
          </div>
        </section>

        <section className="band-light border-t border-hairline">
          <div className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-[72px]">
            <p className="mono-eyebrow text-muted-foreground">CASE LIBRARY</p>
            {failed ? (
              <div role="alert" className="mt-6 max-w-xl rounded-[var(--radius-sm)] border border-hairline bg-[var(--app-muted)] p-6">
                <p className="display-sm text-foreground">Case studies are temporarily unavailable.</p>
                <p className="mt-2 text-[15px] text-muted-foreground">
                  We couldn&apos;t load them just now. Please refresh in a moment, or talk to us directly and
                  we&apos;ll share relevant examples.
                </p>
                <Link href="/contact" className="btn-base btn-primary mt-4 inline-flex">
                  Contact us
                </Link>
              </div>
            ) : (
              <CaseStudiesFilterGrid caseStudies={caseStudies} />
            )}
          </div>
        </section>

        <SupportingProseSection
          id="case-studies-method"
          eyebrow="HOW WE DOCUMENT"
          heading="Real delivery patterns, labelled honestly."
          paragraphs={[
            `Each study describes the architecture choices, team shape and outcome of an engagement${
              verifiedCount > 0 ? ` — ${verifiedCount} of ${caseStudies.length} here are real, anonymised client work` : ""
            }. Studies marked Illustrative are composites built from patterns we see repeatedly; their figures are examples, not client results.`,
            "Common threads include shipping production mobile apps, rebuilding web platforms, introducing AI-assisted support without losing human oversight, and modernising APIs without breaking long-tail integrations. If a story resonates with your roadmap, start from the services overview or book a consultation and we will map a similar model to your constraints.",
          ]}
        />
        <CategoryContact category="case-studies" path="/case-studies" />
      </main>
      <Footer />
    </div>
  );
}
