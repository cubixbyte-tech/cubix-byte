import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import styles from "./work-case-study.module.css";

export function WorkCaseStudyHero({ category, title, description }: {
  category: string;
  title: string;
  description: string;
}) {
  return (
    <header className={styles.hero}>
      <Link href="/work" className={styles.back}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to Work
      </Link>
      <div className={styles.introduction}>
        <div className="min-w-0">
          <Eyebrow>{category}</Eyebrow>
          <h1 id="work-case-study-title" className="typography-h1 mt-4 text-balance">{title}</h1>
        </div>
        <p className="typography-body-large text-pretty text-muted-foreground">{description}</p>
      </div>
    </header>
  );
}
