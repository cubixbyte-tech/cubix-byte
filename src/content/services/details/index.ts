import { narrative as searchEngineOptimization, experience as searchEngineOptimizationExperience } from "./search-engine-optimization";
import { narrative as staffAugmentation, experience as staffAugmentationExperience } from "./staff-augmentation";
import { industries, solutions, type NavItem } from "@/config/navigation";
import { getServiceRoute, type ServiceRoute, type ServiceSlug } from "../registry";
import type { ServiceNarrative, ServiceExperience, Pilot } from "../types";
import { narrative as aiAgentsAutomation, experience as aiAgentsAutomationExperience } from "./ai-agents-automation";
import { narrative as aiMachineLearning, experience as aiMachineLearningExperience } from "./ai-machine-learning";
import { narrative as brandingDesign, experience as brandingDesignExperience } from "./branding-design";
import { narrative as businessCommunicationVoip, experience as businessCommunicationVoipExperience } from "./business-communication-voip";
import { narrative as cloudDevops, experience as cloudDevopsExperience } from "./cloud-devops";
import { narrative as customSoftwareDevelopment, experience as customSoftwareDevelopmentExperience } from "./custom-software-development";
import { narrative as customerSupportOutsourcing, experience as customerSupportOutsourcingExperience } from "./customer-support-outsourcing";
import { narrative as cybersecurity, experience as cybersecurityExperience } from "./cybersecurity";
import { narrative as dataEngineeringAnalytics, experience as dataEngineeringAnalyticsExperience } from "./data-engineering-analytics";
import { narrative as digitalMarketing, experience as digitalMarketingExperience } from "./digital-marketing";
import { narrative as ecommerceDevelopment, experience as ecommerceDevelopmentExperience } from "./ecommerce-development";
import { narrative as dedicatedDevelopmentTeams, experience as dedicatedDevelopmentTeamsExperience } from "./dedicated-development-teams";
import { narrative as gameDevelopment, experience as gameDevelopmentExperience } from "./game-development";
import { narrative as generativeAi, experience as generativeAiExperience } from "./generative-ai";
import { narrative as googleWorkspace, experience as googleWorkspaceExperience } from "./google-workspace";
import { narrative as itConsulting, experience as itConsultingExperience } from "./it-consulting";
import { narrative as itTechnicalSupport, experience as itTechnicalSupportExperience } from "./it-technical-support";
import { narrative as mobileAppDevelopment, experience as mobileAppDevelopmentExperience } from "./mobile-app-development";
import { narrative as saasDevelopment, experience as saasDevelopmentExperience } from "./saas-development";
import { narrative as softwareModernization, experience as softwareModernizationExperience } from "./software-modernization";
import { narrative as softwareQualityAssurance, experience as softwareQualityAssuranceExperience } from "./software-quality-assurance";
import { narrative as uiUxDesign, experience as uiUxDesignExperience } from "./ui-ux-design";
import { narrative as webDevelopment, experience as webDevelopmentExperience } from "./web-development";

// A missing (or extra) service content record fails TypeScript validation.
const narratives: Record<ServiceSlug, ServiceNarrative> = {
  "search-engine-optimization": searchEngineOptimization,
  "staff-augmentation": staffAugmentation,
  "ai-agents-automation": aiAgentsAutomation,
  "ai-machine-learning": aiMachineLearning,
  "branding-design": brandingDesign,
  "business-communication-voip": businessCommunicationVoip,
  "cloud-devops": cloudDevops,
  "custom-software-development": customSoftwareDevelopment,
  "customer-support-outsourcing": customerSupportOutsourcing,
  "cybersecurity": cybersecurity,
  "data-engineering-analytics": dataEngineeringAnalytics,
  "digital-marketing": digitalMarketing,
  "ecommerce-development": ecommerceDevelopment,
  "dedicated-development-teams": dedicatedDevelopmentTeams,
  "game-development": gameDevelopment,
  "generative-ai": generativeAi,
  "google-workspace": googleWorkspace,
  "it-consulting": itConsulting,
  "it-technical-support": itTechnicalSupport,
  "mobile-app-development": mobileAppDevelopment,
  "saas-development": saasDevelopment,
  "software-modernization": softwareModernization,
  "software-quality-assurance": softwareQualityAssurance,
  "ui-ux-design": uiUxDesign,
  "web-development": webDevelopment,
};

const experiences: Partial<Record<ServiceSlug, ServiceExperience | Pilot>> = {
  "search-engine-optimization": searchEngineOptimizationExperience,
  "staff-augmentation": staffAugmentationExperience,
  "it-technical-support": itTechnicalSupportExperience,
  "customer-support-outsourcing": customerSupportOutsourcingExperience,
  "google-workspace": googleWorkspaceExperience,
  "business-communication-voip": businessCommunicationVoipExperience,
  "digital-marketing": digitalMarketingExperience,
  "dedicated-development-teams": dedicatedDevelopmentTeamsExperience,
  "game-development": gameDevelopmentExperience,
  "branding-design": brandingDesignExperience,
  "ui-ux-design": uiUxDesignExperience,
  "custom-software-development": customSoftwareDevelopmentExperience,
  "ai-machine-learning": aiMachineLearningExperience,
  "ai-agents-automation": aiAgentsAutomationExperience,
  "generative-ai": generativeAiExperience,
  "data-engineering-analytics": dataEngineeringAnalyticsExperience,
  cybersecurity: cybersecurityExperience,
  "software-quality-assurance": softwareQualityAssuranceExperience,
  "it-consulting": itConsultingExperience,
  "cloud-devops": cloudDevopsExperience,
  "web-development": webDevelopmentExperience,
  "mobile-app-development": mobileAppDevelopmentExperience,
  "software-modernization": softwareModernizationExperience,
  "ecommerce-development": ecommerceDevelopmentExperience,
  "saas-development": saasDevelopmentExperience,
};

function destination(items: readonly NavItem[], href: string): NavItem {
  const match = items.find((item) => item.href === href);
  if (!match) throw new Error(`Unknown service reference: ${href}`);
  return match;
}

export type ServicePageData = Omit<ServiceNarrative, "solution" | "industry" | "related"> &
  ServiceRoute & { solution: NavItem; industry: NavItem; related: NavItem };
export type ServiceProps = { service: ServicePageData };

export function getServicePage(slug: string): ServicePageData | undefined {
  const route = getServiceRoute(slug);
  if (!route) return;
  const narrative = narratives[route.slug];
  const related = getServiceRoute(narrative.related);
  if (!related) throw new Error(`Unknown related service: ${narrative.related}`);
  return {
    ...narrative,
    ...route,
    solution: destination(solutions, "/solutions/" + narrative.solution),
    industry: destination(industries, "/industries/" + narrative.industry),
    related: { label: related.title, href: related.href },
  };
}

export function serviceDetail(slug: string) {
  const service = getServicePage(slug);
  if (!service) return;
  const experience = experiences[service.slug];
  return { service, experience, metadata: experience?.metadata ?? service };
}
