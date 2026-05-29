"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";

const TESTIMONIALS = [
  {
    name: "Harman Singh",
    title: "Member · 2 years",
    quote:
      "The equipment, the staff, the energy — every detail feels considered. It's the only gym I've ever stayed consistent at.",
  },
  {
    name: "Navjot Kaur",
    title: "Member · 18 months",
    quote:
      "Preet Ma'am completely changed my approach to training. I lost 12 kg without ever feeling drained or burnt out.",
  },
  {
    name: "Karan Mehta",
    title: "Member · 1 year",
    quote:
      "Anshul's strength programming took my deadlift from 100kg to 180kg in nine months. Standards run different here.",
  },
  {
    name: "Riya Sharma",
    title: "Member · 8 months",
    quote:
      "Spotless, premium, and never overcrowded. Walking in here feels like walking into a five-star facility.",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % total), 5000);
    return () => clearInterval(id);
  }, [total]);

  const t = TESTIMONIALS[i];

  return (
    <section className="relative bg-bg py-28 md:py-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,107,0,0.10),transparent_70%)]" />
      <div className="container-luxe">
        <SectionLabel number="09" label="Voices" />
        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="What our members say."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <div className="md:col-span-4 flex items-center gap-2 text-ink-muted">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, n) => (
                <Star key={n} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-sm">391+ verified reviews</span>
          </div>
        </div>

        <div className="relative mt-16">
          <Quote className="absolute -left-2 -top-6 h-16 w-16 text-gold/20 md:-left-6 md:h-24 md:w-24" />

          <div className="glass-strong relative overflow-hidden rounded-3xl p-8 md:p-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-balance text-[clamp(1.5rem,3.4vw,2.6rem)] font-semibold leading-[1.2] tracking-tight text-ink">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-gradient-to-br from-gold/15 to-accent-orange/10 text-sm font-extrabold text-gold">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-xs uppercase tracking-[0.3em] text-ink-muted">
                      {t.title}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gold-line"
            />
          </div>

          <div className="mt-6 flex items-center gap-2">
            {TESTIMONIALS.map((_, n) => (
              <button
                key={n}
                onClick={() => setI(n)}
                aria-label={`Show testimonial ${n + 1}`}
                className="group relative h-1 flex-1 overflow-hidden rounded-full bg-white/10"
              >
                <span
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r from-gold to-amber-luxe transition-all ${
                    n === i ? "w-full" : "w-0"
                  }`}
                  style={{
                    transition: n === i ? "width 5s linear" : "width .4s ease",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
