"use client";

import { motion } from "framer-motion";
import SmartImage from "@/components/ui/SmartImage";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";
import { IMAGES } from "@/lib/site";

const ITEMS = [
  { src: IMAGES.interior1, alt: "Gym interior", aspect: "aspect-[4/5]" },
  { src: IMAGES.interior2, alt: "Equipment row", aspect: "aspect-[4/3]" },
  { src: IMAGES.machines, alt: "Strength machines", aspect: "aspect-[1/1]" },
  { src: IMAGES.cardio, alt: "Cardio floor", aspect: "aspect-[3/4]" },
  { src: IMAGES.interior3, alt: "Lighting and atmosphere", aspect: "aspect-[16/10]" },
  { src: IMAGES.turf, alt: "Turf area", aspect: "aspect-[4/5]" },
  { src: IMAGES.staircase, alt: "Stairmill", aspect: "aspect-[3/4]" },
  { src: IMAGES.strength, alt: "Strength wing", aspect: "aspect-[16/9]" },
  { src: IMAGES.interior4, alt: "Member zone", aspect: "aspect-[4/3]" },
  { src: IMAGES.interior5, alt: "Premium detail", aspect: "aspect-[1/1]" },
  { src: IMAGES.interior6, alt: "Cinematic interior", aspect: "aspect-[4/5]" },
  { src: IMAGES.reception, alt: "Reception", aspect: "aspect-[3/4]" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-bg-soft py-28 md:py-40">
      <div className="container-luxe">
        <SectionLabel number="08" label="Gallery" />
        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="A premium environment, captured."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <p className="md:col-span-4 text-ink-muted">
            Real interiors. Real equipment. Real atmosphere — no stock images,
            no shortcuts.
          </p>
        </div>

        <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
          {ITEMS.map((it, i) => (
            <motion.figure
              key={`${it.src}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.7,
                delay: (i % 6) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative mb-5 inline-block w-full break-inside-avoid overflow-hidden rounded-2xl ring-1 ring-inset ring-white/[0.06] ${it.aspect}`}
            >
              <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]">
                <SmartImage
                  src={it.src}
                  alt={it.alt}
                  containerClassName="absolute inset-0"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-4 text-[10px] uppercase tracking-[0.35em] text-ink-muted opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {it.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
