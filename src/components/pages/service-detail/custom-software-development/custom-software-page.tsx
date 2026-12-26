import { SelectedCollaborations } from "@/components/shared/selected-collaborations";
import { faq, relatedServices } from "@/content/services/details/custom-software-development";
import { ServiceDetailFaq } from "../modules/faq-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { BusinessChallenge } from "./business-challenge";
import { DecisionExplorer } from "./decision-explorer";
import { SoftwareCapabilities } from "./software-capabilities";
import { OrderWorkflow } from "./order-workflow";
import { SoftwareArchitecture } from "./software-architecture";
import { SoftwareApplications } from "./software-applications";
import { SoftwareDelivery, SoftwareOwnership, SoftwareStack } from "./software-decisions";

/** Each bespoke service owns its section order and its interactive experiences. */
export function CustomSoftwarePage() {
  return (
    <div id="service-guide" className="grid scroll-mt-28 gap-16 lg:gap-24">
      <div id="problem" className="min-w-0 scroll-mt-24">
        <BusinessChallenge />
      </div>
      <div id="approach" className="min-w-0 scroll-mt-24">
        <DecisionExplorer />
      </div>
      <div id="capabilities" className="min-w-0 scroll-mt-24">
        <SoftwareCapabilities />
      </div>
      <div id="simulation" className="min-w-0 scroll-mt-24">
        <OrderWorkflow />
      </div>
      <div id="architecture" className="min-w-0 scroll-mt-24">
        <SoftwareArchitecture />
      </div>
      <div id="applications" className="min-w-0 scroll-mt-24">
        <SoftwareApplications />
      </div>
      <div id="process" className="min-w-0 scroll-mt-24">
        <SoftwareDelivery />
      </div>
      <div id="technology" className="min-w-0 scroll-mt-24">
        <SoftwareStack />
      </div>
      <div id="safeguards" className="min-w-0 scroll-mt-24">
        <SoftwareOwnership />
      </div>
      <div id="collaborations" className="min-w-0 scroll-mt-24">
        <SelectedCollaborations />
      </div>
      <div id="related" className="min-w-0 scroll-mt-24">
        <RelatedWorkModule slugs={relatedServices} />
      </div>
      <div id="faq" className="min-w-0 scroll-mt-24">
        <ServiceDetailFaq {...faq} />
      </div>
    </div>
  );
}
