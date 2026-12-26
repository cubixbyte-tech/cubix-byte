import {
  FolderKanban,
  HardHat,
  Package,
  Receipt,
  Users,
  WifiOff,
} from "lucide-react";

/**
 * Original, decorative CSS mockup representing BuildMate's mobile expense
 * management workspace. Strictly illustrative — not an actual app screenshot.
 */
export function BuildMateCoverMockup({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <figure className={compact ? "m-0 h-full w-full" : "m-0"}>
      <div
        role="img"
        aria-label="Illustrative mobile application mockup for BuildMate showing a dashboard, project cards, expense summary, and labour payment section."
        className={
          compact
            ? "relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-muted p-4"
            : "relative overflow-hidden rounded-xl border border-border bg-surface-muted px-5 py-8 sm:px-8 sm:py-10 md:px-12 md:py-14"
        }
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none mx-auto flex max-w-5xl items-center justify-center ${
            compact ? "scale-[0.72] gap-4 sm:scale-[0.8]" : "gap-6 lg:gap-8"
          }`}
        >
          {/* Left supporting panel (desktop/tablet) */}
          <div className="hidden w-64 shrink-0 rounded-2xl border border-border bg-surface p-5 shadow-md md:block lg:w-72">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="typography-label text-muted-foreground">
                EXPENSE SUMMARY
              </span>
              <Receipt size={15} className="text-primary" />
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="typography-caption text-foreground">
                    Labour payments
                  </span>
                  <span className="typography-label text-muted-foreground">
                    Category
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div className="h-full w-4/5 rounded-full bg-primary" />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="typography-caption text-foreground">
                    Material purchases
                  </span>
                  <span className="typography-label text-muted-foreground">
                    Category
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div className="h-full w-3/5 rounded-full bg-accent" />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="typography-caption text-foreground">
                    Daily expenses
                  </span>
                  <span className="typography-label text-muted-foreground">
                    Category
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div className="h-full w-2/5 rounded-full bg-forest" />
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-border bg-background p-3">
              <div className="flex items-center gap-2 text-foreground">
                <WifiOff size={14} className="shrink-0 text-primary" />
                <span className="typography-caption font-medium">
                  Offline-capable ledger
                </span>
              </div>
              <p className="typography-caption mt-1 text-muted-foreground">
                Local site entries stored securely on device.
              </p>
            </div>
          </div>

          {/* Primary mobile device frame */}
          <div className="w-full max-w-[19rem] rounded-[2rem] border border-border-strong bg-surface p-3 shadow-lg sm:max-w-[20rem]">
            <div className="overflow-hidden rounded-[1.4rem] border border-border bg-background">
              {/* App header */}
              <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-deep-forest text-foreground-inverse">
                    <HardHat size={14} />
                  </span>
                  <span className="font-display text-sm font-bold tracking-tight text-foreground">
                    BuildMate
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-[10px] font-medium text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Offline
                </span>
              </div>

              <div className="space-y-3.5 p-3.5">
                {/* Dashboard expense summary card */}
                <div className="rounded-xl bg-deep-forest p-4 text-foreground-inverse">
                  <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-foreground-inverse/75">
                    Site Expense Summary
                  </span>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-2.5 w-24 rounded-full bg-foreground-inverse/90" />
                    <div className="h-2.5 w-10 rounded-full bg-accent" />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-forest p-2.5">
                      <span className="block text-[10px] text-foreground-inverse/75">
                        Labour
                      </span>
                      <div className="mt-1.5 h-1.5 w-12 rounded-full bg-accent" />
                    </div>
                    <div className="rounded-lg bg-forest p-2.5">
                      <span className="block text-[10px] text-foreground-inverse/75">
                        Materials
                      </span>
                      <div className="mt-1.5 h-1.5 w-10 rounded-full bg-foreground-inverse/60" />
                    </div>
                  </div>
                </div>

                {/* Project cards */}
                <div>
                  <div className="mb-2 flex items-center justify-between px-0.5">
                    <span className="font-mono text-[10px] font-medium tracking-[0.06em] uppercase text-muted-foreground">
                      Projects
                    </span>
                    <FolderKanban size={12} className="text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <div className="rounded-lg border border-border bg-surface p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">
                          Commercial Block A
                        </span>
                        <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-medium text-foreground">
                          Active
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                        <div className="h-full w-2/3 rounded-full bg-primary" />
                      </div>
                    </div>

                    <div className="rounded-lg border border-border bg-surface p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">
                          Residential Site B
                        </span>
                        <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-medium text-foreground">
                          Active
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                        <div className="h-full w-1/2 rounded-full bg-accent" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Labour payments section */}
                <div className="rounded-lg border border-border bg-surface p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-medium tracking-[0.06em] uppercase text-muted-foreground">
                      Labour Payments
                    </span>
                    <Users size={12} className="text-primary" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between border-t border-border pt-2">
                      <span className="text-xs text-foreground">
                        Daily site crew
                      </span>
                      <span className="font-mono text-[10px] font-medium text-primary">
                        Recorded
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-border pt-2">
                      <span className="text-xs text-foreground">
                        Masonry team
                      </span>
                      <span className="font-mono text-[10px] font-medium text-muted-foreground">
                        Ledger
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right supporting panel (large desktop) */}
          <div className="hidden w-64 shrink-0 rounded-2xl border border-border bg-surface p-5 shadow-md lg:block lg:w-72">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="typography-label text-muted-foreground">
                RECENT ENTRIES
              </span>
              <Package size={15} className="text-primary" />
            </div>

            <div className="mt-4 divide-y divide-border">
              <div className="flex items-center gap-3 pb-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-muted text-primary">
                  <Package size={14} />
                </span>
                <div className="min-w-0">
                  <span className="typography-caption block font-semibold text-foreground">
                    Material purchase
                  </span>
                  <span className="typography-caption block text-muted-foreground">
                    Cement &amp; aggregate log
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 py-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-muted text-primary">
                  <Users size={14} />
                </span>
                <div className="min-w-0">
                  <span className="typography-caption block font-semibold text-foreground">
                    Daily labour log
                  </span>
                  <span className="typography-caption block text-muted-foreground">
                    Site-wise payment entry
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-muted text-primary">
                  <Receipt size={14} />
                </span>
                <div className="min-w-0">
                  <span className="typography-caption block font-semibold text-foreground">
                    Daily expense report
                  </span>
                  <span className="typography-caption block text-muted-foreground">
                    Project-level summary
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!compact && (
        <figcaption className="typography-caption mt-3 text-muted-foreground">
          Illustrative interface mockup — represents the BuildMate workflow and is
          not an actual application screenshot.
        </figcaption>
      )}
    </figure>
  );
}
