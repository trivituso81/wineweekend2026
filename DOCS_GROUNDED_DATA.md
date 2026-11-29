# Crush & Compass: Santa Ynez Wine Weekend Web App — Full UX Specification & Phased Cursor Build Plan

## 1. Executive Product Design & "Berry Intuitive" UX Specification

### 1.1 Product Purpose & Audience
**Crush & Compass** is a standalone, offline-capable progressive web app (PWA) crafted for participants of the **Thanksgiving Weekend Santa Ynez Wine Trip (Friday, November 27 – Sunday, November 29, 2026)** organized by the Party Planning Committee (**Claire, Zach, Debi, and Mara**) plus additional family and group guests staying on Bell Street in Los Alamos, California.

Rather than forcing guests to pinch-zoom a static email or juggle five browser tabs while holding a wine glass on a breezy terrace, the app adapts across **three distinct trip lifecycles** and **individual participant schedules**:

| Lifecycle Stage | Primary User Context | Core Jobs-to-be-Done | Key Interactive Surfaces |
| :--- | :--- | :--- | :--- |
| **1. Plan & Explore** *(Before the Trip & Morning Coffee)* | Sitting on the couch at home or over morning pastries in Los Alamos deciding how to spend free windows | Understand booked commitments, research estate grounds/grapes/history, compare tasting fees & wine clubs, and shortlist free-window stops | 3-Day Timeline, 31-Venue Filterable Encyclopedia, Deep-Dive Venue Dossier Modal, 6-AVA Terroir Field Guide, Personal Budget Slider & 17-Winery Club Matrix |
| **2. Live On-Site** *(At the Winery, Walking Los Olivos, In Transit)* | Standing at a tasting bar, walking between Grand Ave cottages, or navigating canyon roads with spotty cell service | Launch 1-tap GPS directions, check fee-waiver rules ("waived w/ 3 bottles"), scan what to order, and log pours in under 10 seconds | "Now & Next" Live Concierge Card + Time Scrubber, Interactive Leaflet Topo/Street Hub Map, Hub Venue Drawer, 2-Tap Pre-Populated Pour & Dish Logger |
| **3. Home Retrospect** *(Sunday Night & Back Home)* | Unpacking wine boxes at home, deciding which wine club is worth joining, and settling shared weekend tabs | Remember who loved which bottle, calculate real Wine Club ROI, split shared bills fairly, and share a highlight recap in the group chat | Personal/Group Tasting Journal, Cellar Haul Counter, "Should We Join?" Club Break-Even Calculator, Departure-Aware Expense Splitter, Memory Wall & JSON/Text Export |

### 1.2 Visual Identity & "Berry Intuitive" Design Tokens
The interface pairs sunlit Santa Ynez limestone and parchment surfaces with rich varietal berry tones inspired by Pinot Noir, Grenache, and Syrah—maintaining **WCAG AA+ contrast (≥ 4.5:1)** even outdoors on bright vineyard patios:

| Semantic Token | Hex Value | Usage Role |
| :--- | :--- | :--- |
| `parchment-50` | `#FCFAF7` | Primary app background (eliminates harsh pure-white outdoor glare) |
| `parchment-100` / `200` | `#F7F2EB` / `#EDE3D5` | Elevated card borders, pill tracks, subtle table headers |
| `berry-950` / `900` | `#290915` / `#421225` | Editorial serif headlines, high-contrast primary ink |
| `berry-800` / `700` | `#5B1933` / `#751F42` | Active lifecycle tabs, primary CTAs, Crushed Syrah accents |
| `berry-500` / `100` | `#B0436E` / `#F9E8EE` | Grenache Ruby badges, varietal chips, hover highlights |
| `vine-600` | `#4A5D4E` | Olive-leaf sage accents for AVA terroir & GPS navigation links |
| `oak-500` | `#B87D3B` | Toasted French oak gold for Wine Club & Reserve callouts |

**Typography & Ergonomics:**
* **Display Headings:** Editorial Serif (`Playfair Display` or `Georgia` system stack) for winery titles, AVA headers, and milestone totals.
* **UI & Data Copy:** Clean geometric Sans (`Inter` system stack) with tabular numerals (`tabular-nums`) for prices, hours, and split calculations.
* **Thumb-Zone Controls:** Minimum `44px` tap targets on mobile, sticky top/bottom mode switching, zero horizontal page overflow, and in-page toast notifications (strictly zero browser `alert()`/`confirm()` popups).

### 1.3 Participant-Aware Personalization Engine
* **Pre-Loaded Profiles:** `All Guests (Group View)`, `Claire` (`leavesEarlySun: true`), `Zach` (`leavesEarlySun: true`), `Debi` (`leavesEarlySun: false`), `Mara` (`leavesEarlySun: false`), plus an inline **`+ Guest`** modal so any partner or family member can add their name.
* **Automatic Schedule & Cost Adaptation:** Because the itinerary specifies **"Zach and Claire Leave After 1st Tasting"** on Sunday, November 29 (after the 11:00 AM La Tarantella tasting at Grassini), selecting `Claire` or `Zach`:
  1. Displays a clear departure reminder banner.
  2. Visually dims Sunday PM stops (2:00 PM Brave & Maiden $56 + 6:00 PM La Tequila) on their timeline.
  3. Adjusts their booked tasting baseline from **$266/person** down to **$210/person**.
  4. Allows Sunday afternoon shared bills in the Expense Splitter to exclude early-departing guests with a single checkbox.

---

## 2. Architecture & Cursor Guardrails for Lesser Coding Models

### 2.1 Why Phased Prompting Matters for Smaller Models in Cursor
Smaller or faster models in Cursor (`cursor-small`, `gpt-4o-mini`, `claude-3-5-haiku`) excel when each prompt touches **2 to 4 files** against a locked TypeScript interface, but degrade rapidly if asked to write 31 rich venue records and 6 complex views at once (often truncating arrays with `// ... add remaining venues`). This plan eliminates truncation and drift by:
1. Installing a persistent **`.cursor/rules/syv-companion.mdc`** rule file before writing code.
2. Locking `src/types/trip.ts` first so TypeScript catches any hallucinated property name immediately.
3. Splitting the 31-venue grounded dataset into **two clean data modules** (`wineries.ts` for the 17 wineries + wine clubs, and `diningAndDrinks.ts` for the 14 food/brewery/cocktail spots).
4. Verifying build + UI behavior after every single phase before moving to the next prompt.

### 2.2 Target Production Stack & File Structure
* **Framework:** Vite + React 18 + TypeScript
* **Styling & Icons:** Tailwind CSS v3.4 + `lucide-react`
* **State & Persistence:** `zustand` with `persist` middleware (safe `localStorage` wrapper + JSON export/import)
* **Maps & Charts:** `leaflet` (`1.9.4`) with keyless Esri World Topo / World Street tiles + `recharts` (or `chart.js`)
* **Offline Support:** `vite-plugin-pwa` for caching tiles, fonts, and the 31-venue encyclopedia in rural canyon dead zones

