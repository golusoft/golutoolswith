"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Hero() {
  const [q, setQ] = useState("");
  const router = useRouter();

  return (
    <section className="relative overflow-hidden">
      {/* Animated grid background */}
      <div
        className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)] opacity-30"
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-0 -z-10 h-[600px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/30 via-blue-500/10 to-purple-500/20 blur-3xl"
        aria-hidden
      />

      <div className="container-wide relative pt-20 pb-24 sm:pt-28 sm:pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/50 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          50+ free tools — and growing fast
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          The fastest{" "}
          <span className="gradient-text">SEO &amp; productivity</span>{" "}
          tools on the web.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
        >
          Image, PDF, SEO, text and calculator tools that run instantly in your
          browser. No sign-ups. No uploads. No watermarks. Just pure utility.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          onSubmit={(e) => {
            e.preventDefault();
            const url = q.trim()
              ? `/tools?q=${encodeURIComponent(q.trim())}`
              : "/tools";
            router.push(url);
          }}
          className="mx-auto mt-8 flex w-full max-w-xl items-center gap-2 rounded-full border border-border/70 bg-background/70 p-1.5 shadow-lg shadow-primary/5 backdrop-blur"
        >
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-muted">
            <Search className="h-4 w-4 text-muted-foreground" />
          </div>
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 50+ tools — e.g. compress image, word counter…"
            className="border-0 bg-transparent shadow-none focus-visible:ring-0"
          />
          <Button type="submit" variant="gradient" size="sm" className="rounded-full">
            Search
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1">
            <Zap className="h-3.5 w-3.5" /> Browser-based
          </span>
          <span>·</span>
          <span>100% private</span>
          <span>·</span>
          <span>No signup</span>
          <span>·</span>
          <span>Lighthouse 95+</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Button asChild variant="gradient" size="xl">
            <Link href="/tools">
              Browse all tools <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="xl">
            <Link href="/blog">Read the blog</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
