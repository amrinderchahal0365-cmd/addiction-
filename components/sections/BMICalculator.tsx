"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";

type Range = { label: string; from: number; to: number; tone: string };

const RANGES: Range[] = [
  { label: "Underweight", from: 0, to: 18.5, tone: "#7DD3FC" },
  { label: "Healthy", from: 18.5, to: 24.9, tone: "#86EFAC" },
  { label: "Overweight", from: 25, to: 29.9, tone: "#FFB347" },
  { label: "Obese", from: 30, to: 50, tone: "#FF6B00" },
];

function classify(bmi: number): Range {
  return RANGES.find((r) => bmi >= r.from && bmi < r.to) ?? RANGES[RANGES.length - 1];
}

export default function BMICalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  const bmi = useMemo(() => {
    if (!height || !weight) return 0;
    if (unit === "metric") {
      const m = height / 100;
      return weight / (m * m);
    } else {
      // imperial: height in inches, weight in lbs
      return (weight / (height * height)) * 703;
    }
  }, [height, weight, unit]);

  const r = classify(bmi);
  const clamped = Math.min(40, Math.max(12, bmi || 22));
  const angle = ((clamped - 12) / (40 - 12)) * 180 - 90; // -90 to 90 deg

  return (
    <section id="bmi" className="relative bg-bg-soft py-28 md:py-40">
      <div className="container-luxe">
        <SectionLabel number="10" label="BMI Calculator" />
        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="Know your number. Then change it."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <p className="md:col-span-4 text-ink-muted">
            A starting line, not a label. Calculate, then book a trial to write
            the next chapter.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Inputs */}
          <div className="glass rounded-3xl p-7 lg:col-span-5">
            <div className="flex items-center gap-2">
              {(["metric", "imperial"] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => setUnit(u)}
                  className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.25em] transition-all ${
                    unit === u
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-white/10 text-ink-muted hover:text-ink"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>

            <Field
              label={unit === "metric" ? "Height (cm)" : "Height (in)"}
              value={height}
              min={unit === "metric" ? 120 : 48}
              max={unit === "metric" ? 220 : 86}
              onChange={setHeight}
            />
            <Field
              label={unit === "metric" ? "Weight (kg)" : "Weight (lb)"}
              value={weight}
              min={unit === "metric" ? 30 : 66}
              max={unit === "metric" ? 200 : 440}
              onChange={setWeight}
            />

            <div className="mt-8 luxe-divider" />
            <p className="mt-5 text-xs leading-relaxed text-ink-muted">
              BMI is a quick screen, not a diagnosis. Body composition,
              strength and recovery matter more — book a free consultation
              with our coaches.
            </p>
          </div>

          {/* Gauge */}
          <div className="relative lg:col-span-7">
            <div className="glass-strong relative overflow-hidden rounded-3xl p-7 md:p-10">
              <div className="grid items-center gap-8 md:grid-cols-2">
                <div className="relative">
                  <Gauge angle={angle} tone={r.tone} />
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-[0.4em] text-ink-dim">
                    Your BMI
                  </div>
                  <motion.div
                    key={bmi.toFixed(1)}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-2 text-7xl font-extrabold leading-none gold-text"
                  >
                    {bmi.toFixed(1)}
                  </motion.div>
                  <div
                    className="mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.25em]"
                    style={{ color: r.tone, borderColor: `${r.tone}55`, background: `${r.tone}10` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.tone }} />
                    {r.label}
                  </div>

                  <div className="mt-7 grid grid-cols-4 gap-1">
                    {RANGES.map((rg) => (
                      <div key={rg.label} className="text-center">
                        <div
                          className="h-1 w-full rounded-full"
                          style={{ background: `${rg.tone}80` }}
                        />
                        <div className="mt-2 text-[9px] uppercase tracking-[0.25em] text-ink-dim">
                          {rg.label}
                        </div>
                        <div className="text-[10px] text-ink-muted">
                          {rg.from === 0 ? "<" + rg.to : rg.from + (rg.to >= 50 ? "+" : "–" + rg.to)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mt-7">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-ink-muted">
        <span>{label}</span>
        <span className="text-ink">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 outline-none [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-gold [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gold [&::-webkit-slider-thumb]:shadow-[0_0_0_4px_rgba(212,175,55,0.18)]"
      />
    </div>
  );
}

function Gauge({ angle, tone }: { angle: number; tone: string }) {
  // Half-circle SVG gauge (-90 to +90 degrees)
  const r = 80;
  const cx = 100;
  const cy = 100;

  return (
    <svg viewBox="0 0 200 120" className="w-full">
      <defs>
        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="33%" stopColor="#86EFAC" />
          <stop offset="66%" stopColor="#FFB347" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>
      <path
        d={`M ${cx - r},${cy} A ${r},${r} 0 0 1 ${cx + r},${cy}`}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - r},${cy} A ${r},${r} 0 0 1 ${cx + r},${cy}`}
        fill="none"
        stroke="url(#gaugeGrad)"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.9"
      />
      <motion.g
        animate={{ rotate: angle }}
        initial={false}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
        style={{ transformOrigin: "100px 100px", transformBox: "view-box" }}
      >
        <line
          x1={cx}
          y1={cy}
          x2={cx}
          y2={cy - r + 6}
          stroke={tone}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy - r + 6} r="4" fill={tone} />
      </motion.g>
      <circle cx={cx} cy={cy} r="6" fill="#0D0D0D" stroke={tone} strokeWidth="2" />
    </svg>
  );
}
