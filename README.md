# Godha Website (`godha-website`)

Official brand and architecture showcase website for **Godha** (*ഗോദ* — *"Achieve beyond your imagination."*), built with **Next.js `16.5.3` App Router (`output: 'standalone'`)**, React `19.2.4`, TypeScript strict mode, and Tailwind CSS v4 under the **Apache-2.0** license (`GodhaFoundation`).

## Showcase Scope

- Strictly **brand and architecture showcase only** — never embeds the desktop/mobile application runtime, strictly-private `GodhaFoundation/Godha-Server` backend code, or synthetic binary download links.
- Canonical deployment origins: **`https://dev.godha.innvt.in`** (dev) → **`https://godha.innvt.in`** (prod, permanently retained under `innvt.in`), configurable via `NEXT_PUBLIC_SITE_URL` so production or future custom domains deploy with zero code change.
- Implements the WCAG AA/AAA **Kinetic Championship Volt & Stadium Carbon Glassmorphism** design system (Dark `#0B0E11` / `#C4F135` AAA & Light `#F7F9FA` / `#4A6B00` AA+) with accessible Dark/Light theme toggle and `prefers-reduced-motion` / `prefers-reduced-transparency` compliance.
- Highlights Godha's four ecosystem pillars: **Sports Training Centres & Academy OS**, **Athlete Development & Local AI Lab**, **Escores ISSF 10.9 Precision Championship Engine**, and **Godha Connect** multi-tenant partner platform (anchored by dual-key Ed25519 `eddsa-jcs-2022` Folium W3C VC 2.0 credentials).
- Exposes `GET /api/health` (`HTTP 200`, `Cache-Control: no-store`) for container liveness/readiness probes.

## Scripts

```bash
npm run dev          # Local development server (telemetry disabled)
npm run build        # Production standalone webpack build (next build --webpack)
npm run start        # Run standalone production server (.next/standalone/server.js)
npm run lint         # ESLint 9 + eslint-config-next 16.5.3
npm run type-check   # TypeScript strict check (tsc --noEmit)
npm test             # Contract & accessibility token tests (node:test)
npm run docker:build # Multi-stage non-root node:22-alpine container image
```

## Container Hardening

The included `Dockerfile` builds a multi-stage `node:22-alpine` standalone image running as non-root `nextjs:nodejs` (`UID/GID 1001`) with a built-in `HEALTHCHECK` against `http://127.0.0.1:3000/api/health`. Security headers (strict OWASP CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`, `COOP`) are enforced in `next.config.ts`.
