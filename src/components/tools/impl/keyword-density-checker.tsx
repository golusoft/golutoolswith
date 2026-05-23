"use client";

import { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const STOPWORDS = new Set([
  "the","a","an","and","or","but","of","in","on","at","to","for","with","by",
  "is","are","was","were","be","been","being","this","that","it","its","as","from",
  "have","has","had","do","does","did","will","would","could","should","can","may",
  "i","you","he","she","they","we","my","your","his","her","their","our","not","no",
]);

export default function KeywordDensityChecker() {
  const [text, setText] = useState("");
  const [n, setN] = useState<1 | 2 | 3>(1);
  const [removeStop, setRemoveStop] = useState(true);

  const result = useMemo(() => {
    const cleaned = text.toLowerCase().replace(/[^a-zA-Z0-9\s']/g, " ");
    const words = cleaned.split(/\s+/).filter(Boolean);
    const filtered = removeStop ? words.filter((w) => !STOPWORDS.has(w)) : words;
    const total = filtered.length;
    const map = new Map<string, number>();
    for (let i = 0; i + n <= filtered.length; i++) {
      const phrase = filtered.slice(i, i + n).join(" ");
      map.set(phrase, (map.get(phrase) ?? 0) + 1);
    }
    const list = Array.from(map.entries())
      .map(([phrase, count]) => ({
        phrase,
        count,
        density: total ? (count / total) * 100 * n : 0,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 25);
    return { list, total: words.length };
  }, [text, n, removeStop]);

  return (
    <div className="space-y-5">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your article or copy here…"
        className="min-h-[200px]"
      />

      <div className="flex flex-wrap items-end gap-3">
        <div>
          <Label className="text-xs">N-gram</Label>
          <select
            value={n}
            onChange={(e) => setN(parseInt(e.target.value, 10) as 1 | 2 | 3)}
            className="mt-2 h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value={1}>Single keywords</option>
            <option value={2}>2-word phrases</option>
            <option value={3}>3-word phrases</option>
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={removeStop} onChange={(e) => setRemoveStop(e.target.checked)} />
          Ignore stop words
        </label>
        <div className="ml-auto text-sm text-muted-foreground">
          Total words: <span className="font-medium text-foreground">{result.total.toLocaleString()}</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-2 font-medium">Phrase</th>
              <th className="px-4 py-2 font-medium">Count</th>
              <th className="px-4 py-2 font-medium">Density</th>
            </tr>
          </thead>
          <tbody>
            {result.list.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-muted-foreground">
                  Paste content above to see top phrases.
                </td>
              </tr>
            ) : (
              result.list.map((r) => (
                <tr key={r.phrase} className="border-t border-border/60">
                  <td className="px-4 py-2 font-medium">{r.phrase}</td>
                  <td className="px-4 py-2 tabular-nums">{r.count}</td>
                  <td className="px-4 py-2 tabular-nums">{r.density.toFixed(2)}%</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
