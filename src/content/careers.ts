import { siteConfig } from "@/config/site";

export type CareerJob = {
  slug: string;
  title: string;
  specialty: string;
  department: string;
  experience: string;
  employment: string;
  compensation: string;
  duration?: string;
  headline: string;
  summary: string;
  responsibilities: readonly string[];
  requirements: readonly string[];
  preferred: readonly string[];
  success: readonly string[];
  application: string;
};

export const careerWork = {
  location: "Pakistan (remote)",
  schedule: "9 AM–6 PM PKT",
  commitment: "Full-time",
} as const;

export const careerJobs = [
  {
    slug: "business-development-executive",
    title: "Business Development Executive",
    specialty: "Lead Generation",
    department: "Growth",
    experience: "Junior",
    employment: "Full-time paid internship",
    duration: "3 months",
    compensation: "Monthly stipend",
    headline: "Start conversations with the right businesses.",
    summary: "Find companies with a real reason to invest in software, AI or digital experiences. You'll research prospects, initiate thoughtful outreach and help the sales team start informed conversations. This three-month internship is intended for junior candidates who want to develop practical B2B lead-generation skills.",
    responsibilities: [
      "Research companies, decision-makers and business signals in approved markets, particularly relevant US opportunities.",
      "Connect a prospect's likely needs to CubixByte's software, AI and digital services instead of sending a generic pitch.",
      "Prepare tailored LinkedIn and email outreach using approved messaging and authorized contact sources.",
      "Follow up professionally, respect opt-outs and qualify fit, timing and decision-makers.",
      "Record prospect context, replies and useful notes for a clear handoff to the Sales Closer.",
      "Review outreach quality and learn from replies and objections with the sales team.",
    ],
    requirements: [
      "Junior-level foundations in research, business development or B2B outreach; commercial experience is welcome but not mandatory.",
      "Strong written English, research judgment and attention to detail.",
      "Interest in technology services and willingness to learn prospecting and CRM workflows.",
      "Ability to organize tasks, communicate progress and handle prospect information responsibly.",
    ],
    preferred: ["Familiarity with LinkedIn research, CRM tools or prospecting platforms.", "Interest in international technology-services markets."],
    success: ["Relevant, accurately researched prospects.", "Thoughtful outreach and qualified introductions accepted by sales.", "Reliable records and consistent follow-through, rather than message volume alone."],
    application: "Attach your CV and share a brief example of how you would research and approach a potential client. A hypothetical example is fine. Include a LinkedIn profile if available.",
  },
  {
    slug: "sales-closer",
    title: "Sales Closer",
    specialty: "B2B Technology Services",
    department: "Growth",
    experience: "Experienced professional",
    employment: "Full-time",
    compensation: "Commission-based",
    headline: "Turn qualified conversations into clear decisions.",
    summary: "Guide prospective clients from qualified introduction to a commercially sound agreement. Understand their business objectives, work with technical colleagues to shape relevant solutions and close opportunities without making promises the delivery team cannot keep.",
    responsibilities: [
      "Take ownership of qualified leads with the research and context supplied by lead generation.",
      "Lead discovery calls with founders, business leaders and other decision-makers.",
      "Establish the desired outcome, decision criteria, budget context and buying process.",
      "Coordinate with technical and delivery colleagues to validate feasibility and prepare accurate proposals.",
      "Present value, handle concerns, negotiate authorized terms and follow up on decisions.",
      "Maintain an accurate deal pipeline and hand confirmed commitments to project delivery.",
    ],
    requirements: [
      "Demonstrated B2B closing experience, ideally in software development, SaaS or digital services.",
      "Strong spoken and written English, consultative discovery and negotiation skills.",
      "Evidence of navigating decision-makers, objections and deal cycles responsibly.",
      "Ability to explain technical services in clear business language and maintain accurate deal records.",
    ],
    preferred: ["Experience with international clients and CRM workflows.", "Familiarity with software project scoping and service-based commercial models."],
    success: ["Qualified-to-won conversion and agreed revenue measures.", "Reliable pipeline information and accurate commercial proposals.", "Appropriate deal fit and complete delivery handoffs."],
    application: "Attach your CV and briefly describe an anonymized B2B deal you personally helped close, your contribution and the outcome.",
  },
  {
    slug: "project-manager",
    title: "Project Manager",
    specialty: "Software Delivery",
    department: "Delivery",
    experience: "Experienced professional",
    employment: "Full-time",
    compensation: "Salary-based",
    headline: "Make good intentions deliverable.",
    summary: "Translate client briefs into plans teams can act on. Keep designers, engineers and stakeholders aligned, surface risks early and make the path from project kickoff to release understandable.",
    responsibilities: [
      "Clarify scope, outcomes, milestones and acceptance criteria with relevant stakeholders.",
      "Break approved scope into owned tasks, dependencies and review points in ClickUp.",
      "Coordinate remote contributors through clear asynchronous updates and focused discussions, including Discord.",
      "Monitor schedule, capacity and risks; escalate blockers and unapproved scope changes early.",
      "Communicate progress, decisions and upcoming milestones to clients and internal teams.",
      "Coordinate quality reviews, release readiness, delivery documentation and handover.",
      "Improve delivery workflows without replacing technical decisions or promising unapproved timelines.",
    ],
    requirements: [
      "Demonstrable experience managing software or digital-product projects from planning through delivery.",
      "Confidence with remote coordination, scope control, task management and stakeholder communication.",
      "Understanding of software development workflows, QA, Agile practices and release dependencies.",
      "Strong English communication, planning, documentation and prioritization.",
    ],
    preferred: ["Experience with ClickUp, Discord and international client delivery.", "Familiarity with coordinating AI-assisted development responsibly."],
    success: ["Predictable delivery against approved scope and milestones.", "Clear acceptance criteria, early risk visibility and fewer unresolved blockers.", "Reliable stakeholder communication, reviews and handoffs."],
    application: "Attach your CV and share an anonymized software project you managed, describing your responsibilities, delivery challenges and outcomes.",
  },
  {
    slug: "ui-ux-graphic-designer",
    title: "UI/UX & Graphic Designer",
    specialty: "Product and Brand Experience",
    department: "Design",
    experience: "Experienced professional",
    employment: "Full-time",
    compensation: "Salary-based",
    headline: "Make complex work feel clear and unmistakable.",
    summary: "Turn business and product requirements into experiences people can understand and use. Work across responsive interfaces, product flows and visual communication while maintaining distinctive brand systems and preparing designs that engineers can implement.",
    responsibilities: [
      "Translate requirements into user journeys, information architecture, wireframes and prototypes.",
      "Design responsive, accessible web and app interfaces with strong visual hierarchy.",
      "Extend design systems through reusable components, variants and documented interaction states.",
      "Create original brand graphics, illustrations, campaign imagery and presentation assets.",
      "Collaborate with engineers on responsive behavior, assets, handoff and implementation reviews.",
      "Refine work through feedback and evidence, using authorized assets and responsible AI-assisted workflows.",
    ],
    requirements: [
      "A strong portfolio showing both product UI/UX and graphic or brand design work.",
      "Proficiency in Figma, auto layout, component systems, prototyping and developer handoff.",
      "Strong typography, layout, color, accessibility and interaction design judgment.",
      "Ability to explain design decisions and collaborate constructively with technical colleagues.",
    ],
    preferred: ["Familiarity with Adobe tools or equivalent, illustration or motion.", "Experience designing for software products, SaaS or complex workflows."],
    success: ["Usable, accessible experiences with thoughtful visual hierarchy.", "Consistent systems and original, high-quality brand assets.", "Implementation-ready designs, clear rationale and reliable handoffs."],
    application: "Attach your CV and include a portfolio showing relevant product and graphic design work. Identify your own contribution to selected projects.",
  },
] as const satisfies readonly CareerJob[];

