import { AdminPageShell, ConnectCard } from "@/components/admin/page-shell";
import { Sparkles, Zap, Bot, Workflow } from "lucide-react";

const workflows = [
  { name: "Keyword research", icon: Workflow, desc: "Pulls GSC + competitor SERPs and surfaces ranking opportunities." },
  { name: "Blog generation", icon: Bot, desc: "Drafts long-form articles from the keyword pipeline. Lands in /admin/blog as drafts." },
  { name: "Blog refresh", icon: Zap, desc: "Re-checks live posts every 30 days, suggests updates and republishes on approval." },
  { name: "Programmatic expansion", icon: Sparkles, desc: "Generates new variants for the programmatic engine from intent clusters." },
];

export default function OpenClawAdmin() {
  return (
    <AdminPageShell
      title="OpenClaw control center"
      description="Trigger and monitor private SEO automation workflows. OpenClaw runs in your private backend (never on Vercel)."
    >
      <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 via-card to-blue-500/5 p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-base font-semibold">Backend bridge</h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          The frontend never talks to OpenClaw directly. Instead, this dashboard
          calls a signed webhook on your private OpenClaw URL using the
          <code className="mx-1 rounded bg-muted px-1">OPENCLAW_API_TOKEN</code>
          environment variable. Results stream back via Supabase as workflow
          rows.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {workflows.map((w) => {
          const Icon = w.icon;
          return (
            <div
              key={w.name}
              className="rounded-2xl border border-border/60 bg-card p-5"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 text-base font-semibold">{w.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{w.desc}</p>
            </div>
          );
        })}
      </div>

      <ConnectCard
        service="OpenClaw private backend"
        description="Set OPENCLAW_BACKEND_URL and OPENCLAW_API_TOKEN in your Vercel project. The dashboard will then enable real workflow triggers and live status."
        envKey="OPENCLAW_BACKEND_URL + OPENCLAW_API_TOKEN"
      />
    </AdminPageShell>
  );
}
