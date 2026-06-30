"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const springX = useSpring(x, { stiffness: 120, damping: 26, mass: 0.7 });
  const springY = useSpring(y, { stiffness: 120, damping: 26, mass: 0.7 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || reduced) {
      return undefined;
    }

    setEnabled(true);

    const handlePointerMove = (event: PointerEvent) => {
      x.set(event.clientX - 170);
      y.set(event.clientY - 170);
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[70] hidden h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12),rgba(125,31,45,0.045)_35%,transparent_68%)] blur-2xl md:block"
      style={{ x: springX, y: springY }}
    />
  );
}
