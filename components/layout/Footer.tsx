"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, MessageCircle, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";

const COLS = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Tour", href: "#tour" },
      { label: "Trainers", href: "#trainers" },
      { label: "Gallery", href: "#gallery" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Fat Loss", href: "#why" },
      { label: "Muscle Building", href: "#why" },
      { label: "Functional Training", href: "#why" },
      { label: "Personal Coaching", href: "#why" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Membership", href: "#membership" },
      { label: "Book Free Trial", href: "#contact" },
      { label: "BMI Calculator", href: "#bmi" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-bg pt-24">
      <div className="absolute inset-0 -z-10 bg-gold-radial opacity-30" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute inset-0 -z-10 grain" />

      <div className="container-luxe">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.5em] text-ink-muted">
              Premium Gym · Sangrur
            </div>
            <h3 className="mt-5 text-4xl font-extrabold leading-[0.95] md:text-6xl">
              Train like it&apos;s
              <br />
              <span className="gold-text">your legacy.</span>
            </h3>
            <p className="mt-6 max-w-md text-ink-muted">
              Subscribe for transformation stories, training drops, and
              exclusive member-only events.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex w-full max-w-md items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5 pl-5 backdrop-blur-md"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-dim"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold via-amber-luxe to-accent-orange px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bg transition-all hover:brightness-110"
              >
                Subscribe
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {COLS.map((col) => (
              <div key={col.title}>
                <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
                  {col.title}
                </div>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                      >
                        <span>{l.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 text-gold" />
            <span>
              {SITE.address.line1}, {SITE.address.line2},
              <br className="md:hidden" /> {SITE.address.city},{" "}
              {SITE.address.state} {SITE.address.pin}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] hover:border-gold/50 hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5" /> Call
            </a>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] hover:border-gold/50 hover:text-gold"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
            <a
              href={SITE.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] hover:border-gold/50 hover:text-gold"
            >
              <Instagram className="h-3.5 w-3.5" /> Instagram
            </a>
          </div>
        </div>

        <div className="mt-16">
          <BigLogoMarquee />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/5 py-8 text-xs text-ink-dim md:flex-row">
          <p>
            © {new Date().getFullYear()} Addiction Fitness Factory. All rights
            reserved.
          </p>
          <p className="uppercase tracking-[0.3em]">Crafted with discipline.</p>
        </div>
      </div>
    </footer>
  );
}

function BigLogoMarquee() {
  return (
    <div className="overflow-hidden">
      <motion.div
        aria-hidden
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 28, repeat: Infinity }}
        className="flex whitespace-nowrap text-[18vw] font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(212,175,55,0.45)]"
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="pr-12">
            ADDICTION · FITNESS · FACTORY ·
          </span>
        ))}
      </motion.div>
    </div>
  );
}
