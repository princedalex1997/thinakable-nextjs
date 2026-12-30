# Website Audit Report — Thinkable Innovations

**Audit date:** 2026-12-29
**Project:** `thinkable-nextjs` (Thinkable Innovations marketing website)
**Scope:** Full source review, build/type/lint/dependency checks, production-server smoke tests, and headless-Chrome rendering/behaviour verification at desktop, tablet, and mobile widths.
**Method:** Static analysis of all files under `app/`, `components/`, `context/`, `data/`, and `types/`; `next build`; `tsc --noEmit`; `eslint`; `npm audit`; local production server (`next start`) with HTTP checks; Chromium 150 via DevTools Protocol for layout, console, network, and interaction checks.
**Constraint complied with:** No application source or configuration files were modified during the original audit. This report was the only file created at audit time.

> **Remediation update:** All 40 findings were subsequently addressed in an implementation pass. See **Section 15 — Remediation Outcomes** for per-issue changes, modified files, verification evidence and final statuses. Sections 1–14 preserve the original audit findings and baseline measurements.

---

## 1. Executive Summary

### Overall condition

The project is a **visually rich, TypeScript-strict, statically generated Next.js 16 marketing site** for Thinkable Innovations. It builds successfully and renders all nine routes with clean client-side hydration: **no console errors, uncaught exceptions, or failed requests were observed** on the tested desktop routes. The design system is consistent and the responsive layouts did **not** produce horizontal scrolling at 320–1440 px (one 320 px floating-panel clipping issue aside).

However, the site has **serious production-readiness gaps** in three areas:

1. **Lead capture is non-functional.** The contact/quote form never sends data anywhere. It waits 600 ms and displays a success screen claiming the team "has received your details." Every enquiry submitted through the form is silently lost. This is the single most damaging issue for a lead-generation website.
2. **Security/dependency health.** `package.json` pins `next@16.4.1`. The Next.js build tool itself aborts the first build with a `SecurityFatalError` warning that this version is affected by a known vulnerability, and `npm audit` reports three production Next.js advisories (including cache-poisoning / cross-user cache disclosure in Cache Components, which this project enables). An upgrade to `next@16.5.3` is available. Security response headers are also absent.
3. **Discoverability and accessibility.** All internal navigation is implemented with JavaScript `onClick` buttons instead of `<a href>` links — there are **zero crawlable internal links** on any page. Seven of nine routes have **no `<h1>`**, every subpage title has a **duplicated "| Thinkable Innovations" suffix**, the Open Graph image returns **404**, and the `/quote` page has **no server-rendered content** (only a Suspense fallback). Form inputs are not programmatically labelled and modals have no dialog semantics or keyboard dismissal.

### Main technical concerns

- Non-functional form presented as successful (critical data loss / false confirmation).
- Known vulnerable Next.js version in production, plus missing security headers.
- JS-only navigation / zero internal anchors and missing H1s (SEO + no-JS accessibility).
- `/quote` not server-rendered; service preselection from CTAs is broken or ignored.
- Theme flash (light SSR → dark after hydration), custom fonts preloaded but never applied.
- Heavy client bundle for a content site (~242–260 KB gzip JS per route; 154 KB raw CSS) and duplicate/unused dependencies.
- Broken tooling hygiene: ESLint fails (68 errors / 234 warnings, mostly from a committed `.history/` folder), no tests, no error boundary.

### Most important findings

| # | Finding | Severity |
|---|---------|----------|
| 1 | Contact/quote form discards submissions and displays a false success message (`ContactAndQuoteSection.tsx`) | **Critical** |
| 2 | `next@16.4.1` flagged by build security fatal error and 3 production npm advisories; fix `next@16.5.3` | **Critical** |
| 3 | Zero crawlable internal links; navigation is JS-only buttons | **High** |
| 4 | `/quote` ships only a Suspense fallback (no form/content in HTML) | **High** |
| 5 | Core form fields have no associated labels, IDs, or `name` attributes | **High** |
| 6 | Preselected service/requirement is not in the dropdown options; UI shows "Website" instead | **Medium** |
| 7 | Duplicate page-title suffix on 8 routes; missing `/og-image.jpg` (404) | **Medium** |
| 8 | Missing H1 on 7 of 9 routes | **Medium** |
| 9 | Fonts loaded and preloaded (~77 KB) but never applied; body uses system font stack | **Medium** |
| 10 | Theme flash on every load; `.dark` class is only added after hydration | **Medium** |

---

## 2. Project Overview

### Technologies used

| Area | Technology / Version |
|------|----------------------|
| Framework | Next.js **16.4.1** (App Router, Turbopack build, Cache Components enabled) |
| UI library | React **19.3.0**, React DOM **19.3.0** |
| Language | TypeScript **5.9.3** (`strict: true`), no `any`-free guarantee (see lint) |
| Styling | Tailwind CSS **4.3.3** via `@tailwindcss/postcss`; global CSS is 4 lines |
| Animation | `motion` **14.2.0** (`motion/react`); `framer-motion` **14.2.0** installed but never imported |
| Icons | `lucide-react` **1.57.0** |
| Fonts | `next/font/google`: Plus Jakarta Sans (300–800 + italic), Space Grotesk (500–700), exposed as CSS variables |
| Linting | ESLint **9** flat config with `eslint-config-next` **16.4.1** |
| Testing | None configured (no test script, no runner) |
| Database / API / Auth | **None present** — no API routes, no ORM, no auth, no `process.env` usage |
| State management | Local component state + one `ThemeContext` (no external store) |
| Deployment config | None in repo (no `vercel.json`, Dockerfile, CI workflow, or `.env*` files) |

### Architecture

- **All routes are statically prerendered** client shells with thin server `page.tsx` files exporting `metadata` and rendering a `'use client'` page wrapper (`components/pages/*PageClient.tsx`).
- A single `ClientLayout` (`components/layout/ClientLayout.tsx`) wraps every page with `ThemeProvider`, fixed `Navbar`, `Footer`, `WhatsAppFloatingButton`, and three modals.
- Content is hard-coded in `data/siteData.ts` (783 lines) with domain types in `types/index.ts`.
- Conversion flow is: CTA → `router.push('/quote?service=...')` → `ContactAndQuoteSection` → simulated submit → WhatsApp deep link.
- No server-side data fetching, API integration, database, authentication, or middleware exists. The only dynamic route is `/sitemap.xml` (`ƒ` in build output).

### Application structure

```
app/                          Layout, global CSS, metadata, robots, sitemap, 9 routes
  about|contact|industries|insights|portfolio|products|quote|services/page.tsx
  loading.tsx, not-found.tsx
components/
  layout/   ClientLayout, Navbar, Footer, WhatsAppFloatingButton
  pages/    Client wrappers for each route
  sections/ Hero, Introduction, About, Services, TechFocus, Products,
            Industries, EducationAndPrinting, WhyChooseUsAndProcess,
            Portfolio, Insights, Faq, ContactAndQuote
  ui/       Modals (PrivacyPolicy, Terms, ServiceDetail), ThemeToggle
context/      ThemeContext.tsx
data/         siteData.ts
types/        index.ts
assests/      test.png (1.23 MB placeholder image, imported 8 times)
public/       Default create-next-app SVGs only (no og-image.jpg)
.history/     100 tracked editor-history snapshots (1.2 MB)
```

### Routes

`/`, `/about`, `/services`, `/products`, `/industries`, `/portfolio`, `/insights`, `/contact`, `/quote`; plus `/robots.txt` and `/sitemap.xml`. All returned HTTP 200 in production mode; an unknown URL correctly returned 404.

---

## 3. Critical Issues

### 3.1 Enquiry and quote form never sends data (**BUG-001**)
`components/sections/ContactAndQuoteSection.tsx:77-86, 213-240`

```ts
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitting(true);
  // Simulate reliable dispatch
  setTimeout(() => {
    setSubmitting(false);
    setSubmitted(true);
  }, 600);
};
```

- **Problem:** No `fetch`, form action, email service, or API route is called. The success screen (`Requirement Received! ... The Thinkable Innovations team have received your details`) is shown unconditionally for every submission. The same component is used on `/`, `/contact`, `/quote`, and `/services`.
- **Verified in browser (/contact):** Filled all required fields and clicked "Send Enquiry & Request Quote". After 1.2 s the success panel appeared with the entered name. `performance` resource entries contained **zero** `fetch`/XHR requests and the network log showed **no requests** after submit.
- **Impact:** Every lead submitted through the form is lost while the user is told it was received. The only real path is the optional WhatsApp link shown afterward.
- **Fix:** Implement a real server endpoint (e.g., `/api/enquiry` route handler or server action) with server-side validation, spam protection, durable storage/email delivery, error states, and only show success on a confirmed 2xx response. If a backend is intentionally out of scope, remove the false success claim and make WhatsApp/email the explicit submission mechanism.
- **Severity:** Critical — **Status:** Confirmed.

### 3.2 Vulnerable Next.js version in production (**SEC-001**)
`package.json:15`, `package-lock.json`, `next.config.ts:8-9`

- **Problem:** `next@16.4.1` is installed. The first `npm run build` completed compilation/prerender and then **aborted with exit code 1**:
  `Error [SecurityFatalError]: Your version of Next.js is affected by a known security vulnerability. ... Reference: https://registry.npmjs.org/-/npm/v1/security/advisories/bulk`.
  A retry continued with the warning `Your version of Next.js is affected by a known security vulnerability`. `npm audit --omit=dev` independently reports Next.js advisories including:
  - Cross-client response injection/disclosure in self-hosted apps forwarding fetched responses (`GHSA-pc58-hwjq-p385`)
  - Cross-user cache disclosure and poisoning in `use cache` with binary arguments (`GHSA-rhh4-g77r-r9qj`)
  - Cache poisoning of shared fallback shells in Cache Components (`GHSA-vvgp-ww4w-46vf`)
  The fix is `next@16.5.3` (outside the current range). The project enables `cacheComponents: true`, which is the subsystem named in two advisories.
- **Impact:** Known framework-level vulnerabilities in production; build pipeline fails on first run in environments that treat the security abort as fatal.
- **Fix:** Upgrade to `next@16.5.3` (or latest patched 16.x), review the Cache Components advisories against this app, regenerate the lockfile, and re-run build/audit. Note: recommendations from the build output also suggest a security upgrade workflow; it was **not** run during this audit because the task prohibited code modifications.
- **Severity:** Critical — **Status:** Confirmed (build output + `npm audit`).

---

## 4. Functional Issues

### 4.1 Navigation uses buttons instead of links; zero crawlable internal links (**BUG-002**)
`components/layout/Navbar.tsx:14-22, 62-72, 79-90, 122-129, 169-181`; `components/layout/Footer.tsx:83-89, 107-113`

- **Problem:** Every navigation destination is a `<button onClick={() => router.push(...)}>` (or `navigate()`); there is no `<Link>` or `<a href="/...">` anywhere for internal pages. In the rendered HTML, all nine routes have **0 internal anchors** (`grep` of `<a href="/`). Only `tel:`, `mailto:`, and `wa.me` anchors exist (2–5 per page).
- **Why it matters:** Search crawlers cannot discover internal pages via links, users cannot open pages in a new tab or copy link addresses, and navigation breaks entirely without JavaScript. It also removes native link keyboard/link semantics.
- **Steps to verify:** `curl http://localhost:3100/ | grep -o '<a href="/' | wc -l` → `0` on every route.
- **Fix:** Replace navigation buttons with `next/link` `<Link href>`; keep `<button>` only for actions. Add visible breadcrumb/internal links where useful.
- **Severity:** High — **Status:** Confirmed.

### 4.2 `/quote` has no server-rendered content (**BUG-003**)
`components/pages/QuotePageClient.tsx:9-35`; `app/quote/page.tsx`

- **Problem:** `QuoteContent` calls `useSearchParams()` and is wrapped in `<Suspense fallback={<div className="pt-24 min-h-screen" />}>`. Because of the client-boundary + Suspense pattern, the prerendered `/quote` HTML contains **no form and no page copy** — only navbar/footer and the empty fallback. `curl /quote` HTML contains 0 occurrences of "Tell Us What You Want to Build" and 0 `<form>` elements, while `/contact` contains both.
- **Impact:** The primary conversion page is blank in initial HTML/no-JS and provides no crawlable page content or metadata context. It also adds a render-blocking hydration dependency for the most important page.
- **Fix:** Read the `service` query parameter in the server component (`searchParams` prop in `app/quote/page.tsx`) and pass it as a prop to the form, eliminating `useSearchParams`/Suspense fallback; or render a meaningful static shell/fallback. Ensure the form is present in SSR HTML.
- **Severity:** High — **Status:** Confirmed (curl + rendered HTML).

### 4.3 Preselected requirement does not match dropdown options (**BUG-004**)
`components/sections/ContactAndQuoteSection.tsx:29-58, 314-324`; `components/pages/ContactPageClient.tsx:18`; `components/pages/ServicesPageClient.tsx:30`; `components/pages/QuotePageClient.tsx:12`

- **Problem:** `requirementType` is initialized from `initialService`, but the `<select>` only renders the fixed `requirementOptions` array (`Website`, `Web Application`, ..., `Other`). Many callers pass values not in that list:
  - `/contact`: `"General Enquiry"` → not in options
  - `/services`: `"Custom Software Development"` → not in options (only `"Custom Software"`)
  - `/quote?service=Education%20ERP` → not in options
  - Many CTAs pass `"Custom Workflow Analysis"`, `"Product Pilot: …"`, `"Pilot Interest: …"`, `"Industry Consultation: …"`, `"Education Technology / ERP"`, `"Institutional Printing Solutions"`, `"General Technology Consultation"`, etc. → none in options
  With React, a `<select>` whose value has no matching option displays the **first option** (`Website`) while component state remains the unmatched string. When the user submits, the WhatsApp text uses the *state* value while the visible field shows `Website`.
- **Verified:** On `/contact`, the rendered select DOM value is `Website` while state is `General Enquiry`. On `/quote?service=Education%20ERP`, the select shows `Website` (`selectedIndex: 0`). On `/services`, same mismatch for `Custom Software Development`.
- **Fix:** Either map incoming `service`/`serviceType` values to valid option values, dynamically include the incoming value as an option, or replace the fixed select with a text/combobox field for service context. Initialize with a valid value and keep UI and state consistent.
- **Severity:** Medium — **Status:** Confirmed (browser).

### 4.4 Quote form state does not update on query change (**BUG-005**)
`components/pages/QuotePageClient.tsx:9-22`; `components/sections/ContactAndQuoteSection.tsx:29-39`

- **Problem:** `initialService` is read once via `useState` initializer. When already on `/quote?service=Website` and clicking the header "Get a Quote" CTA (`router.push('/quote?service=Custom%20Software')`), the URL updates but the mounted form keeps its old state/selection.
- **Verified:** Navigated to `/quote?service=Website`, clicked `#header-quote-cta-btn`; URL became `/quote?service=Custom%20Software` while the select stayed `Website`.
- **Fix:** Derive form state from the current search param (server-provided prop or `useEffect` sync with keyed remount), or remount form on param change (`key={service}`).
- **Severity:** Low — **Status:** Confirmed.

