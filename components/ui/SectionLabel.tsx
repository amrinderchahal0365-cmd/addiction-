"use client";

import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Props = {
  number?: string;
  label: string;
  className?: string;
};

export default function SectionLabel({ number, label, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center gap-4 text-[11px] uppercase tracking-[0.45em] text-ink-muted",
        className,
      )}
    >
      <motion.span
        initial={{ width: 0 }}
        animate={inView ? { width: 48 } : { width: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="block h-px bg-gradient-to-r from-transparent to-gold"
      />
      {number && <span className="text-gold/80">{number}</span>}
      <span>{label}</span>
    </div>
  );
}
