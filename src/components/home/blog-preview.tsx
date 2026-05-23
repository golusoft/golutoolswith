import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getRecentPosts } from "@/lib/blog";

export function BlogPreview() {
  const posts = getRecentPosts(3);
  if (posts.length === 0) return null;

  return (
    <section className="container-wide py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            From the blog
          </h2>
          <p className="mt-2 text-muted-foreground">
            SEO playbooks, tool deep-dives and growth notes.
          </p>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          All articles <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group rounded-2xl border border-border/60 bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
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
            <div className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Read more <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