### 4.5 Services page absent from primary navigation (**BUG-006**)
`components/layout/Navbar.tsx:14-25, 77`

- **Problem:** `navLinks` is `Home, About Us, Products, Industries, Portfolio, Insights, Contact` — the main `/services` route is not present, despite the home CTA "Explore Our Services", "Services" being a core offering, and `/services` appearing in sitemap priority 0.95. Users can only reach Services via footer buttons or home scroll section. Also `isActive = pathname === link.href` only matches exact paths (no nested-route highlighting).
- **Fix:** Add `{ label: 'Services', href: '/services' }` to `navLinks`; use `<Link>` and `aria-current="page"`; consider `pathname.startsWith` for active state.
- **Severity:** Medium — **Status:** Confirmed.

### 4.6 Misleading CTA labels trigger quote navigation (**BUG-007**)
`components/sections/ProductsSection.tsx:178-183`; `components/pages/ProductsPageClient.tsx:25`; `components/pages/IndustriesPageClient.tsx:22-27`

- **Problem:**
  - "View Full Specifications" (`ProductsSection`) calls `onSelectProduct(activeProduct)`, which is wired in `ProductsPageClient` and `HomePageClient` to `handleOpenQuote('Product Pilot: …')` → routes to `/quote` instead of showing product specifications.
  - On `/industries`, "Explore Education Focus" calls `handleOpenQuote('Education Technology')` → routes to `/quote`, even though the same page renders `EducationAndPrintingSection` immediately below (and the original home-page handler was meant to scroll to it).
- **Why it matters:** Users expect details/section scroll and instead land on a quote form; expectation mismatch and broken UX.
- **Fix:** Either implement a real specifications view/modal for "View Full Specifications" or rename the button; on `/industries` scroll to `#education-printing-section` for "Explore Education Focus" (or relabel it "Get Education Quote").
- **Severity:** Medium — **Status:** Confirmed (code + browser on products page).

### 4.7 Unreachable `ServiceDetailModal` / no-op prop (**BUG-008**)
`components/layout/ClientLayout.tsx:14, 27-43`; `components/pages/HomePageClient.tsx:55-57`; `components/pages/ServicesPageClient.tsx:25-27`; `components/sections/ServicesSection.tsx:25, 35`

- **Problem:** `selectedService` state is initialized `null` and `setSelectedService` is never called anywhere; both pages pass `onSelectService={() => {}}`, and `ServicesSection` never invokes `onSelectService`. The 202-line `ServiceDetailModal` rendered in `ClientLayout` is dead UI. Unused imports (`ServiceItem`, modal) remain.
- **Fix:** Remove the dead modal/prop or wire service cards to open the modal with the selected service.
- **Severity:** Low — **Status:** Confirmed (grep + browser: no path sets state).

### 4.8 Render-time `window.innerWidth` read in `ServicesSection` (**BUG-009**)
`components/sections/ServicesSection.tsx:271-276`

```tsx
className={`... ${isExpanded && window?.innerWidth >= 768 ? 'grid-cols-2' : 'grid-cols-1'}`}
```

- **Problem:** Reads `window` during render; not reactive to resize (grid stays in whichever state until next re-render), and is an SSR/hydration hazard if the initial render ever had `isExpanded === true`. In the current build SSR only avoids the crash because `isExpanded` starts `false`.
- **Fix:** Use responsive Tailwind classes (`grid-cols-1 md:grid-cols-2`) unconditionally when expanded.
- **Severity:** Low — **Status:** Confirmed (code); runtime resize bug not separately reproduced.

### 4.9 WhatsApp chat panel clipped at 320 px (**BUG-010**)
`components/layout/WhatsAppFloatingButton.tsx:15-22, 51`

- **Problem:** Container is `fixed bottom-6 right-6`; open panel is `w-80` (320 px). At a 320 px viewport the panel's left edge is at **-24 px** (measured via bounding rect: `left: -24, right: 296, width: 320, vw: 320`), clipping the left border/content.
- **Fix:** Use `max-w-[calc(100vw-3rem)] w-80` and responsive right offset (`right-4` on small screens), or `w-[min(20rem,calc(100vw-3rem))]`.
- **Severity:** Low — **Status:** Confirmed (headless Chrome 320×568, panel opened).

### 4.10 `animate-fadeIn` utility does not exist (**BUG-011**)
`components/sections/HeroSection.tsx:204, 248, 272`; `app/globals.css:1-4`

- **Problem:** `.animate-fadeIn` is applied to all three Hero tab panels, but Tailwind v4 only generates built-in keyframes (`bounce`, `ping`, `pulse`); no `--animate-fadeIn` theme variable or `@keyframes fadeIn` is defined in `globals.css`, and the class is absent from the built CSS. Tab-switch content therefore has no fade animation.
- **Fix:** Define `@theme { --animate-fadeIn: fadeIn 0.3s ease-out; }` and `@keyframes fadeIn` in `globals.css`, or remove the class and use `motion` consistently.
- **Severity:** Low — **Status:** Confirmed (built CSS inspection).

---

## 5. UI/UX Issues

### 5.1 Theme flash (FOUC) and dark-by-default without system preference (**UI-001**)
`context/ThemeContext.tsx:26-61`; `app/layout.tsx:123`

- **Problem:** SSR always renders `<html lang="en">` (no `.dark` class, no inline pre-hydration script) while the client initializes `theme = 'dark'` and only toggles `document.documentElement.classList.toggle('dark', ...)` in a post-mount effect. Every visit renders light first, then flips to dark after hydration. Pre-hydration check with JS disabled: `htmlClass: ""`, light background classes apply. The provider also ignores `prefers-color-scheme` and the load effect triggers an ESLint error (`react-hooks/set-state-in-effect`).
- **Fix:** Set the theme class in a blocking inline script in `<head>` from `localStorage`/`prefers-color-scheme`, use CSS `color-scheme`, and initialize client state from a stable value; avoid synchronous `setState` in effect. Add `suppressHydrationWarning` on `<html>` only where needed (already present).
- **Severity:** Medium — **Status:** Confirmed (JS-disabled render, source, lint).

### 5.2 Custom fonts loaded but never applied (**UI-002**)
`app/layout.tsx:6-19, 131-134`; `app/globals.css:1-4`

- **Problem:** `Plus_Jakarta_Sans` and `Space_Grotesk` are configured with `variable: '--font-plus-jakarta'` and `'--font-space-grotesk'`, but `globals.css` never maps Tailwind's `--font-sans`/`--font-display` theme tokens to those variables. Computed styles in Chrome: `body` and `h1` font-family = `-apple-system, "system-ui", "Segoe UI", Roboto, ...`; loaded font faces show status `unloaded`. The build still preloads three `.woff2` files (≈77 KB across preloaded files) on every page, plus all weight/italic variants are requested (thousands of `@font-face` rules listed in DOM fonts), yet none are painted.
- **Impact:** The intended brand typography is never shown; wasted preload bandwidth and render-blocking font resources; extra CSS size.
- **Fix:** In `globals.css` add e.g. `@theme inline { --font-sans: var(--font-plus-jakarta), ui-sans-serif, system-ui, sans-serif; --font-display: var(--font-space-grotesk), sans-serif; }` and apply `font-display` utility where intended; trim requested weights/styles to what is actually used (e.g., italic only if used) or reduce font families.
- **Severity:** Medium — **Status:** Confirmed (browser computed styles + generated CSS).

### 5.3 Placeholder service imagery repeated for all 8 services (**UI-003**)
`data/siteData.ts:9-16, 43, 68, 90, 112, 136, 159, 182, 206`; `assests/test.png`

- **Problem:** `img1`–`img8` all import the same `assests/test.png` (1,376 × 768, **1.23 MB PNG**). Every service card on Home and Services pages shows the same generic image while using distinct `alt` texts (`Custom Software Development`, `Web Development`, etc.). Folder name `assests` is misspelled. `img8` is assigned to printing as well; all eight are duplicates. Files in `public/` are only unused create-next-app SVGs (`next.svg`, `vercel.svg`, etc.), and there is no `og-image.jpg`.
- **Impact:** Misleading/placeholder visuals undermine credibility; source asset is large (runtime Next/Image optimization serves ~13.8 KB at `w=640`, so runtime cost is mitigated but content is still wrong); repository bloat.
- **Fix:** Replace with real, appropriately sized service images (compressed WebP/AVIF in `public/images/services/` or static imports), remove duplicated imports, rename `assests` → `assets`, delete unused boilerplate SVGs and `test.png` once replaced.
- **Severity:** Medium — **Status:** Confirmed.

### 5.4 Error/loading/not-found pages use light-only styling and minimal metadata (**UI-005**)
`app/not-found.tsx:6-20`; `app/loading.tsx:3-13`; `app/` (no `error.tsx` / `global-error.tsx`)

- **Problem:** 404 page uses hard-coded `text-gray-*`, `bg-blue-600` without dark variants, and no page-specific metadata/noindex; global loading overlay is `bg-white/80` and ignores dark mode; there is no custom error boundary. A 404 request does return HTTP 404 (checked) and includes the root title.
- **Fix:** Apply theme tokens/dark variants to these pages; add `metadata` export for not-found; add `app/error.tsx` and `app/global-error.tsx` with logging and retry actions.
- **Severity:** Low — **Status:** Confirmed.

### 5.5 Visual/content caveats
- Decorative Hero blobs extend outside the viewport (`w-150`/`w-225`) but are inside `overflow-hidden` sections; document `scrollWidth` equals viewport at all tested widths (no horizontal scrollbar).
- Numerous labels are tiny (`text-[10px]`, `text-[11px]`) and low-emphasis (`text-slate-400`/`500`); contrast was not measured with an automated tool — see Recommendations (not counted as a confirmed issue).

---

## 6. Performance Issues

Measured locally on the production build (`next build` + `next start`), summing the hashed JS/CSS assets referenced by each route's HTML, with gzip via zlib:

| Route | JS files | JS raw | JS gzip | CSS raw | CSS gzip |
|-------|----------|--------|---------|---------|----------|
| `/` | 12 | 848 KB | 260 KB | 154 KB | 18 KB |
| `/contact` | 11 | 774 KB | 242 KB | 154 KB | 18 KB |
| `/quote` | 11 | 775 KB | 242 KB | 154 KB | 18 KB |

Every page is a client component tree (`'use client'` on all page wrappers and nearly all sections), so the full interaction/animation layer ships on every route.

### 6.1 Heavy client-side JavaScript and unused dependencies (**PERF-001**)
`package.json:12-14, 21`; `components/pages/*.tsx`; `components/sections/*.tsx`

- **Problem:** 242–260 KB gzipped JS + 18 KB gzipped CSS (154 KB raw CSS) per route is heavy for a static marketing site. Drivers include `motion` animations throughout, `lucide-react` icon imports, and client-side wrapping of static content. **`framer-motion@14.2.0` is installed but never imported** (all 26 imports use `motion/react`), and **`@tailwindcss/turbopack` is installed but unused** (its config block is commented out in `next.config.ts`). 23–24 `<script>` tags are present in initial HTML.
- **Fix:** Remove unused dependencies (`framer-motion`, `@tailwindcss/turbopack`); convert static sections (Hero copy, About, FAQ, Portfolio, Insights, Footer content) to Server Components and isolate interactive islands (tabs, accordions, forms, theme toggle) in small client components; consider CSS/IntersectionObserver animations or `LazyMotion`/`domAnimation` features to reduce motion bundle; audit icon imports; measure with Lighthouse after changes.
- **Severity:** Medium — **Status:** Confirmed (measured locally; no lab field data).

### 6.2 Unthrottled scroll listener in Navbar (**PERF-002**)
`components/layout/Navbar.tsx:31-37`

- **Problem:** A `scroll` listener calls `setIsScrolled(window.scrollY > 20)` on every scroll event (no `passive: true`, no rAF throttling). Cleanup is present, so no leak. While React bails out on identical state, the handler still executes for every scroll event.
- **Fix:** Pass `{ passive: true }`, throttle via `requestAnimationFrame`, or use a CSS/IntersectionObserver sentinel to toggle the styling.
- **Severity:** Low — **Status:** Confirmed (code); performance gain unmeasured.

### 6.3 Positive performance findings
- Images are served through `next/image` with `fill`, `sizes`, and default lazy loading (`loading="lazy"` observed); the duplicate service PNG was optimized to ~13.8 KB decoded at `w=640` in the tested image request.
- Static routes are prerendered and served with long-lived cache headers; local TTFB was ~10–25 ms and load events ~0.16–1.08 s (local only, not representative of production network/CDN).
- No duplicate API requests (no API integration exists) and no memory-leak-prone subscriptions beyond the Navbar listener (which cleans up).

---

## 7. Security Issues

### 7.1 Vulnerable Next.js dependency (**SEC-001**) — see Section 3.2
Critical, Confirmed.

### 7.2 Dependency audit findings (**SEC-002**)
`package-lock.json`, `npm audit`

- **Problem:** `npm audit` reports **10 vulnerable packages (1 critical, 9 moderate)**:
  - **Critical (dev-only, transitive):** `cross-spawn` 7.0.0–7.1.0 — command/argument injection on Windows when spawning batch files; pulled in through ESLint tooling.
  - **Moderate:** `next` (3 advisories, production, direct; fix `next@16.5.3`), `semver` via `sharp` (ReDoS; production), plus several `@typescript-eslint` / `minimatch` / `typescript-eslint` dev packages.
  - `npm audit --omit=dev` reports 2 moderate vulnerable packages (Next.js and semver), while the build's security check separately flags the Next.js version.
- **Impact:** Production risk comes primarily from Next.js (see SEC-001). The critical `cross-spawn` advisory affects only development builds on Windows, not the deployed site, but still breaks clean audit gates.
- **Fix:** Upgrade Next.js; run `npm audit fix` (non-breaking) for semver/minimatch/eslint dependencies; upgrade `eslint-config-next`/tooling as needed; add CI `npm audit --omit=dev` gate.
- **Severity:** Medium in this deployment context (audit labels `cross-spawn` critical, but it is dev-only/Windows) — **Status:** Confirmed (`npm audit`).

### 7.3 Missing security headers and exposed `X-Powered-By` (**SEC-003**)
`next.config.ts`; verified via `curl -I http://localhost:3100/`

