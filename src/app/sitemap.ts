import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { tools } from "@/lib/tools/registry";
import { categories } from "@/lib/tools/categories";
import { variants } from "@/lib/programmatic/templates";
import {
  getAllPosts,
  getAllCategories,
  getAllTags,
} from "@/lib/blog";

/**
 * Auto-generated XML sitemap. Every new tool / blog post / programmatic
 * variant added to its registry shows up here automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date().toISOString();

  const staticUrls: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "daily", priority: 1.0, lastModified: now },
    { url: `${base}/tools`, changeFrequency: "daily", priority: 0.9, lastModified: now },
    { url: `${base}/blog`, changeFrequency: "daily", priority: 0.8, lastModified: now },
    { url: `${base}/p`, changeFrequency: "weekly", priority: 0.7, lastModified: now },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.4, lastModified: now },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.4, lastModified: now },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2, lastModified: now },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2, lastModified: now },
    { url: `${base}/disclaimer`, changeFrequency: "yearly", priority: 0.2, lastModified: now },
  ];

  const categoryUrls = categories.map((c) => ({
    url: `${base}/categories/${c.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    lastModified: now,
  }));

  const toolUrls = tools.map((t) => ({
    url: `${base}/tools/${t.slug}`,
    changeFrequency: "weekly" as const,
    priority: t.featured ? 0.9 : t.implemented ? 0.8 : 0.5,
    lastModified: now,
  }));

  const programmaticUrls = variants.map((v) => ({
    url: `${base}/p/${v.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    lastModified: now,
  }));

  const blogPosts = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    lastModified: p.updatedAt ?? p.publishedAt,
  }));

  const blogCats = getAllCategories().map((c) => ({
    url: `${base}/blog/category/${encodeURIComponent(c.toLowerCase())}`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
    lastModified: now,
  }));

  const blogTags = getAllTags().map((t) => ({
    url: `${base}/blog/tag/${encodeURIComponent(t)}`,
    changeFrequency: "monthly" as const,
    priority: 0.4,
    lastModified: now,
  }));

  return [
    ...staticUrls,
    ...categoryUrls,
    ...toolUrls,
    ...programmaticUrls,
    ...blogPosts,
    ...blogCats,
    ...blogTags,
  ];
}