```text
syv-crush-compass/
├── .cursor/
│   └── rules/
│       └── syv-companion.mdc          # Persistent guardrails for Cursor Agent/Composer
├── public/
│   └── manifest.json
├── src/
│   ├── types/
│   │   └── trip.ts                    # Single source of truth TypeScript interfaces
│   ├── data/
│   │   ├── avasAndHubs.ts             # 6 SB County AVAs + 8 verified GPS map hubs
│   │   ├── wineries.ts                # 5 scheduled + 12 bonus wineries w/ full club tiers
│   │   ├── diningAndDrinks.ts         # 14 bakeries, delis, dinners, breweries & bars
│   │   ├── liveMoments.ts             # 7 chronological weekend concierge presets
│   │   └── index.ts                   # Unified VENUES barrel export
│   ├── store/
│   │   └── useTripStore.ts            # Zustand persisted store + selectors
│   ├── utils/
│   │   ├── maps.ts                    # Google Maps, Apple Maps & clipboard helpers
│   │   └── calculations.ts            # Budget, Club ROI & departure-aware bill splitters
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopHeader.tsx          # Brand, 3-Mode Switcher & Participant Selector
│   │   │   ├── AddGuestModal.tsx      # Custom participant modal
│   │   │   └── ToastBanner.tsx        # Non-blocking toast feedback
│   │   ├── modals/
│   │   │   └── VenueDossierModal.tsx  # Deep-dive history, grounds, wines & club modal
│   │   ├── plan/
│   │   │   ├── PlanView.tsx           # Subtab router (Schedule, Explore, AVAs, Clubs)
│   │   │   ├── ScheduleTimeline.tsx   # 3-day grid w/ logistical alerts & shortlist hooks
│   │   │   ├── VenueDirectory.tsx     # Search + category/town/grape/walk-in filters
│   │   │   ├── AvaFieldGuide.tsx      # Transverse mountain explainer + 6 AVA cards
│   │   │   └── BudgetAndClubMatrix.tsx# Personal cost sliders + 17-winery club table/chart
│   │   ├── live/
│   │   │   ├── LiveView.tsx           # Live on-site container
│   │   │   ├── NowAndNextCard.tsx     # Active stop concierge + moment scrubber
│   │   │   ├── ValleyLeafletMap.tsx   # Leaflet map + hub venue drawer
│   │   │   └── QuickPourLogger.tsx    # 2-tap pre-populated wine/dish tasting pad
│   │   └── retro/
│   │       ├── RetroView.tsx          # Post-trip container
│   │       ├── TastingJournal.tsx     # Filterable pours, berry ratings & cellar haul
│   │       ├── ClubRoiAdvisor.tsx     # Break-even calculator across 17 wine clubs
│   │       ├── ExpenseSplitter.tsx    # Fair group tab splitter w/ Sunday PM opt-out
│   │       └── MemoryWallAndSync.tsx  # Highlights, group-chat text copy & JSON sync
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

### 2.3 Persistent Cursor Rules File (`.cursor/rules/syv-companion.mdc`)
Create this file in Cursor **before running Phase 1** so every subsequent prompt inherits strict quality rules:

```markdown
---
description: Core architecture, UX, and data integrity rules for the Santa Ynez Crush & Compass web app
globs: ["src/**/*"]
alwaysApply: true
---
# Crush & Compass — Cursor Build Rules

