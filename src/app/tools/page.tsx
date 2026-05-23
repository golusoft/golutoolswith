import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { tools } from "@/lib/tools/registry";
import { categories } from "@/lib/tools/categories";
import { ToolsBrowser } from "@/components/tools/tools-browser";

export const metadata: Metadata = buildMetadata({
  title: "All Tools — 50+ Free SEO, Image, PDF, Text & Calculator Tools",
  description:
    "Browse the full GoluToolsWith library of 50+ free, browser-based tools for SEO, image, PDF, text and calculator tasks. No signup, no upload, no watermark.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Tools", url: "/tools" },
        ])}
      />

      <section className="container-wide pt-12 pb-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            All tools
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            {tools.length}+ free tools, one focused library
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Search, filter and use every GoluToolsWith utility from one page.
            Everything runs in your browser.
          </p>
        </div>
      </section>

      <ToolsBrowser tools={tools} categories={categories} />
    </>
  );
}
