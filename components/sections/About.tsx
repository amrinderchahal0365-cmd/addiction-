"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SmartImage from "@/components/ui/SmartImage";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";
import { IMAGES } from "@/lib/site";

type Row = {
  eyebrow: string;
  title: string;
  body: string;
  src: string;
  alt: string;
  flip?: boolean;
};

const ROWS: Row[] = [
  {
    eyebrow: "Imported Equipment",
    title: "Hardware engineered for serious athletes.",
    body: "Premium plate-loaded machines, calibrated cables, Olympic platforms and cardio fleet — all sourced for stability, longevity, and the feel of a flagship facility.",
    src: IMAGES.machines,
    alt: "Imported strength machines",
  },
  {
    eyebrow: "Cardio Zone",
    title: "Cardio that performs like a runway.",
    body: "Treadmills, ellipticals, stair climbers and bikes positioned under deliberate lighting — the kind of cardio floor that keeps your tempo elite.",
    src: IMAGES.cardio,
    alt: "Cardio zone",
    flip: true,
  },
  {
    eyebrow: "Strength Floor",
    title: "Heavy iron. Quiet confidence.",
    body: "Racks, benches and free weights laid out for traffic-free lifts. Engineered platforms, balanced barbells, and grip surfaces that don't compromise.",
    src: IMAGES.strength,
    alt: "Strength training floor",
  },
  {
    eyebrow: "Functional & Turf",
    title: "A turf built for power output.",
    body: "Sled tracks, plyo space, mobility flow — the functional area is where strength becomes capability. Train explosive, train athletic.",
    src: IMAGES.turf,
    alt: "Functional turf area",
    flip: true,
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-bg py-28 md:py-40">
      <div className="absolute inset-0 -z-10 bg-gold-radial opacity-20" />

      <div className="container-luxe">
        <SectionLabel number="02" label="The Facility" />
        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="An interior built for the standards you've set for yourself."
            className="md:col-span-8 text-display font-extrabold tracking-tight text-balance"
          />
          <p className="md:col-span-4 text-ink-muted">
            Every detail is intentional — from the lighting to the layout, the
            sound to the surfaces. This is a training environment that moves
            with you.
          </p>
        </div>

        <div className="mt-24 flex flex-col gap-28 md:gap-40">
          {ROWS.map((row, i) => (
            <AboutRow key={row.title} row={row} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutRow({ row, index }: { row: Row; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);

  return (
    <div
      ref={ref}
      className={`grid items-center gap-10 md:grid-cols-12 md:gap-16 ${
        row.flip ? "md:[direction:rtl]" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-7 [direction:ltr]"
      >
        <motion.div
          style={{ scale, y }}
          className="relative aspect-[5/4] w-full overflow-hidden rounded-[28px]"
        >
          <SmartImage
            src={row.src}
            alt={row.alt}
            containerClassName="absolute inset-0"
            sizes="(min-width: 768px) 60vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-bg/30 via-transparent to-transparent" />
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
        </motion.div>
      </motion.div>

      <div className="md:col-span-5 [direction:ltr]">
        <div className="text-[11px] uppercase tracking-[0.45em] text-gold/80">
          0{index + 1} · {row.eyebrow}
        </div>
        <SplitReveal
          as="h3"
          text={row.title}
          className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-[1.05] tracking-tight"
        />
        <p className="mt-5 max-w-md text-ink-muted">{row.body}</p>
        <div className="mt-8 luxe-divider" />
      </div>
    </div>
  );
}
