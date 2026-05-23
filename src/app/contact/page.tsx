import type { Metadata } from "next";
import { Mail, Twitter, Github } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Get in Touch with GoluToolsWith",
  description:
    "Reach the GoluToolsWith team for partnerships, tool requests, bug reports or press enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        description="Tool requests, partnerships, press, bugs — every email is read by a human."
      />

      <section className="container-wide pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <ContactForm />

          <aside className="space-y-4">
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <h3 className="text-sm font-semibold">Direct channels</h3>
              <ul className="mt-3 space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Twitter className="h-4 w-4 text-muted-foreground" />
                  <a href={siteConfig.social.twitter} className="hover:underline" target="_blank" rel="noopener">
                    {siteConfig.author.twitter}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-muted-foreground" />
                  <a href={siteConfig.social.github} className="hover:underline" target="_blank" rel="noopener">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 to-blue-500/5 p-5">
              <h3 className="text-sm font-semibold">Got a tool idea?</h3>
              <p className="mt-2 text-xs text-muted-foreground">
                We add a new tool every week, often based on user requests. Be specific — the more concrete, the better.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
