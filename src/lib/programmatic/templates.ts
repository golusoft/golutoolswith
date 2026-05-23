import type { ToolDefinition, ToolFAQ } from "@/lib/tools/types";

/**
 * Programmatic SEO engine.
 *
 * Each "variant" is a long-tail page that solves a specific search intent
 * by reusing one of our existing tools, plus auto-generated copy that is
 * unique per variant (so we don't duplicate-content ourselves).
 *
 * Adding new variants = appending to `variants` below. The router at
 * /[slug]/page.tsx (programmatic) handles rendering.
 */

export interface ProgrammaticVariant {
  /** URL slug — what users see in the address bar */
  slug: string;
  /** SEO title (≤60 chars recommended) */
  title: string;
  /** Meta description (≤160 chars) */
  description: string;
  /** H1 for the page */
  h1: string;
  /** Lead paragraph under the H1 */
  lead: string;
  /** id of the underlying tool (must exist in tools registry) */
  toolId: string;
  /** Long-tail keywords */
  keywords: string[];
  /** Optional pre-applied options shown to the user */
  presetHint?: string;
  /** Custom intro paragraphs (each rendered as a <p>) */
  intro: string[];
  /** Custom how-to (overrides tool defaults if provided) */
  howTo?: string[];
  /** Variant-specific FAQs */
  faqs: ToolFAQ[];
  /** Slugs of other variants to link to as siblings */
  siblings?: string[];
}

