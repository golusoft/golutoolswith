import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero, ProseSection } from "@/components/layout/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer",
  description: `General disclaimer for tools, calculators and content published on ${siteConfig.name}.`,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Disclaimer"
        description="The information and tools on this site are provided for general informational purposes only."
      />
      <ProseSection>
        <h2>General</h2>
        <p>
          Content on {siteConfig.name} is provided "as is". While we strive for
          accuracy, we make no warranties about completeness, reliability or
          suitability for any particular purpose.
        </p>

        <h2>Calculator results</h2>
        <p>
          Financial, age, BMI and other calculators on this site are intended
          for general guidance only. They are <strong>not</strong> professional
          financial, medical or legal advice. Always consult a qualified
          professional before making decisions based on calculator output.
        </p>

        <h2>Tool output</h2>
        <p>
          Image, PDF and text tools transform files using documented browser
          APIs. We don't guarantee the result is fit for every downstream use
          case. Always verify the output before submitting it to legal,
          government or commercial portals.
        </p>

        <h2>External links</h2>
        <p>
          Our blog and tool pages may link to third-party sites and resources.
          We have no control over their content and accept no responsibility
          for them.
        </p>

        <h2>Affiliate links</h2>
        <p>
          Some external links may be affiliate links — we may earn a small
          commission at no extra cost to you. We only recommend products we
          actually use and trust.
        </p>

        <h2>Contact</h2>
        <p>
          If you find an error in our content or tools, please email{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>{" "}
          and we'll fix it as quickly as we can.
        </p>
      </ProseSection>
    </>
  );
}
