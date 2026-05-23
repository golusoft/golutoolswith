import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Clock, ChevronRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { getAllCategories, getPostsByCategory } from "@/lib/blog";

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ slug: c.toLowerCase() }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = decodeURIComponent(slug);
  return buildMetadata({
    title: `${cat[0].toUpperCase() + cat.slice(1)} Articles`,
    description: `Read GoluToolsWith articles in the ${cat} category.`,
    path: `/blog/category/${cat}`,
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = decodeURIComponent(slug);
  const posts = getPostsByCategory(cat);
  if (posts.length === 0) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: cat, url: `/blog/category/${cat}` },
        ])}
      />

      <section className="container-wide pt-12 pb-10">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/blog" className="hover:text-foreground">Blog</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground capitalize">{cat}</span>
        </nav>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl capitalize">
          {cat} articles
        </h1>
        <p className="mt-3 text-muted-foreground">
          {posts.length} {posts.length === 1 ? "article" : "articles"} in this category.
        </p>
      </section>

      <section className="container-wide pb-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded bg-muted px-2 py-0.5">{p.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {p.readingTime}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug group-hover:text-primary">
                {p.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-auto pt-5 text-sm font-medium text-primary inline-flex items-center gap-1">
                Read more <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
