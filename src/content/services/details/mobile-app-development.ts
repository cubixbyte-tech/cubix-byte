import type { ServiceNarrative } from "../types";

export const narrative = {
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
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Mobile app development",
    emphasis: "built for real life.",
    image: { src: "/services/mobile-app-development/hero.webp", alt: "Three illustrative mobile app screens showing field capture, inspection checklist and upload confirmation." },
    primary: "Discuss your mobile app",
    secondary: "Compare app approaches",
    sections: [["Platform choice", "capabilities"], ["Offline experience", "offline"], ["Release readiness", "release"], ["Mobile FAQs", "faq"]],
  },
  description: "Build iOS and Android experiences around the moment people reach for their device. We consider native capabilities, cross-platform delivery, offline behavior and the backend that keeps the experience connected.",
  metadata: {
    title: "Mobile App Development Services",
    description: "Plan native iOS, Android and cross-platform mobile app development with CubixByte. Explore offline workflows, device integration, testing and store release preparation.",
  },
  cta: "What should your app make possible?",
  action: "Discuss your mobile app",
  closing: { description: "Describe the people using it, the places they work and the task they need to finish. We'll discuss the platform and first release." },
} satisfies import("../types").ServiceExperience;

export const platforms = [
  { name: "Native iOS & Android", tech: "Swift · Kotlin", fit: "Deep device integration, specialized performance or platform-specific experiences.", tradeoff: "Separate platform implementation and release work." },
  { name: "Cross-platform", tech: "React Native · Flutter", fit: "Shared product journeys across iOS and Android with native integrations where needed.", tradeoff: "Validate required plugins, hardware and OS-specific behavior early." },
  { name: "Progressive web app", tech: "Browser · Installable web", fit: "URL-first access and less dependence on app store distribution.", tradeoff: "Device features, installation and background behavior vary by browser and OS." },
] as const;
export const mobileUseCases = [
  ["Consumer apps", "Discovery, onboarding, accounts, bookings and notifications."],
  ["Field & workforce apps", "Inspections, proof of delivery, task lists, location and attachments."],
  ["Connected products", "Mobile controls for a service, subscription or connected device."],
] as const;
export const mobileRelease = [
  ["Define the smallest useful release", "Device and OS requirements, journeys, accessibility and acceptance criteria.", "Release scope"],
  ["Build for interruption", "Validate backend contracts, local data, permissions, poor connections and app restarts.", "Testable app build"],
  ["Test on representative devices", "Check interaction, crashes, battery-sensitive work, updates and permission denial.", "Device test report"],
  ["Prepare distribution & ownership", "Prepare store assets, privacy disclosures, signing, review access and the update plan.", "Submission-ready package"],
] as const;
export const offlineStages = [
  { name: "No connection", status: "Saved on device", network: "Offline", detail: "The inspection stays available locally. The user can see that it has not reached the server.", remote: "Awaiting upload" },
  { name: "Signal restored", status: "Upload pending", network: "Connected", detail: "The app retries with the same submission identity. A failed retry remains visible rather than erasing the result.", remote: "Awaiting acknowledgement" },
  { name: "Server confirms", status: "Synced", network: "Connected", detail: "Only after acknowledgement does the app mark the inspection complete. Conflicting edits require an explicit resolution rule.", remote: "Record confirmed" },
] as const;
export const mobileFaq: [string, string][] = [
  ["Should we build native or cross-platform?", "The choice depends on required device features, target platforms, performance, existing team skills and release expectations. Prototype the highest-risk feature before committing."],
  ["Can you connect the app to our existing system?", "Yes, where the system offers a suitable API or integration path. We assess authentication, data contracts, permissions and how changes will sync."],
  ["Can an app work without internet access?", "Selected workflows can use a local data store and a synchronization queue. The scope depends on which records, actions and attachments need to work offline."],
  ["Will you publish the app to the stores?", "We can scope submission preparation and release support with client-owned developer accounts. Apple and Google make their own review decisions, so approval cannot be guaranteed."],
  ["What about updates after the first release?", "Plan OS compatibility, crash monitoring, dependency updates, signing ownership and support before launch. Agree the ongoing service separately."],
  ["How do you estimate mobile development?", "We review platform coverage, user flows, offline and hardware requirements, backend readiness, design and testing. These define the milestones and estimate."],
];
