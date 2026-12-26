import { ArrowDownRight, ArrowUpRight, BarChart3, Wallet } from "lucide-react";

const candles = [
  { x: 18, o: 58, c: 44, h: 36, l: 64, up: true },
  { x: 38, o: 45, c: 52, h: 40, l: 60, up: false },
  { x: 58, o: 51, c: 38, h: 30, l: 55, up: true },
  { x: 78, o: 39, c: 30, h: 24, l: 46, up: true },
  { x: 98, o: 32, c: 42, h: 26, l: 48, up: false },
  { x: 118, o: 41, c: 28, h: 20, l: 44, up: true },
  { x: 138, o: 29, c: 34, h: 22, l: 40, up: false },
  { x: 158, o: 33, c: 22, h: 15, l: 38, up: true },
  { x: 178, o: 24, c: 19, h: 12, l: 30, up: true },
  { x: 198, o: 20, c: 28, h: 14, l: 35, up: false },
  { x: 218, o: 27, c: 17, h: 10, l: 32, up: true },
  { x: 238, o: 18, c: 14, h: 9, l: 24, up: true },
];

const sampleAssets = [
  { symbol: "BTC / USDT", label: "Sample Asset A", trend: "up" },
  { symbol: "ETH / USDT", label: "Sample Asset B", trend: "up" },
  { symbol: "SOL / USDT", label: "Sample Asset C", trend: "down" },
];

/**
 * Original decorative CSS/SVG mockup representing the Apex Crypto Exchange
 * dashboard concept using strictly illustrative data. Not real market data.
 */
export function ApexCryptoCoverMockup({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <figure className={compact ? "m-0 h-full w-full" : "m-0"}>
      <div
        role="img"
        aria-label="Illustrative product mockup for Apex Crypto Exchange showing a trading pair header, illustrative candlestick chart, sample asset table, and compact portfolio summary."
        className={
          compact
            ? "relative flex h-full w-full flex-col justify-center overflow-hidden bg-surface-muted p-4"
            : "relative overflow-hidden rounded-xl border border-border bg-surface-muted px-4 py-6 sm:px-8 sm:py-10 md:px-10 md:py-12"
        }
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none mx-auto w-full overflow-hidden rounded-xl border border-border-strong bg-surface shadow-lg ${
            compact ? "max-w-[30rem]" : "max-w-5xl"
          }`}
        >
          {/* Header bar */}
          <div className="flex items-center justify-between border-b border-border bg-deep-forest px-3.5 py-2.5 text-foreground-inverse sm:px-5 sm:py-3">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-accent text-deep-forest">
                <BarChart3 size={13} />
              </span>
              <span className="font-display text-xs font-bold tracking-tight sm:text-sm">
                Apex Exchange
              </span>
            </div>
            <span className="rounded-full bg-forest px-2.5 py-0.5 font-mono text-[10px] text-foreground-inverse/90">
              Illustrative View
            </span>
          </div>

          <div
            className={
              compact
                ? "grid grid-cols-1 gap-3 bg-background p-3 sm:grid-cols-[1.55fr_1fr]"
                : "grid grid-cols-1 gap-4 bg-background p-4 sm:p-5 lg:grid-cols-[1.65fr_1fr]"
            }
          >
            {/* Market chart card */}
            <div className="rounded-lg border border-border bg-surface p-3 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
                <div>
                  <span className="font-display text-xs font-bold text-foreground sm:text-sm">
                    BTC / USDT
                  </span>
                  <span className="ml-2 font-mono text-[10px] text-muted-foreground">
                    Sample pair
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-medium text-primary">
                  <ArrowUpRight size={11} />
                  Chart preview
                </span>
              </div>

              {/* Clean SVG candlestick chart */}
              <svg
                viewBox="0 0 256 76"
                className="h-24 w-full sm:h-32 md:h-40"
                preserveAspectRatio="none"
              >
                <line x1="0" y1="20" x2="256" y2="20" stroke="var(--border)" strokeWidth="0.7" />
                <line x1="0" y1="40" x2="256" y2="40" stroke="var(--border)" strokeWidth="0.7" />
                <line x1="0" y1="60" x2="256" y2="60" stroke="var(--border)" strokeWidth="0.7" />
                {candles.map((c) => {
                  const top = Math.min(c.o, c.c);
                  const height = Math.max(Math.abs(c.o - c.c), 3);
                  const fill = c.up ? "var(--primary)" : "var(--muted-foreground)";
                  return (
                    <g key={c.x}>
                      <line
                        x1={c.x}
                        y1={c.h}
                        x2={c.x}
                        y2={c.l}
                        stroke={fill}
                        strokeWidth="1.2"
                      />
                      <rect
                        x={c.x - 4.5}
                        y={top}
                        width="9"
                        height={height}
                        rx="1.5"
                        fill={fill}
                        opacity={c.up ? 0.92 : 0.45}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right column: asset table + compact portfolio */}
            <div className="flex flex-col gap-2.5">
              <div className="rounded-lg border border-border bg-surface p-3">
                <span className="font-mono text-[10px] font-medium tracking-[0.06em] uppercase text-muted-foreground">
                  Market Overview
                </span>
                <ul className="mt-2 divide-y divide-border">
                  {sampleAssets.map((asset) => (
                    <li
                      key={asset.symbol}
                      className="flex items-center justify-between py-2 first:pt-1 last:pb-0"
                    >
                      <div>
                        <span className="block text-[11px] font-semibold text-foreground">
                          {asset.symbol}
                        </span>
                        {!compact && (
                          <span className="block text-[10px] text-muted-foreground">
                            {asset.label}
                          </span>
                        )}
                      </div>
                      <span
                        className={
                          asset.trend === "up"
                            ? "inline-flex items-center gap-0.5 font-mono text-[10px] font-medium text-primary"
                            : "inline-flex items-center gap-0.5 font-mono text-[10px] font-medium text-muted-foreground"
                        }
                      >
                        {asset.trend === "up" ? (
                          <ArrowUpRight size={11} />
                        ) : (
                          <ArrowDownRight size={11} />
                        )}
                        Sample
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {!compact && (
                <div className="rounded-lg border border-border bg-deep-forest p-3 text-foreground-inverse">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-foreground-inverse/75">
                      Portfolio Summary
                    </span>
                    <Wallet size={13} className="text-accent" />
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-2 w-20 rounded-full bg-foreground-inverse/85" />
                    <div className="h-2 w-10 rounded-full bg-accent" />
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-forest">
                    <div className="h-full w-2/3 rounded-full bg-accent" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {!compact && (
        <figcaption className="typography-caption mt-3 text-muted-foreground">
          Illustrative interface mockup using sample visual data — does not
          represent real market prices, balances, or an actual application
          screenshot.
        </figcaption>
      )}
    </figure>
  );
}
