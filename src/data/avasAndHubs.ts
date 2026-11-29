import type { AvaProfile, MapHub } from '../types/trip'

export const MAP_HUBS: MapHub[] = [
  {
    id: "presquile",
    num: 1,
    name: "Presqu'ile Estate Hilltop (Santa Maria Valley)",
    lat: 34.8538,
    lng: -120.3711,
    days: ["Fri 11/27"],
    corridor: "smv",
    summary: "Cool-climate hilltop amphitheater, 5th-floor ocean-view terrace & 260-ft cave (~15 min north of Los Alamos via US-101)."
  },
  {
    id: "los_alamos",
    num: 2,
    name: "Bell Street Walkable Hub (Los Alamos Home Base)",
    lat: 34.7444,
    lng: -120.2782,
    days: ["Fri 11/27", "Sat 11/28", "Sun 11/29"],
    corridor: "los-alamos",
    summary: "Your 200-yard walkable home strip: Bob's Well Bread, Plenty on Bell, A Tribute to Grace, Pico & Bodega."
  },
  {
    id: "foxen_alisos",
    num: 3,
    name: "Foxen Canyon & Alisos Canyon Estates",
    lat: 34.7447,
    lng: -120.119,
    days: ["Flexible"],
    corridor: "foxen",
    summary: "Scenic wine trail linking Dovecote's lakeside Shack on Alisos Canyon Rd and Andrew Murray Vineyards on Foxen Canyon Rd."
  },
  {
    id: "los_olivos",
    num: 4,
    name: "Downtown Los Olivos Walkable Village",
    lat: 34.6678,
    lng: -120.1149,
    days: ["Sat 11/28"],
    corridor: "los-olivos",
    summary: "Saturday's all-walkable playground around the Grand & Alamo Pintado flagpole: 15 tasting rooms, delis, wood-fired pizza, Nella & Mattei's."
  },
  {
    id: "sta_rita_hills",
    num: 5,
    name: "Sta. Rita Hills Corridor (Hwy 246 & Santa Rosa Rd)",
    lat: 34.6662,
    lng: -120.3302,
    days: ["Flexible"],
    corridor: "sr-hills",
    summary: "World-famous cold-climate Pinot Noir & Chardonnay corridor: Melville, next-door Babcock, Spear Vineyards & Peake Ranch."
  },
  {
    id: "santa_ynez",
    num: 6,
    name: "Santa Ynez & Happy Canyon Estates",
    lat: 34.6144,
    lng: -120.0799,
    days: ["Sun 11/29"],
    corridor: "santa-ynez",
    summary: "Sunday's luxury Bordeaux & Rhône estates: La Tarantella Italian Villa at Grassini (11 AM) and Brave & Maiden Estate (2 PM)."
  },
  {
    id: "buellton",
    num: 7,
    name: "Buellton Hwy 246 & Barrelworks Hub",
    lat: 34.6142,
    lng: -120.1939,
    days: ["Sun 11/29"],
    corridor: "buellton",
    summary: "Western gateway off US-101: Sunday 6 PM dinner at La Tequila plus Firestone Walker Taproom & Barrelworks wild-ale cellar."
  },
  {
    id: "solvang",
    num: 8,
    name: "Downtown Solvang Late-Night Hub",
    lat: 34.5939,
    lng: -120.1397,
    days: ["Flexible"],
    corridor: "solvang",
    summary: "Historic Danish village home to Coast Range steakhouse & Vaquero Bar (open daily until midnight)."
  }
]

