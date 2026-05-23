import {
  Image as ImageIcon,
  FileText,
  Search,
  Type,
  Calculator,
} from "lucide-react";
import type { ToolCategory } from "./types";

export const categories: ToolCategory[] = [
  {
    id: "image",
    name: "Image Tools",
    slug: "image-tools",
    description:
      "Compress, resize, convert and optimize images — all in your browser, nothing uploaded.",
    icon: ImageIcon,
    accent: "from-rose-500 to-orange-500",
  },
  {
    id: "pdf",
    name: "PDF Tools",
    slug: "pdf-tools",
    description:
      "Merge, split, compress, rotate and reorganize PDFs without sending files to a server.",
    icon: FileText,
    accent: "from-red-500 to-rose-600",
  },
  {
    id: "seo",
    name: "SEO Tools",
    slug: "seo-tools",
    description:
      "Generate sitemaps, meta tags, robots files and audit your on-page SEO in seconds.",
    icon: Search,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: "text",
    name: "Text Tools",
    slug: "text-tools",
    description:
      "Word counters, case converters, slug generators and text transformers — instant and private.",
    icon: Type,
    accent: "from-violet-500 to-purple-600",
  },
  {
    id: "calculator",
    name: "Calculator Tools",
    slug: "calculator-tools",
    description:
      "Financial, math and everyday calculators with accurate, transparent formulas.",
    icon: Calculator,
    accent: "from-blue-500 to-indigo-600",
  },
];

export function getCategory(id: string) {
  return categories.find((c) => c.id === id || c.slug === id);
}
