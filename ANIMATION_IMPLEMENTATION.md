# Animation Implementation Guide

## Overview

The Thinkable Innovations website uses a lightweight, dependency-free motion system built on
native CSS transitions/keyframes plus a single shared `IntersectionObserver`. No animation
library (Framer Motion, Motion, GSAP, etc.) was added to `package.json`; existing dependencies
remain the only runtime dependencies. Animations are transform/opacity based, respect
`prefers-reduced-motion`, and never hide content when JavaScript or observers are unavailable.

## Motion Architecture

| Piece | File | Responsibility |
|---|---|---|
| Design tokens, keyframes, utilities | `app/globals.css` | CSS custom properties, keyframes, reveal/stagger rules, hover transitions, accordion/modal/menu/chat transitions, reduced-motion overrides |
| Reveal variants | `lib/motion.ts` | `RevealVariant` union, variant-to-class map, shared timing constants |
| Shared observer | `lib/observer.ts` | One lazy `IntersectionObserver` for the whole page; observes each element once and unobserves after reveal |
| Reveal / Stagger wrappers | `components/motion/Reveal.tsx` | Reusable client wrappers for scroll-triggered reveals and staggered grids/lists |
| CountUp | `components/motion/CountUp.tsx` | Optional once-on-view numeric counter with SSR/no-JS/reduced-motion final-value output |
| Motion exports | `components/motion/index.ts` | Barrel exports |
| Route transition wrapper | `app/template.tsx` | Subtle page fade on client-side navigation |

### Why no animation library?

The requested motion language (fade, fade-up, fade-left/right, scale, stagger, hover,
accordion, modal, menu, chat) is achievable with native CSS keyframes/transitions and one
shared observer. Avoiding a library keeps the bundle small, keeps most sections as Server
Components, and avoids hydration/initial-load overhead.

## Motion Tokens

Defined in `app/globals.css` under `:root`:

| Token | Value | Use |
|---|---|---|
| `--ease-out-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | Standard premium ease-out for reveals, hovers, panels |
| `--ease-in-out-soft` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetrical ambient loops (orbs, scan line, bar sheen) |
| `--duration-hover` | `180ms` | Button/link/input hover & focus |
| `--duration-fast` | `220ms` | Small state transitions |
| `--duration-reveal` | `600ms` | Scroll reveal |
| `--duration-enter` | `650ms` | Page-load/hero entrance |
| `--duration-slow` | `750ms` | Slow accent transitions |
| `--reveal-distance` | `22px` | Slide-up/left/right distance |
| `--stagger-step` | `70ms` | Default delay between staggered children |

Tailwind `@theme` tokens also expose `animate-fade-in`, `animate-fade-in-up`,
`animate-fade-in-left`, `animate-fade-in-right`, `animate-scale-in`, and `animate-tab-in`
mirroring the CSS keyframes.

## Keyframes

| Keyframe | Used for |
|---|---|
| `fadeIn` | Route transition, overlay fade, `fadeIn` variant |
| `fadeInUp` | Page-load `.enter`, default reveal `fadeInUp` |
| `fadeInLeft` / `fadeInRight` | Directional reveals (converted to vertical on small screens) |
| `scaleIn` | Hero preview card / `scaleIn` variant |
| `tabIn` | Tab panel switches (`.tab-panel-enter`) |
| `feedbackIn` | Form error summary / prepared-enquiry swap / field errors |
| `overlayIn` | Modal and mobile-menu backdrops |
| `modalPanelIn` | Modal panel, WhatsApp chat panel |
| `mobileMenuPanelIn` | Mobile navigation drawer |
| `ambientDrift` | Hero ambient orbs (`.ambient-orb`, 16s alternate drift/scale) |
| `previewScan` | Hero preview scan line (`.preview-scan::after`, 6.5s linear) |
| `livePulse` | Live status dot in the hero preview (`.live-dot`, 2.4s) |
| `barSheen` | Progress bar sheen in the AI preview tab (`.sheen-bar::after`, 3.2s) |

## Reusable Variants

`components/motion/Reveal.tsx` exports `Reveal` and `Stagger`.
`lib/motion.ts` defines the variant names:

- `fadeIn` → `.reveal-fade`
- `fadeInUp` → `.reveal-up`
- `fadeInLeft` → `.reveal-left`
- `fadeInRight` → `.reveal-right`
- `scaleIn` → `.reveal-scale`
- `staggerContainer` / `staggerItem` → `Stagger` container with `.reveal` children

Example:

```tsx
import { Reveal, Stagger } from '@/components/motion/Reveal';

<Stagger className="grid gap-6 md:grid-cols-2" step={80}>
  <Reveal variant="fadeInUp" className="card p-6">...</Reveal>
  <Reveal variant="fadeInUp" className="card p-6">...</Reveal>
