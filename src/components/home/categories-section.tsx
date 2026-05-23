"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/tools/categories";
import { tools } from "@/lib/tools/registry";
import { cn } from "@/lib/utils";

export function CategoriesSection() {
  return (
    <section className="container-wide py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Explore by category
        </h2>
        <p className="mt-3 text-muted-foreground">
          Five focused toolkits, one consistent experience. Every tool is built
          for speed, privacy and SEO.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => {
          const count = tools.filter((t) => t.category === c.id).length;
          const Icon = c.icon;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                href={`/categories/${c.slug}`}
                className="group relative flex flex-col rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div
                  className={cn(
                    "mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md",
                    c.accent,
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {c.description}
                </p>
                <div className="mt-6 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{count} tools</span>
                  <span className="inline-flex items-center gap-1 font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Open <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
