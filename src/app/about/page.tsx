import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Zap, Shield, Heart } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = buildMetadata({
  title: "About — Why GoluToolsWith Exists",
  description:
    "GoluToolsWith is a free, browser-first toolkit for SEOs, marketers and creators. Learn why we built it, who's behind it, and how we stay free.",
  path: "/about",
});

const principles = [
  {
    icon: Zap,
    title: "Browser-first",
    desc: "Every tool runs in your browser. No upload, no waiting, no server cost.",
  },
  {
    icon: Shield,
    title: "Privacy by default",
    desc: "Your files never leave your device. We can't see them — and that's the point.",
  },
  {
    icon: Sparkles,
    title: "Free forever",
    desc: "All current tools are free. Ethical, non-intrusive ads keep the lights on.",
  },
  {
    icon: Heart,
    title: "Built for creators",
    desc: "Designed by SEOs and content marketers who got tired of paying for basic features.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Tools we wish existed."
        description="GoluToolsWith is the toolkit we kept rebuilding for ourselves. We figured we may as well share it."
      />

      <section className="container-wide pb-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border border-border/60 bg-card p-6"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-wide pb-12">
        <div className="prose prose-slate max-w-3xl dark:prose-invert">
          <h2>Our story</h2>
          <p>
            We've worked across SEO, content and small SaaS for the better part
            of a decade. Every project hit the same friction: a small army of
            web tools that all wanted your email, slowed down your day, or sent
            sensitive files to strangers' servers.
          </p>
          <p>
            GoluToolsWith is what happens when you decide to build them right
            once. We focus on three things only:
          </p>
          <ul>
            <li>Running in the browser whenever physically possible.</li>
            <li>Shipping pages that pass Core Web Vitals out of the box.</li>
            <li>Adding tools people actually need — not flashy AI for AI's sake.</li>
          </ul>
          <h2>How we stay free</h2>
          <p>
            We monetize with non-intrusive AdSense placements and the occasional
            affiliate link in our blog (always clearly marked). No paywalls, no
            forced signups, no upsells in the middle of a workflow.
          </p>
          <h2>What's next</h2>
          <p>
            We're shipping new tools every week. Subscribe to the newsletter on
            the homepage to hear about them first, or follow us on Twitter.
          </p>
        </div>

        <div className="mt-10">
          <Button asChild variant="gradient" size="lg">
            <Link href="/tools">Explore the toolkit</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
