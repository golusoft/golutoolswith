export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "GoluToolsWith",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://golutoolswith.com",
  shortName: "GoluTools",
  description:
    "GoluToolsWith is a premium suite of free SEO, image, PDF, text and calculator tools — built for creators, marketers and developers who care about speed, accuracy, and ranking on Google.",
  keywords: [
    "SEO tools",
    "free online tools",
    "image compressor",
    "PDF tools",
    "text tools",
    "keyword density",
    "meta tag generator",
    "sitemap generator",
    "programmatic SEO",
  ],
  author: {
    name: "GoluToolsWith Team",
    twitter: "@golutoolswith",
  },
  social: {
    twitter: "https://twitter.com/golutoolswith",
    github: "https://github.com/golusoft/golutoolswith",
  },
  contact: {
    email: "hello@golutoolswith.com",
  },
  ogImage: "/og-default.png",
} as const;

export type SiteConfig = typeof siteConfig;
