import { Eyebrow } from "@/components/ui";
import { TextLink } from "./text-link";
import { heading, split } from "./styles";

export function HomeWorkProof() {
  return (
    <section className={`border-t border-border pt-12 md:pt-20 lg:items-center ${split} [anchor-name:--ribbon-closing]`}>
      {/* TODO: Add client evidence only after approval of scope, attribution and results. */}
      <div>
        <Eyebrow>Work and proof</Eyebrow>
        <h2 className={heading}>When can a customer change an order?</h2>
        <TextLink href="/work">Explore our work</TextLink>
      </div>
      <div className="rounded-lg bg-surface-muted p-6 md:p-10">
        <Eyebrow>Illustrative architecture example</Eyebrow>
        <h3 className="typography-h4 my-5 text-balance">
          One decision, shared across channels
        </h3>
        <p className="typography-body">
          The portal and support desk both ask the order service whether a
          change is allowed. At submission, it checks the latest fulfilment
          status again.
        </p>
        <p className="typography-body mt-4">
          If picking has started, the service preserves the original order and
          sends the request to a person. Otherwise it records the edit and
          queues an update for the warehouse.
        </p>
      </div>
    </section>
  );
}
