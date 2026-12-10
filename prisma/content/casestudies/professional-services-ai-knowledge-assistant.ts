import type { CaseStudyEntry } from "../types";

export default {
  slug: "professional-services-ai-knowledge-assistant",
  title: "An internal AI knowledge assistant for a professional services firm, with permissions, citations and evaluation",
  seoTitle: "Internal AI Knowledge Assistant Case Study | Torq Studio",
  client: "Confidential · Professional services",
  industry: "Professional services · Knowledge management",
  industries: ["Education"],
  challenge:
    "A professional services firm held its policies, past proposals and delivery playbooks across many repositories, and staff spent real time hunting for them. A generic chatbot was not acceptable because answers had to respect confidentiality and be traceable to a source.",
  outcome:
    "The firm gained an internal assistant that answers from its own material, respects document permissions, cites every claim and is measured against a maintained evaluation set. Staff found answers faster and knowledge owners gained visibility into what was missing.",
  metric: "Answers with sources",
  metricLabel: "respecting who can see what",
  icon: "/images/icons/ai.svg",
  coverAlt: "Abstract illustration of an internal assistant retrieving cited answers from policies, proposals and playbooks",
  description:
    "How a professional services firm built an internal AI assistant over policies, proposals and playbooks, with permissions, citations and ongoing evaluation.",
  date: "2026-08-12",
  services: ["AI Development", "AI Consulting", "Custom Software Development"],
  body: `
<h2>The client and context</h2>
<p>This is an illustrative, anonymised composite drawn from the kind of work we do with knowledge-heavy organisations. The client was a professional services firm whose value lay in accumulated experience: policies for how work is done, years of proposals and statements of work, and delivery playbooks that captured what had worked on previous engagements. That knowledge lived in shared drives, a wiki, a document management system and, inevitably, in people's heads and email archives.</p>
<p>The firm was growing, and new colleagues needed to become productive quickly. Experienced staff were interrupted constantly with questions that had been answered before. Leadership wanted to know whether an AI assistant could help, but they were wary. The material included client-sensitive proposals, commercial terms and internal policies, and a confident but wrong answer in a client setting would be worse than no answer at all.</p>

<h2>The challenge</h2>
<p>The brief sounded simple: let people ask questions in plain language and get useful answers from the firm's own material. In practice, four problems made it hard.</p>
<ul>
<li><strong>Scattered and uneven content.</strong> Documents lived in several systems, in different formats, with duplicates, drafts and outdated versions mixed in with current guidance.</li>
<li><strong>Confidentiality.</strong> Not everyone could see every document. A proposal for one client should not surface in an answer for a colleague who was not on that account.</li>
<li><strong>Trust.</strong> Staff would only rely on the assistant if they could check where an answer came from, and leadership needed evidence that it was accurate before widening access.</li>
<li><strong>Ownership.</strong> Nobody was responsible for the quality of the knowledge itself, so any assistant would inherit its gaps and contradictions.</li>
</ul>

<h2>Our approach</h2>
<p>We began by interviewing a cross-section of staff, from newly joined consultants to senior delivery leads, and collecting the real questions they asked in a typical week. That list became the backbone of the project. It told us which sources mattered, what a good answer looked like and where the risks were. We also agreed early that the assistant would answer only from approved material and would say so plainly when it could not find a supported answer.</p>

<h3>Decision 1: retrieval over firm content, not a fine-tuned model</h3>
<p>We chose retrieval-augmented generation rather than training a model on the firm's documents. Retrieval keeps knowledge in the source systems where it can be updated, deleted and permissioned, and it makes it possible to show exactly which passages informed an answer. The trade-off is that answer quality depends heavily on how documents are split, indexed and ranked, so a large part of our effort went into the retrieval pipeline instead of the language model. Our guide on <a href="/blog/how-to-build-an-ai-chatbot-for-your-business">how to build an AI chatbot for your business</a> explains why this is usually the right starting point.</p>

<h3>Decision 2: enforce permissions at retrieval time</h3>
<p>The most important security decision was where to apply access control. Filtering an answer after it has been generated is too late, because restricted content has already influenced it. We carried each document's access rules into the index as metadata, synchronised them from the source systems, and filtered at query time using the identity of the person asking. A user's request only ever saw passages they were already entitled to read. The trade-off was added complexity in keeping permissions in sync, which we handled with scheduled reconciliation and conservative defaults: if a document's permissions could not be determined, it was excluded.</p>

<h3>Decision 3: citations as a requirement, not a feature</h3>
<p>Every answer had to link back to the passages that supported it. We designed the response format so that claims were tied to specific sources, shown beside the answer, with the document title, owner and last-updated date visible. When the retrieved material did not support an answer, the assistant said that it could not find one and suggested who might know. This made answers slightly less fluent than an unconstrained model would give, which we considered the right trade.</p>

<h3>Decision 4: build the evaluation set before the interface</h3>
<p>Before tuning anything, we turned the collected questions into an evaluation set with reference answers and expected sources, reviewed by subject experts at the firm. Every change to chunking, ranking or prompting was run against it. That gave us a way to tell whether a change helped or hurt, and it gave leadership something concrete to review. The set also included deliberate edge cases: questions with no answer in the material, questions about restricted documents, and questions where two sources disagreed.</p>

<h2>What we built</h2>
<ul>
<li><strong>Ingestion pipeline.</strong> Connectors for the firm's document systems that extracted text, preserved structure such as headings and tables, recorded metadata including owner, date, status and access rules, and flagged superseded or draft material so it could be excluded or down-ranked.</li>
<li><strong>Hybrid retrieval.</strong> A combination of keyword and semantic search with a re-ranking step, tuned against the evaluation set. Keyword search mattered more than expected for exact policy names and clause references.</li>
<li><strong>Permission-aware answering.</strong> Single sign-on, identity-based filtering at query time and audit logging of who asked what and which sources were used.</li>
<li><strong>A cited answer interface.</strong> A simple web interface and a chat integration for the tools staff already used, with source panels, a way to mark an answer as helpful or wrong, and a route to report an outdated document.</li>
<li><strong>A knowledge owner dashboard.</strong> Unanswered questions, frequently cited documents and flagged content, so owners could see where the material was weak and fix it at the source.</li>
<li><strong>Evaluation tooling.</strong> A repeatable run of the evaluation set on every change, with results compared against the previous version and reviewed before release.</li>
</ul>
<p>The work drew on our <a href="/solutions/build-ai-chatbot">AI chatbot solution</a> patterns and on our <a href="/services/ai-development">AI development service</a>, and for teams still deciding where to start, our <a href="/services/ai-consulting">AI consulting</a> work covers the use-case and risk assessment that came before this build.</p>

<h2>How we delivered</h2>
<ul>
<li><strong>Discovery.</strong> Staff interviews, source inventory, a review of access models and an agreed definition of acceptable answers.</li>
<li><strong>Thin slice.</strong> One content area, such as delivery playbooks, end to end with permissions, citations and an initial evaluation set, so the full path could be tested early.</li>
<li><strong>Expansion.</strong> Policies and past proposals added in stages, each with its own review of permissions and its own additions to the evaluation set.</li>
<li><strong>Pilot.</strong> A limited group of staff used the assistant in their normal work, with feedback captured in the product and reviewed weekly.</li>
<li><strong>Wider rollout.</strong> Access widened across teams in stages, with the evaluation results and known gaps shared openly with leadership at each stage.</li>
</ul>
<p>Our working agreements were deliberate. The firm named a knowledge owner for each content area, with authority to retire or correct documents. A small review group of subject experts judged answers during the pilot. We agreed in advance what would stop a rollout stage, such as an answer that exposed restricted content or a drop in evaluation results, so the decision to pause would never be a matter of opinion in the moment.</p>

<h2>The outcome</h2>
<p>Staff could ask a question in plain language and receive an answer drawn from the firm's own material, with sources they could open and check. New colleagues found the right guidance faster, and experienced colleagues fielded fewer repeated questions. Because permissions were enforced at retrieval, the firm could extend access to sensitive collections with confidence that people would only see what they were already allowed to see.</p>
<p>An effect we had not fully anticipated was the visibility it gave knowledge owners. Questions that went unanswered, documents that contradicted each other and policies that were cited often but out of date all became visible. Improving the assistant increasingly meant improving the underlying content, which was a better outcome for the firm than a clever interface alone. The evaluation set also gave leadership a standing way to review quality, so changes to the model, the index or the prompts could be released with evidence rather than hope.</p>

<h2>What we would tell a similar team</h2>
<ul>
<li><strong>Start with the questions people actually ask.</strong> They define the sources, the evaluation set and the risks.</li>
<li><strong>Apply permissions before generation.</strong> Filtering after the fact is not a security control.</li>
<li><strong>Make "I could not find an answer" an acceptable output.</strong> It is what makes the other answers trustworthy.</li>
<li><strong>Invest in evaluation early.</strong> Without it you cannot tell improvement from drift.</li>
<li><strong>Assign owners to the content.</strong> An assistant exposes the state of your knowledge, and someone has to be accountable for fixing it.</li>
<li><strong>Roll out in stages.</strong> Each new collection brings new permission and quality questions worth answering separately.</li>
</ul>
<p>The firm's sector context is covered in our work for <a href="/industries/education">education</a> organisations, and if you are weighing a similar assistant for your own knowledge base, <a href="/contact">get in touch</a> and we can help you scope it.</p>
`,
} satisfies CaseStudyEntry;
