"use client";

import dynamic from "next/dynamic";
import { Bell, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { ToolDefinition } from "@/lib/tools/types";

// Dynamic imports keep the bundle for each tool page small.
const implementations: Record<
  string,
  React.ComponentType<{ tool: ToolDefinition }>
> = {
  "image-compressor": dynamic(() => import("./impl/image-compressor")),
  "resize-image": dynamic(() => import("./impl/resize-image")),
  "jpg-to-png": dynamic(() => import("./impl/jpg-to-png")),
  "png-to-jpg": dynamic(() => import("./impl/png-to-jpg")),
  "image-to-base64": dynamic(() => import("./impl/image-to-base64")),
  "word-counter": dynamic(() => import("./impl/word-counter")),
  "character-counter": dynamic(() => import("./impl/character-counter")),
  "remove-extra-spaces": dynamic(() => import("./impl/remove-extra-spaces")),
  "case-converter": dynamic(() => import("./impl/case-converter")),
  "slug-generator": dynamic(() => import("./impl/slug-generator")),
  "meta-tag-generator": dynamic(() => import("./impl/meta-tag-generator")),
  "keyword-density-checker": dynamic(
    () => import("./impl/keyword-density-checker"),
  ),
  "age-calculator": dynamic(() => import("./impl/age-calculator")),
  "emi-calculator": dynamic(() => import("./impl/emi-calculator")),
};

export function ToolRunner({ tool }: { tool: ToolDefinition }) {
  const Impl = implementations[tool.id];

  if (!Impl) {
    return (
      <div className="flex flex-col items-center text-center py-8">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-amber-500/10 text-amber-600">
          <Construction className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-semibold">{tool.name} is launching soon</h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          We're polishing this tool to make it the fastest and most accurate {tool.name.toLowerCase()} on
          the web. Subscribe to be notified the moment it ships.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild variant="gradient">
            <Link href="/#newsletter">
              <Bell className="h-4 w-4" /> Notify me
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/tools">Browse other tools</Link>
          </Button>
        </div>
      </div>
    );
  }

  return <Impl tool={tool} />;
}
