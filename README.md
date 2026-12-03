# Mindora

An animated, responsive marketing site for Mindora — a calmer kind of mental
health intelligence. Built with the Next.js App Router, React 19, Motion and
Tailwind-free handcrafted CSS.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

For a production check:

```bash
npm run build
npm run start
```

## What is included

- **Hero** — forest photograph and muted motion layer, staggered serif headline,
  magnetic CTA, frosted sleep / biomarkers / HRV cards with pointer tilt, animated
  counters, sleep bars and an HRV path draw.
- **Landing sections** — proof strip, interactive morning check-in, benefits,
  scroll-linked three-step process, member-story carousel and closing CTA.
- **Navigation** — fixed glass header with section-aware links, scroll progress,
  full-screen mobile menu, escape-to-close and scroll lock.
- **Responsive composition** — the hero keeps its original `--u` scaling at
  desktop sizes, then reflows into a scrollable card rail on tablets and a
  stacked card layout on phones.
- **Accessibility** — semantic landmarks, skip link, visible focus states,
  keyboard-operable controls, `aria-live` check-in updates and reduced-motion
  fallbacks for every major animation.

## Structure

```
app/            layout, page, global design system, favicon
components/     page sections, hero, header, footer and UI primitives
lib/content.ts  all copy and data
public/         local images and the background video
index.html      original single-file design reference
```

All imagery and video are served locally; no remote asset requests are made at
runtime.
