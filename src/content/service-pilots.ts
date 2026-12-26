import type { Pilot } from "@/components/pages/service-detail/service-detail-types";

export const pilots: Partial<Record<string, Pilot>> = {
  "custom-software-development": {
    structuredData: "Service",
    heroVisual: {
      heading: "Software built around the way",
      emphasis: "you work.",
      image: {
        src: "/services/custom-software-development/ecosystem.webp",
        alt: "An order management system connects inventory, operations, finance and the customer portal.",
      },
      primary: "Discuss your project",
      secondary: "Explore what we build",
      sections: [
        ["Approach", "approach"],
        ["Capabilities", "capabilities"],
        ["Workflow", "simulation"],
        ["Delivery", "process"],
      ],
    },
    description:
      "Build portals, internal tools and integrations around the decisions your teams make every day. See how one delivery change moves from sales to the warehouse.",
    metadata: {
      title: "Custom Software Development for Business Workflows",
      description:
        "Explore custom software development for business workflows. Compare building, integrating and modernizing through an interactive order management example.",
    },
    modules: [
      { kind: "problem" },
      { kind: "approach" },
      { kind: "capabilities", explorer: true },
      { kind: "simulation" },
      { kind: "architecture", explorer: true },
      { kind: "applications" },
      { kind: "process" },
      { kind: "technology" },
      { kind: "safeguards" },
      { kind: "collaborations" },
      {
        kind: "related",
        slugs: [
          "software-modernization",
          "web-development",
          "mobile-app-development",
          "cloud-devops",
          "software-quality-assurance",
        ],
      },
      {
        kind: "faq",
        heading: ["Questions before you", "build."],
        items: [
          [
            "How do you estimate cost and timeline?",
            "We trace one complete task, including exceptions, integrations and data migration. That gives us a first release to estimate and a list of assumptions to check before committing to dates.",
          ],
          [
            "Can we keep our existing systems?",
            "Yes, where they still fit. For example, your warehouse can keep its picking software while a new order portal checks dispatch status before accepting a change.",
          ],
          [
            "Can operations continue during migration?",
            "Compare a read-only copy against live records first. Move one team at a time and agree when to roll back. If writes must pause, plan how to replay queued requests.",
          ],
          [
            "Who owns the source code?",
            "The agreement defines ownership and access. Clarify repository access, rights to custom code and any third-party licences before development starts.",
          ],
          [
            "What if our priorities change during development?",
            "Review the change against the next release. Decide together what to swap out, what can wait and whether the estimate needs to change.",
          ],
          [
            "What happens after launch?",
            "Agree who receives alerts, who can deploy fixes and how to escalate incidents. Your team can take over with a handover plan or discuss ongoing support.",
          ],
        ],
      },
    ],
    cta: "What would you build if your software worked your way?",
    action: "Discuss your project",
    closing: {
      eyebrow: "START WITH YOUR WORKFLOW",
      description:
        "Bring us a process that takes too long or an idea you’re ready to test.",
      secondaryAction: { href: "/services", label: "Explore all services" },
    },
  },
  "ai-machine-learning": {
    heroVisual: "review",
    description:
      "Pick one recurring decision. Test whether a model improves it, where a person should step in and how you’ll know when the answer drifts.",
    metadata: {
      title: "AI & Machine Learning for Decision Support",
      description:
        "Assess data readiness, compare predictions with existing rules and design human review, evaluation and deployment for a real workflow.",
    },
    modules: [
      {
        kind: "readiness",
        title: "Is this decision ready for AI?",
        items: [
          [
            "Data",
            "Can you reconstruct what was known at the time, including examples where the decision went wrong?",
          ],
          [
            "Workflow",
            "Can the operator act on the prediction before the deadline?",
          ],
          [
            "Evaluation",
            "Can you compare the cost of a missed case with the cost of a false alarm?",
          ],
          [
            "Deployment",
            "Can the team keep working if the model is unavailable?",
          ],
        ],
      },
      {
        kind: "capabilities",
        title: "Match the model to the question",
        items: [
          ["Prediction", "Which items may run out before the next delivery?"],
          ["Classification", "Which incoming requests need a specialist?"],
          ["Generation", "What reply can we draft from the approved policy?"],
          [
            "Agents",
            "Which permitted lookup should run next, and when must a person approve a write?",
          ],
          [
            "Analytics",
            "Where do overrides cluster by channel, shift or request type?",
          ],
        ],
      },
      {
        kind: "workflow",
        title: "A recommendation the operator can challenge",
        items: [
          ["Signal", "Stock is low, but a shipment may already be inbound."],
          ["Proposal", "Suggest a reorder and show the evidence date."],
          [
            "Human review",
            "The planner checks the shipment, edits the quantity or declines.",
          ],
          [
            "Action",
            "Only the approved amount reaches purchasing. Save the reason for any override.",
          ],
        ],
      },
      {
        kind: "evaluation",
        title: "What happens after the first test?",
        items: [
          ["Test", "Compare a held-out period with the current reorder rule."],
          [
            "Observe",
            "Track missed shortages, excess stock and overrides by location.",
          ],
          [
            "Improve",
            "Investigate gaps in the data before changing the model.",
          ],
          [
            "Govern",
            "A named owner approves the version or returns to the previous rule. Repeat the test after each change.",
          ],
        ],
      },
      {
        kind: "uses",
        title: "Decisions worth testing",
        items: [
          [
            "Support",
            "Route a message by intent and send ambiguous cases to a person.",
          ],
          [
            "Planning",
            "Flag demand changes for a planner before the supplier cutoff.",
          ],
          [
            "Document review",
            "Highlight inconsistent invoice fields alongside the original text.",
          ],
        ],
      },
      {
        kind: "security",
        title: "Set limits before granting access",
        items: [
          [
            "Data access",
            "Limit retrieval to records the operator can open. Remove unrelated personal details from evaluation samples.",
          ],
          [
            "Fairness",
            "Compare errors for relevant groups where lawful and appropriate. Investigate small samples and missing cases before drawing conclusions.",
          ],
          [
            "Accountability",
            "Log the model version and final decision with a retention limit. Give reviewers a way to dispute a result.",
          ],
        ],
      },
      {
        kind: "architecture",
        title: "Keep the product in control",
        items: [
          [
            "Product API",
            "Validates access and passes only the fields needed for this request.",
          ],
          [
            "Model endpoint",
            "Returns a versioned suggestion, supporting evidence and a reason to defer.",
          ],
          [
            "Review queue",
            "Returns accepted decisions through the product’s normal permission checks. A timeout falls back to manual review.",
          ],
        ],
      },
      {
        kind: "faq",
        items: [
          [
            "Which process should we automate first?",
            "Choose a frequent, reversible task with a clear owner and examples of good decisions. Start in observation mode and compare suggestions with what the team actually did.",
          ],
          [
            "What if the historical data is incomplete?",
            "Sample missing cases by source and period. If important outcomes were never recorded, collect them prospectively before training. A simple rule can serve as a baseline.",
          ],
          [
            "How can reviewers override a recommendation?",
            "Show the supporting inputs beside the proposed action. Let the reviewer reject or edit it before anything is written. Review overrides separately before using them as training examples.",
          ],
        ],
      },
    ],
    cta: "Which decision would you test first?",
    action: "Discuss an AI pilot",
  },
  cybersecurity: {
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
  },
};
