import type { ServiceNarrative } from "../types";

export const narrative = {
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
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "E-commerce development",
    emphasis: "beyond the storefront.",
    image: { src: "/services/ecommerce-development/hero.webp", alt: "Illustrative retail storefront and mobile checkout with packaged products ready for fulfillment." },
    primary: "Plan your commerce project", secondary: "Explore commerce capabilities",
    sections: [["Commerce models", "capabilities"], ["Order journey", "order"], ["Launch readiness", "launch"], ["FAQs", "faq"]],
  },
  description: "Connect product discovery, checkout, inventory, fulfillment and returns into a commerce experience customers understand and your operations team can manage.",
  metadata: { title: "E-commerce Development Services", description: "Plan e-commerce website development, B2B commerce, marketplaces, checkout, inventory, fulfillment and platform migrations with CubixByte." },
  cta: "Give every purchase a clear path from browse to delivery.", action: "Plan your commerce project",
  closing: { description: "Tell us what you sell, how orders move through your business and what customers expect." },
} satisfies import("../types").ServiceExperience;

export const commerceModels = [
  { title: "Direct-to-consumer retail", detail: "Product discovery, merchandising, mobile checkout, customer accounts and returns.", decision: "Choose for a single merchant selling directly to customers." },
  { title: "B2B commerce", detail: "Company accounts, quantity pricing, quotes, purchasing roles and order approvals.", decision: "Choose when buying involves a business relationship or approval." },
  { title: "Multi-vendor marketplaces", detail: "Seller onboarding, divided baskets, payouts, disputes and fulfillment responsibilities.", decision: "Choose when multiple sellers share a customer's buying experience." },
] as const;
export const purchaseJourney = [
  ["Discover", "Search, filters, accurate product details and readable product pages."],
  ["Decide", "Stock availability, variant selection, delivery options and clear pricing."],
  ["Purchase", "Accessible checkout, payment handling, order acknowledgment and retry recovery."],
  ["Receive", "Fulfillment, tracking, support, returns and reconciled refunds."],
] as const;
export const commerceStages = [
  { name: "Basket", stock: "1 available · 1 held", payment: "Not paid", fulfillment: "Not released", detail: "The item is held for an agreed window while checkout completes. An expired hold returns to available stock." },
  { name: "Payment", stock: "1 remaining · 1 allocated", payment: "Confirmed", fulfillment: "Ready to pick", detail: "The accepted payment event changes the order once. A duplicate event must not create another shipment." },
  { name: "Fulfillment", stock: "1 remaining", payment: "Confirmed", fulfillment: "Dispatched", detail: "The allocated item moves to shipment; the customer receives the order reference and tracking status." },
  { name: "Return", stock: "1 remaining · 1 under review", payment: "Refund under review", fulfillment: "Return received", detail: "The returned item is inspected before stock is made available. The refund is reconciled against the original payment." },
] as const;
export const commerceApproaches = [
  ["Managed commerce platform", "Evaluate platform-native catalog, payments, shipping and extension fit before custom development. Useful when the platform covers the operating model."],
  ["Headless storefront", "Keep a commerce backend while building a distinct frontend. Budget for API contracts, preview, deployment and additional operational ownership."],
  ["Custom or hybrid marketplace", "Design specialized seller, pricing or order rules where established components cannot meet the requirement. Validate operational complexity and costs early."],
] as const;
export const commerceLaunch = [
  ["Catalog & migration", "Validate SKU mapping, pricing, product variants, existing URLs, redirects and inventory imports."],
  ["Checkout & operations", "Exercise declined payments, expiry, duplicate notifications, partial fulfillment and refunds in a test environment."],
  ["Accessibility & speed", "Check keyboard checkout, clear errors, responsive product pages, image budgets and page responsiveness."],
  ["Measurement & handover", "Agree event definitions, order reconciliation, access, monitoring and responsibility for incidents."],
] as const;
export const commerceFaq: [string,string][] = [
  ["Do we need custom commerce software or a platform?", "Compare your catalog, pricing, checkout, fulfillment and integration requirements with established platforms. Custom development is useful where those requirements cannot be supported well through native features or extensions."],
  ["Can we keep our existing payment provider?", "Check provider support for the target markets, currencies, payment methods, captures, refunds and webhooks. We scope integration and testing rather than assuming provider availability."],
  ["Can inventory sync across stores and warehouses?", "Yes, subject to system access and supported integrations. Define which system owns inventory, how reservation works and how conflicting updates are reconciled."],
  ["How do you handle peak demand?", "Plan around expected usage, load-test critical paths, protect inventory and payment integrity, and decide how to handle timeouts and partial failures."],
  ["Can we migrate without losing existing search traffic?", "We scope product and category URL mapping, permanent redirects, canonical metadata and post-launch monitoring. Search performance cannot be guaranteed."],
  ["What about returns and partial refunds?", "Define item-level return eligibility, inspection, restocking and refund approvals. Validate how provider events, accounting and customer updates stay consistent."],
];
