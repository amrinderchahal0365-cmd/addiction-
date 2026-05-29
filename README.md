# Addiction Fitness Factory · Premium Gym Website

A cinematic, Awwwards-grade Next.js 14 site for **Addiction Fitness Factory** —
a premium gym in Sangrur, Punjab.

> Pure dark luxury. Gold + amber + orange accents. Real gym imagery.
> Built around immersive scrolling, parallax, magnetic interactions, and
> typography that feels expensive.

## Tech

- **Next.js 14** (App Router, Server + Client Components)
- **TypeScript** strict
- **Tailwind CSS** with a custom luxury palette
- **Framer Motion** for reveals, magnetic buttons, parallax, transitions
- **GSAP** available (Framer is the primary animation engine)
- **Lenis** smooth scrolling
- **next/font** Poppins (300–900)

## Color system

| Token            | Value                       |
| ---------------- | --------------------------- |
| `bg`             | `#050505`                   |
| `bg-soft`        | `#0D0D0D`                   |
| `bg-card`        | `rgba(255,255,255,0.04)`    |
| `gold`           | `#D4AF37`                   |
| `amber-luxe`     | `#FFB347`                   |
| `accent-orange`  | `#FF6B00`                   |
| `ink`            | `#FFFFFF`                   |
| `ink-muted`      | `#A1A1AA`                   |

## Folder structure

```
app/
  layout.tsx          // root layout, fonts, SEO metadata
  page.tsx            // homepage composition
  globals.css         // luxury design tokens + utility classes
  robots.ts           // /robots.txt
  sitemap.ts          // /sitemap.xml
  opengraph-image.tsx // dynamic /opengraph-image.png
components/
  layout/
    Navbar.tsx
    Footer.tsx
    SmoothScroll.tsx  // Lenis
    CustomCursor.tsx
    PageLoader.tsx
  ui/
    MagneticButton.tsx
    SplitReveal.tsx
    AnimatedCounter.tsx
    GlassCard.tsx
    SmartImage.tsx     // graceful fallback for missing photos
    SectionLabel.tsx
    Particles.tsx
  sections/
    Hero.tsx
    PremiumIntro.tsx
    About.tsx
    WhyChooseUs.tsx
    GymTour.tsx
    Transformations.tsx
    Trainers.tsx
    Membership.tsx
    Gallery.tsx
    Testimonials.tsx
    BMICalculator.tsx
    Contact.tsx
lib/
  site.ts             // SITE info + image slot map
  utils.ts            // cn() helper
public/
  images/             // ⬅️ DROP THE REAL GYM PHOTOS HERE
  favicon.svg
```

## Image setup

The website is **designed around your real gym photos** — reception,
cardio, strength, turf, staircase machine, imported equipment, trainers,
transformations.

Add the photos to `public/images/` using the file names listed in
[`public/images/README.md`](public/images/README.md). Until then, every
slot renders a polished gold shimmer placeholder so the site never looks
broken in development.

To rename or relocate files, edit `lib/site.ts → IMAGES`.

## Local dev

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## SEO

- Title + description + Open Graph + Twitter card in `app/layout.tsx`
- `robots.txt`, `sitemap.xml`, dynamic OG image (`/opengraph-image`)
- All headings use semantic HTML and Poppins ExtraBold
- Images are served via `next/image` with AVIF/WebP

## Performance notes

- Smooth scroll respects `prefers-reduced-motion` via Lenis defaults
- Custom cursor only activates on hover-capable devices (mouse)
- Heavy parallax sections (`PremiumIntro`, `GymTour`) use sticky containers
  with `will-change` hints — measure on real devices and tune as needed.
- All animations use spring/cubic-bezier with low-cost transforms.

## Contact info encoded

| Field      | Value                                     |
| ---------- | ----------------------------------------- |
| Name       | Addiction Fitness Factory Premium Gym     |
| Address    | Singla Road, Near Dr Dharmpal Road,       |
|            | Mubarik Mehal Colony, Sangrur, PB 148001  |
| Phone      | +91 90410 01005                           |

Update `lib/site.ts` to change any of these values site-wide.
