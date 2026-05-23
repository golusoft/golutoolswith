import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { variants } from "@/lib/programmatic/templates";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Focused Tool Pages — Programmatic SEO Library",
  description:
    "Bookmark a tool tuned to your exact use case — passport-photo resize, PDF below 200 KB, image to 50 KB and dozens more.",
  path: "/p",
});

export default function ProgrammaticIndex() {
  // Group by toolId
  const groups = variants.reduce<Record<string, typeof variants>>((acc, v) => {
    (acc[v.toolId] ||= []).push(v);
    return acc;
  }, {});

  return (
    <section className="container-wide pt-12 pb-20">
      <p className="text-sm font-medium uppercase tracking-wide text-primary">
        Focused tools
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
        Tools tuned for your exact use case
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Same engines as our main toolkit — pre-configured for the most common
        targets. Bookmark the one you need.
      </p>

      <div className="mt-12 space-y-12">
        {Object.entries(groups).map(([toolId, vs]) => (
          <div key={toolId}>
            <h2 className="flex items-center gap-2 text-xl font-bold capitalize">
              <Sparkles className="h-4 w-4 text-primary" />
              {toolId.replace(/-/g, " ")}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {vs.map((v) => (
                <Link
                  key={v.slug}
                  href={`/p/${v.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-border/60 bg-card p-4 transition-all hover:border-primary/40"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium group-hover:text-primary">
                      {v.h1}
                    </div>
                    <div className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                      {v.description}
                    </div>
                  </div>
                  <ArrowRight className="ml-3 h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
