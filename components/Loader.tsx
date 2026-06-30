"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/BrandMark";

export function Loader() {
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), reducedMotion ? 450 : 1450);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[100] grid place-items-center bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } }}
        >
          <div className="relative flex flex-col items-center gap-7 px-6 text-center">
            <motion.div
              className="text-burgundy"
              initial={{ y: 14, opacity: 0, scale: 0.94 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrandMark className="h-16 w-16" />
            </motion.div>
            <div>
              <p className="text-xs uppercase tracking-[0.55em] text-burgundy">Zivanta</p>
              <p className="mt-3 font-display text-3xl text-ink">Tradition in Every Sip</p>
            </div>
            <div className="h-px w-56 overflow-hidden bg-ink/10">
              <motion.div
                className="h-full bg-gradient-to-r from-transparent via-burgundy to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <span className="sr-only">Loading Zivanta experience</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
