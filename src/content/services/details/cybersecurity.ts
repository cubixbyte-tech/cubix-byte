import type { ServiceNarrative, Pilot } from "../types";

export const narrative = {
  description:
    "Protect sensitive business workflows with clearer access boundaries, accountable reviews and practical incident readiness.",
  outcome: "Keep access aligned with responsibility",
  problem: "Old permissions outlive new roles",
  context:
    "A colleague changes departments but keeps access to customer exports. No one can explain which manager still owns that approval.",
  capabilities: [
    [
      "Access reviews",
      "Connect each permission to a business responsibility.",
    ],
    ["Data handling", "Map sensitive records and retention decisions."],
    [
      "Incident readiness",
      "Agree who investigates and who can restrict access.",
    ],
  ],
  process: [
    "Identify critical business assets",
    "Review access with system owners",
    "Rehearse a response with sample records",
  ],
  uses: [
    "A finance team separates preparation from approval.",
    "A portal limits partner access to assigned accounts.",
  ],
  technology: [
    "Identity lifecycle",
    "Connect role changes and offboarding to access reviews. Keep evidence of decisions without collecting unnecessary personal data.",
  ],
  example:
    "A contractor’s assignment ends. The account owner reviews shared resources, transfers outstanding tasks and confirms access removal.",
  faq: [
    [
      "Where should a small team start?",
      "Prioritize the systems that hold customer records, control payments or manage administrative access.",
    ],
    [
      "Does a review establish compliance?",
      "A review can identify gaps and collect evidence. Formal certification depends on the applicable framework and authorized assessment.",
    ],
  ],
  solution: "customer-employee-portals",
  industry: "fintech",
  related: "cloud-devops",
  cta: "Identify the access decision that matters.",
  diagram: ["layers", "Identity", "Role", "Resource"],
} satisfies ServiceNarrative;

export const experience = {
  heroVisual: "perimeter",
  description:
    "Trace who can reach sensitive data, prioritize the exposures that matter and give your team a response plan they can rehearse.",
  metadata: {
    title: "Cybersecurity Services for Exposure and Incident Readiness",
    description:
      "Map identity, application, cloud and vendor access. Prioritize risk, rehearse incident decisions and document how controls perform.",
  },
  modules: [
    {
      kind: "exposure",
      title: "What can a supplier account reach?",
      items: [
        ["Vendors", "A support contract ends. Who closes the account?"],
        ["Identity", "Check active sessions and inherited group membership."],
        ["Applications", "Identify which roles can export records."],
        ["Cloud", "Trace the service permissions behind that export."],
        ["Data", "Identify what the file contains and who can open it."],
      ],
    },
    {
      kind: "risk",
      title: "Which exposure should we address first?",
      items: [
        [
          "Contain now",
          "An active former supplier account can export customer records.",
        ],
        [
          "Restrict access",
          "A sensitive backup sits behind a tightly limited recovery role. Verify that boundary.",
        ],
        [
          "Schedule a fix",
          "An unnecessary public test page contains sample data only.",
        ],
        [
          "Monitor",
          "An isolated demo workspace has no production connection. Recheck when its scope changes.",
        ],
      ],
    },
    {
      kind: "controls",
      title: "Four controls around one export",
      items: [
        [
          "Prevent",
          "Expire vendor access and require separate permission for exports.",
        ],
        [
          "Detect",
          "Flag an export from an account outside its approved window.",
        ],
        [
          "Respond",
          "Route the event to the incident lead and contain affected sessions.",
        ],
        [
          "Recover",
          "Restore approved access after testing the corrected permissions.",
        ],
      ],
    },
    {
      kind: "ownership",
      title: "Who makes the call?",
      items: [
        [
          "Service owner",
          "Defines which access is essential and what an interruption would affect.",
        ],
        [
          "Security lead",
          "Assesses the signal, coordinates containment and records the decision.",
        ],
        [
          "Operations",
          "Tests recovery with the service owner before reopening access.",
        ],
      ],
    },
    {
      kind: "scenario",
      title: "An export starts after the contract ends",
      items: [
        [
          "Confirm",
          "Compare the account, export event and contract end date. Preserve the relevant logs.",
        ],
        [
          "Contain",
          "Follow the agreed authority to suspend access and restrict the exported file.",
        ],
        [
          "Assess",
          "Determine what was accessed and involve the designated privacy or legal lead for any notification decisions.",
        ],
        [
          "Rehearse",
          "Replay the scenario with the backup responder and record any decision that lacked an owner.",
        ],
      ],
    },
    {
      kind: "security",
      title: "What evidence would stand up to review?",
      items: [
        [
          "Access decision",
          "A dated approval links each role to its sponsor and expiry date.",
        ],
        [
          "Control test",
          "A recorded test shows whether an expired account could still export.",
        ],
        [
          "Remediation",
          "A named owner records the fix, retest and any remaining exception.",
        ],
      ],
    },
    {
      kind: "response",
      title: "From a signal to a verified fix",
      items: [
        [
          "Observe",
          "Collect access and export events with a shared request identifier.",
        ],
        ["Triage", "Check the affected data and assign a response owner."],
        [
          "Act",
          "Use the agreed playbook and record the scope of containment.",
        ],
        [
          "Verify",
          "Repeat the access check and update the alert if it missed a step.",
        ],
      ],
    },
    {
      kind: "faq",
      items: [
        [
          "Where should an exposure review start?",
          "Choose one business-critical action. Trace every identity, integration and vendor that can perform it, then compare actual access with the owner’s expectations.",
        ],
        [
          "How do we prioritize findings with the same severity?",
          "Look at reachability, business impact, existing safeguards and signs of active misuse. Record the reasoning and when the priority should be revisited.",
        ],
        [
          "Does an evidence review certify compliance?",
          "No. It identifies what a control covers, how it was tested and where evidence is missing. Formal assurance depends on the applicable requirements and the scope of an independent assessment.",
        ],
      ],
    },
  ],
  cta: "Bring one access path into focus.",
  action: "Discuss a risk review",
} satisfies Pilot;
