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
      className={cn(
        "relative mx-auto flex items-center justify-center",
        compact ? "h-[330px] w-[250px]" : "h-[410px] w-[310px] sm:h-[570px] sm:w-[410px]",
        className
      )}
      initial={{ y: 28, opacity: 0, scale: 0.96 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
    >
      <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.9),rgba(212,175,55,.13)_45%,transparent_70%)] blur-2xl" />
      <div className="product-shadow absolute inset-x-[12%] bottom-[8%] h-[10%] rounded-[100%]" />
      <motion.div
        className="relative h-full w-full motion-safe:animate-float"
        whileHover={{ scale: compact ? 1.02 : 1.015 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
      >
        <Image
          src="/images/zivanta-kanji.png"
          alt="Zivanta premium Beetroot Kanji bottle"
          fill
          priority={priority}
          sizes={compact ? "(max-width: 768px) 62vw, 240px" : "(max-width: 768px) 78vw, 390px"}
          className="scale-[1.22] object-contain drop-shadow-[0_35px_42px_rgba(83,35,38,0.28)]"
        />
      </motion.div>
      <div className="absolute left-[37%] top-[22%] h-[46%] w-[4%] rounded-full bg-white/25 blur-md" />
    </motion.div>
  );
}
