import type { CaseStudyEntry } from "../types";

export default {
  slug: "retail-omnichannel-inventory-sync",
  title: "Real-Time Inventory Sync and Click-and-Collect for a Multi-Store Specialty Retailer",
  seoTitle: "Omnichannel Inventory Sync for a Specialty Retailer",
  client: "Confidential · Retail",
  industry: "Retail · Multi-store specialty",
  industries: ["Retail"],
  challenge:
    "Stores, a warehouse and an online shop each kept their own view of stock, so the website routinely sold items that were not on any shelf. Click-and-collect was impossible to offer honestly.",
  outcome:
    "A single inventory layer now keeps every location and the storefront in step, and click-and-collect runs on reservations staff can see and trust. Stock questions are answered from one place instead of by phone calls between sites.",
  metric: "One view of stock",
  metricLabel: "across stores, warehouse and storefront",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Dashboard showing live stock levels for several retail stores and a central warehouse alongside online orders awaiting collection",
  description:
    "How Torq Studio built a real-time inventory layer and click-and-collect for a multi-store specialty retailer, in an illustrative, anonymised composite case study.",
  date: "2026-07-14",
  services: ["Custom software development", "Web application development", "API integration", "Cloud & DevOps"],
  body: `
<p><em>This is an illustrative, anonymised composite case study. It reflects the kind of work we do and the decisions we typically face; it does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a specialty retailer with several physical stores, a central warehouse and an online shop. Its range was broad but not enormous: a few thousand active products, many of them stocked in small quantities, with a long tail of items that sold only a handful of times a month. That profile matters. When you hold three of something across four sites, a single wrong count is the difference between a happy customer and an apology.</p>
<p>The business ran on a point-of-sale system in each store, a warehouse management tool, and an e-commerce platform for the web shop. Each was competent on its own. None of them agreed with the others for long.</p>

<h2>The challenge</h2>
<p>Stock levels moved between systems through scheduled exports and imports. The storefront refreshed its numbers in batches, the stores reconciled at close of day, and the warehouse updated when pallets were booked in rather than when they were picked. In between, every system was working from a stale picture.</p>
<p>The consequences were familiar to the team:</p>
<ul>
  <li><strong>Overselling online</strong> of items that had just sold in a store, leading to cancelled orders and manual apologies.</li>
  <li><strong>Hidden stock</strong>, where an item sat in a back room or at another site but showed as unavailable on the website.</li>
  <li><strong>Transfers by phone call</strong>, with store staff ringing around to find a product for a waiting customer.</li>
  <li><strong>No credible click-and-collect</strong>, because promising an item for pickup requires knowing it will still be there.</li>
</ul>
<p>Leadership wanted click-and-collect, but the real problem sat one layer below it: nobody could say with confidence what the business owned at a given moment.</p>

<h2>Our approach</h2>
<p>We began with a short discovery focused on how stock actually moved: sales, returns, receipts, transfers, adjustments and damaged goods. We walked the stores and the warehouse floor, and we mapped every event that changes a quantity. That list, not the screens, became the backbone of the design.</p>

<h3>An event ledger rather than a shared counter</h3>
<p>The tempting design was a central table holding a quantity per product per location, updated by each system. We rejected it. Two systems writing to the same counter produce races, and when a number is wrong you cannot tell how it got there. Instead we modelled stock as an append-only ledger of movements, with the current quantity derived from it. Every change carries its source, time and reason, which makes disputes and audits answerable and lets us rebuild any location's position from scratch.</p>
<p>The trade-off is complexity: derived balances need care, and reads must stay fast. We kept a maintained balance per product and location, updated in the same transaction as the ledger entry, so reads stayed cheap while the ledger remained the source of truth.</p>

<h3>Near-real-time, not magically instant</h3>
<p>We were careful with the phrase "real time". Point-of-sale systems in stores can lose connectivity, and the platform had to tolerate that. Stores queued movements locally and sent them when the connection returned, with idempotency keys so a retried message could never double-count a sale. We agreed with the client that the target was seconds in normal conditions and an honest "last updated" indicator when a site was offline.</p>

<h3>Reservations and a safety buffer</h3>
<p>Click-and-collect introduced a new concept: stock that is promised but not yet sold. We built reservations as first-class ledger entries with an expiry, and we let the business set a small safety buffer per product class, so the website would stop advertising the last unit of a fragile or fast-moving item. This traded a little theoretical availability for far fewer broken promises, and the client chose it deliberately.</p>

<h3>Wrapping existing systems, not replacing them</h3>
<p>The stores did not want to retrain on a new till. We built adapters around the existing point-of-sale, warehouse and storefront systems, normalising each into the same movement format. Where a system offered webhooks we used them; where it only offered polling or exports we polled frequently and reconciled against the ledger. Our thinking here follows the principles in our guide to <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h2>What we built</h2>
<ul>
  <li><strong>Inventory service</strong> holding the movement ledger, maintained balances and reservations, exposed through a small, versioned API.</li>
  <li><strong>System adapters</strong> for each store's till, the warehouse tool and the online shop, with retry, idempotency and dead-letter handling for messages that could not be applied.</li>
  <li><strong>Storefront availability</strong> that shows per-store stock and a clear collect-today or ship-from-warehouse choice at checkout.</li>
  <li><strong>Click-and-collect workflow</strong> in a tablet-friendly staff view: new orders, items to pick, ready-for-collection status and a simple hand-over step.</li>
  <li><strong>Transfer requests</strong> between sites, replacing phone calls with a tracked request that updates both locations when goods move.</li>
  <li><strong>Operations dashboard</strong> showing discrepancies, stale sites, failed messages and stock adjustments, so problems surface before customers find them.</li>
</ul>
<p>The system sits alongside the existing tills rather than replacing them, but its design draws on the same ideas we apply in <a href="/solutions/build-inventory-software">inventory software</a> and <a href="/solutions/build-pos">point-of-sale</a> projects.</p>

<h2>How we delivered</h2>
<p>We delivered in a phased rollout over several releases, deliberately keeping the first one boring.</p>
<ul>
  <li><strong>Phase one: observe.</strong> The inventory service ran in shadow mode, ingesting movements and comparing its balances against the existing systems. Disagreements were investigated and fixed at the source, many of them in old data and unrecorded adjustments.</li>
  <li><strong>Phase two: publish.</strong> The storefront began reading availability from the new service for a limited product set, with the old feed as a fallback.</li>
  <li><strong>Phase three: collect.</strong> Click-and-collect launched at one store first, then extended site by site as staff gave feedback on the picking and hand-over screens.</li>
  <li><strong>Phase four: transfers and tuning.</strong> Inter-store transfers, buffer settings and the operations dashboard were completed.</li>
</ul>
<p>Our working agreements were simple. A named store manager sat in every review, because the people who pick and pack find the problems a requirements document never will. Each release shipped behind a feature flag with a documented rollback. We ran regular stock counts against the system during rollout, and an inventory count that disagreed with the ledger was treated as a bug to understand, not noise to ignore. Deployment automation and monitoring followed our usual <a href="/services/devops">DevOps</a> practice.</p>

<h2>The outcome</h2>
<p>The business moved from several competing versions of stock to one that every channel reads. Overselling online became an exception to be investigated rather than a routine cost. Staff could see another site's stock and request a transfer without a phone call, and click-and-collect launched with promises the business could keep.</p>
<p>Just as important, the team gained visibility. Discrepancies showed up on a dashboard with a cause attached, so stock accuracy stopped being a matter of opinion. We are deliberately not quoting figures here: the clearest signal was behavioural, in that staff stopped double-checking the system by walking to the shelf.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Fix the data model before the customer feature.</strong> Click-and-collect is the visible goal, but trustworthy stock is the actual product.</li>
  <li><strong>Prefer a ledger to a counter.</strong> Being able to explain every number is worth the extra design effort.</li>
  <li><strong>Plan for offline.</strong> Stores lose connectivity. Queue, deduplicate and show honest freshness.</li>
  <li><strong>Run in shadow first.</strong> Comparing old and new systems side by side finds data problems before customers do.</li>
  <li><strong>Involve floor staff early.</strong> They define whether a workflow survives a busy Saturday.</li>
</ul>
<p>Retail brings its own constraints around seasonality, margins and legacy tills, which we cover on our <a href="/industries/retail">retail industry page</a>. If you are weighing a similar project, our <a href="/services/custom-software-development">custom software development</a> team would be glad to talk it through. <a href="/contact">Get in touch</a> to start the conversation.</p>
`,
} satisfies CaseStudyEntry;
