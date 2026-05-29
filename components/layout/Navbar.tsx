"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import MagneticButton from "@/components/ui/MagneticButton";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#tour", label: "Tour" },
  { href: "#trainers", label: "Trainers" },
  { href: "#membership", label: "Membership" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 30));

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.6 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <div className="container-luxe">
          <div
            className={cn(
              "flex items-center justify-between rounded-full px-5 py-2 transition-all duration-500 md:px-6",
              scrolled
                ? "border border-white/[0.06] bg-bg/70 backdrop-blur-xl"
                : "border border-transparent bg-transparent",
            )}
          >
            <Link href="#top" className="flex items-center gap-3">
              <Logo />
              <div className="hidden flex-col leading-tight sm:flex">
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-ink">
                  Addiction
                </span>
                <span className="text-[9px] uppercase tracking-[0.45em] text-gold">
                  Fitness Factory
                </span>
              </div>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative text-[12px] font-medium uppercase tracking-[0.25em] text-ink-muted transition-colors hover:text-ink"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href={SITE.phoneHref}
                className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.25em] text-ink-muted transition-colors hover:border-gold/50 hover:text-gold md:inline-flex"
              >
                <Phone className="h-3.5 w-3.5" />
                {SITE.phone}
              </Link>
              <div className="hidden md:block">
                <MagneticButton href="#membership" className="px-5 py-2.5 text-[11px]">
                  Join Now
                </MagneticButton>
              </div>
              <button
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[80] bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="absolute inset-0 bg-gold-radial opacity-40" />
            <div className="relative flex h-full flex-col">
              <div className="container-luxe flex items-center justify-between py-5">
                <Logo />
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="container-luxe mt-12 flex flex-1 flex-col gap-6">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block text-4xl font-extrabold tracking-tight"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="container-luxe pb-10">
                <div className="luxe-divider mb-6" />
                <div className="flex flex-col gap-3 text-sm text-ink-muted">
                  <Link href={SITE.phoneHref} className="hover:text-gold">
                    {SITE.phone}
                  </Link>
                  <span>{SITE.address.line1}</span>
                  <span>
                    {SITE.address.city}, {SITE.address.state} {SITE.address.pin}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Logo() {
  return (
    <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-gold/40 bg-bg-soft">
      <span className="absolute inset-0 bg-gold-radial opacity-70" />
      <span className="relative font-extrabold text-gold">A</span>
    </span>
  );
}
