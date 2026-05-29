"use client";

import { motion } from "framer-motion";
import { Instagram, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { SITE } from "@/lib/site";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    `${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.pin}`,
  )}&output=embed`;

  return (
    <section id="contact" className="relative bg-bg py-28 md:py-40">
      <div className="absolute inset-x-0 top-0 h-px bg-gold-line" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_100%,rgba(212,175,55,0.14),transparent_70%)]" />

      <div className="container-luxe">
        <SectionLabel number="11" label="Visit Us" />
        <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
          <SplitReveal
            as="h2"
            text="Step inside the factory."
            className="md:col-span-8 text-display font-extrabold tracking-tight"
          />
          <p className="md:col-span-4 text-ink-muted">
            Drop in for a free walk-through. Coaches available daily — open
            from morning to late evening.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Contact card */}
          <div className="glass-strong relative overflow-hidden rounded-3xl p-8 md:p-10 lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">
              {SITE.name}
            </div>
            <h3 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              {SITE.tagline}
            </h3>

            <div className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="text-ink/90">
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                  <br />
                  {SITE.address.city}, {SITE.address.state} {SITE.address.pin}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <Phone className="h-4 w-4" />
                </span>
                <a href={SITE.phoneHref} className="text-ink/90 hover:text-gold">
                  {SITE.phone}
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href={SITE.phoneHref}>
                <Phone className="h-3.5 w-3.5" />
                Call
              </MagneticButton>
              <MagneticButton
                href={SITE.whatsappHref}
                variant="ghost"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </MagneticButton>
              <MagneticButton
                href={SITE.instagramHref}
                variant="ghost"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </MagneticButton>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                setTimeout(() => setSubmitted(false), 4000);
              }}
              className="mt-10 grid gap-3"
            >
              <div className="text-[10px] uppercase tracking-[0.4em] text-ink-dim">
                Or send a message
              </div>
              <Input name="name" placeholder="Your name" />
              <Input name="phone" placeholder="Phone number" type="tel" />
              <Textarea name="message" placeholder="What's your goal?" />
              <button
                type="submit"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold via-amber-luxe to-accent-orange px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-bg transition-all hover:brightness-110"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                {submitted ? "Sent ✓" : "Send Message"}
                <Send className="h-3.5 w-3.5" />
              </button>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-gold"
                >
                  Thanks — our team will reach out shortly.
                </motion.p>
              )}
            </form>
          </div>

          {/* Map */}
          <div className="relative overflow-hidden rounded-3xl ring-1 ring-inset ring-white/10 lg:col-span-7">
            <div className="aspect-[5/4] w-full bg-bg-soft md:aspect-auto md:h-full md:min-h-[560px]">
              <iframe
                title="Addiction Fitness Factory map"
                src={mapsEmbed}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[40%] contrast-[1.05] [filter:_invert(0.92)_hue-rotate(180deg)]"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-bg/60 to-transparent p-5 text-[10px] uppercase tracking-[0.4em] text-ink-muted">
              <span className="text-gold">Sangrur</span>
              <span>Punjab · 148001</span>
            </div>
            <a
              href={SITE.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-bg/70 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-ink backdrop-blur-md transition-colors hover:border-gold/50 hover:text-gold"
            >
              Open in Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-dim outline-none transition-colors focus:border-gold/50"
    />
  );
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      rows={4}
      className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-ink-dim outline-none transition-colors focus:border-gold/50"
    />
  );
}
