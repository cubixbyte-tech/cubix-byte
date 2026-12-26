import type { Pilot } from "@/components/pages/service-detail/service-detail-types";

export const pilots: Partial<Record<string, Pilot>> = {
  "custom-software-development": {
    heroVisual: "record",
    description:
      "Build around the way your teams actually work. Give sales, operations and finance one record they can trust, even when a request changes hands.",
    metadata: {
      title: "Custom Software Development for Business Workflows",
      description:
        "Decide what to build, integrate or modernize. See how a shared order record connects approvals, permissions, migration and delivery.",
    },
    modules: [
      {
        kind: "problem",
        title: "One request, three versions of the truth",
        items: [
          [
            "Sales",
            "A customer changes the delivery date. Sales updates the quote.",
          ],
          ["Operations", "The warehouse still has the original pick list."],
          ["Finance", "The invoice is ready. Who can authorize a correction?"],
        ],
      },
      {
        kind: "workflow",
        title: "Follow the change, keep the history",
        items: [
          [
            "Request",
            "Sales proposes a date against the current order version.",
          ],
          [
            "Approval",
            "The order owner checks dispatch status and accepts or declines.",
          ],
          [
            "Execution",
            "The warehouse receives the approved date and confirms the change.",
          ],
          [
            "Record",
            "The order keeps both dates, the reason and the approver.",
          ],
        ],
      },
      {
        kind: "capabilities",
        title: "What belongs in the system?",
        items: [
          [
            "Domain modeling",
            "Define what counts as a commitment. A quote can change freely until an order takes its place.",
          ],
          [
            "Integrations",
            "Send billing only accepted changes. Give each update an identifier so a retry cannot issue a second invoice.",
          ],
          [
            "Permissions",
            "Let a representative propose an exception while a supervisor authorizes it.",
          ],
          [
            "Audit history",
            "Record who changed which field, what it held before and which rule allowed the change.",
          ],
        ],
      },
      {
        kind: "process",
        title: "What you can review at each stage",
        items: [
          [
            "Discover",
            "Walk through a real request and a failed one. Mark every handoff on a workflow map.",
          ],
          [
            "Model",
            "Agree on a state diagram, permission rules and who owns each record.",
          ],
          [
            "Build",
            "Try one working path with a rejected change and a delayed update.",
          ],
          [
            "Release",
            "Reconcile a sample migration and rehearse the rollback plan before switching writers.",
          ],
          [
            "Improve",
            "Review unresolved exceptions and prioritize the next change with operators.",
          ],
        ],
      },
      {
        kind: "uses",
        title: "Where a shared record earns its place",
        items: [
          [
            "Operations",
            "Reschedule a technician only after the replacement part is reserved.",
          ],
          [
            "Finance",
            "Link a partial credit to its original invoice and approval limit.",
          ],
          [
            "Customer service",
            "Show the same return status to a customer and the agent answering their call.",
          ],
        ],
      },
      {
        kind: "architecture",
        title: "One writer for each decision",
        items: [
          [
            "Order service",
            "Owns the accepted order and rejects edits based on an older version.",
          ],
          ["Warehouse", "Owns the dispatch timestamp and reports it back."],
          [
            "Billing",
            "Owns issued invoices. Changes after issue follow a correction process.",
          ],
        ],
      },
      {
        kind: "related",
        slugs: ["software-modernization", "web-development", "cloud-devops"],
      },
      {
        kind: "faq",
        items: [
          [
            "Should we build, integrate or modernize?",
            "Integrate when the tools fit but information travels by hand. Modernize when a working system is hard to change. Build the part where your decision rules cannot be expressed reliably in either tool.",
          ],
          [
            "How do you find the exceptions in our workflow?",
            "Ask the person handling the queue to replay the last request they had to fix outside the system. Compare it with a routine request and document the point where the paths diverge.",
          ],
          [
            "Can operations continue during migration?",
            "Start with a read-only copy and compare records while the current system stays authoritative. Move one group at a time with a rollback threshold. If a write pause is necessary, agree on the window and how queued requests will be replayed.",
          ],
        ],
      },
    ],
    cta: "Bring us a workflow that keeps breaking.",
    action: "Discuss your workflow",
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
