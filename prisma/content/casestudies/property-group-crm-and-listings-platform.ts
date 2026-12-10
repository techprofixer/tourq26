import type { CaseStudyEntry } from "../types";

export default {
  slug: "property-group-crm-and-listings-platform",
  title: "A Custom CRM and Listings Platform for a Regional Property Group",
  seoTitle: "Custom CRM and Listings Platform for a Property Group",
  client: "Confidential · Real Estate",
  industry: "Real Estate · Regional property group",
  industries: ["Real Estate"],
  challenge:
    "Listings lived in spreadsheets, enquiries arrived by email from several portals, and each branch followed its own process. Leads were lost, duplicated or answered late, and nobody had a group-wide picture.",
  outcome:
    "Agents now work from one CRM where listings, enquiries, viewings and follow-ups are linked, and the group's own website publishes from the same records. Handoffs are clearer and managers can see the pipeline without asking for a spreadsheet.",
  metric: "One shared pipeline",
  metricLabel: "from enquiry to completed deal",
  icon: "/images/icons/team.svg",
  coverAlt:
    "CRM screen showing a property listing record with linked enquiries, scheduled viewings and agent follow-up tasks",
  description:
    "How Torq Studio replaced spreadsheets and portal exports with a custom CRM and listings platform for a regional property group. Anonymised composite case study.",
  date: "2026-09-08",
  services: ["Custom software development", "CRM development", "Web application development", "API integration"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a regional property group operating across several branches, handling both sales and lettings. Each branch had its own agents, its own habits and, over the years, its own spreadsheets. The group advertised through the large property portals and a modest website of its own, and it relied on portal exports to keep listings current.</p>
<p>The business was healthy. Its software was not. Growth had outpaced the tools, and the people running the group could feel it every time they asked a simple question such as "how many live enquiries do we have, and who is chasing them?"</p>

<h2>The challenge</h2>
<p>Listings were maintained in spreadsheets, one per branch with slightly different columns. To publish, someone formatted an export for each portal and uploaded it by hand. Enquiries came back as emails from several sources, landing in individual inboxes. From there, they were copied into notes, forwarded to colleagues or simply forgotten.</p>
<p>The practical problems were clear:</p>
<ul>
  <li><strong>Duplicate and conflicting data.</strong> The same property could appear with different prices or status in different places.</li>
  <li><strong>Slow or missed follow-up.</strong> An enquiry arriving at an absent agent's inbox waited until they returned.</li>
  <li><strong>No shared history.</strong> A buyer who had contacted two branches was treated as a stranger by both.</li>
  <li><strong>Manual publishing.</strong> Updating a price or marking a property sold meant repeating the change in several places.</li>
  <li><strong>No management view.</strong> Pipeline reporting meant collating spreadsheets, so it happened rarely and arrived late.</li>
</ul>
<p>The group had considered off-the-shelf CRMs. We took that seriously, and it shaped our first conversation.</p>

<h2>Our approach</h2>
<p>We started by shadowing agents and branch administrators for several days, following a property from instruction to completion and an enquiry from first email to viewing. We also reviewed the exports each portal required. Our aim was to understand where the work really happened before deciding what to build.</p>

<h3>Build or buy</h3>
<p>We walked through the decision using the criteria in our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a>. Generic CRMs handle contacts and deals well, but this group's core object was the property: its listing state, its portal presence, its enquiries and its viewings. Bending a generic tool around that model meant heavy customisation and a licence per seat for a mostly small, mobile workforce. The group's own website also needed to publish from the same data. We agreed that a custom platform built around the property record was justified, and we kept the scope tight by deliberately not rebuilding anything commodity, such as email delivery or document signing.</p>

<h3>The property as the centre of the data model</h3>
<p>We modelled a property, its listings (a property can be advertised for sale, let, or both over time), contacts, enquiries, viewings and tasks, with relationships between them. An enquiry attaches to a contact and a listing; a contact accumulates history across branches. That single decision replaced the pattern of rows copied between spreadsheets.</p>

<h3>Portals as outputs, not as systems of record</h3>
<p>Previously the portals effectively held the truth, because that was where the formatted data went. We reversed this. The platform became the system of record, and each portal became a feed generated from it. Where a portal offered an integration we used it; where it only accepted files, we generated them on a schedule. Incoming portal enquiries were captured automatically, matched to contacts and assigned. The patterns here follow our advice on <a href="/blog/api-integration-best-practices">API integration</a>, particularly around idempotency and clear failure reporting.</p>

<h3>Assignment rules agents could understand</h3>
<p>Automatic lead routing is where CRM projects often lose trust. We started with transparent rules, based on branch, property owner and agent availability, and showed agents why a lead had been assigned to them. Anything unassigned landed in a visible queue with a clear owner. We chose predictable over clever.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Listings management</strong> with consistent fields, photos, floor plans, status changes and a history of price and status updates.</li>
  <li><strong>Portal publishing</strong> that generates and delivers feeds from one record, so a change is made once and flows to each destination.</li>
  <li><strong>Enquiry capture</strong> from portals, the group's website and email forwarding, deduplicated against existing contacts.</li>
  <li><strong>CRM core</strong> with contacts, search criteria, matching of applicants to new properties, notes, tasks and reminders.</li>
  <li><strong>Viewing scheduler</strong> linked to agent calendars, with confirmations and follow-up prompts after each viewing.</li>
  <li><strong>Public website</strong> with search and enquiry forms reading from the same listings, replacing manual updates.</li>
  <li><strong>Role-based access</strong> so branches see their own work by default while group managers see the whole pipeline, with an audit trail on sensitive changes.</li>
  <li><strong>Management dashboards</strong> covering active listings, enquiry queues, overdue follow-ups and viewing activity.</li>
</ul>
<p>Technically it is a conventional web application with a relational database and a background job runner for feeds and notifications, designed so the team could extend it. It is the kind of platform we describe on our <a href="/solutions/build-crm">CRM solutions page</a>.</p>

<h2>How we delivered</h2>
<p>We delivered in a phased rollout over several releases, one branch at a time, rather than switching the whole group on one day.</p>
<ul>
  <li><strong>Phase one: data.</strong> We cleaned and merged the branch spreadsheets into a single import, resolving duplicates with branch administrators. This was the least glamorous work and the most important.</li>
  <li><strong>Phase two: listings and publishing.</strong> The platform took over listings and portal feeds, running alongside the old process until feeds were verified.</li>
  <li><strong>Phase three: enquiries and CRM.</strong> Enquiry capture, contact history and tasks went live in a pilot branch, then spread outward.</li>
  <li><strong>Phase four: website and reporting.</strong> The public site and management dashboards completed the picture.</li>
</ul>
<p>Our working agreements were light but firm. Each branch nominated a champion who tested every release and spoke for their colleagues. We shipped small, often, and every release included a short written note in plain language about what had changed. Imports were rehearsed on copies before touching live data, and a rollback was always available. After each branch went live we stayed close for a period to fix the small frictions that only real use reveals.</p>

<h2>The outcome</h2>
<p>The group replaced a collection of spreadsheets and inbox habits with one shared record of its work. Enquiries are captured the moment they arrive, assigned to a named agent, and tracked until they are resolved. Price and status changes are made once. A buyer's history follows them across branches, so conversations start from context rather than from scratch.</p>
<p>For managers, the biggest change was visibility. The pipeline became something they could open rather than request, and conversations about workload and follow-up were grounded in the same data. We are not quoting figures, because the illustrative scenario does not need them; the signal was that agents stopped keeping private spreadsheets alongside the system.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Model the thing you sell.</strong> In property, that is the property and its listing state, not a generic deal.</li>
  <li><strong>Make portals outputs.</strong> Owning the source record gives you control and removes duplicate entry.</li>
  <li><strong>Budget for data cleaning.</strong> Merging spreadsheets is a project in itself and should be planned as one.</li>
  <li><strong>Keep routing explainable.</strong> Agents trust rules they can read.</li>
  <li><strong>Roll out by branch.</strong> A champion in each location turns feedback into fixes quickly.</li>
</ul>
<p>More on the sector's needs is on our <a href="/industries/real-estate">real estate industry page</a>, and the engineering side is covered under <a href="/services/crm-development">CRM development</a>. If your team is still running on spreadsheets and exports, <a href="/contact">contact us</a> and we will talk through what a sensible first phase could look like.</p>
`,
} satisfies CaseStudyEntry;
