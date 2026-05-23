import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Share2, Sparkles, Lock } from "lucide-react";
import {
  getToolBySlug,
  getRelatedTools,
  tools,
} from "@/lib/tools/registry";
import { getCategory } from "@/lib/tools/categories";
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
import { ToolCard } from "@/components/tools/tool-card";
import { Button } from "@/components/ui/button";
import { ToolRunner } from "@/components/tools/tool-runner";
import { ShareButtons } from "@/components/tools/share-buttons";
import { AdSlot } from "@/components/ads/ad-slot";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return buildMetadata({ noIndex: true });
  return buildMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords,
  });
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();
  const category = getCategory(tool.category);
  const related = getRelatedTools(tool.id, 4);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Tools", url: "/tools" },
            { name: category?.name ?? "", url: `/categories/${category?.slug ?? ""}` },
            { name: tool.name, url: `/tools/${tool.slug}` },
          ]),
          softwareAppJsonLd(tool),
          faqJsonLd(tool.faqs),
        ]}
      />

      <article className="container-wide pt-10 pb-20">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tools" className="hover:text-foreground">Tools</Link>
          {category && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link
                href={`/categories/${category.slug}`}
                className="hover:text-foreground"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{tool.name}</span>
        </nav>

        {/* Header */}
        <header className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {category && (
                <Link
                  href={`/categories/${category.slug}`}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium"
                >
                  {category.name}
                </Link>
              )}
              {tool.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-600">
                  <Sparkles className="h-3 w-3" /> Featured
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <Lock className="h-3 w-3" /> 100% private
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {tool.name}
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">{tool.tagline}</p>
          </div>
          <ShareButtons title={tool.name} />
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
          {/* Main column */}
          <div className="space-y-12">
            {/* Tool runner — actual interactive tool */}
            <section
              id="tool"
              className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:p-8"
            >
              <ToolRunner tool={tool} />
            </section>

            {/* Ad placement above-the-fold */}
            <AdSlot slot="tool-top" className="my-2" />

            {/* Description */}
            <section>
              <h2 className="text-2xl font-bold">About {tool.name}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {tool.description}
              </p>
            </section>

            {/* How to use */}
            <section>
              <h2 className="text-2xl font-bold">How to use the {tool.name}</h2>
              <ol className="mt-4 space-y-3">
                {tool.howTo.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <p className="leading-relaxed text-muted-foreground pt-0.5">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="text-2xl font-bold">
                Frequently asked questions
              </h2>
              <div className="mt-4 rounded-2xl border border-border/60 bg-card px-6">
                <Accordion type="single" collapsible>
                  {tool.faqs.map((f, i) => (
                    <AccordionItem key={i} value={`f-${i}`}>
                      <AccordionTrigger>{f.q}</AccordionTrigger>
                      <AccordionContent>{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* Ad slot mid-content */}
            <AdSlot slot="tool-mid" />

            {/* Related tools */}
            {related.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold">Related tools</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Tools that pair nicely with {tool.name}.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {related.map((r) => (
                    <ToolCard key={r.id} tool={r} compact />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <h3 className="text-sm font-semibold">More in {category?.name}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {tools
                  .filter(
                    (t) => t.category === tool.category && t.id !== tool.id,
                  )
                  .slice(0, 8)
                  .map((t) => (
                    <li key={t.id}>
                      <Link
                        href={`/tools/${t.slug}`}
                        className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-accent"
                      >
                        <span>{t.name}</span>
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                      </Link>
                    </li>
                  ))}
              </ul>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                <Link href={`/categories/${category?.slug}`}>
                  All {category?.name}
                </Link>
              </Button>
            </div>

            <AdSlot slot="tool-sidebar" />

            <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 to-blue-500/5 p-5">
              <h3 className="text-sm font-semibold">Why this tool?</h3>
              <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                <li>· 100% browser-based — no upload</li>
                <li>· Works offline after first load</li>
                <li>· No watermarks, no signup</li>
                <li>· Optimised for Core Web Vitals</li>
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
