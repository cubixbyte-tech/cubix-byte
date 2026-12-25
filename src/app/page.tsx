import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Plus,
  CodeXml,
  Workflow,
  Cloud,
  Layers,
  Users,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { PageShell } from "@/components/shared/page-shell";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { industries, serviceCategories, solutions } from "@/config/navigation";
import { capabilities, contexts, pathways, stages } from "./home-content";

const title = "CubixByte | Software Engineering, AI & Digital Solutions";
const description =
  "CubixByte designs and builds custom software, AI workflows and digital platforms for teams modernising how their business runs.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "/",
    images: ["/brand/social/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/brand/social/twitter-image.png"],
  },
};

const section = "py-14 md:py-20 border-t border-border";
const capabilityIcons = [
  CodeXml,
  Workflow,
  Cloud,
  Layers,
  Users,
  ChartNoAxesColumnIncreasing,
];
const heading = "typography-h2 mt-4 mb-10 max-w-[24ch] text-balance";
const split = "grid gap-8 lg:grid-cols-2 lg:gap-16";

function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        size={18}
        className="shrink-0 text-primary"
      />
    </Link>
  );
}

export default function Home() {
  return (
    <PageShell
      artwork="hero"
      title={
        <span className="block max-w-[18ch] text-balance">
          Build the systems{" "}
          <span className="md:block">
            your <span className="text-primary">next chapter</span>
          </span>{" "}
          depends on
        </span>
      }
    >
      <div className="pb-(--layout-section-spacing)">
        <p className="typography-body-large max-w-xl">
          CubixByte brings software engineering, AI and product design together
          to connect the work your teams do with the products your customers
          use.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="/contact">
            Start a project <ArrowUpRight aria-hidden="true" size={18} />
          </ButtonLink>
          <ButtonLink href="#capabilities" variant="outline">
            Explore capabilities <ArrowDown aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
      </div>

      <section className={`${section} ${split}`}>
        <h2 className="typography-h2 text-balance">
          Ambition rarely arrives as a clean brief
        </h2>
        <div className="typography-body space-y-5 text-muted-foreground">
          <p>
            “Let customers change their own orders” sounds simple. Then you find
            out the warehouse prints a pick list at noon, finance locks invoices
            at three and support tracks exceptions in a spreadsheet.
          </p>
          <p>
            Before anyone draws a new screen, someone has to answer a harder
            question.{" "}
            <strong className="mt-4 block typography-h5 text-foreground">
              When is it still safe to change an order?
            </strong>
          </p>
        </div>
      </section>

      <section className="rounded-lg bg-surface-inverse px-6 py-12 text-foreground-inverse md:p-16">
        <h2 className="typography-h2">We make complexity usable</h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {[
            [
              "Understand the system",
              "Follow the order across teams. Find out who can change it and which record each person trusts.",
            ],
            [
              "Shape the right intervention",
              "A shared rule for changes may solve more than a new portal. Decide what to keep before choosing what to build.",
            ],
            [
              "Engineer it to hold up",
              "Make the rule work even when two people edit at once or the warehouse connection drops.",
            ],
          ].map(([name, copy], index) => (
            <div key={name} className="border-t border-jade pt-5">
              <span className="typography-label text-jade">0{index + 1}</span>
              <h3 className="typography-h5 my-3">{name}</h3>
              <p className="typography-body text-mineral">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="capabilities" className="py-16 md:py-24 scroll-mt-20">
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className={heading}>The parts that make the whole work</h2>
        <div className="mb-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map(({ label, items }, index) => {
            const Icon = capabilityIcons[index];
            return (
              <div
                key={label}
                className="flex flex-col items-start bg-surface p-6 xl:p-8"
              >
                <Icon aria-hidden="true" className="mb-5 size-8 text-primary" />
                <h3 className="typography-h5">{label}</h3>
                <p className="typography-body my-4 grow text-muted-foreground">
                  {capabilities[label]}
                </p>
                <TextLink href={items[0].href}>{items[0].label}</TextLink>
              </div>
            );
          })}
        </div>
        <ButtonLink href="/services" variant="outline">
          Explore all services
        </ButtonLink>
      </section>

      <section className={`${section} ${split}`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>What we can build</Eyebrow>
          <h2 className={heading}>From capability to system</h2>
          <TextLink href="/solutions">All solutions</TextLink>
        </div>
        <ul className="divide-y divide-border">
          {solutions
            .filter(({ href }) => pathways[href])
            .map(({ label, href }) => (
              <li key={href} className="py-6 first:pt-0">
                <h3 className="typography-h5">
                  <TextLink href={href}>{label}</TextLink>
                </h3>
                <p className="typography-body mt-2 text-muted-foreground">
                  {pathways[href]}
                </p>
              </li>
            ))}
        </ul>
      </section>

      <section className={section}>
        <Eyebrow>Industries</Eyebrow>
        <h2 className={heading}>Designed for real environments</h2>
        <ul className="mb-8 grid gap-x-12 md:grid-cols-2">
          {industries.map(({ label, href }) => (
            <li key={href} className="border-t border-border-strong">
              <details className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-3 py-5 font-semibold">
                  {label}
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-primary group-open:rotate-45"
                  />
                </summary>
                <p className="typography-body mb-3 text-muted-foreground">
                  {contexts[href]}
                </p>
                <div className="pb-5">
                  <TextLink href={href}>{`Explore ${label}`}</TextLink>
                </div>
              </details>
            </li>
          ))}
        </ul>
        <TextLink href="/industries">Explore all industries</TextLink>
      </section>

      <section className={section}>
        <Eyebrow>How we work</Eyebrow>
        <h2 className={heading}>Clarity before velocity</h2>
        <ol className="mb-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stages.map(([name, copy], index) => (
            <li key={name}>
              <span className="typography-label flex items-center gap-4 text-primary after:h-px after:grow after:bg-border-strong">
                <span className="grid size-12 place-items-center rounded-full bg-surface-muted text-foreground">
                  0{index + 1}
                </span>
              </span>
              <h3 className="typography-h5 my-3">{name}</h3>
              <p className="typography-body text-muted-foreground">{copy}</p>
            </li>
          ))}
        </ol>
        <TextLink href="/process">Our delivery process</TextLink>
      </section>

      <section className={`${section} ${split}`}>
        {/* TODO: Add client evidence only after approval of scope, attribution and results. */}
        <div>
          <Eyebrow>Work and proof</Eyebrow>
          <h2 className={heading}>When can a customer change an order?</h2>
          <TextLink href="/work">Explore our work</TextLink>
        </div>
        <div className="rounded-lg bg-surface-muted p-6 md:p-10">
          <Eyebrow>Illustrative architecture example</Eyebrow>
          <h3 className="typography-h4 my-5">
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

      <section className="border-t border-border pt-(--layout-section-spacing)">
        <Eyebrow>Start with the real challenge</Eyebrow>
        <h2 className={heading}>
          What would you change if your systems could keep up?
        </h2>
        <div className="flex flex-wrap items-center gap-6">
          <ButtonLink href="/contact">
            Start a project <ArrowUpRight aria-hidden="true" size={18} />
          </ButtonLink>
          <TextLink href="/contact">Contact us</TextLink>
        </div>
      </section>
    </PageShell>
  );
}
