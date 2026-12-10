import type { CaseStudyEntry } from "../types";

export default {
  slug: "contractor-site-reporting-mobile-app",
  title: "An Offline-First Site Reporting App for a Mid-Size General Contractor",
  seoTitle: "Offline-First Site Reporting App for a Contractor",
  client: "Confidential · Construction",
  industry: "Construction · Mid-size general contractor",
  industries: ["Construction"],
  challenge:
    "Site teams at a general contractor recorded daily reports, photos and snag items on paper and in messaging apps, then retyped them into the project management system. Poor connectivity on site made any cloud-only tool unreliable.",
  outcome:
    "We built an offline-first mobile app for daily reports, photos, snag lists and sign-offs that syncs to the project management system when a connection returns. Records are captured once, at the source, and office teams see them sooner.",
  metric: "Capture once, on site",
  metricLabel: "and sync to the project record",
  icon: "/images/icons/mobile.svg",
  coverAlt:
    "A site supervisor using a tablet on a construction site to complete a daily report with photos and a snag list",
  description:
    "How we built an offline-first mobile app for a general contractor: daily site reports, photos, snag lists and sign-offs that sync to project management.",
  date: "2026-07-21",
  services: [
    "Mobile app development",
    "API integration",
    "Product engineering",
    "Cloud & DevOps",
  ],
  body: `
<p><em>This is a composite, anonymised case study. It illustrates the kind of engagement we run for construction teams and does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a mid-size general contractor running several live projects at once, from fit-outs to ground-up commercial builds. Each project had a site manager, a few supervisors, a changing cast of subcontractors, and an office team handling programme, cost and quality. The company already used a project management system as its record of truth for tasks, documents and defects. The system was sound. The way information reached it was not.</p>
<p>For anyone who has worked in <a href="/industries/construction">construction</a>, the picture is familiar. A basement level has no signal. A site office has patchy Wi-Fi. Conditions change by the hour. Tools built for an office assume a stable connection, and field staff quietly route around them.</p>

<h2>The challenge</h2>
<p>Daily reports were written on paper or typed into notes apps, photos lived in personal camera rolls and group chats, and snag items were tracked on marked-up drawings or spreadsheets. At the end of the day, or the end of the week, someone retyped it all into the project management system. That created several problems.</p>
<ul>
<li><strong>Delay.</strong> The office learned about issues a day or more after they happened, which is often too late to act cheaply.</li>
<li><strong>Lost context.</strong> A photo without a location, time and linked item is hard to use in a dispute or an inspection.</li>
<li><strong>Unclear ownership.</strong> Snag items moved between subcontractors informally, with no clear record of who accepted, fixed or signed off what.</li>
<li><strong>Duplicate effort.</strong> Supervisors recorded things once on site and again at a desk.</li>
</ul>
<p>An earlier attempt with a generic cloud form tool had failed because it needed a connection to open, and a half-finished report was lost when the signal dropped. Trust was the real obstacle: if the app lost work once, it would not be used again.</p>

<h2>Our approach</h2>
<p>We spent time on two live sites before designing anything, shadowing supervisors through a normal day. That shaped the main principle: <strong>the app must never make a person wait for the network, and must never lose what they typed.</strong></p>

<h3>Decision 1: Offline-first, not offline-tolerant</h3>
<p>Many apps treat offline as an error state. We treated the device as the primary place where data is created. The app stores everything in a local database first, then a background sync engine reconciles with the server. A user can open the app in a basement, complete a report, attach photos, raise snags and collect a signature without noticing whether a connection exists. The trade-off is complexity: you take on a local schema, migrations, a sync protocol and conflict handling. We accepted that cost because it removed the failure that had killed the previous attempt.</p>

<h3>Decision 2: Native-feeling cross-platform build</h3>
<p>Site teams used a mix of phones and rugged tablets. We built with a cross-platform framework so one team could ship to both platforms while still using native camera, storage and background task capabilities. We weighed this against fully native builds and chose cross-platform because the app's hard problems are data and sync, not graphics. We wrote about the same decision in <a href="/blog/react-native-vs-flutter-vs-native">React Native vs Flutter vs native</a>.</p>

<h3>Decision 3: Conflict handling that matches how sites work</h3>
<p>Two people editing the same record offline is rare, but it happens. Rather than a blanket last-write-wins rule, we split the data by type. Daily reports have one author and a single day, so conflicts are unlikely and the author's version wins. Snag items are shared, so we synchronise changes as small events (comment added, status changed, assignee changed) rather than overwriting whole records, which merges cleanly. Photos are immutable once captured. Where a true conflict remains, the app shows both versions and asks a person to choose.</p>

<h3>Decision 4: Sync to the existing system, do not replace it</h3>
<p>The office team liked their project management system. We built a sync service that maps app records onto its objects and keeps references in both directions, so an item raised on site appears in the system with its photos, location and history, and updates made in the office flow back to the device. This is integration work as much as app work, and our <a href="/blog/api-integration-best-practices">API integration practices</a> shaped how we handled rate limits, retries and mapping.</p>

<h2>What we built</h2>
<ul>
<li><strong>Daily site reports</strong> with structured fields for weather, labour, plant, deliveries, progress and delays, plus free text, prefilled from the previous day to save typing.</li>
<li><strong>Photo capture</strong> with automatic time and project tagging, optional pins on a drawing, and background upload that resumes after a drop in signal, with images compressed on the device before transfer.</li>
<li><strong>Snag lists</strong> with an item lifecycle (raised, assigned, fixed, verified, closed), photos before and after, due dates and a full activity trail.</li>
<li><strong>Sign-offs</strong> captured on the device, with signer, time and the exact version of the report or item they approved, stored as part of the record.</li>
<li><strong>A sync engine</strong> with a visible status indicator, a queue the user can inspect, and clear messages when something needs attention.</li>
<li><strong>A small admin console</strong> for project setup, user roles and subcontractor access, with permissions so subcontractors see only their own items.</li>
</ul>
<p>The back end was a typed API with a relational database and object storage for media, deployed on managed cloud infrastructure. It sits within our <a href="/services/mobile-app-development">mobile app development</a> practice and overlaps with our <a href="/solutions/build-internal-tools">internal tools</a> work.</p>

<h2>How we delivered</h2>
<p>We shipped in a phased rollout over several releases, starting with one project and a small group of supervisors who were willing to tell us what was wrong.</p>
<ul>
<li><strong>Phase one: daily reports and photos</strong> on one project, running alongside the existing paper process.</li>
<li><strong>Phase two: snag lists and sign-offs,</strong> including subcontractor access.</li>
<li><strong>Phase three: sync to project management,</strong> once the app's own data model had settled.</li>
<li><strong>Phase four: expansion to further projects,</strong> with training built from what the first group had learned.</li>
</ul>
<p>Our working agreements were practical. A site supervisor was part of every sprint review. We tested on real devices on real sites, including deliberately switching to airplane mode mid-task. We kept a field-issues channel open during rollout and treated any lost-data report as the highest priority. Releases were staged, with an in-app prompt for updates so site devices did not drift apart.</p>

<h2>The outcome</h2>
<p>Supervisors now record a report once, at the source, and it reaches the project record without retyping. Office teams see issues sooner and can act while a gap in a programme is still cheap to fix. Snag items have a clear owner and a visible trail from raised to signed off, which reduces the back-and-forth over whether something was ever fixed.</p>
<p>Because this is an illustrative scenario, we do not quote figures. The shift was qualitative but consistent: fewer manual steps, faster handoffs between site and office, clearer ownership of defects and far better visibility across the project portfolio. Equally important, the app earned trust by never losing work, which is what drove adoption.</p>

<h2>What we would tell a similar team</h2>
<ul>
<li><strong>Design for the worst signal you have,</strong> not the average. If it works in a basement, it works everywhere.</li>
<li><strong>Never lose a keystroke.</strong> One lost report costs more goodwill than ten features earn.</li>
<li><strong>Model changes as events</strong> where records are shared, and keep immutable things immutable.</li>
<li><strong>Integrate with the system people already trust</strong> instead of asking the office to move. If you are weighing a bigger change, our <a href="/blog/build-vs-buy-software-decision-framework">build vs buy framework</a> is a useful starting point.</li>
<li><strong>Put a supervisor in the room.</strong> The best product decisions came from watching how work really happens on site.</li>
</ul>
<p>If you run a construction business and your site data still travels by paper and messaging apps, <a href="/contact">talk to us about your project</a>.</p>
`,
} satisfies CaseStudyEntry;
