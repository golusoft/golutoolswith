"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { getFeaturedTools, getTrendingTools } from "@/lib/tools/registry";
import { ToolCard } from "@/components/tools/tool-card";

export function FeaturedTools() {
  const featured = getFeaturedTools().slice(0, 6);
  const trending = getTrendingTools().slice(0, 4);

  return (
    <section className="container-wide py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3 w-3" /> Featured
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Most loved tools
          </h2>
          <p className="mt-2 text-muted-foreground">
            Hand-picked for speed, accuracy and SEO impact.
          </p>
        </div>
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          View all <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.04 }}
          >
            <ToolCard tool={t} />
          </motion.div>
        ))}
      </div>

      {trending.length > 0 && (
        <>
          <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                Trending
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                What people are using right now
              </h2>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trending.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <ToolCard tool={t} compact />
              </motion.div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
