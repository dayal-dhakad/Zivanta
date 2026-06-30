"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  label?: string;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  label
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.25;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  return (
    <a
      ref={ref}
      href={href}
      aria-label={label}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onBlur={reset}
      className={cn(
        "shine inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy",
        variant === "primary"
          ? "bg-burgundy text-white shadow-[0_18px_44px_rgba(125,31,45,0.2)] hover:bg-[#671824]"
          : "border border-ink/15 bg-white/45 text-ink backdrop-blur-md hover:border-burgundy/40 hover:bg-white/75",
        className
      )}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}
