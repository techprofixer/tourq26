import type { CaseStudyEntry } from "../types";

export default {
  slug: "manufacturer-shop-floor-erp-rollout",
  title: "ERP Customisation and Shop-Floor Tablets for a Discrete Manufacturer",
  seoTitle: "Manufacturer ERP and Shop-Floor Tracking Case Study",
  client: "Confidential · Manufacturing",
  industry: "Manufacturing · Discrete production",
  industries: ["Manufacturing"],
  challenge:
    "Production progress was recorded on paper travellers and re-keyed into the ERP hours or days later, so planners and stores worked from stale numbers. Inventory and job status rarely matched what was physically on the floor.",
  outcome:
    "Operators now report progress on rugged tablets at the work centre, and the customised ERP updates production and inventory as work happens. Planners, stores and supervisors share one current view of every job.",
  metric: "Live view of the floor",
  metricLabel: "feeding production and inventory",
  icon: "/images/icons/team.svg",
  coverAlt:
    "Illustrative shop-floor tablet showing a work order with operations, quantities and a scan prompt beside a machine",
  description:
    "How we customised an ERP and added shop-floor tracking tablets for a mid-size discrete manufacturer, so production and inventory update as work happens.",
  date: "2026-09-08",
  services: ["ERP customisation", "Mobile & tablet apps", "Integration"],
  body: `
<p><em>This is a composite, anonymised and illustrative scenario based on the kind of work we do with manufacturers. It does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was a mid-size discrete manufacturer making configured assemblies in small and medium batches. Work moved through cutting, machining, welding, finishing and assembly, with a stores area and a goods-in dock feeding all of it. The company had already invested in an ERP covering finance, purchasing, sales orders and bills of materials. What it had not done was bring the shop floor into that system.</p>
<p>The ERP knew what should be made. It did not know what was actually happening. A job travelled with a paper traveller, operators wrote start and finish times and quantities on it, and a clerk keyed the results in at the end of a shift or, on busy days, the next morning. Everything downstream, from scheduling to stock levels to delivery promises, inherited that delay.</p>

<h2>The challenge</h2>
<p>The cost of the delay was not dramatic on any single day. It showed up as a thousand small frictions. A planner promised a delivery date based on a work order that had quietly stalled behind a machine breakdown. Stores issued material for a job that had been put on hold, then issued it again when the job restarted. Scrap was written on the traveller but rarely reached the system, so costs and yields were guesses. Supervisors walked the floor with clipboards to answer questions the system should have answered.</p>
<ul>
  <li><strong>Delayed, re-keyed data:</strong> progress, scrap and rework captured on paper and entered later.</li>
  <li><strong>Inventory drift:</strong> consumption and finished goods booked in batches, so stock records diverged from the shelves.</li>
  <li><strong>Unclear job status:</strong> no reliable answer to "where is this order?" without asking someone.</li>
  <li><strong>Standard ERP, non-standard process:</strong> the out-of-the-box shop-floor module assumed a routing and approval flow that the company did not follow.</li>
</ul>

<h2>Our approach</h2>
<p>We spent the first weeks on the floor. We followed three real jobs from release to dispatch, noted every point where someone wrote something down, and asked operators what they would not give up on paper. That gave us a clear picture of which steps had to be captured at the machine and which could be derived.</p>

<h3>Decision one: customise the ERP where the process is distinctive, configure where it is not</h3>
<p>The temptation with an ERP project is to bend the business to the software or the software to the business, wholesale. We did neither. We mapped each requirement into one of three buckets: standard configuration, a bounded extension, or a separate service. Costing, purchasing and bills of materials stayed standard. Routing rules, partial completions, rework loops and the company's inspection hold points became extensions. Anything that needed fast, offline-tolerant interaction, namely the operator interface, lived outside the ERP. The trade-off was a few more moving parts, and the benefit was that vendor upgrades did not threaten the heart of the system. This is the same reasoning we set out in our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy decision framework</a>.</p>

<h3>Decision two: tablets that work when the network does not</h3>
<p>Sections of the plant had patchy wireless coverage near large machinery. We built the operator application to queue events locally and synchronise when connectivity returned, with a clear indicator of what had and had not been sent. Every event carried a unique identifier so a retry could never double-count a quantity. It added engineering effort at the start and prevented the most damaging failure, which is an operator losing trust in the screen.</p>

<h3>Decision three: capture the minimum, scan the rest</h3>
<p>Operators are paid to make things, not to fill in forms. We reduced each interaction to a few taps. Scanning a job barcode opened the right operation, one button started and stopped work, and quantity, scrap and reason codes used large targets and short lists maintained by the quality team. Where something could be inferred, we inferred it rather than asking. Lists of reason codes were reviewed with operators before release, because a code nobody recognises produces bad data.</p>

<h3>Decision four: events first, reports second</h3>
<p>Every action at a tablet became a time-stamped event posted to a thin integration layer, which validated it and applied it to the ERP: updating work-order progress, consuming material, receiving finished goods and flagging exceptions. Because we kept the raw events, we could replay them when a rule changed, and answer questions about what actually happened on a given shift. Our guidance on <a href="/blog/api-integration-best-practices">API integration best practices</a> shaped the contracts between the tablets, the integration layer and the ERP.</p>

<h2>What we built</h2>
<ul>
  <li><strong>ERP extensions:</strong> custom routings with partial completion, rework and inspection hold points, plus material backflushing rules aligned to how stores actually issue stock. This sat within a broader <a href="/services/erp-development">ERP development</a> engagement.</li>
  <li><strong>Shop-floor tablet application:</strong> a focused operator interface for each work centre showing the queue, the current operation, drawings and notes, with barcode scanning, offline queueing and large-target controls designed for gloved hands.</li>
  <li><strong>Integration layer:</strong> a small service validating events, writing to the ERP, handling retries and surfacing rejected events to a supervisor queue instead of dropping them.</li>
  <li><strong>Inventory flows:</strong> goods-in, issue to job, return to stock and finished-goods receipt captured at the point of action, supporting the practices described in our <a href="/solutions/build-inventory-software">inventory software</a> work.</li>
  <li><strong>Supervisor and planner views:</strong> a live board of jobs by status and work centre, with exceptions such as stalled jobs, scrap spikes and material shortfalls surfaced at the top.</li>
</ul>

<h2>How we delivered</h2>
<p>We rolled out in phases over several releases, one area of the plant at a time, because a plant-wide cut-over is how shop-floor projects fail.</p>
<ul>
  <li><strong>Phase one, mapping and ERP groundwork:</strong> process walk-throughs, reason-code design, ERP extensions in a test environment with real routings.</li>
  <li><strong>Phase two, pilot cell:</strong> one work centre ran tablets alongside paper travellers for a period, so we could compare and reconcile without risking live orders.</li>
  <li><strong>Phase three, flow-wide rollout:</strong> remaining work centres in the order jobs flow, with stores and goods-in added once production reporting was trusted.</li>
  <li><strong>Phase four, retire paper and tune:</strong> travellers withdrawn cell by cell, planner views refined, and exception handling adjusted from real events.</li>
</ul>
<p>Our working agreements kept the project grounded. An operator and a supervisor from each area sat on the design reviews. We tested on the floor, on the actual tablets, with actual gloves. We shipped small changes frequently and paired every release with a short briefing at shift start. And we kept a standing rule that any feature requiring more than a few seconds of operator time needed to justify itself against what the planners would do with the data.</p>

<h2>The outcome</h2>
<p>By the end of the rollout, progress, scrap and material movements were recorded at the work centre as they happened, and the ERP reflected them without a clerk re-keying a traveller. Planners could see where each job really was and promise dates against current information. Stores worked from stock records that tracked the shelves far more closely, and supervisors spent less time walking the floor to answer status questions.</p>
<p>As with any illustrative scenario, we do not claim a table of measured improvements here. What the team could see was fewer manual steps, faster handoffs between planning, production and stores, and clearer ownership of every job and exception.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Start on the floor, not in a workshop room.</strong> Following a real job shows you what a requirements document will not.</li>
  <li><strong>Customise sparingly and deliberately.</strong> Extend the ERP only where your process is a genuine differentiator, and keep it away from the core.</li>
  <li><strong>Design for bad connectivity from day one.</strong> Offline-tolerant, idempotent capture is the difference between a tool operators trust and one they route around.</li>
  <li><strong>Keep the raw events.</strong> They let you fix rules retroactively and settle arguments about what happened.</li>
  <li><strong>Retire paper last, and one cell at a time.</strong> Running both briefly is cheap insurance.</li>
</ul>
<p>If you are planning a similar rollout, our <a href="/solutions/build-erp">ERP solutions</a> and <a href="/industries/manufacturing">manufacturing</a> pages describe how we approach this kind of work. If your shop floor and your ERP are still telling different stories, <a href="/contact">get in touch</a>.</p>
`,
} satisfies CaseStudyEntry;
