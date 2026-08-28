# AXERYNTECH — Company Website

> Built, not announced.

Dark, technical, editorial single-page application for AxerynTech — an early-stage
technology company building software products (AxerynAdapt, Finivr), specialized
services, and selected research (DTaaS).

## Stack

- **Vite + React 18 + TypeScript** (strict)
- **Tailwind CSS v4** + custom design-token layer (`src/index.css`)
- Hash-based router (`src/lib/router.tsx`) — deep-linkable, refresh-safe on static hosting
- Zero animation libraries — scramble decode, route wipes, reveals and the boot
  sequence are hand-rolled and honor `prefers-reduced-motion`

## Structure

```
src/
  lib/        content data (single source of truth), router
  components/ motion system, UI primitives, nav, footer, cursor, boot, editorial blocks
  pages/      Home, Products (+detail), Research, Services, Team, Founder, Connect, 404
public/       robots.txt, sitemap.xml
```

## Contact flow

```
Browser → validation + honeypot + rate limit (3 sends / 10 min)
        → FormSubmit relay (server-side processor, no client secrets)
        → axeryntech@gmail.com   (Reply-To: visitor's email)
```

The relay endpoint is isolated in `src/pages/Connect.tsx`; swapping it for a
Next.js route handler / Resend flow later requires no UI changes. Provider keys
never reach the browser.

## Run

```bash
npm install
npm run dev       # local development
npm run build     # production build → dist/
npm run typecheck # tsc --noEmit
```

## Status system

`CONCEPT → RESEARCH → IN DEVELOPMENT → BETA → LIVE → ARCHIVED`

Statuses are data-driven (`src/lib/data.ts`); product pages evolve by changing a
field, not redesigning.
