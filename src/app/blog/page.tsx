import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { getAllPosts, getAllCategories } from "@/lib/blog";

export const metadata: Metadata = buildMetadata({
  title: "Blog — SEO, Tool Deep-Dives & Growth Notes",
  description:
    "SEO playbooks, tool deep-dives and growth notes from the GoluToolsWith team. Practical, technical writing for marketers and developers.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
        ])}
      />

      <section className="container-wide pt-12 pb-6">
        <p className="text-sm font-medium uppercase tracking-wide text-primary">
          Blog
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          SEO, performance &amp; growth playbooks
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Practical writing on technical SEO, programmatic content, and the
          tools we use to ship faster.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/blog"
            className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background"
          >
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              href={`/blog/category/${encodeURIComponent(c.toLowerCase())}`}
              className="rounded-full bg-muted px-3 py-1 text-xs font-medium hover:bg-accent"
            >
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-wide pb-20">
        {/* Featured post */}
        {posts[0] && (
          <Link
            href={`/blog/${posts[0].slug}`}
            className="group mb-10 block overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 p-8 transition-all hover:border-primary/40 sm:p-10"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
                Featured
              </span>
              <span className="text-muted-foreground">{posts[0].category}</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Clock className="h-3 w-3" /> {posts[0].readingTime}
              </span>
            </div>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl group-hover:text-primary">
              {posts[0].title}
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              {posts[0].description}
            </p>
            <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Read article <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        )}

        {/* Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(1).map((p) => (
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
