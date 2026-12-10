import type { CaseStudyEntry } from "../types";

export default {
  slug: "insurer-claims-intake-automation",
  title: "AI-Assisted Claims Intake for a Mid-Size Insurer: Extraction, Triage and Routing with Adjusters in Control",
  seoTitle: "AI-Assisted Claims Intake for a Mid-Size Insurer",
  client: "Confidential · Insurance",
  industry: "Insurance · Property and casualty claims",
  industries: ["Insurance"],
  challenge:
    "A mid-size insurer's claims team spent much of its day opening emails, reading attachments and retyping details into the claims system before any real assessment could begin. Routing depended on whoever happened to see a claim first.",
  outcome:
    "Documents are now read and structured automatically, each claim arrives triaged and routed with a visible rationale, and adjusters make every decision. Manual re-keying and misrouted claims dropped sharply in day-to-day work.",
  metric: "Adjusters decide, AI prepares",
  metricLabel: "with every suggestion reviewable",
  icon: "/images/icons/ai.svg",
  coverAlt:
    "Illustration of a claims intake queue with extracted fields, a triage label and a routing suggestion awaiting adjuster review",
  description:
    "How an AI-assisted intake layer extracts claim documents, triages and routes work for a mid-size insurer, while adjusters keep every coverage and payment decision.",
  date: "2026-09-08",
  services: ["AI automation", "AI development", "System integration"],
  body: `
<h2>The client and context</h2>
<p>The client is a mid-size insurer writing personal and small-business property and casualty policies. Claims arrive through several channels: a web form, a broker mailbox, a shared inbox and, still, post. Each claim comes with a bundle of supporting documents such as photographs, repair estimates, police reports, policy schedules and correspondence.</p>
<p>This is an anonymised, composite account, written to illustrate the kind of work we do in insurance. Specifics are generalised, but the design choices and trade-offs reflect how we approach AI in regulated, high-consequence workflows.</p>
<p>The company had a capable claims department and a modern core claims system. The gap sat in front of that system: the work of turning a messy inbound submission into a clean, correctly assigned claim file.</p>

<h2>The challenge</h2>
<p>Before an adjuster could assess anything, someone had to open the submission, identify the policy, work out the type of loss, read each attachment, key the details into the claims system and decide who should handle it. This intake step was manual, repetitive and error-prone.</p>
<ul>
<li><strong>Re-keying.</strong> The same facts were typed into the system that already existed in a document, which introduced transcription errors.</li>
<li><strong>Inconsistent routing.</strong> Assignment depended on who saw the claim first and what they remembered about each adjuster's specialism. Complex or sensitive claims sometimes reached the wrong desk and had to be moved.</li>
<li><strong>Hidden urgency.</strong> Claims involving injury, vulnerable customers or possible fraud indicators were not always flagged early.</li>
<li><strong>Peaks.</strong> After a storm or a regional event, intake volume spiked and the queue became opaque.</li>
</ul>
<p>The insurer had considered automation before and been cautious. The concern was reasonable: a system that quietly decides coverage or payment is a regulatory and reputational risk. The brief was therefore explicit. Automate the preparation, never the decision.</p>

<h2>Our approach</h2>
<p>We started by sampling a broad range of past claims, anonymised and with the client's data-protection team involved from the first week, to understand document variety and where the real ambiguity lay. We then split the problem into three stages that could be built, measured and trusted independently: extraction, triage and routing. Our wider thinking on this pattern is set out in <a href="/blog/ai-workflow-automation-for-business">AI workflow automation for business</a>.</p>

<h3>Human decision as a hard boundary</h3>
<p>The most important decision was architectural. The system may read, summarise, classify and suggest. It may not accept, deny, reserve or pay. Every consequential action goes through an adjuster's explicit confirmation, and the interface is built so that confirming is quick when the suggestion is right and correcting is just as easy when it is wrong. We treated adjuster corrections as a signal to learn from rather than a failure.</p>

<h3>Extraction with confidence, not certainty</h3>
<p>Documents are messy: scans, phone photographs, forwarded chains. We combined document parsing with language-model extraction into a defined schema, and every extracted field carries a confidence indicator and a link back to the source passage. Low-confidence fields are highlighted for review rather than silently accepted. The trade-off was a slightly busier review screen in exchange for far greater trust, since adjusters can verify a value in one click instead of hunting through a document.</p>

<h3>Triage as rules plus a model</h3>
<p>For triage we did not rely on a model alone. Clear business rules, such as policy status, loss type and thresholds that mandate senior review, run first and are fully auditable. A model then contributes signals for the grey areas, such as likely complexity or indicators that warrant a closer look. Each triage outcome shows its reasons. We deliberately avoided a single opaque score, because an adjuster who cannot see why a claim was prioritised will not trust it.</p>

<h3>Routing that reflects how the team works</h3>
<p>Routing combined skills, current workload, licensing and the insurer's own escalation rules. We kept this configurable by the claims managers rather than hard-coded, so that changes in team structure did not need a developer. Suggestions can be overridden, and overrides are recorded.</p>

<h3>Failure modes designed in</h3>
<p>We assumed the system would sometimes be wrong or unavailable. If extraction fails, the claim falls back to the existing manual path with nothing lost. If a model service is down, rules-based routing continues. Nothing in the process depends on the AI layer being right to remain safe.</p>

<h2>What we built</h2>
<p>The solution was an intake layer sitting in front of the existing claims system, built with our <a href="/services/ai-automation">AI automation</a> and <a href="/services/ai-development">AI development</a> teams. We integrated through the claims system's interfaces rather than altering its core, following the approach in our <a href="/blog/api-integration-best-practices">API integration guidance</a>. The main components were:</p>
<ul>
<li><strong>Ingestion.</strong> Unified capture from the web form, mailboxes and scanned post, with attachments stored securely and linked to a single claim record.</li>
<li><strong>Document understanding.</strong> Classification of document types and extraction into a structured schema, with source references and confidence indicators.</li>
<li><strong>Policy matching.</strong> Identification of the likely policy and a check against status and cover dates, flagged for review when ambiguous.</li>
<li><strong>Triage engine.</strong> Rules and model signals combined, producing a priority, a complexity indication and a plain-language rationale.</li>
<li><strong>Routing.</strong> Suggested assignment with the reasons visible and a one-step override.</li>
<li><strong>Adjuster workbench.</strong> A review screen showing the original document beside the extracted fields, with accept, edit and escalate actions.</li>
<li><strong>Audit and oversight.</strong> A complete log of what the system suggested, what the adjuster did and why, available to compliance and to managers reviewing quality.</li>
</ul>
<p>The same pattern, an agent that prepares work for a person to approve, is explored on our <a href="/solutions/build-ai-agent">AI agent</a> solution page.</p>

<h2>How we delivered</h2>
<p>We rolled out in phases over several releases, always beginning in shadow mode, where the system produced suggestions that nobody acted on, so we could compare them with what adjusters actually did.</p>
<ul>
<li><strong>Phase one: shadow extraction.</strong> The system extracted fields in the background while intake staff worked as usual. We reviewed disagreements with the team weekly and fixed the document types that performed worst.</li>
<li><strong>Phase two: assisted intake.</strong> Extracted data pre-filled the claim form for review, for one line of business first.</li>
<li><strong>Phase three: triage and routing.</strong> Suggestions appeared with rationales, again starting with a small group of adjusters who gave frequent feedback.</li>
<li><strong>Phase four: broader rollout.</strong> Additional claim types, peak-volume handling and oversight dashboards for managers.</li>
</ul>
<p>Working agreements were explicit. A named claims lead and a named compliance lead sat on the project. We agreed an evaluation set of real, anonymised claims up front and used it to decide whether each stage was ready to advance, rather than relying on impressions. We held a short weekly review with adjusters, because they were the people best placed to tell us when a suggestion felt wrong.</p>

<h2>The outcome</h2>
<p>Claims now arrive at an adjuster's desk already read, structured and prioritised, with the reasoning visible. Manual re-keying has largely gone, misrouted claims are rarer, and urgent or sensitive cases are surfaced earlier. During high-volume periods the queue is visible and manageable rather than opaque.</p>
<p>Just as important was what did not change. Adjusters make every coverage, reserve and payment decision, and the audit trail shows exactly how each claim moved. Because this is an illustrative scenario, we describe the results qualitatively: fewer manual steps, faster handoffs, clearer ownership and better visibility for managers and compliance.</p>

<h2>What we would tell a similar team</h2>
<ul>
<li><strong>Draw the human boundary first.</strong> Decide in writing what the system may never do, and build the interface around that line.</li>
<li><strong>Show your sources.</strong> Confidence indicators and links back to the document turn review from a chore into a quick check.</li>
<li><strong>Combine rules and models.</strong> Rules give auditability for the clear cases, and models help with the grey areas. Neither alone is enough.</li>
<li><strong>Run in shadow mode.</strong> Comparing suggestions with real behaviour before anyone depends on them is the cheapest way to build trust and find gaps.</li>
<li><strong>Design for the bad day.</strong> Manual fallback paths mean an outage is an inconvenience rather than an incident.</li>
<li><strong>Involve adjusters from the start.</strong> They know where the ambiguity lives, and their corrections are your best training signal.</li>
</ul>
<p>If you work in this sector, our <a href="/industries/insurance">insurance industry</a> page outlines where we typically help. To discuss a claims, underwriting or servicing workflow of your own, <a href="/contact">contact us</a>.</p>
`,
} satisfies CaseStudyEntry;