1. **Zero Data Truncation:** Never use `// ... remaining items`, `TODO`, or placeholder records. Write every array item in full.
2. **Strict TypeScript Fidelity:** Import all types from `src/types/trip.ts`. Never use `any` or invent ad-hoc field names.
3. **No Native Browser Dialogs:** Never call `window.alert()`, `window.confirm()`, or `window.prompt()`. Always trigger `showToast()` from `useTripStore` or render an in-page modal.
4. **Safe Storage & Clipboard:** Wrap all `localStorage` reads/writes in `try/catch`. Provide a `document.execCommand('copy')` fallback if `navigator.clipboard` fails.
5. **Leaflet Map Safety:** Give the Leaflet map container an explicit pixel height (`h-[420px]`), use Esri keyless tiles (`https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}` — note `{z}/{y}/{x}` order!), and call `map.invalidateSize()` inside `useEffect` when switching into Live Mode.
6. **Grounded Facts Only:** Preserve exact verified addresses, hours, tasting fees, wine club tiers, and logistical flags (Horizon Cellars 11 AM early group booking vs. 12 PM regular open; Plenty on Bell Friday-only dinner; Lucky Penny's May 2026 Los Olivos cottage at 2902 San Marcos Ave; Claire & Zach's Sunday post-11 AM departure).
```

---

## 3. Master Grounded Research Reference (All 31 Venues, Clubs & Coordinates)

Keep this verified reference open in your project root (e.g., `DOCS_GROUNDED_DATA.md`) and `@`-mention it during Phases 1 and 2 so the Cursor model copies 100% real-world facts and official links.

### 3.1 Verified Regional Map Hub Coordinates (`src/data/avasAndHubs.ts`)

| Hub ID | Hub Name | Verified Latitude, Longitude | Covered Venues & Source |
| :--- | :--- | :--- | :--- |
| `presquile` | Presqu'ile Estate Hilltop (Santa Maria) | `34.8538, -120.3711` | Presqu'ile Winery ([Maptons](https://tt.maptons.com/p/13736354618)) |
| `los_alamos` | Bell Street Walkable Hub (Los Alamos Base) | `34.7444, -120.2782` | Bob's Well Bread, Plenty on Bell, A Tribute to Grace, Pico, Bodega ([TopoZone](https://www.topozone.com/california/santa-barbara-ca/city/los-alamos/)) |
| `foxen_alisos` | Foxen Canyon & Alisos Canyon Corridor | `34.7447, -120.1190` | Andrew Murray Vineyards, Dovecote Estate Winery ([Maptons](https://jm.maptons.com/p/13408607130)) |
| `los_olivos` | Downtown Los Olivos Walkable Village | `34.6678, -120.1149` | Horizon Cellars, Story of Soil, Nella, Gandolfo, Lucky Penny, PANINO, Dragonette, Holus Bolus, Brewer-Clifton, E11even, Future Perfect, Figueroa Mtn, The Other Room, Mattei's Bar ([TopoZone](https://www.topozone.com/california/santa-barbara-ca/city/los-olivos/)) |
| `sta_rita_hills` | Sta. Rita Hills Corridor (Hwy 246 / Santa Rosa) | `34.6662, -120.3302` | Melville Winery, Babcock Winery, Spear Vineyards, Peake Ranch ([Melville Official](http://melvillewinery.com/)) |
| `santa_ynez` | Santa Ynez & Happy Canyon Estates | `34.6144, -120.0799` | La Tarantella at Grassini, Brave & Maiden Estate ([TopoZone](https://www.topozone.com/california/santa-barbara-ca/city/santa-ynez/)) |
| `buellton` | Buellton Hwy 246 & Barrelworks Hub | `34.6142, -120.1939` | La Tequila, Firestone Walker Taproom & Barrelworks ([Wikipedia](https://en.wikipedia.org/wiki/Buellton,_California)) |
| `solvang` | Downtown Solvang Late-Night Hub | `34.5939, -120.1397` | Coast Range & Vaquero Bar ([Wikipedia](https://en.wikipedia.org/wiki/Solvang,_California)) |

### 3.2 All 17 Wineries: Verified Grounds, Grapes, Pricing & Wine Clubs (`src/data/wineries.ts`)

| Winery & Official Link | Address, AVA & Hours | Tasting Fee & Policy | History, Grounds, Farming & Key Grapes | Wine Club Tiers, Pricing & Perks |
| :--- | :--- | :--- | :--- | :--- |
| **[Presqu'ile Winery](https://presquilewine.com/)** *(Fri 11/27 @ 1:30 PM)* | 5391 Presqu'ile Dr, Santa Maria · Santa Maria Valley AVA · Mon, Wed–Fri 12–5, Sat–Sun 11:30–5 ([Tastings](https://presquilewine.com/visit/tastings/)) | **$75/person** Wine & Food Experience (6 wines + Chef Julie Simon family-style Mezze lunch); $50 Estate Flight | Founded 2007 by Murphy family after Hurricane Katrina; Winemaker Dieter Cronje & Domaine Dujac's Jeremy Seysses. Modern gravity-flow pavilion w/ 5th-floor ocean-view terrace, 260-ft cave, amphitheater, bocce & KuneKune pigs on SIP-certified Garey sand. **Grapes ($30–$89):** Pinot Noir ($48–$70), Chardonnay ($42–$55), Syrah ($49), Sauv Blanc ($30), Gamay ($38), Aligoté ($38), Nebbiolo ($68), Brut Cuvée ($65). | **2x/yr (Apr & Oct):** **Mini** (3–4 btls, $125–$165, 10% off, comp glass for 2), **Petite** (4–7 btls, $240–$280, 15% off, comp glass for 4), **Presqu'ile** (9–12 btls, $410–$480, 20% off, comp glass for 6) + Feb **Sparkling Add-On** (4 btls, $260–$280) ([Club](https://presquilewine.com/wine-club/)). |
| **[Horizon Cellars](https://horizoncellars.com/)** *(Sat 11/28 @ 11:00 AM)* | 2890A Grand Ave, Los Olivos · Los Olivos District / SYV AVA · Posted Thu, Sun, Mon 12–5; Fri–Sat 12–6 ([Contact](https://horizon-cellars.obtainwine.com/contact)) | **~$30/person** Seated Flight *(Confirm 11 AM early group unlock vs. 12 PM regular walk-in open)* | Proprietors Ken & Melissa Miller + Winemaker Fidencio Flores; steep Woodstock Ranch hillside estate planted 2019 overlooking wildlife reserve; intimate Grand Ave Suite A cottage. **Grapes ($35–$55):** Estate Rosé of Grenache ($35), Coyote Hill Sauv Blanc ($35), Apogee GSM ($55), Lateral Bandol blend ($55), Tangent Petite Sirah/Mourvèdre ($55), 20-case Petite Sirah ($55), Stolpman Grenache ($55) ([Wines](https://horizon-cellars.obtainwine.com/collection/wines)). | **Commerce7 Direct Club:** Customizable seasonal releases (~$165–$300/ship), member discounts, complimentary Los Olivos tastings & priority access to 20-case estate micro-lots. |
| **[Story of Soil](http://storyofsoilwine.com/)** *(Sat 11/28 @ 3:00 PM)* | 2928 San Marcos Ave, Los Olivos · Los Olivos District AVA · Daily 11 AM–5 PM ([Appointments](http://storyofsoilwine.com/tasting-appointments)) | **$30/person** Seated Flight ($50 Reserve Barrel Tasting; free for members) | Founded 2012 by Winemaker Jessica Gasca (Sanguis/Dragonette alum, former SBCVA President). Vine-covered white cottage, picnic lawn & eco-shop *Goods Los Olivos*. Minimal-intervention single-vineyard wines. **Grapes ($32–$70):** Duvarita Pinot Noir, Martian Ranch Gamay, Fiddlestix Grüner Veltliner, Mirabella Sauv Blanc, Grenache, Syrah. | **"Stomp" Club — 3x/yr (Jan, Apr, Oct):** **3-Bottle** (10% off), **6-Bottle** (15% off), **12-Bottle** (20% off); all include complimentary tastings ([Stomp](http://storyofsoilwine.com/stomp)). |
| **[La Tarantella at Grassini Family Vineyards](https://www.latarantella.com/)** *(Sun 11/29 @ 11:00 AM)* | 1155 Alisos Rd, Santa Ynez · Happy Canyon AVA · Daily 11 AM–5 PM, by reservation ([About](https://www.grassinifamilyvineyards.com/about)) | **$75/person** 90-min private Italian villa seated flight *(Zach & Claire depart after!)* | Bought 1988 by Larry & Sharon Grassini, planted 2002; CEO Katie Grassini & Winemaker Bradley Long. Terracotta Italian villa surrounded by cypresses & 15 acres of Sauv Blanc next to 104-acre solar-powered estate & barrel caves. **Grapes ($35–$250):** Estate Sauv Blanc, Articondo, Afiora, Estate & Reserve Cabernet Sauvignon, Petit Verdot. | **3x/yr (Red/White/Mixed):** **Clava Sei** (6 btls, $325–$425, 10% off, 4 comp SY Estate tastings/visit), **Clava Otto** (8 btls, $400–$550, 15% off, 6 comp Estate tastings), **Clava Dodici** (12 btls, $550–$750, 20% off, free 6+ ship, 8 comp Estate tastings) ([Club](https://www.grassinifamilyvineyards.com/wine-clubs)). |
| **[Brave & Maiden Estate](https://braveandmaiden.com/)** *(Sun 11/29 @ 2:00 PM)* | 649 N Refugio Rd, Santa Ynez · Santa Ynez Valley AVA · Daily 10 AM–4 PM ([Our Story](https://braveandmaiden.com/our-story/)) | **$56/person** on Tock + included Cailloux Cheese Shop charcuterie | Co-founded by Rizal Risjad & Jason Djang (2011 vintage); named for Legend of Nojoqui Falls. Modern wood/stone/glass Backen & Backen estate w/ olive courtyard; SIP Certified, herbicide-free, zero-additive cellar. **Grapes ($50–$125):** Cabernet Sauvignon, 97-pt Bequest Bordeaux Blend, Cab Franc, Syrah, Merlot, Grenache, Sauv Blanc. | **2x/yr (Spring & Fall):** **Estate** (6 btls, ~$450–$600, 8 comp flights/yr + free 3+ ship), **Reserve** (12 btls, 16 comp flights/yr + tour for 4), **Legacy** (24 btls, unlimited flights/tours for 4 + event tickets) ([Membership](https://braveandmaiden.com/membership/)). |
| **[A Tribute to Grace](https://gracewinecompany.com/)** *(Bonus — Los Alamos)* | 490 Bell St #5, Los Alamos · Fri–Sun 11 AM–5 PM ([Space of Grace](https://gracewinecompany.com/space-of-grace/)) | **$25** Seasonal / **$50** Library Flight (res requested; $50 waived w/ 6 btls) | NZ winemaker Angela Osborne & Jason Osborne (est. 2007). Serene Bell St "Space of Grace" room. **100% Grenache Noir & Blanc ($30–$61):** biodynamic/lunar harvest from 3,200-ft SB Highlands, Thompson, Vie Caprice & 1910 Besson. | **2x/yr (Mar & Sep):** **Home** (6 btls incl. 1 NZ wine, ~$170/$280, 10% off), **The Gracest** (12 btls, ~$290/$560, 20% off, 2 private tastings/yr), **I Heart Magnums** (9x 1.5L/yr, ~$210/$585, 20% off) ([Club](https://gracewinecompany.com/wine-club-home/)). |
| **[Dovecote Estate Winery](https://dovecotewine.com/)** *(Bonus — Alisos Canyon)* | 9229 Alisos Canyon Rd, Los Alamos · Alisos Canyon AVA · Daily 10:30 AM–5 PM ([Taste](https://dovecotewine.com/taste/)) | **$45 or $75** at The Shack on Mission Pond (strictly res only; waived w/ 3 btls) | 250-acre ranch w/ 1989–90 own-rooted Thompson Vineyard; Owner/Winemaker Noah Rowles (co-authored 2020 Alisos Canyon AVA) & Somm Cameron Porter. Regenerative organic, native yeast. **Grapes ($65–$100):** Estate Syrah, 95-pt Noumenon Syrah ($100), Redtail, Mantle, Grenache, Underwing Wente Chardonnay. | **2x/yr (Spring & Fall):** **6-Bottle Membership** ($270–$390/allocation; Estate/Reds/Whites), ~25% preferential member pricing, comp tastings for 4 at The Shack + annual tour for 2 ([Club](https://dovecotewine.com/club/)). |
| **[Spear Vineyards & Winery](https://www.spearwinery.com/)** *(Bonus — Hwy 246)* | 6700 E Hwy 246, Lompoc · Sta. Rita Hills AVA · Thu–Mon 10 AM–5 PM, 21+ ([Visit](https://www.spearwinery.com/visit-us/)) | **$40** Tasting (waived w/ 3 btls) / **$80** Tour *(Check Tock appt; 21+ only)* | Vigneron Ofer Shepher (planted 2014) & Winemaker Sonja Magdevski. Modern glass tasting room on 1920s dairy barn footprint; 40-acre CCOF organic estate + 1997 own-rooted Gnesa sand vines. **Grapes ($45–$75):** Pinot Noir, Gnesa Stainless Chardonnay, Grüner Veltliner, Grenache, Syrah. | **2x/yr:** **6-Bottle** (15% off, comp tastings for 2) & **12-Bottle** (20% off, comp tastings for 2+) ([Club](https://www.spearwinery.com/wine-club/)). |
| **[Andrew Murray Vineyards](https://www.andrewmurrayvineyards.com/)** *(Bonus — Foxen Canyon)* | 5249 Foxen Canyon Rd, Los Olivos · SYV AVA · Daily 10:30 AM–5:30 PM | **~$30** Flight (waived w/ 2 btls; walk-ins welcome!) | Rhône pioneer Andrew Murray (est. 1990; owns Qupé & E11even; featured in *Sideways*). Sunny vineyard terrace. **Grapes ($25–$100):** Tous les Jours Syrah ($25), Roasted Slope Syrah, Espérance GSM, Viognier, Roussanne. | **Estate** (3 btls 3x/yr, ~$120, 20% off), **Reserve** (6 btls 3x/yr, ~$220, 25% off), **Select** (12 btls 2x/yr, $360+ min, 25% off + free ship); comp tastings for 4 at Estate & E11even ([Club](https://www.andrewmurrayvineyards.com/wine-club/)). |
| **[Peake Ranch Winery](https://www.peakeranch.com/)** *(Bonus — Santa Rosa Rd)* | 7290 Santa Rosa Rd, Buellton · Sta. Rita Hills AVA · Daily 11 AM–5 PM ([Who We Are](https://www.peakeranch.com/who-we-are/)) | **$50** Classic / **$80** Legacy (walk-ins as allowed; Zach's favorite patio!) | Founders John & Gill Wagner, UC Davis Oakville vet Michael Anderson & Dijon prof Dr. Maria Nikolantonaki + dog Rita. **Grapes ($40–$75+):** Estate, Sanford & Benedict, and John Sebastiano Pinot Noir, Chardonnay, Syrah & Grenache. | **2x/yr (Spring & Fall):** **VI** (6 btls, $240–$450, 15% off, $20 ship) & **XII** (12 btls, $480–$900, 20% off, free ship); 4 comp tastings/visit ([Membership](https://www.peakeranch.com/membership/)). |
| **[Melville Winery](http://melvillewinery.com/)** *(Bonus — Hwy 246)* | 5185 E Hwy 246, Lompoc · Sta. Rita Hills AVA · Sun–Thu 11–4, Fri–Sat 11–5 ([FAQ](https://www.exploretock.com/melvillewinery/faq)) | **$35** Flight (waived w/ 3 btls; no res needed for lawn/patio; Zach's #1!) | Planted 1996 by Ron Melville, led by Chad Melville. Tuscan villa & sweeping picnic grounds; 100% cold-climate estate whole-cluster/neutral-oak fruit. **Grapes ($38–$98):** Estate Pinot ($46), Sandy's/Anna's/Block M Pinot, Chardonnay, Donna's Syrah. | **3x/yr:** **3-Btl** (9/yr, 15% off, 2 comp/mo), **6-Btl** (18/yr, 20% off, 4 comp/mo), **12-Btl** (36/yr, 25% off, 8 comp/mo). |
| **[Babcock Winery](https://www.babcockwinery.com/)** *(Bonus — Hwy 246)* | 5175 E Hwy 246, Lompoc (next to Melville!) · Sun–Thu 11–5, Fri–Sat 11–5:30 ([About](https://www.babcockwinery.com/about/)) | **$24 or $34** Flights (no res needed for ≤7 guests!) | Est. 1978; Bryan Babcock (co-mapped SRH AVA, "Agristhetics" 1,000-oak reforestation) & Lisa Babcock's 5,000-sq-ft *Soulstruck Vintage* vinyl/antique rock lounge. **Grapes ($20–$95):** Pinot, Chard, Sauv Blanc, Syrah + Late Harvest & Port dessert wines! | **4x/yr (~$145–$185/ship):** **Red Central** (2–4 btls, ~$145), **Terroir Extraordinaire** (2–4 btls, ~$180), **Expanding Universe** (4–6 btls, ~$185); 20%–25% off wine, 25% off snacks/merch + comp tastings ([Club](https://www.babcockwinery.com/wine-club/)). |
| **[Dragonette Cellars](https://dragonettecellars.com/)** *(Bonus — Los Olivos)* | 2445 Alamo Pintado Ave #103, Los Olivos · Daily 11 AM–5 PM ([Visit](https://dragonettecellars.com/visit-us/)) | **$30** Flight (walk-ins welcome) / **$50** Study (appt only) | John & Steve Dragonette + Brandon Sparks-Gillis (est. 2005). Patio + geology room *The Study*. Acreage-contracted native-yeast wines. **Grapes ($40–$150):** Happy Canyon/Grassini Sauv Blanc, Radian/S&B Pinot Noir, MJM Syrah. | **3x/yr (Classic/Red/Pinot):** **3-Btl** (10% off, ~$135–$240+, comp for 4), **6-Btl** (15% off, ~$255–$450+, comp for 4), **Case** (20% off, ~$480–$860+, comp for 6) ([Club](https://dragonettecellars.com/wine-club/)). |
| **[Holus Bolus & The Joy Fantastic](https://holusboluswine.com/)** *(Bonus — Los Olivos)* | 2902 San Marcos Ave Ste B, Los Olivos · Daily 12–5 PM ([Reservations](https://holusboluswine.com/reservation)) | **~$20–$25** Flight (walk-ins as allowed; comp for members) | Peter Hunken & Master of Wine Amy Christine MW! Zero-pretense room w/ pugs & WineSlut merch; organic 5-acre SRH Joy Fantastic estate. **Grapes ($25–$85):** TJF Pinot & Syrah, Franc de Pied Syrah, Bien Nacido Roussanne, Gamay, Orange/Rosé. | **2x/yr (Spring & Fall):** **6-Bottle** (~$246.50, 15% off) & **12-Bottle** (~$493, 15% off) + comp Los Olivos tastings ([Club](https://holusboluswine.com/club)). |
| **[Brewer-Clifton](https://www.bygregbrewer.com/)** *(Bonus — Los Olivos)* | 2367 Alamo Pintado Ave, Los Olivos · Wed–Sun 10 AM–5 PM ([Visit](https://www.bygregbrewer.com/visit.html)) | **$25** Dialects / **$35** Signature SRH Flight (walk-ins welcome) | Greg Brewer (2020 WE Winemaker of the Year). White Victorian palm cottage; 100% neutral oak & whole-cluster Pinot across 60 SRH estate acres (3D, Machado, Hapgood, Perilune) + steel Diatom Chard ($27). **Bottles:** $27–$145. | **3x/yr:** **4-Btl** (10% off, ~$160–$305), **6-Btl** (15% off + $20 ship, ~$230–$435), **12-Btl** (20% off + free ship, ~$430–$815); comp tastings ([Club](https://www.bygregbrewer.com/wine-club.html)). |
| **[E11even Wines](https://www.e11even.wine/)** *(Bonus — Los Olivos)* | 2901 Grand Ave, Los Olivos · Daily 11 AM–5 PM ([Visit](https://www.e11even.wine/visit/)) | **~$25–$30** Flight (walk-ins welcome on Grand Ave porch) | Andrew Murray's Spinal Tap / classic-rock showcase for SIP-certified estate non-Rhônes. **Grapes ($30–$42):** Cab Franc ($42), Petit Verdot ($40), Remix Blend ($40), Petite Sirah, Sauv Blanc, Chenin Blanc. | **Fan Club — 2x/yr (Mar & Sep):** 6 btls/ship ($150–$200), 20% off E11even & AMV, free ship on 12 btls, comp tastings for 4 at DTLO & Foxen Estate ([Club](https://www.e11even.wine/wine-club/)). |
| **[Future Perfect Wine](https://futureperfectwine.com/)** *(Bonus — Los Olivos)* | 2933 San Marcos Ave #101, Los Olivos · Daily 11 AM–5 PM | **$35** Flight (walk-ins welcome; $145 Diamond Sky Ranch tour) | Sunny Doench Stricker's disco-ball tasting room across from Story of Soil. **Grapes ($38–$88):** 3–4 yr en tirage Brut Rosé ($78) & Blanc de Blancs ($88), "Breakfast Wine" Sauvi B ($38), Portico Hills Grenache, OLG Pinot Noir. | **6-Btl** (2x/yr, 15% off, comp for 3 quarterly), **12-Btl** (2x/yr, 20% off, comp for 5 quarterly), & **Bubble Club** (2 sparkling btls 4x/yr, 15% off, 2 comp glasses/mo) ([Club](https://futureperfectwine.com/wine-club/)). |

### 3.3 All 14 Dining, Bakery, Brewery & Cocktail Venues (`src/data/diningAndDrinks.ts`)

| Venue & Official Link | Address & Hours | Category & Policy | Key Backstory, Signature Items & Logistical Notes |
| :--- | :--- | :--- | :--- |
| **[Bob's Well Bread Bakery](https://www.bobswellbread.com/)** | 550 Bell St, Los Alamos · Thu–Mon 7 AM–3 PM | Breakfast / Bakery · Walk-in + online pickup | Restored 1920s gas station by Bob & Jane Oswaks; stone-deck Pain au Levain, kouign-amann, canelés, *Egg-in-a-Jar* ($10–$20). **Tip:** Grab a Friday box for the house! |
| **[Gandolfo Family Market & Deli](https://www.gandolfofamilymarket.com/)** | 2948 Grand Ave Ste A, Los Olivos · Deli 10 AM–4 PM | Sat Walkable Lunch · Walk-in + tasting room delivery | Former R Country Market (est. 1978), renovated 2024 by Carly & Gandolfo family; *Grandpa's Grub* ($15.50), Santa Maria BBQ tri-tip, charcuterie ($10–$20). **100% walkable on Grand Ave!** |
| **[Lucky Penny — Los Olivos](https://www.visitsyv.com/member/lucky-penny-los-olivos/)** | 2902 San Marcos Ave Ste A, Los Olivos · Daily 8 AM–8 PM | Sat Walkable Lunch · Walk-in + [Toast](https://order.toasttab.com/online/lucky-penny-los-olivos-2902-san-marcos-ave-ste-a) | **Opened May 2026** by Acme Hospitality in former Corner House cottage! 900°F wood-fired pizzas (*The OG*, *The Californian*, *East Coast Pepperoni*, $18–$24), morning lattes & McConnell's ice cream. |
| **[PANINO Los Olivos](https://www.eatpanino.com/)** | 2900 Grand Ave, Los Olivos · Daily 10 AM–4 PM | Sat Walkable Lunch · Walk-in counter | Benson family flagpole institution w/ white-umbrella patio; 20+ focaccia/baguette sandwiches (*#12 Chicken Pesto*, *#4 Roast Beef Horseradish*, *Stilton & Pear*, $12–$20). |
| **[Plenty on Bell](https://plentyonbell.com/)** *(Fri 11/27 @ 6:00 PM)* | 508 Bell St, Los Alamos · Tue–Sun 8–3; **Fri Supper ONLY 5:30–9 PM** | Scheduled Fri Dinner · Booked | 1880s saloon run by Chef Jesper Johansson & Dovecote's Noah/Codi Rowles; *Codi's Wild Sourdough* ($12), *Dovecote Syrah Short Ribs* ($38), *Steak Béarnaise* ($42) ([Menu](https://plentyonbell.com/menu)). |
| **[Nella Kitchen & Bar](https://nellakitchen.com/)** *(Sat 11/28 @ 5:30 PM)* | 2860 Grand Ave, Los Olivos · Daily 11:30 AM–8:45 PM (Bar till 10 PM) | Scheduled Sat Dinner · Booked | Inside Fess Parker Inn by Chef Luca Crestanelli (S.Y. Kitchen), Chef Marco Longinotti & Toscana's Gordons; airy Roman **pinsas** (*Black Truffle*, *Bianca 2.0*, *Mortadella*, $24–$30), pastas & Chris Hewes cocktails. |
| **[La Tequila Mexican Restaurant](https://latequilabuellton.com/menu)** *(Sun 11/29 @ 6:00 PM)* | 35 W Hwy 246, Buellton · Fri–Sun 11 AM–9 PM (Closed Tue) | Scheduled Sun Dinner · Booked *(Post-Claire/Zach)* | Festive Buellton spot off US-101; *Agripina's Molcajete* ($39.50), *Chile La Tequila* ($19.25), *Mole Enchiladas* ($17.95), *Tacos Maya* ($14.95). |
| **[Figueroa Mountain Brewing Co.](https://www.figmtnbrew.com/losolivos)** | 2363 Alamo Pintado Ave, Los Olivos · Mon–Fri 12–8, Sat–Sun 11–8 PM | Brewery ("The Cottage") · Walk-in | Game room, fireplace lounge, firepit beer garden & food truck; *Hoppy Poppy IPA*, *Danish Red Lager*, 32oz crowlers. |
| **[The Other Room](https://www.theotherroomlosolivos.com/)** | 2446 Alamo Pintado Ave Ste C, Los Olivos · Thu–Mon 12:30–7 PM | Craft Beer & Wine Bar · Walk-in | Greg Ryan's minimalist winemakers' post-5 PM hangout pouring cult CA microbrews, wild sours, low-ABV lagers & natural wine bottles. |
| **[Firestone Walker Taproom & Barrelworks](https://www.firestonewalker.com/buellton/)** | 620 McMurray Rd, Buellton · Fri–Sat 11–9, Sun 10–8 PM | Brewery & Wild Ale Cellar · Walk-in only | Exclusive home of **Barrelworks** oak-foeder wild/sour ales alongside DBA, 805 & full wood-fired gastropub menu. |
| **[Bodega Los Alamos](https://www.bodegalosalamos.com/about)** | 273 Bell St, Los Alamos · Thu–Sun 11 AM–6/7 PM | Beer/Natural Wine Garden · Walk-in | Live-oak firepit garden, greenhouse & cult back-lot **Priedite Barbecue** (Thu–Sun 11 AM–4 PM till sellout). |
| **[Pico Los Alamos](http://www.losalamosgeneralstore.com/)** | 458 Bell St, Los Alamos · Wed–Sun 3–9 PM, Tue 5–9 PM | Cocktail Bar & Wine Lounge · Res/Walk-in | 1880 General Store housing Will Henry's **Lumen Wines** lounge + Maria Camarena's garden-to-glass artisan cocktails. |
| **[The Bar at Mattei's Tavern](https://auberge.com/matteis-tavern/dine/the-bar/)** | 2350 Railway Ave, Los Olivos · Sun–Thu 11–10, Fri–Sat 11–11 PM | Cocktail Bar (Auberge) · Walk-in bar | Historic 1886 stagecoach landmark 1 block off Grand Ave; *Bourbon & Pinot Stagecoach Old-Fashioned*, *SB Uni Toast*. |
| **[Coast Range & Vaquero Bar](https://www.coastrange.restaurant/)** | 1635 Mission Dr, Solvang · Vaquero Bar open till **12:00 AM daily** | Steakhouse & Midnight Bar · Walk-in bar | LA-expat chef steakhouse & late-night Dolly Parton-crowned cocktail bar shaking martinis, mezcals, sours & tikis till midnight. |

---

## 4. Seven Sequential Copy-Paste Cursor Prompts

Feed these **7 prompts one at a time** into Cursor Composer / Agent mode. Wait for each phase's verification gate to pass before pasting the next prompt.

---

### Phase 0: Project Scaffolding, Tailwind "Crushed Berry" Theme & Cursor Rules

**Goal:** Initialize a clean Vite + React + TypeScript workspace, install exact lightweight dependencies, configure the berry-and-parchment palette, and lock `.cursor/rules/syv-companion.mdc`.

**Copy-Paste Prompt for Cursor (Phase 0):**
> Scaffold a Vite + React + TypeScript application in the current workspace for **Crush & Compass — Santa Ynez Wine Weekend**.
> 1. Install `lucide-react`, `zustand`, `leaflet`, `@types/leaflet`, and `recharts` (plus `tailwindcss`, `postcss`, `autoprefixer` configured for `src/**/*.{ts,tsx}`).
> 2. In `index.html`, include the Leaflet `1.9.4` stylesheet (`https://unpkg.com/leaflet@1.9.4/dist/leaflet.css`), mobile viewport meta tag, and page title `"Crush & Compass — Santa Ynez Wine Weekend"`.
> 3. Configure `tailwind.config.js` with custom color scales:
>    - `berry`: `50: '#FDF6F8'`, `100: '#F9E8EE'`, `200: '#F1CEDB'`, `300: '#E2A3BC'`, `400: '#CC6D93'`, `500: '#B0436E'`, `600: '#912B54'`, `700: '#751F42'`, `800: '#5B1933'`, `900: '#421225'`, `950: '#290915'`
>    - `parchment`: `50: '#FCFAF7'`, `100: '#F7F2EB'`, `200: '#EDE3D5'`, `300: '#DFCDBA'`
>    - `vine`: `600: '#4A5D4E'`, `700: '#38473B'`
>    - `oak`: `500: '#B87D3B'`, `600: '#966229'`
> 4. Create `.cursor/rules/syv-companion.mdc` enforcing: zero array truncation, strict imports from `src/types/trip.ts`, zero `alert()`/`confirm()`, `try/catch` around `localStorage`, and Esri keyless Leaflet tiles.
> 5. Create empty folders `src/types`, `src/data`, `src/store`, `src/utils`, and `src/components/{layout,modals,plan,live,retro}` and verify `npm run build` succeeds.

