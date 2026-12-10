import type { CaseStudyEntry } from "../types";

export default {
  slug: "b2b-marketplace-mvp-launch",
  title: "Launching a B2B marketplace MVP: from a single testable loop to a platform worth building on",
  seoTitle: "B2B Marketplace MVP Launch Case Study | Torq Studio",
  client: "Confidential · Marketplace",
  industry: "Marketplace · B2B startup",
  industries: ["Retail", "Logistics"],
  challenge:
    "A founder-led startup had a clear thesis for connecting buyers with suppliers, but no product and a long list of features it believed it needed. It had to prove the core loop with real suppliers and buyers before committing to a full platform.",
  outcome:
    "The team launched a deliberately narrow marketplace covering supplier onboarding, quote requests, orders and a payments hand-off. Real transactions informed every release that followed, and the founders gained a codebase they could extend without a rewrite.",
  metric: "One testable loop",
  metricLabel: "live with real suppliers and buyers",
  icon: "/images/icons/web.svg",
  coverAlt: "Abstract illustration of buyers and suppliers connected through a quote and order flow on a B2B marketplace",
  description:
    "How a founder-led startup scoped a B2B marketplace to one testable loop, launched supplier onboarding, quotes, orders and payments, then iterated after launch.",
  date: "2026-06-18",
  services: ["Marketplace Development", "Product Engineering", "Web Application Development"],
  body: `
<h2>The client and context</h2>
<p>This engagement is an illustrative, anonymised composite of work we do with early-stage teams. The client was a small, founder-led startup that wanted to build a business-to-business marketplace for a category where buying was still done through phone calls, spreadsheets and long email threads. The founders knew the sector well. They had worked on both sides of it, they had a short list of suppliers who were willing to talk, and they had a clear view of why buyers were frustrated: finding a supplier was slow, comparing quotes was manual, and nobody had a reliable record of what had been agreed.</p>
<p>What they did not have was a product, a technical co-founder or a settled view of what the first version should include. They came to us with a requirements document that described a full platform: supplier profiles, catalogues, reviews, messaging, analytics, a mobile app, multiple payment methods and an admin console for everything. Our job was to help them decide what to build first, build it well, and keep the codebase healthy enough to grow after launch.</p>

<h2>The challenge</h2>
<p>A marketplace has a cold-start problem that most software products do not. It is only useful when both sides are present, and the founders had a limited runway in which to prove that suppliers would list and buyers would transact. Every month spent building features that were not part of the core exchange was a month in which that proof did not arrive.</p>
<p>There were three specific tensions to resolve:</p>
<ul>
<li><strong>Scope versus evidence.</strong> The feature list was written from conviction, not from observed behaviour. Much of it might turn out to matter, but none of it had been tested.</li>
<li><strong>Trust versus speed.</strong> B2B buyers are cautious about unfamiliar platforms, so supplier information had to be accurate and verified, which meant some manual work behind the scenes.</li>
<li><strong>Money movement versus regulation.</strong> Handling payments between businesses carries compliance obligations that a young company should not try to solve by itself in the first release.</li>
</ul>

<h2>Our approach</h2>
<p>We started with two short workshops with the founders and followed them with calls to a handful of the suppliers and buyers they already knew. The goal was to write down, in plain language, the one loop that had to work for the business to be real: a buyer describes what they need, suppliers respond with quotes, the buyer accepts one, an order is created, and payment is arranged. Everything that did not directly serve that loop went onto a later list.</p>

<h3>Decision 1: define the smallest testable loop</h3>
<p>We deliberately defined the MVP as a loop rather than a feature set. A loop has an entry point, a sequence of steps and an observable end state, so it is easy to tell whether it is working. We agreed a short list of questions the launch had to answer: would suppliers complete onboarding, would they respond to quote requests in a reasonable time, and would buyers accept a quote through the platform rather than going off it to negotiate by email?</p>
<p>The trade-off was that the first release looked unfinished by the founders' original standard. There were no reviews, no public catalogue search and no mobile app. We accepted that because each of those features would have delayed the answers to the questions that mattered. Our <a href="/blog/mvp-development-guide-for-startups">MVP development guide for startups</a> describes the same principle in more general terms.</p>

<h3>Decision 2: do manual work behind the screen where it is cheaper</h3>
<p>Some things that look like product features are better done by people at first. Supplier verification is a good example. Rather than build an automated document-checking pipeline, we built a simple review queue in the admin area where a team member checked each application and approved or rejected it. That gave the founders direct contact with every supplier who joined, which proved more valuable than automation would have been. It also kept the design honest, because the steps they repeated most often became the first candidates for automation later.</p>

<h3>Decision 3: hand payments off to a regulated provider</h3>
<p>We did not build any money movement ourselves. Instead we integrated a payments provider that handles onboarding, identity checks and fund flows, and we designed the order record so that its status followed the provider's events. The platform stored the commercial agreement, while the provider stored the money. The trade-off was less control over the checkout experience and a dependency on the provider's capabilities, in exchange for a much smaller compliance surface and a faster route to a first paid order. We wrote the integration behind a narrow internal interface so the provider could be changed later without touching the order logic.</p>

<h3>Decision 4: a modular monolith, not a set of services</h3>
<p>The team was small and the domain was still moving, so we chose a single deployable application with clearly separated modules for accounts, supplier profiles, quote requests, orders and payments. Service boundaries were drawn in the code rather than across a network. This kept deployments simple and debugging fast, and it left the option to extract a service later if a real scaling need appeared.</p>

<h2>What we built</h2>
<p>The first release contained the following pieces, all connected through a shared data model.</p>
<ul>
<li><strong>Supplier onboarding.</strong> A guided application that collected business details, categories served, service areas and supporting documents, followed by an admin review step and a clear status for the applicant at every stage.</li>
<li><strong>Buyer accounts and quote requests.</strong> Buyers described what they needed using structured fields rather than free text, so suppliers received requests they could answer quickly and the platform could match them to the right categories.</li>
<li><strong>Quoting.</strong> Matching suppliers were notified, could respond with a price, lead time and terms, and could revise a quote while the request was open. Buyers saw responses side by side.</li>
<li><strong>Orders.</strong> Accepting a quote created an order with a full history of what was agreed, who agreed it and when. Both parties could see its current status and any changes.</li>
<li><strong>Payments hand-off.</strong> Order confirmation passed the buyer to the payments provider and returned the result to the order record, with reconciliation views for the operations team.</li>
<li><strong>An operations console.</strong> A small internal tool for reviewing suppliers, handling exceptions and following any order that stalled.</li>
</ul>
<p>Underneath, we put effort into things users never see but that decide whether a product can keep evolving: a clean domain model, audit trails on commercial actions, automated tests around the quote-to-order path, and event logging that let the founders see where people dropped out of the loop. Our <a href="/solutions/build-marketplace">marketplace solution page</a> covers the building blocks we typically start from, and our <a href="/services/marketplace-development">marketplace development service</a> describes how we work with teams at this stage.</p>

<h2>How we delivered</h2>
<p>We worked in short phases with a working, deployed system at the end of each one.</p>
<ul>
<li><strong>Phase one: foundations and onboarding.</strong> Accounts, roles, the supplier application and the review queue. This was in front of real suppliers early so their feedback shaped the later forms.</li>
<li><strong>Phase two: quotes and orders.</strong> The request, response and acceptance flow, built against realistic data from the founders' own network.</li>
<li><strong>Phase three: payments and hardening.</strong> The provider integration, reconciliation views, notification tuning and a structured round of testing with friendly users before opening up.</li>
<li><strong>Phase four: controlled launch.</strong> A limited group of suppliers and buyers was invited first, with the founders watching each transaction closely.</li>
</ul>
<p>Our working agreements were simple. The founders owned priorities and were available for a short weekly decision session. We shared a visible backlog, demoed working software at the end of each phase, and recorded significant decisions with the reasoning behind them so that nobody had to reconstruct why something was built a certain way. When new ideas arrived, as they always do, we asked one question first: which launch question does this help us answer?</p>

<h2>The outcome</h2>
<p>The marketplace went live with a narrow but complete loop, and real suppliers and buyers used it to exchange quotes and place orders. The most important result was not a feature. It was that the founders were now learning from behaviour instead of from assumptions.</p>
<p>After launch the event logs and conversations with early users changed the roadmap. Some features from the original list moved up because users asked for them repeatedly. Others dropped off entirely because nobody missed them. The first rounds of iteration focused on quote response times, clearer order status messaging, better category structure for requests, and removing manual steps from supplier review that the team had now repeated enough to understand. The modular codebase meant those changes were small and safe, and the payments interface allowed the team to add provider capabilities without disturbing orders.</p>
<p>The founders also left with something harder to measure: a shared understanding of how the product worked, documented decisions and a codebase a new engineer could navigate. That made their next conversation, with investors and with future hires, considerably more concrete.</p>

<h2>What we would tell a similar team</h2>
<ul>
<li><strong>Write the loop before the feature list.</strong> If you cannot describe the exchange in a few sentences, the scope is not ready.</li>
<li><strong>Treat manual work as a design tool.</strong> Doing a step by hand first tells you what the automated version should actually do.</li>
<li><strong>Do not build what a regulated provider already does.</strong> Keep payments behind a narrow interface and spend your effort on the commercial record.</li>
<li><strong>Instrument the loop from day one.</strong> You cannot improve a funnel you cannot see.</li>
<li><strong>Keep the architecture boring.</strong> A well-structured single application beats a premature set of services for a small team.</li>
<li><strong>Plan the second release before the first one ships.</strong> The best backlog comes from watching the launch, so leave room for it.</li>
</ul>
<p>If you are planning a marketplace, you might also find it useful to read about our work in <a href="/industries/retail">retail</a> and <a href="/industries/logistics">logistics</a>. If you have a thesis you want to test, <a href="/contact">talk to us about scoping your first loop</a>.</p>
`,
} satisfies CaseStudyEntry;
