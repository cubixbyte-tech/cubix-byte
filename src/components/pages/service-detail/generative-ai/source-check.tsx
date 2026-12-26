"use client";

import { useState } from "react";
import { BookOpen, MessageSquareQuote } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { sources } from "@/content/services/details/generative-ai";

export function SourceCheck() {
  const [index, setIndex] = useState(0);
  const source = sources[index];
  return (
    <section id="evidence" className="scroll-mt-28 rounded-xl bg-mineral p-5 sm:p-10">
      <Eyebrow>Fictional help desk</Eyebrow>
      <h2 className="typography-h2">Can you verify the reply?</h2>
      <div className="my-6 flex flex-wrap gap-2" role="group" aria-label="Example source">
        {sources.map(({ name }, i) => (
          <Button key={name} variant={i === index ? "dark" : "outline"}
            aria-pressed={i === index} onClick={() => setIndex(i)}>{name}</Button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-lg bg-white p-5 sm:p-8">
          <MessageSquareQuote className="mb-5 text-primary" aria-hidden />
          <h3 className="typography-h4">{source.question}</h3>
          <p className="my-5 border-l-2 border-primary pl-4">{source.answer}</p>
          <strong className="text-sm text-primary">{source.reference}</strong>
        </div>
        <div className="rounded-lg border border-border-strong bg-ivory p-5 sm:p-8">
          <BookOpen className="mb-5 text-primary" aria-hidden />
          <h3 className="typography-h5">Available evidence</h3>
          <p className="mt-5 leading-relaxed">{source.excerpt}</p>
        </div>
      </div>
      <p className="mt-4 text-sm">These examples use prepared replies. No documents are uploaded or sent to a model.</p>
    </section>
  );
}
