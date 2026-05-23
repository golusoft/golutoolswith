import { AdminPageShell, ConnectCard } from "@/components/admin/page-shell";

export default function SeoMonitorPage() {
  return (
    <AdminPageShell
      title="SEO Monitor"
      description="Indexing, ranking keywords, impressions and click-through rate from Search Console."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { l: "Impressions (28d)" },
          { l: "Clicks (28d)" },
          { l: "Avg position" },
          { l: "Indexed pages" },
        ].map((m) => (
          <div key={m.l} className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">{m.l}</div>
            <div className="mt-2 text-3xl font-bold">—</div>
            <div className="mt-1 text-xs text-muted-foreground">Awaiting GSC API</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border/60 bg-card p-6">
        <h2 className="text-base font-semibold">Top ranking queries</h2>
        <div className="mt-6 grid h-48 place-items-center text-sm text-muted-foreground">
          Awaiting Search Console credentials
        </div>
      </div>

      <ConnectCard
        service="Google Search Console"
        description="Connect your verified property using a service-account or OAuth client. We'll show ranking keywords, impressions, click-through rate and ranking opportunities here."
        envKey="GSC_PROPERTY_URL + GSC_SERVICE_ACCOUNT_JSON"
      />
    </AdminPageShell>
  );
}
