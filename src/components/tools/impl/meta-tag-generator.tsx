"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CopyButton } from "./_shared";

export default function MetaTagGenerator() {
  const [title, setTitle] = useState("My Awesome Page");
  const [description, setDescription] = useState(
    "An SEO-optimized page about awesome things that rank on Google.",
  );
  const [url, setUrl] = useState("https://example.com/page");
  const [image, setImage] = useState("https://example.com/og.png");
  const [author, setAuthor] = useState("Your Name");
  const [twitter, setTwitter] = useState("@yourhandle");
  const [keywords, setKeywords] = useState("seo, marketing, blog");

  const html = useMemo(() => {
    const lines = [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      keywords && `<meta name="keywords" content="${keywords}" />`,
      author && `<meta name="author" content="${author}" />`,
      `<link rel="canonical" href="${url}" />`,
      ``,
      `<!-- Open Graph -->`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:type" content="website" />`,
      ``,
      `<!-- Twitter -->`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${image}" />`,
      twitter && `<meta name="twitter:creator" content="${twitter}" />`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [title, description, url, image, author, twitter, keywords]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-3">
        <Field label="Title (≤60 chars)" v={title} setV={setTitle} max={60} />
        <Field label="Description (≤160 chars)" v={description} setV={setDescription} max={160} multi />
        <Field label="Canonical URL" v={url} setV={setUrl} />
        <Field label="Image URL (1200×630)" v={image} setV={setImage} />
        <Field label="Author" v={author} setV={setAuthor} />
        <Field label="Twitter handle" v={twitter} setV={setTwitter} />
        <Field label="Keywords (comma separated)" v={keywords} setV={setKeywords} />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium">Generated HTML</span>
          <CopyButton text={html} />
        </div>
        <Textarea value={html} readOnly className="min-h-[420px] font-mono text-xs" />

        {/* Live SERP preview */}
        <div className="mt-6 rounded-xl border border-border/60 bg-card p-4">
          <div className="text-xs text-muted-foreground">Google SERP preview</div>
          <a className="mt-1 block truncate text-xs text-emerald-700">{url}</a>
          <h3 className="mt-1 text-base text-blue-700 hover:underline cursor-pointer">{title}</h3>
          <p className="mt-1 text-sm text-foreground/80">{description}</p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  v,
  setV,
  max,
  multi,
}: {
  label: string;
  v: string;
  setV: (s: string) => void;
  max?: number;
  multi?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <Label className="text-xs">{label}</Label>
        {max && (
          <span
            className={`text-xs ${v.length > max ? "text-destructive" : "text-muted-foreground"}`}
          >
            {v.length}/{max}
          </span>
        )}
      </div>
      {multi ? (
        <Textarea value={v} onChange={(e) => setV(e.target.value)} className="mt-1 min-h-[80px]" />
      ) : (
        <Input value={v} onChange={(e) => setV(e.target.value)} className="mt-1" />
      )}
    </div>
  );
}