- **Problem:** Response headers contain only `X-Powered-By: Next.js` and framework defaults. Missing:
  - `Content-Security-Policy` (or at least `frame-ancestors`)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy`
  - `Permissions-Policy`
  - `X-Frame-Options` / `frame-ancestors`
  - Note: HSTS would normally be added by the TLS-terminating host/CDN, which is not in this repo; not verifiable locally.
- **Impact:** Weaker defense-in-depth against clickjacking, MIME sniffing, referrer leakage, and injected scripts; framework fingerprinting via `X-Powered-By`.
- **Fix:** Set `poweredByHeader: false` and add `headers()` in `next.config.ts` (or middleware/host config) with CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and frame restrictions. CSP must account for Next.js inline scripts (`'unsafe-inline'` for styles/hydration or nonces).
- **Severity:** Medium — **Status:** Confirmed (response header inspection).

### 7.4 Form has no server-side validation or anti-spam protection (**SEC-004**)
`components/sections/ContactAndQuoteSection.tsx:77-86`

- **Problem / Potential risk:** Because the form has no backend at all (BUG-001), there is no server-side validation, rate limiting, spam protection, or secure handling of personal data (name, phone, email, requirement). Client-side HTML validation (`required`, `type=email`) is bypassable and there is no phone/URL validation. The privacy modal claims "Appropriate technical and organisational measures are implemented to protect information collected through the website" while nothing is submitted/processed server-side.
- **Fix:** When implementing the endpoint, validate/limit all fields server-side, sanitize/encode output, add rate limiting + honeypot/turnstile, use HTTPS-only delivery to a configured mailbox/CRM, and update privacy policy accordingly.
- **Severity:** Info/Potential (dependent on BUG-001 fix) — **Status:** Potential / Recommendation.

### 7.5 Positive security findings
- **No exposed secrets or hardcoded credentials** found in application source (`grep` for API keys/passwords/tokens/private keys across `app/ components/ context/ data/ types/` and config produced nothing; no `.env*` files exist; `.gitignore` ignores `.env*`).
- **No XSS sinks found:** React escapes rendered data; the only `dangerouslySetInnerHTML` is static JSON-LD from a local constant (`app/layout.tsx:126-129`); the `service` query param is only placed into component state and a `encodeURIComponent`-built WhatsApp URL.
- All four external links with `target="_blank"` include `rel="noopener noreferrer"` (checked `Navbar.tsx:152-156`, `WhatsAppFloatingButton.tsx:60-64`, `ContactAndQuoteSection.tsx:189-193`, `224-228`).
- No authentication, authorization, cookies, tokens, or backend endpoints exist — those audit areas are **not applicable** rather than passed.
- Repository hygiene caveat: `.history/` (old source snapshots) is committed — see CODE-002; it contained no `.env`/secret-named files, but should not be tracked.

---

## 8. Code Quality Issues

### 8.1 ESLint fails with 68 errors and 234 warnings (**CODE-001**)
`npm run lint` (ESLint 9 + `eslint-config-next` 16.4.1)

- **Result:** exit code 1; **302 problems (68 errors, 234 warnings)**.
  - `.history/**` accounts for **63 errors / 167 warnings** (parsing errors on stale snapshots, `no-explicit-any`, etc.) because `.history` is not ignored in `eslint.config.mjs:10-16`.
  - Application source (`app components context data types`): **72 problems — 5 errors / 67 warnings**.
  - App-source errors:
    - `components/sections/HeroSection.tsx:250` — `react/jsx-no-comment-textnodes` (comment text `// Practical Business Automation` rendered as JSX child text — also visible to users/screen readers).
    - `components/sections/ServicesSection.tsx:74,113` — `@typescript-eslint/no-explicit-any` (`(service as any).image`, `tab.id as any`).
    - `components/sections/ServicesSection.tsx:269` — `react/no-unescaped-entities` (`What's included`).
    - `context/ThemeContext.tsx:43` — `react-hooks/set-state-in-effect` (synchronous `setThemeState` inside mount effect).
  - 67 app-source warnings are mostly unused imports/variables (see CODE-003).
- **Fix:** Fix the 5 app errors (type-safe image access via `ServiceItem.image`, typed filter union, proper escaping, restructure theme initialization), clean unused imports/vars, and add `.history/**` to ESLint `globalIgnores` (and remove `.history` from git).
- **Severity:** Medium — **Status:** Confirmed.

### 8.2 Committed `.history` directory (**CODE-002**)
`.history/` (100 files, ~1.2 MB); `.gitignore`; `eslint.config.mjs:11-16`

- **Problem:** 100 editor-history snapshots of older source files are **tracked in git**, are not ignored by `.gitignore`, and are linted/type-checked by repo tooling. This bloats the repository, pollutes lint output (63 errors), and exposes historical code/config revisions unnecessarily.
- **Fix:** Remove `.history` from the repository (`git rm -r --cached .history` and delete it), add `.history/` to `.gitignore`, and add it to ESLint ignores as defense in depth.
- **Severity:** Medium — **Status:** Confirmed.

### 8.3 Dead code, unused imports/states, duplicated patterns (**CODE-003**)
Multiple files

- **Examples confirmed by ESLint/source review:**
  - `components/pages/HomePageClient.tsx:69-92`: large commented-out blocks for `IndustriesSection`, `EducationAndPrintingSection`, `PortfolioSection`, `FaqSection` (and unused imports remain for Faq? — imports at 10-16 for sections no longer rendered; `IndustriesSection` etc. still imported while commented).
  - `components/sections/WhyChooseUsAndProcess.tsx:16, 22-23, 98-179`: `PROCESS_STEPS`, `onStartProject`, `activeStep`, `setActiveStep`, `ArrowRight`, `Sparkles`, `ChevronRight` unused because the entire 7-step process section is commented out.
  - `components/sections/PortfolioSection.tsx:4-13, 23-24, 68`: unused `motion`, `ExternalLink`, `Layers`, `Cpu`, `Clock`, `Tag`, `selectedProject/setSelectedProject`, unused `idx`.
  - `components/sections/EducationAndPrintingSection.tsx:5-17, 28`: unused `useState` state `activeView` (`both|software|printing`), unused icons (`Sparkles`, `ShieldCheck`).
  - `components/sections/ContactAndQuoteSection.tsx:5-17, 38`: unused icons (`Clock`, `DollarSign`, `Calculator`), unused `referenceUrl` field never rendered.
  - `components/pages/QuotePageClient.tsx:3, 11`: unused `useRouter`.
  - `components/sections/ProductsSection.tsx:4, 13, 15-16`: unused `motion`, `Sparkles`, `ShieldCheck`, `ExternalLink`.
  - `components/sections/IntroductionSection.tsx:4-5`: unused `motion`, `Layers`, `Cpu`, `Shield`, `Sparkles`.
  - `components/sections/TechFocusSection.tsx:4`: unused `motion`.
  - `components/sections/InsightsSection.tsx:5`: unused `Calendar`, `Sparkles`; `InsightsSection.tsx:31-80`: "Read Article" opens modal with only summary/takeaways — no full article body despite 5–9 min read-time labels and no per-article route/URL (shareable URLs missing).
  - `components/ui/Modals.tsx:3-7`: unused `useState`, `AnimatePresence`, `Send`, `Sparkles`, `Phone`, `Mail`, `MapPin`, `ProductItem`; no `AnimatePresence` usage means modal `exit` animations never run.
  - `components/sections/HeroSection.tsx:16-17`: unused `Laptop`, `Check`.
  - `components/layout/Footer.tsx:71-81, 100-104`: service/product label lists duplicated inline rather than derived from `CORE_SERVICES` / `PRODUCTS_LIST`.
  - `components/sections/ContactAndQuoteSection.tsx:196`: hardcoded `+91 90357 44801` instead of `COMPANY_INFO.phone`.
  - Two icon-name mapping switches (`ServicesSection.getIcon`, `IndustriesSection.getIndustryIcon`, `WhyChooseUsAndProcess.getPillarIcon`, `ProductsSection.getProductIcon`) duplicate the same pattern and silently fall back on typos.
- **Fix:** Remove dead props/states/imports/commented blocks, centralize icon registry and data-driven footer lists, either implement modal/article content fully or remove the affordances, and enable stricter `noUnusedLocals`/ESLint cleanup.
- **Severity:** Low — **Status:** Confirmed.

### 8.4 Hardcoded brand, domain, contact, and legal values (**CODE-004**)
`app/layout.tsx:22, 57, 62-77, 86-115`; `app/sitemap.ts:4`; `app/robots.ts:9`; `components/layout/Footer.tsx:157`; `components/sections/ContactAndQuoteSection.tsx:196`

- **Problem:** `https://thinkableinnovations.com` is repeated in layout metadata/JSON-LD, page canonical metadata, sitemap, and robots without a shared config/env variable (`NEXT_PUBLIC_SITE_URL` etc.). Contact details are duplicated between `COMPANY_INFO`, JSON-LD, and inline copy. Footer copyright is hardcoded `© 2026`, which will become stale in 2027. `sitemap.ts:5` uses `new Date()` per request as `lastModified`, so every URL appears modified on every fetch.
- **Fix:** Centralize site URL/company data in one module backed by env; derive metadata/sitemap/robots from it; use `new Date().getFullYear()` or a content-updated date for copyright/sitemap.
- **Severity:** Low — **Status:** Confirmed.

### 8.5 No error boundaries and no automated tests (**CODE-005 / TEST-001**)
`app/` directory has `loading.tsx`, `not-found.tsx` but no `error.tsx`/`global-error.tsx`; `package.json:5-10` has only `dev`, `build`, `start`, `lint` (no `test` script; no jest/vitest/playwright/cypress installed)

- **Problem:** Any runtime render error falls back to the default Next error page/unhandled boundary; no regression protection for the interactive pieces (form, filters, tabs, modals, theme, routing). No CI config present to run lint/type/build.
- **Fix:** Add `app/error.tsx` + `app/global-error.tsx`; set up Vitest/Testing Library for components and Playwright for core flows (quote submission, navigation, filters, modal keyboard behavior); add a CI workflow running `tsc --noEmit`, `eslint`, `next build`, tests, `npm audit --omit=dev`.
- **Severity:** Low (process/quality) — **Status:** Confirmed (absence).

### 8.6 Configuration review (**CODE-006**)
`next.config.ts:5-17`

- **Observations:** `cacheComponents: true` and `partialPrefetching: true` are enabled alongside `experimental.agentFeedback: true`; a commented-out `turbopack.rules` block references the unused `@tailwindcss/turbopack` devDependency. Enabling cache components is directly relevant to the Next.js security advisories in SEC-001. Confirm these experimental features are required for production and re-verify after upgrading Next.
- **Severity:** Info / Recommendation — **Status:** Confirmed (code).

### 8.7 Content credibility risk (**CONTENT-001**, potential)
`components/sections/HeroSection.tsx:203-308`; `components/sections/PortfolioSection.tsx`; `data/siteData.ts:518-632`

- **Observation:** Homepage preview mockups display precise operational metrics (`97.4%` attendance, `₹14.8 L` fees collected, `15/15 Enabled`, `Production Ready`, `99.4% accuracy`, `~18 hrs/week`, `Live GPS (1.2s)`) as if live production data. Portfolio case studies present named-sounding clients and quantified outcomes (`85%`, `99.9% uptime`, `120 vehicles`, `45,000+ monthly documents`) without any disclaimer that these are illustrative/sample. The product status is labeled "In Development"/"Planned" elsewhere, which reduces but does not eliminate confusion.
- **Why it matters:** Potential misleading advertising/credibility risk if these are not real, verifiable client outcomes. This is **not a code bug**; verify with the business owner and label as demo/illustrative if not actual.
- **Severity:** Info / Potential — **Status:** Potential (content needs owner confirmation).

---

## 9. SEO and Accessibility Issues

### 9.1 Duplicate brand suffix in titles on 8 routes (**SEO-001**)
`app/layout.tsx:23-26`; `app/{about,contact,industries,insights,portfolio,products,quote,services}/page.tsx` (title line 5 in each)

- **Problem:** Root metadata defines `title.template = '%s | Thinkable Innovations'`, while each subpage sets a title that **already ends with "| Thinkable Innovations"** (e.g., `About Us | Thinkable Innovations — Bangalore Software Firm`). Rendered titles become:
  - `About Us | Thinkable Innovations — Bangalore Software Firm | Thinkable Innovations`
  - `Contact Us | Thinkable Innovations — Bangalore Software Company | Thinkable Innovations`
  - `Software Development Services in Bangalore | Thinkable Innovations | Thinkable Innovations`
  - (same duplication on all 8 subpages; verified via `curl` on every route)
- **Impact:** Truncated, repetitive SERP/social titles; brand suffix duplication across the site.
- **Fix:** Remove brand names from child page titles (use only the page-specific part) so the root template appends once, or drop the template/override with `title: { absolute }`.
- **Severity:** Medium — **Status:** Confirmed (rendered HTML).

### 9.2 Broken Open Graph image and incomplete social metadata (**SEO-002**)
`app/layout.tsx:54-77`; `app/*/page.tsx` `openGraph` blocks; `public/`

- **Problem:**
  - `/og-image.jpg` is referenced in root `openGraph.images`, `twitter.images`, and Home metadata, but the file does **not exist** in `public/` — request returns **HTTP 404** (rendered 404 HTML body).
  - Subpages define `openGraph` with only `title`, `description`, `url` — no `images`; Next does not deep-merge nested metadata, so subpages emit **no `og:image` at all** (verified `/about`).
  - Subpages don't override `twitter`, so `/about` renders the **root** Twitter title/description (`Software Development Company in Bangalore...`) and the broken root image URL.
  - Canonical URLs are correct on all pages (`https://thinkableinnovations.com/about` etc.).
- **Fix:** Create a real 1200×630 `public/og-image.jpg` (and ideally `opengraph-image.tsx` for dynamic per-page images); add `images` to each subpage `openGraph` or let pages inherit via shared metadata helper; add page-specific `twitter` metadata.
- **Severity:** Medium — **Status:** Confirmed (HTTP 404 + rendered meta tags).

### 9.3 Missing H1 on 7 of 9 routes (**SEO-003**)
Sections rendered as first content on those pages: `components/sections/ServicesSection.tsx:91` (`h2`), `ProductsSection.tsx:77`, `IndustriesSection.tsx:47`, `PortfolioSection.tsx:41`, `InsightsSection.tsx:22`, `ContactAndQuoteSection.tsx:102`, plus `WhyChooseUsAndProcess.tsx:47`

- **Problem:** Only `/` (Hero `h1`) and `/about` (`AboutSection` `h1`) have an `<h1>`. Rendered heading counts:
  - `/services`, `/products`, `/industries`, `/portfolio`, `/insights`, `/contact`, `/quote`: **0 `<h1>`** (first heading is `<h2>`).
  - `/quote` also serves no heading at all until JS renders.
- **Impact:** Weaker semantic structure and SEO for every non-home page; screen-reader heading navigation lacks a page-level title.
- **Fix:** Add a visually appropriate `<h1>` to each page's hero/intro (section section headings can remain `h2`), ensuring one `h1` per route. For `/quote`, server-render it (BUG-003).
- **Severity:** Medium — **Status:** Confirmed (rendered DOM/HTML).

### 9.4 Accessibility — form labelling (**A11Y-001**)
`components/sections/ContactAndQuoteSection.tsx:250-376`

- **Problem:** All eight form controls have **no associated label** (`input.labels` is empty for all), no `id`/`htmlFor` pairing, and **no `name` attributes** (preventing native autofill/FormData submission). The visible `<label>` elements are plain text without `htmlFor`. `autocomplete` attributes are absent. Selects (requirement, budget, timeline) have no accessible names either. The `required` HTML attributes exist on 4 fields (full name, phone, email, description) — browser-visible but no programmatic `aria-required`/error messaging; no phone pattern or URL field validation.
- **Verified:** In Chrome on `/contact`, each field returned `{hasId:false, name:"", labelTag:null}`.
- **Fix:** Give every control a unique `id` and matching `<label htmlFor>` (or `aria-label`), add `name` and appropriate `autoComplete` (`name`, `organization`, `tel`, `email`), mark required fields with `required` + accessible indication, add validation/error text linked via `aria-describedby`/`aria-invalid`.
- **Severity:** High — **Status:** Confirmed (browser DOM).

