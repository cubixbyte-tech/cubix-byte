import { siteConfig } from "@/config/site";

export type ConsultationEnquiry = {
  kind: "consultation";
  fullName: string;
  email: string;
  companyName?: string;
  topic: string;
  preferredDate?: string;
  preferredTime?: string;
  timezone?: string;
};

export type ProjectEnquiry = {
  kind: "project";
  fullName: string;
  email: string;
  companyName?: string;
  objectives: string;
  scope?: string;
  timeline?: string;
  budget?: string;
  additionalNotes?: string;
};

export type ProjectIntroductionEnquiry = {
  kind: "project-introduction";
  interests: readonly string[];
  idea?: string;
  fullName: string;
  email: string;
};

export type PreparedEnquiry = {
  to: string;
  subject: string;
  body: string;
  mailtoHref: string;
  isLongMailto: boolean;
};

const MAILTO_LENGTH_WARNING_THRESHOLD = 1800;

export function buildMailtoHref(subject: string, body: string): string {
  const params = [
    `subject=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(body)}`,
  ].join("&");

  return `mailto:${siteConfig.email}?${params}`;
}

export function formatConsultationEnquiry(
  input: Omit<ConsultationEnquiry, "kind">,
): PreparedEnquiry {
  const cleanName = input.fullName.trim();
  const cleanEmail = input.email.trim();
  const cleanCompany = input.companyName?.trim() || "Not provided";
  const cleanTopic = input.topic.trim();
  const cleanDate = input.preferredDate?.trim() || "Flexible / not specified";
  const cleanTime = input.preferredTime?.trim() || "Flexible / not specified";
  const cleanTimezone = input.timezone?.trim() || "Not specified";

  const subject = `Private consultation request — ${cleanName}${
    input.companyName?.trim() ? ` (${input.companyName.trim()})` : ""
  }`;

  const body = [
    "Hello CubixByte team,",
    "",
    "I would like to request a complimentary 30-minute private consultation.",
    "",
    "Contact details",
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    `Company: ${cleanCompany}`,
    "",
    "Preferred consultation timing (to be confirmed)",
    `Preferred date: ${cleanDate}`,
    `Preferred time: ${cleanTime}`,
    `Timezone: ${cleanTimezone}`,
    "",
    "Discussion topic / project context",
    cleanTopic,
    "",
    "Please let me know what time works best for your team.",
    "",
    "Best regards,",
    cleanName,
  ].join("\n");

  const mailtoHref = buildMailtoHref(subject, body);

  return {
    to: siteConfig.email,
    subject,
    body,
    mailtoHref,
    isLongMailto: mailtoHref.length > MAILTO_LENGTH_WARNING_THRESHOLD,
  };
}

export function formatProjectEnquiry(
  input: Omit<ProjectEnquiry, "kind">,
): PreparedEnquiry {
  const cleanName = input.fullName.trim();
  const cleanEmail = input.email.trim();
  const cleanCompany = input.companyName?.trim() || "Not provided";

  const subject = `Project discovery brief — ${cleanName}${
    input.companyName?.trim() ? ` (${input.companyName.trim()})` : ""
  }`;

  const body = [
    "Hello CubixByte team,",
    "",
    "I would like to share a project brief to explore working together.",
    "",
    "Contact details",
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    `Company: ${cleanCompany}`,
    "",
    "Business objectives",
    input.objectives.trim(),
    "",
    "Project scope",
    input.scope?.trim() || "To be discussed",
    "",
    "Timeline & budget",
    `Timeline: ${input.timeline?.trim() || "To be discussed"}`,
    `Budget: ${input.budget?.trim() || "Not specified"}`,
    ...(input.additionalNotes?.trim()
      ? ["", "Additional notes", input.additionalNotes.trim()]
      : []),
    "",
    "Best regards,",
    cleanName,
  ].join("\n");

  const mailtoHref = buildMailtoHref(subject, body);

  return {
    to: siteConfig.email,
    subject,
    body,
    mailtoHref,
    isLongMailto: mailtoHref.length > MAILTO_LENGTH_WARNING_THRESHOLD,
  };
}

export function formatProjectIntroduction(
  input: Omit<ProjectIntroductionEnquiry, "kind">,
): PreparedEnquiry {
  const cleanName = input.fullName.trim();
  const cleanEmail = input.email.trim();
  const cleanIdea = input.idea?.trim() || "Not shared yet — happy to discuss during our conversation.";
  const interestsList =
    input.interests.length > 0
      ? input.interests.join(", ")
      : "Not specified";

  const subject = `Project introduction — ${cleanName}`;

  const body = [
    "Hello CubixByte team,",
    "",
    "I would like to start a conversation about a project.",
    "",
    "From",
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    "",
    "Areas of interest",
    interestsList,
    "",
    "About the idea",
    cleanIdea,
    "",
    "Looking forward to exploring next steps together.",
    "",
    "Best regards,",
    cleanName,
  ].join("\n");

  const mailtoHref = buildMailtoHref(subject, body);

  return {
    to: siteConfig.email,
    subject,
    body,
    mailtoHref,
    isLongMailto: mailtoHref.length > MAILTO_LENGTH_WARNING_THRESHOLD,
  };
}

export async function copyTextToClipboard(
  text: string,
): Promise<{ ok: boolean }> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  return { ok: false };
}
