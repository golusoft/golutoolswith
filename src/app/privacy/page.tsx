import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero, ProseSection } from "@/components/layout/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} handles personal data, cookies and analytics.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  const updated = "May 1, 2026";
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Last updated: ${updated}. Plain-English summary first, full legalese below.`}
      />
      <ProseSection>
        <h2>The short version</h2>
        <ul>
          <li>Most of our tools run in your browser. Files you process never leave your device.</li>
          <li>We use Google Analytics 4 with IP anonymisation to understand which pages perform.</li>
          <li>We use Google AdSense for ads. You can manage personalised-ad settings on Google's site.</li>
          <li>If you contact us or subscribe to the newsletter, we store your email in Supabase. We don't share it.</li>
        </ul>

        <h2>Data we collect</h2>
        <p>
          We collect the absolute minimum needed to run the site:
        </p>
        <ul>
          <li><strong>Page analytics</strong> — anonymised via GA4 (page URL, country, device type, referrer).</li>
          <li><strong>Newsletter email</strong> — only if you submit it on a form.</li>
          <li><strong>Contact submissions</strong> — name, email, topic, message.</li>
          <li><strong>Server logs</strong> — IP address and user-agent for security and abuse prevention; rotated every 30 days.</li>
        </ul>

        <h2>Files you process</h2>
        <p>
          Image, PDF and text tools on {siteConfig.name} run entirely client-side
          using your browser's Canvas, File and crypto APIs. Your files are
          never uploaded to our servers.
        </p>

        <h2>Cookies</h2>
        <p>
          We use a small number of cookies:
        </p>
        <ul>
          <li><strong>Strictly necessary</strong> — admin session cookie (only set after admin login).</li>
          <li><strong>Analytics</strong> — Google Analytics 4 cookies for traffic measurement.</li>
          <li><strong>Advertising</strong> — Google AdSense cookies if you accept personalised ads.</li>
        </ul>

        <h2>Third parties</h2>
        <p>
          We rely on Vercel (hosting), Supabase (database), Google Analytics 4
          (traffic), Google Search Console (SEO data), Google AdSense (ads) and
          UptimeRobot (uptime monitoring). Each of these has their own privacy
          policy that applies to the data they handle.
        </p>

        <h2>Your rights</h2>
        <p>
          You can request export or deletion of any personal data we hold by
          emailing{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
          We respond within 30 days as required by GDPR/CCPA.
        </p>

        <h2>Children</h2>
        <p>
          {siteConfig.name} is not directed at children under 13. We do not
          knowingly collect personal data from children.
        </p>

        <h2>Changes</h2>
        <p>
          We'll update this page when we change anything material. The date at
          the top of this page reflects the most recent revision.
        </p>
      </ProseSection>
    </>
  );
}