### 9.5 Accessibility — modals (**A11Y-002**)
`components/ui/Modals.tsx:18-30, 84-96, 141-153`; `components/sections/InsightsSection.tsx:86-98`

- **Problem (verified in browser on Privacy Policy modal):**
  - No `role="dialog"` and no `aria-modal="true"` (0 dialog elements found).
  - No focus trap / initial focus: after opening, `document.activeElement` remained on `<body>` rather than moving into the modal.
  - `Escape` does not close the modal (`stillOpenAfterEscape: true`), and clicking the backdrop does nothing (no backdrop click handler).
  - Close buttons are icon-only with **no `aria-label`** (`closeLabel: "NONE"`).
  - No `AnimatePresence`, so Framer Motion `exit` animations never run.
  - Privacy/Terms are modal-only with no dedicated URLs (cannot be linked/shared; legal pages typically need URLs).
- **Fix:** Use a shared accessible modal/dialog component (native `<dialog>` or Radix/Headless UI) with `role="dialog"`, `aria-modal`, labelled title via `aria-labelledby`, focus trap, initial focus, Escape/backdrop close, focus return, and `aria-label` on close buttons; add `/privacy-policy` and `/terms` routes if needed.
- **Severity:** Medium — **Status:** Confirmed.

### 9.6 Accessibility — motion, named controls, ARIA state (**A11Y-003 / A11Y-004**)
`globals.css`; `ServicesSection.tsx:152-155`; `Modals.tsx:25, 91, 148`; `InsightsSection.tsx:93`; `FaqSection.tsx:50-62`; `Navbar.tsx:122-128, 169-181`

- **Reduced motion (A11Y-003):** No `prefers-reduced-motion` CSS and no `useReducedMotion`/`MotionConfig reducedMotion="user"`. Chrome reported **113 active animations** on the homepage (pulse/ping/bounce, Framer Motion entrance/height animations, hover scales). Page still functions with motion reduced, but the site does not honor the OS preference (WCAG 2.3.3/2.2.2 best practice). Fix: add `@media (prefers-reduced-motion: reduce)` overrides and wrap app in `MotionConfig reducedMotion="user"`/`useReducedMotion`; disable infinite ping/pulse animations under reduced motion.
- **Unnamed controls / ARIA state (A11Y-004):**
  - Every service-card image/expand button (`ServicesSection.tsx:152-155`) is an icon/image-only `<button>` with `aria-expanded` but **no accessible name**; 5 unnamed buttons detected on the rendered home page (and modal close buttons likewise).
  - FAQ accordion buttons lack `aria-expanded` and `aria-controls` (browser: both `null`), and answer regions have no `role="region"`/`aria-labelledby`.
  - Mobile menu toggle lacks `aria-expanded`/`aria-controls` (both `null`) and its `aria-label` stays "Toggle Navigation Menu" regardless of state.
  - Active desktop nav buttons have no `aria-current="page"`; they are buttons, not links.
  - Fix: add `aria-label` to icon-only buttons, `aria-expanded`/`aria-controls` to accordion/menu controls, `aria-current` to active nav, and use semantic `<Link>` elements.
- **Duplicate IDs (A11Y-005):** `ThemeToggle.tsx:18` hardcodes `id="theme-toggle-btn"`; `Navbar.tsx:96, 113, 164` renders three instances in the DOM (desktop toggle, mobile header toggle, drawer toggle). Browser detected **2 duplicates normally and 3 when the mobile drawer is open**. Fix: remove the fixed id or make it a prop/ref/aria-label-based targeting.
- **Severity:** Medium (A11Y-003, A11Y-004), Low (A11Y-005) — **Status:** Confirmed.

### 9.7 Other SEO observations
- **Positive:** `metadataBase` is set; every subpage has a canonical URL; `robots.txt` allows crawling and points to sitemap; sitemap includes all 9 pages with sensible priorities/changefreq; JSON-LD `LocalBusiness` is emitted on all pages; sitemap/robots respond 200 with correct content types; lang="en" is set; viewport meta is emitted by Next.
- **SEO-004 (Low):** `app/sitemap.ts:5` sets `lastModified = new Date()` at request time, so every fetch reports "now" as last modification (sitemap is dynamic `ƒ`, not static). Use real content dates or a build timestamp constant.
- **SEO-005 (Info):** No `manifest.webmanifest`, `apple-touch-icon`, or `themeColor` viewport export; `keywords` metadata arrays (repeated across 10 files) are ignored by major search engines; consider consolidating metadata in a helper.
- **SEO-006 (Info):** No structured data for `FAQPage` (12 FAQs exist) or `Service`/`Product` schema; consider adding where eligible.
- **Not tested:** color-contrast ratios, real screen-reader behavior, axe/Lighthouse accessibility scores — see Section 10.

---

## 10. Testing Results

### Build status — PAGES GENERATED, PROCESS EXITED 1 (security advisory)
- Command: `npm run build` (Next.js 16.4.1, Turbopack, Cache Components + Partial Prefetching enabled)
- **Observed on repeated fresh invocations:** compilation, TypeScript check, and generation of all 14 static pages complete and the route table prints (`○` static: `/`, `/about`, `/contact`, `/industries`, `/insights`, `/portfolio`, `/products`, `/quote`, `/services`, `/robots.txt`, `/_not-found`; `ƒ` dynamic: `/sitemap.xml`), then the process **exits with code 1** and:
  `Error [SecurityFatalError]: Your version of Next.js is affected by a known security vulnerability. ...`
- **Retry:** retrying the same command without changes continued with the warning `⚠ Your version of Next.js is affected by a known security vulnerability. This command is continuing after the upgrade reminder.` and produced working output (see SEC-001). Build output is usable, but the non-zero exit makes automated build pipelines fail.

### TypeScript status — PASS
- `npx tsc --noEmit`: exit code 0, no output (strict mode). Note: `any` usage remains in `ServicesSection.tsx` (lint errors).

### Lint status — FAIL
- `npm run lint`: exit code 1 — **302 problems (68 errors, 234 warnings)** total.
- Restricting to `app components context data types`: **72 problems (5 errors, 67 warnings)**. Errors listed in CODE-001. `.history` contributes 63 errors / 167 warnings.

### Dependency audit — ISSUES FOUND
- `npm audit`: **10 vulnerable packages** — 1 critical (`cross-spawn`, dev-only transitive), 9 moderate (`next` direct production with 3 advisories, `semver` via `sharp`, `@typescript-eslint/*`, `typescript-eslint`, `minimatch`).
- `npm audit --omit=dev`: 2 moderate vulnerable packages (`next@16.4.1`, `semver` via `sharp`); fix for Next requires `next@16.5.3`.

### Production server / HTTP verification — COMPLETED
- Started `next start -p 3100` locally. All nine routes returned **200**; `/robots.txt` 200 (78 bytes, correct `Sitemap:` line); `/sitemap.xml` 200 (1,608 bytes, 9 URLs); `/og-image.jpg` returned **404**; unknown path returned **404**.
- Response header inspection completed (see SEC-003).
- Rendered HTML checks completed for titles, canonical links, OG/Twitter tags, H1 counts, form presence, anchor counts, image srcsets, and SSR theme class across all routes.

### Browser verification — COMPLETED (headless Google Chrome 150, CDP)
- Viewports tested: desktop 1440×900 (all 9 routes), mobile 375×812 (all 9 routes), mobile 320×568 (`/`, `/services`, `/contact`, `/quote`, `/products`), tablet 768×1024 (`/`, `/services`, `/portfolio`, `/contact`).
- **Console/network:** 0 console messages, 0 uncaught exceptions, 0 failed requests on all 9 routes at desktop; `documentElement.scrollWidth === viewport width` at all tested sizes (no page-level horizontal scroll).
- **Functional flows verified:**
  - Contact form fill + submit → success panel appears; **no network requests / zero fetch/XHR** (confirms BUG-001).
  - `/quote?service=Education%20ERP` → select displays `Website` (confirms BUG-004).
  - `/contact` → select displays `Website` while state is `General Enquiry` (confirms BUG-004).
  - `/quote?service=Website` + header quote CTA → URL changes to `?service=Custom%20Software`, select remains `Website` (confirms BUG-005).
  - Services "View Details" expansion works (card expands; two buttons report `aria-expanded=true`), but service detail modal is unreachable.
  - Hero/Product/TechFocus/Portfolio filters and FAQ accordion open/close work as implemented.
  - Privacy modal opens but has no dialog role, focus stays on body, Escape does not close, close button has no accessible name (confirms A11Y-002).
  - Mobile menu opens and renders 9 buttons; duplicate `theme-toggle-btn` ID count rises to 3 (confirms A11Y-005).
  - WhatsApp panel at 320 px opens with `left: -24` (confirms BUG-010).
  - Reduced-motion environment check: site reports 113 animations on home; no reduced-motion CSS found in generated CSS (confirms A11Y-003).
  - Pre-hydration/JS-disabled: `<html>` has no `dark` class; theme is applied only after JS (confirms UI-001).
  - Computed body/h1 font is the system UI stack; custom font faces are unloaded (confirms UI-002).
  - Font preloads: 3 `.woff2` files (~77 KB total on disk) plus JS preload.
  - Image request on home: `/_next/image?...test.png&w=640&q=75`, decoded size ~13.8 KB.

### Checks not performed / untested areas
- **Lighthouse / Core Web Vitals / field performance** — NOT TESTED (no Lighthouse run; local load timings are not production-representative).
- **Automated accessibility audit (axe, WAVE) and manual screen-reader testing** — NOT TESTED; color-contrast ratios were not measured.
- **Cross-browser testing** (Safari, Firefox, Edge, iOS/Android physical devices) — NOT TESTED; only headless Chromium 150 at emulated viewports.
- **Visual pixel regression / screenshot review** — NOT TESTED; layout was verified through DOM geometry/bounding rects, not pixel comparison.
- **Keyboard-only full-site walkthrough** — PARTIALLY TESTED (modal Escape/focus), not exhaustive.
- **Load/stress testing and penetration testing** — NOT TESTED (read-only audit; no destructive/security testing against external systems performed).
- **Backend/API/database/authentication testing** — NOT APPLICABLE; none exist in this repository.
- **End-to-end WhatsApp/phone/email delivery** — NOT TESTED (external services out of scope; only URL construction/href verified).
- **Production deployment/hosting/CDN config (TLS/HSTS/compression)** — NOT TESTED (no deployment config in repo).

---

## 11. Issue Priority Table

