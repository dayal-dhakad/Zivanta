"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";
import { MagneticButton } from "@/components/MagneticButton";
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
        scrolled ? "bg-carbon/68 shadow-[0_12px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl" : "bg-transparent"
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
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/35 bg-white/[0.04] text-sm font-semibold text-gold shadow-glow">
            Z
          </span>
          <span className="font-display text-xl tracking-wide text-cream">Zivanta</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group rounded-full text-sm text-cream/72 transition hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <span className="animated-underline pb-1">{link.label}</span>
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <MagneticButton href="#discover" variant="secondary" className="min-h-10 px-5 py-2">
            Taste Tradition
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 bg-white/[0.04] text-cream backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold md:hidden"
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mx-4 mb-4 rounded-3xl border border-cream/10 bg-carbon/92 p-4 shadow-gold backdrop-blur-xl md:hidden"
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
                  className="rounded-2xl px-4 py-3 text-base text-cream/80 transition hover:bg-white/[0.05] hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#discover"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-2xl bg-cream px-4 py-3 text-center text-sm font-semibold text-carbon focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                Taste Tradition
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
