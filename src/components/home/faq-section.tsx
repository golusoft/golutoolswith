"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqJsonLd } from "@/lib/seo/jsonld";

const faqs = [
  {
    q: "Are GoluToolsWith tools really free?",
    a: "Yes. Every tool is free, with no signup, watermarks or upload limits. We monetize through ethical, non-intrusive ads and affiliate links.",
  },
  {
    q: "Are my files uploaded to your server?",
    a: "No. Most tools — including image compression, PDF editing and text utilities — run entirely in your browser. Your files never leave your device.",
  },
  {
    q: "Can I use these tools commercially?",
    a: "Yes, anything you create with GoluToolsWith is yours, including for commercial use.",
  },
  {
    q: "Why is this so fast?",
    a: "We render server-side with Next.js 15, ship minimal JavaScript, and run heavy work directly in your browser using Canvas, WebAssembly and the File System Access API where available.",
  },
  {
    q: "Do you offer an API?",
    a: "An official API is on the roadmap. Programmatic access is available today via our Pro tier (coming soon).",
  },
];

export function FaqSection() {
  return (
    <section className="container-wide py-20">
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-muted-foreground">
          Everything you need to know before you start using GoluToolsWith.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border/60 bg-card px-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
