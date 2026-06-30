"use client";

import { motion } from "framer-motion";
import { BottleShowcase } from "@/components/BottleShowcase";
import { MagneticButton } from "@/components/MagneticButton";

export function CTASection() {
  return (
    <section id="discover" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-36" aria-labelledby="discover-title">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_74%_45%,rgba(255,255,255,.8),transparent_28%),linear-gradient(135deg,#f8ecdf,#f5f1e8_48%,#e9eddf)]" />
      <div className="sun-rays absolute -inset-28 -z-10 opacity-50 motion-safe:animate-ray" />
      <div className="liquid-band bottom-4 -z-10" />

      <motion.div
        className="glass-panel mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[2.5rem] p-7 sm:p-11 lg:grid-cols-[1fr_390px] lg:p-16"
        initial={{ opacity: 0, y: 38, filter: "blur(16px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-burgundy sm:text-xs">Discover the taste of tradition</p>
          <h2 id="discover-title" className="mt-5 max-w-4xl font-display text-5xl leading-[0.98] tracking-[-0.045em] text-balance text-ink sm:text-6xl lg:text-8xl">
            Rediscover tradition.<br /><span className="italic text-burgundy">One sip at a time.</span>
          </h2>
          <p className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Whether shared with family, enjoyed with meals, or savoured as part of your daily wellness ritual, Zivanta brings India&apos;s authentic fermented heritage into modern living.
          </p>
          <div className="mt-9">
            <MagneticButton href="#home" className="shadow-[0_0_54px_rgba(212,175,55,0.25)]">
              Start your journey
            </MagneticButton>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <BottleShowcase compact />
        </div>
      </motion.div>
    </section>
  );
}
