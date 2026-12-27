import { industries } from "@/config/navigation";
import { getIndustryMetadata } from "./details";

const descriptions: Record<string, { question: string; description: string }> = {
  healthcare: { question: "Can the next care handoff be simpler?", description: "Connect scheduling, patient communication and operational information without losing sight of privacy and human review." },
  fintech: { question: "Can a financial decision be traced?", description: "Connect onboarding, transaction records, risk review and customer self-service with clear decision boundaries." },
  "retail-ecommerce": { question: "Where is the next order?", description: "Bring product information, availability, payment, fulfillment and returns into a consistent customer journey." },
  education: { question: "Is the right learning support reaching the learner?", description: "Connect learning delivery, participation, progress and instructor workflows with accessible experiences." },
  "travel-hospitality": { question: "Can a change in plans stay manageable?", description: "Design availability, booking, itinerary changes and guest communication around the same reservation." },
  logistics: { question: "What happens when the delivery plan changes?", description: "Connect dispatch, driver updates, shipment status and exception handling around a shared operational record." },
  "real-estate": { question: "Can the property journey stay connected?", description: "Organize listings, enquiries, scheduling and transaction workflows from discovery through handover." },
  "technology-saas": { question: "Can the product grow without multiplying complexity?", description: "Build for evolving permissions, tenant isolation, integrations, subscription lifecycle and reliable releases." },
  "professional-services": { question: "Can delivery stay visible from scope to invoice?", description: "Connect client intake, approvals, document workflows, resource allocation and project visibility." },
  "media-entertainment": { question: "Can content move from creation to audience?", description: "Design publishing, rights-aware workflows, distribution and audience experiences around editorial control." },
};

export const industryDirectory = industries.map((item) => {
  const slug = item.href.split("/").at(-1)!;
  return { ...item, slug, ...descriptions[slug], ready: Boolean(getIndustryMetadata(slug)) };
});

export const industriesCta = {
  eyebrow: "Work within your reality",
  title: "Tell us where the work gets difficult.",
  description: "Start with a workflow, a customer journey or a system that no longer fits your business.",
  primaryAction: { label: "Start a Project", href: "/start-a-project" },
  secondaryAction: { label: "Request a Private Consultation", href: "/contact" },
};