**Phase 0 Verification Gate:** Run `npm run build` — zero TypeScript or Tailwind configuration errors.

---

### Phase 1: Domain Schema & Grounded Data Layer — Batch A (AVAs, GPS Hubs & 17 Wineries)

**Files to `@`-mention in Cursor:** `@DOCS_GROUNDED_DATA.md`, `@.cursor/rules/syv-companion.mdc`

**Copy-Paste Prompt for Cursor (Phase 1):**
> Create the strict TypeScript domain schema and the first half of the grounded dataset without truncating a single record:
> 1. Create `src/types/trip.ts` defining interfaces for:
>    - `LifecycleMode = 'plan' | 'live' | 'retro'` and `PlanSubtab = 'schedule' | 'directory' | 'terroir' | 'clubs'`
>    - `VenueCategory = 'scheduled-winery' | 'estate-winery' | 'los-olivos-winery' | 'breakfast-lunch' | 'scheduled-dinner' | 'brewery' | 'cocktail-bar'`
>    - `SignatureItem` (`name`, `price`, `note`), `WineClubTier` (`name`, `bottles`, `cost`, `discountPct`, `compTastings`, `perks`), `WineClubInfo` (`summary`, `shipmentsPerYear`, `entryAnnualCost`, `maxDiscountPct`, `compGuests`, `tiers`, `clubUrl`), and `ExternalLink` (`label`, `url`)
>    - `Venue` (`id`, `name`, `category`, `categoryLabel`, `scheduledDay`, `scheduledTime`, `town`, `ava`, `hubId`, `address`, `phone`, `hours`, `reservationPolicy`, `walkInFriendly`, `priceLabel`, `tastingFeeNum`, `waiverRule`, `bottleRange`, `foundersAndTeam`, `groundsAndVibe`, `historyAndFarming`, `varietals`, `signatureItems`, `proTips`, `wineClub: WineClubInfo | null`, `links`)
>    - `MapHub`, `AvaProfile`, `LiveMoment`, `Participant` (`id`, `name`, `leavesEarlySun`, `role`), `TastingLog`, `SharedExpense`, and `MemoryNote`.
> 2. Create `src/data/avasAndHubs.ts` exporting all **8 verified `MAP_HUBS`** (exact coordinates from `@DOCS_GROUNDED_DATA.md`) and all **6 `AVA_DATA` profiles** (*Santa Maria Valley*, *Sta. Rita Hills*, *Alisos Canyon*, *Ballard Canyon*, *Los Olivos District*, *Happy Canyon of Santa Barbara*).
> 3. Create `src/data/wineries.ts` exporting `WINERY_VENUES: Venue[]` containing **all 17 wineries** in full detail (5 scheduled + 7 estate + 5 Los Olivos walkable rooms), preserving every winemaker name, tasting fee, waiver rule, signature wine with price, multi-tier Wine Club breakdown, logistical tip, and official `https://` / `http://` URL from `@DOCS_GROUNDED_DATA.md`. Do NOT omit or abbreviate any winery.

