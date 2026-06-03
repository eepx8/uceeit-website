# uCeeIt Website

Marketing site for uCeeIt — built with Next.js, TypeScript, styled-components, and GSAP scroll animations.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **styled-components** with SSR
- **SASS** for design tokens and base styles
- **GSAP + ScrollTrigger** for feature card stacking
- **Lenis** for smooth scrolling

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | ESLint |

## Project structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout, fonts, providers
│   ├── page.tsx         # Home page
│   └── globals.scss     # Global style entry
├── components/
│   ├── Hero/
│   ├── FeatureCards/
│   ├── Pricing/
│   ├── CtaBlock/
│   ├── Navigation/
│   ├── Footer/
│   ├── Button/
│   └── SmoothScroll/
├── lib/
│   ├── scroll.ts
│   └── styled-components.tsx
└── styles/
    ├── _variables.scss
    ├── _mixins.scss
    ├── _globals.scss
    └── breakpoints.ts
```

## Content

All content is hardcoded in components — no CMS or external docs integration.
