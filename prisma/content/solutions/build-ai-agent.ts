import type { EntityPageEntry } from "../types";

export default {
  slug: "build-ai-agent",
  name: "Build AI Agent",
  title: "Build AI Agent",
  h1: `AI agent development that takes real work off your team's plate`,
  metaTitle: `AI Agent Development for Business | Torq Studio`,
  metaDescription: `AI agent development from Torq Studio: production agents that plan, use your tools and finish real tasks, with guardrails, evaluation and human oversight built in.`,
  focusKeyword: `ai agent development`,
  secondaryKeywords: [
    `build an ai agent`,
    `custom ai agent`,
    `autonomous ai agent for business`,
    `agentic workflow development`,
    `llm agent with tool use`,
  ],
  targetAudience: `Operations, product and engineering leaders at startups, growth-stage companies and enterprises who have multi-step knowledge work that rules-based automation cannot handle and a simple chatbot cannot finish.`,
  eyebrow: `SOLUTION · BUILD AI AGENT`,
  subheading: `We design and ship AI agents that reason over a goal, call your systems, and complete multi-step work with the controls a business needs. Built as production software, not a demo.`,
  takeaways: [
    `AI agent development is worth it when the work is multi-step, involves judgment over messy inputs, and touches several systems; if a fixed workflow or a chatbot solves it, build that instead.`,
    `A reliable agent is mostly engineering around the model: scoped tools, a clear state model, evaluation suites, permissions and human approval points.`,
    `Start with one narrow, high-volume task, measure it against how your team does it today, and widen autonomy only as the evidence supports it.`,
    `Cost is driven by the number of tools and integrations, the risk of each action, evaluation effort and the oversight you require, not by the model alone.`,
  ],
  sections: [
    {
      heading: `Who needs an AI agent, and when to build versus buy`,
      bodyHtml: `
<p>An AI agent is software that is given a goal, decides which steps to take, uses tools such as your APIs, databases and documents to take them, checks its own progress and either finishes or hands off to a person. It is different from a chatbot, which answers, and different from a classic automation, which follows a fixed path. The value appears where the path is not fixed.</p>

<h3>The signals that an agent is the right tool</h3>
<ul>
  <li>The task takes a person several steps across several systems, such as reading a request, checking an account, looking up a policy and drafting a response.</li>
  <li>Inputs arrive as free text, email, documents or images rather than clean form fields.</li>
  <li>The correct path depends on what the agent finds along the way, so a flowchart would need hundreds of branches.</li>
  <li>The volume is high enough that saving even a few minutes per case matters, or the delay between request and action is costing you.</li>
  <li>A wrong answer is recoverable, or can be caught by a review step, so autonomy can be introduced gradually.</li>
</ul>

<h3>The signals that you should not build an agent</h3>
<p>If the process is fully deterministic, a workflow engine is cheaper, faster and easier to audit. If people only need answers from your documents, a retrieval assistant such as the one described in <a href="/solutions/build-ai-chatbot">our AI chatbot solution</a> is the simpler choice. If the action is irreversible and high stakes with no review step, wait until you have evidence from a supervised version first.</p>

<h3>Buy or build</h3>
<p>Off-the-shelf agent products are a sound choice for generic tasks: meeting notes, basic support triage, code assistance. Build custom when the agent must use your proprietary data, act inside your own systems, follow your policies precisely, or when the workflow is itself a competitive advantage. Our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> applies directly, with one addition: ask who owns the evaluation data, because that is what makes an agent improve over time.</p>
`,
    },
    {
      heading: `Core capabilities of a production AI agent`,
      bodyHtml: `
<p>Demos show the model reasoning. Production agents are defined by everything around it. These are the modules we build or configure on almost every engagement.</p>

<h3>Planning and task execution</h3>
<p>The agent breaks a goal into steps, executes them, observes results and adjusts. We bound this loop with step limits, time limits and explicit stop conditions so a confused agent fails quickly and visibly instead of running indefinitely.</p>

<h3>Tool use</h3>
<p>Tools are the agent's hands: functions that search a database, create a ticket, issue a refund request, update a record or send a message. Each tool has a narrow purpose, typed inputs, validation and clear error messages the model can act on. Narrow tools are safer and easier to test than one powerful, open-ended tool.</p>

<h3>Memory and context</h3>
<p>Short-term memory holds the state of the current task. Long-term memory holds facts and preferences that should survive across tasks, stored in a database you control with retention rules. Retrieval over your documents grounds answers in your own content rather than the model's guesses.</p>

<h3>Human-in-the-loop controls</h3>
<p>Approval gates, confidence thresholds and escalation paths decide when the agent proceeds and when a person steps in. The review screen shows what the agent intends to do, why, and the evidence it used, so approval takes seconds rather than a fresh investigation.</p>

<h3>Observability and evaluation</h3>
<p>Every run is traced: inputs, model calls, tool calls, outputs, cost and latency. Alongside tracing sits an evaluation suite of real cases with expected outcomes, run before every change. Without it, you are guessing whether an update made the agent better or worse.</p>
`,
    },
    {
      heading: `Architecture and data model`,
      bodyHtml: `
<p>Good agent architecture treats the language model as one replaceable component inside a conventional, well-tested system. That separation is what lets you change models, add tools and satisfy auditors without rewriting everything.</p>

<h3>The layers</h3>
<table>
  <thead>
    <tr><th>Layer</th><th>Responsibility</th><th>Design principle</th></tr>
  </thead>
  <tbody>
    <tr><td>Interface</td><td>Where tasks start: email, chat, API, queue, schedule</td><td>Every entry point creates the same task record</td></tr>
    <tr><td>Orchestrator</td><td>Runs the plan, act, observe loop and enforces limits</td><td>Deterministic code decides what is allowed, the model decides what is useful</td></tr>
    <tr><td>Model gateway</td><td>Calls one or more language models</td><td>Provider-agnostic so models can be swapped or mixed</td></tr>
    <tr><td>Tool layer</td><td>Wraps your systems as validated functions</td><td>Least privilege per tool, per agent, per user</td></tr>
    <tr><td>Knowledge layer</td><td>Retrieval over documents and records</td><td>Respects the same access rules as the source system</td></tr>
    <tr><td>State and audit store</td><td>Tasks, steps, approvals, outcomes</td><td>Append-only history of every decision</td></tr>
    <tr><td>Evaluation harness</td><td>Replays test cases against changes</td><td>Gates every release</td></tr>
  </tbody>
</table>

<h3>The data model</h3>
<p>At minimum we model tasks, steps, tool calls, approvals, artifacts and outcomes. A task has an owner, a goal, a status and a trace of steps. Each step records what the model proposed, what the orchestrator permitted and what actually happened. Outcomes are labelled by a person or a downstream signal, and those labels feed the evaluation set. This record is what turns an agent from a black box into something you can audit, debug and improve.</p>

<h3>Single agent or several</h3>
<p>We default to one agent with well-designed tools. Splitting into multiple cooperating agents adds failure modes and cost, so we do it only when roles genuinely differ, for example a drafting agent and a separate reviewing agent with different instructions and permissions.</p>
`,
    },
    {
      heading: `Integrations: connecting the agent to your systems`,
      bodyHtml: `
<p>An agent is only as useful as the systems it can reach. Integration is usually the largest block of engineering effort, and the part that decides whether the agent finishes work or merely suggests it.</p>

<h3>Typical integration points</h3>
<ul>
  <li>Customer and sales systems, such as a CRM or help desk, to read context and log actions.</li>
  <li>Finance and operations systems, such as an ERP, billing platform or inventory database.</li>
  <li>Communication channels: email, chat, messaging platforms and voice transcripts.</li>
  <li>Document stores, wikis, knowledge bases and shared drives for retrieval.</li>
  <li>Identity providers, so the agent acts with the permissions of a specific user or role.</li>
</ul>

<h3>How we wrap them</h3>
<p>Each system is exposed through a thin, tested adapter with idempotent operations, retries, rate-limit handling and structured errors. Write actions go through an approval policy that depends on risk: reading a record is automatic, drafting a reply may be automatic, issuing a refund may need a human. For the engineering patterns behind this, see our guide to <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h3>When the system has no API</h3>
<p>Some legacy tools offer nothing to call. Options include building a small API layer over the database, using file or queue based exchange, or in the last resort using browser automation. We flag these early because they carry the highest maintenance cost and the most fragile behaviour.</p>
`,
    },
    {
      heading: `Security, privacy and compliance`,
      bodyHtml: `
<p>Agents introduce risks that ordinary software does not, mainly because they act on instructions found in text. Treat every input as potentially hostile and design accordingly.</p>

<h3>Controls we build in</h3>
<ol>
  <li><strong>Least privilege.</strong> Each agent and each tool gets only the access it needs, with credentials stored in a secrets manager and rotated.</li>
  <li><strong>Prompt injection defences.</strong> Content from emails, web pages or documents is treated as data, never as instructions. High-risk actions require confirmation regardless of what the text says.</li>
  <li><strong>Output validation.</strong> Tool arguments and generated content are checked against schemas and business rules before anything is executed.</li>
  <li><strong>Data minimisation.</strong> Only the fields needed for the task reach the model. Sensitive values can be masked or tokenised before leaving your boundary.</li>
  <li><strong>Audit trail.</strong> Every action is attributable, timestamped and reviewable, which supports internal controls and external audits.</li>
  <li><strong>Spending and rate limits.</strong> Hard ceilings on model usage and tool calls protect against loops and abuse.</li>
</ol>

<h3>Compliance considerations</h3>
<p>Which regulations apply depends on your data and sector: privacy law for personal data, sector rules for health or financial records, contractual obligations to your own customers. We help you decide where data may be processed, which model providers meet your requirements, what is retained and for how long, and whether a self-hosted model is warranted. Our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a> is a useful starting point for the wider system.</p>
`,
    },
    {
      heading: `Delivery approach: from one task to a working agent`,
      bodyHtml: `
<p>We deliver agents in phases that each produce something you can test against real work. The aim is to replace opinion with evidence as early as possible.</p>

<h3>Phase 1: Task discovery and baseline</h3>
<p>We shadow the work, collect real examples including the awkward ones, and define what a correct outcome looks like. We also record how the task is done today, because that baseline is what the agent will be measured against.</p>

<h3>Phase 2: Prototype against real cases</h3>
<p>A thin version runs on your actual examples, usually in read-only or suggestion mode. This phase answers the feasibility question quickly and shows which tools and data the agent really needs.</p>

<h3>Phase 3: Supervised production build</h3>
<p>We build the orchestrator, tools, approval screens, tracing and evaluation suite, and release to a small group of users where every action is reviewed. Mistakes at this stage are cheap and become test cases.</p>

<h3>Phase 4: Widen autonomy</h3>
<p>As evaluation results and reviewer approval rates support it, we let the agent act without review on the low-risk, high-confidence categories, and keep humans on the rest. Autonomy is granted per action type, not globally.</p>

<h3>Phase 5: Operate and improve</h3>
<p>Models change, data drifts and your business evolves. Ongoing work covers monitoring, evaluation refreshes, prompt and tool tuning, and cost optimisation.</p>
`,
    },
    {
      heading: `Team, engagement models and cost drivers`,
      bodyHtml: `
<p>An agent project needs a small, senior team. Typically that is a technical lead, one or two engineers comfortable with both backend systems and model behaviour, a product owner from your side who understands the task, and part-time design and QA support for the review interfaces and evaluation sets.</p>

<h3>Engagement models</h3>
<ul>
  <li><strong>Paid discovery and prototype.</strong> A short, fixed-scope engagement that proves feasibility and produces a build plan. Best when you are unsure the task is a good fit.</li>
  <li><strong>Phased delivery.</strong> Defined phases with outcomes and review points. Best when scope is reasonably clear and you want predictable governance.</li>
  <li><strong>Dedicated team.</strong> An embedded team that continues to extend and operate the agent as new tasks are added. Our <a href="/services/dedicated-development-team">dedicated development team</a> model fits this.</li>
</ul>

<h3>What drives cost</h3>
<ul>
  <li>The number of tools and systems the agent must integrate with, and the quality of their APIs.</li>
  <li>The risk level of actions, which determines how much approval and validation logic is needed.</li>
  <li>Evaluation effort: collecting, labelling and maintaining a representative set of cases.</li>
  <li>Volume and latency requirements, which affect model choice, caching and infrastructure.</li>
  <li>Compliance and hosting constraints, such as data residency or private model deployment.</li>
  <li>Ongoing model usage, which scales with task volume and the length of each run.</li>
</ul>
<p>We do not publish prices because they depend on this scope. The reasoning in our article on <a href="/blog/how-much-does-custom-software-cost">custom software development cost</a> applies here too: estimate in ranges, resolve unknowns early, and budget for operation, not just the first release.</p>
`,
    },
    {
      heading: `Common failure modes and how to avoid them`,
      bodyHtml: `
<p>Most failed agent projects fail in predictable ways. Knowing them in advance is the cheapest risk reduction available.</p>

<h3>A pre-launch checklist</h3>
<ol>
  <li>The task is narrow, named and measurable, with a written definition of a correct result.</li>
  <li>There is an evaluation set built from real cases, and the agent passes it at an agreed rate before each release.</li>
  <li>Every tool has typed inputs, validation and the minimum permissions needed.</li>
  <li>High-impact actions require approval, and reviewers can see the evidence behind each proposal.</li>
  <li>Runs have step, time and cost limits, and failures end in a clear handoff to a person.</li>
  <li>Traces are stored and searchable, so any outcome can be explained after the fact.</li>
  <li>Someone owns the agent after launch, with time allocated for monitoring and improvement.</li>
</ol>

<h3>The failure patterns</h3>
<ul>
  <li><strong>Starting too broad.</strong> An agent that is meant to do everything does nothing reliably. Start with one task.</li>
  <li><strong>No evaluation.</strong> Teams tune by feel, fix one case, break another and cannot tell.</li>
  <li><strong>Over-trusting the model.</strong> Treating generated output as correct without validation leads to quiet, costly errors.</li>
  <li><strong>Ignoring the workflow around it.</strong> If reviewers cannot approve quickly, the agent adds work instead of removing it.</li>
  <li><strong>Neglecting operations.</strong> Without monitoring, quality decays unnoticed as data and models change.</li>
</ul>
<p>For a wider view of where automation pays off and where it does not, read our piece on <a href="/blog/ai-workflow-automation-for-business">AI workflow automation for business</a>.</p>
`,
    },
    {
      heading: `How we work with you on AI agent development`,
      bodyHtml: `
<p>We are a software company first and an AI company second, and that ordering matters. Your agent will live inside your systems, handle your data and be maintained by people for years, so it has to be built like serious software: tested, observable, secure and documented.</p>

<h3>What you can expect</h3>
<ul>
  <li><strong>Candid feasibility.</strong> If an agent is the wrong tool, we say so and recommend a workflow or an assistant instead.</li>
  <li><strong>Evidence over claims.</strong> Evaluation results and baseline comparisons, shared with you throughout.</li>
  <li><strong>Visible progress.</strong> Working software in front of real users at the end of each phase.</li>
  <li><strong>Ownership.</strong> You own the code, the prompts, the evaluation sets and the data. We avoid designs that lock you into one model provider.</li>
  <li><strong>A path beyond launch.</strong> Handover documentation, training for your team and optional ongoing support.</li>
</ul>

<h3>Where to start</h3>
<p>Bring us the task you would most like to hand off. We will review how it is done today, judge whether an agent is the right fit, and outline a first phase. For the broader engineering context, see our <a href="/services/ai-agent-development">AI agent development service</a> and our <a href="/services/custom-software-development">custom software development</a> practice.</p>
`,
    },
  ],
  features: [
    {
      title: `Scoped tool use`,
      description: `Each action your agent can take is a narrow, validated function with least-privilege access, so it can do real work in your systems without open-ended risk.`,
    },
    {
      title: `Human approval gates`,
      description: `Risk-based review points let people approve, edit or reject proposed actions in seconds, with the evidence the agent relied on shown alongside.`,
    },
    {
      title: `Evaluation suites`,
      description: `A library of real cases with expected outcomes runs before every release, so you can see whether a change helped or hurt.`,
    },
    {
      title: `Full audit trail`,
      description: `Every input, model call, tool call and decision is traced and stored, which makes outcomes explainable and supports compliance reviews.`,
    },
    {
      title: `Model-agnostic design`,
      description: `A provider-neutral gateway lets us swap or mix models as quality, price and policy change, without rebuilding the agent.`,
    },
    {
      title: `Grounded in your data`,
      description: `Retrieval over your documents and records, honouring existing access rules, keeps answers tied to your content rather than model guesswork.`,
    },
  ],
  process: [
    {
      title: `Discover the task`,
      description: `We study how the work is done today, collect real examples and edge cases, and define what a correct result looks like and how it will be measured.`,
    },
    {
      title: `Prototype on real cases`,
      description: `A thin agent runs on your own examples in suggestion mode, proving feasibility and revealing which tools and data are essential.`,
    },
    {
      title: `Build and supervise`,
      description: `We build the orchestrator, tools, review screens, tracing and evaluation suite, then release to a small group with every action reviewed.`,
    },
    {
      title: `Widen autonomy`,
      description: `As results support it, the agent acts unaided on low-risk categories while people keep control of higher-impact decisions.`,
    },
    {
      title: `Operate and improve`,
      description: `We monitor quality and cost, refresh evaluation sets and tune prompts and tools as your data, models and business change.`,
    },
  ],
  faqs: [
    {
      question: `What is the difference between an AI agent and a chatbot?`,
      answer: `A chatbot answers questions in a conversation. An AI agent is given a goal and takes steps to achieve it, calling tools such as your APIs, reading and updating records, and deciding what to do next based on results. Agents usually include approval points, limits and audit logging because they take actions, not just give answers.`,
    },
    {
      question: `How long does AI agent development take?`,
      answer: `It depends on the number of tools, the risk of the actions and the evaluation effort. A focused prototype on real cases can come together relatively quickly, while a supervised production release takes longer because of integrations, review screens and testing. We scope this in a short discovery phase rather than guessing up front.`,
    },
    {
      question: `Can an agent act on its own without human review?`,
      answer: `Yes, but we grant autonomy gradually and per action type. Low-risk, well-tested actions can run unattended, while higher-impact ones keep an approval step. We use evaluation results and reviewer approval rates to decide when to widen autonomy, and you can always tighten it again.`,
    },
    {
      question: `How do you keep our data safe when using language models?`,
      answer: `We minimise what reaches the model, mask sensitive fields where possible, and choose providers and hosting that match your compliance needs, including private deployment when warranted. Credentials stay in a secrets manager, tools run with least privilege, and every action is logged so it can be audited.`,
    },
    {
      question: `How do you measure whether the agent is working?`,
      answer: `We agree success criteria before building, record how the task performs today, and build an evaluation set from real cases. We then track accuracy, approval rates, completion time, escalation rates and cost per task against that baseline, so improvement is shown with evidence rather than impressions.`,
    },
    {
      question: `Do we own the agent and its code?`,
      answer: `Yes. You own the code, prompts, tools, evaluation sets and data. We design to avoid dependence on a single model provider, document the system thoroughly and train your team, so you can run it yourselves, extend it, or keep working with us on an ongoing basis.`,
    },
  ],
  ctaHeading: `Tell us which task you want an AI agent to take over`,
} satisfies EntityPageEntry;
