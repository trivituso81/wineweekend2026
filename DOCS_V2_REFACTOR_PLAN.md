# Santa Ynez Wine Weekend (v2) — Luxury Editorial UX & Phased Cursor Refactor Plan

## 1. The "WOW" Art Direction + UX Overhaul (`Auberge Resorts × Airbnb Luxe × Apple Design`)

To make guests open your link on their iPhone and immediately say **"WOW"**—without sacrificing crystal-clear navigation or progressive disclosure—v2 pairs a calm, flat 4-tab information architecture with cinematic California wine-country editorial craft:

| Layer | Previous Problem | New "WOW" Luxury Editorial Standard |
| :--- | :--- | :--- |
| **Typography Pairing** | v1 used clunky system `Georgia`; flat SaaS sans-serif alone felt too utilitarian. | **High-Fashion Editorial Display + Crisp Geometric Sans:** Google Fonts `Cormorant Garamond` (`600/700` + `italic 500`, used by *Auberge Resorts* & *Kinfolk*) paired with `Plus Jakarta Sans` (`tabular-nums` for times, prices & splits). |
| **Hero & Card Visuals** | Text-only white boxes looked like an office dashboard rather than a Santa Ynez getaway. | **Immersive Golden-Hour Photography:** Full-bleed rounded-3xl architectural terrace hero w/ frosted-glass floating badges, side-cropped photography on every Schedule stop, `h-40` hover-zoom photography on all 31 Explore cards, and an edge-to-edge `h-44` visual header crowning every `VenueSheet` drawer. |
| **Surface & Materiality** | Harsh gray/white boxes or muddy 2014 beige/maroon gradients. | **Sunlit Travertine + Liquid Glass:** Warm `#FAF7F2` canvas with a subtle top Pinot-ruby ambient radial glow, translucent `backdrop-blur-xl` frosted glass pills (`.glass-pill-light`), deep Espresso-Blackberry (`#181114`) contrast, and luminous Pinot-ruby CTA buttons (`.btn-pinot-luxe`) with inner specular highlights. |
| **iPhone Portrait Navigation** | 3 stacked top bars + 7 nested modes/subtabs crowded half the screen. | **Floating iOS Liquid-Glass Pill Dock:** Single `56px` translucent top header + a floating `bg-[#181114]/90 backdrop-blur-2xl rounded-full` bottom dock (`Schedule`, `Explore`, `Map`, `Notes & Clubs`) hovering cleanly above the iPhone Home Indicator. |
| **Progressive Disclosure** | Long text walls on cards and inside modals. | **Zero Clutter:** `Schedule` defaults to 1 day at a time (`Fri 11/27`), House Tips stay tucked in a 1-tap disclosure, Explore cards show only 3 airy lines beneath their photo, and `VenueSheet` splits details into 4 crisp tabs (`Overview`, `Wines & Menu`, `Wine Club`, `Story`). |
| **Whole-Group Guest Model + Bugfixes** | Pre-loading only the 4 organizers made other guests feel left out and divided bills by 4; plus 3 live Netlify bugs. | Upfront **Add Your Name / Full Guest List** pill, comma-separated bulk guest entry, **Total Guests on Trip (`- / +`)** headcount bill splitter (defaulting to `8`), `isolate z-0` map z-index fix, clean `"Up next:"` copy, and a horizontal Wine Club chart + stacked mobile club cards. |

## 2. Exporting or Mapping the Editorial Photography for `wineweekend2026`

