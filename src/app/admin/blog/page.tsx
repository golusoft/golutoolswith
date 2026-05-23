import Link from "next/link";
import { AdminPageShell } from "@/components/admin/page-shell";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/blog";
import { Plus, ExternalLink } from "lucide-react";

export default function AdminBlogPage() {
  const posts = getAllPosts();
  return (
    <AdminPageShell
      title="Blog management"
      description="Create, edit and schedule blog posts. OpenClaw-generated drafts land here for review."
    >
      <div className="flex justify-end">
        <Button variant="gradient" disabled>
          <Plus className="h-4 w-4" />
          New post (UI coming soon)
        </Button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border/60">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Published</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.slug} className="border-t border-border/60">
                <td className="px-4 py-3 font-medium">{p.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(p.publishedAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/blog/${p.slug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                  >
                    View <ExternalLink className="h-3 w-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminPageShell>
  );
}
