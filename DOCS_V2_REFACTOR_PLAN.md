# Santa Ynez Wine Weekend (v2) — iPhone-Optimized UX Redesign & Phased Cursor Refactor Plan

## 1. Live Audit of Your Netlify Deployment & What Changed in v2

Reviewing your live deployment (`fanciful-pony-dea2c8.netlify.app`) confirmed every instinct in your feedback—plus surfaced front-end and mobile portrait bottlenecks that made the app feel cramped and unintuitive on a phone:

| Issue Found on Live Site | Why It Hurt Usability (Especially on iPhone) | How v2 Solves It |
| :--- | :--- | :--- |
| **Abstract Branding ("Crush & Compass")** | Guests opening a weekend trip link had to decode a metaphor instead of immediately recognizing their trip. | Renamed clearly to **Santa Ynez Wine Weekend** (`Santa Ynez · Nov 27–29` compact header on iPhone portrait so controls never collide). |
| **2-Tier Nested Navigation (3 Modes + 4 Sub-Tabs)** | Users had to guess whether Wine Clubs lived under `1. Plan & Explore → Budget & Clubs` or `3. Retrospect → Advisor`, while the Map was hidden inside `2. Live On-Site`. | Flattened into **4 obvious noun tabs**: **`Schedule`**, **`Explore`**, **`Map`**, and **`Notes & Clubs`**—rendered as a thumb-zone **iOS Safe-Area Bottom Tab Bar** on iPhone portrait and a single slim top pill bar on desktop. |
| **3 Stacked Header Bars + Multi-Column Overload** | Stacking Brand + Lifecycle Mode Bar + "Viewing As" Bar + 3 alert banners consumed half an iPhone screen before showing a single stop. | Consolidated into **one `56px` mobile sticky header** (`safe-area-inset-top` aware) with compact Guest pill + **`+ Log Pour`** button. `Schedule` defaults to **one clean day at a time** (`Fri 11/27`, `Sat 11/28`, `Sun 11/29`, or `All 3 Days`), with House Tips tucked inside a 1-tap disclosure. |
| **Dense Cards & Full-Screen Modal Text Walls** | Clicking a venue opened a long scrolling wall of metadata, history essays, menu items, and club tiers—with the close button out of thumb reach. | **Native iOS Bottom Sheet (`88dvh`, rounded-top `rounded-t-3xl` with grabber pill & swipe-down dismiss):** Tapping any place opens an Apple Maps–style sheet with 4 icon-above-label action tiles (`Directions`, `Apple Maps`, `Save`, `Log Pour`) and **4 internal tabs**: `Overview`, `Wines & Menu`, `Wine Club`, and `Story`. |
| **iPhone Safari Quirks & Horizontal Table Scroll** | `< 16px` mobile inputs trigger jarring iOS Safari auto-zoom; tall `460px` maps push hub venues off-screen; wide club tables force awkward sideways scrolling. | **iPhone Portrait First (`375px–430px`):** `16px` mobile input font guard (zero Safari auto-zoom), `env(safe-area-inset-bottom)` clearance above the Home Indicator, `260px` mobile map height so **map + hub venues fit on one screen**, and **stacked mobile Wine Club cards** (`md:hidden`) replacing horizontal scroll tables. |
| **2014 Winery Brochure Styling + 3 Live Bugs** | Warm beige/tan (`#FAF7F2`), `Georgia` serif titles, and heavy maroon gradients felt dated—plus: (1) Leaflet overlapped the sticky header on scroll, (2) Live banner printed `"Up next: Up Next:"`, and (3) rotated X-axis winery names clipped on the club chart. | **Contemporary 2026 Aesthetic:** geometric `Inter` sans-serif (`tracking-tight`, `tabular-nums`), airy `#F7F8FA` / `#FFFFFF` cards, Pinot-rose (`#9F1239`) pills, `isolation: isolate; z-index: 0` on the map wrapper, clean `nextLabel` copy, and a **horizontal bar chart** with unclipped labels. |

## 2. Dedicated iPhone Portrait (`375px–430px`) Engineering Checklist

Every component in v2 adheres to these six iOS Safari / Home Screen PWA standards:

