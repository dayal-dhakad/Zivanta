"use client";

import { motion } from "framer-motion";
import { BottleShowcase } from "@/components/BottleShowcase";
import { MagneticButton } from "@/components/MagneticButton";

export function CTASection() {
  return (
    <section id="discover" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" aria-labelledby="discover-title">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(212,175,55,0.14),transparent_32%),linear-gradient(315deg,rgba(89,107,45,0.18),transparent_40%),#0B0B0B]" />
      <div className="liquid-band bottom-4 -z-10 opacity-40" />

      <motion.div
        className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2rem] border border-cream/10 bg-white/[0.035] p-6 shadow-gold backdrop-blur-xl sm:p-10 lg:grid-cols-[1fr_330px] lg:p-14"
        initial={{ opacity: 0, y: 38, filter: "blur(16px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.42em] text-gold">Discover the taste of tradition</p>
          <h2 id="discover-title" className="mt-5 max-w-4xl font-display text-4xl leading-tight text-balance text-cream sm:text-5xl lg:text-7xl">
            Made for moments that matter.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-cream/72">
            Whether shared with family, enjoyed with meals, or savored on its own, Zivanta is made for moments that
            matter. Rediscover tradition, one sip at a time.
          </p>
          <div className="mt-9">
            <MagneticButton href="#home" className="shadow-[0_0_54px_rgba(212,175,55,0.25)]">
              Explore Zivanta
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
