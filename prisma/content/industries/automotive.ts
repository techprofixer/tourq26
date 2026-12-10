import type { EntityPageEntry } from "../types";

export default {
  slug: "automotive",
  name: "Automotive",
  title: "Automotive Software Development for Dealers, Fleets and Suppliers",
  h1: "Automotive software that connects dealers, workshops, fleets and customers",
  metaTitle: "Automotive Software Development | Torq Studio",
  metaDescription:
    "Automotive software development for dealerships, service networks, fleets and parts suppliers: DMS integration, service apps, inventory and AI automation.",
  focusKeyword: "automotive software development",
  secondaryKeywords: [
    "dealership software development",
    "DMS integration",
    "fleet management software",
    "vehicle service app",
    "automotive parts inventory software",
    "connected vehicle data",
  ],
  targetAudience:
    "Dealer groups, independent workshops, fleet operators, parts distributors, mobility startups and automotive suppliers that need custom software, integration or automation beyond packaged tools",
  eyebrow: "INDUSTRY · AUTOMOTIVE",
  subheading:
    "We build and integrate software for the automotive aftermarket and retail chain: dealership and workshop tools, parts and vehicle inventory, fleet and customer apps, and the data connections between them. The goal is less rekeying, faster turnaround and a better ownership experience.",
  takeaways: [
    "Automotive businesses usually run a core dealer management or workshop system alongside many specialist tools. The highest-value custom work typically sits around that core: customer apps, service workflows, inventory visibility and integration.",
    "Vehicle identity, parts catalogues and service history are the data backbone of the industry. Software that models them correctly, and keeps them consistent across systems, avoids most downstream errors.",
    "Integration is the hard part, because manufacturer portals, DMS vendors, parts suppliers and telematics providers each expose different interfaces and access rules that must be verified before any build is scoped.",
    "Practical AI in automotive is bounded: service triage, estimate drafting, parts matching, document extraction and customer messaging, with technicians and advisers keeping the final say.",
  ],
  sections: [
    {
      heading: "The automotive software landscape and what is changing",
      bodyHtml: `
<p>Automotive is not one industry but a chain: manufacturers, importers, dealer groups, independent workshops, parts distributors, fleet operators, rental and leasing companies, and a growing layer of mobility startups. Each link has its own systems, and most of them were built long before smartphones or cloud services became the norm.</p>

<h3>The systems you will find</h3>
<ul>
  <li><strong>Dealer management system (DMS):</strong> sales, finance and insurance, service, parts and accounting for a dealership. It is the system of record and is usually vendor-controlled.</li>
  <li><strong>Workshop management software:</strong> job cards, bookings, estimates, technician time, invoicing and warranty claims for service businesses.</li>
  <li><strong>Parts and inventory systems:</strong> catalogues, stock by location, supplier ordering and returns.</li>
  <li><strong>Vehicle and customer CRM:</strong> leads, test drives, trade-ins, service reminders and retention campaigns.</li>
  <li><strong>Fleet and telematics platforms:</strong> vehicle location, usage, maintenance schedules and driver management.</li>
  <li><strong>Manufacturer and importer portals:</strong> ordering, allocation, warranty, recalls and technical bulletins, often with strict access rules.</li>
</ul>

<h3>Pressures on the business</h3>
<p>Vehicles are more software-dependent, so service work involves diagnostics and data as well as spanners. Customers expect to book a service, approve work and pay from a phone, and to see what was done. Margins on new vehicles are tight, which makes service, parts and used vehicles more important to profit. Electric and connected vehicles change what workshops need to know and what data is available. And manufacturers increasingly shape the customer relationship, so dealers and independents look for ways to build their own direct connection.</p>

<h3>Where custom software fits</h3>
<p>The DMS and the manufacturer systems are rarely replaceable and rarely the right target. The opportunity is in the layers that serve customers and staff around them, and in the connections that stop people retyping the same data into three screens.</p>
`,
    },
    {
      heading: "What we build for automotive businesses",
      bodyHtml: `
<p>Our automotive work tends to fall into a handful of patterns. Each one is specific to how vehicles, parts and service jobs actually move through a business.</p>

<h3>Service booking and customer-facing apps</h3>
<p>Online booking that understands service types, workshop capacity, technician skills and bay availability, not just a calendar slot. Customers can see their vehicle history, approve additional work with photos and quotes, pay and collect. The mechanics are close to those described in our <a href="/solutions/build-booking-platform">booking platform</a> page, with vehicle-specific data layered on top. For the customer experience on mobile, see our <a href="/services/mobile-app-development">mobile app development</a> service.</p>

<h3>Workshop and technician tools</h3>
<ul>
  <li>Digital job cards with checklists, photos and notes captured on a tablet at the vehicle.</li>
  <li>Estimates and quotes built from labour times and parts prices, with customer approval recorded.</li>
  <li>Technician time tracking against jobs, with visibility of workload and bay use.</li>
  <li>Digital vehicle inspections and handover documents.</li>
</ul>

<h3>Parts and vehicle inventory</h3>
<p>Multi-location stock, lookup by vehicle identification number or part number, supersession and interchange handling, supplier ordering and returns, and used vehicle stock with prep status, pricing and listings. Our <a href="/solutions/build-inventory-software">inventory software</a> page covers the core capabilities in more depth.</p>

<h3>Fleet and operator tools</h3>
<p>Vehicle registers, scheduled maintenance, defect reporting by drivers, compliance document tracking, cost per vehicle and integration with telematics data. For operators, the value is turning raw signals into a task list: this vehicle is due, that one has a recurring fault, this licence expires.</p>

<h3>Platforms and marketplaces</h3>
<p>Some clients build products for the sector: parts marketplaces, used vehicle platforms, workshop discovery, subscription and rental services. These are <a href="/solutions/build-marketplace">marketplace</a> and <a href="/solutions/build-saas">SaaS</a> problems with automotive-specific data, and we treat them as product engineering from the start.</p>

<h3>Back-office and group operations</h3>
<p>Group reporting across dealerships, intercompany transfers, commission and bonus calculations, and approval workflows. These usually justify <a href="/solutions/build-internal-tools">internal tools</a> that sit on top of the DMS and spreadsheets.</p>
`,
    },
    {
      heading: "Data models, standards and integration realities",
      bodyHtml: `
<p>Automotive data has a strong shared backbone, which helps, and a fragmented set of access rules, which does not. Getting both right early saves months.</p>

<h3>The data that everything hangs on</h3>
<ul>
  <li><strong>Vehicle identity:</strong> the vehicle identification number, registration, make, model, trim, build specification and ownership history. Decoding and validating these correctly prevents the wrong part being ordered for the wrong car.</li>
  <li><strong>Parts catalogues:</strong> part numbers, fitment, supersessions, alternatives and pricing from several suppliers, in different formats.</li>
  <li><strong>Service history:</strong> jobs, labour operations, parts used, mileage, warranty and recall status, linked to a vehicle rather than only a customer, because vehicles change hands.</li>
  <li><strong>Customer and contact data:</strong> with consent recorded for service reminders and marketing.</li>
</ul>

<h3>Integration targets and their quirks</h3>
<ul>
  <li><strong>DMS platforms:</strong> some provide documented APIs, others only partner programmes, scheduled exports or database-level access arrangements. Rules and costs vary by vendor and by market.</li>
  <li><strong>Manufacturer systems:</strong> access is generally controlled by the manufacturer and tied to dealer agreements, so scope depends on what you are entitled to use.</li>
  <li><strong>Parts suppliers and catalogues:</strong> a mix of modern APIs, EDI-style exchanges and file feeds.</li>
  <li><strong>Telematics and connected vehicle data:</strong> provider APIs, with access and consent models that differ between vehicle brands and platforms.</li>
  <li><strong>Payments, finance and insurance providers, and accounting:</strong> usually well served by modern interfaces.</li>
</ul>

<h3>How we protect you from integration surprises</h3>
<p>We verify access in the first weeks of discovery, because a feature that depends on data you are not entitled to read cannot be built. Each connection gets a defined contract, retries, idempotency so a repeated message never creates a duplicate job or order, a queue for failures, and monitoring with a named owner. Where a legacy system offers only exports, we build a controlled import with reconciliation rather than pretending it is real time. Our guides on <a href="/blog/api-integration-best-practices">API integration best practices</a> and <a href="/blog/legacy-system-modernization-strategy">legacy system modernization</a> explain the approach.</p>

<h3>Pre-build data checklist</h3>
<ol>
  <li>Identify the system of record for vehicles, customers, parts and jobs.</li>
  <li>Confirm API, export or partner-programme access for each external system and who approves it.</li>
  <li>Check data quality: duplicate customers, missing identification numbers, inconsistent part codes.</li>
  <li>Decide how supersessions and fitment rules will be maintained.</li>
  <li>Agree what happens to jobs and orders in flight at cutover.</li>
</ol>
`,
    },
    {
      heading: "Security, privacy and regulatory considerations",
      bodyHtml: `
<p>Automotive software combines personal data, financial transactions and, increasingly, location and vehicle telemetry. Each deserves deliberate handling.</p>

<h3>Customer and vehicle data</h3>
<p>Customer records, ownership history and financing details are personal data under data protection law in most markets, for example GDPR in Europe. Connected vehicle and location data can be especially sensitive because it reveals behaviour. We build for data minimization, clear consent, separate permissions for marketing and service contact, retention limits and the ability to honour access and deletion requests. Specific obligations vary by country and by the kind of data, so we work with your legal advisers to turn them into explicit requirements.</p>

<h3>Payments, finance and documents</h3>
<p>We use established payment providers so card data stays out of your own systems, and we treat finance and insurance integrations, which handle identity and affordability data, with stricter access controls and audit logging. Digital signatures for estimates, handover documents and agreements should be traceable, with the version signed preserved.</p>

<h3>Access control inside the business</h3>
<ul>
  <li>Role-based permissions that differ for sales, service advisers, technicians, parts staff and managers.</li>
  <li>Multi-site data scoping so one dealership in a group does not see another's customers unless intended.</li>
  <li>Audit trails on price changes, discounts, warranty claims and stock adjustments, which are common areas of leakage.</li>
  <li>Secure sign-in on shared workshop tablets, with automatic timeouts.</li>
</ul>

<h3>Standards for suppliers and connected products</h3>
<p>If you build software that runs inside or alongside vehicles, or supplies a manufacturer, you may be subject to recognized industry standards for functional safety, cybersecurity and software process, as well as customer-specific supplier requirements. These are demanding and project-specific. We will tell you plainly where a requirement is beyond what a general software partner should claim, and where we can contribute to the engineering process and documentation with your safety and compliance specialists. For general good practice, see our <a href="/blog/software-security-checklist-for-growing-businesses">software security checklist</a>.</p>
`,
    },
    {
      heading: "Realistic AI and automation for automotive",
      bodyHtml: `
<p>Automotive generates a lot of structured data and a lot of repetitive text, documents and decisions. That makes it a good place for practical automation, provided it is scoped carefully.</p>

<h3>Opportunities that hold up in practice</h3>
<ul>
  <li><strong>Service triage and intake:</strong> turning a customer's description of a problem into a structured job request, suggesting likely service types and the information an adviser should ask for.</li>
  <li><strong>Estimate and quote drafting:</strong> assembling labour operations and parts from the vehicle and job type, for an adviser to check and approve.</li>
  <li><strong>Parts matching and enquiry handling:</strong> interpreting free-text or photo requests and proposing candidate parts against fitment data.</li>
  <li><strong>Document extraction:</strong> reading supplier invoices, delivery notes, registration documents and warranty paperwork into structured records.</li>
  <li><strong>Customer messaging:</strong> answering routine questions about opening hours, job status and costs, grounded in your data, with handover to staff. See our <a href="/solutions/build-ai-chatbot">AI chatbot</a> page.</li>
  <li><strong>Predictive maintenance signals for fleets:</strong> combining telematics and service history to flag vehicles that merit inspection, with human review of the recommendation.</li>
</ul>

<h3>What we keep human</h3>
<p>Safety-related diagnosis, final repair decisions, warranty determinations and anything where a wrong answer could endanger a driver stay with qualified people. AI output in these contexts is a suggestion with the evidence attached, never an unreviewed instruction. We log inputs and outputs so errors can be traced and corrected.</p>

<h3>Agents and automation for operations</h3>
<p>Beyond assistants, multi-step automation can chase approvals, reconcile deliveries against orders, produce reminders for due services and update customers at each job stage. These are well suited to a controlled <a href="/solutions/build-ai-agent">AI agent</a> or plain workflow automation, with clear permissions and an audit trail. Our article on <a href="/blog/ai-workflow-automation-for-business">AI workflow automation for business</a> sets out how we decide which approach fits.</p>
`,
    },
    {
      heading: "Delivery approach: from discovery to rollout across sites",
      bodyHtml: `
<p>Automotive operations run on daily throughput. A workshop bay or sales floor that waits for software is losing money, so we plan delivery around live operations and prove value early at one site.</p>

<h3>Phases at a glance</h3>
<table>
  <thead>
    <tr><th>Phase</th><th>What happens</th><th>What you get</th></tr>
  </thead>
  <tbody>
    <tr><td>Discovery</td><td>Shadow service, parts and sales teams; map systems and data; verify DMS, manufacturer and supplier access</td><td>Prioritized roadmap, integration feasibility, prototype</td></tr>
    <tr><td>Foundation</td><td>Vehicle and customer data model, identity, integration layer, deployment pipeline</td><td>A working core connected to a test environment</td></tr>
    <tr><td>First release</td><td>One valuable flow end to end, for example service booking with job card creation</td><td>Software real staff and customers can use</td></tr>
    <tr><td>Pilot</td><td>One site or team goes live with close support</td><td>Measured results and practical feedback</td></tr>
    <tr><td>Rollout</td><td>Remaining sites in waves, with training and data migration</td><td>Consistent operation across the group</td></tr>
    <tr><td>Evolution</td><td>Additional modules, optimization and support</td><td>A living roadmap</td></tr>
  </tbody>
</table>

<h3>Priorities we apply</h3>
<ul>
  <li><strong>Start where rekeying hurts most.</strong> Wherever staff copy data between systems is where time and errors accumulate.</li>
  <li><strong>Test on the workshop floor.</strong> Gloves, glare, noise and shared tablets change what good design means.</li>
  <li><strong>Migrate carefully.</strong> Vehicle histories and customer records are long-lived assets. We profile, cleanse and reconcile them in rehearsals before cutover.</li>
  <li><strong>Keep the DMS healthy.</strong> We write back through supported routes so reporting and accounting stay consistent.</li>
</ul>
<p>If scope is uncertain, our <a href="/blog/mvp-development-guide-for-startups">MVP development guide</a> explains how to choose a first release that proves value quickly.</p>
`,
    },
    {
      heading: "Engagement models and working with your team",
      bodyHtml: `
<p>Our automotive clients include established dealer groups, fleet operators and early-stage mobility companies. The right commercial and team structure differs for each.</p>

<h3>Engagement options</h3>
<ul>
  <li><strong>Paid discovery:</strong> a short engagement that produces an integration assessment, roadmap and estimate range before you commit to a build.</li>
  <li><strong>Fixed-scope delivery:</strong> for well-defined work such as a customer service app or a supplier integration.</li>
  <li><strong>Time and materials with a cap:</strong> where scope will evolve and you want flexibility with visibility.</li>
  <li><strong>Dedicated team:</strong> a stable squad for platforms and groups with continuous development, through our <a href="/services/dedicated-development-team">dedicated development team</a> service.</li>
  <li><strong>Fractional technical leadership:</strong> architecture oversight and vendor evaluation via <a href="/services/cto-as-a-service">CTO as a service</a>.</li>
</ul>

<h3>The team we assemble</h3>
<p>An engagement lead, a solution architect who owns data and integration design, business analysts who understand dealership and workshop processes, engineers across backend, web and mobile, and QA with a focus on integration and migration testing. On your side, we ask for a decision-maker, a service or operations lead who knows the real workflow, and an introduction to the vendors whose systems we will touch.</p>

<h3>Ownership and transparency</h3>
<p>You get weekly demos of working software, a visible backlog and plain reporting on progress and risk. You own the source code, data and cloud accounts, and we use mainstream technology so you are never locked in to us. For wider platform work, our <a href="/services/custom-software-development">custom software development</a> practice supports surrounding applications.</p>
`,
    },
    {
      heading: "Common failure modes in automotive software projects",
      bodyHtml: `
<p>Most automotive software disappointments are avoidable. These are the ones we see most often and how we plan around them.</p>

<h3>What goes wrong</h3>
<ul>
  <li><strong>Assuming DMS or manufacturer access.</strong> Teams design a feature before confirming they may read or write the data. We validate entitlements and costs first.</li>
  <li><strong>Modelling the customer instead of the vehicle.</strong> Vehicles change hands, and service history belongs to the vehicle. A customer-only model loses that continuity.</li>
  <li><strong>Weak parts data.</strong> Without reliable fitment and supersession handling, apps order the wrong part and credibility collapses.</li>
  <li><strong>Building for the demo, not the bay.</strong> Interfaces that need clean hands, perfect connectivity or a desk will not be used by technicians.</li>
  <li><strong>Big-bang group rollouts.</strong> Switching every site at once concentrates risk. A pilot site teaches more than a plan.</li>
  <li><strong>Ignoring consent for connected data.</strong> Collecting location or telemetry without a clear basis creates legal and trust problems.</li>
  <li><strong>Forgetting the build-or-buy question.</strong> Not every need justifies custom code. Use our <a href="/blog/build-vs-buy-software-decision-framework">build versus buy framework</a> to decide honestly, and see our <a href="/solutions/build-erp">ERP</a> page if your group is outgrowing separate tools.</li>
</ul>

<h3>Related industries</h3>
<p>Automotive overlaps with <a href="/industries/logistics">logistics</a> in fleet and delivery operations, and with <a href="/industries/insurance">insurance</a> in claims, repair estimates and telematics-based products. If your project crosses those lines, we can bring the relevant experience together in one team.</p>
`,
    },
  ],
  featuresHeading: "Where we help in automotive",
  features: [
    {
      title: "Service booking and customer apps",
      description:
        "Booking that understands service types, bay capacity and technician skills, with quote approval, payment and vehicle history for customers.",
    },
    {
      title: "Workshop and technician tools",
      description:
        "Digital job cards, inspections with photos, estimates and time tracking on tablets built for the workshop floor.",
    },
    {
      title: "Parts and vehicle inventory",
      description:
        "Multi-location stock, lookup by identification or part number, supplier ordering, returns and used vehicle prep and listings.",
    },
    {
      title: "DMS, supplier and telematics integration",
      description:
        "Dependable connections to dealer systems, parts catalogues, manufacturer portals and connected vehicle data, with access verified up front.",
    },
    {
      title: "Fleet and operator software",
      description:
        "Vehicle registers, maintenance schedules, driver defect reporting and compliance tracking that turn raw signals into a task list.",
    },
    {
      title: "Practical AI and automation",
      description:
        "Service triage, estimate drafting, parts matching and document extraction, with technicians and advisers keeping the final say.",
    },
  ],
  process: [
    {
      title: "Shadow and map",
      description:
        "We spend time with sales, service and parts teams, map systems and data flows, and confirm what access each vendor and manufacturer allows.",
    },
    {
      title: "Model the data",
      description:
        "We design vehicle, customer, parts and job data around one source of truth per entity, with clear ownership and consent handling.",
    },
    {
      title: "Build one flow end to end",
      description:
        "We deliver the highest-value workflow fully integrated, in short cycles with weekly demos and real staff testing.",
    },
    {
      title: "Pilot at one site",
      description:
        "A single dealership, workshop or depot goes live with close support so we learn from real daily throughput.",
    },
    {
      title: "Migrate and roll out",
      description:
        "We rehearse data migration, reconcile records and expand site by site with training, runbooks and rollback plans.",
    },
    {
      title: "Support and evolve",
      description:
        "We monitor, maintain and extend the system as vendors, vehicles and your business change.",
    },
  ],
  faqs: [
    {
      question: "Do we have to replace our DMS to work with you?",
      answer:
        "No. In most cases the DMS stays as the system of record, and we build customer apps, workshop tools, inventory views and automation around it, writing back through supported routes. We recommend replacing a core system only when it clearly blocks the business, and we will tell you honestly if that is the case.",
    },
    {
      question: "Can you integrate with manufacturer and supplier systems?",
      answer:
        "Often, but access is controlled by the vendor or manufacturer and tied to your agreements. We verify what you are entitled to use, and at what cost, in the first weeks of discovery, then build with retries and monitoring. Where only file exports exist, we build controlled imports with reconciliation.",
    },
    {
      question: "How do you handle vehicle and parts data accurately?",
      answer:
        "We model the vehicle as its own record, validate identification numbers and keep service history attached to it across owners. For parts we build fitment, supersession and alternative handling around your catalogues and suppliers, with a clear process for maintaining that data so errors do not accumulate.",
    },
    {
      question: "Is AI safe to use in a workshop or dealership?",
      answer:
        "It is when scoped properly. We use AI for drafting, triage, matching and document extraction, with a qualified person approving anything that affects safety, pricing commitments or warranty. Inputs and outputs are logged so mistakes can be traced and the system improved, and no unreviewed instruction reaches the vehicle.",
    },
    {
      question: "Can you build products for the automotive sector, not just internal tools?",
      answer:
        "Yes. We work with startups and established companies on parts marketplaces, used vehicle platforms, fleet products and subscription services. These are product engineering projects, so we plan around architecture, integrations with sector data sources, security and a roadmap that continues after the first release.",
    },
    {
      question: "How do you roll out across multiple dealerships or sites?",
      answer:
        "We pilot at one site, learn from real daily throughput, then expand in waves with training, data migration rehearsals and a rollback plan for each release. This limits risk, keeps operations running and lets each group of staff adopt the system with support rather than all at once.",
    },
  ],
  ctaHeading: "Running dealerships, workshops or fleets on disconnected systems? Let's map your data and find the first workflow to fix.",
} satisfies EntityPageEntry;
