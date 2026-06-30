import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr_auto] lg:items-start">
        <div>
          <a
            href="#home"
            aria-label="Zivanta home"
            className="inline-flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-white/[0.04] font-semibold text-gold">
              Z
            </span>
            <span className="font-display text-2xl text-cream">Zivanta</span>
          </a>
          <p className="mt-5 max-w-md text-sm leading-7 text-cream/60">
            Naturally Fermented. Traditionally Crafted. By The Kanji Company.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full text-cream/62 transition hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-3">
          {[
            { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
            { href: "https://x.com", label: "X", icon: FaXTwitter },
            { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedinIn }
          ].map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/12 bg-white/[0.035] text-cream/70 transition hover:border-gold/45 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/42 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright {new Date().getFullYear()} Zivanta. All rights reserved.</p>
        <p>Crafted for quiet, considered refreshment.</p>
      </div>
    </footer>
  );
}
