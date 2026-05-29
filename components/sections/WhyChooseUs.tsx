"use client";

import GlassCard from "@/components/ui/GlassCard";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";
import { motion, useInView } from "framer-motion";
import {
  Activity,
  Award,
  Dumbbell,
  Flame,
  HeartPulse,
  Sparkles,
  Trophy,
  Users,
  Wind,
} from "lucide-react";
import { useRef } from "react";

const FEATURES = [
  {
    icon: Trophy,
    title: "Elite Trainers",
    body: "Certified coaches who tailor every rep, every program, every plate.",
  },
  {
    icon: Dumbbell,
    title: "Imported Equipment",
    body: "Flagship-grade machines and free weights, calibrated for serious work.",
  },
  {
    icon: Award,
    title: "Personal Coaching",
    body: "1:1 sessions designed around your body, your goals, your timeline.",
  },
  {
    icon: Flame,
    title: "Fat Loss Programs",
    body: "Performance nutrition + structured training to drop body fat the right way.",
  },
  {
    icon: Activity,
    title: "Muscle Building",
    body: "Hypertrophy systems built around progressive overload and recovery.",
  },
  {
    icon: HeartPulse,
    title: "Functional Training",
    body: "Move better, lift heavier, prevent injury — the way real athletes train.",
  },
  {
    icon: Wind,
    title: "Cardio Zone",
    body: "A dedicated cardio floor with treadmills, climbers, bikes and ellipticals.",
  },
  {
    icon: Sparkles,
    title: "Premium Hygiene",
    body: "Spotless equipment, fresh air, sanitised surfaces — every single hour.",
  },
  {
    icon: Users,
    title: "Community Driven",
    body: "Train alongside people who hold the same standards as you do.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative bg-bg py-28 md:py-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,107,0,0.10),transparent_70%)]" />

      <div className="container-luxe">
        <SectionLabel number="03" label="Why Choose Us" />

        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="Reasons that compound over time."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <p className="md:col-span-4 text-ink-muted">
            Nine specific advantages that turn the gym into the most consistent
            place in your week.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Feature key={f.title} index={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
  index,
}: {
  icon: typeof Trophy;
  title: string;
  body: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ y: 40, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <GlassCard className="h-full p-7">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl border border-gold/30 bg-gradient-to-br from-gold/10 to-accent-orange/10 text-gold">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-ink-dim">
              0{index + 1}
            </div>
            <h3 className="mt-1 text-xl font-extrabold tracking-tight">
              {title}
            </h3>
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-ink-muted">{body}</p>
        <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-gold/70 transition-all duration-500 group-hover:text-gold">
          <span className="h-px w-6 bg-gold/60 transition-all group-hover:w-10" />
          Premium Standard
        </div>
      </GlassCard>
    </motion.div>
  );
}