| ID | Issue | Category | Severity | File/Location | Status |
|----|-------|----------|----------|---------------|--------|
| BUG-001 | Contact/quote form never sends data, displays false success | Functional | Critical | `components/sections/ContactAndQuoteSection.tsx:77-86, 213-240` | Confirmed |
| SEC-001 | Next.js 16.4.1 affected by known vulnerabilities; build security abort + 3 production advisories | Security | Critical | `package.json:15`, `package-lock.json`, `next.config.ts:8-9` | Confirmed |
| BUG-002 | Navigation uses JS buttons; zero internal `<a href>` links | Functional / SEO | High | `components/layout/Navbar.tsx:62-90`, `Footer.tsx:83-113` | Confirmed |
| BUG-003 | `/quote` has no server-rendered content/form (Suspense fallback only) | Functional / SEO | High | `components/pages/QuotePageClient.tsx:9-35`, `app/quote/page.tsx` | Confirmed |
| A11Y-001 | Form fields have no labels, IDs, names, or autocomplete | Accessibility | High | `components/sections/ContactAndQuoteSection.tsx:250-376` | Confirmed |
| BUG-004 | Preselected service/requirement not in select options; UI displays "Website" | Functional | Medium | `ContactAndQuoteSection.tsx:29-58, 314-324`; `ContactPageClient.tsx:18`; `ServicesPageClient.tsx:30`; `QuotePageClient.tsx:12` | Confirmed |
| BUG-006 | Services page missing from primary navigation; exact-match active state | Functional / UX | Medium | `components/layout/Navbar.tsx:14-25, 77` | Confirmed |
| BUG-007 | Misleading CTAs ("View Full Specifications", "Explore Education Focus") route to quote | Functional / UX | Medium | `ProductsSection.tsx:178-183`; `ProductsPageClient.tsx:25`; `IndustriesPageClient.tsx:22-27` | Confirmed |
| SEC-002 | npm audit: 1 critical (dev cross-spawn) + 9 moderate (incl. prod semver/Next) | Security | Medium | `package-lock.json` | Confirmed |
| SEC-003 | Missing security headers; `X-Powered-By: Next.js` exposed | Security | Medium | `next.config.ts`, runtime response headers | Confirmed |
| UI-001 | Theme flash/FOUC; dark class applied post-hydration; no system preference | UI/UX | Medium | `context/ThemeContext.tsx:26-61`, `app/layout.tsx:123` | Confirmed |
| UI-002 | Custom fonts loaded/preloaded but never applied; system stack used | UI / Performance | Medium | `app/layout.tsx:6-19, 131-134`, `app/globals.css:1-4` | Confirmed |
| UI-003 | All 8 service images are the same 1.23 MB `test.png`; `assests` typo | Content / UI | Medium | `data/siteData.ts:9-16, 43+`, `assests/test.png` | Confirmed |
| A11Y-002 | Modals lack dialog role, focus trap, Escape/backdrop close, labelled close buttons | Accessibility | Medium | `components/ui/Modals.tsx:18-30, 84-96, 141-153`; `InsightsSection.tsx:86-98` | Confirmed |
| A11Y-003 | No reduced-motion support; 113 animations on home | Accessibility | Medium | `app/globals.css`; motion usage in sections | Confirmed |
| A11Y-004 | Unnamed icon-only buttons; missing aria-expanded/controls/current | Accessibility | Medium | `ServicesSection.tsx:152-155`; `FaqSection.tsx:50-62`; `Navbar.tsx:122-128, 169-181`; `Modals.tsx:25, 91, 148` | Confirmed |
| SEO-001 | Duplicate "| Thinkable Innovations" suffix in titles on 8 routes | SEO | Medium | `app/layout.tsx:23-26`; `app/*/page.tsx:5` | Confirmed |
| SEO-002 | `/og-image.jpg` 404; subpage OG lacks images; Twitter inherits root | SEO | Medium | `app/layout.tsx:54-77`; `app/*/page.tsx` openGraph; `public/` | Confirmed |
| SEO-003 | Missing H1 on 7 of 9 routes | SEO / Accessibility | Medium | `ServicesSection.tsx:91`, `ProductsSection.tsx:77`, `IndustriesSection.tsx:47`, `PortfolioSection.tsx:41`, `InsightsSection.tsx:22`, `ContactAndQuoteSection.tsx:102` | Confirmed |
| PERF-001 | 242–260 KB gzip JS + 18 KB gzip CSS per route; unused `framer-motion` / `@tailwindcss/turbopack` | Performance | Medium | `package.json:12-14, 21`; `components/pages/*` | Confirmed |
| CODE-001 | ESLint fails: 68 errors / 234 warnings (app source 5 errors / 67 warnings) | Code Quality | Medium | ESLint run; `eslint.config.mjs`; `ThemeContext.tsx:43`; `ServicesSection.tsx:74,113,269`; `HeroSection.tsx:250` | Confirmed |
| CODE-002 | `.history/` (100 files, 1.2 MB) tracked in git and linted | Code Quality / Repo | Medium | `.history/`, `.gitignore`, `eslint.config.mjs:11-16` | Confirmed |
| BUG-005 | `/quote` form does not update when `?service=` changes on same route | Functional | Low | `QuotePageClient.tsx:9-22`; `ContactAndQuoteSection.tsx:29-39` | Confirmed |
| BUG-008 | `ServiceDetailModal` unreachable; `onSelectService` no-op | Functional / Dead code | Low | `ClientLayout.tsx:14, 39-43`; `HomePageClient.tsx:55-57`; `ServicesPageClient.tsx:25-27`; `ServicesSection.tsx:25, 35` | Confirmed |
| BUG-009 | `window.innerWidth` read during render; grid not reactive on resize | Functional / Code | Low | `ServicesSection.tsx:271-276` | Confirmed |
| BUG-010 | WhatsApp chat panel clipped at 320 px viewport (left = -24 px) | UI / Responsive | Low | `WhatsAppFloatingButton.tsx:15-22, 51` | Confirmed |
| BUG-011 | Undefined `animate-fadeIn` utility; hero tab animations no-op | UI | Low | `HeroSection.tsx:204, 248, 272`; `app/globals.css` | Confirmed |
| A11Y-005 | Duplicate DOM id `theme-toggle-btn` (2, or 3 with mobile drawer open) | Accessibility | Low | `ThemeToggle.tsx:18`; `Navbar.tsx:96, 113, 164` | Confirmed |
| UI-005 | 404/loading pages light-only, minimal metadata; no error boundary | UI / Resilience | Low | `app/not-found.tsx:6-20`, `app/loading.tsx:3-13` | Confirmed |
| SEO-004 | Sitemap `lastModified` set to request time (`new Date()`), dynamic route | SEO | Low | `app/sitemap.ts:4-5` | Confirmed |
| PERF-002 | Unthrottled non-passive scroll listener in Navbar | Performance | Low | `components/layout/Navbar.tsx:31-37` | Confirmed |
| CODE-003 | Dead/unused code, commented sections, duplicated patterns, unused imports/states | Code Quality | Low | `HomePageClient.tsx:69-92`, `WhyChooseUsAndProcess.tsx:16-23, 98-179`, `PortfolioSection.tsx:4-24`, `EducationAndPrintingSection.tsx:28`, `ContactAndQuoteSection.tsx:5-17, 38`, others | Confirmed |
| CODE-004 | Hardcoded domain/contact/legal values, duplicate config, hardcoded © 2026 | Code Quality | Low | `layout.tsx:22, 57, 86-115`; `sitemap.ts:4`; `robots.ts:9`; `Footer.tsx:157`; `ContactAndQuoteSection.tsx:196` | Confirmed |
| CODE-005 | No `error.tsx` / `global-error.tsx` boundaries | Code Quality | Low | `app/` directory | Confirmed |
| TEST-001 | No tests or test runner/script configured | Testing | Low | `package.json:5-10` | Confirmed |
| SEC-004 | No server-side validation/rate limiting/spam protection for enquiry data | Security | Info | `ContactAndQuoteSection.tsx:77-86` | Potential |
| SEO-005 | No manifest/apple-touch-icon/theme-color; redundant `keywords` metadata | SEO | Info | `app/layout.tsx:29-41`; `app/` | Recommendation |
| SEO-006 | Privacy/Terms only in modals without shareable URLs | SEO / Legal UX | Info | `Footer.tsx:164-171`; `Modals.tsx` | Recommendation |
| CODE-006 | Experimental flags in prod config; commented turbopack block; review before deploy | Config | Info | `next.config.ts:5-17` | Recommendation |
| CONTENT-001 | Mock dashboard metrics and client case-study claims look factual; verify/annotate | Content / Legal | Info | `HeroSection.tsx:203-308`; `PortfolioSection.tsx`; `data/siteData.ts:518-632` | Potential |

**Totals:** 40 issues — **2 Critical, 3 High, 17 Medium, 13 Low, 5 Info** (35 confirmed, 5 potential/recommendation-level).

---

## 12. Detailed Issue Analysis

> Issues already analyzed in Sections 3–9 are cross-referenced below with full structure. Where an issue was fully described above, the same details apply.

### BUG-001 — Contact/quote form never sends data while reporting success
- **Severity:** Critical | **Status:** Confirmed | **Category:** Functional
- **File:** `components/sections/ContactAndQuoteSection.tsx:77-86` (handler), `213-240` (success screen)
- **Description:** `handleSubmit` prevents default, sets `submitting`, waits 600 ms via `setTimeout`, and sets `submitted = true`. No HTTP request, email, storage, or server action occurs.
- **Why it is a problem:** Core business conversion is fake; users are explicitly told "The Thinkable Innovations team have received your details" when nothing was transmitted. All leads from `/`, `/contact`, `/quote`, `/services` are lost unless the user independently clicks the WhatsApp button afterward.
- **Steps to reproduce:** Open `/contact`; fill required fields; click "Send Enquiry & Request Quote"; observe success message; inspect DevTools Network tab (empty) or `performance.getEntriesByType('resource')` (no fetch/XHR).
- **Expected behavior:** Submission is transmitted to a server endpoint, validated, persisted/emailed; success only shown after a successful response; failure shows an error and preserves input. Alternatively, clearly present WhatsApp/email as the actual submission path.
- **Actual behavior:** Success panel shown for every input with zero network traffic.
- **Recommended solution:** Implement server-side submission (route handler/server action), error/loading/success states, server validation and anti-spam; or remove the simulated success and use direct WhatsApp/email links with honest copy. Also add `name` attributes so native submission is possible.
- **Confirmation:** Confirmed via source inspection and headless-browser interaction/network capture.

### SEC-001 — Next.js 16.4.1 vulnerable version
- **Severity:** Critical | **Status:** Confirmed | **Category:** Security
- **File:** `package.json:15`, `package-lock.json` (`node_modules/next` 16.4.1), `next.config.ts:8-9`
- **Description:** Build process emitted `SecurityFatalError` on first run, warning that the installed Next.js version is affected by a known vulnerability; `npm audit --omit=dev` reports three Next.js advisories (cross-client response injection, cross-user cache disclosure/poisoning with `use cache`, Cache Components fallback shell cache poisoning). Recommended fix `next@16.5.3`.
- **Why it is a problem:** Known security vulnerabilities in the production framework, especially relevant with `cacheComponents: true` enabled; builds may fail security gates (first run exited 1).
- **Steps to reproduce:** Run `npm run build` (first run aborts with `SecurityFatalError`; second continues with warning) and `npm audit --omit=dev`.
- **Expected behavior:** Build passes cleanly on a patched, non-vulnerable Next.js version.
- **Actual behavior:** Security warning and production advisories present.
- **Recommended solution:** Upgrade Next.js to ≥16.5.3, review cache-related advisories, regenerate lockfile, re-run build/audit/tests. (Not performed here due to no-modification rule.)
- **Confirmation:** Confirmed via build logs and npm audit output.

### BUG-002 — Buttons instead of links / zero crawlable internal links
- **Severity:** High | **Status:** Confirmed | **Category:** Functional / SEO / Accessibility
- **Files:** `components/layout/Navbar.tsx:14-22, 62-72, 79-90, 122-129, 169-181`; `components/layout/Footer.tsx:83-89, 107-113`; also page wrappers use `router.push` for CTAs.
- **Description:** Internal navigation is implemented with `<button onClick>` + `router.push`; HTML contains no `<a href="/...">` on any route.
- **Why it is a problem:** Crawlers cannot follow JS-only navigation; users lose open-in-new-tab, copy-link, and status-bar preview; navigation fails without JavaScript.
- **Steps to verify:** `curl / | grep -c '<a href="/'` returns 0 on all routes (2–5 anchors exist, all `tel:`, `mailto:`, `wa.me`).
- **Expected:** Navigation entries and internal CTAs are real `<Link href>` anchors.
- **Actual:** All 40+ internal destinations are buttons.
- **Recommended solution:** Use `next/link` for route navigation; keep buttons for in-page actions (tabs, accordions, modal triggers, theme toggle). Ensure internal page CTAs are anchors styled as buttons.
- **Confirmation:** Confirmed.

### BUG-003 — `/quote` not server-rendered
- **Severity:** High | **Status:** Confirmed | **Category:** Functional / SEO
- **Files:** `components/pages/QuotePageClient.tsx:9-35`; `app/quote/page.tsx`
- **Description:** `useSearchParams()` inside a client component forces `<Suspense fallback={<div className="pt-24 min-h-screen" />}>`; static HTML contains the fallback only, no form/copy.
- **Why it is a problem:** Primary conversion page is blank without JS, lacks initial HTML content for SEO/social, and has no H1 ever etc.
- **Steps to reproduce:** `curl -s http://localhost:3100/quote | grep -c '<form'` → 0; compare `/contact` → 1; HTML contains `pt-24 min-h-screen` fallback only.
- **Expected:** Quote page form and content present in prerendered HTML.
- **Actual:** Only fallback markup until client JS executes.
- **Recommended solution:** Read `searchParams` in the server `page.tsx`, pass `initialService` to a client form component; remove `useSearchParams`/Suspense or provide meaningful loading shell.
- **Confirmation:** Confirmed via curl and rendered HTML.

### A11Y-001 — Form fields inaccessible
- **Severity:** High | **Status:** Confirmed | **Category:** Accessibility / Forms
- **File:** `components/sections/ContactAndQuoteSection.tsx:250-376`
- **Description:** Eight controls have no `id`, no `name`, no `htmlFor` labels, no `autoComplete`; select controls unlabeled.
- **Why it is a problem:** Screen readers announce no field name; clicking labels does not focus fields; autofill/password managers and native form submission cannot identify fields; WCAG 1.3.1/3.3.2/4.1.2 concerns.
- **Steps to reproduce:** Query all inputs/selects/textarea inside `#contact-section`: every entry has `labels.length === 0`, `id === ""`, `name === ""`.
- **Expected:** Each field associated with a visible `<label htmlFor>`, unique `id`, meaningful `name`, autocomplete tokens, error semantics.
- **Actual:** No programmatic association or names.
- **Recommended solution:** Add IDs/labels/names/autocomplete; group budget/timeline selects with labels; use `aria-describedby` for hints/errors.
- **Confirmation:** Confirmed in Chrome DOM.

### BUG-004 — Preselected service not represented in dropdown
- **Severity:** Medium | **Status:** Confirmed | **Category:** Functional
- **Files:** `components/sections/ContactAndQuoteSection.tsx:29-58, 314-324`; `components/pages/ContactPageClient.tsx:18`; `components/pages/ServicesPageClient.tsx:30`; `components/pages/QuotePageClient.tsx:12`
- **Description:** State is initialized from arbitrary `initialService` strings while the `<select>` options are a fixed 13-value list; most supplied values (including all CTA-generated `Product Pilot:…`, `General Enquiry`, `Custom Software Development`, `Education ERP`) are absent. DOM shows first option ("Website") while state keeps unmatched value.
- **Why it is a problem:** User's selected service context is misrepresented visually; the WhatsApp fallback uses hidden state, producing inconsistent message vs visible form.
- **Steps to reproduce:** Visit `/contact` or `/quote?service=Education%20ERP` and inspect the "What do you need?" select: displays `Website`.
- **Expected:** A valid option matching the requested service is shown, or the value is normalized/dynamically offered.
- **Actual:** Dropdown displays "Website" (`selectedIndex: 0`).
- **Recommended solution:** Normalize/map incoming service to one of the fixed categories (add "Other" free-text context), expand options dynamically when a valid non-listed value arrives, or initialize only with valid option values; sync visible value and state.
- **Confirmation:** Confirmed in browser on `/contact` and `/quote`.

### BUG-006 — Services missing from main nav
- **Severity:** Medium | **Status:** Confirmed | **Category:** Functional / UX / SEO
- **File:** `components/layout/Navbar.tsx:14-25, 77`
- **Description:** `navLinks` omits `/services`; active check uses exact `pathname === link.href`.
- **Why it is a problem:** Key page hard to discover; users on `/services` see no active nav item; non-exact nested routes won't highlight.
- **Steps to reproduce:** Open any page, inspect top navigation: no "Services" item; visit `/services`: none highlighted.
- **Expected:** All top-level pages represented; active route indicated with `aria-current`.
- **Actual:** Services omitted; active state exact-match only.
- **Recommended solution:** Add Services link, use `<Link>`, compute active state with pathname match (exact for home, prefix for sections), add `aria-current="page"`.
- **Confirmation:** Confirmed (browser + source).

### BUG-007 — Misleading CTA destinations
- **Severity:** Medium | **Status:** Confirmed | **Category:** Functional / UX
- **Files:** `components/sections/ProductsSection.tsx:178-183`; `components/pages/ProductsPageClient.tsx:25`; `components/pages/IndustriesPageClient.tsx:22-27`; `components/pages/HomePageClient.tsx:65-67`
- **Description:** "View Full Specifications" opens `/quote?service=Product%20Pilot%3A…`; "Explore Education Focus" on `/industries` opens quote instead of `#education-printing-section`.
- **Why it is a problem:** Label promises specifications/scroll but delivers a form; user trust/UX issue.
- **Steps to reproduce:** On `/products`, click "View Full Specifications" → URL becomes `/quote?service=Product+Pilot...`; on `/industries`, click "Explore Education Focus" → `/quote?service=Education%20Technology`.
- **Expected:** Specifications shown (modal/detail page) or label reflects quote action; education link scrolls to section on page.
- **Actual:** Unrelated quote navigation for both.
- **Recommended solution:** Wire specs view to a real detail modal/section or rename; on industries page scroll to education section for explore CTA.
- **Confirmation:** Confirmed (source + browser products flow).

### SEC-002 — npm audit findings
- **Severity:** Medium (context-adjusted; `cross-spawn` is audit-critical but dev-only) | **Status:** Confirmed | **Category:** Security / Dependencies
- **File:** `package-lock.json` (installed tree)
- **Description:** `npm audit`: 1 critical (`cross-spawn` via ESLint dev tooling, Windows command injection), 9 moderate (including production `next` and `semver` via `sharp`, plus dev `@typescript-eslint` chain/minimatch). `--omit=dev`: 2 moderate packages.
- **Why it is a problem:** Breaks audit/CI gates; Next advisories matter for production (SEC-001); dev tooling risk on Windows developer machines.
- **Steps to reproduce:** `npm audit` / `npm audit --omit=dev`.
- **Expected:** Zero known vulnerabilities in production dependencies and ideally dev.
- **Actual:** Findings as above; `npm audit fix` available for some, Next requires forced major-range upgrade to 16.5.3.
- **Recommended solution:** Upgrade Next; run non-breaking `npm audit fix`; update ESLint toolchain; add audit gate in CI.
- **Confirmation:** Confirmed via npm audit JSON.

