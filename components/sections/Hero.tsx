"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Dumbbell, Star, Users, Sparkles } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Particles from "@/components/ui/Particles";
import MagneticButton from "@/components/ui/MagneticButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SplitReveal from "@/components/ui/SplitReveal";
import { IMAGES } from "@/lib/site";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.6, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-bg pb-12 pt-32 md:pt-28"
    >
      {/* Background image with slow zoom + parallax */}
      <motion.div
        style={{ scale: imgScale, y: imgY }}
        className="absolute inset-0 -z-10 will-change-transform"
      >
        <SmartImage
          src={IMAGES.hero}
          alt="Premium gym interior"
          containerClassName="absolute inset-0"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Vignette overlays */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/60 via-bg/40 to-bg"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_60%_at_50%_0%,rgba(0,0,0,0)_0%,rgba(5,5,5,0.7)_70%,rgba(5,5,5,1)_100%)]" />
      <div className="absolute inset-0 -z-10 grain" />

      {/* Gold particle layer */}
      <Particles density={50} />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-luxe relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="mb-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.5em] text-ink-muted md:mb-10"
        >
          <span className="h-px w-12 bg-gold" />
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          Premium Gym · Sangrur, Punjab
        </motion.div>

        <h1 className="font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-balance">
          <SplitReveal
            as="span"
            text="Transform"
            className="block text-[clamp(3rem,11vw,8.5rem)]"
            delay={1.8}
          />
          <SplitReveal
            as="span"
            text="your body."
            className="block text-[clamp(3rem,11vw,8.5rem)] text-ink/85"
            delay={1.95}
          />
          <span className="mt-2 block">
            <SplitReveal
              as="span"
              text="Build your"
              className="inline-block text-[clamp(3rem,11vw,8.5rem)]"
              delay={2.15}
            />{" "}
            <SplitReveal
              as="span"
              text="legacy."
              className="inline-block text-[clamp(3rem,11vw,8.5rem)] gold-text italic"
              delay={2.3}
            />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-xl text-pretty text-base text-ink-muted md:text-lg"
        >
          A premium fitness experience designed for serious transformations —
          imported equipment, elite coaches, and an atmosphere that demands
          your best.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.65 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#membership">Join Now</MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Book Free Trial
          </MagneticButton>
        </motion.div>

        {/* Floating stats */}
        <div className="mt-16 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: Star, value: 391, suffix: "+", label: "Reviews" },
            { icon: Users, value: 1000, suffix: "+", label: "Members" },
            { icon: Dumbbell, value: 25, suffix: "+", label: "Elite Trainers" },
            { icon: Sparkles, value: 100, suffix: "%", label: "Premium Gear" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 2.85 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass relative rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold/80">
                <s.icon className="h-3.5 w-3.5" />
                {s.label}
              </div>
              <div className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                <AnimatedCounter to={s.value} suffix={s.suffix} />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-ink-muted"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5 text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
