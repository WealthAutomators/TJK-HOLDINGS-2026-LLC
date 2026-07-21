"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function InnovationBanner() {
  return (
    <section className="relative overflow-hidden bg-dark py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <Container className="relative">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {promotionalBanner.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/70 md:text-lg">
            {promotionalBanner.description}
          </p>
          <Button asChild variant="accent" size="lg" className="mt-8">
            <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
