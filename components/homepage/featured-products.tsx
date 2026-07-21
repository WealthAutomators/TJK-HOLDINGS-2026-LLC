"use client";

import { homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedProducts() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);

  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          title="Featured Products"
          subtitle="Handpicked innovations for modern living"
          viewMoreLink="/shop"
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
