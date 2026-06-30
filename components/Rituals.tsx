"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { type MouseEvent, type ReactNode } from "react";

function RitualCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateX.set(((event.clientY - rect.top) / rect.height - 0.5) * -4);
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 4);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      className={`group relative min-h-[620px] overflow-hidden rounded-[2rem] border border-white/80 shadow-gold ${className}`}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.article>
  );
}

export function Rituals() {
  return (
    <section id="rituals" className="section-shell overflow-hidden bg-white/55 px-5 sm:px-8" aria-labelledby="rituals-title">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75 }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-burgundy sm:text-xs">Your ritual, your way</p>
          <h2 id="rituals-title" className="mt-5 font-display text-5xl leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl lg:text-7xl">
            Choose Your Daily Gut Ritual
          </h2>
          <div className="mx-auto mt-7 h-px w-24 bg-gold" />
          <p className="mt-6 text-lg text-muted sm:text-2xl">
            <span className="text-burgundy">Drink it.</span> <span className="text-burgundy">Eat it.</span> Feel the difference.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <RitualCard className="bg-[radial-gradient(circle_at_68%_35%,rgba(255,255,255,.92),transparent_29%),linear-gradient(145deg,#f0e4d1,#e8d5bc)]">
            <div className="absolute inset-x-0 top-0 h-2/3 bg-[linear-gradient(122deg,transparent_34%,rgba(255,255,255,.48)_48%,transparent_62%)]" />
            <div className="absolute -bottom-12 -right-10 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative z-10 flex h-full min-h-[620px] flex-col p-7 sm:p-10">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-burgundy">01 · Sip</p>
                <h3 className="mt-4 max-w-xs font-display text-4xl leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl">Daily Probiotic Ritual</h3>
                <p className="mt-5 max-w-[14rem] text-sm leading-6 text-muted">Live fermented.<br />Built for your gut.</p>
              </div>
              <div className="absolute bottom-12 right-0 top-24 w-[68%] sm:right-3 sm:w-[64%]">
                <motion.div className="relative h-full w-full motion-safe:animate-float" whileHover={{ scale: 1.04, rotate: 1.5 }}>
                  <div className="product-shadow absolute inset-x-[18%] bottom-[7%] h-10 rounded-full" />
                  <Image
                    src="/images/zivanta-can.png"
                    alt="Zivanta Crimson Crunch probiotic beverage can"
                    fill
                    sizes="(max-width: 1024px) 64vw, 34vw"
                    className="scale-[1.18] object-contain drop-shadow-[0_35px_40px_rgba(73,40,31,.22)] transition duration-700 group-hover:scale-[1.23]"
                  />
                </motion.div>
              </div>
              <a href="#products" className="shine mt-auto inline-flex w-fit items-center gap-3 rounded-full bg-burgundy px-5 py-3 text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy">
                Shop <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </RitualCard>

          <RitualCard className="bg-[radial-gradient(circle_at_64%_30%,rgba(255,255,255,.85),transparent_29%),linear-gradient(145deg,#e8ece0,#d9e0c9)]">
            <div className="absolute -right-24 top-16 h-72 w-72 rounded-full border border-olive/15" />
            <div className="absolute -right-12 top-28 h-52 w-52 rounded-full border border-olive/15" />
            <div className="relative z-10 flex h-full min-h-[620px] flex-col p-7 sm:p-10">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-olive">02 · Spoon</p>
                <h3 className="mt-4 max-w-sm font-display text-4xl leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl">Daily Comfort Bowls</h3>
                <p className="mt-5 max-w-[14rem] text-sm leading-6 text-muted">Warm. Nourishing.<br />Gut-friendly.</p>
              </div>
              <div className="absolute bottom-16 right-[-11%] top-36 w-[90%] sm:right-[-4%] sm:w-[82%]">
                <motion.div className="relative h-full w-full motion-safe:animate-float" whileHover={{ scale: 1.035, rotate: -1.5 }}>
                  <div className="product-shadow absolute inset-x-[15%] bottom-[11%] h-12 rounded-full" />
                  <Image
                    src="/images/zivanta-bowl.png"
                    alt="Zivanta nourishing daily comfort bowl"
                    fill
                    sizes="(max-width: 1024px) 85vw, 44vw"
                    className="scale-[1.05] object-contain drop-shadow-[0_35px_40px_rgba(73,40,31,.18)] transition duration-700 group-hover:scale-[1.1]"
                  />
                </motion.div>
              </div>
              <a href="#products" className="shine mt-auto inline-flex w-fit items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink">
                Explore <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </RitualCard>
        </div>
      </div>
    </section>
  );
}
