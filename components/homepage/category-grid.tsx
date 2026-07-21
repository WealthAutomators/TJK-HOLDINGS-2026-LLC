"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CategoryGrid() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading title="Product Categories" viewMoreLink="/categories" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link href={`/categories/${category.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <div className="hex-clip absolute inset-0 scale-[0.92] transition-transform duration-500 group-hover:scale-[0.95]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
                  <div className="glass-panel absolute inset-x-3 bottom-3 rounded-xl px-4 py-3">
                    <h3 className="font-heading text-sm font-semibold text-foreground md:text-base">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{category.productCount} products</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
