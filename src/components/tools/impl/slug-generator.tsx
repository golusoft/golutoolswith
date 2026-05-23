"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { CopyButton } from "./_shared";
import { Label } from "@/components/ui/label";

export default function SlugGenerator() {
  const [text, setText] = useState("How to Rank #1 on Google in 2026");
  const [sep, setSep] = useState("-");
  const [stripStop, setStripStop] = useState(false);

  const slug = useMemo(() => {
    let s = text
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "") // strip diacritics
      .toLowerCase()
      .replace(/[^a-z0-9\s-_]/g, "")
      .trim()
      .split(/\s+/);
    if (stripStop) {
      const stop = new Set(["a", "an", "the", "and", "or", "of", "in", "on", "for", "to"]);
      s = s.filter((w) => !stop.has(w));
    }
    return s.join(sep).replace(new RegExp(`${sep}+`, "g"), sep);
  }, [text, sep, stripStop]);

  return (
    <div className="space-y-5">
      <div>
        <Label className="text-xs">Title or phrase</Label>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-2"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label className="text-xs">Separator</Label>
          <select
            value={sep}
            onChange={(e) => setSep(e.target.value)}
            className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="-">Dash (-)</option>
            <option value="_">Underscore (_)</option>
            <option value=".">Dot (.)</option>
          </select>
        </div>
        <label className="mt-7 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={stripStop}
            onChange={(e) => setStripStop(e.target.checked)}
          />
          Remove common stop words
        </label>
      </div>

      <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
        <div className="text-xs uppercase tracking-wide text-muted-foreground">Slug</div>
        <div className="mt-2 flex items-center gap-3">
          <code className="break-all rounded-md bg-background px-3 py-2 text-sm font-mono">
            {slug || "your-slug-here"}
          </code>
          <CopyButton text={slug} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Example URL: <span className="font-mono">/blog/{slug}</span>
        </p>
      </div>
    </div>
  );
}
