"use client";

import { testimonials } from "@/data/testimonials";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  return (
    <section className="bg-dark py-16 md:py-20">
      <Container>
        <SectionHeading
          title="Customer Reviews"
          subtitle="What customers say about the products they use every day."
          className="[&_h2]:text-white [&_p]:text-white/60"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((review, i) => (
            <motion.div
              key={review.id}
              className="glass-panel-dark rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <StarRating rating={review.rating} />
              <p className="mt-4 text-sm leading-relaxed text-white/80">&ldquo;{review.text}&rdquo;</p>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">{review.name}</p>
                  <p className="text-xs text-white/50">{review.location}</p>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-medium text-accent">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
