"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SmartImage from "@/components/ui/SmartImage";
import SectionLabel from "@/components/ui/SectionLabel";
import { IMAGES } from "@/lib/site";

const SLIDES = [
  { src: IMAGES.reception, label: "Reception" },
  { src: IMAGES.machines, label: "Imported Machines" },
  { src: IMAGES.cardio, label: "Cardio Section" },
  { src: IMAGES.strength, label: "Strength Zone" },
  { src: IMAGES.turf, label: "Turf Area" },
  { src: IMAGES.staircase, label: "Staircase Machine" },
];

export default function PremiumIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Horizontal scroll: translate the gallery left as the user scrolls vertically
  const x = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "-72%"]);

  return (
    <section
      ref={ref}
      className="relative bg-bg-soft"
      style={{ height: "300vh" }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="container-luxe pt-24 md:pt-32">
          <SectionLabel number="01" label="Premium Intro" />
          <div className="mt-8 grid items-end gap-6 md:grid-cols-12">
            <h2 className="md:col-span-9 text-[clamp(2.25rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-tight">
              Fitness isn&apos;t a hobby.
              <br />
              <span className="gold-text italic">It&apos;s an identity.</span>
            </h2>
            <p className="md:col-span-3 text-ink-muted">
              Step inside the most refined training environment in Sangrur —
              imported equipment, deliberate lighting, and a culture built
              around standards.
            </p>
          </div>
        </div>

        {/* Horizontal scrolling gallery */}
        <div className="mt-12 flex-1 overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex h-full items-center gap-6 pl-6 pr-[60vw] md:gap-10 md:pl-16"
          >
            {SLIDES.map((s, i) => (
              <figure
                key={s.label}
                className="relative h-[60svh] w-[78vw] flex-shrink-0 overflow-hidden rounded-2xl md:h-[70svh] md:w-[55vw]"
              >
                <SmartImage
                  src={s.src}
                  alt={s.label}
                  containerClassName="absolute inset-0"
                  sizes="(min-width: 768px) 55vw, 78vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/20 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6 md:p-8">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
                      0{i + 1} / 0{SLIDES.length}
                    </div>
                    <div className="mt-1 text-2xl font-extrabold md:text-3xl">
                      {s.label}
                    </div>
                  </div>
                </figcaption>
                <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
              </figure>
            ))}
          </motion.div>
        </div>

        <div className="container-luxe pb-10 pt-6 text-[10px] uppercase tracking-[0.4em] text-ink-dim">
          <span className="text-gold">Scroll</span> · Horizontal Gallery
        </div>
      </div>
    </section>
  );
}
