# Santa Ynez Wine Weekend

iPhone-first companion for the Thanksgiving Weekend Santa Ynez Wine Trip (**Nov 27–29, 2026**).

## Stack

- Vite + React + TypeScript
- Tailwind CSS (pinot / slate v2 aesthetic)
- Zustand (persisted trip state)
- Leaflet (Esri topo/street hubs)
- Recharts (horizontal club chart)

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

## Docs

- [`DOCS_GROUNDED_DATA.md`](./DOCS_GROUNDED_DATA.md) — original 31-venue research + Phases 0–6
- [`DOCS_V2_REFACTOR_PLAN.md`](./DOCS_V2_REFACTOR_PLAN.md) — iPhone portrait UX redesign Phases 1–5
- [`reference/santa_ynez_wine_weekend_v2.html`](./reference/santa_ynez_wine_weekend_v2.html) — visual reference

## Mobile QA targets

- iPhone SE / mini: `375×812`
- iPhone 15 Pro: `390×844`
- Inputs stay at `16px` on mobile (no Safari auto-zoom)
- Map height `260px` on portrait so hub venues stay above the fold
