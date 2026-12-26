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
