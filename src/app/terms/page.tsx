import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero, ProseSection } from "@/components/layout/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms governing your use of ${siteConfig.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated: May 1, 2026."
      />
      <ProseSection>
        <h2>Acceptance</h2>
        <p>
          By accessing or using {siteConfig.name} ("the Service"), you agree to
          these Terms of Service. If you do not agree, please do not use the
          Service.
        </p>

        <h2>What we provide</h2>
        <p>
          {siteConfig.name} is a free toolkit of browser-based utilities for
          SEO, image, PDF, text and calculator tasks, plus an associated blog.
        </p>

        <h2>Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use the Service to process unlawful, infringing or harmful content.</li>
          <li>Attempt to bypass rate limits or interfere with site infrastructure.</li>
          <li>Reverse-engineer or attempt to disrupt the admin or backend systems.</li>
          <li>Resell or redistribute our tools as your own service.</li>
        </ul>

        <h2>Your content</h2>
        <p>
          You retain all rights to anything you process with our tools. Because
          processing happens in your browser, we never receive a copy of your
          files.
        </p>

        <h2>Intellectual property</h2>
        <p>
          All branding, code and copy on {siteConfig.name} belongs to us, except
          for clearly attributed third-party assets. The blog content is our
          original work; please link to it rather than republishing it.
        </p>

        <h2>Disclaimer of warranties</h2>
        <p>
          The Service is provided "as is" without warranty of any kind. We make
          no guarantee that the Service will be uninterrupted, error-free, or
          fit for any particular purpose.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the maximum extent permitted by law, {siteConfig.name} and its
          operators are not liable for any indirect, incidental, special,
          consequential or punitive damages arising from your use of the
          Service.
        </p>

        <h2>Changes to the Service</h2>
        <p>
          We may add, remove or change tools and features at any time. We may
          also update these Terms; the "last updated" date above will reflect
          changes.
        </p>

        <h2>Termination</h2>
        <p>
          We may suspend or block access for users who breach these Terms or
          attempt to abuse the Service.
        </p>

        <h2>Governing law</h2>
        <p>
          These Terms are governed by the laws of India. Disputes will be
          resolved in the courts of competent jurisdiction in India.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these Terms? Email{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
        </p>
      </ProseSection>
    </>
  );
}
