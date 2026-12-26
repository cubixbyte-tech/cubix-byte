import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { careerJobHref, careerJobs, careerWork } from "@/content/careers";

export function CareersOpenRoles() {
  return (
    <section id="open-roles" aria-labelledby="open-roles-title" className="grid scroll-mt-28 gap-8 border-t border-border pt-12 lg:grid-cols-[0.8fr_1.35fr] lg:gap-12">
      <div>
        <Eyebrow>Open positions</Eyebrow>
        <h2 id="open-roles-title" className="typography-h2 mt-4 max-w-[18ch] text-balance">Find your part in the work.</h2>
        <p className="typography-body mt-4 text-muted-foreground">{careerWork.location} · {careerWork.commitment} · {careerWork.schedule}</p>
      </div>
      <ul className="min-w-0 divide-y divide-border border-y border-border">
        {careerJobs.map((job) => (
          <li key={job.slug}>
            <Link href={careerJobHref(job)} className="group grid min-w-0 grid-cols-[1fr_auto] items-center gap-4 rounded-sm py-5 hover:text-primary sm:grid-cols-[1fr_0.85fr_auto]">
              <div className="min-w-0">
                <h3 className="typography-h4 text-pretty">{job.title}</h3>
                <p className="typography-body-small mt-1 text-muted-foreground">{job.specialty}</p>
              </div>
              <p className="typography-body-small col-start-1 row-start-2 text-muted-foreground sm:col-start-2 sm:row-start-1">
                {job.experience === "Junior" ? "Junior · 3-month paid internship · Monthly stipend" : `Experienced · ${job.compensation}`}
              </p>
              <ArrowUpRight size={20} className="col-start-2 row-start-1 row-span-2 text-primary sm:col-start-3 sm:row-span-1" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
