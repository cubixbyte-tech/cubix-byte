"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Home,
  ShoppingCart,
  User,
  Settings,
} from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";
import { capabilities } from "@/content/services/details/custom-software-development";

function ProductPreview({ item }: { item: (typeof capabilities)[number] }) {
  return (
    <figure
      aria-label="Illustrative software interface"
      className="flex overflow-hidden rounded-lg border border-border-strong bg-surface shadow-lg"
    >
      <div
        aria-hidden
        className="hidden flex-col items-center justify-around gap-6 bg-forest px-5 py-7 text-mineral sm:flex"
      >
        {[Home, Box, ShoppingCart, User, Settings].map((Icon, i) => (
          <Icon key={i} className={i === 1 ? "text-jade" : ""} />
        ))}
      </div>
      <div className="min-w-0 flex-1 p-4 sm:p-8">
        <div className="typography-label mb-4 text-muted-foreground">Illustrative interface</div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="typography-h4">{item.title}</strong>
          <span className="rounded-full bg-mineral px-3 py-1 text-sm font-semibold">
            {item.status}
          </span>
        </div>
        {item.id === "portal" ? (
          <>
            <ol className="relative my-8 grid grid-cols-3 before:absolute before:top-3 before:inset-x-1/6 before:h-0.5 before:bg-linear-to-r before:from-primary before:from-50% before:to-border before:to-50% text-center text-xs font-semibold sm:text-base">
              {["Confirmed", "Preparing", "Dispatched"].map((status, i) => (
                <li
                  key={status}
                  aria-current={i === 1 ? "step" : undefined}
                  className="relative"
                >
                  <span
                    aria-hidden
                    className={`relative mx-auto mb-3 grid size-6 place-items-center rounded-full border-2 ${i === 0 ? "border-primary bg-primary text-ivory" : i === 1 ? "border-primary bg-surface" : "border-border-strong bg-surface"}`}
                  >
                    {i === 0 ? (
                      <Check size={16} />
                    ) : i === 1 ? (
                      <span className="size-3 rounded-full bg-primary" />
                    ) : null}
                  </span>
                  {status}
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <div>
                Delivery date
                <strong className="typography-h4 block">16 May</strong>
              </div>
              <ButtonLink href="#simulation" size="small">
                Request change
              </ButtonLink>
            </div>
          </>
        ) : (
          <dl className="mt-6 divide-y divide-border">
            {item.rows.map(([label, value], i) => (
              <div
                key={label}
                className="flex flex-wrap items-center justify-between gap-2 py-4 text-sm sm:text-base"
              >
                <dt className={item.id === "api" ? "font-mono" : ""}>
                  {label}
                </dt>
                <dd
                  className={`flex items-center gap-2 font-semibold ${item.id === "reporting" ? "flex-1" : ""}`}
                >
                  {item.id === "reporting" && (
                    <span
                      aria-hidden
                      className="h-2 flex-1 rounded-full bg-mineral"
                    >
                      <span
                        className="block h-full rounded-full bg-primary"
                        style={{ width: (parseInt(value) / 42) * 100 + "%" }}
                      />
                    </span>
                  )}

                  {item.id === "automation" && i < 2 && (
                    <Check aria-hidden className="size-4 text-primary" />
                  )}
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </figure>
  );
}

export function SoftwareCapabilities() {
  const [selected, select] = useState(0);
  const item = capabilities[selected];
  return (
    <section aria-labelledby="capabilities-title">
      <Eyebrow>SOFTWARE CAPABILITIES</Eyebrow>
      <h2 id="capabilities-title" className="typography-h2 text-balance">
        What we can build around your business.
      </h2>
      <p className="typography-body-large mt-4 max-w-[64ch] text-muted-foreground">
        Explore new products, business systems and integrations. The examples
        below demonstrate possible capabilities, not completed client projects.
      </p>
      <div className="mt-10 grid items-center gap-6 lg:grid-cols-[.85fr_1.3fr] lg:gap-16">
        <label className="grid gap-2 font-semibold lg:hidden">
          Choose a capability
          <select
            value={selected}
            onChange={(e) => select(Number(e.target.value))}
            className="w-full rounded-md border border-border-strong bg-surface p-3"
          >
            {capabilities.map(({ label }, i) => (
              <option value={i} key={label}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <div
          role="tablist"
          aria-label="Software capabilities"
          aria-orientation="vertical"
          className="hidden divide-y divide-border-strong lg:block"
        >
          {capabilities.map(({ label, id }, i) => (
            <button
              type="button"
              role="tab"
              id={"cap-" + id}
              aria-selected={i === selected}
              aria-controls={"preview-" + id}
              key={id}
              tabIndex={i === selected ? 0 : -1}
              className="flex min-h-16 w-full cursor-pointer motion-safe:transition-colors duration-fast items-center gap-4 border-l-4 border-l-transparent px-4 py-4 text-left text-lg hover:text-primary aria-selected:border-l-primary aria-selected:bg-mineral/80 aria-selected:font-bold aria-selected:text-primary xl:text-xl"
              onClick={() => select(i)}
              onKeyDown={(e) => {
                const count = capabilities.length;
                let next;
                switch (e.key) {
                  case "ArrowDown":
                    next = (i + 1) % count;
                    break;
                  case "ArrowUp":
                    next = (i + count - 1) % count;
                    break;
                  case "Home":
                    next = 0;
                    break;
                  case "End":
                    next = count - 1;
                    break;
                  default:
                    return;
                }
                e.preventDefault();
                select(next);
                document
                  .getElementById("cap-" + capabilities[next].id)
                  ?.focus();
              }}
            >
              <span className="typography-label">0{i + 1}</span>
              {label}
              {i === selected && (
                <ArrowRight aria-hidden className="ml-auto size-5 shrink-0" />
              )}
            </button>
          ))}
        </div>
        <div className="min-w-0">
          {capabilities.map(({ id, label }, i) => (
            <div
              role="tabpanel"
              id={"preview-" + id}
              aria-label={label}
              hidden={i !== selected}
              key={id}
            >
              {i === selected && (
                <>
                  <ProductPreview item={item} />
                  <h3 className="typography-h4 mt-8">{label}</h3>
                  <p className="typography-body-large mt-3">{item.copy}</p>
                  <Link
                    className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
                    href={item.href}
                  >
                    {item.link}
                    <ArrowUpRight aria-hidden size={18} />
                  </Link>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