In the Canvas preview (`santa_ynez_wine_weekend.html`), 6 bespoke AI-photographed Santa Ynez scenes are base64-embedded directly inside the HTML. For your `wineweekend2026` repo on Netlify, you have two effortless ways to get the exact same visual richness:
* **Option A (Fastest — Zero File Copying):** Phase 1 creates `src/utils/venueVisuals.ts` with 6 curated, high-resolution, royalty-free California vineyard, tasting flight, wood-fired culinary, barrel cellar, and candlelit cocktail photographs mapped automatically to all 31 venues by category and setting.
* **Option B (Use the Exact Generated Images):** Right-click *"Save Image As..."* on any hero/card photo in the Canvas preview and drop them into `public/images/` (`hero-terrace.jpg`, `autumn-vines.jpg`, `tasting-flight.jpg`, `courtyard-food.jpg`, `barrel-cellar.jpg`, `tavern-bar.jpg`), pointing `src/utils/venueVisuals.ts` to `/images/...`.

## 3. Target v2 File Structure (Keeping Your Existing `src/data/` 100% Intact!)

Do **NOT** delete or regenerate `src/data/wineries.ts`, `src/data/diningAndDrinks.ts`, or `src/data/avasAndHubs.ts`—all verified pricing, wine clubs, coordinates, and canonical links ([Presqu'ile Winery](https://presquilewine.com/), [Horizon Cellars](https://horizoncellars.com/), [Story of Soil](http://storyofsoilwine.com/), [La Tarantella at Grassini Family Vineyards](https://www.latarantella.com/), [Brave & Maiden Estate](https://braveandmaiden.com/), [Bob's Well Bread Bakery](https://www.bobswellbread.com/), [Plenty on Bell](https://plentyonbell.com/), [Nella Kitchen & Bar](https://nellakitchen.com/), [La Tequila Mexican Restaurant](https://latequilabuellton.com/menu), and [Lucky Penny — Los Olivos](https://www.visitsyv.com/member/lucky-penny-los-olivos/)) stay untouched while you upgrade the visual & UX layer in 5 phases:

```text
wineweekend2026/
├── .cursor/rules/syv-companion.mdc          # Luxury editorial + iPhone portrait + full-group rules
├── index.html                               # Cormorant Garamond + Plus Jakarta Sans + viewport-fit=cover
├── src/
│   ├── types/trip.ts                        # KEEP EXISTING (+ PrimaryTab, NotesSegment, VenueSheetTab)
│   ├── data/                                # KEEP ALL EXISTING 31-VENUE DATA INTACT!
│   ├── utils/
│   │   ├── maps.ts                          # Existing GPS & clipboard helpers
│   │   ├── calculations.ts                  # Existing + full-headcount splitter math
│   │   └── venueVisuals.ts                  # NEW: Maps all 31 venues to 6 atmospheric photo themes
│   ├── store/useTripStore.ts                # Flat 4-tab state + totalGroupHeadcount + bulk guest add
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppHeader.tsx                # Translucent #FAF7F2/85 header + Guest capsule + "+ Log Pour"
│   │   │   ├── FloatingMobileDock.tsx       # iOS Liquid-Glass floating pill dock (< 768px)
│   │   │   ├── GuestRosterSheet.tsx         # Add your name or comma-separated full group list
│   │   │   └── ToastBanner.tsx              # Obsidian pill toast above floating dock
│   │   ├── overlays/
│   │   │   ├── VenueSheet.tsx               # 90dvh iOS sheet crowned w/ h-44 photo + 4 tabs
│   │   │   └── QuickLogModal.tsx            # 90dvh iOS sheet w/ 1-tap signature chips
│   │   ├── schedule/
│   │   │   ├── ScheduleTab.tsx              # Full-bleed Golden-Hour Hero + Editorial Photo Timeline
│   │   │   └── LiveGuideBar.tsx             # Obsidian-velvet live capsule + pulsing emerald dot
│   │   ├── explore/
│   │   │   ├── ExploreTab.tsx               # Airbnb-Luxe h-40 photo cards + frosted glass badges
│   │   │   └── RegionsSubView.tsx           # Full-bleed Transverse banner + 6 AVA cards
│   │   ├── map/
│   │   │   └── MapTab.tsx                   # 260px mobile isolated z-0 map + editorial Hub list
│   │   └── notes/
│   │       ├── NotesAndClubsTab.tsx         # Tasting Notes | Clubs & Budget | Split & Recap
│   │       ├── TastingNotesFeed.tsx         # Editorial KPI strip + pour journal
│   │       ├── UnifiedClubsAndBudget.tsx    # Sliders + ROI check + horizontal chart + mobile club cards
│   │       └── SplitAndRecapView.tsx        # Total headcount stepper + full-roster splitter + recap
│   └── App.tsx
```

## 4. Five Sequential Copy-Paste Cursor Prompts for `wineweekend2026`

Run **Phases 1 through 5 one at a time** in Cursor's **Agent** mode (`Cmd+I` / Composer).

### Phase 1: Luxury Editorial Fonts, Liquid-Glass Theme, Curated Visuals Helper & Store

**Files to `@`-mention in Cursor:** `@index.html`, `@tailwind.config.js`, `@.cursor/rules/syv-companion.mdc`, `@src/types/trip.ts`, `@src/data/liveMoments.ts`, `@src/store/useTripStore.ts`

> Upgrade this app from "Crush & Compass" v1 into **Santa Ynez Wine Weekend (v2)** with a breathtaking **Auberge Resorts × Airbnb Luxe × Apple Liquid Glass** editorial aesthetic, optimized for **iPhone Portrait (`375px–430px`)** and inclusive of the **entire family & friends group**.
>
> **CRITICAL RULE:** Do NOT touch, edit, or truncate `src/data/wineries.ts`, `src/data/diningAndDrinks.ts`, or `src/data/avasAndHubs.ts`. Keep all 31 venues and 6 AVAs 100% intact.
>
> Make these exact updates:
> 1. **Load Editorial Google Fonts & iOS Meta Tags in `index.html`:**
>    - Set `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />`, `<meta name="apple-mobile-web-app-capable" content="yes" />`, `<meta name="theme-color" content="#181114" />`, and `<title>Santa Ynez Wine Weekend — Nov 27–29, 2026</title>`.
>    - Load Google Fonts `Cormorant Garamond` (`ital,wght@0,500;0,600;0,700;1,500;1,600`) and `Plus Jakarta Sans` (`wght@400;500;600;700`).
> 2. **Configure `tailwind.config.js` & Luxury Surface Utilities in `src/index.css`:**
>    - Add `fontFamily: { display: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['"Plus Jakarta Sans"', 'Inter', '-apple-system', 'sans-serif'] }`, `obsidian: { 900: '#181114', 800: '#261A1F' }`, and `pinot: { 50: '#FFF1F3', 100: '#FFE4E8', 200: '#FECDD6', 600: '#E11D48', 700: '#BE123C', 800: '#9F1239', 900: '#881337', 950: '#4C0519' }`.
>    - In `src/index.css`, style `body` with `#FAF7F2` + subtle top ambient glow (`radial-gradient(1100px 520px at 50% -120px, rgba(159, 18, 57, 0.08), rgba(180, 83, 9, 0.04) 48%, transparent 75%)`), ink `#181114`, iOS Safari anti-zoom guard (`@media (max-width: 767px) { input, select, textarea { font-size: 16px !important; } }`), and reusable luxury classes:
>      - `.surface-card` (`bg-white/95 backdrop-blur-md border border-stone-900/[0.075] rounded-[22px]` + diffused warm ambient shadow)
>      - `.btn-pinot-luxe` (`linear-gradient(135deg, #9F1239 0%, #BE123C 55%, #881337 100%)` with glowing shadow + `inset 0 1px 0 rgba(255,255,255,0.22)`)
>      - `.glass-pill-light` (`bg-white/16 backdrop-blur-md border border-white/28 text-white`)
>      - `.hero-scrim` & `.card-photo-scrim` multi-stop dark editorial image overlays
>      - `.safe-top`, `.safe-floating-dock`, `.safe-bottom-sheet`, and `.main-safe-pb`.
> 3. **Create `src/utils/venueVisuals.ts`:**
>    - Export `HERO_TERRACE_IMAGE`, `AVA_VINES_IMAGE`, and `getVenueEditorialImage(venue: Venue): string` mapping every venue cleanly across 6 curated high-resolution `1200px` Unsplash photography URLs (Golden-hour architectural winery terrace for estate wineries; Autumn Santa Ynez vineyard hills for canyon estates; Sunlit wine flight table for walkable Los Olivos/Bell St cottages; Olive-tree courtyard sourdough, pastries & wood-fired pizza for bakeries/delis/Nella; Candlelit barrel cellar for Plenty on Bell & Barrelworks; Moody historic tavern cocktail bar for Mattei's, Pico, Coast Range, La Tequila & breweries) with graceful gradient fallback on `onError`.
> 4. **Fix `src/data/liveMoments.ts` & Upgrade `src/store/useTripStore.ts`:**
>    - Strip any leading `"Up Next: "` from `nextLabel` in `LIVE_MOMENTS`.
>    - Add flat 4-tab state (`activeTab: 'schedule' | 'explore' | 'map' | 'notes'`, `scheduleDay: 'Fri 11/27'`), `totalGroupHeadcount: 8`, `addGuestsBulk(commaSeparatedNames, leavesEarlySun)`, `activeSheetVenueId`, `activeSheetTab`, `isQuickLogOpen`, and `isGuestRosterOpen`, labeling Claire, Zach, Debi & Mara as `"Organizer"`.
> 5. Update `.cursor/rules/syv-companion.mdc` with these v2 visual & mobile rules and confirm `npm run build` succeeds.

**Phase 1 Check:** Run `npx tsc --noEmit` and confirm `src/data/wineries.ts` + `src/data/diningAndDrinks.ts` are untouched.

### Phase 2: Frosted Header, Floating iPhone Glass Dock & Photo-Crowned iOS Bottom Sheets

**Files to `@`-mention in Cursor:** `@src/types/trip.ts`, `@src/store/useTripStore.ts`, `@src/utils/venueVisuals.ts`, `@src/utils/maps.ts`

> Build the translucent app shell, Floating Liquid-Glass iPhone Dock, `GuestRosterSheet`, and photo-crowned `VenueSheet`:
> 1. **Create `src/components/layout/AppHeader.tsx` (`sticky top-0 z-40 bg-[#FAF7F2]/85 backdrop-blur-xl`):**
>    - Left: `.btn-pinot-luxe` circular wine crest + `font-display font-bold` title (`"Santa Ynez"` on `< 640px`, `"Santa Ynez Wine Weekend"` on `sm+`) + `"Los Alamos · Los Olivos · Santa Ynez"` micro-subtitle.
>    - Center (`hidden md:flex`): Rounded-full capsule for `Schedule`, `Explore`, `Map`, and `Notes & Clubs` (active pill in `bg-obsidian-900 text-white`).
>    - Right: Crisp white Guest capsule (`participantSelect` including `"+ Add Your Name / Guests..."` + `Guests` icon button) and `.btn-pinot-luxe` **`+ Log Pour`** pill button.
> 2. **Create `src/components/layout/FloatingMobileDock.tsx` (`md:hidden fixed inset-x-3.5 safe-floating-dock z-40`):**
>    - Apple iOS 18–style floating frosted obsidian pill dock (`bg-[#181114]/90 backdrop-blur-2xl border border-white/15 rounded-full p-1.5 shadow-2xl grid grid-cols-4 gap-1`) with `min-h-[44px]` rounded-full tabs (`Schedule`, `Explore`, `Map`, `Notes & Clubs` with badge).
> 3. **Create `src/components/overlays/VenueSheet.tsx` (`fixed inset-0 z-50`):**
>    - `max-h-[90dvh] rounded-t-[30px]` iOS bottom sheet on mobile (`sm:max-w-xl sm:h-full sm:rounded-none` right drawer on desktop) with touch swipe-down-to-dismiss.
>    - **Crowned with an edge-to-edge `h-44 sm:h-48` photograph** (`getVenueEditorialImage(venue)`) + `.hero-scrim` + floating translucent grabber bar + floating `.glass-pill-light` Close `X` button + overlaid category/AVA pills & `font-display text-3xl text-white` Venue Title!
>    - Below the photo: 4 tactile Apple Maps action tiles (`Directions`, `Apple Maps`, `Save ♥`, `Log Pour`) + 4 single-line rounded-full internal tabs (`Overview`, `Wines & Menu` with 1-tap `+ Log` per item, `Wine Club` with `ROI Check →`, and `Story`).
> 4. **Create `src/components/overlays/QuickLogModal.tsx` and `src/components/layout/GuestRosterSheet.tsx`:**
>    - Both styled as rounded-top `rounded-t-[30px]` iOS sheets with `font-display` headers, `.btn-pinot-luxe` primary CTAs, 1-tap signature item chips (in `QuickLogModal`), and comma-separated bulk guest entry (in `GuestRosterSheet`).

**Phase 2 Check:** Preview in iPhone 15 Pro (`390×844`) mode—verify the floating glass dock hovers cleanly at the bottom and opening any venue reveals the edge-to-edge photo header sheet.

### Phase 3: Full-Bleed Golden-Hour Hero, Editorial Photo Timeline & Airbnb-Luxe Explore Grid

**Files to `@`-mention in Cursor:** `@src/store/useTripStore.ts`, `@src/data/index.ts`, `@src/data/avasAndHubs.ts`, `@src/utils/venueVisuals.ts`

> Build the jaw-dropping `Schedule` and `Explore` views:
> 1. **Create `src/components/schedule/LiveGuideBar.tsx`:**
>    - Obsidian-velvet capsule (`bg-gradient-to-r from-[#181114] via-[#2B131D] to-[#181114] text-white rounded-[22px] shadow-lg`) with pulsing emerald dot, `"UP NEXT"` rose-gold micro-label, active headline, `.glass-pill-light` `Directions` button, and `.btn-pinot-luxe` `Arrival Checklist ▾` toggle.
> 2. **Create `src/components/schedule/ScheduleTab.tsx`:**
>    - **Cinematic Full-Bleed Hero Card (`min-h-[300px] sm:min-h-[350px] rounded-[26px] sm:rounded-[32px] overflow-hidden shadow-2xl`):** Background `HERO_TERRACE_IMAGE` + `.hero-scrim`, top floating `.glass-pill-light` badge (`THANKSGIVING WEEKEND · NOV 27–29, 2026`), sculptural `font-display text-4xl sm:text-6xl text-white` headline (`Santa Ynez` *`Wine Country`*), warm subtitle crediting Claire, Zach, Debi & Mara for the whole crew, and 3 floating pills (`Add Your Name / Crew` in crisp white, `Weekend House Tips (3)` in `.glass-pill-light`, and `Browse 23 Bonus Spots` in `.glass-pill-light`).
>    - Render `LiveGuideBar` and the full-width 4-column rounded-full Day Switcher (`Fri 11/27` default, `Sat 11/28`, `Sun 11/29`, `All 3 Days`).
>    - **Editorial Photo Timeline Cards:** Every booked stop / bakery ritual card displays a `sm:w-52 h-40 sm:h-auto` edge-cropped photograph (`getVenueEditorialImage(v)`) with a floating `.glass-pill-light` time badge (`1:30 PM`) and subtle hover zoom, paired with `font-display text-2xl sm:text-[26px]` title, concise 1-line essence, and rounded-full `Details & Menu` + `Directions` buttons!
> 3. **Create `src/components/explore/ExploreTab.tsx` and `RegionsSubView.tsx`:**
>    - Swipeable rounded-full category pills + rounded-full filter bar.
>    - **Airbnb-Luxe Visual Venue Cards:** Every card in the 31-place grid features a lush `h-40` top photograph (`group-hover:scale-105 transition-transform duration-500`) + `.card-photo-scrim` + floating top-left status badge (`Booked` / `Walk-In OK` / `Res Needed`) + floating top-right `.glass-pill-light` Heart `♥` toggle + bottom-left Town overlay—followed by ONLY `font-display text-2xl` Venue Name, `line-clamp-2` vibe, up to 3 grape pills, and `priceLabel` + `Explore →`!
>    - Selecting `Wine Regions (6 AVAs)` shows a full-bleed `AVA_VINES_IMAGE` Transverse geography banner above 6 sculptural AVA cards.

**Phase 3 Check:** Open `Schedule` and `Explore` on both iPhone portrait (`390×844`) and desktop (`1280px`)—confirm the hero, timeline photo cards, and 31 Explore photo cards render with magazine-caliber polish and zero text clutter.

### Phase 4: Z-Index-Safe `MapTab` & Editorial `NotesAndClubsTab`

**Files to `@`-mention in Cursor:** `@src/data/avasAndHubs.ts`, `@src/data/index.ts`, `@src/store/useTripStore.ts`, `@src/utils/calculations.ts`

> Build `MapTab` and `NotesAndClubsTab` matching the luxury editorial design system:
> 1. **Create `src/components/map/MapTab.tsx`:**
>    - `font-display text-3xl sm:text-4xl` header + `Topo Terrain` / `Street Map` rounded-full switcher + swipeable route pills.
>    - Wrap Leaflet inside `<div className="relative z-0 isolate rounded-[24px] overflow-hidden border border-stone-900/10 shadow-lg">` with height **`h-[260px] sm:h-[380px] lg:h-[460px]`** so map + Hub venue cards stay visible together on iPhone portrait and never overlap the sticky header.
> 2. **Create `src/components/notes/NotesAndClubsTab.tsx`:**
>    - Full-width `grid-cols-3` rounded-full switcher (`Tasting Notes`, `Clubs & Budget`, `Split & Recap`).
>    - Use `font-display text-3xl` numerals on KPI cards, Budget totals, and Club ROI readouts.
>    - In `UnifiedClubsAndBudget.tsx`, render the **Horizontal Bar Chart** (unclipped winery labels) + **Stacked Mobile Club Cards (`md:hidden`)** alongside the desktop table (`hidden md:block`).
>    - In `SplitAndRecapView.tsx`, include the **`Total Guests on Trip (- / +)`** headcount stepper + `+ Add Rest of Group` button + Sunday afternoon early-departure exclusion checkbox + iMessage recap copy & JSON export/import.

**Phase 4 Check:** Scroll the `Map` tab on mobile to verify header z-index isolation, and test `Clubs & Budget` + `Split & Recap` on iPhone portrait.

### Phase 5: Final `App.tsx` Assembly, Legacy Cleanup & Production Polish

**Files to `@`-mention in Cursor:** `@src/App.tsx`, `@src/store/useTripStore.ts`

> Complete `src/App.tsx`, remove superseded v1 components, and verify production build readiness:
> 1. Wire `AppHeader`, `<main className="flex-1 max-w-6xl w-full mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6 main-safe-pb">`, `FloatingMobileDock`, `VenueSheet`, `QuickLogModal`, `GuestRosterSheet`, and `ToastBanner` in `src/App.tsx`.
> 2. Remove unused v1 files (`TopHeader.tsx`, `VenueDossierModal.tsx`, and obsolete `src/components/{plan,live,retro}` files) while preserving `src/data/*`, `src/types/trip.ts`, `src/store/useTripStore.ts`, and `src/utils/*`.
> 3. Run `npm run build` and verify zero TypeScript errors or broken imports.

**Phase 5 Check:** Run `npm run build`, preview on iPhone portrait (`390×844`) and desktop, then push (`git add . && git commit -m "Luxury editorial v2 redesign" && git push`) to update your live Netlify site!
