import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Wrench,
  Search,
  Bell,
  Sparkles,
} from "lucide-react";
import { getAdminSession } from "@/lib/auth/admin";
import { LogoutButton } from "@/components/admin/logout-button";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Admin Dashboard",
};

const nav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/seo", label: "SEO Monitor", icon: Search },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/tools", label: "Tools", icon: Wrench },
  { href: "/admin/openclaw", label: "OpenClaw", icon: Sparkles },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-[240px_1fr]">
      <aside className="hidden border-r border-border/40 bg-muted/20 lg:block">
        <div className="sticky top-16 p-4">
          <div className="rounded-xl border border-border/60 bg-card p-3">
            <p className="text-xs font-medium text-muted-foreground">Signed in as</p>
            <p className="mt-1 truncate text-sm font-semibold">{session.email}</p>
            <LogoutButton />
          </div>

          <nav className="mt-4 space-y-1">
            {nav.map((n) => {
              const Icon = n.icon;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                  {n.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <main className="p-4 sm:p-8">{children}</main>
    </div>
  );
}
