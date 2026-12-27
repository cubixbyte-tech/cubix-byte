import { ArrowDownRight, Building2, CalendarDays, CheckCircle2, ChevronRight, Circle, Clapperboard, GraduationCap, LayoutDashboard, MapPin, Package, ShieldCheck, Wallet } from "lucide-react";
import type { IndustryDepth } from "@/content/industries/depth";
import { Eyebrow } from "@/components/ui";

type Concept = IndustryDepth["concept"];
type Row = Concept["rows"][number];
const icons = { calendar: CalendarDays, ledger: Wallet, commerce: Package, learning: GraduationCap, booking: CalendarDays, dispatch: MapPin, property: Building2, tenant: ShieldCheck, project: LayoutDashboard, media: Clapperboard };

function Status({ value }: { value: string }) {
  return <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground"><span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true"/>{value}</span>;
}

function RowContent({ row }: { row: Row }) {
  return <><div className="min-w-0"><p className="typography-body-small font-semibold">{row.name}</p><p className="typography-caption mt-1 text-muted-foreground">{row.note}</p></div><Status value={row.value}/></>;
}

function CalendarView({ rows }: { rows: Concept["rows"] }) {
  return <div className="space-y-3">{rows.map((row,i)=><div key={row.name} className="grid grid-cols-[3.5rem_1fr] items-start gap-3"><span className="typography-label pt-3 text-muted-foreground">{row.name}</span><div className={"rounded-lg border-l-4 border-primary bg-surface-muted p-3 "+(i===1?"sm:ml-5":"")}><p className="typography-body-small font-semibold">{row.value}</p><p className="typography-caption mt-1 text-muted-foreground">{row.note}</p></div></div>)}</div>;
}

function LedgerView({ rows }: { rows: Concept["rows"] }) {
  return <div className="divide-y divide-border"><div className="flex justify-between pb-3 typography-label text-muted-foreground"><span>Reference / event</span><span>Match status</span></div>{rows.map(row=><div key={row.name} className="flex items-center justify-between gap-3 py-4"><RowContent row={row}/></div>)}</div>;
}

function CommerceView({ rows }: { rows: Concept["rows"] }) {
  return <div className="grid grid-cols-2 gap-3">{rows.map((row,i)=><div key={row.name} className="min-w-0 rounded-lg border border-border p-3"><div className="mb-3 flex h-16 items-center justify-center rounded-md bg-surface-muted"><Package size={25+i*3} className="text-primary" aria-hidden="true"/></div><p className="typography-body-small font-semibold">{row.name}</p><p className="typography-caption my-2 text-muted-foreground">{row.note}</p><Status value={row.value}/></div>)}</div>;
}

function LearningView({ rows }: { rows: Concept["rows"] }) {
  return <ol className="space-y-0">{rows.map((row,i)=><li key={row.name} className="grid grid-cols-[2rem_1fr] gap-3"><div className="flex flex-col items-center"><span className={"flex size-8 items-center justify-center rounded-full "+(i===0?"bg-primary text-foreground-inverse":"border border-border-strong text-primary")}>{i===0?<CheckCircle2 size={17} aria-hidden="true"/>:<Circle size={12} aria-hidden="true"/>}</span>{i<rows.length-1&&<span className="min-h-10 flex-1 w-px bg-border-strong"/>}</div><div className="flex flex-wrap items-start justify-between gap-2 pb-6"><RowContent row={row}/></div></li>)}</ol>;
}

function BookingView({ rows }: { rows: Concept["rows"] }) {
  return <div><div className="mb-4 rounded-lg bg-surface-inverse p-4 text-foreground-inverse"><CalendarDays size={24} aria-hidden="true"/><p className="typography-label mt-3 text-mineral">12–15 Sep</p><p className="typography-h4 mt-1 text-foreground-inverse">Your stay</p></div><div className="divide-y divide-border">{rows.map(row=><div key={row.name} className="flex items-center justify-between gap-2 py-3"><RowContent row={row}/></div>)}</div></div>;
}

function DispatchView({ rows }: { rows: Concept["rows"] }) {
  return <div className="rounded-lg bg-surface-muted p-4"><div className="mb-4 grid grid-cols-4 items-center gap-1" aria-hidden="true">{rows.map((row,i)=><div key={row.name} className="flex min-w-0 items-center"><span className={"flex size-8 shrink-0 items-center justify-center rounded-full border border-primary "+(i<2?"bg-primary text-foreground-inverse":"bg-surface text-primary")}><MapPin size={16}/></span>{i<3&&<span className="h-0.5 flex-1 bg-primary/50"/>}</div>)}</div><div className="divide-y divide-border-strong">{rows.map(row=><div key={row.name} className="flex items-center justify-between gap-2 py-3"><RowContent row={row}/></div>)}</div></div>;
}