### SEC-003 — Security headers
- **Severity:** Medium | **Status:** Confirmed | **Category:** Security
- **File:** `next.config.ts`; response headers from `next start`
- **Description:** Response includes `X-Powered-By: Next.js`; no CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, or frame protection headers.
- **Why it is a problem:** Missing browser defense-in-depth; framework disclosure; clickjacking/MIME sniffing/referrer leak risk.
- **Steps to reproduce:** `curl -I http://localhost:3100/` and inspect headers.
- **Expected:** Hardened headers configured.
- **Actual:** Only default Next headers (`Vary`, cache, `Content-Type`, `ETag`, `X-Powered-By`).
- **Recommended solution:** `poweredByHeader: false`; add `headers()` for CSP, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors/X-Frame-Options; confirm HSTS/TLS at hosting layer.
- **Confirmation:** Confirmed locally (hosting/CDN not verifiable).

### UI-001 — Theme flash / FOUC
- **Severity:** Medium | **Status:** Confirmed | **Category:** UI/UX
- **Files:** `context/ThemeContext.tsx:26-61`; `app/layout.tsx:123`
- **Description:** State defaults to `'dark'`, but `.dark` class is only toggled in an effect after mount; SSR HTML has no class/theme script. With JS disabled, page is light; hydrated default is dark. No `prefers-color-scheme` fallback; sync `setState` in effect triggers ESLint error.
- **Why it is a problem:** Visible flash of wrong theme on every page load, especially dark-mode users; hydration jank; lint failure.
- **Steps to reproduce:** Load site with cache/network throttling or JS disabled and inspect `<html>` class before/after hydration; observed `htmlClass: ""` when JS disabled.
- **Expected:** Correct theme applied before first paint, respecting saved preference/system preference.
- **Actual:** Light SSR paint → dark class toggled post-hydration.
- **Recommended solution:** Inline blocking script in `<head>` sets class from `localStorage`/media query, plus CSS defaults; initialize provider without effect setState; configure `color-scheme`.
- **Confirmation:** Confirmed.

### UI-002 — Fonts loaded but unused
- **Severity:** Medium | **Status:** Confirmed | **Category:** UI / Performance
- **Files:** `app/layout.tsx:6-19, 131-134`; `app/globals.css:1-4`
- **Description:** Next/font defines CSS variables but no Tailwind theme mapping; `font-sans` resolves to default system stack. Three preload links for `.woff2` still emitted; computed fonts show unloaded custom faces.
- **Why it is a problem:** Brand typography absent; ~77 KB preload waste; extra CSS/font-face payload.
- **Steps to reproduce:** Inspect computed `font-family` of body/h1 and network preload list; inspect `.css` for `--font-sans` token.
- **Expected:** `font-sans` uses Plus Jakarta Sans and display headings use Space Grotesk as intended.
- **Actual:** System UI font everywhere; custom fonts unloaded.
- **Recommended solution:** Add `@theme inline` font mappings; apply display font utility; trim font weights/styles; verify font network usage after.
- **Confirmation:** Confirmed.

### UI-003 — Placeholder repeated service images
- **Severity:** Medium | **Status:** Confirmed | **Category:** Content / UI
- **Files:** `data/siteData.ts:9-16, 43, 68, 90, 112, 136, 159, 182, 206`; `assests/test.png`
- **Description:** Eight identical imports of `test.png` (1.23 MB) used as service images with distinct alt texts; folder misspelled `assests`; only boilerplate SVGs in `public/`.
- **Why it is a problem:** Generic/placeholder visuals misrepresent services; large source asset bloats repo; alt text describes content not in the image (accessibility accuracy).
- **Steps to reproduce:** Visit `/` or `/services`: all card images identical; compare file hashes/imports.
- **Expected:** Distinct, relevant, optimized images per service with accurate alt text.
- **Actual:** Same test image for all 8.
- **Recommended solution:** Replace with real images (WebP/AVIF, sized appropriately), fix folder name, remove unused assets.
- **Confirmation:** Confirmed.

### A11Y-002 — Modals not accessible
- **Severity:** Medium | **Status:** Confirmed | **Category:** Accessibility
- **Files:** `components/ui/Modals.tsx:18-30, 84-96, 141-153`; `components/sections/InsightsSection.tsx:86-98`
- **Description:** No `role="dialog"`/`aria-modal`, no focus trap/initial focus/return, no Escape or backdrop close, close buttons lack `aria-label`; no `AnimatePresence` so exit animation doesn't run.
- **Why it is a problem:** Keyboard and screen-reader users cannot reliably operate or dismiss modals; focus stays behind overlay.
- **Steps to reproduce:** Open Privacy Policy from footer; inspect `document.activeElement` (`BODY`), try Escape (stays open), inspect dialog roles count (0).
- **Expected:** Proper modal dialog semantics, focus management and keyboard dismissal.
- **Actual:** As above.
- **Recommended solution:** Shared accessible dialog (native dialog/Radix/Headless UI) with labels, focus trap, Escape/backdrop, restore focus, `aria-label` close; wrap with `AnimatePresence` if animations retained.
- **Confirmation:** Confirmed (browser).

### A11Y-003 — No reduced-motion support
- **Severity:** Medium | **Status:** Confirmed | **Category:** Accessibility
- **Files:** `app/globals.css`; motion usage across `components/sections/*`
- **Description:** No `prefers-reduced-motion` CSS and no MotionConfig/useReducedMotion; 113 animations reported on homepage.
- **Why it is a problem:** Users with vestibular sensitivity still get bouncing/pulsing/ping/scaling/height animations; WCAG 2.3.3.
- **Steps to reproduce:** Check generated CSS for `prefers-reduced-motion` (0 matches); `document.getAnimations().length` on home = 113.
- **Expected:** Reduced/disabled non-essential motion when OS preference set.
- **Actual:** All animations run unconditionally.
- **Recommended solution:** Add global reduced-motion media query reset, wrap app in `<MotionConfig reducedMotion="user">`, conditionally disable infinite ping/pulse and transform animations.
- **Confirmation:** Confirmed.

### A11Y-004 — Unnamed icon buttons / missing ARIA state
- **Severity:** Medium | **Status:** Confirmed | **Category:** Accessibility
- **Files:** `components/sections/ServicesSection.tsx:152-155`; `components/ui/Modals.tsx:25, 91, 148`; `components/sections/InsightsSection.tsx:93`; `components/sections/FaqSection.tsx:50-62`; `components/layout/Navbar.tsx:122-128, 169-181`
- **Description:** 5 unnamed buttons on home (icon-only service card image buttons), modal close buttons unnamed, FAQ buttons and mobile menu toggle lack `aria-expanded`/`aria-controls`, no `aria-current` on active nav.
- **Why it is a problem:** Screen readers announce "button" with no purpose/state; keyboard/screen-reader UX poor.
- **Steps to reproduce:** Browser query button count without accessible name; inspect FAQ/mobile toggle attributes (`null`).
- **Expected:** Every control has an accessible name and exposes expanded/current state.
- **Actual:** Missing names/state.
- **Recommended solution:** Add `aria-label`/`aria-labelledby`, `aria-expanded`, `aria-controls`, `aria-current`; prefer semantic buttons/links.
- **Confirmation:** Confirmed (browser).

### SEO-001 — Duplicate title suffix
- **Severity:** Medium | **Status:** Confirmed | **Category:** SEO
- **Files:** `app/layout.tsx:23-26`; `app/about/page.tsx:5`; `app/contact/page.tsx:5`; `app/industries/page.tsx:5`; `app/insights/page.tsx:5`; `app/portfolio/page.tsx:5`; `app/products/page.tsx:5`; `app/quote/page.tsx:5`; `app/services/page.tsx:5`
- **Description:** Child metadata titles already include `| Thinkable Innovations`; root template appends again.
- **Why it is a problem:** Duplicated brand in SERP/social titles (some titles exceed 90 chars), reduced relevance/CTR.
- **Steps to reproduce:** `curl /about | grep -o '<title>.*</title>'` → `About Us | Thinkable Innovations — Bangalore Software Firm | Thinkable Innovations`.
- **Expected:** Single brand suffix per title.
- **Actual:** Double suffix on 8 subpages.
- **Recommended solution:** Strip brand suffix from child titles and rely on template, or set `title.absolute` per page.
- **Confirmation:** Confirmed.

### SEO-002 — OG image 404 / incomplete social tags
- **Severity:** Medium | **Status:** Confirmed | **Category:** SEO
- **Files:** `app/layout.tsx:54-77`; `app/page.tsx:27-33`; `app/*/page.tsx` `openGraph`; `public/`
- **Description:** Referenced `/og-image.jpg` does not exist (404); subpage `openGraph` omits images; Twitter tags on subpages inherited from root with wrong title/description.
- **Why it is a problem:** Broken link previews on social/messaging apps; inconsistent sharing metadata.
- **Steps to reproduce:** `curl -o /dev/null -w '%{http_code}' /og-image.jpg` → 404; `curl /about` → no `og:image`, twitter title/desc are home-page values.
- **Expected:** Valid OG/Twitter image and page-specific tags on all routes.
- **Actual:** 404 image and inherited wrong twitter tags on subpages.
- **Recommended solution:** Add `public/og-image.jpg` (1200×630) or dynamic `opengraph-image.tsx`; add images and page-specific twitter metadata per route or via shared helper.
- **Confirmation:** Confirmed.

### SEO-003 — Missing H1
- **Severity:** Medium | **Status:** Confirmed | **Category:** SEO / Accessibility
- **Files:** `components/sections/ServicesSection.tsx:91`; `ProductsSection.tsx:77`; `IndustriesSection.tsx:47`; `PortfolioSection.tsx:41`; `InsightsSection.tsx:22`; `ContactAndQuoteSection.tsx:102`; plus pages using them
- **Description:** Only `/` and `/about` have H1. `/services`, `/products`, `/industries`, `/portfolio`, `/insights`, `/contact`, `/quote` have zero H1; page content starts with H2 (and `/quote` has no content in HTML).
- **Why it is a problem:** Poor document outline, weaker SEO and screen-reader navigation.
- **Steps to reproduce:** `curl <route> | grep -o '<h1' | wc -l` → 0 for the seven routes.
- **Expected:** Exactly one descriptive H1 per page.
- **Actual:** No H1 on 7 routes.
- **Recommended solution:** Add page-title H1 to each section wrapper (e.g., "Our Services", "Software Products", etc.), remove duplicate H1 on about/home if necessary.
- **Confirmation:** Confirmed.

### PERF-001 — Heavy client JS & unused dependencies
- **Severity:** Medium | **Status:** Confirmed | **Category:** Performance
- **Files:** `package.json:12-14, 21`; `components/pages/*.tsx`; `components/sections/*.tsx`
- **Description:** Measured 242–260 KB gzip JS + 18 KB gzip CSS (154 KB raw CSS) per route; all pages are `'use client'` trees; `framer-motion` (unused, duplicate of `motion`), `@tailwindcss/turbopack` (unused) installed.
- **Why it is a problem:** Slower mobile startup/poor Core Web Vitals; unnecessary bytes and maintenance.
- **Steps to reproduce:** Build, then sum sizes of `/_next/static/**/*.js|css` referenced by each route HTML (script used in audit). Check imports for `framer-motion` (none).
- **Expected:** Lean server-rendered pages with minimal client JS for a static marketing site.
- **Actual:** Heavy hydration bundle on every route.
- **Recommended solution:** Remove unused deps; convert static sections to Server Components; isolate client islands; lazy-load modals/motion features (`LazyMotion`/dynamic imports); re-measure.
- **Confirmation:** Confirmed measured locally.

### CODE-001 / CODE-002 — Lint failure & `.history`
- **Severity:** Medium | **Status:** Confirmed | **Category:** Code Quality
- **Files:** `eslint.config.mjs:10-16`; `.history/**`; error locations listed in Section 8.1
- **Description:** `npm run lint` exits 1 (68 errors, 234 warnings). `.history` has 100 tracked files (1.2 MB) not ignored, producing 63 errors/167 warnings; app source has 5 errors/67 warnings.
- **Why it is a problem:** Lint/CI unusable; repo bloat; stale code exposure; type-safety violations (`any`), JSX comment text leak, hook rule violation.
- **Reproduction:** `npm run lint`; `git ls-files .history | wc -l` → 100.
- **Expected:** Clean lint and no history folder in repo.
- **Actual:** Failing lint; history tracked/linted.
- **Recommended solution:** Fix errors, remove unused imports, ignore/delete `.history`, add CI lint.
- **Confirmation:** Confirmed.

### Remaining Low/Info issues (concise analysis)

**BUG-005 — Stale `/quote` state on query change** | Low | Confirmed
- File: `QuotePageClient.tsx:9-22`; `ContactAndQuoteSection.tsx:29-39`. State initialized once from prop; same-route `router.push` changes URL only. Repro: `/quote?service=Website` → click header quote CTA → URL `?service=Custom%20Software`, select remains `Website`. Expected: form reflects new service. Fix: keyed remount or server-provided param. Confirmed in browser.

**BUG-008 — Dead ServiceDetailModal** | Low | Confirmed
- Files: `ClientLayout.tsx:14, 39-43`; `HomePageClient.tsx:55-57`; `ServicesPageClient.tsx:25-27`; `ServicesSection.tsx:25, 35`. `setSelectedService` never called; prop never used. Fix: remove or wire up. Confirmed by grep/browser.

**BUG-009 — `window.innerWidth` in render** | Low | Confirmed (code)
- File: `ServicesSection.tsx:271-276`. Not reactive to resize; SSR-fragile. Replace with `md:grid-cols-2` responsive utility. Confirmed by source; resize behavior not separately automated.

**BUG-010 — WhatsApp panel clipped at 320 px** | Low | Confirmed
- File: `WhatsAppFloatingButton.tsx:15-22, 51`. Fixed `right-6` + `w-80` = 320 px panel on 320 px viewport → left −24 px. Repro: 320×568, click chat button, measure panel rect. Fix: max-width calc and responsive offsets. Confirmed in Chrome.

**BUG-011 — Undefined `animate-fadeIn`** | Low | Confirmed
- Files: `HeroSection.tsx:204, 248, 272`; `globals.css`. Class not generated; no fadeIn keyframes. Fix: define in `@theme` or switch to motion. Confirmed via built CSS.

**A11Y-005 — Duplicate `theme-toggle-btn` id** | Low | Confirmed
- Files: `ThemeToggle.tsx:18`; `Navbar.tsx:96, 113, 164`. 2 duplicates normally, 3 when drawer opens. Fix: remove static id or pass unique id. Confirmed in browser.

