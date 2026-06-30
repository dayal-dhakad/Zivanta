"use client";

import { Check } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { type MouseEvent } from "react";
import { features } from "@/lib/content";

function FeatureCard({ feature, index }: { feature: (typeof features)[number]; index: number }) {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const Icon = feature.icon;

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    rotateX.set(((y / rect.height) - 0.5) * -7);
    rotateY.set(((x / rect.width) - 0.5) * 7);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.li
      className="glass-panel group relative min-h-56 overflow-hidden rounded-[1.75rem] p-7"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.64, delay: index * 0.08 }}
      whileHover={{ y: -9 }}
    >
      <div className="absolute inset-0 rounded-[1.75rem] opacity-0 ring-1 ring-inset ring-burgundy/25 transition duration-300 group-hover:opacity-100" />
      <div className="absolute -right-8 -top-8 h-32 w-32 bg-gold/10 blur-3xl transition group-hover:bg-burgundy/10" />
      <div className="grid h-12 w-12 place-items-center rounded-full border border-burgundy/15 bg-burgundy/[0.06] text-burgundy transition duration-500 group-hover:rotate-6 group-hover:scale-110">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </div>
      <h3 className="mt-8 font-display text-2xl text-ink">{feature.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{feature.copy}</p>
      <Check aria-hidden="true" className="absolute bottom-7 right-7 h-4 w-4 text-gold opacity-0 transition duration-300 group-hover:opacity-100" />
    </motion.li>
  );
}

export function Features() {
  return (
    <section id="difference" className="section-shell px-5 sm:px-8" aria-labelledby="features-title">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-burgundy sm:text-xs">What makes us different</p>
          <h2 id="features-title" className="mt-5 font-display text-5xl leading-[1.02] tracking-[-0.04em] text-balance text-ink sm:text-6xl lg:text-7xl">
            The goodness is<br />in the details.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted">Eight quiet decisions that make every Zivanta ritual feel considered, honest, and unmistakably alive.</p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
