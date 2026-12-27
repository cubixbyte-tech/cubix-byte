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

export const industryOpportunities = {
  title: "Different markets. Three familiar kinds of work.",
  intro: "Start with the business problem, not the technology. These paths help identify the software, people and information that need to work together, before a scope or platform is selected.",
  paths: [
    { title: "Make a customer promise reliable", description: "Retail, hospitality and property businesses rely on accurate availability, understandable conditions and timely updates. Start by identifying the point where a customer decision becomes an operational commitment.", image: "/industries/travel-hospitality.webp", alt: "A traveler speaking to a hotel receptionist", label: "Explore travel & hospitality", href: "/industries/travel-hospitality" },
    { title: "Keep operational work connected", description: "Care teams, dispatchers and professional services teams make decisions across roles and systems. Determine the primary record, what each colleague needs to see and who is responsible when work is delayed.", image: "/industries/retail-ecommerce.webp", alt: "A retail operations team checking stock in a fulfillment environment", label: "Explore retail & e-commerce", href: "/industries/retail-ecommerce" },
    { title: "Build products around changing demands", description: "Media, learning and SaaS products need to evolve without losing their content, access and data boundaries. Identify how audiences engage, which systems own information and how the product will be operated after launch.", image: "/industries/media-entertainment.webp", alt: "A media production team reviewing footage", label: "Explore media & entertainment", href: "/industries/media-entertainment" }
  ],
  next: "Already know the kind of system you need? Browse Solutions. If the problem is a particular engineering capability, Services is the better starting point."
};