**UI-005 — 404/loading light-only; no error boundary** | Low | Confirmed
- Files: `app/not-found.tsx:6-20`; `app/loading.tsx:3-13`; no `app/error.tsx`/`global-error.tsx`. Fix: dark-mode classes, metadata, error boundaries. Confirmed by source/HTTP 404 test.

**SEO-004 — Sitemap lastModified now** | Low | Confirmed
- File: `app/sitemap.ts:5`. `new Date()` on each request; dynamic route `ƒ`. Fix: real content dates or stable build date. Confirmed via source/curl response timestamp.

**PERF-002 — Unthrottled scroll listener** | Low | Confirmed (code)
- File: `Navbar.tsx:31-37`. Every scroll invokes handler/state setter; no `passive`. Fix: rAF throttle/IntersectionObserver/passive. Confirmed by source.

**CODE-003 — Dead/unused code and duplication** | Low | Confirmed
- Files/examples in Section 8.3. Lint reports 67 warnings in app source (unused imports/variables/states); commented sections remain in `HomePageClient` and `WhyChooseUsAndProcess`; duplicated icon switches; hardcoded list in Footer; unused `referenceUrl`, `selectedProject`, `activeView`, `PROCESS_STEPS`. Fix: remove or implement, share icon registry/data. Confirmed by ESLint and source.

**CODE-004 — Hardcoded config/brand/copyright** | Low | Confirmed
- Files: `layout.tsx:22, 57, 86-115`; `sitemap.ts:4`; `robots.ts:9`; `Footer.tsx:157`; `ContactAndQuoteSection.tsx:196`. Fix: centralized config/env-driven `SITE_URL`, dynamic copyright year. Confirmed by source.

**CODE-005 — No error boundaries** | Low | Confirmed
- Absence in `app/`; add `error.tsx` / `global-error.tsx`. Confirmed by file listing.

**TEST-001 — No tests** | Low | Confirmed
- `package.json:5-10` has no test script; no test runner in `node_modules/.bin`. Fix: add unit/integration/e2e tests and CI. Confirmed.

**SEC-004 — No server-side validation/anti-spam** | Info | Potential
- `ContactAndQuoteSection.tsx:77-86`. Only exists once real submission is added; requires server validation, rate limiting, spam protection, privacy alignment. Recommendation.

**SEO-005 — Missing manifest/icons/theme-color; redundant keywords** | Info | Recommendation
- `app/layout.tsx:29-41`; no manifest/apple-touch-icon/themeColor export; keyword meta repeated in 10 files (ignored by major engines). Add `app/manifest.ts` (if PWA desired), icons, viewport themeColor; simplify metadata. Not a confirmed bug.

**SEO-006 — Privacy/Terms modal-only** | Info | Recommendation
- `Footer.tsx:164-171`; `Modals.tsx`. Legal documents not addressable/shareable via URL; consider static routes and richer policy content (cookies/analytics/third parties). Recommendation.

**CODE-006 — Experimental next.config flags** | Info | Recommendation
- `next.config.ts:5-17`: `cacheComponents`, `partialPrefetching`, `agentFeedback`; commented turbopack block. Review necessity/behavior with Next upgrade; remove dead config. Recommendation.

**CONTENT-001 — Mock metrics / case-study claims** | Info | Potential
- `HeroSection.tsx:203-308`, `PortfolioSection.tsx`, `data/siteData.ts:518-632`. Precise dashboards and case-study results/clients appear factual but unverified; confirm with owner and label illustrative content if not real. Not a code defect.

---

## 13. Recommended Improvements

### Immediate fixes (Critical / High — before launch or traffic)
1. **Implement or honestly replace lead capture** (BUG-001): real endpoint/server action, validation, spam protection, error states, success only on confirmed response; if no backend, present WhatsApp/email as submission and remove fake success.
2. **Upgrade Next.js** from 16.4.1 to ≥16.5.3 (SEC-001), review Cache Components advisories, regenerate lockfile, re-run build/audit. Consider removing experimental flags until verified.
3. **Convert navigation/CTAs to real links** (BUG-002) using `next/link`; add Services to nav (BUG-006), fix active state and `aria-current`.
4. **Server-render `/quote`** with server `searchParams` prop and a real static shell (BUG-003).
5. **Fix form accessibility** (A11Y-001): labels/IDs/names/autocomplete, error semantics.
6. **Fix service/requirement preselection** (BUG-004/005) and ensure CTA contexts map to valid options.
7. **Add security headers and disable `X-Powered-By`** (SEC-003).
8. **Fix titles, add `/og-image.jpg`, complete OG/Twitter metadata, add H1s** (SEO-001/002/003) and correct misleading CTAs (BUG-007).

### Short-term improvements (1–2 sprints)
9. **Fix theme flash** with inline pre-hydration script + system preference support; resolve `set-state-in-effect` (UI-001).
10. **Fix font pipeline** in `globals.css` with Tailwind theme mapping; trim unused weights/styles (UI-002).
11. **Replace placeholder service images** with optimized real assets; fix `assests` typo; remove boilerplate SVGs and unused `test.png` (UI-003).
12. **Accessibility pass:** accessible modal component (role, focus trap, Escape, labels), reduced-motion support, named icon buttons, ARIA state for accordions/menus, unique theme-toggle IDs, keyboard testing, contrast verification (A11Y-002–005).
13. **Tooling cleanup:** fix lint errors, delete/ignore `.history`, remove unused dependencies (`framer-motion`, `@tailwindcss/turbopack`) and dead imports/code/modals/commented sections; add `error.tsx`/`global-error.tsx` (CODE-001/002/003/005, PERF-001).
14. **Performance work:** convert static sections to Server Components, isolate client islands, lazy-load motion/modals, measure with Lighthouse before/after (PERF-001).
15. **Content/claim review** (CONTENT-001) and privacy/terms metadata alignment with actual data handling.
16. **Fix low-severity defects:** mobile WhatsApp panel width (BUG-010), `animate-fadeIn` (BUG-011), `window.innerWidth` (BUG-009), stale quote query param (BUG-005), sitemap dates/copyright year, config centralization.
17. **Add tests & CI:** Vitest/RTL + Playwright for quote submission, nav, filters, theme, modals; CI running `tsc`, lint, build, tests, `npm audit --omit=dev` (TEST-001).

### Long-term improvements
18. **Architecture refactor:** centralize site content/config (company, services, products, metadata) into typed modules; introduce a shared icon registry and generic accessible UI primitives (Button, LinkButton, Modal/Dialog, Field/Form controls) to eliminate duplication; split large section components; move static sections to server components.
19. **Articles:** give insights real per-article URLs/content or clearly label takeaway-only cards; add Article/FAQ/Breadcrumb structured data.
20. **Analytics/consent & legal pages:** dedicated `/privacy-policy`, `/terms`; analytics only with consent; privacy policy reflect actual form/storage/WhatsApp processing.
21. **Monitoring & quality gates:** error tracking, uptime/performance monitoring, Core Web Vitals budgets, dependency update automation (Renovate/Dependabot), periodic accessibility and security audits.
22. **Design system cleanup:** consistent button variants/tokens, typography scale, reduced tiny-text usage, dark/light contrast verification across breakpoints.

---

## 14. Overall Project Assessment

