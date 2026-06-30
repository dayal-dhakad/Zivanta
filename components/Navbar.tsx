"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";
import { MagneticButton } from "@/components/MagneticButton";
import { BrandMark } from "@/components/BrandMark";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[60] transition duration-500",
        scrolled ? "border-b border-ink/[0.06] bg-cream/76 shadow-[0_12px_45px_rgba(74,47,33,0.06)] backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          aria-label="Zivanta home"
          className="group inline-flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
        >
          <BrandMark className="h-8 w-8 text-burgundy" />
          <span className="font-display text-2xl tracking-[-0.03em] text-ink">Zivanta</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group rounded-full text-[13px] text-muted transition hover:text-burgundy focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy"
            >
              <span>{link.label}</span>
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <MagneticButton href="#products" variant="secondary" className="min-h-10 px-5 py-2">
            Shop Zivanta
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white/55 text-ink backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy md:hidden"
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mx-4 mb-4 rounded-3xl border border-white/80 bg-cream/95 p-4 shadow-gold backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, y: -12, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
            transition={{ duration: 0.28 }}
          >
            <div className="grid gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base text-muted transition hover:bg-white/70 hover:text-burgundy focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#products"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl bg-burgundy px-4 py-3 text-center text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy"
              >
                Shop Zivanta
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
