# Animated Quiz – React + TypeScript + Tailwind

Pixel-perfect, animated quiz experience built to mirror the provided desktop Figma / PDF requirements. Includes smooth Framer Motion transitions, keyboard-accessible controls, and local state persistence.

## Tech Stack
- React 18 + TypeScript
- Vite
- Tailwind CSS (custom theme tokens + gradients)
- Framer Motion

## Features
- Desktop-first layout matching the reference screens: gradient frame, serif hero title, subtitle pill, segmented progress bar, and decorative paw + speech bubble.
- Animated question transitions (slide/opacity/scale with easeInOut, 0.45s) and hover/tap lifts on buttons.
- Segmented progress with animated fill per step.
- Large tappable option buttons with pressed ring; immediate selection via mouse, Enter, or Space.
- Navigation arrows and Submit button with focus rings; restart pill + keyboard shortcut (R).
- Result screen with animated count-up percentage and “Start Again” CTA.
- LocalStorage persistence for answers/current step (refresh safe).
- Keyboard support: ArrowLeft/ArrowRight to move, R to restart; visible focus styling.
- Accessible semantics: native buttons, `aria-pressed` on options, `aria-current` on progress steps.

## Project Structure
- `src/data/questions.ts` — Question set.
- `src/components/*` — Quiz, navigation, progress, results, buttons.
- `public/assets` — Decorative paw & speech bubble.
- `tailwind.config.js` — Theme tokens (colors, fonts, shadows, radii).

## Scripts
- `npm run dev` — Start dev server.
- `npm run build` — Type-check + production build.
- `npm run preview` — Preview built bundle.
- `npm run lint` — Type-only lint via `tsc --noEmit`.

## Setup & Usage
1) `npm install`
2) `npm run dev`
3) Open the printed URL (typically http://localhost:5173).

## Deployment
- Ready for Vercel/Netlify. Build output: `npm run build`.
- Live demo URL: _add after deploy_.

## Notes & Alignment with PDF
- Pixel-fit desktop layout with smooth hover/transitions and animated segments.
- WCAG-minded focus states, semantic buttons, keyboard navigation for options + nav.
- Submit gated until all questions are answered; restart + resume supported.
- Result screen animates count-up value (~1.1s) and fade/scale entrance.
- Uses theme tokens (colors, fonts, radii) to ease tweaks.

## Time Spent
- ~4 hours (scaffolding, styling, animation, accessibility polish).


