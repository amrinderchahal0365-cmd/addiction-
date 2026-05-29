"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SmartImage from "@/components/ui/SmartImage";
import SectionLabel from "@/components/ui/SectionLabel";
import { IMAGES } from "@/lib/site";

const TOUR = [
  {
    src: IMAGES.reception,
    title: "Step Inside",
    sub: "The Reception",
    body: "A warm welcome under deliberate light. The standard begins the moment you walk in.",
  },
  {
    src: IMAGES.cardio,
    title: "Find Your Pace",
    sub: "The Cardio Floor",
    body: "Treadmills, stair climbers, ellipticals and bikes — laid out for flow, not friction.",
  },
  {
    src: IMAGES.strength,
    title: "Lift Heavy",
    sub: "The Strength Wing",
    body: "Racks, benches, plate-loaded machines and dumbbells engineered for performance.",
  },
  {
    src: IMAGES.turf,
    title: "Move Fast",
    sub: "The Turf",
    body: "Open turf for sleds, sprints, plyo and mobility — where strength meets athletic capacity.",
  },
  {
    src: IMAGES.staircase,
    title: "Climb Higher",
    sub: "The Stairmill",
    body: "Cardio that humbles. The stair climbers calibrate intensity by the step.",
  },
];

export default function GymTour() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="tour"
      ref={ref}
      className="relative bg-bg"
      style={{ height: `${TOUR.length * 100}vh` }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {TOUR.map((t, i) => (
            <TourFrame
              key={t.title}
              index={i}
              total={TOUR.length}
              progress={scrollYProgress}
              {...t}
            />
          ))}
        </div>

        {/* Persistent UI overlay */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="container-luxe pt-24">
            <SectionLabel number="04" label="Immersive Gym Tour" />
            <div className="mt-6 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1] tracking-tight">
              Walk through the
              <br /> <span className="gold-text italic">factory floor.</span>
            </div>
          </div>

          <TourProgress total={TOUR.length} progress={scrollYProgress} />
        </div>

        <div className="pointer-events-none absolute inset-0 z-20 grain" />
      </div>
    </section>
  );
}

function TourFrame({
  src,
  title,
  sub,
  body,
  index,
  total,
  progress,
}: {
  src: string;
  title: string;
  sub: string;
  body: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const segStart = index / total;
  const segEnd = (index + 1) / total;
  const fadeWindow = 0.06;

  const opacity = useTransform(
    progress,
    [
      Math.max(0, segStart - fadeWindow),
      segStart + 0.02,
      segEnd - 0.02,
      Math.min(1, segEnd + fadeWindow),
    ],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0],
  );
  const scale = useTransform(progress, [segStart, segEnd], [1.12, 1.0]);
  const textY = useTransform(progress, [segStart, segEnd], ["8%", "-8%"]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0 will-change-[opacity]">
      <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
        <SmartImage src={src} alt={title} containerClassName="absolute inset-0" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/30" />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_50%,transparent_0%,rgba(5,5,5,0.55)_100%)]" />

      <motion.div
        style={{ y: textY }}
        className="container-luxe absolute inset-x-0 bottom-24 z-10 md:bottom-28"
      >
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="text-[10px] uppercase tracking-[0.45em] text-gold/80">
              0{index + 1} / 0{total} · {sub}
            </div>
            <h3 className="mt-3 text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-tight">
              {title}
            </h3>
          </div>
          <p className="md:col-span-4 max-w-md text-pretty text-ink-muted md:col-start-9">
            {body}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TourProgress({
  total,
  progress,
}: {
  total: number;
  progress: MotionValue<number>;
}) {
  return (
    <div className="container-luxe absolute inset-x-0 bottom-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-ink-muted">
      <span className="text-gold">Tour</span>
      <div className="flex flex-1 items-center gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <Tick key={i} index={i} total={total} progress={progress} />
        ))}
      </div>
      <span>0{total}</span>
    </div>
  );
}

function Tick({
  index,
  total,
  progress,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const segStart = index / total;
  const segEnd = (index + 1) / total;
  const scaleX = useTransform(progress, [segStart, segEnd], [0, 1]);

  return (
    <span className="relative h-px flex-1 overflow-hidden bg-white/10">
      <motion.span
        style={{ scaleX, originX: 0 }}
        className="block h-px w-full bg-gold"
      />
    </span>
  );
}
