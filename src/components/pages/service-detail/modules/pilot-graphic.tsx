import type { HeroVisual } from "../service-detail-types";
import styles from "./pilot-graphic.module.css";

const descriptions = {
  record: "Sales, finance and operations read and update one order record.",
  review:
    "Order signals feed a model. A planner can approve or revise its suggestion before purchasing.",
  perimeter:
    "An unusual export request crosses the identity layer and stops at the application policy before reaching the data.",
};

export function PilotGraphic({ visual }: { visual: HeroVisual }) {
  return (
    <svg
      role="img"
      aria-label={descriptions[visual]}
      viewBox="0 0 520 390"
      className="w-full text-jade"
      fill="none"
    >
      <defs>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1" fill="currentColor" opacity=".32" />
        </pattern>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="var(--palette-jade)" stopOpacity=".5" />
          <stop offset="1" stopColor="var(--palette-forest)" stopOpacity=".8" />
        </linearGradient>
      </defs>
      <rect width="520" height="390" fill="url(#dots)" />
      {visual === "record" ? (
        <>
          <g stroke="currentColor">
            <ellipse
              cx="260"
              cy="190"
              rx="196"
              ry="134"
              strokeDasharray="2 6"
            />
            <path
              className={styles.flow}
              strokeWidth="2"
              d="M64 99V190H456V99M260 190V320"
            />
            {[24, 12, 0].map((d) => (
              <rect
                key={d}
                x="170"
                y={126 + d}
                width="180"
                height="110"
                rx="12"
                fill={d ? "var(--palette-forest)" : "url(#glass)"}
              />
            ))}
            <path d="M195 194h130m-130 18h70" strokeWidth="4" />
          </g>
          <g textAnchor="middle" fill="var(--palette-ivory)" fontSize="21">
            <text x="260" y="169">
              Order record
            </text>
            {[
              ["Sales", 64, 82],
              ["Finance", 456, 82],
              ["Operations", 260, 355],
            ].map(([name, x, y]) => (
              <text key={name} x={x} y={y}>
                {name}
              </text>
            ))}
          </g>
          {[
            [64, 190],
            [456, 190],
            [260, 320],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="7" fill="currentColor" />
          ))}
        </>
      ) : visual === "review" ? (
        <>
          <g stroke="currentColor">
            {[108, 150, 192, 234, 276].map((y) => (
              <g key={y}>
                <path d={`M40 ${y} C100 ${y} 88 192 168 192`} />
                <circle cx="40" cy={y} r="6" fill="currentColor" />
              </g>
            ))}
            <circle cx="168" cy="192" r="54" fill="url(#glass)" />
            <circle cx="168" cy="192" r="65" strokeDasharray="2 6" />
            <path d="M222 192H460m-10-10 10 10-10 10M326 242V312H168V257m-8 10 8-10 8 10" />
            <path d="M326 62V320" strokeDasharray="5 6" />
            <path
              d="M326 142 376 192 326 242 276 192Z"
              fill="var(--palette-forest)"
            />
            <path d="M310 192l12 12 22-26" strokeWidth="4" />
          </g>
          <g fill="var(--palette-ivory)" textAnchor="middle" fontSize="20">
            <text x="54" y="76">
              Inputs
            </text>
            <text x="168" y="199">
              Model
            </text>
            <text x="326" y="48">
              Human review
            </text>
            <text x="454" y="162">
              Order
            </text>
            <text x="247" y="345">
              Revise
            </text>
          </g>
        </>
      ) : (
        <>
          <g stroke="currentColor" transform="translate(325 196)">
            {[155, 113, 71].map((r, i) => (
              <g key={r}>
                <circle r={r} fill="url(#glass)" opacity=".68" />
                <circle r={r - 9} strokeDasharray="2 7" />
                <path d={`M0 -${r}h24`} strokeWidth="4" />
                <text
                  x="0"
                  y={-r + 28}
                  fill="var(--palette-ivory)"
                  stroke="none"
                  textAnchor="middle"
                  fontSize="19"
                >
                  {["Identity", "Policy", "Access"][i]}
                </text>
              </g>
            ))}
            <circle r="31" fill="var(--palette-deep-forest)" />
            <text
              y="6"
              fontSize="19"
              textAnchor="middle"
              fill="var(--palette-ivory)"
              stroke="none"
            >
              Data
            </text>
          </g>
          <path
            d="M20 196h45l12-20 18 40 12-20H211"
            stroke="var(--palette-ivory)"
            strokeWidth="3"
          />
          <circle cx="212" cy="196" r="17" fill="currentColor" />
          <path
            d="M205 189l14 14m0-14-14 14"
            stroke="var(--palette-forest)"
            strokeWidth="3"
          />
          <path
            d="M212 214v52H60"
            stroke="currentColor"
            strokeDasharray="4 4"
          />
          <g fontSize="20" fill="var(--palette-ivory)">
            <text x="20" y="152">
              Export
            </text>
            <text x="20" y="295">
              Blocked
            </text>
          </g>
        </>
      )}
    </svg>
  );
}
