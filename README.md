# Sreeramkumar K — Portfolio

A premium, minimal personal portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL in your browser.

## Build for production

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Customize your content

All personal content (name, roles, about text, skills, experience, projects, education, achievements, contact details) lives in a single file:

```
src/data/portfolioData.js
```

Edit that file to update the site — no need to touch components.

## Add your resume

Place your resume PDF at `public/resume-sreeramkumar-k.pdf` (referenced from `src/data/portfolioData.js` as `resumeUrl`).

## Add an OG image

Place a 1200×630 image at `public/og-image.png` for social share previews.

## Folder structure

```
src/
  components/   Reusable UI building blocks (Navbar, Hero, sections, effects)
  data/         Single source of truth for all portfolio content
  hooks/        Custom hooks (theme, typing effect, count-up)
  App.jsx       Page composition
  main.jsx      React entry point
  index.css     Tailwind layers + global styles
```

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 3 (dark mode via class strategy)
- Framer Motion (page/scroll/hover animations)
- React Icons (Heroicons + Font Awesome sets)
