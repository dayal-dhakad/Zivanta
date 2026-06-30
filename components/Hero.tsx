"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BottleShowcase } from "@/components/BottleShowcase";
import { MagneticButton } from "@/components/MagneticButton";
import { Particles } from "@/components/Particles";

const headline = "Tradition in Every Sip";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const words = headline.split(" ");
  let letterIndex = 0;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !bottleRef.current) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.to(bottleRef.current, {
        y: 180,
        scale: 0.72,
        rotate: -2.5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });

      gsap.to(".hero-motif", {
        yPercent: -24,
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
      className="relative min-h-[92svh] overflow-hidden px-5 pt-28 sm:px-8 lg:min-h-[94svh]"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0B0B0B_0%,#111111_52%,#0B0B0B_100%)]" />
      <div className="mesh-veil absolute inset-x-0 top-10 -z-10 h-[64vh] opacity-80" />
      <div className="absolute left-1/2 top-20 -z-10 h-[680px] w-[min(58rem,88vw)] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.88)_34%,rgba(0,0,0,0.5)_52%,rgba(0,0,0,0)_74%)]" />
      <div className="liquid-band bottom-0 -z-10" />
      <Particles />

      <div aria-hidden="true" className="hero-motif absolute left-6 top-40 hidden h-48 w-28 rotate-[-16deg] opacity-35 lg:block">
        <svg viewBox="0 0 112 192" fill="none" className="h-full w-full">
          <path d="M20 170C70 120 85 72 55 22" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round" />
          <path d="M43 127C29 121 20 111 15 96C31 98 44 107 52 119" stroke="#C8872B" strokeWidth="1" strokeLinecap="round" />
          <path d="M65 87C82 82 95 71 101 55C80 56 67 66 60 78" stroke="#596B2D" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>

      <div aria-hidden="true" className="hero-motif absolute right-4 top-32 hidden h-60 w-32 rotate-[18deg] opacity-35 xl:block">
        <svg viewBox="0 0 128 240" fill="none" className="h-full w-full">
          <path d="M92 18C39 76 33 136 74 218" stroke="#C8872B" strokeWidth="1" strokeLinecap="round" />
          <path d="M67 95C49 90 36 80 27 63C50 62 66 73 76 88" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round" />
          <path d="M69 151C90 148 105 136 115 117C89 116 75 129 67 143" stroke="#596B2D" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 pb-20 lg:grid-cols-[1fr_480px_1fr] lg:pb-24">
        <motion.div
          className="order-2 max-w-xl lg:order-1"
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.42em] text-gold">Naturally fermented</p>
          <h1
            id="hero-title"
            aria-label={headline}
            className="mt-5 font-display text-5xl leading-[0.96] text-balance text-cream sm:text-6xl lg:text-7xl"
          >
            {words.map((word) => (
              <span key={word} className="mr-[0.18em] inline-block whitespace-nowrap last:mr-0">
                {word.split("").map((char) => {
                  const index = letterIndex;
                  letterIndex += 1;

                  return (
                    <motion.span
                      key={`${word}-${char}-${index}`}
                      aria-hidden="true"
                      className="inline-block"
                      initial={{ opacity: 0, y: 32, rotateX: -80, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.78,
                        delay: 0.18 + index * 0.028,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>
        </motion.div>

        <div ref={bottleRef} className="order-1 lg:order-2">
          <BottleShowcase priority />
        </div>

        <motion.div
          className="order-3 max-w-md justify-self-start lg:justify-self-end"
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-base leading-8 text-cream/72 sm:text-lg">
            Experience the taste of India&apos;s traditional fermented beverage, thoughtfully crafted for today&apos;s
            lifestyle.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="#story">Explore Zivanta</MagneticButton>
            <MagneticButton href="#tradition" variant="secondary">
              Discover Tradition
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.38em] text-cream/45 md:flex">
        <span>Scroll</span>
        <span className="h-10 w-px overflow-hidden bg-cream/12">
          <motion.span
            className="block h-1/2 w-full bg-gold"
            animate={{ y: ["-100%", "220%"] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </div>
    </section>
  );
}
