"use client";

import { motion } from "framer-motion";
import { ingredientCards, promiseCards } from "@/lib/content";

export function WhatIsZivanta() {
  return (
    <section id="craft" className="section-shell overflow-hidden px-5 sm:px-8" aria-labelledby="what-title">
      <div className="liquid-band top-0 -z-10" />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.42em] text-gold">What is Zivanta?</p>
          <h2 id="what-title" className="mt-5 font-display text-4xl leading-tight text-balance text-cream sm:text-5xl lg:text-6xl">
            Natural fermentation, refined for the modern table.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-9 text-cream/70">
            Zivanta is a naturally fermented beverage made using carefully selected ingredients, traditional spices, and
            time-honored preparation techniques. Every sip celebrates India&apos;s rich culinary heritage while offering
            a unique and refreshing taste experience.
          </p>

          <div className="mt-10 grid max-w-lg grid-cols-1 gap-4 sm:grid-cols-3">
            {promiseCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  className="luxury-card rounded-2xl p-4"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                >
                  <Icon aria-hidden="true" className="h-5 w-5 text-gold" />
                  <p className="mt-3 text-sm text-cream/78">{card.title}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {ingredientCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                className="luxury-card group relative min-h-56 overflow-hidden rounded-[1.75rem] p-7"
                initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="absolute right-0 top-0 h-24 w-24 bg-gold/10 blur-2xl transition group-hover:bg-saffron/20" />
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="mt-8 font-display text-2xl text-cream">{card.title}</h3>
                <p className="mt-4 leading-7 text-cream/64">{card.copy}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
