"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function StorySection() {
  return (
    <section id="story" className="section-shell overflow-hidden px-5 sm:px-8" aria-labelledby="story-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <motion.div
          className="group relative min-h-[520px] overflow-hidden rounded-[2rem] border border-cream/10 bg-white/[0.035] p-3 shadow-gold backdrop-blur-xl"
          initial={{ clipPath: "inset(14% 18% 14% 18% round 32px)", opacity: 0, filter: "blur(16px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(212,175,55,0.16),transparent_38%,rgba(89,107,45,0.14))]" />
          <Image
            src="/images/zivanta-bottle-transparent.png"
            alt="Zivanta bottle photographed in cinematic low light"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover object-center opacity-90 transition duration-700 group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,11,0.08),rgba(11,11,11,0.72))]" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between border-t border-cream/14 pt-5">
            <p className="max-w-[14rem] text-xs uppercase tracking-[0.38em] text-cream/70">Slow craft. Deep refreshment.</p>
            <span className="text-sm text-gold">01</span>
          </div>
        </motion.div>

        <motion.div
          className="group"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.42em] text-saffron">Not your regular drink</p>
          <h2 id="story-title" className="mt-5 max-w-3xl font-display text-4xl leading-tight text-balance text-cream sm:text-5xl lg:text-6xl">
            A quieter kind of refreshment, shaped by memory.
          </h2>
          <div className="mt-8 h-px w-40 bg-cream/10">
            <motion.div
              className="h-full bg-gradient-to-r from-gold to-saffron"
              initial={{ scaleX: 0, transformOrigin: "left" }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            />
          </div>
          <p className="animated-underline mt-8 max-w-2xl text-lg leading-9 text-cream/72">
            Meet Zivanta — a naturally fermented drink inspired by age-old Indian recipes and prepared using
            traditional methods that have been cherished for generations. Refreshing, flavorful, and crafted with care,
            Zivanta brings authentic heritage to every bottle.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