export const AVA_DATA: AvaProfile[] = [
  {
    id: "santa-maria-valley",
    name: "Santa Maria Valley AVA",
    est: "Est. 1981 (CA's 2nd AVA)",
    climate: "Cool Maritime Funnel (Winkler Region I, ~64°F avg)",
    soils: "Deep Garey sandy loam, ancient ocean dunes, river gravel & Chamise shale slopes",
    grapes: ["Pinot Noir", "Chardonnay", "Syrah", "Aligoté", "Gamay", "Sparkling"],
    featured: [
      "Presqu'ile Winery (Estate)",
      "Bien Nacido & Rancho Ontiveros pours at Dragonette, Holus Bolus & Presqu'ile"
    ],
    url: "https://presquilewine.com/our-story/vineyards/",
    blurb: "An east–west valley opening directly to the Pacific at Guadalupe Dunes, giving California's longest hang times, brisk wind, and bright natural acidity."
  },
  {
    id: "sta-rita-hills",
    name: "Sta. Rita Hills AVA",
    est: "Est. 2001 (Co-mapped by Bryan Babcock & Greg Brewer)",
    climate: "Cold Fog-Swept Coastal Corridor (10–16 mi from Pacific)",
    soils: "Fossilized diatomaceous earth (silica seashells), beach sand, clay loam & chert",
    grapes: ["Pinot Noir", "Chardonnay", "Syrah", "Grüner Veltliner", "Sparkling"],
    featured: [
      "Melville Winery",
      "Babcock Winery",
      "Spear Vineyards",
      "Peake Ranch",
      "Brewer-Clifton",
      "Holus Bolus (The Joy Fantastic)"
    ],
    url: "https://www.bygregbrewer.com/vineyards.html",
    blurb: "Wedged between the Purisima and Santa Rosa Hills, fierce afternoon winds stress vines into tiny berries with electric salinity and age-worthy tension."
  },
  {
    id: "alisos-canyon",
    name: "Alisos Canyon AVA",
    est: "Est. 2020 (Co-authored by Noah Rowles & Wes Hagen)",
    climate: "Transitional Cool-to-Moderate Rhône Sweet Spot (just south of Los Alamos)",
    soils: "Ten sandy-limestone, flint, and chert soil series permitting own-rooted vines",
    grapes: ["Syrah", "Grenache", "Grenache Blanc", "Petite Sirah", "Wente Chardonnay"],
    featured: [
      "Dovecote Estate Winery (Thompson Vineyard)",
      "A Tribute to Grace (Thompson)",
      "Future Perfect (Watch Hill Syrah)"
    ],
    url: "https://dovecotewine.com/land/",
    blurb: "A narrow 5,800-acre east–west corridor 20 miles from the ocean where Rhône grapes ripen completely without losing cool-climate pepper and lift."
  },
  {
    id: "ballard-canyon",
    name: "Ballard Canyon AVA",
    est: "Est. 2013 (First single-varietal-driven Syrah AVA focus)",
    climate: "Protected North–South Winding Canyon with Dramatic Diurnal Swings",
    soils: "Ballard sand, Positas fine sandy loam, limestone & clay",
    grapes: ["Syrah", "Grenache", "Mourvèdre", "Roussanne", "Viognier", "Sangiovese"],
    featured: ["Horizon Cellars (Stolpman)", "Dragonette (Stolpman)", "A Tribute to Grace (Dorigo)"],
    url: "https://www.visitsyv.com/food-drink/avas/",
    blurb: "Over half of Ballard Canyon's 550 vineyard acres are dedicated to Syrah, shielded from harsh gale winds while still cooling sharply at night."
  },
  {
    id: "los-olivos-district",
    name: "Los Olivos District AVA",
    est: "Est. 2016",
    climate: "Moderately Warm Sunlit Alluvial Terrace tempered by morning fog",
    soils: "Uniform well-drained Positas–Ballard–Santa Ynez gravelly alluvial loam",
    grapes: ["Sauvignon Blanc", "Cabernet Franc", "Cabernet Sauvignon", "Syrah", "Grenache"],
    featured: [
      "Story of Soil (Mirabella)",
      "E11even & Andrew Murray (Curtis Estate)",
      "Future Perfect (Camp 4)"
    ],
    url: "https://capstonecalifornia.com/study-guides/regions/central_coast/santa_barbara/terroir",
    blurb: "Spanning the broad south-facing plain across Los Olivos, Ballard, Solvang, and Santa Ynez—home to Saturday's walkable tasting room village."
  },
  {
    id: "happy-canyon",
    name: "Happy Canyon of Santa Barbara AVA",
    est: "Est. 2009",
    climate: "Warmest Inland Eastern Edge (Wide day–night temperature swings)",
    soils: "Nutrient-poor green serpentine cobbles, chert, clay loam & mineral-high cherty slopes",
    grapes: ["Cabernet Sauvignon", "Sauvignon Blanc", "Cabernet Franc", "Merlot", "Petit Verdot"],
    featured: [
      "La Tarantella at Grassini Family Vineyards (104-acre estate)",
      "Dragonette (Grassini & Vogelzang Sauv Blanc)"
    ],
    url: "https://www.grassinifamilyvineyards.com/about",
    blurb: "Tucked against the San Rafael foothills away from direct ocean chill, daytime heat ripens plush Bordeaux reds while mountain nights lock in freshness."
  }
]