function PropertyView({ rows }: { rows: Concept["rows"] }) {
  return <div><div className="mb-4 flex items-center gap-4 rounded-lg bg-surface-muted p-4"><Building2 size={38} className="shrink-0 text-primary" aria-hidden="true"/><div><p className="typography-h4">Unit 4B</p><p className="typography-caption text-muted-foreground">Example property · enquiry journey</p></div></div><ol className="divide-y divide-border">{rows.map(row=><li key={row.name} className="flex items-center justify-between gap-2 py-3"><RowContent row={row}/></li>)}</ol></div>;
}

function TenantView({ rows }: { rows: Concept["rows"] }) {
  return <div className="space-y-3">{rows.map((row,i)=><div key={row.name} className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-muted font-semibold text-primary" aria-hidden="true">{row.name.slice(0,2).toUpperCase()}</span><div className="min-w-0 flex-1"><p className="typography-body-small font-semibold">{row.name}</p><p className="typography-caption text-muted-foreground">{row.note}</p></div><Status value={row.value}/>{i===2&&<ShieldCheck size={16} className="text-primary" aria-hidden="true"/>}</div>)}</div>;
}

function ProjectView({ rows }: { rows: Concept["rows"] }) {
  return <div className="grid gap-4 sm:grid-cols-2">{rows.map((row,i)=><div key={row.name} className="min-w-0 rounded-lg bg-surface-muted p-3"><p className="typography-label text-muted-foreground">{row.value}</p><div className="mt-3 rounded-md border border-border bg-background p-3"><p className="typography-body-small font-semibold">{row.name}</p><p className="typography-caption mt-2 text-muted-foreground">{row.note}</p>{i===0?<CheckCircle2 size={17} className="mt-3 text-primary" aria-hidden="true"/>:<ArrowDownRight size={17} className="mt-3 text-primary" aria-hidden="true"/>}</div></div>)}</div>;
}

function MediaView({ rows }: { rows: Concept["rows"] }) {
  return <div className="space-y-3">{rows.map((row,i)=><div key={row.name} className="flex items-center gap-3 rounded-lg border border-border p-3"><div className={"flex aspect-video w-16 shrink-0 items-center justify-center rounded-md sm:w-24 "+(i%2?"bg-surface-muted text-primary":"bg-surface-inverse text-foreground-inverse")}><Clapperboard size={21} aria-hidden="true"/></div><div className="min-w-0 flex-1"><p className="typography-body-small font-semibold">{row.name}</p><p className="typography-caption mt-1 text-muted-foreground">{row.note}</p><div className="mt-1.5"><Status value={row.value}/></div></div><ChevronRight size={16} className="hidden shrink-0 text-muted-foreground sm:block" aria-hidden="true"/></div>)}</div>;
}

const views = { calendar: CalendarView, ledger: LedgerView, commerce: CommerceView, learning: LearningView, booking: BookingView, dispatch: DispatchView, property: PropertyView, tenant: TenantView, project: ProjectView, media: MediaView };

export function IndustryProductConcept({ concept }: { concept: Concept }) {
  const Icon = icons[concept.style];
  const View = views[concept.style];
  const dark = ["ledger","dispatch","tenant","media"].includes(concept.style);
  return <section className={"grid min-w-0 items-center gap-8 rounded-xl p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] "+(dark?"bg-surface-inverse text-foreground-inverse":"border border-border bg-surface-muted")}>
    <div className="min-w-0"><Eyebrow light={dark}>Software concept</Eyebrow><h2 className="typography-h2 mt-4 text-balance">{concept.title}</h2><p className={"typography-body mt-4 "+(dark?"text-foreground-inverse":"text-muted-foreground")}>{concept.description}</p></div>
    <figure className="min-w-0"><div className="overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-sm"><div className="flex items-center justify-between gap-3 border-b border-border p-4 sm:p-5"><div className="flex min-w-0 items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-primary"><Icon size={19} aria-hidden="true"/></span><p className="typography-body-small font-semibold">{concept.name}</p></div></div><div className="p-4 sm:p-5"><View rows={concept.rows}/></div></div><figcaption className={"typography-caption mt-3 "+(dark?"text-foreground-inverse":"text-muted-foreground")}>{concept.caption}</figcaption></figure>
  </section>;
}
