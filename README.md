# Crush & Compass — Santa Ynez Wine Weekend

Offline-friendly progressive web companion for the Thanksgiving Weekend Santa Ynez Wine Trip (**Nov 27–29, 2026**).

## Stack

- Vite + React + TypeScript
- Tailwind CSS (berry / parchment theme)
- Zustand (persisted trip state)
- Leaflet (Esri topo/street hubs)
- Recharts (wine club matrix)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Grounded research

See [`DOCS_GROUNDED_DATA.md`](./DOCS_GROUNDED_DATA.md) for all 31 venues, wine clubs, AVA notes, and the phased Cursor build plan.

Cursor rules live in [`.cursor/rules/syv-companion.mdc`](./.cursor/rules/syv-companion.mdc) with `alwaysApply: true` (anti-truncation, no `alert()`, safe `localStorage`, Esri Leaflet tiles).

Visual reference for Plan/Live/Retro UI polish: [`reference/santa_ynez_harvest_crush.html`](./reference/santa_ynez_harvest_crush.html) — `@`-mention it in Composer when mirroring card copy or spacing.

### Phased rebuild tip (smaller models)

Run **one fresh Agent chat per phase**, `@`-mention only the files listed in Section 4 of `DOCS_GROUNDED_DATA.md`, and pass that phase’s verification gate (`npx tsc --noEmit` / `npm run build`) before Accept All.
