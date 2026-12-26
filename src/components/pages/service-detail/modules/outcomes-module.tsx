import type { Section } from "@/content/services/types";
import { RefreshCw } from "lucide-react";
import { Eyebrow } from "@/components/ui";
export function OutcomesModule({
  kind,
  title,
  items,
}: Section & { kind: "risk" | "evaluation" }) {
  if (kind === "risk")
    return (
      <section>
        <Eyebrow>Illustrative risk matrix</Eyebrow>
        <h2 className="typography-h2">{title}</h2>
        <table className="mt-10 w-full table-fixed border-separate border-spacing-1 text-left text-sm md:text-base">
          <thead>
            <tr>
              <td className="w-1/5" />
              <th scope="col">Easier to reach</th>
              <th scope="col">Limited access</th>
            </tr>
          </thead>
          <tbody>
            {["High impact", "Lower impact"].map((impact, row) => (
              <tr key={impact}>
                <th scope="row" className="text-xs sm:text-base">
                  {impact}
                </th>
                {items.slice(row * 2, row * 2 + 2).map(([name, body], i) => (
                  <td
                    key={name}
                    className={`p-2 align-top [overflow-wrap:anywhere] sm:p-6 ${row + i === 0 ? "bg-forest text-ivory" : row + i === 2 ? "bg-surface" : "bg-mineral"}`}
                  >
                    <strong className="mb-2 block md:typography-h5">
                      {name}
                    </strong>
                    {body}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  return (
    <section className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <Eyebrow>Evaluation loop</Eyebrow>
        <h2 className="typography-h2">{title}</h2>
        <div
          aria-hidden
          className="relative mx-auto mt-8 grid aspect-square w-2/3 max-w-xs place-items-center rounded-full border border-primary"
        >
          <RefreshCw className="size-14 text-primary" />
          {items.map(([name], i) => (
            <span
              key={name}
              className={`absolute rounded-full bg-forest px-3 py-2 text-sm text-ivory ${["-top-4", "-right-9", "-bottom-4", "-left-9"][i]}`}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <ol>
        {items.map(([name, body], i) => (
          <li key={name} className="border-t border-border-strong py-5">
            <h3 className="typography-h5">
              0{i + 1} / {name}
            </h3>
            <p className="mt-2">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
