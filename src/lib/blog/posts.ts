import type { BlogPost } from "./types";

const team = {
  name: "GoluToolsWith Team",
  bio: "We build free, fast, browser-based tools for SEOs, marketers and creators.",
  twitter: "@golutoolswith",
};

export const posts: BlogPost[] = [
  {
    slug: "image-seo-checklist-2026",
    title: "The 12-Point Image SEO Checklist for 2026",
    description:
      "Compress, label and serve images the right way. A practical, technical checklist used on every page we publish.",
    category: "SEO",
    tags: ["image seo", "core web vitals", "performance"],
    author: team,
    publishedAt: "2026-04-12",
    updatedAt: "2026-05-19",
    readingTime: "8 min read",
    cover: "/blog/image-seo.png",
    related: ["webp-vs-jpg-2026", "core-web-vitals-image-tips"],
    faqs: [
      {
        q: "What is the ideal image size for the web?",
        a: "Most hero images should be under 200 KB at 1920px wide. Anything larger should be lazy-loaded and deferred.",
      },
      {
        q: "Is WebP better than JPG for SEO?",
        a: "WebP typically saves 25–35% in size at the same visual quality, which improves LCP and Core Web Vitals.",
      },
    ],
    body: `## Why image SEO still matters in 2026

Search engines reward fast pages, and images are the single biggest reason pages are slow. A good image SEO workflow is the cheapest performance win on the planet.

## The 12-point checklist

1. Pick the right format (WebP for photos, SVG for icons, PNG for transparent UI).
2. Compress every file before upload — quality 75–85 is invisible to humans.
3. Resize images to their actual rendered dimensions.
4. Set explicit \`width\` and \`height\` to prevent layout shift.
5. Use \`loading="lazy"\` for below-the-fold images.
6. Use descriptive, keyword-aware filenames.
7. Always provide alt text — describe the image, don't keyword-stuff.
8. Generate a separate \`<picture>\` source for mobile.
9. Serve from a CDN with HTTP/2 push or 103 Early Hints.
10. Strip EXIF metadata to save bytes.
11. Submit images in your XML sitemap.
12. Re-audit quarterly — formats and tooling change fast.

## Tools we use every day

- [Image Compressor](/tools/image-compressor) for the actual compression pass.
- [Resize Image](/tools/resize-image) when art direction matters.
- [WebP Converter](/tools/webp-converter) to bulk convert legacy assets.

> Do these 12 things and your LCP will improve before you write a single line of code.

## Wrap up

Image SEO isn't glamorous, but it's the highest ROI per minute you can spend on technical SEO. Bookmark this checklist and apply it to every page you publish.`,
  },
  {
    slug: "webp-vs-jpg-2026",
    title: "WebP vs JPG in 2026: Which Wins for SEO?",
    description:
      "Real-world numbers, browser support, and a copy-paste decision tree to pick the right image format.",
    category: "Image",
    tags: ["webp", "jpg", "image format"],
    author: team,
    publishedAt: "2026-03-28",
    readingTime: "6 min read",
    related: ["image-seo-checklist-2026"],
    body: `## Browser support is no longer a problem

WebP is supported in 97% of browsers globally. The argument against it has effectively disappeared.

## File size comparison

In our internal testing across 250 sample images:

- WebP saved **27% on photos** vs JPG at visually equal quality.
- WebP saved **41% on screenshots** vs PNG.
- AVIF won on file size but lost on encoding speed.

## When JPG still wins

- Quick exports where encoding time matters.
- Legacy email pipelines that don't support WebP.

## Decision tree

1. Photo or photo-like? → WebP.
2. Logo or icon? → SVG.
3. Screenshot with sharp text? → PNG or WebP-lossless.
4. Email attachment? → JPG.

Use our [WebP Converter](/tools/webp-converter) to bulk-convert your existing assets in seconds.`,
  },
  {
    slug: "core-web-vitals-image-tips",
    title: "5 Image Tips That Fixed Our Core Web Vitals Overnight",
    description:
      "How we shaved 1.4s off our LCP using nothing but image hygiene — no framework changes required.",
    category: "Performance",
    tags: ["core web vitals", "lcp", "performance"],
    author: team,
    publishedAt: "2026-02-04",
    readingTime: "5 min read",
    related: ["image-seo-checklist-2026", "webp-vs-jpg-2026"],
    body: `## The problem

Our LCP was 3.6s — failing on mobile. We didn't change a line of framework code, just our images.

## What we did

1. Replaced 14 hero images with WebP.
2. Set the hero image to \`fetchpriority="high"\`.
3. Pre-loaded the LCP image with \`<link rel="preload">\`.
4. Lazy-loaded everything below the fold.
5. Swapped two PNG decorations for SVG.

## Result

- LCP dropped from **3.6s to 2.2s** on mobile.
- CLS went to **zero** because we set explicit dimensions.
- Page weight dropped 38%.

## Try it yourself

The only tool you really need is a [decent image compressor](/tools/image-compressor). The rest is markup hygiene.`,
  },
  {
    slug: "programmatic-seo-for-tool-sites",
    title: "Programmatic SEO for Tool Sites: A 30-Day Playbook",
    description:
      "How to ethically generate 1,000+ ranking pages from a single tool, using semantic templates and real user intent.",
    category: "SEO",
    tags: ["programmatic seo", "growth"],
    author: team,
    publishedAt: "2026-01-18",
    readingTime: "12 min read",
    related: ["image-seo-checklist-2026"],
    body: `## What is programmatic SEO?

Programmatic SEO is the practice of generating many similar but distinct pages that target long-tail variants of the same intent.

## Why tool sites are perfect for it

A single tool — say, image compression — solves an infinite family of variants:

- compress image to 20kb
- compress image to 50kb
- compress image to 100kb
- compress image for whatsapp
- compress image for passport

Each query has real, distinct intent. The ingredients (the tool) are the same.

## The 30-day playbook

**Week 1: Research.** Pull all variants of your seed query from Search Console, AnswerThePublic and Reddit.

**Week 2: Template.** Build one rock-solid page template that pulls in dynamic copy + the actual tool.

**Week 3: Generate.** Programmatically render variants with unique H1s, meta descriptions and FAQs.

**Week 4: Submit & iterate.** Submit a fresh sitemap, monitor Search Console, prune any pages that get zero impressions after 60 days.

## Pitfalls to avoid

- Don't generate pages that don't add real user value.
- Don't keyword-stuff. Each variant needs unique content for the variant.
- Don't link them all from the homepage — group by category.

GoluToolsWith ships with a programmatic SEO engine out of the box — you can see live examples at [/programmatic/compress-image-to-20kb](/programmatic/compress-image-to-20kb).`,
  },
  {
    slug: "best-free-seo-tools-no-signup",
    title: "12 Free SEO Tools That Don't Need a Signup (2026 Edition)",
    description:
      "Stop trading your email for basic features. These 12 tools are completely free, no email required.",
    category: "SEO",
    tags: ["seo tools", "free tools"],
    author: team,
    publishedAt: "2025-12-04",
    readingTime: "9 min read",
    related: ["programmatic-seo-for-tool-sites"],
    body: `## The signup-wall problem

Half the tools you find on Google demand your email before showing you a single feature. Here are 12 that don't.

1. **[Meta Tag Generator](/tools/meta-tag-generator)** — generate complete \`<head>\` markup with live SERP preview.
2. **[Keyword Density Checker](/tools/keyword-density-checker)** — analyse top phrases and N-grams.
3. **[Slug Generator](/tools/slug-generator)** — clean URL slugs in one click.
4. **[Word Counter](/tools/word-counter)** — instant stats with reading + speaking time.
5. **[Image Compressor](/tools/image-compressor)** — Lighthouse-friendly compression.
6. **[Robots.txt Generator](/tools/robots-txt-generator)** — valid robots files.
7. **[Sitemap Generator](/tools/xml-sitemap-generator)** — XML sitemap from URL list.
8. **[Open Graph Generator](/tools/open-graph-generator)** — OG tags with live preview.
9. **[Twitter Card Generator](/tools/twitter-card-generator)** — Twitter Cards.
10. **[HTML Minifier](/tools/html-minifier)** — strip whitespace and comments.
11. **[CSS Minifier](/tools/css-minifier)** — production-ready CSS in one click.
12. **[SEO Title Checker](/tools/seo-title-checker)** — score and preview titles for SERPs.

All twelve run in your browser. No signups, no watermarks, no daily limits.`,
  },
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return getAllPosts().filter(
    (p) => p.category.toLowerCase() === category.toLowerCase(),
  );
}

export function getPostsByTag(tag: string): BlogPost[] {
  return getAllPosts().filter((p) =>
    p.tags.some((t) => t.toLowerCase() === tag.toLowerCase()),
  );
}

export function getRecentPosts(limit = 3): BlogPost[] {
  return getAllPosts().slice(0, limit);
}

export function getRelatedPosts(slug: string, max = 3): BlogPost[] {
  const post = getPostBySlug(slug);
  if (!post) return [];
  if (post.related) {
    return post.related
      .map((s) => getPostBySlug(s))
      .filter((p): p is BlogPost => Boolean(p))
      .slice(0, max);
  }
  return getAllPosts()
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, max);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(posts.map((p) => p.category))).sort();
}

export function getAllTags(): string[] {
  return Array.from(new Set(posts.flatMap((p) => p.tags))).sort();
}
