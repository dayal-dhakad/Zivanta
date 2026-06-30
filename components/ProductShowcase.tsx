"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const products = [
  {
    index: "01",
    name: "Beetroot Kanji",
    type: "The heritage pour",
    copy: "Deeply refreshing, naturally alive, and layered with beetroot and traditional spices.",
    image: "/images/zivanta-kanji.png",
    imageClass: "scale-[1.18]",
    palette: "bg-[linear-gradient(145deg,#ecd9d0,#f8ede6)]"
  },
  {
    index: "02",
    name: "Crimson Crunch",
    type: "The everyday can",
    copy: "A crisp modern format for your daily live-fermented probiotic ritual.",
    image: "/images/zivanta-can.png",
    imageClass: "scale-[1.16]",
    palette: "bg-[linear-gradient(145deg,#eee2cf,#f8f0df)]"
  },
  {
    index: "03",
    name: "Daily Comfort Bowl",
    type: "The nourishing spoon",
    copy: "Warm, creamy comfort finished with bright vegetables, herbs, and a little crunch.",
    image: "/images/zivanta-bowl.png",
    imageClass: "scale-[1.03]",
    palette: "bg-[linear-gradient(145deg,#e3e8d8,#f3f1e7)]"
  }
];

export function ProductShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 96),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      });

      return () => tween.kill();
    });

    return () => media.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="products" className="relative isolate overflow-hidden bg-ink py-20 text-white lg:min-h-screen lg:py-0" aria-labelledby="products-title">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_15%,rgba(212,175,55,.12),transparent_32rem),radial-gradient(circle_at_85%_80%,rgba(125,31,45,.34),transparent_36rem)]" />
      <div className="mx-auto mb-12 max-w-7xl px-5 sm:px-8 lg:mb-0 lg:hidden">
        <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-gold">The Zivanta collection</p>
        <h2 id="products-title" className="mt-4 font-display text-5xl leading-none tracking-[-0.04em]">Made for every ritual.</h2>
        <p className="mt-5 text-sm leading-7 text-white/60">Swipe to explore the collection.</p>
      </div>

      <div ref={trackRef} className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:px-8 lg:h-screen lg:w-max lg:items-center lg:gap-8 lg:overflow-visible lg:px-12">
        <div className="hidden w-[43vw] shrink-0 flex-col justify-center lg:flex">
          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-gold">The Zivanta collection</p>
          <h2 id="products-title-desktop" className="mt-5 max-w-xl font-display text-7xl leading-[0.92] tracking-[-0.05em] xl:text-8xl">Made for<br />every ritual.</h2>
          <p className="mt-7 max-w-md text-base leading-8 text-white/58">Three ways to bring India&apos;s fermented heritage into modern living.</p>
          <div className="mt-12 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/45"><span className="h-px w-24 bg-gold/60" /> Scroll to discover</div>
        </div>

        {products.map((product) => (
          <article key={product.name} className={`relative h-[620px] w-[86vw] max-w-[540px] shrink-0 snap-center overflow-hidden rounded-[2rem] text-ink shadow-[0_35px_90px_rgba(0,0,0,.28)] sm:w-[70vw] lg:h-[76vh] lg:w-[48vw] lg:max-w-[680px] ${product.palette}`}>
            <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.55),transparent_36%)]" />
            <div className="relative z-10 flex h-full flex-col p-7 sm:p-9">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-burgundy">{product.type}</p>
                  <h3 className="mt-3 font-display text-4xl leading-none tracking-[-0.04em] sm:text-5xl">{product.name}</h3>
                </div>
                <span className="font-display text-xl text-burgundy/50">{product.index}</span>
              </div>

              <div className="relative min-h-0 flex-1">
                <div className="product-shadow absolute inset-x-[14%] bottom-[6%] h-14 rounded-full" />
                <motion.div className="absolute inset-0 motion-safe:animate-float" whileHover={{ scale: 1.025, rotate: product.index === "03" ? -1 : 1 }}>
                  <Image
                    src={product.image}
                    alt={`Zivanta ${product.name}`}
                    fill
                    sizes="(max-width: 1024px) 80vw, 48vw"
                    className={`${product.imageClass} object-contain drop-shadow-[0_34px_42px_rgba(73,40,31,.22)]`}
                  />
                </motion.div>
              </div>

              <div className="flex items-end justify-between gap-5 border-t border-ink/15 pt-5">
                <p className="max-w-sm text-sm leading-6 text-muted">{product.copy}</p>
                <a href="#discover" aria-label={`Discover ${product.name}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-burgundy text-white transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy">
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
        <div className="hidden w-[8vw] shrink-0 lg:block" />
      </div>
    </section>
  );
}
