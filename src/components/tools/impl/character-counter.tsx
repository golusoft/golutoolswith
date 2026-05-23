"use client";

import { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { StatPill } from "./_shared";

const TARGETS = [
  { name: "Twitter / X", limit: 280 },
  { name: "SEO meta description", limit: 160 },
  { name: "SEO title tag", limit: 60 },
  { name: "Google Ads headline", limit: 30 },
  { name: "Instagram caption", limit: 2200 },
];

export default function CharacterCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    return {
      chars: text.length,
      charsNoSpace: text.replace(/\s/g, "").length,
      words: text.trim() ? text.trim().split(/\s+/).length : 0,
      lines: text ? text.split(/\n/).length : 0,
    };
  }, [text]);

  return (
    <div className="space-y-5">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text here…"
        className="min-h-[200px]"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatPill label="Characters" value={stats.chars.toLocaleString()} />
        <StatPill label="No spaces" value={stats.charsNoSpace.toLocaleString()} />
        <StatPill label="Words" value={stats.words.toLocaleString()} />
        <StatPill label="Lines" value={stats.lines.toLocaleString()} />
      </div>

      <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
        <h3 className="text-sm font-semibold">Common limits</h3>
        <div className="mt-3 space-y-2">
          {TARGETS.map((t) => {
            const remaining = t.limit - stats.chars;
            const pct = Math.min(100, (stats.chars / t.limit) * 100);
            return (
              <div key={t.name}>
                <div className="flex justify-between text-xs">
                  <span>{t.name}</span>
                  <span className={remaining < 0 ? "text-destructive font-medium" : "text-muted-foreground"}>
                    {remaining < 0 ? `${Math.abs(remaining)} over` : `${remaining} left`} / {t.limit}
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all ${remaining < 0 ? "bg-destructive" : "bg-primary"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