1. **Zero iOS Safari Auto-Zoom on Tap:** Add `viewport-fit=cover` in `index.html` and enforce `@media (max-width: 767px) { input, select, textarea { font-size: 16px !important; } }` in global CSS so tapping search bars, dropdowns, or the pour logger on an iPhone never zooms the viewport.
2. **Dynamic Island, Notch & Home Indicator Safe Areas:** Apply `env(safe-area-inset-top)` on the sticky header, `padding-bottom: calc(0.35rem + env(safe-area-inset-bottom))` on `MobileBottomNav`, `padding-bottom: calc(5.75rem + env(safe-area-inset-bottom))` on `<main>`, and `max-h-[88dvh]` / `max-h-[90dvh]` (`dvh`, never `100vh`) on mobile bottom sheets so Safari's dynamic address bar never clips the Save button.
3. **Apple HIG Thumb Targets (`>= 40px–48px`):** Every segmented day button (`grid-cols-4`), action pill, heart toggle (`w-9 h-9`), and rating star uses generous tap geometry with `-webkit-tap-highlight-color: transparent` and `touch-action: manipulation`.
4. **Swipeable Rounded-Top Bottom Sheets (`< 640px`):** Both `VenueSheet` and `QuickLogModal` anchor to the bottom of the iPhone viewport (`items-end sm:items-stretch`, `rounded-t-3xl sm:rounded-none`) with a top drag-handle pill and touch swipe-down-to-dismiss when scrolled to top.
5. **Single-Viewport Split Map (`260px` on iPhone Portrait):** Setting `#valleyMap` to `h-[260px] sm:h-[380px] lg:h-[460px]` keeps both the interactive hub pins **and** the selected hub's venue list visible simultaneously on a `390×844` iPhone screen.
6. **Zero Horizontal Page Overflow & Zero Sideways Tables:** Horizontal category strips use edge-to-edge swipeable pills (`overflow-x-auto no-scrollbar -mx-3.5 px-3.5`), while the 17-Winery Club matrix renders native **stacked mobile cards (`md:hidden`)** on iPhone portrait and a full table (`hidden md:block`) on tablet/desktop.

## 3. Target v2 Component Architecture (Preserving Your Existing `src/data/`!)

