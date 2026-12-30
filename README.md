# Thinkable Innovations Website

Marketing website for **Thinkable Innovations**, a Bangalore-based software development and digital solutions proprietorship. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and lucide-react.

## Getting started

Requires Node.js 22+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler with no emit |
| `npm test` | Run the Vitest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run assets` | Regenerate service illustrations, OG image and app icons with Sharp |

## Project structure

- `app/` — routes, metadata, sitemap, robots, manifest, icons, error/loading/404 pages
- `components/layout/` — Navbar, Footer, WhatsApp floating button
- `components/sections/` — page sections (mostly server components; interactive islands are `'use client'`)
- `components/ui/` — shared UI primitives (Modal, ThemeToggle, AppIcon, SectionHeader)
- `components/seo/` — JSON-LD helper
- `context/ThemeContext.tsx` — light/dark theme store persisted to `localStorage` (`thinkable_theme`)
- `data/siteData.ts` — company details, services, products, industries, portfolio, insights, FAQs
- `lib/enquiry.ts` — quote form options, validation and WhatsApp/email message builders
- `lib/site.ts` — site URL/name/OG constants, metadata helper and JSON-LD
- `scripts/generate-assets.mjs` — generates `.webp` service illustrations, OG image and icons

## Theming

All colors are defined centrally in `app/globals.css` as CSS custom properties for light and dark themes. Only `#FFFFFF`, `#000000` and black/white opacity values are used. Components consume semantic Tailwind utilities (`bg-background`, `text-foreground`, `border-border`, `card`, `btn-primary`, etc.) rather than palette colors. Fonts are loaded once in `app/layout.tsx` via `next/font` (Plus Jakarta Sans for body, Space Grotesk for display/headings).

## Contact / quote form integration

This project has **no backend** for form submission. The form validates on the client, then prepares the enquiry and offers two honest hand-offs:

1. **WhatsApp** — opens `https://wa.me/...` with the message pre-filled.
2. **Email** — opens the visitor's mail client (`mailto:...`) with subject and body pre-filled.

Nothing is stored or transmitted by the site, and no success message is shown until the visitor sends the message in WhatsApp or their email app. The UI states this explicitly. To connect a real backend later, add a route handler or Server Action and replace the `prepared` hand-off step in `components/sections/ContactAndQuoteSection.tsx`; keep the existing validation in `lib/enquiry.ts`.

## Configuration

- `NEXT_PUBLIC_SITE_URL` — optional canonical site URL (defaults to `https://thinkableinnovations.com`), read in `lib/site.ts`.
- Company contact details, services, products, portfolio items and FAQs live in `data/siteData.ts`.

## Security headers

`next.config.ts` disables `X-Powered-By` and adds `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and `Cross-Origin-Opener-Policy` headers for all routes. The CSP permits inline styles/scripts required by Next.js; tighten with nonces if deploying behind a setup that supports them.

## Next.js agent feedback

`next.config.ts` keeps `experimental.agentFeedback` enabled per the project owner's request. If you do not want local dev to write agent feedback instructions into `AGENTS.md`, remove that flag.