**Phase 1 Verification Gate:** Verify `WINERY_VENUES.length === 17`, `MAP_HUBS.length === 8`, `AVA_DATA.length === 6`, and `npx tsc --noEmit` passes with zero errors.

---

### Phase 2: Grounded Data Layer — Batch B (14 Dining/Drink Venues, Live Moments & Utilities)

**Files to `@`-mention in Cursor:** `@src/types/trip.ts`, `@src/data/wineries.ts`, `@DOCS_GROUNDED_DATA.md`

**Copy-Paste Prompt for Cursor (Phase 2):**
> Complete the grounded data layer and pure helper utilities:
> 1. Create `src/data/diningAndDrinks.ts` exporting `DINING_AND_DRINK_VENUES: Venue[]` with **all 14 food, bakery, brewery, and cocktail venues** from `@DOCS_GROUNDED_DATA.md` (Bob's Well Bread, Gandolfo Family Market & Deli, Lucky Penny Los Olivos May 2026 outpost, PANINO, Plenty on Bell w/ Friday-only dinner alert, Nella Kitchen & Bar, La Tequila, Figueroa Mountain Los Olivos, The Other Room, Firestone Walker Taproom & Barrelworks, Bodega Los Alamos + Priedite BBQ, Pico Los Alamos + Lumen Wines, The Bar at Mattei's Tavern, and Coast Range & Vaquero Bar). Write all 14 entries completely with `wineClub: null`.
> 2. Create `src/data/liveMoments.ts` exporting `LIVE_MOMENTS` covering 7 chronological weekend checkpoints (`fri-morning`, `fri-presquile`, `fri-dinner`, `sat-losolivos`, `sat-story`, `sun-grassini`, `sun-brave`) with actionable checklists and "Up Next" transitions.
> 3. Create `src/data/index.ts` combining `[...WINERY_VENUES, ...DINING_AND_DRINK_VENUES]` into `VENUES` (31 total items) plus lookup helpers `getVenueById(id)` and `getVenuesByHub(hubId)`.
> 4. Create `src/utils/maps.ts` (`googleMapsDirectionsUrl`, `appleMapsDirectionsUrl`, `copyTextWithFallback`) and `src/utils/calculations.ts` (pure functions for per-person weekend budget, Wine Club break-even ROI, and departure-aware shared bill splitting).

