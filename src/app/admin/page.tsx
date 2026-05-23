import Link from "next/link";
import {
  TrendingUp,
  Eye,
  MousePointerClick,
  Clock,
  Sparkles,
  ArrowRight,
  Activity,
} from "lucide-react";
import { tools } from "@/lib/tools/registry";
import { variants } from "@/lib/programmatic/templates";
import { getAllPosts } from "@/lib/blog";
import { Button } from "@/components/ui/button";

const kpis = [
  { label: "Sessions (28d)", value: "—", delta: "+0%", icon: Eye, hint: "Connect GA4 to populate" },
  { label: "Clicks (28d)", value: "—", delta: "+0%", icon: MousePointerClick, hint: "Connect GSC to populate" },
  { label: "Avg LCP", value: "—", delta: "—", icon: Clock, hint: "Connect web-vitals sink" },
  { label: "Indexed pages", value: "—", delta: "—", icon: TrendingUp, hint: "Connect GSC to populate" },
];

export default function AdminOverview() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Live snapshot of traffic, SEO health and content pipeline.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          <Activity className="h-3 w-3" /> All systems healthy
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div
              key={k.label}
              className="rounded-2xl border border-border/60 bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {k.label}
                </div>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-bold tabular-nums">{k.value}</span>
                <span className="text-xs font-medium text-emerald-600">{k.delta}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{k.hint}</p>
            </div>
          );
        })}
      </div>

      {/* Two-column lower section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top tools */}
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Top tools (estimated)</h2>
            <Link href="/admin/analytics" className="text-xs text-primary hover:underline">
              All analytics
            </Link>
          </div>
          <ul className="mt-5 space-y-3">
            {tools
              .slice()
              .sort(
                (a, b) =>
                  (b.estimatedMonthlySearches ?? 0) -
                  (a.estimatedMonthlySearches ?? 0),
              )
              .slice(0, 6)
              .map((t) => (
                <li key={t.id} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-muted text-xs font-medium">
                    {t.name[0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{t.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {Intl.NumberFormat("en", { notation: "compact" }).format(
                        t.estimatedMonthlySearches ?? 0,
                      )}{" "}
                      monthly searches
                    </div>
                  </div>
                  <Link
                    href={`/tools/${t.slug}`}
                    className="text-xs text-primary hover:underline"
                  >
                    View
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        {/* OpenClaw queue */}
        <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 via-card to-blue-500/5 p-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <h2 className="text-base font-semibold">OpenClaw automation</h2>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Private backend pipeline status. Connects via signed webhook from your OpenClaw infrastructure.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Stat label="Pending blogs" value="—" />
            <Stat label="Refreshing" value="—" />
            <Stat label="New variants" value={String(variants.length)} />
            <Stat label="Live posts" value={String(getAllPosts().length)} />
          </div>
          <Button asChild variant="outline" className="mt-5 w-full">
            <Link href="/admin/openclaw">
              Open OpenClaw control center <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="rounded-2xl border border-border/60 bg-card p-6">
        <h2 className="text-base font-semibold">Quick actions</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <ActionCard href="/admin/blog" title="New blog post" desc="Create or import a new article" />
          <ActionCard href="/admin/tools" title="Manage tools" desc="Featured, trending, releases" />
          <ActionCard href="/admin/seo" title="SEO monitor" desc="Indexing, rankings, opportunities" />
          <ActionCard href="/admin/openclaw" title="Trigger OpenClaw" desc="Run a private automation" />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-background p-3">
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold tabular-nums">{value}</div>
    </div>
  );
}

function ActionCard({
  href,
  title,
  desc,
}: {
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-xl border border-border/60 bg-background p-4 transition-all hover:border-primary/40"
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium group-hover:text-primary">{title}</span>
        <ArrowRight className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
    </Link>
  );
}
