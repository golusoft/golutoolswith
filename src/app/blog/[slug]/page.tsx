import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Calendar, Clock, ArrowRight } from "lucide-react";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";
import { extractHeadings, MarkdownRenderer } from "@/lib/blog/render";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/seo/jsonld";
import { siteConfig } from "@/lib/site";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { TableOfContents } from "@/components/blog/toc";
import { ShareButtons } from "@/components/tools/share-buttons";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return buildMetadata({ noIndex: true });
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    authors: [post.author.name],
    image: post.cover,
    keywords: post.tags,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.body);
  const related = getRelatedPosts(slug, 3);
  const url = new URL(`/blog/${post.slug}`, siteConfig.url).toString();

  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: post.title, url: `/blog/${post.slug}` },
          ]),
          articleJsonLd({
            title: post.title,
            description: post.description,
            url,
            image: post.cover ?? new URL(siteConfig.ogImage, siteConfig.url).toString(),
            datePublished: post.publishedAt,
            dateModified: post.updatedAt ?? post.publishedAt,
            authorName: post.author.name,
          }),
          ...(post.faqs ? [faqJsonLd(post.faqs)] : []),
        ]}
      />

      <article className="container-wide pt-10 pb-20">
        <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/blog" className="hover:text-foreground">Blog</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/blog/category/${encodeURIComponent(post.category.toLowerCase())}`}
            className="hover:text-foreground"
          >
            {post.category}
          </Link>
        </nav>

        <header className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded-full bg-muted px-3 py-1 font-medium">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {post.readingTime}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border/50 py-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-blue-600 text-sm font-semibold text-white">
                {post.author.name
                  .split(" ")
                  .map((s) => s[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <div className="text-sm font-medium">{post.author.name}</div>
                {post.author.bio && (
                  <div className="text-xs text-muted-foreground">{post.author.bio}</div>
                )}
              </div>
            </div>
            <ShareButtons title={post.title} />
          </div>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_240px]">
          <div className="max-w-3xl prose-blog">
            <MarkdownRenderer body={post.body} />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-2 border-t border-border/50 pt-6">
                {post.tags.map((t) => (
                  <Link
                    key={t}
                    href={`/blog/tag/${encodeURIComponent(t)}`}
                    className="rounded-full bg-muted px-3 py-1 text-xs font-medium hover:bg-accent"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            )}

            {/* FAQ */}
            {post.faqs && post.faqs.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl font-bold">FAQ</h2>
                <dl className="mt-4 space-y-4">
                  {post.faqs.map((f, i) => (
                    <div key={i} className="rounded-xl border border-border/60 bg-card p-5">
                      <dt className="text-base font-semibold">{f.q}</dt>
                      <dd className="mt-2 text-sm text-muted-foreground">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Related */}
            {related.length > 0 && (
              <section className="mt-16 border-t border-border/50 pt-10">
                <h2 className="text-2xl font-bold">Keep reading</h2>
                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/blog/${r.slug}`}
                      className="group rounded-2xl border border-border/60 bg-card p-5 transition-all hover:border-primary/40"
                    >
                      <div className="text-xs text-muted-foreground">{r.category}</div>
                      <h3 className="mt-2 text-base font-semibold leading-snug group-hover:text-primary">
                        {r.title}
                      </h3>
                      <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
                        Read <ArrowRight className="h-3 w-3" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <TableOfContents headings={headings} />
              <Link
                href="/tools"
                className="block rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 to-blue-500/5 p-5 transition-all hover:border-primary/40"
              >
                <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Try our tools
                </div>
                <p className="mt-2 text-sm leading-snug">
                  50+ free, browser-based tools for SEO, image, PDF and text.
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
                  Browse all <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
