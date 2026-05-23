import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="container-wide py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary via-primary to-blue-700 p-10 text-primary-foreground shadow-2xl shadow-primary/20 sm:p-14">
        <div
          className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_30%_30%,white,transparent_60%)] opacity-10"
          aria-hidden
        />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to ship faster, rank higher and stop paying for tools you barely use?
          </h2>
          <p className="mt-4 text-base opacity-90">
            Bookmark GoluToolsWith. New tools are added every week — all free, all browser-based.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="xl" variant="secondary">
              <Link href="/tools">
                Browse all tools <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="ghost" className="text-primary-foreground hover:bg-white/10">
              <Link href="/blog">Read the blog</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
