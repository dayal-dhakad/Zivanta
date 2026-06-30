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
    <section ref={sectionRef} id="tradition" className="section-shell overflow-hidden bg-sand/75 px-5 sm:px-8" aria-labelledby="timeline-title">
      <div className="absolute -left-48 top-1/3 -z-10 h-96 w-96 rounded-full border border-gold/15" />
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-burgundy sm:text-xs">Crafted by tradition</p>
          <h2 id="timeline-title" className="mt-5 font-display text-5xl leading-[1.02] tracking-[-0.04em] text-balance text-ink sm:text-6xl lg:text-7xl">
            Good things take time.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">From a remembered recipe to a fresh bottle at your table, our process is deliberately human.</p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-5 top-0 h-full w-px bg-ink/10 lg:left-0 lg:top-16 lg:h-px lg:w-full" />
          <motion.div
            aria-hidden="true"
            className="absolute left-5 top-0 h-full w-px origin-top bg-gradient-to-b from-burgundy via-gold to-olive lg:left-0 lg:top-16 lg:h-px lg:w-full lg:origin-left lg:bg-gradient-to-r"
            style={{ scaleY: lineScale, scaleX: lineScale }}
          />

          <div className="grid gap-5 lg:grid-cols-5">
            {timelineSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.title}
                  className="glass-panel relative ml-10 rounded-[1.75rem] p-6 lg:ml-0 lg:mt-12"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.68, delay: index * 0.1 }}
                >
                  <span className="absolute -left-[3.35rem] top-7 grid h-10 w-10 place-items-center rounded-full border border-burgundy/20 bg-cream text-burgundy shadow-glow lg:-top-12 lg:left-6">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-burgundy/70">Step {step.number}</p>
                  <h3 className="mt-5 font-display text-2xl leading-tight text-ink">{step.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-muted">{step.copy}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
