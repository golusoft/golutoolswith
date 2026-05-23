import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import * as Icons from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ToolDefinition } from "@/lib/tools/types";
import { getCategory } from "@/lib/tools/categories";

export function ToolCard({
  tool,
  compact,
}: {
  tool: ToolDefinition;
  compact?: boolean;
}) {
  const category = getCategory(tool.category);
  const IconCmp =
    (tool.iconName && (Icons as any)[tool.iconName]) || Icons.Wrench;

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className={cn(
        "group relative flex h-full flex-col rounded-xl border border-border/60 bg-card p-5 transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5",
        compact && "p-4",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            "inline-grid place-items-center rounded-lg bg-gradient-to-br text-white shadow-sm",
            category?.accent ?? "from-primary to-blue-600",
            compact ? "h-9 w-9" : "h-10 w-10",
          )}
        >
          <IconCmp className={cn(compact ? "h-4 w-4" : "h-5 w-5")} />
        </div>
        <div className="flex items-center gap-1.5">
          {tool.featured && (
            <Badge variant="info" className="gap-1">
              <Sparkles className="h-2.5 w-2.5" /> Featured
            </Badge>
          )}
          {!tool.implemented && (
            <Badge variant="warn">Soon</Badge>
          )}
          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
        </div>
      </div>

      <h3 className={cn("mt-4 font-semibold", compact ? "text-sm" : "text-base")}>
        {tool.name}
      </h3>
      <p
        className={cn(
          "mt-1 text-muted-foreground",
          compact ? "text-xs line-clamp-2" : "text-sm line-clamp-2",
        )}
      >
        {tool.tagline}
      </p>

      {!compact && (
        <div className="mt-4 flex items-center gap-2 pt-3 text-xs text-muted-foreground border-t border-border/50">
          <span className="capitalize">{category?.name.replace(" Tools", "")}</span>
          {tool.estimatedMonthlySearches && (
            <>
              <span>·</span>
              <span>
                {Intl.NumberFormat("en", { notation: "compact" }).format(
                  tool.estimatedMonthlySearches,
                )}{" "}
                searches/mo
              </span>
            </>
          )}
        </div>
      )}
    </Link>
  );
}
