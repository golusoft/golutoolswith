import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ArrowRight, Lock, Sparkles } from "lucide-react";
import {
  getVariantBySlug,
  getSiblings,
  variants,
} from "@/lib/programmatic/templates";
import { getToolBySlug } from "@/lib/tools/registry";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  softwareAppJsonLd,
} from "@/lib/seo/jsonld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ToolRunner } from "@/components/tools/tool-runner";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return variants.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const v = getVariantBySlug(slug);
  if (!v) return buildMetadata({ noIndex: true });
  return buildMetadata({
    title: v.title,
    description: v.description,
    path: `/p/${v.slug}`,
    keywords: v.keywords,
  });
}

export default async function ProgrammaticPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const v = getVariantBySlug(slug);
  if (!v) notFound();

  const tool = getToolBySlug(v.toolId) ?? null;
  if (!tool) notFound();
  const siblings = getSiblings(v);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Tools", url: "/tools" },
            { name: v.h1, url: `/p/${v.slug}` },
          ]),
          softwareAppJsonLd(tool),
          faqJsonLd(v.faqs),
        ]}
      />

      <article className="container-wide pt-10 pb-20">
        <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tools" className="hover:text-foreground">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{v.h1}</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <Lock className="h-3 w-3" /> 100% browser-based — your file stays on your device
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            {v.h1}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{v.lead}</p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px]">
          <div className="space-y-12">
            {/* Tool */}
            <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:p-8">
              {v.presetHint && (
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  <Sparkles className="h-3 w-3" /> Tip: {v.presetHint}
                </div>
              )}
              <ToolRunner tool={tool} />
            </section>

            {/* Intro paragraphs */}
            <section className="space-y-4">
              {v.intro.map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">{p}</p>
              ))}
            </section>

            {/* How to */}
            <section>
              <h2 className="text-2xl font-bold">How to {v.h1.toLowerCase()}</h2>
              <ol className="mt-4 space-y-3">
                {(v.howTo ?? tool.howTo).map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <p className="leading-relaxed text-muted-foreground pt-0.5">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="text-2xl font-bold">Frequently asked questions</h2>
              <div className="mt-4 rounded-2xl border border-border/60 bg-card px-6">
                <Accordion type="single" collapsible>
                  {v.faqs.map((f, i) => (
                    <AccordionItem key={i} value={`f-${i}`}>
                      <AccordionTrigger>{f.q}</AccordionTrigger>
                      <AccordionContent>{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* Siblings (internal linking, the heart of programmatic SEO) */}
            {siblings.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold">Related variations</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Same tool, different target — pick the variant that matches your need.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {siblings.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/p/${s.slug}`}
                      className="group flex items-center justify-between rounded-xl border border-border/60 bg-card p-4 transition-all hover:border-primary/40"
                    >
                      <div>
                        <div className="text-sm font-medium group-hover:text-primary">{s.h1}</div>
                        <div className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                          {s.description}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <h3 className="text-sm font-semibold">Original tool</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                This page is a focused variant of our full {tool.name}.
              </p>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                <Link href={`/tools/${tool.slug}`}>
                  Open full tool <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 to-blue-500/5 p-5">
              <h3 className="text-sm font-semibold">Why we built this</h3>
              <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                <li>· Solves a specific user need</li>
                <li>· No upload, no signup</li>
                <li>· Same tool, focused workflow</li>
                <li>· Works offline after first load</li>
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