**Phase 2 Verification Gate:** Confirm `VENUES.length === 31` and `npx tsc --noEmit` succeeds cleanly.

---

### Phase 3: Zustand Persistent Store, Participant Bar & Responsive App Shell

**Files to `@`-mention in Cursor:** `@src/types/trip.ts`, `@src/data/index.ts`, `@src/utils/calculations.ts`

**Copy-Paste Prompt for Cursor (Phase 3):**
> Build the persisted Zustand store and the sticky responsive application shell:
> 1. Create `src/store/useTripStore.ts` using `zustand` with safe `try/catch` `localStorage` persistence (`syv_crush_compass_v1`). Initialize:
>    - `participants`: Defaulting to `All Guests (Group View)`, `Claire` (`leavesEarlySun: true`), `Zach` (`leavesEarlySun: true`), `Debi`, and `Mara`, plus an `addParticipant(name, leavesEarlySun)` action.
>    - `activeMode` (`'plan' | 'live' | 'retro'`), `activePlanSubtab`, `activeParticipantId`, `shortlistIds` (`toggleShortlist`), `selectedHubId`, `liveMomentKey`, `tastingLogs` (`addLog`, `deleteLog` — starting empty with zero fake logs), `sharedExpenses` (`addExpense`, `deleteExpense`), `memoryNotes` (`addMemory`, `deleteMemory`), `importTripState(json)`, and transient `toastMessage` (`showToast`).
> 2. Build `src/components/layout/TopHeader.tsx` featuring:
>    - Brand crest, `"Crush & Compass"`, `"Nov 27–29, 2026"` pill, and mobile quick `"Log Pour"` button.
>    - Segmented 3-stage lifecycle switcher (`1. Plan & Explore`, `2. Live On-Site`, `3. Retrospect` with live log count badge).
>    - `"Viewing as"` participant dropdown + `"+ Guest"` button opening `AddGuestModal.tsx`.
>    - Conditional amber departure banner whenever `activeParticipant.leavesEarlySun` is `true`, explaining that Sunday PM stops and tasting totals ($210 vs. $266) are automatically adjusted.
> 3. Build `ToastBanner.tsx` and wire `TopHeader`, mode placeholders, and `ToastBanner` inside `src/App.tsx`.

