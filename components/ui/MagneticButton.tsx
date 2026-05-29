"use client";

import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

type Variant = "primary" | "ghost";

type Props = {
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  target?: string;
  rel?: string;
};

export default function MagneticButton({
  href,
  onClick,
  variant = "primary",
  className,
  children,
  ariaLabel,
  target,
  rel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const tx = useTransform(sx, (v) => v * 0.4);
  const ty = useTransform(sy, (v) => v * 0.4);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = e.clientX - (r.left + r.width / 2);
    const py = e.clientY - (r.top + r.height / 2);
    x.set(px * 0.35);
    y.set(py * 0.45);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] transition-colors";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-gold via-amber-luxe to-accent-orange text-bg shadow-gold-glow hover:brightness-110"
      : "border border-white/15 bg-white/[0.03] text-ink hover:border-gold/60 hover:text-gold";

  const content = (
    <motion.span
      style={{ x: tx, y: ty }}
      className="relative z-10 inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  const sheen = (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-full group-hover:opacity-100"
    />
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className="inline-block will-change-transform"
    >
      {href ? (
        <Link
          href={href}
          aria-label={ariaLabel}
          target={target}
          rel={rel}
          className={cn(base, styles, className)}
        >
          {sheen}
          {content}
        </Link>
      ) : (
        <button
          type="button"
          aria-label={ariaLabel}
          onClick={onClick}
          className={cn(base, styles, className)}
        >
          {sheen}
          {content}
        </button>
      )}
    </motion.div>
  );
}
