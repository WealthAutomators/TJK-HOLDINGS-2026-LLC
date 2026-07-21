"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { heroProduct } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FloatingHero() {
  return (
    <section className="relative -mt-16 overflow-hidden bg-[#FAFBFC] lg:-mt-[72px]">
      <Container>
        <div className="grid min-h-[calc(100vh-4rem)] items-center gap-12 pt-28 pb-16 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2 lg:gap-20 lg:py-0 lg:pt-[72px]">
          {/* Left — copy */}
          <div className="flex flex-col justify-center lg:max-w-xl lg:py-24 xl:max-w-2xl xl:py-32">
            <motion.p
              className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-secondary"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Premium Selection
            </motion.p>

            <motion.h1
              className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] xl:text-6xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            >
              {heroProduct.headline.replace(".", "")}
              <span className="text-secondary">.</span>
            </motion.h1>

            <motion.p
              className="mt-7 max-w-md text-base leading-relaxed text-muted-foreground lg:mt-8 lg:text-lg lg:leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
            >
              {heroProduct.subheadline}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4 lg:mt-12"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: "easeOut" }}
            >
              <Button asChild size="lg" className="h-12 px-8">
                <Link href={heroProduct.primaryCta.href}>
                  {heroProduct.primaryCta.text}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="h-12 px-8">
                <Link href={heroProduct.secondaryCta.href}>
                  {heroProduct.secondaryCta.text}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              className="mt-14 flex items-center gap-4 border-t border-border/60 pt-8 lg:mt-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            >
              <div className="flex -space-x-2">
                {["S", "J", "E"].map((initial, i) => (
                  <div
                    key={initial}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FAFBFC] text-[10px] font-semibold text-white",
                      i === 0 && "bg-secondary",
                      i === 1 && "bg-primary",
                      i === 2 && "bg-accent"
                    )}
                  >
                    {initial}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Trusted by <span className="font-medium text-foreground">thousands</span> of happy customers worldwide
              </p>
            </motion.div>
          </div>

          {/* Right — lifestyle scene */}
          <motion.div
            className="relative lg:h-[min(calc(100vh-72px),820px)]"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl sm:aspect-[5/6] lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none lg:rounded-l-3xl">
              {/* Architectural background */}
              <Image
                src={heroProduct.heroImage}
                alt="Premium wireless headphones in a modern interior setting"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Soft window-light overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAFBFC]/20 via-transparent to-transparent lg:from-[#FAFBFC]/40" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/10" />

              {/* Depth shadow on left edge */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FAFBFC]/60 to-transparent lg:w-32" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