export function getCareerJob(slug: string): CareerJob | undefined {
  return careerJobs.find((job) => job.slug === slug);
}

export function careerJobHref(job: CareerJob) {
  return `/careers/${job.slug}`;
}

export function careerApplication(job: CareerJob) {
  const subject = `Career application — ${job.title}`;
  const body = [
    "Hello CubixByte HR team,",
    "",
    `I would like to apply for the ${job.title} position.`,
    "",
    "Full name:",
    "Location (Pakistan):",
    "Relevant experience:",
    "LinkedIn profile (if available):",
    ...(job.slug === "ui-ux-graphic-designer" ? ["Portfolio link:"] : []),
    "Relevant work example:",
    "",
    "I have attached my CV.",
  ].join("\n");
  return { subject, href: `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
}

export const careerDisciplines = [
  { title: "Research", description: "Find the businesses with a real reason to start a conversation." },
  { title: "Sales", description: "Turn a qualified conversation into a clear commercial decision." },
  { title: "Delivery", description: "Give good ideas an achievable plan and visible progress." },
  { title: "Design", description: "Make complex work easier to understand and use." },
] as const;

export const careerValues = [
  { title: "Ownership", description: "Follow through on decisions and take responsibility for outcomes." },
  { title: "Clarity", description: "Make expectations understandable and communicate uncertainty early." },
  { title: "Craft", description: "Treat the details as part of the work, not an afterthought." },
] as const;

export const careerInterviewRounds = [
  { title: "HR interview", description: "Discuss your background, availability, work arrangement and interest in the role." },
  { title: "Role assessment", description: "Walk through relevant experience or a short, hypothetical role-specific scenario." },
  { title: "Leadership interview", description: "Discuss ownership, collaboration, mutual expectations and role terms." },
] as const;

export const careersCta = {
  eyebrow: "Careers at CubixByte",
  title: "Find the role that fits your craft.",
  description: "Explore the open positions and send your CV directly to our HR team.",
  primaryAction: { label: "Explore open roles", href: "/careers#open-roles" },
};
