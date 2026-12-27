import Image from "next/image";
import { ArrowDown, ArrowRight, CalendarDays, Check, ChevronRight, CircleDot, Clock3, FileText, LayoutDashboard, LockKeyhole, Search, Users, Workflow } from "lucide-react";
import type { SolutionProfile } from "@/content/solutions/profiles";

type Concept = SolutionProfile["concept"];
const shell = "min-w-0 overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-sm";
const label = "text-xs font-medium text-muted-foreground";
function Rows({ concept }: { concept: Concept }) {
  return <div className="divide-y divide-border">{concept.rows.map(([name,status,value]) => <div key={name} className="grid grid-cols-[1.3fr_1fr_auto] items-center gap-2 py-3 text-[0.69rem] sm:text-xs"><span className="font-semibold break-words">{name}</span><span className="text-muted-foreground break-words">{status}</span><span className="font-mono text-primary text-right break-words">{value}</span></div>)}</div>;
}
function Learning({concept}:{concept:Concept}) {
  return <div className="grid gap-3 sm:grid-cols-[1.5fr_1fr]">
    <div className="rounded-lg bg-surface-muted p-4"><span className={label}>Continue learning</span><div className="mt-3 flex h-24 items-center justify-center rounded-lg bg-surface-inverse text-foreground-inverse"><div className="grid h-12 w-12 place-items-center rounded-full border border-accent/70"><ArrowRight size={24}/></div></div><div className="mt-3 text-sm font-semibold">Working with data</div><div className="mt-3 h-2 rounded-full bg-white"><div className="h-full w-[65%] rounded-full bg-primary"/></div><span className={label}>65% · illustrative progress</span></div>
    <div className="space-y-2">{concept.rows.map(([n,s,v])=><div key={n} className="rounded-lg border border-border p-3"><div className="flex items-center gap-2 text-xs font-semibold">{s==="Completed"?<Check size={14} className="text-primary"/>:<CircleDot size={14} className="text-primary"/>}{n}</div><div className="mt-1 text-xs text-muted-foreground">{s} · {v}</div></div>)}</div>
  </div>;
}
function Travel({concept}:{concept:Concept}) {
  return <div className="space-y-3"><div className="rounded-lg bg-surface-inverse p-4 text-foreground-inverse"><div className="flex items-center gap-2 text-xs text-mineral"><Search size={14}/> Destination search</div><div className="mt-3 grid grid-cols-3 gap-2 text-xs">{["Lisbon","12–15 Sep","2 guests"].map(x=><div key={x} className="rounded-md border border-foreground-inverse/40 p-2 break-words">{x}</div>)}</div></div>
  <div className="grid grid-cols-3 gap-2">{concept.rows.map(([n,s,v],i)=><div key={n} className="min-w-0 rounded-lg border border-border p-2"><div className={`relative mb-2 h-14 overflow-hidden rounded-md ${i===1?"bg-mineral":"bg-surface-muted"}`}><div className="absolute inset-x-2 bottom-0 h-9 rounded-t-full bg-primary/25"/><div className="absolute right-2 bottom-0 h-11 w-5 rounded-t-sm bg-primary/45"/><div className="absolute left-2 top-2 h-3 w-3 rounded-full bg-white"/></div><div className="text-xs font-semibold break-words">{n}</div><div className="text-[0.65rem] text-muted-foreground">{s}</div><div className="mt-1 text-xs font-semibold text-primary">{v}</div></div>)}</div></div>;
}
function Pipeline({concept}:{concept:Concept}) {
  return <div className="grid grid-cols-3 gap-2">{concept.rows.map(([n,s,v],i)=><div key={n} className="min-w-0 rounded-lg bg-surface-muted p-2 sm:p-3"><span className="text-[0.65rem] font-semibold text-primary">{concept.panels[i]}</span><div className="mt-3 rounded-md border border-border bg-surface p-2"><span className="block text-xs font-semibold break-words">{n}</span><span className="mt-2 block font-mono text-sm text-primary">{v}</span><span className="mt-2 block text-[0.65rem] text-muted-foreground">{s}</span></div><div className="mt-3 h-10 rounded border border-dashed border-border-strong"/></div>)}</div>;
}
function Commerce({concept}:{concept:Concept}) {
  return <div><div className="mb-3 grid grid-cols-3 gap-2">{[["Orders","18"],["Packed","12"],["Returns","1"]].map(([k,v])=><div key={k} className="rounded-lg bg-surface-muted p-2 sm:p-3"><span className={label}>{k}</span><div className="mt-1 text-lg font-semibold text-primary">{v}</div></div>)}</div><Rows concept={concept}/></div>;
}
function Automation({concept}:{concept:Concept}) {
  return <div className="grid gap-3 sm:grid-cols-[1fr_0.9fr]"><div className="flex flex-col items-center rounded-lg bg-surface-muted p-3 text-xs">{concept.panels.map((x,i)=><div key={x} className="flex w-full flex-col items-center">{i>0&&<ArrowDown size={14} className="m-1 text-primary"/>}<div className={`w-full rounded-lg border p-3 text-center font-semibold ${i===2?"border-primary bg-surface text-primary":"border-border bg-surface"}`}>{x}</div></div>)}</div><div className="rounded-lg border border-border p-3"><Workflow size={18} className="text-primary"/><div className="mt-2 text-sm font-semibold">Manual review</div><div className="mt-2 text-xs text-muted-foreground">Invoice differs from purchase order.</div><div className="mt-3 rounded-md bg-surface-muted p-2 text-xs font-semibold text-primary">Review required</div><div className="mt-2 text-[0.65rem] text-muted-foreground">Writes paused until approval</div></div></div>;
}
function Tenancy({concept}:{concept:Concept}) {
 return <div><div className="grid grid-cols-3 gap-2">{concept.panels.map(n=><div key={n} className="rounded-lg border border-primary/40 bg-surface-muted p-2 text-center sm:p-3"><LockKeyhole className="mx-auto mb-2 text-primary" size={18}/><div className="text-xs font-semibold break-words">{n}</div><div className="text-[0.65rem] text-muted-foreground">Tenant boundary</div></div>)}</div><div className="mt-3 rounded-md border border-border p-3 text-center text-xs font-semibold">Shared platform services</div><Rows concept={concept}/></div>;
}
function Enterprise({concept}:{concept:Concept}) {
 return <div><div className="grid grid-cols-3 gap-2">{concept.rows.map(([n,s,v],i)=><div key={n} className="rounded-lg border border-border p-2 sm:p-3"><FileText size={16} className="text-primary"/><div className="mt-2 text-[0.65rem] font-semibold">{concept.panels[i]}</div><div className="mt-2 text-lg font-semibold">{s.split(" ")[0]}</div><div className={`mt-1 text-xs ${i===2?"text-foreground":"text-primary"}`}>{v}</div></div>)}</div><div className="mt-3 flex items-center gap-2 rounded-lg bg-surface-muted p-3 text-xs"><CircleDot size={16} className="shrink-0 text-primary"/><span><strong>Quantity mismatch</strong> · approval paused for review</span></div></div>;
}
function Analytics({concept}:{concept:Concept}) {
 return <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]"><div className="rounded-lg border border-border p-3"><div className={label}>Revenue by period · sample</div><div className="mt-4 flex h-28 items-end gap-2" aria-label="Illustrative bar chart" role="img">{[30,56,46,83,68,96,78].map((n,i)=><div key={i} className="flex-1 rounded-t bg-primary/70" style={{height:`${n}%`}}/>)}</div><div className="mt-2 flex justify-between text-[0.65rem] text-muted-foreground"><span>Mon</span><span>Sun</span></div></div><div className="rounded-lg bg-surface-muted p-3"><div className={label}>Example revenue</div><div className="mt-2 text-2xl font-semibold text-primary">{concept.value}</div>{concept.rows.map(([n,,v])=><div key={n} className="mt-3 flex justify-between gap-2 text-xs"><span>{n}</span><span className="font-mono">{v}</span></div>)}</div></div>;
}
function Portal({concept}:{concept:Concept}) {
 return <div className="grid gap-3 sm:grid-cols-[0.55fr_1.45fr]"><aside className="rounded-lg bg-surface-muted p-3"><Users size={22} className="text-primary"/>{concept.panels.map((x,i)=><div key={x} className={`mt-3 rounded-md px-2 py-2 text-xs ${i===0?"bg-surface font-semibold text-primary":"text-muted-foreground"}`}>{x}</div>)}</aside><div className="space-y-2">{concept.rows.map(([n,s,v])=><div key={n} className="flex items-center justify-between gap-2 rounded-lg border border-border p-3 text-xs"><div><div className="font-semibold">{n}</div><div className="mt-1 text-muted-foreground">{s} · {v}</div></div><ChevronRight size={15} className="shrink-0 text-primary"/></div>)}</div></div>;
}
function Calendar({concept}:{concept:Concept}) {
 return <div className="grid grid-cols-[0.8fr_1.2fr] gap-3"><div className="rounded-lg bg-surface-muted p-3"><div className="flex items-center gap-1 text-xs font-semibold"><CalendarDays size={14}/> September</div><div className="mt-3 grid grid-cols-3 gap-1 text-center text-[0.65rem]">{[10,11,12,13,14,15,16,17,18].map(n=><span key={n} className={`rounded py-2 ${n===12?"bg-primary text-primary-foreground":"bg-surface"}`}>{n}</span>)}</div></div><div className="space-y-2">{concept.rows.map(([n,s,v])=><div key={n} className="rounded-lg border border-border p-2 text-xs"><span className="flex items-center gap-1 font-mono font-semibold"><Clock3 size={13} className="text-primary"/>{n}</span><span className="mt-1 block text-muted-foreground">{s}</span><span className="block text-primary">{v}</span></div>)}</div></div>;
}
const visual: Record<string, (props:{concept:Concept})=>React.ReactNode> = {
 "learning-management-systems":Learning,"travel-booking-platforms":Travel,"crm-business-management":Pipeline,"ecommerce-marketplaces":Commerce,"ai-business-automation":Automation,"saas-platforms":Tenancy,"enterprise-management-systems":Enterprise,"business-intelligence":Analytics,"customer-employee-portals":Portal,"appointment-reservation-systems":Calendar
};
export function ProductPreview({profile, compact=false}:{profile:SolutionProfile;compact?:boolean}) {
 const Visual=visual[profile.slug];
 return <figure className={`m-0 min-w-0 ${compact?"":"w-full"}`}>
   {profile.image ? (
     <div className="min-w-0 overflow-hidden rounded-xl">
       <Image
         src={profile.image.src}
         alt={profile.image.alt}
         width={profile.image.width}
         height={profile.image.height}
         sizes="(min-width: 1440px) 640px, (min-width: 1024px) 45vw, 90vw"
         preload={!compact}
         className="h-auto w-full"
       />
     </div>
   ) : <div className={shell}>
     <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-muted px-3 py-2 sm:px-4"><span className="flex items-center gap-1.5 text-xs font-semibold"><LayoutDashboard size={14} className="shrink-0 text-primary"/>{profile.concept.name}</span><span className="flex gap-1" aria-hidden="true">{[0,1,2].map(n=><span key={n} className="size-1.5 rounded-full bg-primary/40"/>)}</span></div>
     <div className="p-3 sm:p-4"><div className="mb-3 flex flex-wrap items-end justify-between gap-1"><span className="text-sm font-semibold sm:text-base">{profile.concept.heading}</span><span className="font-mono text-[0.65rem] text-primary">{profile.concept.metric}: {profile.concept.value}</span></div><Visual concept={profile.concept}/></div>
   </div>}
   <figcaption className="mt-2 text-[0.7rem] text-muted-foreground">Illustrative product concept · sample data</figcaption>
 </figure>;
}
