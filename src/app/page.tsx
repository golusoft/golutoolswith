import { Hero } from "@/components/home/hero";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedTools } from "@/components/home/featured-tools";
import { StatsSection } from "@/components/home/stats-section";
import { Testimonials } from "@/components/home/testimonials";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/home/cta-section";
import { BlogPreview } from "@/components/home/blog-preview";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <CategoriesSection />
      <FeaturedTools />
      <Testimonials />
      <BlogPreview />
      <FaqSection />
      <Newsletter />
      <CtaSection />
    </>
  );
}
