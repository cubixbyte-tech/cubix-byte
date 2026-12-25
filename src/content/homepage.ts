export const collaborations = [
  "Taskly",
  "Unblok",
  "Seyloq",
  "Relevyn",
  "Keza Logistics",
  "Lumumba Logistics",
] as const;

export const homeCta = {
  eyebrow: "Start with the real challenge",
  title: "What would you change if your systems could keep up?",
  description:
    "Bring us the complexity. We’ll help you find the shape of what comes next.",
  primaryAction: { label: "Start a project", href: "/contact" },
  secondaryAction: { label: "Explore our services", href: "/services" },
};

export const capabilities: Record<string, string> = {
  "Software Engineering":
    "When a change to pricing touches five systems, give those rules one home and connect the products that depend on them.",
  "AI & Automation":
    "Turn incoming documents into structured requests. Route uncertain details to a person before they reach a customer record.",
  "Cloud, Security & Strategy":
    "Before opening a platform to partners, decide which data each can see, how access ends and how to recover from failure.",
  "Product & Experience":
    "When customers call to finish a task they started online, trace the point of confusion and redesign that decision.",
  "Engineering Delivery":
    "Give a stalled product initiative a dedicated team with clear ownership of releases, testing and handover.",
  "Digital Growth":
    "Connect the questions buyers search for to useful landing pages and follow the path from discovery to enquiry.",
};

export const pathways: Record<string, string> = {
  "/solutions/learning-management-systems":
    "Suggest the next lesson from a learner’s answers and give instructors a way to review the recommendation.",
  "/solutions/saas-platforms":
    "Onboard each organisation with its own workspace, permissions and subscription rules.",
  "/solutions/ai-business-automation":
    "Read a purchase order, match it to a supplier and flag discrepancies before approval.",
  "/solutions/ecommerce-marketplaces":
    "Split a mixed basket into seller orders while keeping one tracking view for the buyer.",
  "/solutions/crm-business-management":
    "Carry a customer’s agreed scope from the sales conversation into the delivery team’s queue.",
  "/solutions/business-intelligence":
    "Let a manager trace a change in margin back to the orders and costs behind it.",
};

export const contexts: Record<string, string> = {
  "/industries/healthcare":
    "A rescheduled visit needs to reach the patient, the clinician and the front desk.",
  "/industries/fintech":
    "A disputed transaction needs a history that a reviewer can reconstruct.",
  "/industries/retail-ecommerce":
    "A store sale changes what an online shopper can reserve.",
  "/industries/education":
    "A learner moving between courses needs to keep credit for completed work.",
  "/industries/travel-hospitality":
    "A changed itinerary can affect several suppliers with different cancellation rules.",
  "/industries/logistics":
    "A missed collection changes the route and the arrival estimate a customer sees.",
  "/industries/real-estate":
    "A signed lease should take a listing out of circulation across channels.",
  "/industries/technology-saas":
    "An enterprise administrator needs control over who can invite external guests.",
  "/industries/professional-services":
    "A scope change needs client approval before it becomes billable work.",
  "/industries/media-entertainment":
    "A licence expiry can change where a title is available overnight.",
};

export const stages = [
  [
    "Understand the opportunity",
    "Walk through a real transaction with the people doing the work. Agree on the decision that needs to change.",
  ],
  [
    "Shape the right system",
    "Test the riskiest assumption in a prototype. Define what the first release includes and where it connects.",
  ],
  [
    "Build with discipline",
    "Deliver a working path from start to finish. Review it with users and test what happens when a dependency fails.",
  ],
  [
    "Improve as the business evolves",
    "Use support questions and usage patterns to decide what to simplify, extend or retire next.",
  ],
];

export const principles = [
  [
    "Understand the system",
    "Follow the order across teams. Find out who can change it and which record each person trusts.",
  ],
  [
    "Shape the right intervention",
    "A shared rule for changes may solve more than a new portal. Decide what to keep before choosing what to build.",
  ],
  [
    "Engineer it to hold up",
    "Make the rule work even when two people edit at once or the warehouse connection drops.",
  ],
];
