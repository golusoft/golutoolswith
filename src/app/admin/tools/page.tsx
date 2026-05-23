import { AdminPageShell } from "@/components/admin/page-shell";
import { tools } from "@/lib/tools/registry";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock } from "lucide-react";

export default function AdminToolsPage() {
  const implemented = tools.filter((t) => t.implemented).length;
  return (
    <AdminPageShell
      title="Tools"
      description={`${implemented} of ${tools.length} tools live. Stubs render polished "coming soon" UIs automatically.`}
    >
      <div className="overflow-hidden rounded-2xl border border-border/60">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Tool</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Searches/mo</th>
              <th className="px-4 py-3 font-medium">Flags</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.id} className="border-t border-border/60">
                <td className="px-4 py-3 font-medium">{t.name}</td>
                <td className="px-4 py-3 capitalize text-muted-foreground">{t.category}</td>
                <td className="px-4 py-3">
                  {t.implemented ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" /> Live
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-600">
                      <Clock className="h-4 w-4" /> Stub
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 tabular-nums text-muted-foreground">
                  {(t.estimatedMonthlySearches ?? 0).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {t.featured && <Badge variant="info">Featured</Badge>}
                    {t.trending && <Badge variant="warn">Trending</Badge>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminPageShell>
  );
}
