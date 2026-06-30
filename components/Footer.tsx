import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { navLinks } from "@/lib/content";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-[#eee7dc] px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_.8fr_1.1fr] lg:items-start">
        <div>
          <a
            href="#home"
            aria-label="Zivanta home"
            className="inline-flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy"
          >
            <BrandMark className="h-10 w-10 text-burgundy" />
            <span className="font-display text-3xl tracking-[-0.04em] text-ink">Zivanta</span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
            Naturally Fermented. Traditionally Crafted. By The Kanji Company.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-4 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full text-muted transition hover:text-burgundy focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-burgundy">Notes from the fermentation room</p>
          <p className="mt-4 text-sm leading-6 text-muted">Seasonal rituals, serving ideas, and thoughtful dispatches. No noise.</p>
          <form className="mt-5 flex border-b border-ink/25" action="#">
            <label htmlFor="footer-email" className="sr-only">Email address</label>
            <input id="footer-email" type="email" autoComplete="email" placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none" />
            <button type="submit" className="px-2 text-sm font-medium text-burgundy transition hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy">Join</button>
          </form>
          <div className="mt-7 flex gap-3">
            {[
              { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
              { href: "https://x.com", label: "X", icon: FaXTwitter },
              { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedinIn }
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a key={social.label} href={social.href} aria-label={social.label} className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 bg-white/35 text-muted transition hover:border-burgundy/30 hover:text-burgundy focus-visible:outline focus-visible:outline-2 focus-visible:outline-burgundy">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-ink/10 pt-6 text-xs text-muted/75 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Zivanta. All rights reserved.</p>
        <p>Made slowly in India.</p>
      </div>
    </footer>
  );
}
