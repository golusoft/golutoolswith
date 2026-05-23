"use client";

import { motion } from "framer-motion";
import { tools } from "@/lib/tools/registry";

export function StatsSection() {
  const totalTools = tools.length;
  const totalSearches = tools.reduce(
    (acc, t) => acc + (t.estimatedMonthlySearches ?? 0),
    0,
  );

  const stats = [
    { value: `${totalTools}+`, label: "Free tools" },
    {
      value: Intl.NumberFormat("en", { notation: "compact" }).format(
        totalSearches,
      ),
      label: "Monthly search demand",
    },
    { value: "100%", label: "Browser-based" },
    { value: "0", label: "Files uploaded ever" },
  ];

  return (
    <section className="border-y border-border/50 bg-muted/20">
      <div className="container-wide py-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="text-center sm:text-left"
            >
              <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
