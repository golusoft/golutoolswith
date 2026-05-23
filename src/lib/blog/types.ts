export interface BlogAuthor {
  name: string;
  avatar?: string;
  bio?: string;
  twitter?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  author: BlogAuthor;
  publishedAt: string; // ISO date
  updatedAt?: string;
  readingTime: string;
  cover?: string;
  /**
   * Markdown-style body. Headings start with #/##, paragraphs are separated
   * by blank lines, code blocks fenced with ```, lists with -.
   * The renderer is intentionally minimal so we don't pull in heavy MDX deps.
   */
  body: string;
  /** Hand-curated FAQs for FAQ schema */
  faqs?: { q: string; a: string }[];
  related?: string[]; // slugs
}
