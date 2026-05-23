"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToolCard } from "./tool-card";
import { cn } from "@/lib/utils";
import type { ToolDefinition } from "@/lib/tools/types";
import type { ToolCategory } from "@/lib/tools/types";

export function ToolsBrowser({
  tools,
  categories,
}: {
  tools: ToolDefinition[];
  categories: ToolCategory[];
}) {
  const sp = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [cat, setCat] = useState<string>(sp.get("category") ?? "all");
  const [sort, setSort] = useState<"popular" | "name" | "new">("popular");
  const [showSidebar, setShowSidebar] = useState(false);

  // Sync URL on filter change
  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (cat !== "all") params.set("category", cat);
    const qs = params.toString();
    router.replace(qs ? `/tools?${qs}` : "/tools", { scroll: false });
  }, [q, cat, router]);

  const filtered = useMemo(() => {
    const lc = q.trim().toLowerCase();
    let list = tools.filter((t) => {
      if (cat !== "all" && t.category !== cat) return false;
      if (!lc) return true;
      return (
        t.name.toLowerCase().includes(lc) ||
        t.tagline.toLowerCase().includes(lc) ||
        t.description.toLowerCase().includes(lc) ||
        t.keywords.some((k) => k.toLowerCase().includes(lc))
      );
    });
    if (sort === "popular") {
      list = [...list].sort(
        (a, b) =>
          (b.estimatedMonthlySearches ?? 0) - (a.estimatedMonthlySearches ?? 0),
      );
    } else if (sort === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "new") {
      list = [...list].reverse();
    }
    return list;
  }, [q, cat, sort, tools]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: tools.length };
    for (const c of categories) {
      map[c.id] = tools.filter((t) => t.category === c.id).length;
    }
    return map;
  }, [tools, categories]);

  return (
    <section className="container-wide pb-20">
      {/* Search bar */}
      <div className="sticky top-16 z-30 -mx-4 mb-8 border-y border-border/40 bg-background/85 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:border-border/60 sm:bg-card sm:px-4 sm:py-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tools…"
              className="h-11 pl-9 pr-9"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md hover:bg-accent"
                aria-label="Clear"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="h-11 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="popular">Most popular</option>
            <option value="name">A → Z</option>
            <option value="new">Newest</option>
          </select>

          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowSidebar(!showSidebar)}
            className="lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside
          className={cn(
            "lg:block",
            showSidebar ? "block" : "hidden",
          )}
        >
          <div className="sticky top-44 space-y-1">
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Categories
            </p>
            <button
              onClick={() => setCat("all")}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors",
                cat === "all"
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-accent",
              )}
            >
              <span>All tools</span>
              <Badge variant="secondary">{counts.all}</Badge>
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={cn(
                  "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  cat === c.id
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-accent",
                )}
              >
                <span>{c.name}</span>
                <Badge variant="secondary">{counts[c.id]}</Badge>
              </button>
            ))}
          </div>
        </aside>

        {/* Grid */}
        <div>
          <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
            <p>
              {filtered.length} {filtered.length === 1 ? "tool" : "tools"}
              {q && (
                <>
                  {" "}for <span className="text-foreground">"{q}"</span>
                </>
              )}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border/60 p-10 text-center">
              <p className="text-sm text-muted-foreground">
                No tools match your search. Try a different query.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setQ("");
                  setCat("all");
                }}
              >
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((t) => (
                <ToolCard key={t.id} tool={t} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
