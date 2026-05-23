import type { LucideIcon } from "lucide-react";

export type ToolCategoryId =
  | "image"
  | "pdf"
  | "seo"
  | "text"
  | "calculator";

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  accent: string; // tailwind gradient classes
}

export interface ToolFAQ {
  q: string;
  a: string;
}

export interface ToolDefinition {
  /** Stable id, kebab-case */
  id: string;
  /** URL slug */
  slug: string;
  /** Display name */
  name: string;
  /** One line tagline */
  tagline: string;
  /** Long SEO description */
  description: string;
  /** Category */
  category: ToolCategoryId;
  /** SEO title (≤60 chars) */
  seoTitle: string;
  /** SEO meta description (≤160 chars) */
  seoDescription: string;
  /** Search keywords for internal search and SEO */
  keywords: string[];
  /** How-to / usage steps */
  howTo: string[];
  /** FAQs (rendered + emitted as FAQ schema) */
  faqs: ToolFAQ[];
  /** Related tool ids for internal linking */
  related?: string[];
  /** Marketing flags */
  featured?: boolean;
  trending?: boolean;
  /** True when the working tool UI is implemented */
  implemented: boolean;
  /** Approx monthly search volume (for sorting/marketing) */
  estimatedMonthlySearches?: number;
  /** Icon name from lucide-react */
  iconName?: string;
}
