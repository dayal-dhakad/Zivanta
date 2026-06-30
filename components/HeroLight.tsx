"use client";

import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { BottleShowcase } from "@/components/BottleShowcase";
import { MagneticButton } from "@/components/MagneticButton";
import { Particles } from "@/components/Particles";

const headline = "Tradition in Every Sip";

export function HeroLight() {
  const sectionRef = useRef<HTMLElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !productRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.to(productRef.current, {
        y: 150,
        scale: 0.78,
        rotate: -2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });

      gsap.to("[data-hero-orbit]", {
        yPercent: -28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden px-5 pb-14 pt-24 sm:px-8 lg:pb-16"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_40%,#fffdf9_0%,#f7eee2_43%,#f9f7f2_76%)]" />
      <div className="sun-rays absolute -inset-[15%] -z-10 motion-safe:animate-ray" />
      <div className="absolute left-1/2 top-[22%] -z-10 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full border border-white/70 bg-white/30 shadow-[0_0_130px_rgba(255,255,255,.9)] backdrop-blur-[2px]" />
      <div className="absolute -left-28 top-[22%] -z-10 h-80 w-80 rounded-full bg-gold/[0.09] blur-[80px]" />
      <div className="absolute -right-24 bottom-[10%] -z-10 h-96 w-96 rounded-full bg-burgundy/[0.06] blur-[90px]" />
      <Particles />

      <div data-hero-orbit aria-hidden="true" className="absolute -left-12 bottom-[12%] hidden h-48 w-48 rounded-full border-[18px] border-burgundy/90 bg-[repeating-radial-gradient(circle,#84283a_0_3px,#ad4252_4px_7px,#761d2c_8px_11px)] shadow-product lg:block" />
      <div data-hero-orbit aria-hidden="true" className="absolute right-[7%] top-[31%] hidden h-28 w-12 rotate-[28deg] rounded-[100%_0_100%_0] bg-olive/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,.25)] lg:block" />
      <div data-hero-orbit aria-hidden="true" className="absolute right-[2%] top-[43%] hidden h-20 w-9 rotate-[48deg] rounded-[100%_0_100%_0] bg-olive/55 xl:block" />
      <div data-hero-orbit aria-hidden="true" className="absolute left-[10%] top-[30%] hidden h-4 w-4 rounded-full border-4 border-saffron/70 lg:block" />

      <div className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-[88rem] items-center gap-5 lg:grid-cols-[1fr_460px_1fr] xl:grid-cols-[1fr_520px_1fr]">
        <motion.div
          className="relative z-10 order-2 max-w-xl self-center lg:order-1"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.36em] text-burgundy sm:text-xs">
            <span className="h-px w-9 bg-gold" /> Live fermented · Raw · Probiotic
          </p>
          <h1
            id="hero-title"
            aria-label={headline}
            className="font-display text-[clamp(3.35rem,6.8vw,7.2rem)] leading-[0.88] tracking-[-0.055em] text-balance text-ink"
          >
            {headline.split(" ").map((word, wordIndex) => (
              <motion.span
                key={word}
                aria-hidden="true"
                className="mr-[0.18em] inline-block last:mr-0"
                initial={{ opacity: 0, y: 42, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.82, delay: 0.12 + wordIndex * 0.11, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        <div ref={productRef} className="relative order-1 min-h-[390px] lg:order-2 lg:min-h-0">
          <BottleShowcase priority />
          <motion.div
            aria-hidden="true"
            className="absolute left-[7%] top-[20%] h-8 w-8 rounded-full bg-saffron/80 shadow-glow"
            animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-[22%] right-[5%] h-5 w-5 rotate-45 rounded-sm border border-burgundy/30 bg-white/60"
            animate={{ y: [0, 10, 0], rotate: [45, 70, 45] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <motion.div
          className="relative z-10 order-3 max-w-md self-center lg:justify-self-end"
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Experience India&apos;s naturally fermented probiotic beverage—born from generations of recipes and refined for modern life.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="#products">Shop now</MagneticButton>
            <MagneticButton href="#story" variant="secondary">Discover tradition</MagneticButton>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-5 border-t border-ink/10 pt-6">
            {["Natural", "Small batch", "No additives"].map((item) => (
              <div key={item}>
                <span className="mb-2 block h-1.5 w-1.5 rounded-full bg-gold" />
                <p className="text-[11px] uppercase leading-5 tracking-[0.14em] text-muted">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#rituals"
        aria-label="Scroll to daily rituals"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.35em] text-muted sm:flex"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll <span className="h-10 w-px bg-gradient-to-b from-burgundy/70 to-transparent" />
      </motion.a>
    </section>
  );
}
