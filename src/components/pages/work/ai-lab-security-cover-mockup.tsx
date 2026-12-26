import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Cpu,
  Monitor,
} from "lucide-react";

/**
 * Original decorative CSS/SVG mockup representing the AI-Powered Lab Security
 * System monitoring dashboard. Strictly illustrative — not an actual screenshot.
 */
export function AiLabSecurityCoverMockup({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <figure className={compact ? "m-0 h-full w-full" : "m-0"}>
      <div
        role="img"
        aria-label="Illustrative product mockup for the AI-Powered Lab Security System showing a laboratory camera feed, workstation bounding boxes for monitors, keyboards, and mice, baseline comparison, and an alert panel."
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
          {/* Top dashboard bar */}
          <div className="flex items-center justify-between border-b border-border bg-deep-forest px-3.5 py-2.5 text-foreground-inverse sm:px-5 sm:py-3">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-accent text-deep-forest">
                <Camera size={13} />
              </span>
              <span className="font-display text-xs font-bold tracking-tight sm:text-sm">
                Lab Vision Monitor
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full bg-forest px-2.5 py-0.5 font-mono text-[10px] text-foreground-inverse/90 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                LAB-02 · CAM-04
              </span>
              <span className="rounded-full bg-forest px-2.5 py-0.5 font-mono text-[10px] text-accent">
                Active
              </span>
            </div>
          </div>

          <div
            className={
              compact
                ? "grid grid-cols-1 gap-3 bg-background p-3 sm:grid-cols-[1.5fr_1fr]"
                : "grid grid-cols-1 gap-4 bg-background p-4 sm:p-5 lg:grid-cols-[1.65fr_1fr]"
            }
          >
            {/* Simulated CV Camera Feed & Workstation Zones */}
            <div className="flex flex-col gap-3">
              <div className="relative overflow-hidden rounded-lg border border-border bg-surface p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium tracking-[0.06em] uppercase text-muted-foreground">
                    Live Detection Feed · Zone A
                  </span>
                  <span className="font-mono text-[10px] text-primary">
                    YOLOv8
                  </span>
                </div>

                {/* Workstation grid with bounding boxes */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Workstation PC-01 — Complete */}
                  <div className="relative rounded-md border border-dashed border-primary/60 bg-surface-muted/45 p-2.5 sm:p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold text-foreground">
                        PC-01
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary">
                        <CheckCircle2 size={10} /> OK
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded border border-primary/50 bg-surface px-1.5 py-0.5 font-mono text-[9px] text-foreground">
                        Monitor
                      </span>
                      <span className="rounded border border-primary/50 bg-surface px-1.5 py-0.5 font-mono text-[9px] text-foreground">
                        Keyboard
                      </span>
                      <span className="rounded border border-primary/50 bg-surface px-1.5 py-0.5 font-mono text-[9px] text-foreground">
                        Mouse
                      </span>
                      {!compact && (
                        <span className="rounded border border-primary/50 bg-surface px-1.5 py-0.5 font-mono text-[9px] text-foreground">
                          CPU Tower
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Workstation PC-02 — Missing item alert */}
                  <div className="relative rounded-md border border-dashed border-warning bg-warning-surface/55 p-2.5 sm:p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold text-foreground">
                        PC-02
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold text-warning">
                        <AlertTriangle size={10} /> Missing
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded border border-primary/50 bg-surface px-1.5 py-0.5 font-mono text-[9px] text-foreground">
                        Monitor
                      </span>
                      <span className="rounded border border-dashed border-warning bg-surface px-1.5 py-0.5 font-mono text-[9px] font-medium text-warning">
                        Mouse?
                      </span>
                      <span className="rounded border border-primary/50 bg-surface px-1.5 py-0.5 font-mono text-[9px] text-foreground">
                        Keyboard
                      </span>
                    </div>
                  </div>
                </div>

                {/* Baseline vs Current comparison bar */}
                {!compact && (
                  <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3">
                    <div className="rounded-md border border-border bg-background p-2.5">
                      <span className="font-mono text-[9px] font-medium tracking-[0.06em] uppercase text-muted-foreground">
                        Baseline Capture
                      </span>
                      <div className="mt-1.5 flex items-center gap-2 text-foreground">
                        <Monitor size={12} className="text-primary" />
                        <span className="typography-caption">
                          All mapped items present
                        </span>
                      </div>
                    </div>
                    <div className="rounded-md border border-warning/40 bg-warning-surface/35 p-2.5">
                      <span className="font-mono text-[9px] font-medium tracking-[0.06em] uppercase text-warning">
                        Current Capture
                      </span>
                      <div className="mt-1.5 flex items-center gap-2 text-foreground">
                        <AlertTriangle size={12} className="text-warning" />
                        <span className="typography-caption">
                          1 discrepancy at PC-02
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Alert & Status Panel */}
            <div className="flex flex-col gap-2.5">
              <div className="rounded-lg border border-warning/40 bg-surface p-3">
                <div className="flex items-center gap-1.5 text-warning">
                  <AlertTriangle size={13} />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.05em] uppercase">
                    Monitoring Alert
                  </span>
                </div>
                <p className="typography-caption mt-1.5 font-semibold text-foreground">
                  Potential missing peripheral
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                  Zone A · Workstation PC-02
                </p>
              </div>

              <div className="rounded-lg border border-border bg-surface p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium tracking-[0.05em] uppercase text-muted-foreground">
                    Pipeline Status
                  </span>
                  <Cpu size={12} className="text-primary" />
                </div>
                <ul className="space-y-1.5">
                  <li className="flex items-center justify-between text-[11px] text-foreground">
                    <span>Zone Mapping</span>
                    <span className="font-mono text-[10px] text-primary">
                      Ready
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-t border-border pt-1.5 text-[11px] text-foreground">
                    <span>Baseline Diff</span>
                    <span className="font-mono text-[10px] text-primary">
                      Active
                    </span>
                  </li>
                  {!compact && (
                    <li className="flex items-center justify-between border-t border-border pt-1.5 text-[11px] text-foreground">
                      <span>Capture Log</span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        Scheduled
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!compact && (
        <figcaption className="typography-caption mt-3 text-muted-foreground">
          Illustrative product mockup — represents the laboratory monitoring
          dashboard workflow and is not an actual application screenshot.
        </figcaption>
      )}
    </figure>
  );
}
