"use client";

import { motion, useInView } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { useRef, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

type Plan = {
  id: string;
  name: string;
  price: number;
  cadence: string;
  perks: string[];
  highlight?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    price: 2000,
    cadence: "/month",
    perks: [
      "Full gym access",
      "Cardio + strength + turf",
      "Locker access",
      "Hygiene included",
    ],
  },
  {
    id: "quarterly",
    name: "Quarterly",
    price: 5500,
    cadence: "/3 months",
    perks: [
      "Everything in Monthly",
      "1 induction session",
      "Body composition check",
      "Priority support",
    ],
  },
  {
    id: "halfyear",
    name: "Half-Yearly",
    price: 9500,
    cadence: "/6 months",
    highlight: true,
    perks: [
      "Everything in Quarterly",
      "Personal program design",
      "Monthly progress review",
      "Member-only events",
      "Free sportswear",
    ],
  },
  {
    id: "annual",
    name: "Annual",
    price: 16000,
    cadence: "/year",
    perks: [
      "Everything in Half-Yearly",
      "Quarterly DEXA-style check",
      "Personal coaching credits",
      "Diet consultation",
      "Guest passes",
    ],
  },
];

export default function Membership() {
  const [active, setActive] = useState<string>("halfyear");

  return (
    <section id="membership" className="relative bg-bg py-28 md:py-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(212,175,55,0.18),transparent_70%)]" />
      <div className="container-luxe">
        <SectionLabel number="07" label="Membership" />
        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="Choose the plan that matches your discipline."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <p className="md:col-span-4 text-ink-muted">
            Premium-only access. No crowded peak hours. No equipment queues. No
            compromises.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p, i) => (
            <PlanCard
              key={p.id}
              plan={p}
              index={i}
              active={active === p.id}
              onSelect={() => setActive(p.id)}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-xs uppercase tracking-[0.3em] text-ink-dim">
          * Joining fee may apply. Talk to the front desk for trial passes.
        </p>
      </div>
    </section>
  );
}

function PlanCard({
  plan,
  active,
  onSelect,
  index,
}: {
  plan: Plan;
  active: boolean;
  onSelect: () => void;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const isFeatured = plan.highlight;

  return (
    <motion.div
      ref={ref}
      initial={{ y: 40, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative rounded-3xl p-[1px] transition-all",
        active || isFeatured
          ? "bg-[conic-gradient(from_180deg_at_50%_50%,#D4AF37,#FFB347,#FF6B00,#D4AF37)]"
          : "bg-white/5 hover:bg-white/10",
      )}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect();
          }
        }}
        className={cn(
          "relative flex h-full w-full cursor-pointer flex-col rounded-[calc(1.5rem-1px)] bg-bg-soft/95 p-7 text-left transition-all",
          (active || isFeatured) && "shadow-[0_30px_80px_-30px_rgba(212,175,55,0.45)]",
        )}
      >
        {isFeatured && (
          <div className="absolute -top-3 right-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold via-amber-luxe to-accent-orange px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-bg">
            <Crown className="h-3 w-3" />
            Most Chosen
          </div>
        )}

        <div className="text-[10px] uppercase tracking-[0.45em] text-ink-dim">
          0{index + 1} · {plan.name}
        </div>

        <div className="mt-5 flex items-baseline gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
            ₹
          </span>
          <span className={cn(
            "text-5xl font-extrabold tracking-tight md:text-6xl",
            (active || isFeatured) && "gold-text",
          )}>
            {plan.price.toLocaleString("en-IN")}
          </span>
          <span className="ml-1 text-xs text-ink-muted">{plan.cadence}</span>
        </div>

        <ul className="mt-7 flex-1 space-y-3 text-sm">
          {plan.perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2 text-ink/85">
              <span className="mt-1 grid h-4 w-4 flex-shrink-0 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <MagneticButton
            href="#contact"
            variant={active || isFeatured ? "primary" : "ghost"}
            className="w-full"
          >
            {active || isFeatured ? "Get Started" : "Select Plan"}
          </MagneticButton>
        </div>
      </div>
    </motion.div>
  );
}
