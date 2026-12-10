import type { CaseStudyEntry } from "../types";

export default {
  slug: "multi-clinic-patient-scheduling-platform",
  title: "One Scheduling Platform for a Multi-Site Outpatient Clinic Group",
  seoTitle: "Multi-Clinic Patient Scheduling Platform Case Study",
  client: "Confidential · Healthcare",
  industry: "Healthcare · Multi-site clinics",
  industries: ["Healthcare"],
  challenge:
    "Each clinic ran its own scheduling tool, so patients, front desks and clinicians worked from different versions of the truth. Reminders, rescheduling and cross-site referrals depended on phone calls and spreadsheets.",
  outcome:
    "A single scheduling and communications platform now serves every site, with clinician tooling that shows the day's work in one place. Front desks spend less time reconciling calendars and more time with patients.",
  metric: "One source of truth",
  metricLabel: "for schedules across every site",
  icon: "/images/icons/web.svg",
  coverAlt:
    "Illustrative dashboard showing a unified appointment calendar spanning several outpatient clinic sites",
  description:
    "How we replaced per-site scheduling tools with one platform for a multi-site outpatient clinic group: unified calendars, patient messaging and clinician tooling.",
  date: "2026-07-14",
  services: ["Web & API development", "Integration", "UX design"],
  body: `
<p><em>This is a composite, anonymised and illustrative scenario based on the kind of work we do with multi-site care providers. It does not describe a single named client.</em></p>

<h2>The client and context</h2>
<p>The client was an outpatient clinic group operating four sites across a metropolitan area, covering primary care, physiotherapy and a small set of specialist services. The group had grown by acquisition, and each site had kept the scheduling tool it arrived with. One used a desktop appointment book, another a hosted calendar product, a third a vendor system tied to a single practitioner type, and the fourth a shared spreadsheet that front-desk staff trusted more than the software.</p>
<p>Leadership wanted patients to be able to book, move and cancel appointments without caring which site they were dealing with. Clinicians wanted to open one screen and see their day. Operations wanted to stop maintaining four sets of rules for who could book what. The clinical record system stayed where it was; this project concerned everything around the appointment.</p>

<h2>The challenge</h2>
<p>The problems were practical rather than exotic. A patient referred from one site to another could not be booked into the second site's calendar by the first site's staff, so a phone call and a hand-written note bridged the gap. Reminders were sent from two different tools with different wording, and one site sent none. Cancellations freed a slot that nobody else could see until the next morning. Clinicians kept personal paper lists because the software did not show room, equipment or interpreter requirements alongside the appointment.</p>
<ul>
  <li><strong>Fragmented availability:</strong> no shared view of rooms, practitioners or equipment across sites.</li>
  <li><strong>Inconsistent patient communication:</strong> different reminder rules, wording and channels per site.</li>
  <li><strong>Manual referral handoffs:</strong> cross-site bookings relied on phone calls and email.</li>
  <li><strong>Sensitive data everywhere:</strong> patient details copied into spreadsheets and inboxes with no audit trail.</li>
</ul>

<h2>Our approach</h2>
<p>We began with two weeks of observation at the front desks and in clinic corridors, not with architecture. We sat with receptionists during a Monday morning rush, followed a referral from request to booked slot, and listed every place a person re-typed something. That produced a short list of workflows to get right first, and a longer list we deliberately deferred.</p>

<h3>Decision one: a scheduling layer beside the clinical record, not inside it</h3>
<p>The group's clinical record system was widely used and not up for replacement. We chose to build a scheduling and communications platform that sat beside it and exchanged only what was needed: patient identity, appointment status and the minimum clinical context a clinician needed on the day. The trade-off was an integration to maintain. The benefit was that we could release scheduling improvements without touching clinical workflows or revalidating anything clinical. We wrote up the reasoning in the same spirit as our guide to <a href="/blog/legacy-system-modernization-strategy">legacy system modernization strategy</a>: replace the parts that hurt, wrap the parts that work.</p>

<h3>Decision two: model rules explicitly instead of copying each site's habits</h3>
<p>Each site had unwritten rules: this practitioner never double-books, that room is only for procedures, new patients need a longer slot. Copying these into code would have preserved the inconsistency. Instead we modelled appointment types, resources and constraints as configuration owned by the group, with per-site overrides that had to be justified and were visible. It made the first month of rollout slower because the rules had to be agreed by people, but it removed an entire category of "why did the system allow that" questions.</p>

<h3>Decision three: integrate through adapters, migrate site by site</h3>
<p>Running four legacy tools in parallel with a new one meant we needed a clean boundary. We put each legacy scheduler behind an adapter that normalised appointments into one internal shape, and used those adapters both for the initial data load and for a short period of two-way sync while a site was cut over. The practices we followed are the ones in our notes on <a href="/blog/api-integration-best-practices">API integration best practices</a>: idempotent writes, explicit conflict rules, and a reconciliation report a human could read.</p>

<h3>Decision four: patient messaging as a rules engine, not a mailing list</h3>
<p>Reminders, confirmations, waitlist offers and post-visit follow-ups were modelled as events with templates and channel preferences. Patients could reply to confirm or reschedule, and a reply that the system could not interpret went to a human queue rather than being dropped. We kept message content free of clinical detail by default.</p>

<h2>What we built</h2>
<p>The platform had four parts that shipped independently but shared one data model.</p>
<ul>
  <li><strong>Unified scheduling core:</strong> a calendar service covering practitioners, rooms and equipment across all sites, with appointment types, buffers, and constraint checks at booking time.</li>
  <li><strong>Patient booking and communications:</strong> a responsive web booking flow, reminders and confirmations by message and email, self-service rescheduling, and a waitlist that offered freed slots automatically.</li>
  <li><strong>Clinician workspace:</strong> a day view showing appointments with room, equipment, interpreter and access needs, plus arrival status updated from the front desk, so clinicians stopped keeping paper lists.</li>
  <li><strong>Front-desk and referral tooling:</strong> one search across sites, cross-site booking from a referral, and a clear ownership marker on every referral so nothing sat unassigned.</li>
</ul>
<p>Underneath, we built it as a conventional web application with a typed API, role-based access control, field-level audit logging and encryption in transit and at rest. Access followed the principle of least privilege: a receptionist at one site saw what they needed to book, not clinical notes. Our <a href="/services/web-application-development">web application development</a> team owned the platform, and the booking experience drew on the patterns we describe in our <a href="/solutions/build-booking-platform">booking platform</a> work.</p>

<h2>How we delivered</h2>
<p>We delivered in phases over several releases, each of which was live at at least one site before the next began.</p>
<ul>
  <li><strong>Phase one, foundations:</strong> data model, adapters for the four legacy tools, read-only unified calendar, and the rules configuration agreed with operations.</li>
  <li><strong>Phase two, pilot site:</strong> the smallest site moved first, with front-desk staff booking in the new system while the old one stayed available as a fallback.</li>
  <li><strong>Phase three, communications:</strong> unified reminders, confirmations and the waitlist, switched on per site once its calendar had moved.</li>
  <li><strong>Phase four, clinician workspace and remaining sites:</strong> day view, referral handling, and the cut-over of the three remaining sites, with the spreadsheet site last.</li>
</ul>
<p>Our working agreements were simple. A named front-desk lead at each site had authority to say a change was not ready. We released small and often, never on a Monday morning. We held a short weekly review of every booking error and every manual workaround, and each one either became a fix or an explicit decision not to fix it. Security and privacy review happened before each release rather than at the end, and the group's compliance lead signed off on the data flows early.</p>

<h2>The outcome</h2>
<p>By the end of the rollout, all four sites booked from one calendar. A referral from one site could be booked into another without a phone call. Patients received the same reminders in the same wording wherever they were treated, and freed slots were offered to people on the waitlist the same day rather than lost. Clinicians stopped keeping paper lists, and front-desk staff reported fewer moments of reconciling two sources of truth.</p>
<p>We are cautious about claiming more than that. The group's own reporting is the right place for measured results, and this write-up is an illustrative account of the approach rather than a results table. What the team could see for itself was fewer manual steps, faster handoffs between sites and clearer ownership of every referral and every appointment change.</p>

<h2>What we would tell a similar team</h2>
<ul>
  <li><strong>Watch the front desk before you design anything.</strong> The real workflow lives in sticky notes and habits, and the software should absorb those, not ignore them.</li>
  <li><strong>Do not replace the clinical record to fix scheduling.</strong> A well-bounded layer beside it is faster, safer and easier to validate.</li>
  <li><strong>Make rules a group decision.</strong> If every site keeps its own, you have rebuilt the fragmentation inside one product.</li>
  <li><strong>Cut over one site at a time, with a fallback.</strong> The slowest site often teaches you the most.</li>
  <li><strong>Treat privacy as a design constraint.</strong> Audit trails, least-privilege access and bland message content are far cheaper at the start than as retrofits.</li>
</ul>
<p>If you are weighing whether to extend what you have or start fresh, our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> is a useful starting point, and our <a href="/industries/healthcare">healthcare</a> page outlines the other work we do in the sector. If your clinics run on several disconnected systems and you would like to talk it through, <a href="/contact">get in touch</a>.</p>
`,
} satisfies CaseStudyEntry;
