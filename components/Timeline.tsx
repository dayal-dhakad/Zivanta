"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { timelineSteps } from "@/lib/content";

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 60%"]
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} id="tradition" className="section-shell overflow-hidden px-5 sm:px-8" aria-labelledby="timeline-title">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.42em] text-gold">Crafted by tradition</p>
          <h2 id="timeline-title" className="mt-5 font-display text-4xl leading-tight text-balance text-cream sm:text-5xl lg:text-6xl">
            From remembered recipes to modern premium craftsmanship.
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-5 top-0 h-full w-px bg-cream/10 lg:left-0 lg:top-16 lg:h-px lg:w-full" />
          <motion.div
            aria-hidden="true"
            className="absolute left-5 top-0 h-full w-px origin-top bg-gradient-to-b from-gold via-saffron to-olive lg:left-0 lg:top-16 lg:h-px lg:w-full lg:origin-left lg:bg-gradient-to-r"
            style={{ scaleY: lineScale, scaleX: lineScale }}
          />

          <div className="grid gap-6 lg:grid-cols-4">
            {timelineSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  className="relative ml-10 rounded-[1.75rem] border border-cream/10 bg-white/[0.035] p-6 backdrop-blur-xl lg:ml-0 lg:mt-12"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.68, delay: index * 0.1 }}
                >
                  <span className="absolute -left-[3.35rem] top-7 grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-carbon text-gold shadow-glow lg:-top-12 lg:left-6">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <p className="text-xs uppercase tracking-[0.35em] text-saffron">{step.eyebrow}</p>
                  <h3 className="mt-5 font-display text-2xl text-cream">{step.title}</h3>
                  <p className="mt-4 leading-7 text-cream/64">{step.copy}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
