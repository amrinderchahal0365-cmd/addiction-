# Real Gym Photos — Drop Them Here

This is the slot for the **real Addiction Fitness Factory** photos.
The site is wired to read images from this folder. If a file is missing,
the page renders a polished gold-shimmer placeholder so nothing ever breaks.

## File names the site is looking for

Drop each photo in this folder using **exactly** these file names
(or update the paths in `lib/site.ts` → `IMAGES`).

| Slot              | File                  | Used in                                     |
| ----------------- | --------------------- | ------------------------------------------- |
| Hero background   | `hero.jpg`            | Hero section (cinematic full-screen)        |
| Reception         | `reception.jpg`       | Premium Intro · Gym Tour · Gallery          |
| Cardio section    | `cardio.jpg`          | About · Premium Intro · Gym Tour · Gallery  |
| Strength section  | `strength.jpg`        | About · Premium Intro · Gym Tour · Gallery  |
| Turf area         | `turf.jpg`            | About · Premium Intro · Gym Tour · Gallery  |
| Staircase machine | `staircase.jpg`       | Premium Intro · Gym Tour · Gallery          |
| Imported machines | `machines.jpg`        | About · Premium Intro · Gallery             |
| Interior #1       | `interior-1.jpg`      | Gallery                                     |
| Interior #2       | `interior-2.jpg`      | Gallery                                     |
| Interior #3       | `interior-3.jpg`      | Gallery                                     |
| Interior #4       | `interior-4.jpg`      | Gallery                                     |
| Interior #5       | `interior-5.jpg`      | Gallery                                     |
| Interior #6       | `interior-6.jpg`      | Gallery                                     |
| Trainer Anshul    | `trainer-anshul.jpg`  | Trainers (portrait, 3:4 aspect ratio)       |
| Preet Ma'am       | `trainer-preet.jpg`   | Trainers (portrait, 3:4 aspect ratio)       |
| Coaching team     | `trainer-team.jpg`    | Trainers (portrait, 3:4 aspect ratio)       |
| Transform before  | `transform-before.jpg`| Before/After slider (5:4 ratio recommended) |
| Transform after   | `transform-after.jpg` | Before/After slider (5:4 ratio recommended) |

## Recommended specs

- **Format:** JPG (or WebP). Next.js will auto-serve AVIF/WebP.
- **Hero:** at least 2400 × 1500 px, cinematic / wide.
- **About + Tour images:** at least 1800 × 1500 px (5:4 or 4:5).
- **Trainer portraits:** 1200 × 1600 px (3:4 portrait).
- **Gallery interiors:** any aspect ratio — masonry will auto-arrange.
- **Compression:** keep each file under ~600 KB if possible.

## Adding more photos

If you have additional photos, add them here and reference them in
`lib/site.ts`. They'll automatically work with `<SmartImage />`.
