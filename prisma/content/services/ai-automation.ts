import type { EntityPageEntry } from "../types";

export default {
  slug: "ai-automation",
  name: "AI Automation",
  title: "AI Automation Services: Automate Document-Heavy, Judgment-Heavy Work",
  h1: "AI automation that takes repetitive work off your team and keeps people in control",
  metaTitle: "AI Automation Services | Torq Studio",
  metaDescription:
    "AI automation services that handle document intake, triage and routing with human review where it matters. Learn our approach, process and what drives cost.",
  focusKeyword: "ai automation services",
  secondaryKeywords: [
    "AI process automation",
    "intelligent document processing",
    "AI workflow automation",
    "RPA vs AI",
    "human-in-the-loop automation",
    "AI automation company",
  ],
  targetAudience:
    "Operations, finance and technology leaders at startups, growing businesses and enterprises who spend significant staff time reading, classifying, routing and re-keying information",
  eyebrow: "SERVICE · AI AUTOMATION",
  subheading:
    "We design and build AI-powered automation for the work that rules-based tools cannot handle: unstructured documents, ambiguous requests and decisions that need context. Every system we ship has clear confidence thresholds, review queues and an audit trail.",
  takeaways: [
    "AI automation is worth doing when the work is high-volume, repetitive and involves unstructured input such as emails, PDFs, images or free text. If the input is clean and the rules are fixed, conventional automation is cheaper and safer.",
    "The strongest designs are human-in-the-loop: the model handles the confident majority, routes uncertain cases to a person, and learns from every correction.",
    "Start with one narrow workflow, measure it against a baseline you capture before building, and expand only after the first one is trusted in production.",
    "Most failures come from skipping evaluation, ignoring edge cases and automating a broken process. Fix the process first, then automate it.",
  ],
  sections: [
    {
      heading: "What AI automation services are, and who they are for",
      bodyHtml: `
<p>AI automation means using machine learning models, usually large language models and document understanding models, to perform steps in a business process that used to need a person to read, interpret and decide. That includes pulling fields out of an invoice, deciding which team should handle an inbound email, drafting a response, checking a submission against policy, or reconciling two records that do not quite match.</p>
<p>It is different from classic automation. Traditional tools move data between systems when the data arrives in a predictable shape. AI automation handles the part before that: turning messy, human-shaped input into structured data that the rest of your systems can use.</p>

<h3>Who gets the most value</h3>
<ul>
  <li><strong>Operations teams</strong> that process inbound documents, forms, requests or tickets in volume and spend most of the day on reading and re-keying.</li>
  <li><strong>Finance and back-office teams</strong> handling invoices, statements, contracts and approvals where each document is slightly different.</li>
  <li><strong>Customer-facing teams</strong> triaging support requests, quotes and enquiries across several channels.</li>
  <li><strong>Product companies</strong> that want to add automated intake, classification or summarisation inside their own software.</li>
</ul>

<h3>When it is not the right tool</h3>
<p>If a process is rare, already fast, or depends on judgment that is genuinely hard to describe and carries high consequences, automating it may not pay back. We will tell you that during discovery. We would rather scope a small, well-aimed project than sell a broad one that disappoints.</p>
<p>Our <a href="/blog/ai-workflow-automation-for-business">guide to AI workflow automation for business</a> covers how to pick candidate workflows before you talk to any vendor.</p>
`,
    },
    {
      heading: "RPA vs AI: choosing the right kind of automation",
      bodyHtml: `
<p>Robotic process automation, or RPA, and AI automation are often discussed as rivals. In practice they solve different problems, and good systems use both. The mistake is reaching for AI where a rule would do, or forcing rules onto input that varies too much for them.</p>

<h3>A practical comparison</h3>
<table>
  <thead><tr><th>Question</th><th>Rules or RPA</th><th>AI automation</th></tr></thead>
  <tbody>
    <tr><td>Input format</td><td>Fixed and structured</td><td>Varied, unstructured</td></tr>
    <tr><td>Decision logic</td><td>Explicit and stable</td><td>Contextual, probabilistic</td></tr>
    <tr><td>Behaviour</td><td>Deterministic</td><td>Needs confidence thresholds</td></tr>
    <tr><td>Maintenance</td><td>Breaks when screens or fields change</td><td>Needs monitoring and re-evaluation</td></tr>
    <tr><td>Best for</td><td>Moving and validating clean data</td><td>Reading, classifying, extracting, drafting</td></tr>
  </tbody>
</table>

<h3>How they combine</h3>
<p>A typical pipeline uses AI at the front and deterministic logic everywhere else. A model reads the document and extracts fields with a confidence score. Plain code then validates those fields against your business rules, checks them against your system of record and decides the next step. The model never gets to write straight to a ledger or approve a payment. Keeping the consequential actions in deterministic code makes the system far easier to test and explain.</p>
<p>Where legacy software has no API, we may still use screen-level automation as a bridge, but we treat it as a stopgap and plan for a proper integration. Our <a href="/blog/api-integration-best-practices">API integration best practices</a> explain why that matters.</p>
`,
    },
    {
      heading: "What we automate: capabilities and scope",
      bodyHtml: `
<p>Most engagements fall into a handful of patterns. They can be combined, and each one is built as a pipeline with measurable stages rather than a single opaque model call.</p>

<h3>Document intake and extraction</h3>
<p>We build systems that receive documents by email, upload, portal or API, classify them by type, extract the fields that matter and validate them against your records. This covers invoices, claims, applications, contracts, purchase orders, identity documents, lab reports and forms. Layouts vary, scans are imperfect and handwriting appears; the pipeline is designed for that reality, not the clean demo.</p>

<h3>Triage and routing</h3>
<p>Inbound emails, tickets and requests are classified by intent, urgency and topic, enriched with context from your systems and sent to the right queue or person. Good triage removes the hidden work of someone reading every message just to decide who should read it.</p>

<h3>Drafting and summarisation</h3>
<p>Models can draft replies, case summaries, handover notes and status updates for a person to review and send. This works best when the draft is grounded in your own data and policies, and when the reviewer can see the sources behind each statement.</p>

<h3>Checking and reconciliation</h3>
<p>Comparing a submission against policy, matching records across systems, flagging anomalies and identifying missing information are well-suited to AI, especially when the output is a recommendation with reasons instead of a final decision.</p>

<h3>Agents for multi-step work</h3>
<p>When a task needs several steps, tool calls and decisions, we build constrained agents with explicit permissions and logged actions. See our work on <a href="/solutions/build-ai-agent">building AI agents</a> and our wider <a href="/services/ai-development">AI development</a> service.</p>
`,
    },
    {
      heading: "Technical approach and architecture choices",
      bodyHtml: `
<p>The model is the smallest part of a reliable automation system. Most of the engineering effort goes into everything around it: ingestion, validation, review, integration, monitoring and fallbacks.</p>

<h3>A typical pipeline</h3>
<ol>
  <li><strong>Ingest.</strong> Receive input through email, upload, API or queue, store the original untouched and assign a tracking identifier.</li>
  <li><strong>Prepare.</strong> Clean images, run OCR where needed, split multi-document files and normalise formats.</li>
  <li><strong>Understand.</strong> Classify the input and extract structured fields or intent using the model best suited to the task.</li>
  <li><strong>Validate.</strong> Apply deterministic checks: required fields, formats, totals, duplicates, and lookups against your master data.</li>
  <li><strong>Decide.</strong> Auto-process when confidence and validation both pass; otherwise send to a human review queue with the model's reasoning visible.</li>
  <li><strong>Act.</strong> Write to your systems through APIs with idempotent operations and a full audit record.</li>
  <li><strong>Learn.</strong> Capture reviewer corrections as labelled data for evaluation and improvement.</li>
</ol>

<h3>Choices we make deliberately</h3>
<ul>
  <li><strong>Model selection by task.</strong> A small, specialised model often beats a large general one on cost, speed and consistency for narrow extraction. We benchmark candidates on your documents rather than picking by reputation.</li>
  <li><strong>Structured outputs.</strong> Models return data against a strict schema that is validated before anything downstream sees it.</li>
  <li><strong>Grounding.</strong> Where answers depend on your policies or records, we retrieve the relevant material and require the model to cite it.</li>
  <li><strong>Evaluation first.</strong> We build a labelled test set from your real data before tuning anything, so every change can be measured.</li>
  <li><strong>Data handling.</strong> We choose hosting and model providers to match your privacy, residency and retention requirements, and can run models inside your own cloud environment when needed.</li>
</ul>
<p>Our <a href="/services/ai-consulting">AI consulting</a> work can help if you are still deciding which process to start with.</p>
`,
    },
    {
      heading: "Human-in-the-loop: designing for trust",
      bodyHtml: `
<p>The question is rarely whether a model can do a task. It is whether the business can rely on it. Human-in-the-loop design answers that by giving people a defined, efficient role instead of removing them.</p>

<h3>Confidence-based routing</h3>
<p>Each decision carries a confidence signal built from the model's own output, validation results and agreement between checks. Above a threshold the item passes straight through. Below it, the item lands in a review queue. You choose the threshold, and you can tighten or relax it as trust grows.</p>

<h3>A reviewer experience that is actually fast</h3>
<p>Review is where many projects quietly fail. If reviewing is slower than doing the work from scratch, people will route around the system. We design review screens that show the source document beside the extracted fields, highlight what the model was unsure about, allow one-click correction and keep the keyboard flow short.</p>

<h3>Feedback that improves the system</h3>
<p>Every correction is stored with the original prediction. That gives you a growing evaluation set, a way to spot drift, and evidence for whether a prompt change or model upgrade helps. It also makes audits straightforward, because each decision records who or what made it and why.</p>

<h3>Where humans stay in control</h3>
<ul>
  <li>Payments, approvals and irreversible actions above defined limits</li>
  <li>Decisions with legal, regulatory or safety consequences</li>
  <li>Anything the model flags as outside its experience</li>
  <li>Periodic random sampling of auto-approved items to catch silent errors</li>
</ul>
<p>To see this pattern applied, read how we approached <a href="/case-studies/insurer-claims-intake-automation">automating claims intake for an insurer</a>, described as an anonymised scenario.</p>
`,
    },
    {
      heading: "Process, timeline and engagement models",
      bodyHtml: `
<p>We work in short phases with something you can inspect at the end of each. Durations depend on the number of document types, integrations and review requirements, so we scope them with you rather than quoting a universal figure.</p>

<h3>Phases at a glance</h3>
<table>
  <thead><tr><th>Phase</th><th>What happens</th><th>You receive</th></tr></thead>
  <tbody>
    <tr><td>Discovery</td><td>Map the process, gather real examples, set a baseline</td><td>Scope, success measures, risks</td></tr>
    <tr><td>Feasibility</td><td>Test models on your data</td><td>Measured accuracy, go/no-go</td></tr>
    <tr><td>Build</td><td>Pipeline, integrations, review tools</td><td>Working system in staging</td></tr>
    <tr><td>Pilot</td><td>Run alongside the manual process</td><td>Comparison against baseline</td></tr>
    <tr><td>Rollout</td><td>Phased cutover, training, monitoring</td><td>Live system and runbook</td></tr>
  </tbody>
</table>

<h3>Engagement models</h3>
<ul>
  <li><strong>Fixed-scope pilot.</strong> A defined workflow, a feasibility result and a working pilot. Good for proving value before wider commitment.</li>
  <li><strong>Delivery team.</strong> A cross-functional team builds and extends several automations over time on a regular cadence.</li>
  <li><strong>Embedded with your team.</strong> We work beside your engineers and operations staff and transfer knowledge as we go.</li>
  <li><strong>Ongoing improvement and support.</strong> Monitoring, evaluation refreshes and model updates after launch, available through our <a href="/services/maintenance-and-support">maintenance and support</a> service.</li>
</ul>
`,
    },
    {
      heading: "Quality, security and compliance",
      bodyHtml: `
<p>Automation touches sensitive documents and drives real decisions, so the controls need to be built in from the first sprint.</p>

<h3>Measuring quality</h3>
<p>We agree success measures with you before building: field-level accuracy, share of items processed without review, reviewer time per item, error rate among auto-approved items and turnaround time. These are measured against the baseline captured during discovery, so improvement is demonstrated, not asserted.</p>

<h3>Security and privacy</h3>
<ul>
  <li>Encryption in transit and at rest, with secrets held in managed vaults</li>
  <li>Role-based access to documents, extracted data and review tools</li>
  <li>Minimisation: only the data needed for each step is sent to a model</li>
  <li>Redaction of sensitive fields before external model calls where appropriate</li>
  <li>Provider terms checked for data retention and training use, with options for private deployments</li>
  <li>Full audit logs of inputs, outputs, decisions and human overrides</li>
</ul>

<h3>Compliance</h3>
<p>Regulated sectors have specific expectations around explainability, retention and human oversight. We design to your requirements and document how the system meets them, but we do not substitute for your legal and compliance review. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> outlines the baseline we apply to every system.</p>

<h3>Model risk</h3>
<p>Models make mistakes, drift as inputs change and sometimes behave unexpectedly on unusual input. We address this with evaluation suites, monitoring on live traffic, safe fallbacks to manual handling and clear escalation paths.</p>
`,
    },
    {
      heading: "What drives cost, and how to avoid common failures",
      bodyHtml: `
<p>We do not publish fixed prices because the range is wide and depends on your situation. We can explain what moves the number so you can plan with confidence.</p>

<h3>Cost drivers</h3>
<ul>
  <li><strong>Variety of input.</strong> One document type with a consistent layout is far cheaper than twenty types from many senders.</li>
  <li><strong>Integration depth.</strong> Writing into a modern API is simple. Working around an old system with no interface adds effort.</li>
  <li><strong>Accuracy and risk requirements.</strong> Higher stakes mean more validation, more review tooling and more evaluation.</li>
  <li><strong>Volume and latency.</strong> Processing volume and speed targets shape model choice and run cost.</li>
  <li><strong>Hosting constraints.</strong> Private or on-premises model hosting changes the infrastructure scope.</li>
  <li><strong>Ongoing operation.</strong> Model usage, monitoring and periodic re-evaluation continue after launch.</li>
</ul>

<h3>Common failure modes</h3>
<ol>
  <li><strong>Automating a broken process.</strong> Automation makes a bad process faster. Simplify first.</li>
  <li><strong>No baseline.</strong> Without a measured starting point, nobody can say whether it worked.</li>
  <li><strong>Demo-driven confidence.</strong> A handful of clean examples says little about the long tail of real input.</li>
  <li><strong>Ignoring the reviewer.</strong> A clumsy review screen erases the savings.</li>
  <li><strong>No monitoring.</strong> Models drift quietly when suppliers change formats or new document types appear.</li>
  <li><strong>Over-scoping the first release.</strong> Trying to automate everything delays learning. One workflow, done well, earns the next.</li>
</ol>
`,
    },
    {
      heading: "How to start working with us",
      bodyHtml: `
<p>The easiest start is a short conversation about one process that costs your team the most time. Bring a few real examples, including the awkward ones, and tell us what a good outcome would look like.</p>

<h3>What we will do first</h3>
<ol>
  <li>Review the process and examples with you and identify the narrowest valuable scope.</li>
  <li>Run a quick feasibility test on your data to show what accuracy is realistic.</li>
  <li>Propose a phased plan with success measures, risks and the engagement model that fits.</li>
</ol>

<h3>What helps us most</h3>
<ul>
  <li>A set of real example inputs, with sensitive details handled under an appropriate agreement</li>
  <li>Someone who knows the process and can answer edge-case questions</li>
  <li>Access to the systems the automation must read from or write to</li>
  <li>A clear owner for the outcome on your side</li>
</ul>
<p>If your automation sits inside a larger product, such as a customer-facing portal or back-office tool, we can build the surrounding software too. See our work on <a href="/solutions/build-internal-tools">internal tools</a>, or explore how we handled a similar problem in the <a href="/case-studies/insurer-claims-intake-automation">claims intake automation case study</a>.</p>
`,
    },
  ],
  featuresHeading: "What our AI automation services cover",
  features: [
    {
      title: "Document intake and extraction",
      description:
        "Classify and extract fields from invoices, claims, forms, contracts and correspondence, validated against your records before anything is written.",
    },
    {
      title: "Triage and routing",
      description:
        "Read inbound emails, tickets and requests, identify intent and urgency, add context from your systems and send each item to the right place.",
    },
    {
      title: "Human review tooling",
      description:
        "Fast review queues with source and fields side by side, confidence highlighting and one-click correction, so people spend time only where it matters.",
    },
    {
      title: "Drafting and summarisation",
      description:
        "Grounded drafts, case summaries and handover notes with citations to your own data, ready for a person to approve and send.",
    },
    {
      title: "System integration",
      description:
        "Reliable connections to your ERP, CRM, ticketing and storage systems, with idempotent writes, retries and complete audit trails.",
    },
    {
      title: "Evaluation and monitoring",
      description:
        "Test sets built from your real data, live quality dashboards, drift alerts and safe fallbacks to manual handling.",
    },
  ],
  process: [
    {
      title: "Discover and baseline",
      description:
        "We map the process, collect real examples and measure how long it takes today, so improvement can be proven.",
    },
    {
      title: "Test feasibility",
      description:
        "We try candidate models on your data and report measured accuracy, cost and risks before committing to a full build.",
    },
    {
      title: "Build the pipeline",
      description:
        "We build ingestion, extraction, validation, review tools and integrations, with evaluation running from day one.",
    },
    {
      title: "Pilot alongside people",
      description:
        "The system runs next to the manual process. We compare results, tune thresholds and fix edge cases found in real traffic.",
    },
    {
      title: "Roll out and monitor",
      description:
        "We cut over in stages, train reviewers, hand over runbooks and keep watching quality as inputs change.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between RPA and AI automation?",
      answer:
        "RPA follows fixed rules on structured, predictable input, such as copying data between systems. AI automation handles unstructured input like emails, scans and free text by interpreting it. Most good solutions combine them: AI turns messy input into structured data, then deterministic code validates it and performs the consequential actions.",
    },
    {
      question: "Will AI automation replace my team?",
      answer:
        "In the systems we build, people shift from reading and re-keying to reviewing exceptions, handling complex cases and improving the process. Human review is part of the design, especially for high-consequence decisions. The goal is to remove repetitive work and free capacity, with clear control over what the system can do alone.",
    },
    {
      question: "How accurate will the automation be?",
      answer:
        "It depends on your documents and your tolerance for error, so we measure instead of promising. During feasibility we test models on your real examples and report field-level accuracy. In production, confidence thresholds route uncertain items to people, which keeps the error rate among automatically processed items low and observable.",
    },
    {
      question: "Is our data safe when AI models process it?",
      answer:
        "We design for privacy from the start. That means encryption, role-based access, sending only the data each step needs, redaction where appropriate, and provider terms that rule out retention or training on your data. For stricter requirements we can host models inside your own cloud environment. Every action is logged for audit.",
    },
    {
      question: "How long does an AI automation project take?",
      answer:
        "A focused pilot on one workflow is typically a matter of weeks, not years, while broader programmes run in phases. The timeline depends on how many document types you have, how many systems must be connected and how strict the review requirements are. We scope this in discovery and give you a phased plan.",
    },
    {
      question: "Can you integrate with our existing systems?",
      answer:
        "Yes. We connect to ERPs, CRMs, ticketing tools, storage and custom software through their APIs, and use queues and retries so failures never lose data. Where an older system has no API we discuss options, including a modest interface layer or a temporary workaround while a proper integration is planned.",
    },
  ],
  ctaHeading: "Tell us which process eats the most hours and we will show you what is realistic to automate",
} satisfies EntityPageEntry;
