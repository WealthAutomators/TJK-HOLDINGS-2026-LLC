"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, Award, Sparkles } from "lucide-react";
import { heroProduct } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const iconMap = {
  truck: Truck,
  award: Award,
  sparkles: Sparkles,
};

const cardPositions = [
  "left-[5%] top-[30%] md:left-[8%] md:top-[25%]",
  "right-[5%] top-[25%] md:right-[10%] md:top-[20%]",
  "bottom-[15%] left-1/2 -translate-x-1/2 md:bottom-[20%]",
];

export function FloatingHero() {
  const heroProductData = getProductBySlug(heroProduct.slug);

  return (
    <section className="relative -mt-16 min-h-[90vh] overflow-hidden mesh-gradient lg:-mt-[72px]">
      {/* Ambient glow orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-pulse-glow absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
        <div className="animate-pulse-glow absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-accent/15 blur-3xl [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl" />
        {/* Subtle particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-secondary/30"
            style={{
              left: `${10 + (i * 7) % 80}%`,
              top: `${15 + (i * 11) % 70}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      <Container className="relative flex min-h-[90vh] flex-col items-center justify-center py-24 text-center">
        <motion.h1
          className="max-w-4xl font-heading text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {heroProduct.headline}
        </motion.h1>

        <motion.p
          className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {heroProduct.subheadline}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Button asChild size="lg">
            <Link href={heroProduct.primaryCta.href}>{heroProduct.primaryCta.text}</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href={heroProduct.secondaryCta.href}>{heroProduct.secondaryCta.text}</Link>
          </Button>
        </motion.div>

        {/* Floating product */}
        {heroProductData && (
          <motion.div
            className="relative mt-12 md:mt-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="animate-float-slow relative mx-auto h-64 w-64 md:h-80 md:w-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-secondary/20 to-accent/10 blur-2xl" />
              <div className="relative h-full w-full drop-shadow-2xl">
                <Image
                  src={heroProductData.images[0]}
                  alt={heroProductData.name}
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 768px) 256px, 320px"
                />
              </div>
            </div>

            {/* Floating spec cards */}
            {heroProduct.specCards.map((card, i) => {
              const Icon = iconMap[card.icon as keyof typeof iconMap] ?? Sparkles;
              return (
                <motion.div
                  key={card.id}
                  className={`glass-panel absolute hidden rounded-xl px-4 py-3 shadow-lg md:block ${cardPositions[i]}`}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 5 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10">
                      <Icon className="h-4 w-4 text-secondary" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold text-foreground">{card.title}</p>
                      <p className="text-[11px] text-muted-foreground">{card.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Mobile spec cards */}
        <div className="mt-8 grid w-full max-w-lg grid-cols-3 gap-3 md:hidden">
          {heroProduct.specCards.map((card) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap] ?? Sparkles;
            return (
              <div key={card.id} className="glass-panel rounded-lg px-3 py-3 text-center">
                <Icon className="mx-auto h-4 w-4 text-secondary" />
                <p className="mt-1 text-[10px] font-semibold">{card.title}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