</Stagger>
```

### How reveal visibility works

1. The inline theme script in `app/layout.tsx` adds `motion-ready` to `<html>` only when
   `prefers-reduced-motion` is not set.
2. `html.motion-ready .reveal` starts hidden (`opacity: 0`, small translate/scale) and
   transitions to visible when `Reveal` adds `is-visible`.
3. `Reveal` uses the single shared observer from `lib/observer.ts`; each element is
   unobserved after its first reveal so content never re-animates when scrolling back.
4. If JavaScript is disabled, hydration/observers fail, or `IntersectionObserver` is missing,
   `motion-ready` is never added (or is removed by a 2.5s fail-safe), so content is fully
   visible. The observer also reveals immediately when `IntersectionObserver` is undefined.

`priority` on `SectionHeader` switches the first heading of a page (or hero) to the CSS-only
`.enter` entrance (`400–700ms`) so above-the-fold headings never wait for an observer.

## Page-Load / Entrance System

CSS classes in `app/globals.css`:

- `.enter` (fade + 20px slide-up), `.enter-fade`, `.enter-scale`, `.enter-left`,
  `.enter-right`
- Delay controlled via `--enter-delay` inline custom property
- Duration controlled via `--enter-duration` (default `650ms`), fill mode `backwards` so
  content is not left transformed after the animation ends

Applied to:

- Hero eyebrow (`0ms`), H1 (`80ms`), description (`170ms`), CTAs (`260ms`), domains
  (`350ms`), preview card (`300ms`, `700ms` scale-in)
- Navbar header (`.enter-fade`)
- About page heading
- Legal page headings
- 404 / error / global-error content
- Route template (`.page-enter`, `340ms` fade)

## Scroll-Triggered Animations by Area

| Area | Component(s) | Animation behavior |
|---|---|---|
| Navbar | `components/layout/Navbar.tsx` | Fade-in on load, scroll-aware border/shadow transition, active link state, hover/focus transitions, mobile drawer fade+scale with staggered links, Escape/focus trap/scroll lock/restored focus |
| Footer | `components/layout/Footer.tsx` | Staggered fade-up columns, animated underline links, contact icon/link hover transitions |
| Hero | `components/sections/HeroSection.tsx` | Sequential page-load entrance, tab fluid background/color transitions, tab panel `tabIn` on switch |
| Introduction | `components/sections/IntroductionSection.tsx` | Header fade-up, two cards slide in from left/right with stagger, CTA fade |
| About | `components/sections/AboutSection.tsx` | Page-load heading, scroll reveals for bio/vision/mission/approach/founder/closing cards, staggered pillars and client tags |
| Services | `components/sections/ServicesSection.tsx` | Server component; shared animated `Accordion` with smooth grid-row expand/collapse, chevron rotation and staggered reveal |
| Tech Focus | `components/sections/TechFocusSection.tsx` | Header/tab list/panel reveals, active-tab color/border transition, keyed panel `tabIn`, staggered deliverable entrance |
| Products | `components/sections/ProductsSection.tsx` | Header reveal, staggered product cards with hover lift/border/shadow, card CTA arrow slide, tag hover transitions |
| Industries | `components/sections/IndustriesSection.tsx` | Staggered card grid, hover lift, icon/tag transition |
| Education & Printing | `components/sections/EducationAndPrintingSection.tsx` | Staggered card grid, hover lift, tag transition |
| Why Choose Us / Process | `components/sections/WhyChooseUsAndProcess.tsx` | Staggered advantage cards and process steps, quote/CTA reveals, hover lift |
| Portfolio | `components/sections/PortfolioSection.tsx` | Working industry filter with `aria-pressed` active state, staggered project cards, hover lift, `CountUp` stats on scroll, filter transitions |
| Insights | `components/sections/InsightsSection.tsx` | Staggered article cards, hover lift, modal open/close fade+scale, keyed article content `tabIn` |
| FAQ | `components/sections/FaqSection.tsx` | Server component; shared animated `Accordion` (first item open by default) |
| Contact / Quote | `components/sections/ContactAndQuoteSection.tsx` | Header reveal, left/right card reveals, input focus/invalid transitions, error summary/field error `feedbackIn`, prepared-enquiry swap `feedbackIn` |
| WhatsApp button | `components/layout/WhatsAppFloatingButton.tsx` | Fixed bottom-right placement, chat panel fade+scale anchored bottom-right, hover/active button feedback, Escape to close |
| Loading | `app/loading.tsx` | Subtle listed status spinner using `motion-reduce:animate-none` and `.enter` |
| Modal | `components/ui/Modal.tsx` | Backdrop fade + panel scale/slide enter, CSS exit transition while content stays mounted, existing focus trap/Escape/scroll-lock/a11y preserved |
| Theme toggle | `components/ui/ThemeToggle.tsx` | Sun/moon cross-fade + rotate/scale icon swap, hover/active feedback |
| Legal pages | `app/privacy-policy/page.tsx`, `app/terms/page.tsx` | Heading entrance and staggered section reveals |
| 404 / Error | `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx` | Sequential entrance for icon/heading/message/actions |

## Interactions & States

- Buttons: `.btn-primary`, `.btn-secondary`, `.btn-ghost` use `180ms` transitions (opacity,
  border/background, color, 1px lift on hover, press scale).
- Cards: `.card-hover` lifts `4px` and transitions border/shadow only on hover-capable
  pointers (`@media (hover: hover) and (pointer: fine)`), preventing sticky hover on touch.
- Links: `.link-underline` uses `scaleX` on a pseudo-element (`180ms`) instead of animating
  layout-affecting properties.
- Inputs: `.input-field` transitions border, subtle box-shadow ring and background; invalid
  fields thicken border via `aria-invalid="true"`.
- Accordion: `grid-template-rows: 0fr → 1fr` with `overflow: hidden` and inner opacity/translate
  transition (`320ms`), plus chevron rotation (`300ms`).
- Modal / mobile menu / chat panel: stay mounted during exit (`data-state="closed"` or delayed
  unmount) so enter/exit transitions can play; closed states use `opacity: 0`, `visibility:
  hidden`, `pointer-events: none` / `aria-hidden`.
- Tabs: `tabIndex` roving focus + arrow keys preserved; panel keyed by active tab replays
  `tabIn` (`360ms`).

## Performance Notes

- No animation dependency added; runtime JS is limited to small client wrappers.
- Most sections remain Server Components; only interactive components (Navbar, Hero, TechFocus,
  Portfolio, Insights modal, Contact form, Navbar mobile menu, WhatsApp chat, Accordion,
  ThemeToggle, Modal, CountUp, Reveal/Stagger wrappers) ship client JS.
- One shared `IntersectionObserver` instance serves every reveal and counter; elements are
  unobserved after first trigger.
- Animations use `opacity` and `transform` (with `translate3d`/`scale`), not width/height/top/left.
  Accordion expand uses CSS grid-row interpolation on the panel wrapper and is the only
  intentional height-like transition.
- `will-change: opacity, transform` is applied only while an element is pending reveal and
  cleared once `is-visible` is set.
- Horizontal reveal variants collapse to vertical slide-ups under `767px` to avoid horizontal
  overflow.
- Counters use `requestAnimationFrame`, run once, and display the exact final value on SSR,
  no-JS, and reduced-motion.

## Accessibility & Reduced Motion

- `prefers-reduced-motion: reduce`:
  - CSS animations/transitions are reduced to `0.01ms` with zero delay/iteration.
  - `.reveal` is forced visible (`opacity: 1; transform: none`).
  - Smooth scrolling is disabled.
  - The pre-hydration script does not add `motion-ready`.
  - Image zoom and hover transforms are disabled.
  - Cinemagraph ambience (`.ambient-orb`, `.live-dot`) is paused, and the scan line /
    sheen overlay pseudo-elements are hidden.
- Content is visible without JavaScript; no content depends on an animation completing to
  become readable or interactive.
- Focus-visible outlines remain intact; animated wrappers do not remove focus styles.
- Modals/menus/chat preserve dialog roles, `aria-modal`, labelled-by, Escape close, focus trap
  where applicable, and focus restoration to the trigger.
- Accordions use `aria-expanded`, `aria-controls`, `role="region"`, `aria-labelledby`, and
  `aria-hidden` on collapsed panels.
- Decorative animated elements are `aria-hidden="true"`; animated counter output is
  duplicated with screen-reader-only final text.

## Intentionally Non-Animated Components

- Existing static icon illustrations (`components/ui/AppIcon.tsx` and shared Lucide icons) have
  no continuous motion.
- `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`, JSON-LD (`components/seo/JsonLd.tsx`),
  and metadata exports are non-visual and unchanged.
- `context/ThemeContext.tsx` theme state logic and local storage persistence are untouched;
  only the toggle button presentation animates.
- Form validation/handoff logic in `lib/enquiry.ts` and the honest WhatsApp/email handoff flow
  are unchanged.
- CSS-only ambient cinemagraph details (hero orbs, preview scan line, live dot, progress
  bar sheen) are transform/opacity/box-shadow keyframes with no JS timers; they are
  disabled under `prefers-reduced-motion`. No video, canvas, parallax or continuous JS
  animation loops are used.

## Verification

- `npm run lint` — passes with 0 warnings/errors
- `npm run typecheck` — passes
- `npm test` — 4 files / 12 tests pass
- `npm run build` — passes (all routes generated)

Reduced-motion, light/dark themes, mobile responsiveness, and console/hydration behavior should
be spot-checked in a browser after deployment or via `npm run dev`.
