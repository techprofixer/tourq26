import type { CaseStudyEntry } from "../types";

export default {
  slug: "hotel-group-direct-booking-engine",
  title: "A Direct Booking Engine for a Boutique Hotel Group, Wired into Its PMS and Channel Manager",
  seoTitle: "Direct Booking Engine for a Boutique Hotel Group",
  client: "Confidential · Hospitality",
  industry: "Hospitality · Boutique hotel group",
  industries: ["Hospitality", "Travel"],
  challenge:
    "A boutique hotel group relied on third-party booking channels and a generic booking widget that could not see live availability across its properties. Rates drifted between systems, and the front desks reconciled bookings by hand.",
  outcome:
    "We built a direct booking engine that reads rates and availability from each property's PMS through the channel manager and writes confirmed reservations back. Guests now get consistent prices and timely messages, and front-desk teams spend far less time reconciling.",
  metric: "One source of truth",
  metricLabel: "for rates and availability on every property",
  icon: "/images/icons/web.svg",
  coverAlt:
    "A booking flow on a laptop and phone showing room types, a rate calendar and a confirmation step for a boutique hotel",
  description:
    "How we built a direct booking engine for a boutique hotel group, integrated with its PMS platforms and channel manager, with rate sync and guest messaging.",
  date: "2026-09-08",
  services: [
    "Web & API development",
    "API integration",
    "Product engineering",
    "Cloud & DevOps",
  ],
  body: `
<p><em>This is a composite, anonymised case study. It illustrates the kind of engagement we run for hospitality teams and does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a boutique hotel group operating a handful of independent properties, each with its own character, room mix and local team. Two properties ran one property management system (PMS), and the others ran different ones, chosen years earlier by whoever managed the property at the time. A channel manager sat in front of all of them and distributed inventory to the large online travel agencies.</p>
<p>The group wanted more of its bookings to come direct. Direct guests cost less to acquire, can be offered packages and add-ons, and give the group a relationship it can nurture. But the existing website only offered a generic widget that handed guests to a hosted page with little branding, no cross-property view and no way to sell the things that made each hotel distinctive. This was a <a href="/industries/hospitality">hospitality</a> problem with a very engineering-shaped core: moving rates, availability and reservations reliably between systems that were never designed to talk to each other.</p>

<h2>The challenge</h2>
<p>On the surface the brief was a nicer booking flow. Underneath, four problems made it hard.</p>
<ul>
<li><strong>Several PMS platforms, one guest experience.</strong> Each system modelled room types, rate plans, restrictions and taxes differently. A guest should see one consistent search, whichever property they chose.</li>
<li><strong>Rate and availability drift.</strong> Prices on the website, in the channel manager and in the PMS were occasionally out of step, which led to awkward conversations at check-in and to revenue managers distrusting what was published.</li>
<li><strong>Overbooking risk.</strong> A direct booking engine that only reads availability on a schedule can sell a room that another channel just sold.</li>
<li><strong>Manual reconciliation.</strong> Front-desk staff copied direct reservations into the PMS, retyped special requests and chased confirmation emails by hand.</li>
</ul>
<p>The team also had a clear constraint: revenue managers must remain the owners of pricing. The engine could display and sell, but it could not become a second place where rates were decided.</p>

<h2>Our approach</h2>
<p>We started with two weeks of discovery that included sitting with front-desk and reservations staff, reading each PMS's integration documentation, and mapping every rate and restriction concept to a shared vocabulary. That mapping became the backbone of the design.</p>

<h3>Decision 1: Integrate through the channel manager where possible, the PMS where necessary</h3>
<p>The channel manager already held a normalised view of inventory and rates for every property. Reading from it gave us one API shape instead of several, and meant the engine sold from the same pool as every other channel. The trade-off was latency and coverage: some data, such as guest profile details and room assignments, lived only in the PMS. We therefore used the channel manager for rates, availability and restrictions, and talked to each PMS through a thin adapter for reservation creation, guest records and in-stay data. The adapters share one internal interface, so adding a property means writing one adapter rather than changing the booking flow. Our notes on <a href="/blog/api-integration-best-practices">API integration best practices</a> reflect the same thinking.</p>

<h3>Decision 2: Cache for speed, verify at the moment of sale</h3>
<p>Search needs to feel instant, and calling upstream systems for every keystroke is neither fast nor polite. We kept a read-optimised copy of rates and availability, refreshed by push notifications where the channel manager supported them and by short polling where it did not. But a cached number is only a hint. Before a guest enters payment details, the engine re-checks the exact room, dates and rate against the source, and again immediately before confirming. If the answer has changed, the guest sees a clear message and nearby alternatives, not a failure at the last step.</p>

<h3>Decision 3: Make every write idempotent and every failure visible</h3>
<p>Reservations cross network boundaries and third-party systems, so partial failure is normal. Each booking attempt carries an idempotency key, and each step (hold, payment authorisation, PMS write, confirmation) is recorded as a state machine. If the PMS write times out, the engine retries safely instead of creating a duplicate, and if it cannot recover, the booking lands in an exceptions queue that reservations staff can see and resolve. Silent failure was the thing we designed hardest against.</p>

<h3>Decision 4: Keep pricing authority where it belongs</h3>
<p>The engine does not store a rate logic of its own. Promotions such as a direct-booking benefit are expressed as configured rules that revenue managers control, applied on top of the rates they already publish. That kept trust high and avoided building a shadow pricing system.</p>

<h2>What we built</h2>
<ul>
<li><strong>A branded booking flow</strong> covering search, room and rate selection, add-ons, guest details and payment, designed mobile-first, with each property able to express its own tone while sharing one engine.</li>
<li><strong>A rate and availability sync service</strong> that ingests changes from the channel manager, normalises restrictions such as minimum stay and closed-to-arrival, and serves them to search.</li>
<li><strong>PMS adapters</strong> that create reservations, attach guest details and special requests, and read back status, behind a single internal interface.</li>
<li><strong>A payments layer</strong> using hosted fields so card data never touches our servers, with authorisation and capture rules that follow each property's policy.</li>
<li><strong>Guest communications</strong>: confirmation, pre-arrival information, and post-stay messages, triggered by reservation events and sent in the guest's language where available. Pre-arrival messages can also carry upsells such as early check-in or transfers.</li>
<li><strong>An operations console</strong> for reservations and revenue teams showing sync health, the exceptions queue and a per-booking timeline, so anyone can answer "what happened to this booking" without asking an engineer.</li>
</ul>
<p>The stack was a TypeScript web front end, a service layer behind a typed API, a managed relational database, and a queue for integration work, deployed on managed cloud infrastructure with infrastructure defined as code. It is the sort of build covered by our <a href="/solutions/build-booking-platform">booking platform</a> work and our <a href="/services/web-application-development">web application development</a> service.</p>

<h2>How we delivered</h2>
<p>We delivered in phases over several releases, starting with the property that had the simplest PMS integration so that the team could learn on the lowest-risk path.</p>
<ul>
<li><strong>Phase one: read path.</strong> Search and availability against live data for one property, with booking handed off to the existing process. This proved the sync model before money was involved.</li>
<li><strong>Phase two: write path.</strong> Full booking, payment and PMS write for that property, run in parallel with the existing flow and watched daily.</li>
<li><strong>Phase three: roll out to remaining properties,</strong> one adapter at a time, each with its own cut-over checklist.</li>
<li><strong>Phase four: guest communications and add-ons,</strong> once the booking core was stable.</li>
</ul>
<p>Our working agreements were simple. Reservations and revenue leads joined a weekly review where we demoed working software, not slides. Every integration had a written runbook before launch. Releases went out behind feature flags so a property could be switched back to the old flow in minutes, and we rehearsed that rollback before each cut-over.</p>

<h2>The outcome</h2>
<p>Guests now see the same rates and availability on the group's website as the channel manager publishes elsewhere, and direct reservations arrive in each PMS without being retyped. Front-desk teams stopped copying bookings between screens and now review exceptions rather than rebuilding records. Revenue managers can see sync health at a glance and trust that what is published is what is sold.</p>
<p>Handoffs got faster and ownership got clearer: guests receive confirmation and pre-arrival messages automatically, and each property team knows exactly which items in the console are theirs to resolve. We deliberately avoid quoting figures here, since this is an illustrative scenario, but the qualitative shift was consistent: fewer manual steps, fewer surprises at check-in and more of the group's own story reaching the guest before they arrived.</p>

<h2>What we would tell a similar team</h2>
<ul>
<li><strong>Agree on vocabulary before code.</strong> Rate plans, restrictions and room types mean different things in different systems. A shared model is worth more than any single adapter.</li>
<li><strong>Treat caches as hints.</strong> Verify at the moment of sale and design the failure message as carefully as the success one.</li>
<li><strong>Make the exceptions queue a feature.</strong> Staff trust a system that shows them what went wrong.</li>
<li><strong>Do not duplicate pricing logic.</strong> Let revenue managers own rates and let the engine present them.</li>
<li><strong>Roll out one property at a time</strong> with a rehearsed way back. Our guidance on <a href="/blog/legacy-system-modernization-strategy">legacy system modernization</a> applies directly when some of your systems are older than your website.</li>
</ul>
<p>If you run a hospitality or travel business and want more of your guests booking direct without compromising your existing systems, <a href="/contact">talk to us about your project</a>.</p>
`,
} satisfies CaseStudyEntry;
