import type { CaseStudyEntry } from "../types";

export default {
  slug: "training-provider-learning-portal",
  title: "One Learner Portal for a Professional Training Provider: Courses, Cohorts and Certificates",
  seoTitle: "Learner Portal for a Professional Training Provider",
  client: "Confidential · Education",
  industry: "Education · Professional training",
  industries: ["Education"],
  challenge:
    "A professional training provider ran course delivery across a booking tool, a shared drive, spreadsheets and a standalone certificate generator. Learners, instructors and the operations team each saw a different version of the truth.",
  outcome:
    "A single learner portal now handles enrolment, course delivery, cohort management and certificate issuing. Instructors work from one roster, and operations staff no longer reconcile records by hand.",
  metric: "One portal, one roster",
  metricLabel: "for learners, instructors and operations",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Illustration of a learner portal showing course modules, a cohort roster and a certificate preview",
  description:
    "How we replaced a patchwork of tools with one learner portal for a professional training provider: course delivery, cohorts, certificates and instructor tooling.",
  date: "2026-07-14",
  services: ["Web & API development", "Product engineering", "System integration"],
  body: `
<h2>The client and context</h2>
<p>The client is a professional training provider that runs short, accredited courses for working adults. Some courses are delivered in person, some online, and many are a blend of both. Learners arrive in cohorts, work through a fixed sequence of modules, sit an assessment, and leave with a certificate that employers and licensing bodies expect to be verifiable.</p>
<p>This is an anonymised, composite account that illustrates the kind of engagement we take on in education. Details are generalised, but the decisions and trade-offs reflect how we approach this class of problem.</p>
<p>The organisation was healthy and growing. That growth was the source of the strain: the tools that had worked for a handful of courses were being asked to carry a much larger catalogue, more instructors and a more demanding set of corporate customers.</p>

<h2>The challenge</h2>
<p>Over several years the provider had assembled a working but fragile stack. Bookings lived in one tool. Course materials sat in a shared drive organised by whoever created the folder. Cohort rosters were spreadsheets, copied and edited by instructors. Attendance was tracked on paper or in a separate file. Certificates were produced by a standalone generator that someone on the operations team ran by hand after each course.</p>
<p>The symptoms were familiar:</p>
<ul>
<li><strong>No single learner record.</strong> The same person could appear in three systems with slightly different details, and nobody was sure which was current.</li>
<li><strong>Instructor admin crowded out teaching.</strong> Instructors rebuilt rosters, chased late joiners and emailed materials individually.</li>
<li><strong>Certificates were a bottleneck.</strong> Issuing them depended on one person, and verifying an old certificate meant searching archived files.</li>
<li><strong>Corporate customers had no visibility.</strong> Training managers asked who had completed what, and the answer was assembled manually.</li>
</ul>
<p>The brief was not to build a generic learning platform. The provider wanted its own way of running cohorts, supported properly by software, and one place where everyone could see the same state.</p>

<h2>Our approach</h2>
<p>We began with a short discovery period, shadowing instructors and the operations team through a full course cycle, from enrolment to certificate. The aim was to map what actually happened, including the workarounds, before drawing any screens. That map became the backbone of the scope.</p>

<h3>Build the core, integrate the edges</h3>
<p>We considered adopting an off-the-shelf learning management system. We evaluated the option seriously, and it is often the right answer; our guide on <a href="/blog/build-vs-buy-software-decision-framework">build versus buy</a> sets out how we think about it. Here, the cohort model was the sticking point. The provider's rules for cohorts, make-up sessions, prerequisites and blended delivery did not fit the standard shapes, and bending a packaged product around them would have meant permanent customisation debt.</p>
<p>We chose to build the learner record, cohorts, scheduling and certificates as the custom core, and to integrate rather than rebuild commodity pieces. Payments, video hosting and email delivery stayed with established providers behind a thin integration layer, following the principles in our piece on <a href="/blog/api-integration-best-practices">API integration best practices</a>.</p>

<h3>Model the cohort, not just the course</h3>
<p>The key modelling decision was to treat the cohort as a first-class entity. A course defines content and assessment; a cohort is a specific group of learners taking that course with a specific instructor over a specific schedule. Attendance, progress and certification attach to the learner within the cohort. This sounds obvious, but the old tools had it the wrong way round, which is why rosters had to be rebuilt every time.</p>

<h3>Make certificates verifiable by design</h3>
<p>Certificates became records in the system rather than documents. Each carries a unique reference, and a public verification page lets an employer confirm validity without contacting the provider. The trade-off was that revoking or reissuing a certificate now needed an explicit, audited workflow, which we agreed was a feature rather than a cost.</p>

<h3>Role-specific surfaces over one crowded interface</h3>
<p>Learners, instructors and operations staff want different things. Rather than one interface with permissions toggled on and off, we designed three focused surfaces over the same data. This took more design effort up front and made each day-to-day experience much simpler.</p>

<h2>What we built</h2>
<p>The result was a web platform delivered through our <a href="/services/web-application-development">web application development</a> practice, with the data model and integration layer shaped by <a href="/services/custom-software-development">custom software development</a> principles. The main components were:</p>
<ul>
<li><strong>Learner portal.</strong> Enrolment, a personal timetable, course modules, assessments, progress tracking and a downloadable record of achievement.</li>
<li><strong>Course delivery.</strong> Structured modules combining reading, video, exercises and live-session details, with prerequisites enforced by the system.</li>
<li><strong>Cohort management.</strong> Creation of cohorts from course templates, waiting lists, transfers between cohorts and make-up session handling.</li>
<li><strong>Instructor tooling.</strong> A live roster, quick attendance capture on a phone or tablet, grading queues and the ability to message a cohort in one step.</li>
<li><strong>Certificate engine.</strong> Rules-based eligibility, automatic issuing once requirements are met, a branded template system and public verification.</li>
<li><strong>Operations console.</strong> A cross-cohort view of capacity, completions and exceptions, plus reporting for corporate customers.</li>
</ul>
<p>Behind this sat a relational data model with a full audit trail, role-based access control, and background jobs for reminders and certificate generation. The architecture was deliberately conventional: boring technology that the provider's future developers could maintain. Teams considering a similar build can see how we frame it on our <a href="/solutions/build-lms">learning management system</a> page.</p>

<h2>How we delivered</h2>
<p>We delivered in phases over several releases, each ending with something real people used in a real course, not a demo.</p>
<ul>
<li><strong>Phase one: the record and the roster.</strong> A unified learner record and cohort rosters, with data migrated from the spreadsheets. Instructors started using it first, because that is where the pain was sharpest.</li>
<li><strong>Phase two: delivery and assessment.</strong> Course modules, progress tracking and the learner-facing portal, launched with a small number of courses before the wider catalogue followed.</li>
<li><strong>Phase three: certificates and reporting.</strong> The certificate engine, public verification and the corporate reporting views, retiring the standalone generator.</li>
<li><strong>Phase four: refinement.</strong> Tuning based on live usage, edge cases in cohort transfers and a round of accessibility improvements.</li>
</ul>
<p>Our working agreements mattered as much as the phasing. We named one product owner on the client side with authority to make scope decisions. We held a short weekly demo for instructors and operations staff, and we kept a visible list of what was deliberately out of scope. Migration was rehearsed several times against copies of the real data before the first cutover, and the old tools stayed available in read-only mode until the team was confident.</p>

<h2>The outcome</h2>
<p>The provider now runs its courses from one platform. There is a single learner record, and cohorts are created from templates rather than rebuilt from scratch. Instructors open one roster and see the current state, so manual copying has largely disappeared. Certificates are issued as soon as eligibility is met, and employers can verify them directly.</p>
<p>For operations, the change was in visibility and ownership. Questions that once required a day of spreadsheet work, such as who is enrolled, who has completed and which cohorts are close to capacity, can be answered from a screen. Corporate customers get their own reporting rather than asking for it. Because this is an illustrative scenario, we describe results qualitatively: fewer manual steps, faster handoffs between teams and clear ownership of each part of the learner journey.</p>

<h2>What we would tell a similar team</h2>
<ul>
<li><strong>Shadow the work before you scope it.</strong> The real process lives in workarounds, and a few days of observation will save weeks of rework.</li>
<li><strong>Model the thing your business actually runs.</strong> For many training providers that is the cohort, not the course. Getting the core entity right simplifies everything above it.</li>
<li><strong>Buy the commodity, build the differentiator.</strong> Payments, video and email are solved problems. Your delivery model is not.</li>
<li><strong>Start with the people in the most pain.</strong> Instructors adopting the roster first created advocates for the rest of the rollout.</li>
<li><strong>Keep the old system readable during cutover.</strong> It lowers the stakes of migration and builds trust.</li>
</ul>
<p>If you run a training or education business and recognise this patchwork, our <a href="/industries/education">education industry</a> page explains where we have the most to offer, and our guide to <a href="/blog/legacy-system-modernization-strategy">legacy system modernisation</a> covers the migration side in more depth. When you are ready to talk through your own situation, <a href="/contact">get in touch</a>.</p>
`,
} satisfies CaseStudyEntry;
