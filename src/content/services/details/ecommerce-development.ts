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
