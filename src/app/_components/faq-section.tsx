import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { questions } from "@/app/data";
import { SiteContainer } from "@/components/ui";

export function FaqSection() {
  return (
    <section className="py-[69px] sm:py-[82px] lg:pt-[92px] lg:pb-24">
      <SiteContainer>
        <div className="grid gap-[25px] md:grid-cols-[0.8fr_1.2fr] md:gap-[75px]">
          <div>
            <p className="eyebrow mb-[15px] text-[10px] leading-[1.4] font-bold tracking-[0.14em] text-[#526179]">
              GOOD QUESTIONS
            </p>
            <h2 className="mb-[18px] max-w-[380px] text-[32px] leading-[1.1] font-bold tracking-[-0.035em] text-[#0b0f19] sm:text-[38px]">
              Things you might be wondering.
            </h2>
            <p className="mb-0 text-xs leading-relaxed text-[#334155]">
              Still have a question?{" "}
              <Link className="font-bold text-[#2563eb]" href="/contact">
                Request a Private Consultation.
              </Link>
            </p>
          </div>
          <div>
            {questions.map((item, index) => (
              <details
                className={`group border-b border-[#e6eaf0] ${index === 0 ? "border-t" : ""}`}
                key={item.question}
              >
                <summary className="flex min-h-[61px] cursor-pointer list-none items-center justify-between gap-[15px] text-[13px] font-bold text-[#26334a] marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    className="shrink-0 text-[#748198] transition-transform duration-200 group-open:rotate-180"
                    size={18}
                    aria-hidden="true"
                  />
                </summary>
                <p className="mb-5 mr-[35px] max-w-[610px] text-xs leading-relaxed text-[#334155]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