Because your `wineweekend2026` repository already has all **31 researched venues**, **17 wine clubs**, **6 AVAs**, **8 verified GPS hubs**, and **Zustand persistence** working, **do NOT rebuild from scratch**. Keep `src/types/trip.ts` and `src/data/*` intact—preserving all verified data and links for [Presqu'ile Winery](https://presquilewine.com/), [Horizon Cellars](https://horizoncellars.com/), [Story of Soil](http://storyofsoilwine.com/), [La Tarantella at Grassini Family Vineyards](https://www.latarantella.com/), [Brave & Maiden Estate](https://braveandmaiden.com/), [Bob's Well Bread Bakery](https://www.bobswellbread.com/), [Plenty on Bell](https://plentyonbell.com/), [Nella Kitchen & Bar](https://nellakitchen.com/), [La Tequila Mexican Restaurant](https://latequilabuellton.com/menu), and [Lucky Penny — Los Olivos](https://www.visitsyv.com/member/lucky-penny-los-olivos/)—and refactor only the UI layer in 5 clean phases:

```text
wineweekend2026/
├── .cursor/rules/syv-companion.mdc          # v2 design, iPhone portrait & zero-clutter rules
├── index.html                               # viewport-fit=cover + Apple PWA meta tags
├── src/
│   ├── types/trip.ts                        # KEEP EXISTING (+ PrimaryTab, NotesSegment, VenueSheetTab)
│   ├── data/                                # KEEP ALL EXISTING 31-VENUE DATA INTACT!
│   │   ├── avasAndHubs.ts                   # 8 GPS hubs + 6 AVAs (unchanged)
│   │   ├── wineries.ts                      # 17 wineries & clubs (unchanged)
│   │   ├── diningAndDrinks.ts               # 14 food, brewery & cocktail spots (unchanged)
│   │   ├── liveMoments.ts                   # Strip duplicate "Up Next:" prefix only
│   │   └── index.ts                         # Barrel export (unchanged)
│   ├── store/useTripStore.ts                # Flat 4-tab state + sheet/modal state
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppHeader.tsx                # 56px mobile / 64px desktop safe-top header
│   │   │   ├── MobileBottomNav.tsx          # Safe-area bottom 4-tab bar (< 768px)
│   │   │   ├── AddGuestModal.tsx            # iOS bottom sheet on mobile / centered modal on sm+
│   │   │   └── ToastBanner.tsx              # Above mobile nav bar (bottom-24 md:bottom-6)
│   │   ├── overlays/
│   │   │   ├── VenueSheet.tsx               # 88dvh iOS bottom sheet (mobile) / right drawer (sm+)
│   │   │   └── QuickLogModal.tsx            # 90dvh iOS bottom sheet w/ 1-tap menu chips
│   │   ├── schedule/
│   │   │   ├── ScheduleTab.tsx              # Full-width 4-col day pills + 1-day default
│   │   │   └── LiveGuideBar.tsx             # Compact mobile bar + expandable checklist
│   │   ├── explore/
│   │   │   ├── ExploreTab.tsx               # Edge-swipe pills + 2-col mobile filter grid + clean cards
│   │   │   └── RegionsSubView.tsx           # 6 AVA cards
│   │   ├── map/
│   │   │   └── MapTab.tsx                   # 260px mobile isolated z-0 map + visible Hub list
│   │   └── notes/
│   │       ├── NotesAndClubsTab.tsx         # Full-width 3-col mobile switcher
│   │       ├── TastingNotesFeed.tsx         # 2x2 mobile KPI grid + logged pours
│   │       ├── UnifiedClubsAndBudget.tsx    # Sliders + ROI check + horizontal chart + mobile club cards
│   │       └── SplitAndRecapView.tsx        # Departure-aware bill splitter + iMessage recap copy
│   └── App.tsx
```

## 4. Five Sequential Copy-Paste Cursor Prompts for `wineweekend2026`

Run **Phases 1 through 5 one at a time** in Cursor's **Agent** mode (`Cmd+I` / Composer). Test at **iPhone 15 Pro (`390×844`)** in Chrome/Safari DevTools (`Cmd+Opt+I` → Toggle Device Toolbar) after each phase!

### Phase 1: Modern Design Tokens, iOS Safari Safe-Area CSS, Data Bugfix & Flat 4-Tab Store

**Files to `@`-mention in Cursor:** `@index.html`, `@tailwind.config.js`, `@.cursor/rules/syv-companion.mdc`, `@src/types/trip.ts`, `@src/data/liveMoments.ts`, `@src/store/useTripStore.ts`

> We are refactoring this app from "Crush & Compass" v1 into **Santa Ynez Wine Weekend (v2)** with a crisp 2026 consumer aesthetic (Airbnb / Partiful / Apple Maps) optimized first for **iPhone Portrait (`375px–430px`)** as well as desktop.
>
> **CRITICAL RULE:** Do NOT touch, edit, or truncate `src/data/wineries.ts`, `src/data/diningAndDrinks.ts`, or `src/data/avasAndHubs.ts`. Keep all 31 venues and 6 AVAs 100% intact.
>
> Make these exact updates:
> 1. **Update `index.html`, `tailwind.config.js`, and global CSS (`src/index.css`):**
>    - In `index.html`, set `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />`, add `<meta name="apple-mobile-web-app-capable" content="yes" />` and `<meta name="theme-color" content="#FFFFFF" />`, and set `<title>` to `"Santa Ynez Wine Weekend — Nov 27–29, 2026"`.
>    - In `tailwind.config.js`, configure `Inter` sans-serif (`['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif']`) and a fresh `pinot` color scale (`50: '#FFF1F2'`, `100: '#FFE4E6'`, `200: '#FECDD3'`, `500: '#F43F5E'`, `600: '#E11D48'`, `700: '#BE123C'`, `800: '#9F1239'`, `900: '#881337'`, `950: '#4C0519'`). Remove all `font-serif` classes.
>    - In `src/index.css`, set `body` background to `#F7F8FA` and ink `#0F172A`, add `-webkit-tap-highlight-color: transparent; touch-action: manipulation; overflow-x: hidden;`, add the **iPhone Safari Anti-Zoom Guard** (`@media (max-width: 767px) { input, select, textarea { font-size: 16px !important; } }`), and add iOS safe-area helper classes (`.safe-top { padding-top: env(safe-area-inset-top, 0px); }`, `.safe-bottom-nav { padding-bottom: calc(0.35rem + env(safe-area-inset-bottom, 0px)); }`, `.safe-bottom-sheet { padding-bottom: calc(1rem + env(safe-area-inset-bottom, 0px)); }`, `.main-safe-pb { padding-bottom: calc(5.75rem + env(safe-area-inset-bottom, 0px)); }`).
> 2. **Update `.cursor/rules/syv-companion.mdc`:**
>    - Enforce: literal app title `"Santa Ynez Wine Weekend"`, zero `font-serif`, iPhone portrait `375px–430px` first (`16px` mobile inputs, `dvh` bottom sheets, `>= 40px` tap targets, zero horizontal page overflow), `isolation: isolate; z-index: 0` on the Leaflet map wrapper, and zero array truncation.
> 3. **Fix duplicate prefix bug in `src/data/liveMoments.ts`:**
>    - Strip any leading `"Up Next: "` from `nextLabel` strings in `LIVE_MOMENTS` so UI never renders `"Up next: Up Next: ..."`.
> 4. **Flatten navigation state in `src/types/trip.ts` and `src/store/useTripStore.ts`:**
>    - Add `PrimaryTab = 'schedule' | 'explore' | 'map' | 'notes'`, `NotesSegment = 'journal' | 'clubs' | 'split'`, and `VenueSheetTab = 'overview' | 'menu' | 'club' | 'story'`.
>    - Shorten default `'all'` participant name to `'All Guests'` so the mobile header dropdown never truncates awkwardly.
>    - Add `activeTab` (default `'schedule'`), `scheduleDay` (default `'Fri 11/27'`), `notesSegment` (default `'journal'`), `activeSheetVenueId: string | null`, `activeSheetTab` (`'overview'`), `isQuickLogOpen: boolean`, and `quickLogPrefill` to `useTripStore.ts` while keeping all persisted logs, expenses, memories, and shortlist IDs intact.
> 5. Verify `npm run build` compiles cleanly.

**Phase 1 Check:** Run `npx tsc --noEmit` and confirm `src/data/wineries.ts` and `src/data/diningAndDrinks.ts` are untouched.

### Phase 2: iPhone-Tuned Slim Header, Safe-Area Bottom Nav & Swipeable iOS Bottom Sheets

**Files to `@`-mention in Cursor:** `@src/types/trip.ts`, `@src/store/useTripStore.ts`, `@src/data/index.ts`, `@src/utils/maps.ts`

> Build the iPhone-portrait-optimized v2 app shell and native-feeling iOS bottom sheet overlays:
> 1. **Create `src/components/layout/AppHeader.tsx` (`sticky top-0 z-40 safe-top`):**
>    - Single `h-14 sm:h-16` row (`bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3.5 sm:px-6`).
>    - Left: `w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-pinot-800` wine icon + responsive title (`"Santa Ynez"` on `< 640px` with `"Nov 27–29 · Los Alamos"` subtitle so `375px` screens never crowd; full `"Santa Ynez Wine Weekend"` on `sm+`).
>    - Center (`hidden md:flex`): 4-tab pill switcher (`Schedule`, `Explore`, `Map`, `Notes & Clubs` with badge).
>    - Right: Compact Guest switcher pill (`max-w-[92px] sm:max-w-[130px]` + `w-7 h-7` `+` guest button) and primary **`+ Log Pour`** rounded-full button (`min-h-[38px] bg-pinot-800 text-white`).
>    - Conditional slim amber strip below when `activeParticipant.leavesEarlySun` is `true`.
> 2. **Create `src/components/layout/MobileBottomNav.tsx` (`md:hidden fixed bottom-0 inset-x-0 z-40 safe-bottom-nav`):**
>    - 4-column thumb-friendly tab bar (`min-h-[46px]` per tab: `Schedule`, `Explore`, `Map`, `Notes & Clubs` with live count badge) with active `bg-pinot-50/60 text-pinot-800` pill highlight.
> 3. **Create `src/components/overlays/VenueSheet.tsx` (`fixed inset-0 z-50`):**
>    - On **iPhone portrait (`< 640px`)**, anchor at bottom (`items-end sm:items-stretch justify-end`) as a **`max-h-[88dvh] rounded-t-3xl` iOS bottom sheet** with a top grabber pill (`w-10 h-1.5 rounded-full bg-slate-300`) and touch swipe-down-to-dismiss when `scrollTop <= 0`; on `sm+`, render as a full-height `sm:max-w-xl` right drawer.
>    - Header includes **Apple Maps–style 4-tile quick actions** (`grid-cols-4 gap-2`, stacked icon-above-label `flex-col sm:flex-row min-h-[50px]` on mobile so labels never wrap: `Directions`, `Apple Maps`, `Save`, `Log Pour`) and **4 single-line internal tabs** (`Overview`, `Wines & Menu`, `Wine Club`, `Story` at `text-[11px] sm:text-xs`).
>    - Pad scrollable sheet content with `.safe-bottom-sheet`; on `Wines & Menu`, give every `signatureItems` row a 1-tap `+ Log` button that opens `QuickLogModal` pre-filled with that item and price.
> 4. **Create `src/components/overlays/QuickLogModal.tsx` (`fixed inset-0 z-50`):**
>    - Rounded-top `max-h-[90dvh] rounded-t-3xl sm:rounded-2xl` bottom sheet on iPhone portrait with grabber handle, `min-h-[44px]` inputs, 1-tap `signatureItems` chips, full-width `grid-cols-5` `1★–5★` rating buttons, palate/action pills, and a `min-h-[48px]` Save button inside `.safe-bottom-sheet`.

**Phase 2 Check:** In DevTools iPhone 15 Pro (`390×844`) view, verify the top header fits cleanly on one line, the bottom tab bar clears the bottom edge, and `QuickLogModal` slides up cleanly without input zoom.

### Phase 3: Thumb-Friendly Single-Day `ScheduleTab` & Low-Density `ExploreTab`

**Files to `@`-mention in Cursor:** `@src/store/useTripStore.ts`, `@src/data/index.ts`, `@src/data/avasAndHubs.ts`, `@src/data/liveMoments.ts`

> Build the iPhone-optimized `Schedule` and `Explore` tabs:
> 1. **Create `src/components/schedule/LiveGuideBar.tsx`:**
>    - Compact dark card (`bg-slate-900 text-white`): on iPhone portrait, stack the live headline cleanly above a 2-column `grid-cols-2` action row (`Directions` + `Arrival Checklist ▾` toggle, `min-h-[38px]`) so nothing truncates off-screen. When expanded, show checkpoint selector, hours, clean `"Up next: ..."` text, 3 arrival bullets, and a `grid-cols-2 sm:flex` button bar (`Apple Maps`, `Copy Address`, `Place Details & Wines`, `Log Pour Here`).
> 2. **Create `src/components/schedule/ScheduleTab.tsx`:**
>    - Compact Weekend Itinerary header card with `Weekend House Tips (3) ▾` (collapsed by default!) and `Browse 23 Bonus Spots` pill.
>    - **Full-width 4-column segmented day bar on mobile** (`w-full sm:w-auto grid grid-cols-4 sm:inline-flex`, `min-h-[40px]`): `Fri 11/27` (default!), `Sat 11/28`, `Sun 11/29`, `All 3 Days`.
>    - Timeline stop cards: on mobile, display Time + Status badge cleanly on the top row, bold Venue Title + metadata + concise 1-sentence highlight in the middle, and a thumb-friendly **`grid-cols-2` full-width button pair** (`Details & Menu` + `Directions`, `min-h-[42px]`) at the bottom of the card. Dim Sunday PM stops when viewing as `Claire` or `Zach`.
> 3. **Create `src/components/explore/ExploreTab.tsx` and `RegionsSubView.tsx`:**
>    - Edge-to-edge swipeable category pills (`overflow-x-auto no-scrollbar -mx-3.5 px-3.5 sm:mx-0 sm:px-0`): `All Places (31)`, `Wineries (17)`, `Bakery & Lunch (4)`, `Dinners (3)`, `Breweries & Bars (7)`, `Wine Regions (6 AVAs)`.
>    - Mobile-friendly filter card: full-width search bar (`min-h-[42px]`) above a neat `grid-cols-2 sm:flex` grid for Town select, Grape select, `Walk-In OK`, and `Saved ♥`.
>    - Low-density venue cards with `w-9 h-9` heart button, `line-clamp-2` description, up to 3 varietal tags, price footer, and `Details →` opening `VenueSheet`.

**Phase 3 Check:** Verify at `375px` and `390px` portrait widths that zero horizontal scrollbars appear on `Schedule` or `Explore`, and tapping any card opens the 4-tab `VenueSheet` bottom sheet.

### Phase 4: Single-Viewport Split `MapTab` & Mobile-Card `NotesAndClubsTab`

**Files to `@`-mention in Cursor:** `@src/data/avasAndHubs.ts`, `@src/data/index.ts`, `@src/store/useTripStore.ts`, `@src/utils/calculations.ts`

> Build `MapTab` and `NotesAndClubsTab` tuned specifically for iPhone portrait ergonomics:
> 1. **Create `src/components/map/MapTab.tsx`:**
>    - Swipeable route filter pills + `Topo Terrain` / `Street Map` toggle.
>    - **IPHONE PORTRAIT SPLIT HEIGHT + Z-INDEX ISOLATION:** Wrap Leaflet inside `<div className="relative z-0 isolate rounded-2xl overflow-hidden border border-slate-200 shadow-sm">` with responsive height **`h-[260px] sm:h-[380px] lg:h-[460px]`**. At `260px` on iPhone portrait, tapping any numbered hub pin immediately shows the selected hub's venues right underneath on the same screen without scrolling—while `isolate z-0` ensures Leaflet never overlaps the `z-40` sticky header! Call `map.invalidateSize()` on mount, tab activation, and resize.
> 2. **Create `src/components/notes/NotesAndClubsTab.tsx`:**
>    - Full-width `grid-cols-3` segmented bar on mobile (`Tasting Notes`, `Clubs & Budget`, `Split & Recap`, `min-h-[40px]`).
>    - **`TastingNotesFeed.tsx`:** `grid-cols-2 lg:grid-cols-4` KPI cards + full-width `+ Log a Wine or Dish` button (`min-h-[44px]`) + pour cards.
>    - **`UnifiedClubsAndBudget.tsx`:** Personal budget sliders + Wine Club ROI calculator (`grid-cols-3` compact mobile inputs for `Visits / Yr`, `Party Size`, `Wine $ / Yr`) + **Horizontal Bar Chart** (shortening long winery names on `< 480px` viewports so bars stay wide and zero labels clip) + **Stacked Mobile Club Cards (`md:hidden`)** on iPhone portrait alongside the desktop table (`hidden md:block`) so mobile users never have to scroll a table sideways!
>    - **`SplitAndRecapView.tsx`:** Mobile-friendly shared bill form (`Amount` + `Paid by` paired in a 2-column row on mobile), Sunday PM Claire/Zach exclusion checkbox, live settlement grid, highlights composer, and `Copy Group Recap` / `Export JSON` / `Import`.

**Phase 4 Check:** Open `Map` at `390×844`—confirm both the map and Hub #4 venue cards appear together above the fold and scrolling never covers the header. Open `Notes & Clubs → Clubs & Budget`—confirm the 17 clubs render as clean stacked mobile cards with zero horizontal scrolling.

### Phase 5: Final `App.tsx` Wiring, Legacy Cleanup & Mobile QA Pass

**Files to `@`-mention in Cursor:** `@src/App.tsx`, `@src/store/useTripStore.ts`

> Complete the v2 wiring in `src/App.tsx` and run a final mobile portrait + production build audit:
> 1. Update `src/App.tsx` to render `AppHeader`, `<main className="flex-1 max-w-6xl w-full mx-auto px-3.5 sm:px-6 pt-4 sm:pt-5 main-safe-pb">` (switching across `ScheduleTab`, `ExploreTab`, `MapTab`, and `NotesAndClubsTab`), `MobileBottomNav`, `VenueSheet`, `QuickLogModal`, `AddGuestModal`, and `ToastBanner` (positioned `bottom-24 md:bottom-6` so toasts clear the mobile bottom tab bar).
> 2. Delete unused v1 components (`TopHeader.tsx`, `VenueDossierModal.tsx`, and old `src/components/{plan,live,retro}` files) while keeping `src/data/*`, `src/types/trip.ts`, `src/store/useTripStore.ts`, and `src/utils/*`.
> 3. Verify zero `"Crush & Compass"` strings and zero `font-serif` classes remain anywhere in `src/`, run `npm run build`, and confirm zero TypeScript or Vite bundle errors.

**Phase 5 Check:** Run `npm run build`, verify at `375×812` (iPhone mini/SE) and `390×844` (iPhone 15/16 Pro), then push (`git add . && git commit -m "v2 UX redesign optimized for iPhone portrait" && git push`) so Netlify updates `fanciful-pony-dea2c8.netlify.app`!
