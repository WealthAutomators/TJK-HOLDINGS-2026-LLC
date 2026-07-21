import { FloatingHero } from "@/components/homepage/floating-hero";
import { TechnologyHighlights } from "@/components/homepage/technology-highlights";
import { FeaturedProducts } from "@/components/homepage/featured-products";
import { CategoryGrid } from "@/components/homepage/category-grid";
import { InnovationBanner } from "@/components/homepage/innovation-banner";
import { BestSellers } from "@/components/homepage/best-sellers";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <FloatingHero />
      <TechnologyHighlights />
      <FeaturedProducts />
      <CategoryGrid />
      <InnovationBanner />
      <BestSellers />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
