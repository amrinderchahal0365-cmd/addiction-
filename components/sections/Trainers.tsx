"use client";

import { motion, useInView } from "framer-motion";
import SmartImage from "@/components/ui/SmartImage";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";
import { IMAGES } from "@/lib/site";
import { Quote } from "lucide-react";
import { useRef } from "react";

const TRAINERS = [
  {
    name: "Trainer Anshul",
    role: "Head Coach · Strength & Conditioning",
    img: IMAGES.trainerAnshul,
    quote:
      "Every rep is a vote for the person you are becoming. We train standards, not workouts.",
    specialties: ["Strength", "Powerlifting", "Hypertrophy"],
  },
  {
    name: "Preet Ma'am",
    role: "Women's Coach · Fat Loss & Transformation",
    img: IMAGES.trainerPreet,
    quote:
      "Discipline is feminine. Train with intent and the body follows the mind.",
    specialties: ["Fat Loss", "Toning", "Functional"],
  },
  {
    name: "Expert Coaching Team",
    role: "Performance · Recovery · Nutrition",
    img: IMAGES.trainerTeam,
    quote:
      "We don't program workouts — we engineer outcomes. Sleep, stress, food, lifts.",
    specialties: ["Programming", "Recovery", "Nutrition"],
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="relative bg-bg py-28 md:py-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gold-line" />
      <div className="container-luxe">
        <SectionLabel number="06" label="The Coaches" />

        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="Coaches who train coaches."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <p className="md:col-span-4 text-ink-muted">
            Certified, experienced, obsessed with the craft. Your goals plug
            directly into their playbook.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3 md:gap-8">
          {TRAINERS.map((t, i) => (
            <TrainerCard key={t.name} index={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainerCard({
  name,
  role,
  img,
  quote,
  specialties,
  index,
}: {
  name: string;
  role: string;
  img: string;
  quote: string;
  specialties: string[];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.article
      ref={ref}
      initial={{ y: 50, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.85, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl ring-1 ring-inset ring-white/10"
    >
      <div className="relative aspect-[3/4] w-full">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <SmartImage
            src={img}
            alt={name}
            containerClassName="absolute inset-0"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
          <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
            0{index + 1}
          </div>
          <div className="rounded-full border border-white/10 bg-bg/40 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-ink/80 backdrop-blur-md">
            Coach
          </div>
        </div>

        {/* Hover quote overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="relative max-w-xs rounded-2xl border border-gold/30 bg-bg/70 p-5 backdrop-blur-xl">
            <Quote className="absolute -left-2 -top-2 h-5 w-5 text-gold" />
            <p className="text-sm leading-relaxed text-ink">{quote}</p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="text-2xl font-extrabold tracking-tight">{name}</h3>
          <div className="mt-1 text-xs uppercase tracking-[0.25em] text-ink-muted">
            {role}
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {specialties.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-ink-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/0 transition-all duration-500 group-hover:ring-gold/30" />
      </div>
    </motion.article>
  );
}
