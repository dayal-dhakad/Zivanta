"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BrandMark } from "@/components/BrandMark";

export function EditorialStory() {
  return (
    <section id="story" className="section-shell overflow-hidden px-5 sm:px-8" aria-labelledby="story-title">
      <p aria-hidden="true" className="display-outline absolute -right-6 top-2 -z-10 font-display text-[12rem] leading-none sm:text-[17rem]">Z</p>
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-24">
        <motion.div
          className="relative min-h-[600px] overflow-hidden rounded-[2.25rem] bg-[linear-gradient(155deg,#ead8c3,#f8efe4)]"
          initial={{ clipPath: "inset(16% 13% 16% 13% round 36px)", opacity: 0, filter: "blur(14px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 36px)", opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sun-rays absolute -inset-20 opacity-70" />
          <div className="absolute bottom-20 left-[12%] h-48 w-48 rounded-full border-[16px] border-burgundy bg-[repeating-radial-gradient(circle,#701a29_0_3px,#a93245_4px_7px,#7d1f2d_8px_11px)] shadow-product" />
          <div className="absolute bottom-28 right-[4%] h-40 w-20 rotate-[22deg] rounded-[100%_0_100%_0] bg-olive/80" />
          <div className="product-shadow absolute inset-x-[24%] bottom-[5%] h-16 rounded-full" />
          <motion.div
            className="absolute inset-x-[18%] bottom-5 top-5 motion-safe:animate-float"
            whileHover={{ scale: 1.02, rotate: 1 }}
          >
            <Image
              src="/images/zivanta-kanji.png"
              alt="Zivanta Beetroot Kanji bottle in warm natural light"
              fill
              sizes="(max-width: 1024px) 80vw, 48vw"
              className="scale-[1.18] object-contain drop-shadow-[0_34px_45px_rgba(73,40,31,.25)]"
            />
          </motion.div>
          <div className="absolute inset-x-7 bottom-7 flex items-end justify-between border-t border-ink/15 pt-5 text-[9px] uppercase tracking-[0.3em] text-ink/60">
            <span>Beetroot · Mustard · Time</span><span>01 / 03</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 38 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <BrandMark className="h-12 w-12 text-burgundy" />
          <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.38em] text-burgundy sm:text-xs">Not your regular drink</p>
          <h2 id="story-title" className="mt-5 font-display text-5xl leading-[0.98] tracking-[-0.045em] text-balance text-ink sm:text-6xl lg:text-7xl">
            Ancient wisdom.<br />A modern pour.
          </h2>
          <div className="mt-8 h-px w-28 bg-gold" />
          <p className="mt-8 text-lg leading-8 text-muted">
            Meet Zivanta—a naturally fermented probiotic drink inspired by India&apos;s timeless culinary traditions.
          </p>
          <p className="mt-5 text-base leading-8 text-muted">
            Crafted in small batches using carefully selected vegetables, spices, and traditional fermentation methods, every sip delivers authentic flavour with a modern premium experience.
          </p>
          <blockquote className="mt-10 border-l border-burgundy/40 pl-6 font-display text-2xl italic leading-9 text-ink/80">
            “The familiar taste of home, bottled for the life you live now.”
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
