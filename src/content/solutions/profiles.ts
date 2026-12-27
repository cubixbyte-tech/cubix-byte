import { solutions } from "@/config/navigation";
import { services } from "@/content/services/registry";
import { industries } from "@/config/navigation";

type Feature = { title: string; description: string };
type Stage = { title: string; detail: string };
export type SolutionProfile = {
  slug: string;
  image?: { src: string; alt: string; width: number; height: number };
  short: string;
  headline: string;
  intro: string;
  audience: string;
  challenge: string;
  modules: Feature[];
  workflowTitle: string;
  stages: Stage[];
  decisions: Feature[];
  measures: Feature[];
  faq: { question: string; answer: string }[];
  relatedServices: string[];
  relatedIndustries: string[];
  cta: string;
  concept: { name: string; heading: string; panels: string[]; rows: [string, string, string][]; metric: string; value: string };
  layout: "journey" | "workspace" | "architecture";
};

export const profiles: SolutionProfile[] = [
  {
    slug: "learning-management-systems", short: "Learning management", headline: "Learning that moves with the learner.",
    image: {
      src: "/solutions/learning-management-systems.png",
      alt: "AI-powered learning management dashboards showing courses, progress and learning assistance on a laptop, tablet and phone.",
      width: 1248,
      height: 832,
    },
    intro: "Build an AI-assisted learning platform that connects course delivery, assessment, instructor feedback and meaningful progress — without turning education into a dashboard of attendance.",
    audience: "Training teams, academies, education providers and founders building learning products.",
    challenge: "A learner watches a lesson but struggles to apply it. The instructor needs evidence of understanding, not another completion percentage. A learning platform should make the next useful step visible to both.",
    modules: [
      {title:"Course and curriculum studio",description:"Organize lessons, prerequisites, resources and assessments into versioned programs. Give instructors a preview before publishing a change to active cohorts."},
      {title:"Learner workspace",description:"Resume from the last activity, submit assignments, navigate accessible learning materials and see which competencies still need attention."},
      {title:"Assessment and feedback",description:"Combine quizzes, rubric-based submissions and instructor review. Keep attempts and feedback connected to the course version used."},
      {title:"AI study assistance",description:"Offer grounded explanations from approved course material and practice recommendations. Route uncertain or sensitive questions to an instructor."},
      {title:"Cohort administration",description:"Manage enrolment, organization access, certificates, reminders and reporting across programs without exposing one cohort to another."}],
    workflowTitle:"From a lesson to evidence of understanding",
    stages:[{title:"Assign",detail:"A learner joins a cohort and receives a path matched to prerequisites."},{title:"Practice",detail:"Activities and assessments record evidence against the learning goals."},{title:"Review",detail:"An instructor reviews flagged submissions and corrects misconceptions."},{title:"Progress",detail:"The next module unlocks when the agreed criteria are satisfied."}],
    decisions:[{title:"Content interoperability",description:"Assess existing course formats, external learning tools, identity providers and grade exports before selecting integrations. Confirm content rights and transfer requirements."},{title:"Responsible AI",description:"Keep generated hints separate from assessed answers. Define retention, human review and permitted material, especially when learners are minors."},{title:"Accessible delivery",description:"Plan captions, keyboard access, alternative formats and mobile-friendly lessons alongside low-bandwidth behavior."}],
    measures:[{title:"Learning evidence",description:"Track mastery by objective, not just watch time."},{title:"Instructor workload",description:"Measure time to review and resolve learner questions."},{title:"Learner continuity",description:"Compare completion and return-to-learning patterns by cohort."}],
    faq:[{question:"Can we migrate an existing learning platform?",answer:"Yes, subject to export access and data quality. We first map courses, enrolments, attempts and certificates, then validate a sample migration with instructors."},{question:"Can AI grade student work?",answer:"AI can assist rubric-based feedback where appropriate, but consequential grades should remain reviewable and controlled by authorized educators."},{question:"Can organizations have separate learning spaces?",answer:"Yes. Organization and cohort boundaries, permissions and reporting are designed into the tenancy model."},{question:"Can the platform work on phones?",answer:"Mobile-responsive delivery is part of the scope. Offline access, downloaded material and synchronization can be evaluated separately."}],
    relatedServices:["web-development","ai-machine-learning","ui-ux-design"],relatedIndustries:["education","professional-services"],cta:"Build a learning experience that keeps understanding in view.",
    concept:{name:"Learning workspace",heading:"Your learning path",panels:["Introduction","Applied practice","Assessment"],rows:[["Product fundamentals","Completed","100%"],["Working with data","In progress","65%"],["Final challenge","Next up","0%"]],metric:"Module progress",value:"65%"},layout:"journey"
  },
  {
    slug:"travel-booking-platforms",short:"Travel & booking",headline:"Make changing plans part of the journey.",
    image: {
      src: "/solutions/travel-booking-platforms.png",
      alt: "Travel booking platform with flight search, destination recommendations and an AI travel assistant.",
      width: 1248,
      height: 832,
    },
    intro:"Design booking products that keep discovery, live availability, pricing, reservations and post-booking service connected for travelers and operations teams.",
    audience:"Travel agencies, tour operators, accommodation businesses and travel marketplace founders.",
    challenge:"A traveler selects a stay, but availability or price changes before payment. The experience must explain the difference and avoid creating a reservation that neither the supplier nor the customer can reconcile.",
    modules:[{title:"Discovery and search",description:"Search by destination, date, occupancy and relevant preferences. Show availability assumptions and distinguish indicative prices from confirmed offers."},{title:"Offer and itinerary builder",description:"Compose stays, transport or activities with cancellation terms, taxes and supplier-specific constraints before checkout."},{title:"Reservation and checkout",description:"Revalidate offers before confirmation, handle payment authorization and receive supplier references without creating duplicate bookings."},{title:"Changes and cancellations",description:"Present policy-dependent changes, reprice alternatives and keep refund or credit status visible to agents and travelers."},{title:"Operations console",description:"Reconcile supplier confirmations, pending actions and exceptions through a single itinerary history."}],
    workflowTitle:"A booking is more than a checkout",
    stages:[{title:"Explore",detail:"The traveler compares offers with clear inclusions and restrictions."},{title:"Revalidate",detail:"The selected offer is checked with its provider before commitment."},{title:"Confirm",detail:"Payment and supplier confirmation are reconciled into one booking record."},{title:"Manage",detail:"Changes, cancellation requests and communications follow the reservation."}],
    decisions:[{title:"Supplier connectivity",description:"Select integrations based on actual contract access, geographic coverage and permitted inventory. Design adapters for supplier-specific availability and reservation semantics."},{title:"Financial reconciliation",description:"Define currency, tax, fee and refund handling with accounting stakeholders; keep provider references and transaction states traceable."},{title:"Race conditions",description:"Use expiring holds where supported and idempotent confirmation requests; clearly distinguish pending from confirmed reservations."}],
    measures:[{title:"Booking confidence",description:"Track confirmation failures and price changes at checkout."},{title:"Service efficiency",description:"Measure the time to resolve a post-booking exception."},{title:"Inventory accuracy",description:"Monitor supplier availability mismatches and stale offers."}],
    faq:[{question:"Can we connect flight and hotel suppliers?",answer:"Yes, where you have access to the required provider APIs and agreements. We confirm capabilities, usage terms, regions and commercial constraints before committing."},{question:"Can we support different currencies?",answer:"Yes. Display, settlement and refund currencies require separate rules and reconciliation; exchange-rate timing must be agreed."},{question:"Can customers change bookings themselves?",answer:"Where supplier terms permit, the platform can present eligible options and fees. Exceptions can be routed to an agent."},{question:"Can we launch with a single travel vertical?",answer:"Yes. Starting with one inventory type lets us validate confirmation and servicing before expanding."}],
    relatedServices:["custom-software-development","web-development","software-quality-assurance"],relatedIndustries:["travel-hospitality"],cta:"Give travelers a booking experience they can trust.",
    concept:{name:"Travel console",heading:"Find your next stay",panels:["Destination","Check-in / out","Guests"],rows:[["Harbour retreat","Flexible","$184"],["City courtyard","Breakfast","$132"],["Coastal studio","Confirmed","$156"]],metric:"Reservation",value:"Confirmed"},layout:"journey"
  },
  {
    slug:"crm-business-management",short:"CRM & business management",headline:"One relationship. Every next step.",
    image: {
      src: "/solutions/crm-business-management.png",
      alt: "CRM and business management dashboard showing contacts, deals, revenue, sales pipeline, customer activity and team performance on a laptop.",
      width: 1536,
      height: 1024,
    },
    intro:"Connect leads, accounts, opportunities, service delivery and follow-up in a CRM that reflects how your team earns and keeps customer trust.",
    audience:"Sales-led businesses, agencies, service operators and growing organizations outgrowing disconnected spreadsheets.",
    challenge:"Sales promises a delivery date, operations has a different scope, and the account owner has no reliable activity history. Build a shared customer record without making everyone use the same screen.",
    modules:[{title:"Account and contact records",description:"Link people, organizations, approved contact details, activity and relationship ownership. Establish deduplication and merge rules."},{title:"Opportunity pipeline",description:"Define stages, qualification criteria, next actions, forecast categories and approvals around the actual selling process."},{title:"Activity and handover",description:"Capture calls, emails and tasks through authorized integrations; carry accepted scope and commitments into delivery."},{title:"Customer service view",description:"Give account teams a record of open enquiries, support ownership and renewal commitments without exposing unrelated private data."},{title:"Reporting and permissions",description:"Provide role-specific views of pipeline, activity and accounts. Track changes to commercially sensitive fields and exports."}],
    workflowTitle:"Make the next action obvious",
    stages:[{title:"Qualify",detail:"A lead becomes an opportunity only when the agreed information is present."},{title:"Develop",detail:"The responsible owner records scope, decision-makers and the next conversation."},{title:"Approve",detail:"Commercial exceptions are reviewed before a proposal becomes a commitment."},{title:"Handover",detail:"Delivery receives the accepted scope and customer context."}],
    decisions:[{title:"Source of truth",description:"Decide whether CRM or another system owns contact, pricing, billing and support records. Connect systems without silent overwrites."},{title:"Communication access",description:"Use consent-aware contact preferences and authorized email or calling integrations. Control activity visibility and exports."},{title:"Migration and adoption",description:"Map existing fields and duplicates, pilot with one team, then remove unused fields rather than copying a legacy interface."}],
    measures:[{title:"Pipeline hygiene",description:"Monitor stale opportunities and records with no next action."},{title:"Handover quality",description:"Measure missing scope or contact details at transition to delivery."},{title:"Account continuity",description:"Track the time needed to establish a complete customer history."}],
    faq:[{question:"Should we build a CRM or configure an existing one?",answer:"We compare workflow fit, integration costs, migration effort and maintenance. Configuration may be the better choice if an established CRM covers your essential process."},{question:"Can we import spreadsheets?",answer:"Yes, after mapping and cleaning records. We test imports on samples and agree how duplicates and historical activities should be handled."},{question:"Can we use our business email and dialer?",answer:"Potentially. Access permissions, provider APIs and privacy requirements determine the integration scope."},{question:"Can each team have its own views?",answer:"Yes, with shared record identifiers, role-specific permissions and a controlled set of shared fields."}],
    relatedServices:["custom-software-development","ai-agents-automation","business-communication-voip"],relatedIndustries:["professional-services","technology-saas"],cta:"Connect sales activity to the work customers actually receive.",
    concept:{name:"Revenue workspace",heading:"Opportunity pipeline",panels:["Qualified","Proposal","Decision"],rows:[["Northline account","Qualified","$12k"],["Studio renewal","Proposal","$8k"],["Field operations","Review","$24k"]],metric:"Open pipeline",value:"$44k"},layout:"workspace"
  },
  {
    slug:"ecommerce-marketplaces",short:"Commerce & marketplaces",headline:"An order is a promise. Keep it connected.",
    image: {
      src: "/solutions/ecommerce-marketplaces.png",
      alt: "E-commerce storefront displaying clothing and accessories, product listings and shopping carts on a laptop and phone in a clothing store.",
      width: 1248,
      height: 832,
    },
    intro:"Build commerce platforms where product discovery, available stock, checkout, seller operations, fulfillment and returns stay in agreement.",
    audience:"Retailers, direct-to-consumer brands, B2B sellers and multi-vendor marketplace operators.",
    challenge:"A product appears available online, but the warehouse and seller have different stock counts. A storefront alone cannot resolve the order; the underlying inventory and fulfillment rules matter.",
    modules:[{title:"Catalog and merchandising",description:"Manage product variants, structured attributes, collections, pricing rules and searchable content for customer discovery."},{title:"Cart and checkout",description:"Validate stock and pricing, calculate delivery options, integrate authorized payment providers and handle incomplete or duplicate requests."},{title:"Seller workspace",description:"Support approved sellers, listing review, order responsibilities, commission rules and statements for marketplace models."},{title:"Inventory and fulfillment",description:"Reserve stock, split orders by fulfillment location, capture shipment events and give support teams the current status."},{title:"Returns and reconciliation",description:"Connect return eligibility, inspections, replacement or refund decisions and settlement records to the original order."}],
    workflowTitle:"Follow one order through the business",
    stages:[{title:"Select",detail:"A shopper chooses a variant with a clear price and stock status."},{title:"Reserve",detail:"Checkout verifies availability and connects payment to the order."},{title:"Fulfill",detail:"The responsible location or seller receives a fulfillment task."},{title:"Resolve",detail:"Delivery, support and returns keep the same order reference."}],
    decisions:[{title:"Inventory ownership",description:"Determine whether the platform, warehouse or ERP owns quantities. Separate physical stock, reservations and sellable availability."},{title:"Payment boundaries",description:"Use provider-hosted or tokenized payment flows where suitable; plan settlement, disputes and refunds without storing unnecessary card details."},{title:"Marketplace economics",description:"Model seller fees, payout timing, refunds and dispute ownership before implementing seller onboarding."}],
    measures:[{title:"Order integrity",description:"Track oversells, duplicate orders and stock discrepancies."},{title:"Fulfillment visibility",description:"Measure how quickly shipment exceptions reach an owner."},{title:"Checkout quality",description:"Compare avoidable checkout errors and abandonment points."}],
    faq:[{question:"Can we extend an existing storefront?",answer:"Yes. We evaluate extension points, checkout constraints and the inventory or fulfillment integration before recommending a rebuild."},{question:"Can multiple sellers fulfill one order?",answer:"Yes, if order splitting, delivery pricing, seller obligations and settlement rules are defined."},{question:"How do you handle payments?",answer:"We select payment integrations with the business based on supported markets, settlement and security requirements."},{question:"Can we start with one warehouse?",answer:"Yes. The inventory model should allow future locations without introducing unnecessary complexity at launch."}],
    relatedServices:["ecommerce-development","custom-software-development","ui-ux-design"],relatedIndustries:["retail-ecommerce","logistics"],cta:"Build commerce around the complete order journey.",
    concept:{name:"Commerce operations",heading:"Orders and fulfillment",panels:["Products","Orders","Returns"],rows:[["Order #1042","Packed","2 items"],["Order #1043","Awaiting stock","1 item"],["Return #018","Review","1 item"]],metric:"Ready to fulfill",value:"12 orders"},layout:"workspace"
  },
  {
    slug:"ai-business-automation",short:"AI business automation",headline:"Let routine work move. Keep judgment human.",
    image: {
      src: "/solutions/ai-business-automation.png",
      alt: "AI business automation platform showing a lead qualification workflow, AI agents and execution activity on a laptop, tablet and foldable phone.",
      width: 1536,
      height: 1024,
    },
    intro:"Connect documents, business applications and repeatable decisions through automation that makes approvals, exceptions and human ownership visible.",
    audience:"Operations, finance, service and support teams managing repetitive requests across multiple tools.",
    challenge:"An incoming invoice appears straightforward until the purchase order differs. An automation must recognize the exception, preserve evidence and stop for an authorized decision instead of quietly guessing.",
    modules:[{title:"Event and document intake",description:"Collect authorized requests from forms, email, APIs and documents. Validate input, detect duplicates and preserve relevant source references."},{title:"AI-assisted extraction",description:"Extract agreed fields and classify requests using appropriate models. Mark missing or uncertain values rather than inventing information."},{title:"Rules and orchestration",description:"Route each request according to explicit conditions, business ownership and deadlines; connect to existing systems through supported interfaces."},{title:"Human approval operations",description:"Create review queues for exceptions and consequential actions. Record who approved what, when and against which evidence."},{title:"Monitoring and recovery",description:"Expose run history, retry boundaries, failures and manual fallback. Keep integrations observable without logging unnecessary sensitive payloads."}],
    workflowTitle:"See where the automation should stop",
    stages:[{title:"Receive",detail:"A document arrives and is checked against its source and required fields."},{title:"Interpret",detail:"An AI-assisted step proposes extracted values with evidence and uncertainty."},{title:"Decide",detail:"Rules route mismatches and sensitive actions to an authorized reviewer."},{title:"Apply",detail:"Approved changes write back once; failures stay visible for recovery."}],
    decisions:[{title:"AI versus deterministic rules",description:"Use rules for stable conditions and AI for suitable unstructured inputs. Evaluate errors against representative examples before granting more autonomy."},{title:"Access and data boundaries",description:"Limit credentials to the necessary actions. Agree model-provider terms, retention, redaction and permitted destinations."},{title:"Failure recovery",description:"Design retries, duplicate protection, timeout behavior and a human fallback. Test partial failures before running live."}],
    measures:[{title:"Exception accuracy",description:"Track incorrectly routed or missed exceptions against reviewed examples."},{title:"Cycle time",description:"Compare request-to-resolution time for equivalent workflows."},{title:"Operational reliability",description:"Measure failed runs, duplicate writes and recovery time."}],
    faq:[{question:"Do all workflows need AI?",answer:"No. Predictable rules are often more reliable and cheaper. AI belongs where it improves handling of ambiguous or unstructured inputs."},{question:"Can the automation update our existing tools?",answer:"Where supported and authorized, yes. We validate API access, data contracts and safe write permissions first."},{question:"Can it approve payments automatically?",answer:"We recommend keeping consequential financial approvals under explicitly agreed human control, with limits and traceable decisions."},{question:"How do we know the automation is working?",answer:"We agree test cases and operational metrics, then monitor live run history and exceptions with a defined owner."}],
    relatedServices:["ai-agents-automation","generative-ai","data-engineering-analytics"],relatedIndustries:["professional-services","logistics"],cta:"Choose one workflow worth making easier.",
    concept:{name:"Workflow control",heading:"Invoice approval flow",panels:["Receive","Validate","Review"],rows:[["Invoice received","Parsed","Ready"],["Order mismatch","Human review","Blocked"],["Approved invoice","Write back","Queued"]],metric:"Review required",value:"1 exception"},layout:"architecture"
  },
  {
    slug:"saas-platforms",short:"SaaS & multi-tenant platforms",headline:"One product. Many businesses. Clear boundaries.",
    image: {
      src: "/solutions/saas-platforms.png",
      alt: "Multi-tenant SaaS platform showing organization management, subscriptions, revenue and workspace administration on a laptop, tablet and foldable phone.",
      width: 1536,
      height: 1024,
    },
    intro:"Create a subscription-ready software platform with tenant onboarding, permissions, billing, configuration and operational controls built around a sustainable product model.",
    audience:"Founders, software vendors and teams converting internal products into software for multiple organizations.",
    challenge:"Two organizations use the same product but cannot share records or administrative privileges. A feature that works for one customer must remain safe and maintainable across every tenant.",
    modules:[{title:"Tenant onboarding",description:"Provision the organization, invite its first administrator, establish configuration and verify the initial access boundary."},{title:"Identity and entitlements",description:"Control tenant membership, invitations, roles, plan features and service limits. Keep support access explicit and reviewable."},{title:"Subscription lifecycle",description:"Connect trials, plans, billing events, upgrades and cancellation to entitlement changes without losing tenant history."},{title:"Tenant-aware product modules",description:"Allow useful configuration inside a common product model. Avoid separate code forks for every customer."},{title:"Platform operations",description:"Monitor tenant-specific activity, failures and usage. Define incident response, tenant export and controlled offboarding."}],
    workflowTitle:"Provision a workspace without compromising another",
    stages:[{title:"Register",detail:"The customer organization creates an account and verifies its administrator."},{title:"Provision",detail:"Storage, configuration and policies receive an explicit tenant identity."},{title:"Operate",detail:"Users work within their assigned tenant and subscription entitlements."},{title:"Evolve",detail:"Changes, upgrades and offboarding preserve separation and traceability."}],
    decisions:[{title:"Tenant isolation",description:"Choose pooled, dedicated or hybrid infrastructure using the sensitivity, cost and performance requirements. Enforce tenancy at the data and service layers, not just in the UI."},{title:"Billing and entitlements",description:"Separate payment events from authorization logic. Reconcile missed or duplicated billing events safely."},{title:"Release operations",description:"Plan backward-compatible migrations, tenant-scoped monitoring, backups and restore tests before scaling onboarding."}],
    measures:[{title:"Provisioning quality",description:"Track workspace creation success and steps needing intervention."},{title:"Isolation assurance",description:"Verify cross-tenant access tests and support access reviews."},{title:"Product health",description:"Monitor tenant-specific errors and feature adoption."}],
    faq:[{question:"Do we need a separate database per customer?",answer:"Not always. Isolation architecture depends on data sensitivity, contract requirements, scale and operations. We design and test the selected boundary."},{question:"Can we support subscriptions and trials?",answer:"Yes, with explicit trial, cancellation and renewal behavior. Payment-provider and regional constraints must be confirmed."},{question:"Can enterprise customers have separate configuration?",answer:"Yes, through governed configuration and feature entitlements rather than unmanaged product forks."},{question:"Can we migrate a single-tenant product?",answer:"Yes, after tracing ownership of existing data, permissions and tasks. The migration should be tested with representative tenant scenarios."}],
    relatedServices:["saas-development","cloud-devops","cybersecurity"],relatedIndustries:["technology-saas"],cta:"Design the platform your next customer can safely join.",
    concept:{name:"Platform control plane",heading:"Organization workspaces",panels:["Northline","Fieldworks","Studio"],rows:[["Northline","Pro plan","Active"],["Fieldworks","Trial","Isolated"],["Studio","Enterprise","Active"]],metric:"Tenant spaces",value:"3 active"},layout:"architecture"
  },
  {
    slug:"enterprise-management-systems",short:"ERP & enterprise management",headline:"The business should agree on its own records.",
    image: {
      src: "/solutions/enterprise-management-systems.png",
      alt: "Enterprise management dashboards showing finance, inventory, procurement, supply chain and operational alerts on a desktop monitor and phone.",
      width: 1536,
      height: 1024,
    },
    intro:"Bring purchasing, inventory, finance and operational workflows together around controlled records, traceable transactions and a staged implementation plan.",
    audience:"Organizations coordinating procurement, stock, finance and delivery across teams or locations.",
    challenge:"A purchase order says ten units, receiving confirms eight and finance receives an invoice for ten. The system must preserve the discrepancy rather than force everyone to agree with the latest spreadsheet.",
    modules:[{title:"Procurement and approvals",description:"Manage requests, purchase orders, supplier information, approval boundaries and changes to committed quantities."},{title:"Inventory and movement",description:"Track receiving, locations, transfers and inventory adjustments with traceable source documents."},{title:"Finance integration",description:"Connect invoices, posting decisions, payment references and reconciliation with the accounting system and agreed accounting rules."},{title:"Operational planning",description:"Expose work orders, material requirements and resource commitments where relevant to the actual operating model."},{title:"Master data administration",description:"Govern item identifiers, suppliers, units of measure, locations and authorized changes across business functions."}],
    workflowTitle:"Match purchasing, receiving and invoicing",
    stages:[{title:"Request",detail:"A department requests goods and an approver authorizes the order."},{title:"Receive",detail:"The warehouse records actual items and quantities against that order."},{title:"Match",detail:"Finance compares the supplier invoice with the purchase and receipt records."},{title:"Resolve",detail:"An authorized owner resolves differences before posting and payment."}],
    decisions:[{title:"Ledger and record ownership",description:"Decide which system owns financial postings and master data. Agree accounting policies with the responsible business and finance stakeholders."},{title:"Migration sequence",description:"Clean item and supplier records first, test opening balances and quantities, then stage the migration by process or location."},{title:"Approval segregation",description:"Separate requesting, receiving, adjustment and approval roles as required. Retain evidence of corrections instead of deleting transactional history."}],
    measures:[{title:"Record reconciliation",description:"Measure unmatched purchase, receipt and invoice records."},{title:"Inventory confidence",description:"Track discrepancies between physical and recorded stock."},{title:"Operational cycle time",description:"Monitor purchase-to-receipt and invoice exception resolution."}],
    faq:[{question:"Should we replace our accounting platform?",answer:"Not necessarily. We evaluate whether an integration can preserve an established ledger while improving other workflows."},{question:"Can we implement ERP in phases?",answer:"Yes. Define master data and transaction boundaries first, then release independently testable processes."},{question:"Can the platform support multiple locations?",answer:"Yes, subject to stock ownership, transfer rules, reporting, and local requirements."},{question:"Can existing records be migrated?",answer:"Yes, after exports, mapping and reconciliation. Finance and operational owners should verify opening data before cutover."}],
    relatedServices:["custom-software-development","it-consulting","data-engineering-analytics"],relatedIndustries:["logistics","retail-ecommerce"],cta:"Start with the records your business cannot afford to disagree on.",
    concept:{name:"Enterprise workspace",heading:"Purchase order PO-284",panels:["Purchase order","Goods receipt","Supplier invoice"],rows:[["Ordered","10 units","Approved"],["Received","8 units","Recorded"],["Invoiced","10 units","Review"]],metric:"Unmatched quantity",value:"2 units"},layout:"architecture"
  },
  {
    slug:"business-intelligence",short:"Business intelligence & analytics",headline:"A decision deserves a number you can explain.",
    image: {
      src: "/solutions/business-intelligence.png",
      alt: "Business intelligence dashboard showing earnings, commissions, inventory, order metrics, daily revenue charts and product performance tables.",
      width: 1248,
      height: 832,
    },
    intro:"Build analytics products that connect reliable data, agreed metric definitions, role-specific dashboards and actionable investigations.",
    audience:"Leadership, operations, finance and product teams that need to understand performance across multiple systems.",
    challenge:"Revenue appears differently in two reports because one includes pending refunds and another does not. The difference should be explainable from the metric definition and the source records.",
    modules:[{title:"Data ingestion and quality",description:"Bring authorized operational data into a controlled pipeline. Track schema changes, stale loads and missing values before they reach reporting."},{title:"Metric and semantic model",description:"Define events, dimensions, time windows, currency treatment and business rules with the people who own the decisions."},{title:"Decision dashboards",description:"Design role-specific summaries with purposeful comparisons and drill-down paths, not a wall of unrelated charts."},{title:"Alert and exception views",description:"Flag agreed thresholds, data-quality problems or operational changes, with a path to investigate the source."},{title:"Governed access",description:"Apply appropriate role and row boundaries, audit sensitive exports and separate development metrics from published business definitions."}],
    workflowTitle:"Follow the number back to its source",
    stages:[{title:"Collect",detail:"Source events arrive with timestamps and source identifiers."},{title:"Validate",detail:"Quality checks identify missing, duplicate and incompatible records."},{title:"Define",detail:"Agreed business definitions calculate comparable metrics."},{title:"Investigate",detail:"A dashboard reveals the drivers and supporting records behind the result."}],
    decisions:[{title:"Freshness versus cost",description:"Agree how current each decision needs to be. Batch, incremental and streaming designs have different operational costs and reliability characteristics."},{title:"Metric ownership",description:"Version business definitions and assign an owner. Make restatements visible when source or metric rules change."},{title:"Data permissions",description:"Define access to underlying records, aggregate views and exports separately. Test role boundaries using representative identities."}],
    measures:[{title:"Metric consistency",description:"Compare reports against agreed reference calculations."},{title:"Data timeliness",description:"Monitor freshness and missed processing windows."},{title:"Decision usability",description:"Measure how easily users identify and explain the drivers of a change."}],
    faq:[{question:"Can you work with our existing reporting tools?",answer:"Yes, when they support the necessary data connections and access model. We focus on the metric definitions and source quality before changing the visualization tool."},{question:"Do we need real-time dashboards?",answer:"Only where decisions genuinely depend on immediate events. Agree freshness requirements per metric, not per platform."},{question:"Can different managers see different regions?",answer:"Yes. The authorization model should constrain source and reporting data as well as displayed filters."},{question:"Can we integrate Excel exports?",answer:"Yes, with a repeatable import contract and data quality checks; direct integrations can replace manual exports as the system evolves."}],
    relatedServices:["data-engineering-analytics","ai-machine-learning","cloud-devops"],relatedIndustries:["fintech","retail-ecommerce"],cta:"Turn your business questions into trustworthy measures.",
    concept:{name:"Decision workspace",heading:"Operational performance",panels:["Revenue","Orders","Margin"],rows:[["Direct orders","Current week","$32k"],["Partner orders","Current week","$18k"],["Adjustments","Under review","$2k"]],metric:"Example revenue",value:"$50k"},layout:"workspace"
  },
  {
    slug:"customer-employee-portals",short:"Customer & employee portals",headline:"Give people their own front door.",
    image: {
      src: "/solutions/customer-employee-portals.png",
      alt: "Employee self-service and customer account portals showing requests, payslips, services and support across a laptop, tablet and phone.",
      width: 1536,
      height: 1024,
    },
    intro:"Create secure self-service spaces where customers or employees can find information, request help, track progress and complete authorized actions without chasing another department.",
    audience:"Service businesses, employers, property operators and teams handling recurring requests or document exchanges.",
    challenge:"A customer sends a document by email and has to call for a status update. A portal should show the next action and responsible owner without exposing another customer's information.",
    modules:[{title:"Personal workspace",description:"Give each user an appropriate view of requests, documents, tasks and relevant status. Support organization or team membership when needed."},{title:"Request and document intake",description:"Collect structured requests and permitted attachments, validate required fields and connect submissions to a reference."},{title:"Status and communication",description:"Show meaningful progress, next actions and messages while keeping internal notes private."},{title:"Role-based administration",description:"Distinguish customers, employees, managers and support users. Define document access, delegation and offboarding."},{title:"System connections",description:"Connect portal records with the actual CRM, HR, support or operational system so self-service does not create a second conflicting queue."}],
    workflowTitle:"A request should never vanish into an inbox",
    stages:[{title:"Submit",detail:"The user chooses a request type and supplies the required information."},{title:"Route",detail:"The system creates a reference and assigns it to a responsible team."},{title:"Respond",detail:"The user sees a next action or receives a request for clarification."},{title:"Close",detail:"Resolution and authorized documents remain available in the history."}],
    decisions:[{title:"Identity and record access",description:"Define identity providers, organization membership, record ownership and role policies with tests for unauthorized access."},{title:"Document lifecycle",description:"Set file limits, permitted formats, scanning, retention and access rules before accepting uploads."},{title:"Accessible self-service",description:"Use clear status labels, readable forms, keyboard navigation and meaningful error feedback. Provide a support fallback."}],
    measures:[{title:"Request visibility",description:"Track requests without an owner or current status."},{title:"Self-service effectiveness",description:"Monitor completion of supported tasks and requests for help."},{title:"Response quality",description:"Measure clarification cycles and time to resolution."}],
    faq:[{question:"Can customers and employees share one portal?",answer:"Potentially, with clearly separated identities, roles and data policies. Separate applications may be better if access requirements differ substantially."},{question:"Can the portal connect to our existing systems?",answer:"Yes, where supported interfaces and access approvals exist. We define record ownership and synchronization before implementation."},{question:"Can users upload private documents?",answer:"Yes when the use case is approved. We design access, validation, storage, retention and review controls for the sensitivity of the documents."},{question:"Can we use single sign-on?",answer:"Yes, subject to the selected identity provider and the organization's access requirements."}],
    relatedServices:["web-development","cybersecurity","ui-ux-design"],relatedIndustries:["professional-services","real-estate"],cta:"Give customers and employees a clear way forward.",
    concept:{name:"Self-service workspace",heading:"Your requests",panels:["Requests","Documents","Messages"],rows:[["Address update","Submitted","Today"],["Service request","In review","Tomorrow"],["Agreement","Available","Download"]],metric:"Open requests",value:"2"},layout:"workspace"
  },
  {
    slug:"appointment-reservation-systems",short:"Appointments & reservations",headline:"Make time available without double-booking it.",
    image: {
      src: "/solutions/appointment-reservation-systems.png",
      alt: "Appointment and reservation platform showing a calendar, staff availability and mobile appointment booking on a laptop, tablet and phone.",
      width: 1344,
      height: 756,
    },
    intro:"Develop reservation and scheduling platforms that respect staff availability, capacity, policies, time zones and the realities of changing appointments.",
    audience:"Professional practices, hospitality operators, venues, clinics and service businesses managing real capacity.",
    challenge:"Two people select the same appointment time while a staff member changes availability. The booking must confirm only after the relevant resource is secured, and clearly explain alternatives.",
    modules:[{title:"Availability and resource rules",description:"Model people, rooms, equipment, opening hours, service duration, buffers and exceptions as bookable capacity."},{title:"Booking experience",description:"Let customers select services, times and relevant preferences with clear time zones, accessibility and confirmation status."},{title:"Staff coordination",description:"Give authorized staff a calendar and queue for rescheduling, changes to capacity, waitlist management and manual bookings."},{title:"Reminders and cancellation",description:"Connect authorized notifications to confirmed reservations. Apply cancellation, no-show and deposit rules that the business has agreed."},{title:"Operations reporting",description:"Review capacity utilization, wait times and cancellation patterns without exposing unrelated customer information."}],
    workflowTitle:"Reserve the resource, not just a time on a screen",
    stages:[{title:"Find",detail:"The customer sees eligible slots using current capacity and service rules."},{title:"Hold",detail:"The requested resources are checked and held or reserved atomically."},{title:"Confirm",detail:"The platform issues one confirmation with the agreed policy and local time."},{title:"Adapt",detail:"Cancellation or rescheduling releases capacity and updates the linked records."}],
    decisions:[{title:"Concurrent availability",description:"Use server-side transactional checks to prevent conflicting reservations. Define hold expiry, cancellation and retry behavior."},{title:"Calendar connectivity",description:"Confirm whether calendars are authoritative or mirrors. Plan conflict detection, sync delays, time zones and daylight-saving changes."},{title:"Sensitive appointment data",description:"Minimize intake details and restrict access. For regulated settings, agree applicable requirements with the responsible organization before deployment."}],
    measures:[{title:"Booking reliability",description:"Monitor conflicting bookings and failed confirmations."},{title:"Capacity visibility",description:"Compare slot availability against actual resource utilization."},{title:"Schedule recovery",description:"Track how quickly cancelled capacity becomes available again."}],
    faq:[{question:"Can one booking require multiple resources?",answer:"Yes. The reservation engine can check staff, rooms and equipment together according to the service rules."},{question:"Can we accept deposits?",answer:"Yes, subject to payment-provider support, cancellation terms and refund handling."},{question:"Can we support time zones?",answer:"Yes. Store a consistent time reference and display the relevant local time. Test daylight-saving boundaries and cross-zone bookings."},{question:"Can appointments be rescheduled?",answer:"Yes, based on eligibility, resource availability and agreed policies. A change should release the old reservation only when appropriate."}],
    relatedServices:["custom-software-development","web-development","software-quality-assurance"],relatedIndustries:["healthcare","travel-hospitality","professional-services"],cta:"Make your availability clear and your reservations dependable.",
    concept:{name:"Scheduling workspace",heading:"Available appointments",panels:["Mon 12","Tue 13","Wed 14"],rows:[["09:00","Consultation","Available"],["10:30","Room 2","Reserved"],["14:00","Consultation","Available"]],metric:"Selected slot",value:"09:00"},layout:"journey"
  }
];

export function getSolution(slug: string) { return profiles.find(profile => profile.slug === slug); }
export function getSolutionLabel(slug: string) { return solutions.find(item => item.href === `/solutions/${slug}`)?.label ?? slug; }
export function getServiceLinks(profile: SolutionProfile) { return services.filter(item => profile.relatedServices.includes(item.slug)); }
export function getIndustryLinks(profile: SolutionProfile) { return industries.filter(item => profile.relatedIndustries.some(slug => item.href === `/industries/${slug}`)); }
