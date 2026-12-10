import type { EntityPageEntry } from "../types";

export default {
  slug: "build-pos",
  name: "Build POS",
  title: "Build POS",
  h1: "Custom POS software development built around how you actually sell",
  metaTitle: "Custom POS Software Development | Torq Studio",
  metaDescription:
    "Custom POS software development for retail, hospitality and multi-site brands: offline-ready, payment-integrated and built around your workflows.",
  focusKeyword: "custom pos software development",
  secondaryKeywords: [
    "custom point of sale system",
    "retail pos development",
    "restaurant pos software",
    "offline pos system",
    "pos payment integration",
  ],
  targetAudience:
    "Retail, hospitality, service and multi-location business owners and technology leaders whose selling process, pricing rules or channel mix no longer fit an off-the-shelf POS.",
  eyebrow: "SOLUTION · BUILD POS",
  subheading:
    "We build custom point-of-sale software that keeps selling when the network drops, handles your pricing and payment rules, and ties every transaction into inventory and finance. It is designed around your counter, not a vendor's template.",
  takeaways: [
    "Custom POS software development is worth considering when your pricing, workflow, hardware or channel mix is unusual enough that a packaged POS needs workarounds or fees you cannot justify.",
    "A POS lives or dies on speed and resilience: the sale must complete in seconds and must keep working when the internet does not.",
    "Payment handling should rely on certified payment providers so card data never touches your own systems, which keeps compliance scope small.",
    "Integration with inventory, accounting, e-commerce and loyalty systems is where most of the delivery effort and most of the long-term value sit.",
    "Pilot in one store or venue first. Real counter staff and real queues expose problems that no workshop will.",
  ],
  sections: [
    {
      heading: "Who needs a custom POS, and when to build instead of buy",
      bodyHtml: `
<p>The packaged POS market is crowded and mature, and for a single shop with standard needs it is usually the right answer. Setup takes days, support is included and the economics are hard to beat. Custom point-of-sale software becomes attractive when the standard product starts shaping your business instead of serving it.</p>

<h3>Who typically builds</h3>
<p>The businesses we work with most often include multi-location retailers with complex pricing, restaurants and venues with unusual service flows, service businesses that bill by time, parts or appointments, franchise and brand groups that need consistent control across sites, and technology companies that want a POS embedded in their own platform or product.</p>

<h3>The buy-versus-build signals</h3>
<ul>
  <li>Your pricing rules, such as tiered discounts, bundles, contract rates or loyalty mechanics, require constant manual overrides at the till.</li>
  <li>Per-terminal, per-user or per-location fees on a packaged product now exceed the cost of owning your own.</li>
  <li>You need specialised hardware or a workflow, such as kiosks, kitchen displays, weighing scales or tableside ordering, that the vendor does not support well.</li>
  <li>You are tied to a payment processor on poor terms because the POS only works with them.</li>
  <li>You need deep, real-time integration with your own inventory, ERP or online store and the vendor's API is limited or rate-restricted.</li>
  <li>The point of sale is part of your product and your brand, and an off-the-shelf look and feel is not acceptable.</li>
</ul>
<p>If you recognise only one or two of these, a packaged system with some configuration is probably cheaper. Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> helps you weigh the trade-offs, and we will tell you honestly if buying is the better call.</p>
`,
    },
    {
      heading: "Core capabilities of a custom point-of-sale system",
      bodyHtml: `
<p>A POS looks small because the interface is small. Behind a single screen sits a surprisingly broad set of capabilities. We scope them in layers so the first release covers what you need to trade, and the rest follows once the basics are proven.</p>

<h3>The capability map</h3>
<table>
  <thead>
    <tr><th>Capability</th><th>What it covers</th><th>Why it matters</th></tr>
  </thead>
  <tbody>
    <tr><td>Selling flow</td><td>Item lookup, scanning, modifiers, notes, split and held orders</td><td>Seconds saved per sale add up across a day</td></tr>
    <tr><td>Pricing and promotions</td><td>Price lists, discounts, bundles, taxes, loyalty rules</td><td>Your commercial logic, encoded once and applied consistently</td></tr>
    <tr><td>Payments</td><td>Cards, contactless, wallets, cash, gift cards, split tender, refunds</td><td>The part that must never fail or be ambiguous</td></tr>
    <tr><td>Returns and exchanges</td><td>Receipt lookup, reason codes, approvals, store credit</td><td>Protects margin and reduces fraud</td></tr>
    <tr><td>Shifts and cash control</td><td>Opening floats, cash drops, end-of-day reconciliation</td><td>Keeps tills balanced and accountable</td></tr>
    <tr><td>Customers and loyalty</td><td>Profiles, purchase history, points, vouchers</td><td>Makes repeat business measurable</td></tr>
    <tr><td>Receipts and printing</td><td>Thermal, email and digital receipts, kitchen tickets</td><td>Legal records and customer experience</td></tr>
    <tr><td>Back office</td><td>Catalogue, staff, permissions, reports, multi-store settings</td><td>Where managers run the business</td></tr>
  </tbody>
</table>

<h3>Industry-specific extensions</h3>
<p>Restaurants need table management, course firing, kitchen display and tip handling. Retailers need variants, size grids, click-and-collect and endless-aisle ordering. Service businesses need appointments, deposits and staff commissions. We build the shared core once and add the vertical features that matter to you.</p>

<h3>Speed is a feature</h3>
<p>Queues are visible and customers are impatient. We design the selling screen for the fewest possible taps, test it with real staff on real hardware and treat any perceptible lag as a defect, not a nicety.</p>
`,
    },
    {
      heading: "Architecture and data model: offline-first, event-driven selling",
      bodyHtml: `
<p>Most POS failures that customers remember happen when the network is slow or gone. Architecture decisions made early determine whether a dropped connection is a non-event or a lost afternoon of trading.</p>

<h3>Offline-first by design</h3>
<p>The terminal should be able to complete a sale with no connection at all. That means a local data store holding the catalogue, prices, tax rules and customer lookups the till needs, and a local queue of completed transactions waiting to synchronise. When connectivity returns, the queue drains in order, with safe retries so a sale is never posted twice.</p>

<h3>Transactions as immutable records</h3>
<p>A sale is recorded as a complete, timestamped record: lines, prices applied, discounts and why, taxes, payments, operator, terminal and location. Refunds and voids are new records that reference the original, never edits. This gives you a clean audit trail, trustworthy end-of-day totals and a straightforward way to rebuild reports.</p>

<h3>The core entities</h3>
<ul>
  <li><strong>Catalogue:</strong> items, variants, modifiers, price lists, tax categories.</li>
  <li><strong>Order and order line:</strong> the working state of a sale before payment.</li>
  <li><strong>Payment:</strong> tender type, amount, provider reference and status, with split tender supported.</li>
  <li><strong>Shift and till session:</strong> who, where, opening float, movements and closing count.</li>
  <li><strong>Device and location:</strong> registered terminals, printers, readers and their configuration.</li>
</ul>

<h3>Conflict handling</h3>
<p>If a price changes in the back office while a till is offline, which price wins? If a gift card is spent at two stores in the same minute? We agree these rules with you in advance, because they are commercial decisions that engineering has to implement faithfully.</p>

<h3>Platforms and hardware</h3>
<p>Depending on your environment, the terminal might be a tablet app, a browser-based application on existing hardware or a native app on dedicated devices. Our <a href="/services/web-application-development">web application</a> and <a href="/services/mobile-app-development">mobile app</a> teams choose the approach that fits your devices, your peripherals and your support capacity.</p>
`,
    },
    {
      heading: "Integrations: payments, inventory, accounting and online channels",
      bodyHtml: `
<p>A POS that does not talk to the rest of your business just moves the manual work somewhere else. Integration is where a custom build earns its keep, because you decide exactly how the systems cooperate.</p>

<h3>Payment providers and terminals</h3>
<p>We integrate with certified payment providers and their card readers so sensitive card data is handled by the provider, not by your software. That keeps your compliance scope small and lets you negotiate processing terms freely, since a custom POS is not locked to one processor. We design the payment layer so a provider can be added or swapped without rewriting the selling flow.</p>

<h3>The common integration points</h3>
<ul>
  <li><strong>Inventory:</strong> sales decrement stock in near real time and returns restore it. Our <a href="/solutions/build-inventory-software">custom inventory software</a> solution is the natural partner.</li>
  <li><strong>Accounting and ERP:</strong> daily sales summaries, tax, tenders and cash variances posted automatically. See also our <a href="/solutions/build-erp">ERP solution</a>.</li>
  <li><strong>E-commerce and marketplaces:</strong> shared catalogue, unified stock and the ability to refund an online order in store.</li>
  <li><strong>Loyalty, CRM and marketing:</strong> identify customers at the till and feed purchase history to your engagement tools.</li>
  <li><strong>Hardware:</strong> receipt and label printers, cash drawers, barcode scanners, scales, customer displays and kitchen screens.</li>
  <li><strong>Delivery and ordering partners:</strong> inbound orders from third-party platforms routed into the same workflow.</li>
</ul>

<h3>How we keep integrations reliable</h3>
<ol>
  <li>Name a single system of record for every data element.</li>
  <li>Use events and idempotent writes so retries are safe.</li>
  <li>Surface failed syncs in a visible exception queue with a clear owner.</li>
  <li>Test against provider sandboxes and real hardware before any store goes live.</li>
</ol>
<p>Our notes on <a href="/blog/api-integration-best-practices">API integration best practices</a> go deeper on the patterns we rely on.</p>
`,
    },
    {
      heading: "Security, compliance and fraud control",
      bodyHtml: `
<p>A POS handles money, personal data and staff access in a public, fast-moving environment. Security here is both a technical and an operational discipline.</p>

<h3>Keeping card data out of your scope</h3>
<p>The strongest compliance move is architectural: let certified payment hardware and providers capture and tokenise card details so your software only ever sees a token and a result. We design to that principle and confirm the specific obligations that apply to your setup with you and your payment provider. We are not a substitute for your own compliance advisers, and we will say so where it matters.</p>

<h3>Controls against internal fraud and error</h3>
<ul>
  <li>Role-based permissions: who can discount, void, refund, open the drawer or change prices.</li>
  <li>Manager approval for sensitive actions, with reasons recorded.</li>
  <li>Immutable transaction history, so a voided sale leaves a trace.</li>
  <li>Exception reports on unusual voids, refunds, discounts and no-sale drawer opens.</li>
  <li>Shift-level cash reconciliation with variance tracking.</li>
</ul>

<h3>Data protection and tax requirements</h3>
<p>Customer and loyalty data is personal data and should be minimised, protected and deletable on request. Receipts, tax calculation and fiscal reporting rules vary by country and sometimes by sector, and some jurisdictions require certified fiscal devices. We identify these requirements during discovery and design for them rather than retrofitting.</p>

<h3>Platform hardening</h3>
<p>Encrypted storage on devices, secure device registration, remote lock and wipe for lost terminals, least-privilege integration credentials, patch routines and tested backups. The wider controls we apply are listed in our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>
`,
    },
    {
      heading: "Delivery approach: from counter observation to multi-site rollout",
      bodyHtml: `
<p>Because a POS touches every customer interaction, we stage delivery to limit risk and learn quickly. The phases below are qualitative; durations depend on the number of sites, integrations and hardware involved.</p>

<h3>Phase 1: Discovery</h3>
<p>We watch real service: the till at peak, the returns desk, the closing routine. We document pricing rules, payment methods, hardware, tax and receipt requirements, and the exceptions staff handle by instinct. The output is a prioritised scope, a technical plan and the acceptance criteria for a pilot.</p>

<h3>Phase 2: Design and prototype</h3>
<p>We prototype the selling screen and test it with your staff before building it fully. Layout, button size and the order of steps are decided with the people who will use them hundreds of times a day.</p>

<h3>Phase 3: Core build</h3>
<p>We build the selling flow, pricing engine, payments, offline store and back office, with the first integrations and hardware connected. Quality assurance runs on real devices, in poor network conditions, from the start.</p>

<h3>Phase 4: Pilot</h3>
<p>We go live in a single location, often with a fallback to the old system on standby. We watch, measure and fix quickly. This is where most of the real learning happens.</p>

<h3>Phase 5: Rollout and improvement</h3>
<p>We roll out site by site with training materials, a cutover checklist and responsive support, then extend with loyalty, analytics and new channels. For general guidance on how scope shapes budgets, see <a href="/blog/how-much-does-custom-software-cost">how much custom software costs</a>.</p>
`,
    },
    {
      heading: "Team, engagement models and what drives cost",
      bodyHtml: `
<p>We do not quote prices without understanding your operation, but we can be specific about what moves the number and how we structure work so it stays predictable.</p>

<h3>The team</h3>
<ul>
  <li>A product lead who represents your operation and owns priorities.</li>
  <li>An architect responsible for offline behaviour, data model and integrations.</li>
  <li>Front-end and mobile engineers focused on speed and device behaviour.</li>
  <li>Backend engineers for the pricing engine, synchronisation and reporting.</li>
  <li>A designer who specialises in fast, high-volume, glanceable interfaces.</li>
  <li>QA engineers with access to the real hardware, plus a delivery manager.</li>
</ul>

<h3>Engagement models</h3>
<ul>
  <li><strong>Paid discovery then phased build:</strong> the usual path, giving you a plan and estimate range you can evaluate independently.</li>
  <li><strong>Fixed scope for a pilot release:</strong> works when the first deployment is well defined.</li>
  <li><strong>Dedicated team:</strong> suits an evolving platform with continuous improvement. See our <a href="/services/dedicated-development-team">dedicated development team</a> model.</li>
</ul>

<h3>What drives cost</h3>
<ul>
  <li>Number of sales channels, sites and device types.</li>
  <li>Pricing and promotion complexity.</li>
  <li>Hardware peripherals and the effort to support each one reliably.</li>
  <li>Depth of offline capability and conflict handling.</li>
  <li>Count of integrations and the quality of the other party's interfaces.</li>
  <li>Fiscal, tax and sector-specific compliance requirements.</li>
  <li>Vertical features such as table service, kitchen routing or appointments.</li>
</ul>
<p>Also budget for ongoing items: hosting, payment provider fees, hardware replacement and support. Raising them early keeps the total cost of ownership honest.</p>
`,
    },
    {
      heading: "Common failure modes and how we work with you to avoid them",
      bodyHtml: `
<p>POS projects tend to fail in predictable ways. Knowing the list is the easiest risk reduction there is.</p>

<h3>The failure checklist</h3>
<ol>
  <li><strong>No offline plan.</strong> A system that stops when the network stops will fail at the worst moment. We design offline-first.</li>
  <li><strong>A slow selling screen.</strong> If the queue gets longer, staff revert to old habits. We measure and tune speed on real hardware.</li>
  <li><strong>Handling card data directly.</strong> It inflates compliance scope and risk. We use certified providers and tokens.</li>
  <li><strong>Pricing logic scattered across screens.</strong> Discounts implemented in the interface drift apart. We centralise them in one engine.</li>
  <li><strong>Hardware assumptions.</strong> Printers, scanners and drawers behave differently from the brochure. We test the exact models you will deploy.</li>
  <li><strong>Untested end-of-day processes.</strong> Cash-up, refunds and reporting are used daily and matter to finance. We rehearse them.</li>
  <li><strong>Skipping the pilot.</strong> Rolling out everywhere at once multiplies every flaw. We pilot, then expand.</li>
  <li><strong>Weak training and support.</strong> Staff turnover is high in retail and hospitality, so onboarding must take minutes, not days.</li>
</ol>

<h3>How we work with you</h3>
<p>We are a technology and software company working with startups, growing businesses and enterprises, and we treat your counter as the source of truth. You see working software at regular intervals, hear about risks early with options attached, and own the code, data model and documentation at the end. If you want a broader view of our approach, read about our <a href="/services/custom-software-development">custom software development</a> practice, then tell us about your stores, your queues and the problems you want to solve.</p>
`,
    },
  ],
  features: [
    {
      title: "Offline-first selling",
      description:
        "Terminals keep trading with no connection, store transactions locally and synchronise safely when the network returns, with no duplicate postings.",
    },
    {
      title: "Flexible pricing engine",
      description:
        "Price lists, discounts, bundles, taxes and loyalty rules live in one place and apply consistently across every terminal and channel.",
    },
    {
      title: "Certified payment integration",
      description:
        "Cards, contactless, wallets, gift cards and split tender handled through certified providers, keeping card data out of your systems.",
    },
    {
      title: "Hardware that just works",
      description:
        "Support for receipt and label printers, scanners, cash drawers, scales, customer displays and kitchen screens, tested on your exact models.",
    },
    {
      title: "Cash control and audit trail",
      description:
        "Shift-based reconciliation, role-based approvals and immutable transaction records make every sale, void and refund accountable.",
    },
    {
      title: "Connected back office",
      description:
        "Sales flow into inventory, accounting, e-commerce and loyalty systems automatically, with reporting managers can act on.",
    },
  ],
  process: [
    {
      title: "Discovery at the counter",
      description:
        "We observe real service, document pricing, payment, hardware and compliance needs, and agree a prioritised scope and pilot criteria.",
    },
    {
      title: "Design and prototype",
      description:
        "We prototype the selling screen and test it with your staff so the layout and flow are proven before full build.",
    },
    {
      title: "Core build and integration",
      description:
        "We build the selling flow, pricing engine, payments, offline store and back office, connecting key integrations and hardware early.",
    },
    {
      title: "Pilot in one location",
      description:
        "We go live at a single site with a fallback in place, then measure and fix quickly based on real trading.",
    },
    {
      title: "Rollout and continuous improvement",
      description:
        "We expand site by site with training and support, then add loyalty, analytics and new channels as your needs grow.",
    },
  ],
  faqs: [
    {
      question: "When is custom POS software better than a packaged POS?",
      answer:
        "Custom wins when your pricing, workflows, hardware or channel mix are unusual enough that a packaged product needs workarounds, or when its per-terminal fees and limited integrations cost more than owning your own. For a single standard shop, a packaged POS is usually cheaper and quicker to start with.",
    },
    {
      question: "Will the POS keep working if the internet goes down?",
      answer:
        "Yes, if it is built offline-first, which is how we design it. Terminals hold the catalogue, prices and tax rules locally, complete sales without a connection and queue transactions. When the network returns, they synchronise in order with safe retries so nothing is posted twice.",
    },
    {
      question: "How do you handle card payments and compliance?",
      answer:
        "We integrate certified payment providers and card readers so card details are captured and tokenised by the provider, not your software. That keeps your compliance scope small. We confirm the exact obligations for your setup with you and your provider, and design the payment layer so providers can be changed.",
    },
    {
      question: "Can it connect to our inventory, accounting and online store?",
      answer:
        "Yes. Sales can decrement stock in near real time, post daily summaries and tax to your accounting system, and share a catalogue with your online store. We define a single system of record for each data element and add monitoring so failed syncs are visible and fixable.",
    },
    {
      question: "How long does a custom POS project take?",
      answer:
        "It depends on the number of sites, integrations, hardware types and compliance requirements. We usually deliver a focused pilot for one location first, then roll out in stages. After discovery we give a timeline range based on your actual scope rather than a guess made in advance.",
    },
    {
      question: "Do we own the POS software after it is built?",
      answer:
        "Yes. You receive the source code, documentation and data model, and we build to standards that your team or another vendor can maintain. We also offer ongoing support, hardware guidance and new feature development if you want a partner to keep improving the system.",
    },
  ],
  ctaHeading: "Ready to sell on your own terms? Let's scope your POS.",
} satisfies EntityPageEntry;