**Phase 3 Verification Gate:** Run `npm run dev`, switch between `All Guests`, `Claire`, and `Debi`, add a test guest via `+ Guest`, reload the browser, and confirm persistence + departure banner behavior.

---

### Phase 4: Mode 1 — Pre-Trip Planner (Schedule, 31-Venue Encyclopedia, Modal, AVAs & Club Matrix)

**Files to `@`-mention in Cursor:** `@src/types/trip.ts`, `@src/data/index.ts`, `@src/data/avasAndHubs.ts`, `@src/store/useTripStore.ts`

**Copy-Paste Prompt for Cursor (Phase 4):**
> Implement all Mode 1 (`Plan & Explore`) components and the shared `VenueDossierModal`:
> 1. Build `src/components/modals/VenueDossierModal.tsx`: Opens when any venue card/row is clicked across the entire app. Displays category & AVA badges, pricing & fee-waiver rules, hours & reservation policy, bottle/menu range, full Grounds & Architecture narrative, Founders & Farming/Culinary story, varietal pills, 2-column Signature Wines/Menu grid, full multi-tier Wine Club cards (when `wineClub` is present) with direct external Club link, Insider Pro-Tip callout, external links, GPS Directions button, `"Save to Shortlist"` toggle, and `"Log Pour Here"` button (which switches to `live` mode and pre-selects that venue).
> 2. Build `src/components/plan/ScheduleTimeline.tsx`: Top logistical callout strip (Bob's Well Bread Friday pastry box tip, Plenty on Bell Friday-only supper + Horizon Cellars 11 AM early slot confirmation, and 100% walkable Saturday Los Olivos lunch strip), day filter pills (`All 3 Days`, `Fri 11/27`, `Sat 11/28`, `Sun 11/29`), 3-column chronological cards dimming Sunday PM stops when viewing as `Claire` or `Zach`, and dynamically displaying any shortlisted bonus venues beneath the matching town's day column.
> 3. Build `src/components/plan/VenueDirectory.tsx`: Instant text search + Category, Town/Corridor, Varietal/Walk-In filters, `"Shortlisted Only"` toggle, and responsive 3-column venue cards.
> 4. Build `src/components/plan/AvaFieldGuide.tsx`: Transverse east–west Pacific wind-funnel editorial card + 6 AVA terroir cards.
> 5. Build `src/components/plan/BudgetAndClubMatrix.tsx`: Interactive personal trip cost sliders (auto-syncing the Sunday PM checkbox to the active participant) + Recharts bar chart comparing entry annual Wine Club spend + filterable 17-Winery Wine Club table. Assemble inside `PlanView.tsx`.

**Phase 4 Verification Gate:** Test searching `"Grenache"`, filtering `"Walk-In Friendly"`, shortlisting `Melville` and `Future Perfect`, inspecting `Presqu'ile` and `Grassini` modals, and verifying `Claire`'s budget defaults to `$210` booked tastings while `Debi`'s defaults to `$266`.

---

### Phase 5: Mode 2 — Live On-the-Ground Companion (Concierge, Leaflet Hub Map & 2-Tap Logger)

**Files to `@`-mention in Cursor:** `@src/types/trip.ts`, `@src/data/avasAndHubs.ts`, `@src/data/liveMoments.ts`, `@src/store/useTripStore.ts`, `@src/utils/maps.ts`

**Copy-Paste Prompt for Cursor (Phase 5):**
> Build Mode 2 (`Live On-Site`) for effortless one-handed use at wineries and in downtown Los Olivos:
> 1. Build `src/components/live/NowAndNextCard.tsx`: Crushed-berry gradient concierge banner with a `"Jump to moment"` dropdown (`LIVE_MOMENTS`), active venue address/hours, 3 bulleted on-site tips, `"Up Next"` transition line, and 2x2 action grid (`Google Maps`, `Apple Maps`, `Copy Address`, `Full Cheat Sheet` modal) + `"Log a Pour Here"` scroll button.
> 2. Build `src/components/live/ValleyLeafletMap.tsx`: Explicit `h-[420px]` Leaflet container using keyless Esri tiles (`https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}` with toggle to `World_Street_Map`), route filter pills (`All 8 Hubs`, `Fri Route`, `Sat Los Olivos`, `Sun Route`, `Sta. Rita Hills Loop`), numbered custom berry markers, `invalidateSize()` on mount/visibility, and an adjacent scrollable Hub Venue Drawer listing every venue in `selectedHubId` with 1-tap `Navigate` and `+ Log Pour` buttons.
> 3. Build `src/components/live/QuickPourLogger.tsx`: Venue dropdown that dynamically renders **1-tap quick-pick chips for that venue's real `signatureItems`** (auto-filling item name and price!), 1–5 Berry rating selector, toggleable palate/action tags (`Bright Acid`, `Crushed Red Berry`, `Dark Plum & Blackberry`, `White Pepper & Savory`, `Saline & Mineral`, `Silky Tannin`, `Buy Bottle`, `Club Contender`), bottles-bought & price inputs, personal note, and instant save to `useTripStore`. Assemble inside `LiveView.tsx`.

**Phase 5 Verification Gate:** Switch to `2. Live On-Site`, confirm map tiles render without gray gaps, click Hub #4 (`Downtown Los Olivos`), switch basemap between Topo and Streets, tap a pre-populated wine chip in the logger, save a 5-berry pour, and verify the Retrospect badge increments to `1`.

---

### Phase 6: Mode 3 — Home Retrospect (Journal, Club Break-Even Advisor, Expense Splitter & PWA)

**Files to `@`-mention in Cursor:** `@src/types/trip.ts`, `@src/store/useTripStore.ts`, `@src/utils/calculations.ts`, `@src/utils/maps.ts`

**Copy-Paste Prompt for Cursor (Phase 6):**
> Complete Mode 3 (`Home Retrospect`) and offline-ready polish:
> 1. Build `src/components/retro/TastingJournal.tsx`: Top KPI summary row (`Logged Pours/Dishes`, `Bottles Brought Home`, `Cellar Bottle Spend`, `Club Contenders`), filter dropdown (`All`, `5-Berry Favorites`, `Bottles Bought`, `Club Contenders`), participant-scoped filtering when viewing as an individual guest, and delete button per entry.
> 2. Build `src/components/retro/ClubRoiAdvisor.tsx`: Winery selector across all 17 wine clubs + `Future Visits / Yr` and `Guests in Party` inputs, computing annual complimentary tasting value (`visits * min(guests, compGuests) * tastingFeeNum`) + bottle discount savings alongside every club tier card and official signup link.
> 3. Build `src/components/retro/ExpenseSplitter.tsx`: Form to add shared bills (`desc`, `amount`, `payer`, plus `"Sunday PM item — exclude Claire & Zach from split"` checkbox), itemized bill list, and net settlement readout (`Owed +$X` vs. `Owes $Y`) across all active participants.
> 4. Build `src/components/retro/MemoryWallAndSync.tsx`: Post weekend quotes/highlights, `"Copy Group-Chat Recap"` button formatting top-rated wines + bottle count + memories to clipboard, `"Export Trip JSON"` download, and `"Import JSON"` file reader so participants can merge logs after returning home.
> 5. Add `public/manifest.json` and run a full responsive & `npm run build` check across mobile (`375px`), tablet (`768px`), and desktop (`1280px`) viewports.

**Phase 6 Verification Gate:** Test adding a `$68` Bob's Well Bread shared bill (split across all guests) and a `$140` Sunday La Tequila bill (with the Sunday PM checkbox checked—confirming `Claire` and `Zach` have `$0` share on that item!), test JSON export/import, and verify `npm run build` completes with zero warnings.
