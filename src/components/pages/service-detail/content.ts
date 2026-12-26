import {
  industries,
  serviceCategories,
  services,
  solutions,
  type NavItem,
} from "@/config/navigation";

type Pair = [string, string];
type Narrative = {
  heroImage?: { src: `/${string}`; alt: string };
  description: string;
  problem: string;
  outcome: string;
  context: string;
  capabilities: [Pair, Pair, Pair];
  process: [string, string, string];
  uses: Pair;
  technology: Pair;
  example: string;
  faq: [Pair, Pair];
  solution: string;
  industry: string;
  related: string;
  cta: string;
  diagram: ["workflow" | "interface" | "layers", string, string, string];
};

// Illustrations describe possible designs. Client attribution and technology
// endorsements require separate approval before publication.
const narratives: Record<string, Narrative> = {
  "custom-software-development": {
    description:
      "Build software around the way your operation works. Connect approvals, exceptions and records across teams without losing the history of a decision.",
    outcome: "Keep the same order in view from quote to invoice",
    problem: "One request, three versions of the truth",
    context:
      "Sales changes a quote after finance approves it. Operations still sees yesterday’s price. The problem begins when each team owns a different copy of the agreement.",
    capabilities: [
      ["Workflow design", "Map who can change a request at each stage."],
      [
        "System integration",
        "Pass approved changes to billing and fulfillment once.",
      ],
      [
        "Audit history",
        "Show the previous value, the author and the reason for a change.",
      ],
    ],
    process: [
      "Trace a disputed order",
      "Prototype the approval boundary",
      "Reconcile old and new records in parallel",
    ],
    uses: [
      "A purchasing desk routes exceptions by spend limit.",
      "A dispatch team reschedules a job without retyping the order.",
    ],
    technology: [
      "Record ownership",
      "Decide which system can write each field before connecting APIs. Use a stable request ID to recognize retries.",
    ],
    example:
      "A revised quote keeps its original ID. A price change invalidates approval and blocks invoicing until finance reviews the difference.",
    faq: [
      [
        "Should we customize an existing tool first?",
        "Check whether its standard permissions and extension points can express your approval rules. Build only the missing pieces.",
      ],
      [
        "How do we move existing records?",
        "Match identifiers, rehearse the import on a copy and compare totals before switching writes.",
      ],
    ],
    solution: "enterprise-management-systems",
    industry: "logistics",
    related: "software-modernization",
    cta: "Bring a workflow that keeps breaking.",
    diagram: ["workflow", "Quote", "Approval", "Invoice"],
  },
  "web-development": {
    description:
      "Build a website or browser application around the actions visitors need to complete, from finding information to managing an account.",
    outcome: "Give editors control over the pages customers use",
    problem: "A simple change needs a developer",
    context:
      "Editors wait for a release to publish a correction. Visitors follow an old search result into a form that no longer matches the offer.",
    capabilities: [
      [
        "Content structure",
        "Give editors reusable fields and a clear preview.",
      ],
      [
        "Accessible interfaces",
        "Make navigation and forms usable with a keyboard.",
      ],
      [
        "Connected submissions",
        "Route each enquiry to the right system and acknowledge receipt.",
      ],
    ],
    process: [
      "Inventory high-value URLs",
      "Test the critical journey on slow connections",
      "Check redirects and submissions at launch",
    ],
    uses: [
      "A course catalogue filters programs by eligibility.",
      "A client portal lets customers update their details.",
    ],
    technology: [
      "Rendering and freshness",
      "Publish stable editorial pages ahead of time. Fetch private account information only for the signed-in visitor.",
    ],
    example:
      "A course page can stay cached while the booking step checks live seat availability before confirming a place.",
    faq: [
      [
        "Can we keep our current CMS?",
        "Yes, if its content model, permissions and publishing interface fit the new site. Test a representative page first.",
      ],
      [
        "How do we protect existing links?",
        "Map old URLs to equivalent destinations and verify response codes, canonical links and internal navigation.",
      ],
    ],
    solution: "customer-employee-portals",
    industry: "education",
    related: "ui-ux-design",
    cta: "Show us the web journey that matters.",
    diagram: ["interface", "Search", "Course", "Booking"],
  },
  "mobile-app-development": {
    description:
      "Design mobile software for field work, device features and unreliable connections. Give people a clear way to finish and sync a task.",
    outcome: "Keep field work moving offline",
    problem: "The signal drops before the job is done",
    context:
      "A technician captures a signature in a basement. The upload fails and the screen clears, leaving no way to tell whether the visit was recorded.",
    capabilities: [
      ["Offline drafts", "Keep unfinished forms available between sessions."],
      [
        "Device integration",
        "Request camera or location access when the task requires it.",
      ],
      ["Sync feedback", "Separate pending uploads from confirmed submissions."],
    ],
    process: [
      "Observe a field visit",
      "Simulate connection loss and app restarts",
      "Rehearse updates on representative devices",
    ],
    uses: [
      "A driver captures proof of delivery offline.",
      "A maintenance worker attaches photos to an inspection.",
    ],
    technology: [
      "Conflict handling",
      "Choose how to resolve competing edits. Queue each submission with a unique ID and show the server’s acknowledgement.",
    ],
    example:
      "Two devices edit the same inspection. The app keeps both notes and asks a supervisor to resolve the conflicting status.",
    faq: [
      [
        "Does this need a native app?",
        "Test a browser prototype first. Background processing, hardware access and offline requirements can justify a native build.",
      ],
      [
        "What happens if a photo upload fails?",
        "Keep a local pending state, let the user retry and confirm the attachment separately from the form.",
      ],
    ],
    solution: "customer-employee-portals",
    industry: "logistics",
    related: "cloud-devops",
    cta: "Walk us through a day in the field.",
    diagram: ["interface", "Capture", "Queue", "Sync"],
  },
  "saas-development": {
    description:
      "Turn a product into a service multiple organizations can use safely, with tenant boundaries, subscription rules and self-service administration.",
    outcome: "Make account boundaries part of the product",
    problem: "Each new customer needs a separate deployment",
    context:
      "A special permission becomes a code fork. Soon a routine upgrade requires checking a different version for every customer.",
    capabilities: [
      [
        "Tenant separation",
        "Scope access and data to the current organization.",
      ],
      [
        "Plan controls",
        "Translate subscriptions into explicit feature permissions.",
      ],
      [
        "Self-service setup",
        "Let administrators invite members and assign roles.",
      ],
    ],
    process: [
      "Map account boundaries",
      "Test access across two sample tenants",
      "Rehearse upgrades and cancellations",
    ],
    uses: [
      "A training provider opens a workspace for each school.",
      "A reporting product limits exports by subscription.",
    ],
    technology: [
      "Isolation strategy",
      "Compare shared storage with separate databases against recovery, access and operating requirements.",
    ],
    example:
      "A tenant downgrades its plan. Existing reports remain readable while the system blocks new scheduled exports.",
    faq: [
      [
        "Can one user join several organizations?",
        "Yes. Model membership independently from identity and check the active organization on every request.",
      ],
      [
        "When should billing be connected?",
        "First define trial, renewal, cancellation and grace-period behavior. Then map payment events to those states.",
      ],
    ],
    solution: "saas-platforms",
    industry: "technology-saas",
    related: "cybersecurity",
    cta: "Plan your next tenant onboarding.",
    diagram: ["workflow", "Account", "Workspace", "Access"],
  },
  "ecommerce-development": {
    description:
      "Connect storefront, checkout, inventory and returns so customers and operations teams can follow the same order through every change.",
    outcome: "Keep inventory and payment in step",
    problem: "A paid order has no stock behind it",
    context:
      "The storefront accepts payment while another channel sells the last item. Support has to reconstruct the sequence across several tools.",
    capabilities: [
      ["Stock reservation", "Hold items for a defined checkout window."],
      ["Payment reconciliation", "Match payment events with order states."],
      [
        "Returns and refunds",
        "Track partial credits against individual items.",
      ],
    ],
    process: [
      "Map order states",
      "Test a failed payment and a retry",
      "Reconcile stock after a partial return",
    ],
    uses: [
      "A marketplace divides a basket among sellers.",
      "A retailer accepts online returns in store.",
    ],
    technology: [
      "Order events",
      "Treat duplicate payment notifications as expected input. Store the provider reference before applying a state change.",
    ],
    example:
      "A payment confirmation arrives twice. The second event finds the existing order and leaves the shipment count unchanged.",
    faq: [
      [
        "Can we retain our payment provider?",
        "Check its support for your currencies, capture model, refunds and event notifications before deciding.",
      ],
      [
        "How should guest checkout work?",
        "Issue a secure order reference and offer account linking after purchase without requiring registration up front.",
      ],
    ],
    solution: "ecommerce-marketplaces",
    industry: "retail-ecommerce",
    related: "web-development",
    cta: "Trace an order with us.",
    diagram: ["workflow", "Basket", "Payment", "Dispatch"],
  },
  "software-modernization": {
    description:
      "Modernize a live platform in controlled steps. Isolate fragile dependencies, preserve business rules and plan a reversible transition.",
    outcome: "Replace one dependency at a time",
    problem: "Nobody wants to touch the old code",
    context:
      "A pricing change affects an overnight export that nobody knew was still in use. A rewrite risks losing the same hidden behavior.",
    capabilities: [
      ["Dependency mapping", "Identify readers, writers and scheduled jobs."],
      ["Behavior checks", "Turn existing edge cases into repeatable tests."],
      [
        "Incremental migration",
        "Move a bounded workflow behind a stable interface.",
      ],
    ],
    process: [
      "Capture production behavior",
      "Compare parallel outputs",
      "Switch one workflow with a rollback path",
    ],
    uses: [
      "A distributor replaces a batch inventory feed.",
      "A finance team moves reconciliation out of a legacy desktop tool.",
    ],
    technology: [
      "Compatibility boundaries",
      "Keep old consumers working while the new interface evolves. Compare both versions against the same input.",
    ],
    example:
      "A replacement invoice calculator runs in shadow mode. Differences in rounding are reviewed before the new result reaches customers.",
    faq: [
      [
        "Is a full rewrite necessary?",
        "Only consider it after comparing the cost of isolating risky modules with rebuilding and validating their behavior.",
      ],
      [
        "How do we decide what moves first?",
        "Choose an area with recurring change requests, measurable output and a boundary that can be reversed.",
      ],
    ],
    solution: "enterprise-management-systems",
    industry: "fintech",
    related: "software-quality-assurance",
    cta: "Choose the first system boundary to change.",
    diagram: ["layers", "Legacy", "Adapter", "New service"],
  },
  "ai-machine-learning": {
    description:
      "Evaluate whether a prediction can improve an operational decision. Compare model performance with current rules and track costly errors.",
    outcome: "Measure the cost of a missed prediction",
    problem: "A good average hides expensive mistakes",
    context:
      "A forecast looks accurate overall but misses the products that run out most often. The team needs to know where a prediction changes what it should do.",
    capabilities: [
      ["Baseline analysis", "Compare a model with the current decision rule."],
      [
        "Feature preparation",
        "Use only information available at prediction time.",
      ],
      ["Monitoring", "Track errors across meaningful groups and time periods."],
    ],
    process: [
      "Define the cost of a wrong answer",
      "Test against unseen periods",
      "Review drift with the decision owner",
    ],
    uses: [
      "A buyer prioritizes stock replenishment.",
      "A support lead estimates the next shift’s workload.",
    ],
    technology: [
      "Evaluation design",
      "Split historical data along the same time boundaries the live system will face. Check rare events separately.",
    ],
    example:
      "A demand forecast is compared with last week’s sales. Buyers review the products where the two would lead to different orders.",
    faq: [
      [
        "How much historical data is enough?",
        "It depends on seasonality, frequency and the event you want to predict. Inspect coverage before selecting a model.",
      ],
      [
        "When should a model be retrained?",
        "Investigate a sustained change in input patterns or decision quality first. A broken data feed needs repair, not retraining.",
      ],
    ],
    solution: "business-intelligence",
    industry: "retail-ecommerce",
    related: "data-engineering-analytics",
    cta: "Choose a decision worth predicting.",
    diagram: ["layers", "History", "Forecast", "Review"],
  },
  "generative-ai": {
    description:
      "Build document search, drafting and summarization tools around approved sources, verifiable citations and human review.",
    outcome: "Make every answer easier to check",
    problem: "A fluent answer can still be wrong",
    context:
      "An assistant quotes an outdated policy with confidence. Staff need to see which edition supports the answer and when to escalate.",
    capabilities: [
      [
        "Source selection",
        "Retrieve documents the reader is allowed to access.",
      ],
      ["Grounded drafts", "Link material statements to source passages."],
      ["Response evaluation", "Test ambiguous questions and missing evidence."],
    ],
    process: [
      "Collect representative questions",
      "Compare answers with expert references",
      "Review unsupported claims before rollout",
    ],
    uses: [
      "A help desk drafts replies from product manuals.",
      "A policy team compares revisions across documents.",
    ],
    technology: [
      "Retrieval boundaries",
      "Apply permissions before retrieval and retain document versions alongside the generated text.",
    ],
    example:
      "A policy assistant finds two conflicting clauses. It presents the passages side by side and sends the question for review.",
    faq: [
      [
        "Do we need to train a model on our documents?",
        "Start by testing retrieval from approved documents. Fine-tuning serves a different purpose and may be unnecessary.",
      ],
      [
        "What if there is no reliable source?",
        "Define a refusal or escalation path and test it with questions the collection cannot answer.",
      ],
    ],
    solution: "ai-business-automation",
    industry: "professional-services",
    related: "ai-agents-automation",
    cta: "Bring a question your team answers often.",
    diagram: ["workflow", "Sources", "Draft", "Citations"],
  },
  "ai-agents-automation": {
    description:
      "Coordinate repeatable work across tools with bounded AI actions, explicit approvals and recovery when a step fails.",
    outcome: "Keep people in control of automated actions",
    problem: "A request gets stuck between tools",
    context:
      "A coordinator reads an email, checks an account and copies the result into a queue. One missing field can send the whole request back to the beginning.",
    capabilities: [
      ["Intake routing", "Classify incoming work and request missing details."],
      ["Action controls", "Limit what each automated step can change."],
      [
        "Recovery queues",
        "Resume interrupted runs without repeating completed actions.",
      ],
    ],
    process: [
      "Map the manual handoffs",
      "Simulate ambiguous and denied actions",
      "Introduce approved actions one at a time",
    ],
    uses: [
      "An operations team routes supplier requests.",
      "A support desk prepares a refund for approval.",
    ],
    technology: [
      "Tool permissions",
      "Keep read access separate from authority to write. Require explicit confirmation for consequential actions.",
    ],
    example:
      "An agent prepares a refund but cannot issue it. An authorized reviewer checks the amount and submits the transaction.",
    faq: [
      [
        "When is ordinary automation enough?",
        "Use a deterministic workflow for stable inputs and clear rules. Reserve interpretation for steps that actually need it.",
      ],
      [
        "Can a person take over midway?",
        "Store the current step, evidence and pending action so a reviewer can resume the request without starting again.",
      ],
    ],
    solution: "ai-business-automation",
    industry: "professional-services",
    related: "generative-ai",
    cta: "Pick a handoff to automate.",
    diagram: ["workflow", "Request", "Checks", "Approval"],
  },
  "data-engineering-analytics": {
    description:
      "Build dependable data pipelines and reporting definitions so teams can trace a number back to the events that produced it.",
    outcome: "Explain how a figure was calculated",
    problem: "Two reports disagree on revenue",
    context:
      "Finance counts paid invoices while sales counts signed deals. Both charts say revenue, and neither explains the difference.",
    capabilities: [
      ["Source mapping", "Identify system owners and refresh schedules."],
      [
        "Metric definitions",
        "Record exclusions, time zones and aggregation rules.",
      ],
      ["Quality checks", "Detect missing rows and unexpected changes."],
    ],
    process: [
      "Reconcile a disputed figure",
      "Build a traceable transformation",
      "Test late and corrected records",
    ],
    uses: [
      "A retailer tracks refunds by sales channel.",
      "A logistics team compares promised and actual delivery times.",
    ],
    technology: [
      "Data contracts",
      "Specify required fields, acceptable delays and the response to a source change before scheduling a pipeline.",
    ],
    example:
      "A late refund updates the original sales period. The report shows when the adjustment arrived and which figure changed.",
    faq: [
      [
        "Should we start with a warehouse or a dashboard?",
        "Start with one decision and its sources. Storage choices follow the volume, history and access patterns you need.",
      ],
      [
        "Can we keep our reporting tools?",
        "Check whether they can read the governed model, honor permissions and show the last refresh clearly.",
      ],
    ],
    solution: "business-intelligence",
    industry: "fintech",
    related: "ai-machine-learning",
    cta: "Bring two reports that disagree.",
    diagram: ["layers", "Events", "Model", "Report"],
  },
  "cloud-devops": {
    description:
      "Make releases, infrastructure changes and incident recovery repeatable across development and production environments.",
    outcome: "Make a deployment repeatable",
    problem: "A release depends on one person’s laptop",
    context:
      "The production configuration differs from staging. Nobody is sure which manual steps made the last deployment work.",
    capabilities: [
      [
        "Environment setup",
        "Record infrastructure changes in version control.",
      ],
      ["Release automation", "Promote a tested build through defined checks."],
      [
        "Operational visibility",
        "Connect alerts to service behavior and recovery instructions.",
      ],
    ],
    process: [
      "Trace a recent deployment",
      "Rebuild a test environment",
      "Practice rollback and recovery",
    ],
    uses: [
      "A SaaS team introduces staged releases.",
      "A booking platform prepares for seasonal demand.",
    ],
    technology: [
      "Release boundaries",
      "Separate deployment from feature activation so a risky change can be disabled without rebuilding the application.",
    ],
    example:
      "A release reaches a small traffic segment. A rise in failed bookings pauses expansion while the team restores the previous build.",
    faq: [
      [
        "Do we have to move cloud providers?",
        "No. Review current costs, reliability needs and operational constraints before considering a move.",
      ],
      [
        "What should trigger an alert?",
        "Start with symptoms users would notice, such as failed transactions or excessive waiting, and assign an owner.",
      ],
    ],
    solution: "saas-platforms",
    industry: "technology-saas",
    related: "software-quality-assurance",
    cta: "Review a deployment that felt risky.",
    diagram: ["layers", "Build", "Stage", "Deploy"],
  },
  cybersecurity: {
    description:
      "Protect sensitive business workflows with clearer access boundaries, accountable reviews and practical incident readiness.",
    outcome: "Keep access aligned with responsibility",
    problem: "Old permissions outlive new roles",
    context:
      "A colleague changes departments but keeps access to customer exports. No one can explain which manager still owns that approval.",
    capabilities: [
      [
        "Access reviews",
        "Connect each permission to a business responsibility.",
      ],
      ["Data handling", "Map sensitive records and retention decisions."],
      [
        "Incident readiness",
        "Agree who investigates and who can restrict access.",
      ],
    ],
    process: [
      "Identify critical business assets",
      "Review access with system owners",
      "Rehearse a response with sample records",
    ],
    uses: [
      "A finance team separates preparation from approval.",
      "A portal limits partner access to assigned accounts.",
    ],
    technology: [
      "Identity lifecycle",
      "Connect role changes and offboarding to access reviews. Keep evidence of decisions without collecting unnecessary personal data.",
    ],
    example:
      "A contractor’s assignment ends. The account owner reviews shared resources, transfers outstanding tasks and confirms access removal.",
    faq: [
      [
        "Where should a small team start?",
        "Prioritize the systems that hold customer records, control payments or manage administrative access.",
      ],
      [
        "Does a review establish compliance?",
        "A review can identify gaps and collect evidence. Formal certification depends on the applicable framework and authorized assessment.",
      ],
    ],
    solution: "customer-employee-portals",
    industry: "fintech",
    related: "cloud-devops",
    cta: "Identify the access decision that matters.",
    diagram: ["layers", "Identity", "Role", "Resource"],
  },
  "it-consulting": {
    description:
      "Compare technology choices before committing budget. Connect business constraints to architecture options and a practical decision record.",
    outcome: "Compare options against the same constraints",
    problem: "The team has options but no decision criteria",
    context:
      "One group wants a new platform. Another wants to extend the current system. The proposals assume different migration costs and support responsibilities.",
    capabilities: [
      [
        "Current-state review",
        "Document constraints and operational ownership.",
      ],
      ["Option comparison", "Evaluate cost drivers and reversibility."],
      ["Technical roadmap", "Sequence decisions around dependencies and risk."],
    ],
    process: [
      "Interview decision owners",
      "Test the most uncertain assumption",
      "Record trade-offs and next steps",
    ],
    uses: [
      "A growing company compares buying and building a portal.",
      "A product team evaluates a legacy integration.",
    ],
    technology: [
      "Decision records",
      "Document why an option fits today, what it costs to reverse and which future change should trigger a review.",
    ],
    example:
      "A team tests a vendor API against a difficult approval exception before committing to a procurement decision.",
    faq: [
      [
        "Can we bring an existing proposal?",
        "Yes. Include the assumptions behind it, constraints on delivery and the decisions still open for review.",
      ],
      [
        "What should a roadmap contain?",
        "Each step should identify the decision, dependency, owner and evidence needed to continue.",
      ],
    ],
    solution: "enterprise-management-systems",
    industry: "professional-services",
    related: "software-modernization",
    cta: "Bring a technical decision you need to make.",
    diagram: ["workflow", "Options", "Evidence", "Decision"],
  },
  "software-quality-assurance": {
    description:
      "Focus testing on the customer journeys and integration failures that carry the greatest release risk.",
    outcome: "Catch failures that cross system boundaries",
    problem: "The test suite passes while checkout fails",
    context:
      "Individual components work in isolation. A delayed payment callback still leaves customers facing a blank confirmation page.",
    capabilities: [
      ["Risk mapping", "Rank failures by customer impact and likelihood."],
      ["Automated checks", "Repeat stable scenarios at the right test level."],
      [
        "Exploratory testing",
        "Investigate edge cases across devices and states.",
      ],
    ],
    process: [
      "Reproduce a real failure",
      "Choose the smallest useful regression test",
      "Review release evidence with the team",
    ],
    uses: [
      "A checkout handles delayed payment confirmation.",
      "A scheduling product tests overlapping reservations.",
    ],
    technology: [
      "Test data",
      "Use representative fixtures and isolate dependencies so a failing test points to a reproducible condition.",
    ],
    example:
      "A booking test sends two requests for the same slot. Only one reservation should be confirmed and the other user should see alternatives.",
    faq: [
      [
        "Should every test be automated?",
        "Automate repeatable checks with clear expected results. Keep room for human exploration of new or changing interactions.",
      ],
      [
        "How do we handle flaky tests?",
        "Record the conditions, isolate shared state and assign ownership before relying on a test as a release gate.",
      ],
    ],
    solution: "appointment-reservation-systems",
    industry: "travel-hospitality",
    related: "cloud-devops",
    cta: "Choose the journey your release must protect.",
    diagram: ["workflow", "Risk", "Test", "Release"],
  },
  "ui-ux-design": {
    description:
      "Design product journeys around the choices people need to make. Test navigation, forms and recovery paths before committing to a build.",
    outcome: "Make the next action clear",
    problem: "Users hesitate at the last step",
    context:
      "An application asks for a commitment before showing the total cost. People leave to look for information the interface should have provided.",
    capabilities: [
      ["Journey research", "Observe how people approach a task."],
      [
        "Interaction design",
        "Prototype decisions, errors and recovery states.",
      ],
      [
        "Design systems",
        "Document reusable patterns for consistent implementation.",
      ],
    ],
    process: [
      "Observe a complete task",
      "Test alternative paths",
      "Review the implemented flow with users",
    ],
    uses: [
      "A patient chooses a suitable appointment slot.",
      "An administrator assigns permissions to a new colleague.",
    ],
    technology: [
      "Interaction states",
      "Specify focus order, keyboard actions, loading states and errors alongside the happy path.",
    ],
    example:
      "A scheduling prototype shows the selected time zone before confirmation and offers a direct route back to edit the slot.",
    faq: [
      [
        "Can we improve one flow without redesigning the product?",
        "Yes. Start with the affected task and identify which shared patterns constrain a local change.",
      ],
      [
        "When should developers join the design review?",
        "Bring them in before the prototype is settled so data availability and edge cases influence the interaction.",
      ],
    ],
    solution: "appointment-reservation-systems",
    industry: "healthcare",
    related: "web-development",
    cta: "Show us where users hesitate.",
    diagram: ["interface", "Explore", "Choose", "Confirm"],
  },
  "branding-design": {
    description:
      "Give product and marketing teams a coherent visual identity with practical rules for type, color, imagery and everyday assets.",
    outcome: "Keep the identity recognizable at every size",
    problem: "Every channel looks like a different company",
    context:
      "A launch brings together slides, product screens and a landing page. Each uses a different mark and a different visual hierarchy.",
    capabilities: [
      [
        "Identity direction",
        "Define the visual characteristics the brand should communicate.",
      ],
      ["Graphic systems", "Set rules for typography, spacing and imagery."],
      [
        "Asset preparation",
        "Organize exports around the channels that use them.",
      ],
    ],
    process: [
      "Audit existing touchpoints",
      "Compare directions in real layouts",
      "Test handoff with a repeatable template",
    ],
    uses: [
      "A product team aligns onboarding with its website.",
      "A campaign team adapts one identity across placements.",
    ],
    technology: [
      "Asset formats",
      "Choose scalable artwork for marks and size raster imagery for each destination. Record usage rights with the approved files.",
    ],
    example:
      "A compact lockup is tested in a mobile header, a proposal cover and a monochrome printout before its minimum size is documented.",
    faq: [
      [
        "Can we retain the current logo?",
        "Yes. An identity refresh can preserve the mark while improving the system around it.",
      ],
      [
        "Which formats should we request?",
        "List your publishing tools and placements. Include editable masters, scalable assets and sized exports where needed.",
      ],
    ],
    solution: "customer-employee-portals",
    industry: "media-entertainment",
    related: "ui-ux-design",
    cta: "Bring the places your brand needs to work.",
    diagram: ["interface", "Identity", "System", "Assets"],
  },
  "game-development": {
    description:
      "Take an interactive idea from a playable core loop to tested controls, progression and performance on the intended devices.",
    outcome: "Make the first minute playable",
    problem: "The concept reads well but feels slow to play",
    context:
      "Players finish the tutorial without understanding what to try next. More content will not resolve unclear feedback in the first minute.",
    capabilities: [
      ["Playable prototypes", "Test the central action and reward."],
      ["Progression design", "Balance challenge, feedback and pacing."],
      ["Device testing", "Check controls and performance on target hardware."],
    ],
    process: [
      "Define the core player action",
      "Observe unprompted play sessions",
      "Tune pacing and profile device load",
    ],
    uses: [
      "A learning game gives immediate feedback on practice tasks.",
      "A puzzle game introduces one mechanic at a time.",
    ],
    technology: [
      "Runtime constraints",
      "Choose a rendering approach after testing scene complexity, input latency and memory on representative devices.",
    ],
    example:
      "A tutorial introduces a single movement mechanic. A playtest records where players pause before adding another instruction.",
    faq: [
      [
        "Should we build levels before testing the mechanic?",
        "Start with a small playable scene. Observe whether people understand the objective and want to repeat the action.",
      ],
      [
        "How do we pick a target platform?",
        "Consider where the audience plays, how long sessions last and whether the controls need touch, keyboard or a controller.",
      ],
    ],
    solution: "learning-management-systems",
    industry: "media-entertainment",
    related: "ui-ux-design",
    cta: "Describe the first minute of play.",
    diagram: ["interface", "Input", "Action", "Reward"],
  },
  "engineering-teams": {
    description:
      "Compare dedicated development teams and staff augmentation. Decide who directs day-to-day work, reviews changes and owns delivery.",
    outcome: "Give every change a clear owner",
    problem: "Extra capacity creates more coordination",
    context:
      "A new engineer has access to the backlog but no clear reviewer. A second team starts work on the same integration without a shared decision owner.",
    capabilities: [
      [
        "Dedicated teams",
        "Give a team a bounded product area and release responsibility.",
      ],
      [
        "Staff augmentation",
        "Place a specialist inside your existing planning and review process.",
      ],
      [
        "Knowledge transfer",
        "Keep decisions and operational notes with the product team.",
      ],
    ],
    process: [
      "Map ownership and skill gaps",
      "Agree review and escalation paths",
      "Revisit the split after a release",
    ],
    uses: [
      "A dedicated team takes on a new customer portal.",
      "An embedded engineer supports an existing migration team.",
    ],
    technology: [
      "Working agreements",
      "Define repository access, review rules, handover expectations and who can authorize a production release.",
    ],
    example:
      "An embedded developer submits a change through the client’s review queue. A dedicated team instead owns a release checklist for its assigned module.",
    faq: [
      [
        "Which model fits an existing engineering manager?",
        "Staff augmentation fits if the manager can direct the additional contributors. A dedicated team fits a separate stream with agreed outcomes.",
      ],
      [
        "How do we avoid losing knowledge at handover?",
        "Keep technical decisions, runbooks and review history in the client’s working tools and rehearse ownership transfer.",
      ],
    ],
    solution: "saas-platforms",
    industry: "technology-saas",
    related: "it-consulting",
    cta: "Map the gap in your engineering team.",
    diagram: ["workflow", "Scope", "Team", "Release"],
  },
  "digital-marketing": {
    description:
      "Connect search engine optimization and digital marketing to the actions that matter after a visit, from a qualified enquiry to a completed order.",
    outcome: "Connect search intent to qualified demand",
    problem: "Traffic rises while enquiries stay flat",
    context:
      "A campaign brings people to a broad category page. Their specific question goes unanswered and the next step is buried below unrelated offers.",
    capabilities: [
      [
        "Search engine optimization",
        "Match search intent to useful, discoverable pages.",
      ],
      [
        "Campaign planning",
        "Connect each audience and message to a relevant landing page.",
      ],
      ["Measurement", "Distinguish a visit from a qualified action."],
    ],
    process: [
      "Map intent to landing pages",
      "Check tracking against actual submissions",
      "Compare enquiry quality across channels",
    ],
    uses: [
      "A retailer helps shoppers find compatible accessories.",
      "A consultancy routes service enquiries to the right team.",
    ],
    technology: [
      "Measurement boundaries",
      "Define conversion events, consent requirements and reporting ownership before comparing channels.",
    ],
    example:
      "A campaign report separates form starts from completed enquiries and checks the latter against accepted records in the sales system.",
    faq: [
      [
        "Should we start with SEO or a campaign?",
        "Use search research to understand existing demand. A campaign can test a specific message when there is a clear audience and budget.",
      ],
      [
        "Can rankings or lead volumes be guaranteed?",
        "No. Competition, demand and platform changes affect both. Agree on measurable actions and how to interpret changes.",
      ],
    ],
    solution: "ecommerce-marketplaces",
    industry: "retail-ecommerce",
    related: "branding-design",
    cta: "Trace the path from search to enquiry.",
    diagram: ["interface", "Search", "Visit", "Enquiry"],
  },
};

function destination(items: NavItem[], href: string) {
  const match = items.find((item) => item.href === href);
  if (!match) throw new Error(`Unknown service reference: ${href}`);
  return match;
}

export const servicePages = new Map(
  serviceCategories.flatMap(({ label: category, items }) =>
    [...new Set(items.map((item) => item.href))].map((href) => {
      const slug = href.slice("/services/".length);
      const narrative = narratives[slug];
      if (!narrative) throw new Error(`No content for ${slug}`);
      const title = items
        .filter((item) => item.href === href)
        .map((item) => item.label)
        .join(" & ");
      return [
        slug,
        {
          ...narrative,
          category,
          href,
          title,
          solution: destination(solutions, "/solutions/" + narrative.solution),
          industry: destination(
            industries,
            "/industries/" + narrative.industry,
          ),
          related: destination(services, "/services/" + narrative.related),
        },
      ] as const;
    }),
  ),
);
export type ServicePageData = NonNullable<ReturnType<typeof servicePages.get>>;
export type ServiceProps = { service: ServicePageData };
