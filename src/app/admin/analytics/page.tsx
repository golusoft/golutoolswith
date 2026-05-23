import { AdminPageShell, ConnectCard } from "@/components/admin/page-shell";

export default function AnalyticsPage() {
  return (
    <AdminPageShell
      title="Analytics"
      description="Sessions, top pages, traffic sources, devices, countries — pulled from GA4."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {["Sessions", "Users", "Pageviews", "Bounce rate"].map((m) => (
          <div key={m} className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              {m}
            </div>
            <div className="mt-2 text-3xl font-bold">—</div>
            <div className="mt-1 text-xs text-muted-foreground">
              Connect GA4 to populate
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <h2 className="text-base font-semibold">Top pages</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            From <code className="rounded bg-muted px-1">analytics.googleapis.com</code>
          </p>
          <div className="mt-6 grid h-48 place-items-center text-sm text-muted-foreground">
            Awaiting GA4 service-account credentials
          </div>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-6">
          <h2 className="text-base font-semibold">Traffic by country</h2>
          <div className="mt-6 grid h-48 place-items-center text-sm text-muted-foreground">
            Awaiting GA4 service-account credentials
          </div>
        </div>
      </div>

      <ConnectCard
        service="Google Analytics 4"
        description="Add a service account JSON to enable real charts. Configure read access on your GA4 property to the service account email."
        envKey="GA4_PROPERTY_ID + GA4_SERVICE_ACCOUNT_JSON"
      />
    </AdminPageShell>
  );
}
