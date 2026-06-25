# Northwind — Next.js Landing Page

A complete, responsive marketing landing page built with **Next.js (App Router)**,
**TypeScript**, and **Tailwind CSS v4**. It serves as the public entry point for
visitors and demonstrates a modern, production-ready landing-page structure.

## Sections

- **Header** — sticky navigation with a responsive mobile menu
- **Hero** — headline, dual CTAs, trust badges, and a stylized product preview
- **Logo cloud** — "trusted by" social proof
- **Features** — six-card feature grid with inline SVG icons
- **Stats** — key metrics band
- **Testimonials** — customer quotes with star ratings
- **Pricing** — three-tier pricing with a highlighted plan
- **FAQ** — accessible accordion (native `<details>`)
- **CTA** — closing conversion band
- **Footer** — link columns and social icons

## Tech

- Next.js App Router with React Server Components by default (only the header is a
  client component, for the mobile menu)
- Tailwind CSS v4 with CSS-variable design tokens and automatic dark mode
- System font stack (no build-time font fetching) and inline SVG icons — zero
  external/runtime asset dependencies
- SEO metadata (title template, description, Open Graph, Twitter card, favicon)

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

## Scripts

```bash
pnpm dev      # start the dev server
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint     # run ESLint
```
