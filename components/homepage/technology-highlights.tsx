"use client";

import { motion } from "framer-motion";
import { Palette, Truck, ShieldCheck } from "lucide-react";
import { technologyHighlights } from "@/data/homepage";
import { Container } from "@/components/ui/container";

const iconMap = {
  design: Palette,
  truck: Truck,
  award: ShieldCheck,
};

export function TechnologyHighlights() {
  return (
    <section id="technology" className="py-16 md:py-20">
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          {technologyHighlights.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] ?? ShieldCheck;
            return (
              <motion.div
                key={feature.id}
                className="glass-panel group rounded-2xl p-8 transition-shadow hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 transition-colors group-hover:bg-secondary/20">
                  <Icon className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
