"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import SmartImage from "@/components/ui/SmartImage";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";
import { IMAGES } from "@/lib/site";

const CASES = [
  {
    name: "Aman · Fat Loss",
    weeks: 16,
    metric: "−14 kg",
    detail: "Lost 14kg with structured cardio + nutrition reset.",
  },
  {
    name: "Ravi · Muscle Gain",
    weeks: 24,
    metric: "+9 kg",
    detail: "Lean mass gained through hypertrophy and recovery.",
  },
  {
    name: "Simran · Recomposition",
    weeks: 20,
    metric: "−8% BF",
    detail: "Body fat down, strength up — full transformation.",
  },
];

export default function Transformations() {
  return (
    <section className="relative bg-bg-soft py-28 md:py-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(212,175,55,0.10),transparent_70%)]" />
      <div className="container-luxe">
        <SectionLabel number="05" label="Transformations" />

        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="Real bodies. Real discipline."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <p className="md:col-span-4 text-ink-muted">
            Drag the slider. The change isn&apos;t marketing — it&apos;s 16, 20, 24
            weeks of compound effort.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <BeforeAfter className="lg:col-span-7" />
          <div className="flex flex-col gap-4 lg:col-span-5">
            {CASES.map((c, i) => (
              <CaseCard key={c.name} index={i} {...c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!ref.current) return;
    if (e.buttons === 0 && e.type === "pointermove" && e.pointerType === "mouse")
      return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, x)));
  }
  function onClickAt(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, x)));
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onClick={onClickAt}
      className={`relative aspect-[5/4] w-full select-none overflow-hidden rounded-3xl ring-1 ring-inset ring-white/10 ${className ?? ""}`}
    >
      <SmartImage
        src={IMAGES.transformAfter}
        alt="After transformation"
        containerClassName="absolute inset-0"
        sizes="(min-width: 1024px) 60vw, 100vw"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <SmartImage
          src={IMAGES.transformBefore}
          alt="Before transformation"
          containerClassName="absolute inset-0"
          sizes="(min-width: 1024px) 60vw, 100vw"
        />
      </div>

      <div
        className="absolute inset-y-0 z-10 w-px bg-gold/90 shadow-[0_0_30px_rgba(212,175,55,0.6)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-bg/80 backdrop-blur-md">
          <span className="text-xs font-extrabold tracking-widest text-gold">
            ⇆
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-bg/60 px-3 py-1 text-[10px] uppercase tracking-[0.3em] backdrop-blur-md">
        Before
      </div>
      <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-gold backdrop-blur-md">
        After
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-[10px] uppercase tracking-[0.4em] text-ink-muted">
        Drag · Tap · Compare
      </div>
    </div>
  );
}

function CaseCard({
  name,
  weeks,
  metric,
  detail,
  index,
}: {
  name: string;
  weeks: number;
  metric: string;
  detail: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const progress = (weeks / 24) * 100;

  return (
    <motion.div
      ref={ref}
      initial={{ y: 30, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.4em] text-ink-dim">
            {weeks} Weeks
          </div>
          <div className="mt-1 text-lg font-extrabold tracking-tight">
            {name}
          </div>
        </div>
        <div className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-sm font-bold text-gold">
          {metric}
        </div>
      </div>
      <p className="mt-3 text-sm text-ink-muted">{detail}</p>
      <div className="mt-5 h-px w-full overflow-hidden bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${progress}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.2 + index * 0.08, ease: "easeOut" }}
          className="h-px bg-gradient-to-r from-gold via-amber-luxe to-accent-orange"
        />
      </div>
    </motion.div>
  );
}
