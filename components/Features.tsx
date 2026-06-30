"use client";

import { Check } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { type MouseEvent } from "react";
import { features } from "@/lib/content";

function FeatureCard({ feature, index }: { feature: string; index: number }) {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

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
      className="luxury-card group relative min-h-48 overflow-hidden rounded-[1.5rem] p-6"
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.64, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
    >
      <div className="absolute inset-0 rounded-[1.5rem] opacity-0 ring-1 ring-inset ring-gold/40 transition duration-300 group-hover:opacity-100" />
      <div className="absolute -right-8 -top-8 h-28 w-28 bg-gold/10 blur-3xl transition group-hover:bg-saffron/20" />
      <div className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
        <Check aria-hidden="true" className="h-5 w-5" />
      </div>
      <p className="mt-8 text-lg leading-8 text-cream/82">{feature}</p>
    </motion.li>
  );
}

export function Features() {
  return (
    <section id="difference" className="section-shell px-5 sm:px-8" aria-labelledby="features-title">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.42em] text-saffron">Why Zivanta is different</p>
          <h2 id="features-title" className="mt-5 font-display text-4xl leading-tight text-balance text-cream sm:text-5xl lg:text-6xl">
            Nothing loud. Nothing artificial. Just a richer way to refresh.
          </h2>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature} feature={feature} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
