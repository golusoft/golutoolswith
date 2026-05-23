import { AdminPageShell } from "@/components/admin/page-shell";
import { Bell, AlertTriangle, CheckCircle2 } from "lucide-react";

const items = [
  { kind: "info", title: "Welcome to GoluToolsWith admin", time: "Just now", desc: "Connect GA4 and GSC under their respective tabs." },
];

export default function NotificationsPage() {
  return (
    <AdminPageShell title="Notifications" description="Recent activity and system alerts.">
      <div className="space-y-3">
        {items.map((i, idx) => {
          const Icon = i.kind === "warn" ? AlertTriangle : i.kind === "ok" ? CheckCircle2 : Bell;
          return (
            <div key={idx} className="flex gap-4 rounded-2xl border border-border/60 bg-card p-5">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">{i.title}</h3>
                  <span className="text-xs text-muted-foreground">{i.time}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{i.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </AdminPageShell>
  );
}