### Overall quality
**Foundation:** Good-to-strong visual design, strict TypeScript passing, clean production build (after Next's security reminder), static rendering, zero console/runtime errors in tested Chromium routes, and no horizontal overflow across 320–1440 px. The content architecture is understandable and typed, metadata/canonical/sitemap/robots groundwork exists, and most interactive UI (tabs, filters, accordions, product switcher, theme toggle) functions.

**Production readiness:** **Not production-ready as-is.** The lead form silently loses every submission while claiming success, the production framework version has active security advisories, all navigation is invisible to crawlers/no-JS users, the main quote page is not server-rendered, and the major social image asset is missing. These are core conversion, security, and discoverability failures for a business website.

### Biggest risks
1. **Lead loss + false confirmation (BUG-001)** — direct revenue/business impact and reputational risk.
2. **Known vulnerable Next.js 16.4.1 (SEC-001)** — active framework advisories, build security abort, cache-related exposure with Cache Components enabled.
3. **Zero crawlable internal links & missing H1s/duplicate titles (BUG-002, SEO-001/003)** — weak organic discoverability for a marketing site.
4. **Blank `/quote` initial HTML (BUG-003)** — primary conversion page absent from initial HTML and dependent on JS.
5. **Accessibility barriers (A11Y-001/002/003/004)** — unlabeled form controls, inaccessible modals, no reduced-motion handling.
6. **Broken CTA context (BUG-004/005/007)** and placeholder imagery — user confusion at conversion moments.
7. **Maintainability drift** — failing lint, committed `.history`, dead code/features, unused dependencies, no tests/CI.

### Recommended fixing order
1. BUG-001 (real form submission or honest fallback).
2. SEC-001 + SEC-002 (upgrade Next.js, audit fixes) and SEC-003 (headers).
3. BUG-002 + BUG-006 (links/navigation), BUG-003 (SSR `/quote`), BUG-004/005 (form context).
4. A11Y-001, A11Y-002, A11Y-003, A11Y-004/005.
5. SEO-001, SEO-002, SEO-003, SEO-004; BUG-007.
6. UI-001, UI-002, UI-003, UI-005; BUG-010/011.
7. CODE-001, CODE-002, CODE-003, CODE-004, CODE-005, PERF-001/002, TEST-001; CONTENT-001 verification.

### Technical debt summary
- **Dead/disabled code:** unreachable `ServiceDetailModal`, no-op `onSelectService`, commented-out sections (home industries/portfolio/faq, 7-step process), unused states/imports (67 app warnings).
- **Duplication:** hardcoded brand/domain/contact values across metadata/sitemap/robots/footer/form; repeated icon-mapping switches; footer lists duplicated from data.
- **Tooling debt:** lint fails (5 app errors + 67 warnings; `.history` adds 63 errors/167 warnings), no tests/test script, no error boundaries, experimental Next flags, unused dependencies (`framer-motion`, `@tailwindcss/turbopack`).
- **Asset debt:** 8× duplicate 1.23 MB placeholder `test.png`, misspelled `assests/`, unused boilerplate SVGs, missing OG image.
- **Documentation debt:** README is default create-next-app boilerplate (no project-specific setup/content/architecture/deployment guidance).

### Recommended next steps
1. Triage and schedule Section 13 immediate fixes; assign owner for real lead delivery (email/CRM/WhatsApp store).
2. Upgrade Next.js and verify the Cache Components advisories; add security headers and audit CI gate.
3. Implement link-based navigation and server-rendered quote flow; then run an automated accessibility audit (axe/Lighthouse) and keyboard/screen-reader pass.
4. Clean repo/tooling (`.history`, lint, unused deps/code), add tests/CI, replace assets, and define a performance budget.
5. After fixes, re-run this audit's verification checklist: build/lint/tsc, route/header checks, mobile/desktop rendering, form network submission, modal keyboard test, and Lighthouse/Core Web Vitals.

---

*End of report. No application source code was modified. All findings above are either confirmed by direct observation (source, build/lint/audit/tool output, HTTP or browser measurement) or explicitly marked Confirmed/Potential/Recommendation.*


---

## 15. Remediation Outcomes (Implementation Pass)

**Implementation date:** 2026-12-29
**Scope:** All 40 audit issues were reviewed and addressed in the existing project without rebuilding from scratch or removing business content (company details, services, products, industries, portfolio projects, insights, FAQs and contact details remain in `data/siteData.ts`). The site was restyled around a centralized black/white theme in `app/globals.css`.

**Verification summary for this pass:**
- `npm run build` — exit 0, Next.js 16.5.3, 18 routes generated (17 static/pre-rendered, `/quote` dynamic SSR).
- `npm run lint` — exit 0, 0 errors, 0 warnings.
- `npm run typecheck` — exit 0.
- `npm test` — 4 test files, 12 tests passed.
- `npm audit --audit-level=moderate` — 0 vulnerabilities.
- Production server: all 19 route/asset URLs checked returned expected 200 (404 for unknown route); security headers confirmed; `/quote?service=Education%20ERP` server HTML contains `<option value="Education Technology" selected="">`; `/sitemap.xml` contains 11 URLs; `/robots.txt` references sitemap; OG image is 1200×630 JPEG; manifest, icons and legal routes served.
- Headless Chrome (CDP) verification: 30/30 checks passed across `/`, `/about`, `/services`, `/products`, `/industries`, `/portfolio`, `/insights`, `/contact`, `/quote` (with and without query), `/privacy-policy`, `/terms` and 404, including 320/390/768/1440/1920 px viewports; zero console exceptions/hydration errors on valid routes; no horizontal overflow; one H1 per route; images loaded with alt/dimensions; theme toggle/persistence, mobile nav, hero tabs, FAQ accordion, quote preselection/query sync, form validation/handoff, modal focus/Escape/focus-return and 320 px WhatsApp panel all verified.
- Performance (same local gzip-sum method as Section 6): `/` JS 214 KB gzip (was 260 KB), `/contact` 196 KB (was 242 KB), `/quote` 195 KB (was 242 KB), CSS 8 KB gzip / 44 KB raw (was 18 KB / 154 KB). Home JS reduced ~18%, contact/quote ~19%, CSS ~56%.

| ID | Original severity | Changes made | Primary modified files | Verification | Final status |
|---|---|---|---|---|---|
| BUG-001 | Critical | Removed simulated success/zero-network submit. Client validates then prepares an honest handoff: visitor must open WhatsApp (`wa.me`) or email draft (`mailto:`) and send there; UI states nothing was sent and no data is stored. | `components/sections/ContactAndQuoteSection.tsx`, `lib/enquiry.ts`, `README.md` | Unit tests for message/URL builders + form handoff; CDP verified prepared state, non-claim copy, valid `wa.me`/`mailto` hrefs and no fake "Requirement Received" text. | **FIXED** |
| SEC-001 | Critical | Upgraded `next` and `eslint-config-next` from 16.4.1 to 16.5.3 (patched), updated lockfile; removed insecure/obsolete config. | `package.json`, `package-lock.json`, `next.config.ts` | `npm run build` exits 0 with no SecurityFatalError; `npm audit` 0 vulnerabilities. | **FIXED** |
| BUG-002 | High | Rebuilt Navbar/Footer with Next.js `<Link>` and real `<a href>` links; added Services and legal links; preserved existing routes. | `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`, `components/sections/*` | Rendered HTML shows crawlable internal anchors on every route; CDP verified header Services anchor exists and navigation works. | **FIXED** |
| BUG-003 | High | Replaced client-only page wrappers with server components; `/quote` is a dynamic Server Component reading Promise-based `searchParams` and server-rendering form state/context. | `app/quote/page.tsx`, `app/*/page.tsx`, deleted `components/pages/*` | `next build` marks `/quote` dynamic (`ƒ`); curl/SSR HTML contains selected option and form inputs; CDP query test passed. | **FIXED** |
| A11Y-001 | High | Added `useId`-based unique IDs, explicit labels, `name`, `autocomplete`, `required`, `aria-required`, `aria-invalid`, `aria-describedby`, error summary (`role="alert"`), focusable invalid field and preserved values. | `components/sections/ContactAndQuoteSection.tsx`, `lib/enquiry.ts` | CDP verified every control has matching label, name and autocomplete; validation test verifies summary and `aria-invalid`; Vitest form tests pass. | **FIXED** |
| BUG-004 | Medium | Added `normalizeRequirementType` mapping CTA/query labels to valid option values and shows unmapped service context separately in the message/UI. | `lib/enquiry.ts`, `components/sections/ContactAndQuoteSection.tsx`, `app/quote/page.tsx`, `app/services/page.tsx` | Unit tests cover Education ERP, Printing, Hosting, AI, custom development and unknown fallback; CDP verified `/quote?service=Education%20ERP` selects `Education Technology` while showing `Education ERP` context. | **FIXED** |
| BUG-006 | Medium | Added Services to primary nav; active state handles nested paths and uses `aria-current="page"`. | `components/layout/Navbar.tsx` | CDP verified Services link in desktop/mobile nav; route checks show nav on all pages; lint/build pass. | **FIXED** |
| BUG-007 | Medium | Audited CTA labels and aligned them with actual destinations/quote context; product section now links to quote with normalized requirement labels; removed misleading "View Full Specifications" wording. | `components/sections/ProductsSection.tsx`, `components/sections/IndustriesSection.tsx`, `components/sections/ServicesSection.tsx`, `components/sections/TechFocusSection.tsx` | TypeScript/lint/build pass; CDP quote CTA navigation test verified label/URL/state; rendered links inspected. | **FIXED** |
| SEC-002 | Medium | Removed unused `framer-motion`, `@tailwindcss/turbopack` and unused `motion`; upgraded direct/transitive dependencies via lockfile; added test deps with Node 22 types. | `package.json`, `package-lock.json` | `npm audit --audit-level=moderate` reports 0 vulnerabilities (including dev tree). | **FIXED** |
| SEC-003 | Medium | Added CSP, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`; set `poweredByHeader: false`. | `next.config.ts` | `curl -I` confirmed all headers present and no `X-Powered-By` header. | **FIXED** |
| UI-001 | Medium | Added inline pre-paint theme script, `ThemeProvider` using `useSyncExternalStore`, localStorage key `thinkable_theme`, system-preference fallback and live media-query listener; `colorScheme` and root class set before hydration. | `app/layout.tsx`, `context/ThemeContext.tsx`, `components/ui/ThemeToggle.tsx` | CDP verified toggle changes root class/body colors/localStorage, persists after reload, and system-dark default renders dark pre-hydration (`suppressHydrationWarning` + no errors). | **FIXED** |
| UI-002 | Medium | Loaded Plus Jakarta Sans (body) and Space Grotesk (headings/display) once via `next/font`, mapped through `@theme inline` variables; removed unused weights/italics and duplicate font links. | `app/layout.tsx`, `app/globals.css` | Build serves self-hosted font files; computed styles/theme utilities use `font-sans`/`font-display`; browser checks show instances load. | **FIXED** |
| UI-003 | Medium | Replaced repeated 1.23 MB `assests/test.png` imports with 8 generated, on-topic WebP service illustrations (~11–19 KB each) under `public/images/services/`; added `imageAlt`; deleted `assests/test.png` and typo directory. | `data/siteData.ts`, `scripts/generate-assets.mjs`, `public/images/services/*`, `types/index.ts` | CDP verified 8 distinct loaded Next Image responses with natural dimensions and alt text; `assests/` no longer exists; build passes. | **FIXED** |
| A11Y-002 | Medium | Added reusable `Modal` with `role="dialog"`, `aria-modal`, `aria-labelledby`, focus move/trap, Escape/backdrop close, body scroll lock and focus return; Insights uses it; removed old inaccessible `Modals.tsx`. | `components/ui/Modal.tsx`, `components/sections/InsightsSection.tsx`, deleted `components/ui/Modals.tsx` | Vitest modal test + CDP verified dialog role, focus inside, Escape close and focus returns to trigger. | **FIXED** |
| A11Y-003 | Medium | Removed motion library animations; added CSS fade utility and `@media (prefers-reduced-motion: reduce)` disabling animations/transitions/smooth scroll. | `app/globals.css`, `components/sections/*`, `package.json` | Source grep confirms no motion imports; reduced-motion CSS present in built stylesheet; build/lint pass. | **FIXED** |
| A11Y-004 | Medium | Added accessible names to icon-only controls, `aria-expanded`/`aria-controls` on nav/FAQ/WhatsApp, `aria-current` for active nav links, keyboard arrow support for tabs, semantic landmarks/sections. | `components/layout/*`, `components/sections/ServicesSection.tsx`, `components/sections/FaqSection.tsx`, `components/sections/HeroSection.tsx`, `components/sections/TechFocusSection.tsx` | CDP verified mobile nav and FAQ ARIA state, hero tabs switch; Vitest theme/modal tests named controls; lint 0 warnings. | **FIXED** |
| SEO-001 | Medium | Root template appends brand once; `buildPageMetadata` sets per-page titles without duplicate suffix and adds canonical/OG/Twitter per route; home uses explicit absolute title. | `lib/site.ts`, `app/layout.tsx`, `app/*/page.tsx` | Rendered `<title>` on all routes inspected: single brand suffix; build output confirms metadata. | **FIXED** |
| SEO-002 | Medium | Generated real 1200×630 `/og-image.jpg`; added complete per-page Open Graph (url/images/siteName) and Twitter card tags via `buildPageMetadata`; removed root canonical leak on 404. | `lib/site.ts`, `app/layout.tsx`, `app/*/page.tsx`, `scripts/generate-assets.mjs`, `public/og-image.jpg` | `/og-image.jpg` returns 200 1200×630 JPEG; HTML route checks show `og:image` and `twitter:title` on all valid pages; 404 has no canonical. | **FIXED** |
| SEO-003 | Medium | Added one meaningful H1 per route (section `headingLevel="h1"` on dedicated pages, Hero H1 on home) and kept section headings hierarchical. | `app/page.tsx`, `app/*/page.tsx`, `components/sections/*`, `components/ui/SectionHeader.tsx` | CDP route check verified exactly 1 H1 on all 12 tested pages (including 404). | **FIXED** |
| PERF-001 | Medium | Removed client page wrappers and motion/framer-motion/obsolete deps; converted static pages/sections to Server Components and isolated interactive islands (nav, theme, forms, tabs, accordions, filters, modals). | `app/**/page.tsx`, deleted `components/pages/*`, `components/sections/*`, `package.json` | Measured local gzip: `/` JS 260→214 KB, `/contact` 242→196 KB, `/quote` 242→195 KB, CSS 18→8 KB; build/lint/tests pass. | **FIXED** |
| CODE-001 | Medium | Rewrote lint-breaking components/types, removed `any`/unused imports/state, configured ESLint ignores and new test files clean. | `eslint.config.mjs`, `components/**`, `context/ThemeContext.tsx`, `lib/enquiry.ts`, `tests/*` | `npm run lint` exits 0 with 0 errors and 0 warnings. | **FIXED** |
| CODE-002 | Medium | Untracked `.history/` from git index, added `.history/` to `.gitignore`, ignored `.history/**` in ESLint and excluded from `tsconfig.json`. | `.gitignore`, `eslint.config.mjs`, `tsconfig.json` | `git status` shows only staged deletions for `.history` (working copies remain ignored); lint/tsc pass. | **FIXED** |
| BUG-005 | Low | `/quote` reads `searchParams` per request and keys the client form by normalized service + raw query so client navigation to a new `?service=` value remounts/synchronizes state. | `app/quote/page.tsx` | CDP verified from `/quote?service=Education%20ERP` clicking header quote CTA (`/quote?service=Custom%20Software`) updates URL and select to `Custom Software`. | **FIXED** |
| BUG-008 | Low | Deleted unreachable `ServiceDetailModal`/old page wrappers and no-op `onSelectService` prop; removed stale layout barrel exports. | deleted `components/pages/*`, `components/layout/ClientLayout.tsx`, `components/ui/Modals.tsx`, `components/layout/index.ts`, `components/sections/ServicesSection.tsx` | `tsc --noEmit` and build pass with no dangling references; source grep confirms removed symbols. | **FIXED** |
| BUG-009 | Low | Removed render-time `window.innerWidth` logic; responsive layout now uses CSS grid/breakpoints only. | `components/sections/ServicesSection.tsx` | CDP checked 320/390/768/1440/1920 px with no horizontal overflow; SSR build passes. | **FIXED** |
| BUG-010 | Low | Rebuilt WhatsApp floating panel with viewport-bounded width (`min(20rem, calc(100vw - 2rem))`), accessible toggle/dialog, Escape close and labeled textarea. | `components/layout/WhatsAppFloatingButton.tsx` | CDP at 320×568 measured panel left 16px/right 304px/width 288px with no overflow. | **FIXED** |
| BUG-011 | Low | Replaced undefined `animate-fadeIn` with `--animate-fade-in` token and `animate-fade-in` usages; added reduced-motion override. | `app/globals.css`, `components/sections/HeroSection.tsx` (and other fade usages) | Grep confirms no `animate-fadeIn`; built CSS includes animation utility; build/lint pass. | **FIXED** |
| A11Y-005 | Low | Removed duplicate `theme-toggle-btn` IDs; `ThemeToggle` uses no fixed duplicate IDs and `useId` where needed; mobile drawer IDs unique. | `components/ui/ThemeToggle.tsx`, `components/layout/Navbar.tsx` | CDP opened mobile drawer and scanned all `[id]` values: zero duplicate IDs. | **FIXED** |
| UI-005 | Low | Rebuilt `loading.tsx` and `not-found.tsx` with semantic theme tokens/accessible status; added `error.tsx` and `global-error.tsx` boundaries. | `app/loading.tsx`, `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx` | Build includes error/loading routes; CDP 404 renders themed heading/CX without console errors on valid routes; lint/tsc pass. | **FIXED** |
| SEO-004 | Low | Sitemap uses deterministic `SITE_LAST_MODIFIED` constant (no `new Date()` per request) and static build-time generation. | `app/sitemap.ts`, `lib/site.ts` | Build route table marks `/sitemap.xml` static; curl returns 11 consistent URLs. | **FIXED** |
| PERF-002 | Low | Navbar scroll handler uses `requestAnimationFrame` coalescing and `{ passive: true }` with cleanup. | `components/layout/Navbar.tsx` | Build/lint pass; CDP scroll/lazy-load checks on all routes without console errors. | **FIXED** |
| CODE-003 | Low | Removed dead client wrappers/commented sections/unused imports/state/callbacks; simplified duplicated modal/animation code and removed unused `QuoteFormData`/industry color fields. | `components/sections/*`, `types/index.ts`, `data/siteData.ts`, deleted `components/pages/*` | ESLint 0 warnings/errors, tsc 0, build passes. | **FIXED** |
| CODE-004 | Low | Centralized site URL/name/OG/JSON-LD metadata in `lib/site.ts` (env-configurable `NEXT_PUBLIC_SITE_URL`), contact copy from `COMPANY_INFO`, dynamic footer year, legal routes and shared enquiry options; removed hardcoded © year. | `lib/site.ts`, `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `components/layout/Footer.tsx`, `components/sections/ContactAndQuoteSection.tsx`, `data/siteData.ts` | Build/HTTP checks show metadata/sitemap/robots consistent; lint/tsc pass. | **FIXED** |
| CODE-005 | Low | Added route-level and root error boundaries with retry/home actions and digest reference, using semantic theme styles. | `app/error.tsx`, `app/global-error.tsx` | Build compiles; lint/tsc pass; source review confirms client boundaries. | **FIXED** |
| TEST-001 | Low | Added Vitest + jsdom + Testing Library setup/config, scripts (`test`, `test:watch`, `typecheck`, `assets`), and tests for enquiry utilities, form behavior, modal accessibility and theme toggle. | `vitest.config.mts`, `tests/setup.ts`, `tests/*.test.ts(x)`, `package.json` | `npm test`: 4 files, 12 tests passed; `npm run typecheck` exit 0. | **FIXED** |
| SEC-004 | Info | Since no backend exists, removed server-submission path entirely so no unvalidated form data is accepted; retained client validation and added explicit README integration note describing server validation/rate-limit/anti-spam requirements if a backend is later connected. | `components/sections/ContactAndQuoteSection.tsx`, `README.md`, `lib/enquiry.ts` | CDP verified no network submission/fake success; validation tests pass; README documents backend integration. | **FIXED** |
| SEO-005 | Info | Added web manifest, 192/512/180 touch icons and app icon routes; added `themeColor` viewport metadata; removed redundant `keywords` metadata. | `app/manifest.ts`, `app/icon.png`, `app/apple-icon.png`, `public/icons/*`, `public/apple-touch-icon.png`, `app/layout.tsx` | HTTP 200 for manifest/icons; manifest valid JSON; build generates metadata routes; layout source has no keywords. | **FIXED** |
| SEO-006 | Info | Added shareable `/privacy-policy` and `/terms` pages with accurate description of the no-backend WhatsApp/email handoff; linked from footer; removed modal-only legal pattern. | `app/privacy-policy/page.tsx`, `app/terms/page.tsx`, `components/layout/Footer.tsx`, `app/sitemap.ts` | Routes return 200, have unique titles/canonicals/single H1, included in sitemap; CDP route checks pass. | **FIXED** |
| CODE-006 | Info | Cleaned `next.config.ts`: kept only the owner-enabled `experimental.agentFeedback` flag, removed dead turbopack/commented blocks and added production security headers; `cacheComponents`/partial prefetching removed with content changes verified. | `next.config.ts` | Build succeeds under Next 16.5.3; headers verified by `curl -I`; no obsolete experimental flags remain except requested agentFeedback. | **FIXED** |
| CONTENT-001 | Info | Annotated sample dashboard metrics as illustrative/sample, added "illustrative preview" label, added portfolio illustrative-case-study disclaimer, and retained existing product status labels; no new clients/statistics/achievements invented. | `components/sections/HeroSection.tsx`, `components/sections/PortfolioSection.tsx`, `components/sections/ProductsSection.tsx`, `data/siteData.ts` | Source/browser checks confirm disclaimers visible on home/portfolio; business content preserved. | **FIXED** |

### Known limitations / notes after remediation
- **No backend for lead delivery:** form intentionally does not claim submission. Real end-to-end WhatsApp/email delivery was not exercised (external apps out of scope); URL construction and hrefs were verified. If a server endpoint is added later, implement server-side validation, rate limiting and spam protection as documented in `README.md`.
- **CSP:** current policy permits inline scripts/styles required by Next.js; tighten with nonces/hashes if the hosting platform supports it.
- **Not re-tested in this pass:** Lighthouse/Core Web Vitals, external axe/WAVE, real screen readers, Safari/Firefox/iOS/Android devices, visual pixel regression, load/penetration testing, production CDN/TLS config. Local Chromium CDP, unit tests, build/lint/typecheck/audit and HTTP checks all passed.
- **Agent feedback:** `experimental.agentFeedback` remains enabled as directed by the repository owner's `AGENTS.md`; one Next.js agent-feedback instructions pass was run after verification.

*End of remediation record. Section 1–14 above preserve the original audit findings and baseline measurements.*
