import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-wide flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-medium uppercase tracking-wide text-primary">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        We can't find that page.
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The link may be broken, or the page may have been moved. Try searching
        the toolkit or heading home.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="gradient" size="lg">
          <Link href="/">Go home</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/tools">Browse tools</Link>
        </Button>
      </div>
    </section>
  );
}