export const variants: ProgrammaticVariant[] = [
  // ─────── Image compression by target size ───────
  ...["20", "50", "100", "200", "500"].map(
    (kb): ProgrammaticVariant => ({
      slug: `compress-image-to-${kb}kb`,
      title: `Compress Image to ${kb} KB Online — Free Tool`,
      description: `Compress JPG, PNG and WebP images to ${kb} KB or smaller, in your browser. No upload, no signup, no watermark.`,
      h1: `Compress an image to ${kb} KB online`,
      lead: `Need an image at exactly ${kb} KB for a form or upload? This page lets you do it instantly, in your browser.`,
      toolId: "image-compressor",
      keywords: [
        `compress image to ${kb} kb`,
        `reduce image size to ${kb} kb`,
        `image to ${kb}kb online`,
      ],
      presetHint: `Aim for around ${kb} KB output by adjusting the quality slider.`,
      intro: [
        `Many government, university and visa portals require photos under ${kb} KB. Most desktop tools either compress too much (destroying the photo) or too little (leaving you over the limit). Our compressor lets you fine-tune until your file lands exactly where you need it.`,
        `Because everything happens locally in your browser, your photo never leaves your device. We don't store, log, or transmit a single byte of your image.`,
      ],
      howTo: [
        `Upload your photo using the drop zone above.`,
        `Drag the quality slider down — most photos hit ${kb} KB at quality 50–70%.`,
        `If still too large, set a Max Width of 1280 px or less.`,
        `Click Compress and download the result.`,
      ],
      faqs: [
        {
          q: `Why do portals require ${kb} KB images?`,
          a: `Smaller files upload faster and cost less to store. Government portals often handle millions of submissions, so the size cap keeps their infrastructure healthy.`,
        },
        {
          q: `Will the photo still look good at ${kb} KB?`,
          a: `Yes — for ID-style photos at 600×800 or smaller, ${kb} KB is plenty for crisp results. The trick is balancing quality and dimensions.`,
        },
        {
          q: `Is the file uploaded anywhere?`,
          a: `No. Compression runs entirely in your browser using the Canvas API. We can't see, store, or transmit your image.`,
        },
      ],
      siblings: [
        "compress-image-to-20kb",
        "compress-image-to-50kb",
        "compress-image-to-100kb",
        "compress-image-to-200kb",
        "compress-image-to-500kb",
      ].filter((s) => s !== `compress-image-to-${kb}kb`),
    }),
  ),

  // ─────── Resize for specific contexts ───────
  {
    slug: "resize-image-for-passport",
    title: "Resize Image for Passport Photo (413×531) — Free Online",
    description:
      "Resize and crop any photo to passport dimensions (413×531 px) in your browser. Print-ready, free and private.",
    h1: "Resize an image to passport-photo dimensions",
    lead:
      "Most passport offices and visa portals expect a 413×531 px JPEG under 200 KB. This page handles both in one go.",
    toolId: "resize-image",
    keywords: ["passport photo size", "resize image for passport", "413x531 photo"],
    intro: [
      "Passport photo specs vary slightly by country, but 413×531 px (35×45 mm at 300 DPI) covers most. Use the preset above to instantly resize, then double-check you meet your country's background-colour and head-position rules.",
      "All processing happens locally — sensitive ID material never leaves your device.",
    ],
    faqs: [
      {
        q: "What is the standard passport photo size?",
        a: "Most countries use 35×45 mm at 300 DPI, which is 413×531 px in pixel terms.",
      },
      {
        q: "Should it be JPG or PNG?",
        a: "JPG. Print pipelines expect JPG and most portals reject PNG.",
      },
    ],
    siblings: ["resize-image-for-instagram", "resize-image-for-youtube-thumbnail"],
  },
  {
    slug: "resize-image-for-instagram",
    title: "Resize Image for Instagram (1080×1080) — Free Online",
    description: "Crop and resize any photo to Instagram's recommended dimensions in your browser.",
    h1: "Resize an image for Instagram",
    lead: "Square (1080×1080), portrait (1080×1350) and story (1080×1920) — pick a preset and you're done.",
    toolId: "resize-image",
    keywords: ["resize image for instagram", "instagram square size", "instagram 1080x1080"],
    intro: [
      "Instagram down-samples large uploads, hurting sharpness. Pre-sizing at the exact recommended dimensions keeps your images crisp.",
    ],
    faqs: [
      {
        q: "What are the Instagram image sizes?",
        a: "Square: 1080×1080. Portrait: 1080×1350. Landscape: 1080×566. Stories/Reels: 1080×1920.",
      },
    ],
    siblings: ["resize-image-for-youtube-thumbnail", "resize-image-for-passport"],
  },
  {
    slug: "resize-image-for-youtube-thumbnail",
    title: "Resize Image for YouTube Thumbnail (1280×720) — Free",
    description: "Resize any photo to YouTube's thumbnail spec (1280×720) in your browser.",
    h1: "Resize an image for a YouTube thumbnail",
    lead: "YouTube recommends 1280×720 px for video thumbnails. Click the preset and download.",
    toolId: "resize-image",
    keywords: ["youtube thumbnail size", "1280x720 thumbnail"],
    intro: [
      "Thumbnails drive 90% of clicks on YouTube. Use the exact recommended dimensions to keep faces and text crisp.",
    ],
    faqs: [
      {
        q: "What is the recommended YouTube thumbnail size?",
        a: "1280×720 pixels at a 16:9 aspect ratio, under 2 MB, JPG or PNG.",
      },
    ],
    siblings: ["resize-image-for-instagram"],
  },

  // ─────── Format comparisons ───────
  {
    slug: "jpg-vs-png",
    title: "JPG vs PNG — Which Format Should You Use? (2026)",
    description: "JPG vs PNG explained, with side-by-side file sizes, use cases and a 30-second decision tree.",
    h1: "JPG vs PNG: which one wins?",
    lead: "Both formats have their place. Here's a clear, practical guide — with the conversion tools you need built right in.",
    toolId: "png-to-jpg",
    keywords: ["jpg vs png", "png vs jpg", "best image format"],
    intro: [
      "JPG is best for photographs and gradient-heavy images where some loss is invisible. PNG is best for graphics with sharp edges, screenshots, and transparency.",
      "If file size is your priority and you don't need transparency, JPG wins almost every time. If you need a transparent background or pixel-perfect text, use PNG.",
    ],
    faqs: [
      { q: "Which is better for SEO?", a: "Whichever produces smaller files at acceptable quality. Most photo content should be JPG or WebP." },
      { q: "Does PNG support transparency?", a: "Yes. JPG does not — that's the single most common reason to choose PNG." },
    ],
    siblings: ["png-vs-webp", "jpg-vs-webp"],
  },
  {
    slug: "png-vs-webp",
    title: "PNG vs WebP — File Size, Quality & Browser Support",
    description: "PNG vs WebP: how much smaller is WebP, who supports it, and when should you switch?",
    h1: "PNG vs WebP",
    lead: "Spoiler: WebP is smaller in nearly every case, and browser support is no longer a problem.",
    toolId: "webp-converter",
    keywords: ["png vs webp", "webp vs png"],
    intro: [
      "WebP supports both lossless and lossy modes. In lossless mode, WebP files are typically 26% smaller than equivalent PNGs. With lossy compression, savings stretch past 50%.",
    ],
    faqs: [
      { q: "Do all browsers support WebP?", a: "Over 97% of users globally support WebP, including all modern browsers." },
    ],
    siblings: ["jpg-vs-webp", "jpg-vs-png"],
  },
  {
    slug: "jpg-vs-webp",
    title: "JPG vs WebP — The 2026 SEO Choice",
    description: "JPG vs WebP — file size, browser support, encoding speed and SEO impact compared.",
    h1: "JPG vs WebP",
    lead: "WebP saves 25–35% on photos at identical visual quality. For new sites, default to WebP.",
    toolId: "jpg-to-webp",
    keywords: ["jpg vs webp", "jpeg vs webp"],
    intro: [
      "WebP is now the safe default for the modern web. Use the converter on this page to migrate existing JPGs in seconds.",
    ],
    faqs: [
      { q: "Is WebP better for SEO?", a: "Yes — smaller files improve LCP and Core Web Vitals, both of which influence rankings." },
    ],
    siblings: ["png-vs-webp", "jpg-vs-png"],
  },

  // ─────── PDF compression by size ───────
  ...["100", "200", "500", "1000"].map(
    (kb): ProgrammaticVariant => ({
      slug: `compress-pdf-below-${kb}kb`,
      title: `Compress PDF Below ${kb} KB — Free Online Tool`,
      description: `Reduce a PDF below ${kb} KB for email or upload. Browser-based, private, no signup.`,
      h1: `Compress a PDF below ${kb} KB`,
      lead: `Need a PDF under ${kb} KB for an upload or email attachment? This page handles it without uploading the file anywhere.`,
      toolId: "compress-pdf",
      keywords: [`compress pdf below ${kb}kb`, `reduce pdf to ${kb} kb`],
      intro: [
        `Email gateways and government portals often cap attachments at ${kb} KB. Compressing PDFs locally avoids the privacy risk of third-party servers.`,
      ],
      faqs: [
        { q: `What's the best way to hit ${kb} KB?`, a: `Pick the "Maximum compression" mode and accept slightly softer images. For text-heavy PDFs you'll usually fit comfortably.` },
      ],
      siblings: [
        "compress-pdf-below-100kb",
        "compress-pdf-below-200kb",
        "compress-pdf-below-500kb",
        "compress-pdf-below-1000kb",
      ].filter((s) => s !== `compress-pdf-below-${kb}kb`),
    }),
  ),
];

export const variantSlugs = variants.map((v) => v.slug);

export function getVariantBySlug(slug: string) {
  return variants.find((v) => v.slug === slug);
}

export function getSiblings(variant: ProgrammaticVariant) {
  if (!variant.siblings) return [];
  return variant.siblings
    .map((s) => getVariantBySlug(s))
    .filter((v): v is ProgrammaticVariant => Boolean(v));
}
