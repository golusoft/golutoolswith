"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="container-wide py-16">
      <div className="rounded-3xl border border-border/60 bg-muted/30 p-8 text-center sm:p-12">
        <div className="mx-auto inline-grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
          <Mail className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
          Get one new tool every week
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Subscribe for new tool launches, SEO playbooks and updates. No spam.
        </p>

        {done ? (
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            <Check className="h-4 w-4" /> You're on the list. Welcome!
          </div>
        ) : (
          <form
            className="mx-auto mt-6 flex w-full max-w-md flex-col gap-2 sm:flex-row"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!email) return;
              try {
                await fetch("/api/newsletter", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email }),
                });
              } catch {}
              setDone(true);
            }}
          >
            <Input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11"
            />
            <Button type="submit" variant="gradient" size="lg">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
