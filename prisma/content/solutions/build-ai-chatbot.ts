import type { EntityPageEntry } from "../types";

export default {
  slug: "build-ai-chatbot",
  name: "Build AI Chatbot",
  title: "Build AI Chatbot: Custom AI Chatbot Development for Business",
  h1: "Custom AI chatbot development that answers customers accurately and takes real action",
  metaTitle: "Custom AI Chatbot Development | Build AI Chatbot",
  metaDescription:
    "Custom AI chatbot development grounded in your data, connected to your systems and built with guardrails. See how Torq Studio delivers chatbots that work.",
  focusKeyword: "custom ai chatbot development",
  secondaryKeywords: [
    "ai chatbot development company",
    "build an ai chatbot",
    "enterprise chatbot development",
    "rag chatbot",
    "customer support chatbot",
  ],
  targetAudience:
    "Support, operations, product and technology leaders at startups, enterprises and growing businesses who want an AI chatbot that is grounded in their own knowledge and connected to their systems.",
  eyebrow: "SOLUTION · BUILD AI CHATBOT",
  subheading:
    "We build AI chatbots that answer from your own knowledge, work inside your existing tools and know when to hand over to a person. The result is a measurable reduction in repetitive work, not a demo that impresses once.",
  takeaways: [
    "Custom AI chatbot development pays off when you have repetitive questions or tasks, reliable source knowledge and a clear definition of a good answer; a generic widget will not meet that bar.",
    "Accuracy comes from grounding the model in your approved content, controlling what it may say and do, and measuring answers against real conversations, not from picking the biggest model.",
    "The chatbot is a product, not a plugin: integrations, handover to humans, security and ongoing evaluation take more effort than the model call itself.",
    "Start with one well-bounded use case, prove it with real users, then widen its scope and permissions step by step.",
  ],
  sections: [
    {
      heading: "Who needs a custom AI chatbot, and when off-the-shelf is enough",
      bodyHtml: `
<p>A custom AI chatbot is a conversational system built around your content, your processes and your systems, using a large language model for understanding and response. It differs from a basic widget in three ways. It answers from information you have approved rather than from whatever the model happens to know. It can take actions in other systems, such as checking an order or booking a slot. And it is governed: you decide what it may say, to whom, and what happens when it is unsure.</p>
<p>This page covers the commercial side: when to build, what you get and how we work. If you want the technical walkthrough of how these systems are put together, our guide on <a href="/blog/how-to-build-an-ai-chatbot-for-your-business">how to build an AI chatbot for your business</a> goes into the mechanics step by step.</p>

<h3>Who this is for</h3>
<ul>
  <li><strong>Support teams</strong> handling a high volume of repeated questions across email, chat and messaging channels.</li>
  <li><strong>Sales and operations teams</strong> who want qualification, scheduling, status lookups or internal answers without manual effort.</li>
  <li><strong>Product companies</strong> adding an in-product assistant that helps users learn and use the software.</li>
  <li><strong>Internal teams</strong> such as HR, IT and finance who field the same questions from colleagues every week.</li>
</ul>

<h3>The buy-versus-build signal</h3>
<p>A packaged chatbot product is often the right first step when your needs are standard: a help-centre search, a lead capture widget or simple FAQ handling over public content. Build custom when one or more of these apply.</p>
<ul>
  <li>Answers depend on private, structured or frequently changing data, such as accounts, orders or policies.</li>
  <li>The bot must perform actions in your systems, not just reply with text.</li>
  <li>You operate under privacy, residency or regulatory constraints that a shared hosted tool cannot meet.</li>
  <li>You need control over tone, escalation rules, languages and the user experience across several channels.</li>
  <li>Conversation volume makes per-seat or per-resolution vendor pricing a poor fit for your economics.</li>
</ul>
<p>Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> applies to chatbots as much as to any other software.</p>
`,
    },
    {
      heading: "Core capabilities of a production AI chatbot",
      bodyHtml: `
<p>The visible part of a chatbot is a chat window. The part that decides whether it works is everything behind it. These are the capabilities we design for.</p>

<h3>Understanding and answering</h3>
<ul>
  <li><strong>Grounded answers.</strong> Responses are drawn from your documents, help content, product data and policies through retrieval, with sources available to the user and to your reviewers.</li>
  <li><strong>Conversation memory.</strong> The bot keeps the context of the current conversation and, where appropriate and permitted, relevant customer history.</li>
  <li><strong>Clarifying questions.</strong> When a request is ambiguous, the bot asks instead of guessing.</li>
  <li><strong>Multilingual support.</strong> Language handling designed for your markets and tested on real phrasing.</li>
</ul>

<h3>Taking action</h3>
<ul>
  <li><strong>Tool use.</strong> The bot can look up records, create tickets, update details, schedule appointments or trigger workflows through controlled connections to your systems.</li>
  <li><strong>Confirmation steps.</strong> Actions with consequences require explicit user confirmation, and some require a human approval.</li>
</ul>

<h3>Handover and control</h3>
<ul>
  <li><strong>Human handover.</strong> A clean transfer to an agent with the full conversation and context attached, so the customer never repeats themselves.</li>
  <li><strong>Guardrails.</strong> Topic limits, refusal behaviour, tone rules and protection against attempts to push the bot off script.</li>
  <li><strong>Admin console.</strong> Tools for your team to update knowledge, review conversations, correct answers and adjust behaviour without engineering involvement.</li>
</ul>

<h3>Channels</h3>
<p>The same core can serve your website, mobile app, messaging platforms, email and internal tools such as Slack or Teams. We build the logic once and adapt the interface per channel.</p>
`,
    },
    {
      heading: "Architecture: how a trustworthy chatbot is put together",
      bodyHtml: `
<p>A reliable chatbot is a system of several parts, with the language model as one component among them. Separating the parts makes the system easier to test, cheaper to run and safer to change.</p>

<h3>The main building blocks</h3>
<table>
  <thead>
    <tr><th>Component</th><th>Role</th><th>Design consideration</th></tr>
  </thead>
  <tbody>
    <tr><td>Knowledge ingestion</td><td>Collects, cleans and indexes your content</td><td>Content quality and freshness drive answer quality more than model choice</td></tr>
    <tr><td>Retrieval layer</td><td>Finds the most relevant passages or records for each question</td><td>Respects user permissions so people only see what they are entitled to see</td></tr>
    <tr><td>Orchestration</td><td>Decides whether to answer, ask, call a tool or hand over</td><td>Explicit rules and fallbacks for uncertain cases</td></tr>
    <tr><td>Language model</td><td>Understands the request and writes the response</td><td>Chosen for quality, latency, cost and data handling terms; kept swappable</td></tr>
    <tr><td>Tool and integration layer</td><td>Connects to order, CRM, ticketing and scheduling systems</td><td>Scoped credentials, validation and audit of every action</td></tr>
    <tr><td>Conversation store</td><td>Keeps transcripts and context</td><td>Retention, redaction and access controls aligned with privacy rules</td></tr>
    <tr><td>Evaluation and monitoring</td><td>Measures answer quality, failures and drift</td><td>Run continuously, not once at launch</td></tr>
  </tbody>
</table>

<h3>Data model considerations</h3>
<p>We model conversations, messages, sources cited, actions taken and outcomes as first-class records. That structure lets you answer practical questions later: which topics the bot resolves, where it hands over, which documents it relies on and which answers users rated poorly. Without it, improvement becomes guesswork.</p>

<h3>Keeping the model replaceable</h3>
<p>Language models change quickly. We isolate the model behind a thin interface so you can move to a different provider, or a self-hosted option, as quality, price or data requirements change, without rebuilding the product around one vendor.</p>
`,
    },
    {
      heading: "Integrations that turn answers into outcomes",
      bodyHtml: `
<p>A chatbot that only talks is a better FAQ. A chatbot connected to your systems resolves requests. Integration is where most of the business value, and most of the effort, sits.</p>

<h3>Common integration points</h3>
<ul>
  <li><strong>Help desk and ticketing</strong> to create, update and route tickets and to hand over with context.</li>
  <li><strong>CRM</strong> to identify customers, log conversations and qualify leads. Teams that want this alongside a custom CRM can look at our <a href="/solutions/build-crm">CRM build</a>.</li>
  <li><strong>Order, billing and account systems</strong> for status checks, invoices and changes within permitted limits.</li>
  <li><strong>Calendars and booking tools</strong> for scheduling and rescheduling.</li>
  <li><strong>Knowledge sources</strong> such as help centres, wikis, document stores and product databases.</li>
  <li><strong>Identity and authentication</strong> so the bot knows who it is talking to before sharing personal information.</li>
</ul>

<h3>Designing safe actions</h3>
<p>Every action the bot can take is a potential risk, so we treat tools like a public API. Each has a narrow purpose, validated inputs, least-privilege credentials and a log entry. High-impact actions need confirmation or approval. Read-only access comes first; write access is added deliberately once the read behaviour is trusted.</p>

<h3>When a chatbot should become an agent</h3>
<p>Some use cases outgrow a question-and-answer pattern and need multi-step reasoning across several systems. In that case an agent-style design may be a better fit, and we cover it under <a href="/services/ai-agent-development">AI agent development</a>. For automating the work behind the conversation, see our <a href="/services/ai-automation">AI automation</a> service.</p>
`,
    },
    {
      heading: "Security, privacy and responsible AI",
      bodyHtml: `
<p>A chatbot sits at the boundary between your customers, your data and a third-party model. That makes it a security surface that must be designed, not assumed. We treat this as core scope.</p>

<h3>Protecting data</h3>
<ul>
  <li>Permission-aware retrieval so a user can never be shown content they are not authorised to access.</li>
  <li>Redaction of sensitive fields before data leaves your environment where policy requires it.</li>
  <li>Provider terms reviewed for data retention and training use, with options for private or regional deployment when needed.</li>
  <li>Encryption, access controls and retention limits on stored conversations.</li>
</ul>

<h3>Protecting the system</h3>
<p>Chatbots face threats that ordinary applications do not, such as prompt injection, where a user or a document tries to override the bot's instructions. We design layered defences: strict separation of instructions from untrusted content, limited tool permissions, output checks and monitoring for abnormal behaviour. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> covers the wider baseline that applies to the surrounding application.</p>

<h3>Responsible behaviour</h3>
<ul>
  <li>Clear disclosure that users are talking to an AI, and an easy route to a person.</li>
  <li>Defined boundaries for advice in areas such as legal, medical or financial matters.</li>
  <li>Honest handling of uncertainty: the bot says when it does not know rather than inventing an answer.</li>
  <li>Records of what the bot said and why, for review and for any regulatory enquiry.</li>
</ul>
<p>Specific regulatory requirements vary by industry and country. We identify the ones relevant to your use case during discovery and build the controls accordingly, working alongside your legal and compliance advisers.</p>
`,
    },
    {
      heading: "Delivery approach and phases",
      bodyHtml: `
<p>Chatbot projects go wrong when teams build for the demo. We build for real conversations from the first week, with measurement at every stage.</p>

<h3>The phases</h3>
<ol>
  <li><strong>Discovery and use-case selection.</strong> We review your conversation history, volume, knowledge sources and systems, and choose one bounded use case with a clear definition of success.</li>
  <li><strong>Knowledge and data preparation.</strong> Content is audited, cleaned and structured. Gaps, contradictions and out-of-date material are surfaced, because the bot will expose all of them.</li>
  <li><strong>Prototype with evaluation set.</strong> We build a working version and a test set of real questions with agreed good answers, so quality is measured rather than judged by impression.</li>
  <li><strong>Integration and guardrails.</strong> Tools, handover, permissions and safety behaviours are built and tested together.</li>
  <li><strong>Pilot with real users.</strong> A limited release with human review of conversations, rapid fixes and tuning.</li>
  <li><strong>Rollout and continuous improvement.</strong> Wider release, new channels and new capabilities added in step with measured performance.</li>
</ol>

<h3>Timelines</h3>
<p>A narrowly scoped chatbot grounded in existing content moves faster than one that must act in several back-end systems with strict compliance needs. We do not quote a standard duration, since the state of your content and the number of integrations determine most of it. Discovery produces a realistic plan, and the pilot gives you evidence before you commit to a wide launch.</p>
`,
    },
    {
      heading: "Team, engagement models and cost drivers",
      bodyHtml: `
<p>Building a chatbot well draws on several disciplines at once. A typical team includes an AI engineer, a backend engineer for integrations, a conversation or UX designer, a QA lead who owns the evaluation set, and a delivery lead. On your side we ask for a subject-matter owner who can judge answer quality and approve content.</p>

<h3>Engagement models</h3>
<ul>
  <li><strong>Paid discovery and pilot.</strong> A short, defined engagement that proves a single use case with real data before wider investment.</li>
  <li><strong>Phased delivery.</strong> Scoped releases, each with agreed outcomes, approved one at a time.</li>
  <li><strong>Dedicated team.</strong> For organisations extending the assistant across many teams and channels. See <a href="/services/dedicated-development-team">dedicated development team</a>.</li>
  <li><strong>Advisory.</strong> Where you want guidance on strategy, vendor choice or governance before building, our <a href="/services/ai-consulting">AI consulting</a> team can help.</li>
</ul>

<h3>What drives cost</h3>
<p>We avoid quoting figures without your scope, but these are the factors that move an estimate:</p>
<ul>
  <li>The condition and volume of the knowledge you want the bot to use.</li>
  <li>The number and difficulty of system integrations, and whether the bot reads or writes.</li>
  <li>Channels and languages supported.</li>
  <li>Security, privacy and compliance requirements, including private deployment.</li>
  <li>The depth of the admin console and reporting.</li>
  <li>Expected conversation volume, which affects running costs for the model and infrastructure.</li>
</ul>
<p>Running costs are a real part of the picture: model usage, hosting, monitoring and content maintenance continue after launch. Our article on <a href="/blog/how-much-does-custom-software-cost">custom software cost</a> explains how to plan for the full lifecycle rather than the first release.</p>
`,
    },
    {
      heading: "Why chatbot projects fail, and how we work with you",
      bodyHtml: `
<p>Most chatbot disappointments trace back to a small number of avoidable causes.</p>

<h3>Common failure modes</h3>
<ul>
  <li><strong>Poor source content.</strong> Outdated, duplicated or contradictory documents produce confident but wrong answers.</li>
  <li><strong>No definition of success.</strong> Without target resolution behaviour and a test set, nobody can tell whether the bot is improving.</li>
  <li><strong>Launching too wide.</strong> Trying to cover every topic at once means every topic is mediocre.</li>
  <li><strong>No route to a human.</strong> Customers trapped in a loop lose trust in the brand, not only in the bot.</li>
  <li><strong>Ignoring maintenance.</strong> Products, policies and prices change; a bot with frozen knowledge drifts into error.</li>
  <li><strong>Unscoped actions.</strong> Broad permissions on back-end systems create risk that no one has agreed to carry.</li>
</ul>

<h3>A readiness checklist</h3>
<ol>
  <li>Have you identified the five to ten question types that make up most of your volume?</li>
  <li>Is there an accurate, owned source of truth for each answer?</li>
  <li>Do you know what the bot may do, and what always needs a human?</li>
  <li>Have you chosen the measures of success, such as resolution without handover or customer satisfaction?</li>
  <li>Is someone responsible for reviewing conversations after launch?</li>
</ol>

<h3>How we work with you</h3>
<p>We work in short cycles with regular reviews of real conversations, written decisions and a shared backlog. You own the code, the prompts, the evaluation sets and the infrastructure accounts, so you are never dependent on us to keep the chatbot running. If your plans extend beyond a single assistant, our wider <a href="/services/custom-software-development">custom software development</a> practice can build the surrounding applications and systems.</p>
`,
    },
  ],
  features: [
    {
      title: "Answers grounded in your content",
      description:
        "Retrieval over your approved documents and data, with sources shown, so responses reflect your policies rather than the model's guesswork.",
    },
    {
      title: "Actions in your systems",
      description:
        "Controlled connections to ticketing, CRM, orders and scheduling so the chatbot resolves requests instead of only describing how to.",
    },
    {
      title: "Human handover with context",
      description:
        "Seamless transfer to an agent with the full conversation attached, so customers never have to repeat themselves.",
    },
    {
      title: "Guardrails and safe behaviour",
      description:
        "Topic limits, refusal rules, injection defences and permission-aware retrieval that keep the bot on script and your data protected.",
    },
    {
      title: "Admin console and analytics",
      description:
        "Tools to update knowledge, review conversations, track resolution and tune behaviour without waiting for a developer.",
    },
    {
      title: "Omnichannel and model-flexible",
      description:
        "One core serving web, mobile, messaging and internal tools, with the language model kept swappable as quality and pricing evolve.",
    },
  ],
  process: [
    {
      title: "Discovery and use-case selection",
      description:
        "We study your conversations, content and systems, then choose one bounded use case with a clear definition of success.",
    },
    {
      title: "Knowledge preparation",
      description:
        "We audit and structure your content, surfacing gaps and contradictions before the chatbot exposes them to customers.",
    },
    {
      title: "Prototype and evaluation",
      description:
        "We build a working version alongside a test set of real questions, so quality is measured against agreed good answers.",
    },
    {
      title: "Integration and guardrails",
      description:
        "We connect your systems, build the handover path and test permissions, safety behaviour and failure handling together.",
    },
    {
      title: "Pilot, rollout and improvement",
      description:
        "A limited pilot with human review leads to a staged rollout, then continuous tuning based on real conversation data.",
    },
  ],
  faqs: [
    {
      question: "How do you stop the chatbot from giving wrong answers?",
      answer:
        "We ground responses in your approved content through retrieval, restrict what the bot may discuss and require it to say when it is unsure. We also build a test set of real questions and measure answers against it before launch and continuously afterwards. No system is perfectly accurate, so we pair this with easy human handover.",
    },
    {
      question: "Can the chatbot take actions, or only answer questions?",
      answer:
        "It can do both. Through controlled integrations it can check orders, create tickets, book appointments or update records. We start with read-only access, add write actions deliberately, require confirmation for consequential steps and log every action so your team can audit what the bot has done.",
    },
    {
      question: "Will our data be used to train the AI provider's models?",
      answer:
        "That depends on the provider and the agreement, so we review terms before choosing one. We can select providers that exclude your data from training, redact sensitive fields, or deploy in a private or regional environment when your policies require it. We document the data flow so your security team can review it.",
    },
    {
      question: "How is this different from the chatbot built into our help desk?",
      answer:
        "Built-in tools work well for standard help-centre questions. A custom chatbot is worth it when answers depend on private or changing data, when the bot must act in several systems, or when you need control over security, tone, channels and running costs that a packaged product does not offer.",
    },
    {
      question: "Do we need to prepare our content first?",
      answer:
        "Content quality largely determines answer quality, so some preparation is almost always needed. During discovery we audit your documents, flag outdated or conflicting material and agree who owns each source. We help you structure content, but your team remains the authority on what is correct.",
    },
    {
      question: "Who maintains the chatbot after launch?",
      answer:
        "Your team can manage everyday content updates and conversation reviews through the admin console. For monitoring, evaluation, new capabilities and model changes, we offer ongoing support or a dedicated team. You own the code and accounts, so you can bring maintenance in-house whenever you choose.",
    },
  ],
  ctaHeading: "Ready to build an AI chatbot your customers and your team can trust?",
} satisfies EntityPageEntry;
