import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Clock, MapPin, Wallet, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { careerApplication, careerJobHref, careerJobs, careerWork, type CareerJob } from "@/content/careers";
import { CareerInterviewProcess } from "./career-interview-process";

function JobFacts({ job }: { job: CareerJob }) {
  const { href } = careerApplication(job);
  const facts = [
    { icon: MapPin, label: "Location", value: careerWork.location },
    { icon: Clock, label: "Schedule", value: careerWork.schedule },
    { icon: BriefcaseBusiness, label: "Employment", value: job.employment },
    ...(job.duration ? [{ icon: Clock, label: "Duration", value: job.duration }] : []),
    { icon: Wallet, label: "Compensation", value: job.compensation },
    { icon: UserRound, label: "Experience", value: job.experience },
  ];
  return (
    <aside aria-labelledby="role-overview-title" className="min-w-0 self-start rounded-xl border border-border bg-surface-muted p-5 sm:p-7 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1">
      <h2 id="role-overview-title" className="typography-h3">Role overview</h2>
      <dl className="mt-4 divide-y divide-border">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="grid grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1 py-3">
            <Icon size={19} className="mt-0.5 text-primary" aria-hidden="true" />
            <dt className="typography-body-small font-semibold">{label}</dt>
            <dd className="typography-body-small col-start-2 text-muted-foreground wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <ButtonLink href={href} className="mt-5 w-full justify-center text-center">Apply for this position <ArrowUpRight size={16} aria-hidden="true" /></ButtonLink>
      <p className="typography-body-small mt-4 text-muted-foreground">
        Email your CV to <a href={href} className="font-medium break-all text-primary underline underline-offset-4">{siteConfig.email}</a>.
        Your email app opens a draft; attach your CV and send it yourself.
      </p>
    </aside>
  );
}

function JobList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <section className="border-t border-border pt-7">
      <h2 className="typography-h3">{title}</h2>
      <ul className="typography-body mt-4 list-disc space-y-3 pl-5 text-muted-foreground marker:text-primary">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}

export function CareerJobDetail({ job }: { job: CareerJob }) {
  const { subject, href } = careerApplication(job);
  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      <section className="relative [anchor-name:--ribbon-hero]">
        <nav aria-label="Breadcrumb" className="typography-body-small mb-7 flex flex-wrap items-center gap-2 text-muted-foreground">
          <Link href="/careers" className="inline-flex items-center gap-2 text-primary hover:underline"><ArrowLeft size={15} aria-hidden="true" /> All careers</Link>
          <span aria-hidden="true">/</span><span aria-current="page">{job.title}</span>
        </nav>
        <h1 className="typography-h1 max-w-[22ch] text-balance">{job.title}<span className="typography-h2 mt-2 block text-primary">{job.specialty}</span></h1>
        <p className="typography-body-large mt-5 max-w-[45ch] text-muted-foreground">{job.headline}</p>
        <p className="typography-body-small mt-5 flex flex-wrap gap-x-3 gap-y-2 text-muted-foreground">
          <span>{careerWork.location}</span><span aria-hidden="true">·</span><span>{job.employment}</span>
        </p>
      </section>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-14">
        <JobFacts job={job} />
        <article aria-label="Job description" className="min-w-0 space-y-9 lg:col-start-1 lg:row-start-1">
          <section>
            <h2 className="typography-h3">The role</h2>
            <p className="typography-body mt-4 max-w-[65ch] text-muted-foreground">{job.summary}</p>
          </section>
          <JobList title="What you will do" items={job.responsibilities} />
          <JobList title="What you bring" items={job.requirements} />
          <JobList title="Helpful, not required" items={job.preferred} />
          <JobList title="How success is measured" items={job.success} />
          <section aria-labelledby="how-to-apply" className="border-t border-border pt-7">
            <h2 id="how-to-apply" className="typography-h3">How to apply</h2>
            <p className="typography-body mt-4 text-muted-foreground">{job.application}</p>
            <p className="typography-body-small mt-4 break-words text-muted-foreground">Email subject: <strong className="text-foreground">{subject}</strong></p>
            <ButtonLink href={href} className="mt-5">Prepare application email <ArrowUpRight size={16} aria-hidden="true" /></ButtonLink>
            <p className="typography-body-small mt-5 text-muted-foreground">HR handles applications privately for recruitment. We do not sell applicant data or use it for unrelated marketing. Avoid including sensitive personal information or confidential client data in your application. Read our <Link href="/privacy-policy#recruitment" className="font-medium text-primary underline underline-offset-4">applicant privacy information</Link>. For questions about how your CV is handled, contact <a href={`mailto:${siteConfig.email}?subject=Recruitment%20privacy%20enquiry`} className="break-all text-primary underline underline-offset-4">{siteConfig.email}</a>.</p>
          </section>
        </article>
      </div>
      <CareerInterviewProcess compact />
      <section aria-labelledby="related-vacancies-title" className="border-t border-border pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="related-vacancies-title" className="typography-h3">Other open roles</h2>
          <Link href="/careers#open-roles" className="typography-body-small inline-flex items-center gap-2 font-medium text-primary hover:underline">View all open roles <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {careerJobs.filter((candidate) => candidate.slug !== job.slug).map((candidate) => (
            <li className="min-w-0 border-t border-border pt-4" key={candidate.slug}>
              <Link href={careerJobHref(candidate)} className="typography-body inline-flex items-start gap-2 rounded-sm font-semibold text-primary hover:underline">
                {candidate.title} <ArrowUpRight size={16} className="mt-1 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
