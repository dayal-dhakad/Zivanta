"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type BottleShowcaseProps = {
  priority?: boolean;
  compact?: boolean;
  className?: string;
};

export function BottleShowcase({ priority = false, compact = false, className }: BottleShowcaseProps) {
  return (
    <motion.div
      aria-hidden={compact ? "true" : undefined}
      className={cn("relative mx-auto flex items-center justify-center", compact ? "h-[360px] w-[240px]" : "h-[430px] w-[300px] sm:h-[620px] sm:w-[390px]", className)}
      initial={{ y: 28, opacity: 0, scale: 0.96 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
    >
      <div className="absolute inset-10 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute inset-x-8 bottom-8 h-16 rounded-[100%] bg-black/70 blur-xl" />
      <motion.div
        className="relative h-full w-full motion-safe:animate-float"
        whileHover={{ scale: compact ? 1.02 : 1.015 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        <Image
          src="/images/zivanta-bottle-transparent.png"
          alt="Zivanta premium naturally fermented beverage bottle"
          fill
          priority={priority}
          sizes={compact ? "(max-width: 768px) 62vw, 240px" : "(max-width: 768px) 78vw, 390px"}
          className="object-contain drop-shadow-[0_38px_80px_rgba(0,0,0,0.8)]"
        />
      </motion.div>
      <div className="absolute left-1/2 top-[13%] h-[62%] w-[18%] -translate-x-[170%] rounded-full bg-white/12 blur-lg" />
    </motion.div>
  );
}
