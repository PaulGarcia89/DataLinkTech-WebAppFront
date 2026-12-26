# DataLink Tech Corp — Agent Instructions

## Project Overview
Next.js 16 (App Router) static export site in Spanish with English i18n. Published to Vercel. The static pages use one root Vercel server function for HubSpot lead sync; no custom CRM or lead database is maintained.

## Key Commands
```bash
npm ci                    # install deps (Node 22+)
npm run dev               # dev server (runs i18n:generate first)
npm run lint              # ESLint (ignores generated/en, out, .next)
npm run typecheck         # tsc --noEmit (runs i18n:generate first)
npm run build             # static export to out/ (runs i18n:generate first)
npm run preview           # serve out/ with npx serve
python3 scripts/audit-static.py  # validate exported HTML (canonical, hreflang, links, structured data)
```

**Validation order:** `lint` → `typecheck` → `build` → `audit-static.py`

## Critical Conventions

### i18n — Do Not Edit Generated Files
- Source of truth: `src/app/(es)`, `src/components`, `src/lib` (Spanish)
- Dictionary: `src/i18n/en.json`
- `npm run i18n:generate` runs automatically before `dev`, `build`, `typecheck`
- Generates `src/generated/en/**` and `src/app/en/**` — **never edit these directly**
- After text changes: update `en.json`, then run full validation pipeline

### Design System — Planos
Every section uses a "plano" class that sets CSS variables. Components inherit colors from the plano, they don't define their own.

| Plano | Class | Background | Accent |
|-------|-------|------------|--------|
| Deep  | `plane-deep`  | `#050a12` | cyan   |
| Navy  | `plane-navy`  | `#0b2d5b` | cyan   |
| Paper | `plane-paper` | `#f4f6f8` | blue   |
| White | `plane-white` | `#ffffff` | blue   |

Tokens: `src/styles/tokens.css` → imported in `src/app/globals.css`

### Content
- All site content: `src/lib/content.ts` (services, sectors, method, pillars, contact)
- Change text there → updates everywhere
- Default rollback mode: contact form posts first to Formspree (`src/i18n/integrations.ts`), then syncs accepted requests through the root Vercel function `api/hubspot-lead.mjs`. Public contact email and JSON-LD email share `contact.email` in `src/lib/content.ts`; Formspree notification recipients are configured separately in its dashboard and require mailbox verification.

- HubSpot-only candidate: `NEXT_PUBLIC_LEAD_PROVIDER=hubspot` and server `LEAD_PROVIDER=hubspot` must be activated together after Preview acceptance. See `docs/migracion-hubspot-exclusivo.md`. Never remove the legacy mode/account before authorization. New mode requires verified unique HubSpot properties and the persistent alert receiver; fail closed if absent.

### Fonts
Local via `next/font` in `src/app/layout.tsx`: Poppins (display) + Montserrat (text). No Google Fonts requests.

### Interactive Visuals (Client Components)
- `CoreSchematic` — hero core with 6 nodes, auto-cycles every 2.2s, respects `prefers-reduced-motion`
- `VenueMap` — conceptual venue layers (network, POS, security, AI, support)
- `Reveal` — scroll reveal (no flash: visible content stays visible)

All use `useSyncExternalStore` for `prefers-reduced-motion` to avoid hydration mismatch.

### Static Export Config
`next.config.ts`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`. `vercel.json` uses the `Other` preset to serve the `out/` static export and build the root `api/` Vercel function; this handler is not a Next.js Route Handler.

### ESLint Ignores
`eslint.config.mjs` ignores: `src/generated/**`, `src/app/en/**`, `out/**`, `.next/**`, `next-env.d.ts`

### Tests
- `npm run test:hubspot` tests the Vercel handler with a simulated HubSpot API and fictitious data.
- `npm run test:e2e:journeys` intercepts both Formspree and HubSpot requests; it does not prove live CRM or email delivery.
- Validation order: lint → typecheck → build → static audit. Run the mock tests when working on CRM submission handling.

## Architecture Notes
- Route structure: `src/app/(es)/**` for Spanish, generated `src/app/en/**` for English
- The only runtime server function is `api/hubspot-lead.mjs`, deployed by Vercel separately from the static Next export. Its token is runtime-only `HUBSPOT_ACCESS_TOKEN`; never add a `NEXT_PUBLIC_` variant.
- Components in `src/components/**`, shared lib in `src/lib/**`
- Path alias `@/*` → `./src/*`
- CSS modules for component-scoped styles (e.g., `src/styles/platform.module.css`)

## Deployment
- `main` branch → production on Vercel (project: `data-link-tech-web-app-front`)
- Working branches → Vercel previews
- Domain: `www.datalinkcorporation.com` (Cloudflare DNS → Vercel)

## Common Gotchas
- **Hydration mismatch**: Client components reading `prefers-reduced-motion` must use `useSyncExternalStore` (see `CoreSchematic`, `Reveal`)
- **Language switch**: Preserves current page. Each page has `lang`, canonical, `hreflang`. Sitemap includes both languages.
- **Audit script** expects exactly 38 pages and zero errors. Fails on missing anchors, broken local links, missing structured data, or incorrect canonical/hreflang.
- **Vercel function boundary** — do not add dynamic Next.js Route Handlers while `output: 'export'` is enabled. The supported HubSpot handler is the root `api/hubspot-lead.mjs` function built through `vercel.json`; keep server secrets out of client code and test the function with mocks locally.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
