import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categories, getCategory } from "@/lib/tools/categories";
import { getToolsByCategory } from "@/lib/tools/registry";
import { ToolCard } from "@/components/tools/tool-card";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return buildMetadata({ noIndex: true });
  return buildMetadata({
    title: `${cat.name} — Free Online ${cat.name}`,
    description: cat.description,
    path: `/categories/${cat.slug}`,
    keywords: [cat.name.toLowerCase(), "free online tools", `${cat.id} tools`],
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  const list = getToolsByCategory(cat.id);
  const Icon = cat.icon;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Tools", url: "/tools" },
          { name: cat.name, url: `/categories/${cat.slug}` },
        ])}
      />

      <section className="container-wide pt-12 pb-6">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tools" className="hover:text-foreground">Tools</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground">{cat.name}</span>
        </nav>

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className={`inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${cat.accent} text-white shadow-lg`}>
              <Icon className="h-6 w-6" />
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              {cat.name}
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              {cat.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
              {list.length} tools
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <Sparkles className="h-3 w-3" /> 100% browser-based
            </div>
          </div>
        </div>
      </section>

      <section className="container-wide pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <ToolCard key={t.id} tool={t} />
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-border/60 bg-muted/30 p-8 text-center">
          <h2 className="text-xl font-semibold">
            Looking for something else?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Browse all 50+ tools or try our search to find exactly what you need.
          </p>
          <Button asChild className="mt-5" variant="gradient">
            <Link href="/tools">Browse all tools</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
