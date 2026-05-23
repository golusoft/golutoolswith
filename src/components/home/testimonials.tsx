"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  {
    quote:
      "I switched our agency's image pipeline to GoluToolsWith — same compression results, zero server cost.",
    name: "Aarav Mehta",
    role: "SEO Lead, Surge Digital",
  },
  {
    quote:
      "The keyword density tool is shockingly fast. I've ditched two paid SaaS subs already.",
    name: "Priya Nair",
    role: "Content Strategist",
  },
  {
    quote:
      "Finally a PDF toolset that doesn't upload my contracts to a stranger's server.",
    name: "Ravi Shankar",
    role: "Independent Consultant",
  },
];

export function Testimonials() {
  return (
    <section className="container-wide py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Trusted by SEOs, marketers and creators
        </h2>
        <p className="mt-3 text-muted-foreground">
          A few words from people who use GoluToolsWith every day.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 text-sm leading-relaxed">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-border/50 pt-4">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-blue-600 text-xs font-semibold text-white">
                {t.name
                  .split(" ")
                  .map((s) => s[0])
                  .join("")}
              </div>
              <div className="text-sm">
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
