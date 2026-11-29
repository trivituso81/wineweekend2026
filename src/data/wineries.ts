import type { Venue } from '../types/trip'

export const WINERY_VENUES: Venue[] = [
  {
    id: "presquile",
    name: "Presqu'ile Winery",
    category: "scheduled-winery",
    categoryLabel: "Scheduled Winery",
    scheduledDay: "Fri 11/27",
    scheduledTime: "1:30 PM",
    slotOrder: 2,
    town: "Santa Maria",
    ava: "Santa Maria Valley AVA",
    hubId: "presquile",
    address: "5391 Presqu'ile Dr, Santa Maria, CA 93455",
    phone: "(805) 937-8110",
    hours: "Mon, Wed–Fri 12–5 PM; Sat–Sun 11:30 AM–5 PM (Closed Tue)",
    reservationPolicy: "Booked for 1:30 PM Wine & Food Experience (include all guests/DDs in count; no outside food)",
    walkInFriendly: false,
    priceLabel: "$75/person (Tasting + Mezze Lunch)",
    tastingFeeNum: 75,
    waiverRule: "Member pricing $60+; standard Estate Flight is $50 ($40+ members)",
    bottleRange: "$30–$89 (1.5L Magnums $130–$140)",
    foundersAndTeam: "Murphy Family (Madison, Suzanne, Matt, Anna & Jonathan Murphy) · Winemaker Dieter Cronje · Consulting Winemaker Jeremy Seysses (Domaine Dujac) · Chef Julie Simon",
    groundsAndVibe: "Approached up a mile-long private drive across a 200+-acre hilltop estate, Taylor Lombardo's modern gravity-flow pavilion boasts ocean-to-Guadalupe-Dunes views, a 5th-floor Viewing Terrace, fireside lounges, outdoor concert amphitheater, 260-ft wine cave, bocce court, lily pond, and 1-acre organic garden.",
    historyAndFarming: "Pronounced \"press-keel\" (French for peninsula). After Hurricane Katrina destroyed the Murphy family's Mississippi Gulf Coast retreat in 2005, they acquired these former flower hills in 2007. SIP Certified sustainable & organically farmed across 72+ estate acres on ancient Garey sand dunes with KuneKune pigs, fire-clearing goats, electric tractors, native yeasts, and ~10% new French oak.",
    varietals: ["Pinot Noir", "Chardonnay", "Syrah", "Sauvignon Blanc", "Gamay", "Aligoté", "Nebbiolo", "Sparkling"],
    signatureItems: [
      {
        name: "Chef Julie Simon's Family-Style Mezze Lunch",
        price: 0,
        note: "Included in $75 experience: seasonal protein, Little Gem garden salad, farmer cheese, hummus & warm pita"
      },
      {
        name: "2023/24 Presqu'ile Estate Pinot Noir",
        price: 70,
        note: "94–97 pts flagship cool-climate sandy-soil Pinot"
      },
      {
        name: "2023/24 Presqu'ile Estate Chardonnay",
        price: 55,
        note: "Crystalline coastal tension & chalky minerality"
      },
      {
        name: "2024 Bien Nacido Vineyard Pinot Noir",
        price: 70,
        note: "Historic 1973 Block G Seville orange & five-spice"
      },
      {
        name: "2025 Aligoté or 2025 Gamay",
        price: 38,
        note: "Electric, chillable, bright estate gems"
      },
      {
        name: "2021 Brut Cuvée Sparkling Wine",
        price: 65,
        note: "Traditional-method Santa Maria bubbles"
      }
    ],
    proTips: "Bring a warm windproof layer! The hilltop terrace faces directly into the Santa Maria marine wind funnel and cools briskly by 3:30 PM, though fire pits warm the lounges.",
    wineClub: {
      summary: "2 customizable shipments/yr (Apr & Oct); 2-shipment min",
      shipmentsPerYear: 2,
      entryAnnualCost: 290,
      maxDiscountPct: 20,
      compGuests: 4,
      tiers: [
        {
          name: "Mini Club",
          bottles: "3–4 btls (2x/yr)",
          cost: "$125–$165 / ship",
          discountPct: 10,
          compTastings: "Comp glass for up to 2 guests/visit",
          perks: "10% off wine, food, tours & events"
        },
        {
          name: "Petite Club (Most Popular)",
          bottles: "4–7 btls (2x/yr)",
          cost: "$240–$280 / ship",
          discountPct: 15,
          compTastings: "Comp glass for up to 4 guests/visit",
          perks: "15% off wine/food/tours + $30 flat shipping"
        },
        {
          name: "Presqu'ile Club",
          bottles: "9–12 btls (2x/yr)",
          cost: "$410–$480 / ship",
          discountPct: 20,
          compTastings: "Comp glass for up to 6 guests/visit",
          perks: "20% off wine/food/tours + $25 flat shipping (+ optional Feb 4-btl Sparkling Add-On $260–$280)"
        }
      ],
      clubUrl: "https://presquilewine.com/wine-club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://presquilewine.com/"
      },
      {
        label: "Tastings & Mezze",
        url: "https://presquilewine.com/visit/tastings/"
      },
      {
        label: "Wine Club",
        url: "https://presquilewine.com/wine-club/"
      }
    ]
  },
  {
    id: "horizon-cellars",
    name: "Horizon Cellars",
    category: "scheduled-winery",
    categoryLabel: "Scheduled Winery",
    scheduledDay: "Sat 11/28",
    scheduledTime: "11:00 AM",
    slotOrder: 1,
    town: "Los Olivos",
    ava: "Los Olivos District / Eastern SYV AVA",
    hubId: "los_olivos",
    address: "2890A Grand Ave, Los Olivos, CA 93441",
    phone: "(650) 346-5912",
    hours: "Posted Thu, Sun, Mon 12–5 PM; Fri–Sat 12–6 PM (Closed Tue–Wed) — 11 AM early group booking!",
    reservationPolicy: "Booked for 11:00 AM Saturday (confirm early door unlock since standard walk-in hours start at 12 PM)",
    walkInFriendly: true,
    priceLabel: "~$30/person Seated Flight",
    tastingFeeNum: 30,
    waiverRule: "Boutique seated flight hosted often by proprietors Ken & Melissa Miller",
    bottleRange: "$35–$55",
    foundersAndTeam: "Proprietors Ken & Melissa Miller · Winemaker Fidencio Flores & Melissa Miller",
    groundsAndVibe: "Intimate, welcoming Suite A cottage right on downtown Grand Avenue (sharing the 2890 cottage with biodynamic neighbor Solminer and directly across from Los Olivos Wine Merchant & Café). Their private estate vineyard rises steeply into Woodstock Ranch overlooking a wildlife reserve.",
    historyAndFarming: "Planted in 2019 along steep eastern Santa Ynez Valley ridges just outside Happy Canyon, crafting ultra-small-batch (some micro-lots just 20 cases!) Rhône, Bandol, and Bordeaux-inspired wines alongside prized Ballard Canyon Stolpman fruit.",
    varietals: [
      "Grenache",
      "Syrah",
      "Mourvèdre",
      "Petite Sirah",
      "Sauvignon Blanc",
      "Cabernet Sauvignon",
      "Cabernet Franc"
    ],
    signatureItems: [
      {
        name: "2022/23 Apogee Estate Red Blend",
        price: 55,
        note: "Flagship Southern Rhône–style estate GSM blend"
      },
      {
        name: "2022/23 Lateral Estate Red Blend",
        price: 55,
        note: "Savory Bandol/Provence-inspired Mourvèdre blend"
      },
      {
        name: "2023 Tangent Estate Red Blend",
        price: 55,
        note: "Bold Petite Sirah & Mourvèdre estate cuvée"
      },
      {
        name: "2022 Estate Petite Sirah (20 cases)",
        price: 55,
        note: "Ultra-rare hillside micro-lot"
      },
      {
        name: "2023 Ballard Canyon Grenache (Stolpman)",
        price: 55,
        note: "Aromatic spice & vibrant red fruit"
      },
      {
        name: "2025 Estate Rosé of Grenache",
        price: 35,
        note: "Crisp, dry Provence-inspired rosé"
      }
    ],
    proTips: "Double-check your 11:00 AM confirmation email/text with Ken & Melissa since regular Saturday doors open at noon—once finished at ~12:15 PM, PANINO, Gandolfo, and Lucky Penny are steps away for lunch!",
    wineClub: {
      summary: "Direct-to-consumer allocation club via Commerce7 & tasting room",
      shipmentsPerYear: 2,
      entryAnnualCost: 330,
      maxDiscountPct: 15,
      compGuests: 2,
      tiers: [
        {
          name: "Horizon Wine Club",
          bottles: "Customizable seasonal releases",
          cost: "~$165–$300 / ship ($35–$55 btls)",
          discountPct: 15,
          compTastings: "Complimentary member flights in Los Olivos",
          perks: "Priority access to 20-case estate micro-lots & FedEx nationwide shipping (ask Melissa at tasting for current tier sheet)"
        }
      ],
      clubUrl: "https://horizon-cellars.obtainwine.com/contact"
    },
    links: [
      {
        label: "Official Site",
        url: "https://horizoncellars.com/"
      },
      {
        label: "All Wines",
        url: "https://horizon-cellars.obtainwine.com/collection/wines"
      },
      {
        label: "Contact & Visit",
        url: "https://horizon-cellars.obtainwine.com/contact"
      }
    ]
  },
  {
    id: "story-of-soil",
    name: "Story of Soil",
    category: "scheduled-winery",
    categoryLabel: "Scheduled Winery",
    scheduledDay: "Sat 11/28",
    scheduledTime: "3:00 PM",
    slotOrder: 3,
    town: "Los Olivos",
    ava: "Los Olivos District AVA",
    hubId: "los_olivos",
    address: "2928 San Marcos Ave, Los Olivos, CA 93441",
    phone: "(805) 686-1302",
    hours: "Daily 11:00 AM–5:00 PM",
    reservationPolicy: "Booked for 3:00 PM Seated Tasting (perfect 2.5-hr stroll before 5:30 PM Nella dinner!)",
    walkInFriendly: true,
    priceLabel: "$30/person Seated Flight",
    tastingFeeNum: 30,
    waiverRule: "Complimentary for Wine Club members ($50 Reserve Barrel Tasting also offered)",
    bottleRange: "$32–$70",
    foundersAndTeam: "Founder & Winemaker Jessica Gasca (former President of Santa Barbara County Vintners Association)",
    groundsAndVibe: "Vine-draped white Los Olivos cottage with sunny lawn picnic tables and Jessica's adjacent eco-boutique \"Goods Los Olivos\" stocked with artisan candles, throws, and books. Soulful, unpretentious, and dog-friendly.",
    historyAndFarming: "Jessica Gasca fell in love with winemaking during her 2009 harvest internship, apprenticed at Sanguis and poured at Dragonette, and launched Story of Soil in 2012. Focuses strictly on minimal-intervention, low-oak, single-vineyard, single-varietal bottlings celebrating organic/sustainable soils across Sta. Rita Hills, Ballard Canyon, and Los Olivos.",
    varietals: ["Pinot Noir", "Syrah", "Gamay", "Grüner Veltliner", "Sauvignon Blanc", "Grenache"],
    signatureItems: [
      {
        name: "Duvarita Vineyard Pinot Noir",
        price: 62,
        note: "Biodynamic sandy-soil Sta. Rita Hills smoky red-berry elegance"
      },
      {
        name: "Martian Ranch Vineyard Gamay Noir",
        price: 42,
        note: "Biodynamic Los Alamos crunchy red fruit & spice"
      },
      {
        name: "Fiddlestix Vineyard Grüner Veltliner",
        price: 36,
        note: "Crisp white pepper, citrus & mineral snap"
      },
      {
        name: "Mirabella Vineyard Sauvignon Blanc",
        price: 34,
        note: "Discreet 7-acre heart-of-Los-Olivos single vineyard"
      },
      {
        name: "Single-Vineyard Syrah / GSM",
        price: 58,
        note: "Savory, balanced, never heavy or over-oaked"
      }
    ],
    proTips: "Wraps around 4:15–4:30 PM—giving you an easy 1-hour window to peek into The Other Room or Mattei's Tavern bar before your 5:30 PM dinner two blocks south at Nella!",
    wineClub: {
      summary: "3 shipments/yr (Jan, Apr & Oct) — \"Stomp\" Club",
      shipmentsPerYear: 3,
      entryAnnualCost: 390,
      maxDiscountPct: 20,
      compGuests: 2,
      tiers: [
        {
          name: "3-Bottle Club",
          bottles: "3 btls (3x/yr)",
          cost: "~$125–$165 / ship",
          discountPct: 10,
          compTastings: "Complimentary seated tastings",
          perks: "10% off wines + access to tiny single-vineyard releases"
        },
        {
          name: "6-Bottle Club",
          bottles: "6 btls (3x/yr)",
          cost: "~$240–$315 / ship",
          discountPct: 15,
          compTastings: "Complimentary seated tastings + $25 barrel tastings",
          perks: "15% off all purchases"
        },
        {
          name: "12-Bottle Club",
          bottles: "12 btls (3x/yr)",
          cost: "~$450–$590 / ship",
          discountPct: 20,
          compTastings: "Complimentary tastings for members & guests",
          perks: "20% off all wines & priority library access"
        }
      ],
      clubUrl: "http://storyofsoilwine.com/stomp"
    },
    links: [
      {
        label: "Official Site",
        url: "http://storyofsoilwine.com/"
      },
      {
        label: "Appointments",
        url: "http://storyofsoilwine.com/tasting-appointments"
      },
      {
        label: "Stomp Wine Club",
        url: "http://storyofsoilwine.com/stomp"
      }
    ]
  },
  {
    id: "grassini-tarantella",
    name: "La Tarantella at Grassini Family Vineyards",
    category: "scheduled-winery",
    categoryLabel: "Scheduled Winery",
    scheduledDay: "Sun 11/29",
    scheduledTime: "11:00 AM",
    slotOrder: 1,
    town: "Santa Ynez",
    ava: "Happy Canyon of Santa Barbara AVA",
    hubId: "santa_ynez",
    address: "1155 Alisos Rd, Santa Ynez, CA 93460",
    phone: "(805) 697-5087",
    hours: "Daily 11:00 AM–5:00 PM (Winter villa seatings 11 AM–4 PM by reservation only)",
    reservationPolicy: "Booked for 11:00 AM Sunday (90-min private villa tasting; **Zach & Claire depart after this stop!**)",
    walkInFriendly: false,
    priceLabel: "$75/person Villa Seated Flight",
    tastingFeeNum: 75,
    waiverRule: "Club members receive 4 to 8 complimentary estate tastings ($200–$600 value) per visit!",
    bottleRange: "$35–$250",
    foundersAndTeam: "Founders Larry & Sharon Grassini · CEO Katie Grassini & Estate Director Dean McKillen · Winemaker Bradley Long",
    groundsAndVibe: "An opulent terracotta-pink Italian villa with green shutters, towering cypress trees, reflecting pool, and sun-washed courtyards surrounded by 15 acres of Sauvignon Blanc adjacent to Grassini's 104-acre Happy Canyon pond & hillside barrel-cave estate.",
    historyAndFarming: "Purchased by trial attorney Larry Grassini and wife Sharon in 1988 as cutting-horse pasture and planted to Bordeaux vines in 2002; led since 2010 by daughter Katie Grassini. 100% estate-grown, solar-powered, reclaimed-water Happy Canyon specialist where hot afternoons and cool nights craft structured Cabernet and zesty Sauvignon Blanc.",
    varietals: ["Cabernet Sauvignon", "Sauvignon Blanc", "Petit Verdot", "Merlot", "Cabernet Franc"],
    signatureItems: [
      {
        name: "Estate Happy Canyon Sauvignon Blanc",
        price: 38,
        note: "Vibrant citrus, passionfruit & crisp Happy Canyon acidity"
      },
      {
        name: "Estate Cabernet Sauvignon",
        price: 78,
        note: "Plush black cherry, cassis & fine cherty-soil structure"
      },
      {
        name: "Articondo Red Bordeaux Blend",
        price: 95,
        note: "Named in honor of Larry Grassini's grandfather"
      },
      {
        name: "Afiora Sauvignon Blanc / Reserve",
        price: 68,
        note: "Named in honor of Sharon Grassini's grandmother"
      },
      {
        name: "Pinnacle / Reserve Cabernet Sauvignon",
        price: 185,
        note: "Cave-aged flagship Happy Canyon collector bottle"
      }
    ],
    proTips: "Navigate specifically to 1155 Alisos Rd (La Tarantella Villa) rather than the downtown Santa Barbara El Paseo room! Grab a Bob's Well Bread sandwich in Los Alamos beforehand if you want substantial food before 2 PM charcuterie—and give Zach & Claire a big send-off hug around 12:30 PM!",
    wineClub: {
      summary: "3 customizable releases/yr (Red & White, Red Only, or White Only)",
      shipmentsPerYear: 3,
      entryAnnualCost: 1125,
      maxDiscountPct: 20,
      compGuests: 4,
      tiers: [
        {
          name: "Clava Sei (6 Btls)",
          bottles: "6 btls (3x/yr)",
          cost: "$325–$425 / release",
          discountPct: 10,
          compTastings: "4 comp Santa Ynez Estate tastings/visit ($200–$300 value) + 2 Downtown SB",
          perks: "10% off + flat-rate club shipping"
        },
        {
          name: "Clava Otto (8 Btls)",
          bottles: "8 btls (3x/yr)",
          cost: "$400–$550 / release",
          discountPct: 15,
          compTastings: "6 comp Santa Ynez Estate tastings/visit ($300–$450 value) + 4 Downtown SB",
          perks: "15% off + preferred La Tarantella stay pricing"
        },
        {
          name: "Clava Dodici (12 Btls)",
          bottles: "12 btls (3x/yr)",
          cost: "$550–$750 / release",
          discountPct: 20,
          compTastings: "8 comp Santa Ynez Estate tastings/visit ($400–$600 value) + 6 Downtown SB",
          perks: "20% off + free shipping on 6+ btls"
        }
      ],
      clubUrl: "https://www.grassinifamilyvineyards.com/wine-clubs"
    },
    links: [
      {
        label: "La Tarantella Villa",
        url: "https://www.latarantella.com/"
      },
      {
        label: "Grassini Estate Story",
        url: "https://www.grassinifamilyvineyards.com/about"
      },
      {
        label: "Clava Wine Clubs",
        url: "https://www.grassinifamilyvineyards.com/wine-clubs"
      }
    ]
  },
  {
    id: "brave-and-maiden",
    name: "Brave & Maiden Estate",
    category: "scheduled-winery",
    categoryLabel: "Scheduled Winery",
    scheduledDay: "Sun 11/29",
    scheduledTime: "2:00 PM",
    slotOrder: 2,
    town: "Santa Ynez",
    ava: "Santa Ynez Valley AVA",
    hubId: "santa_ynez",
    address: "649 N Refugio Rd, Santa Ynez, CA 93460",
    phone: "(805) 693-2989",
    hours: "Daily 10:00 AM–4:00 PM (Last seating 3:30 PM)",
    reservationPolicy: "Booked for 2:00 PM Sunday Private Seated Tasting + Included Charcuterie (post-Claire & Zach departure)",
    walkInFriendly: false,
    priceLabel: "$56/person (+ Charcuterie Included)",
    tastingFeeNum: 56,
    waiverRule: "Tock $55 flight + $1 fee; members receive 8 to unlimited comp tastings/year",
    bottleRange: "$50–$125 (Magnums $175–$280)",
    foundersAndTeam: "Co-founders Rizal Risjad & Jason Djang (2011 inaugural vintage) · Backen & Backen Architecture estate",
    groundsAndVibe: "Sleek, laid-back California luxury designed by legendary Napa/Sonoma firm Backen & Backen Architecture—pairing dark cedar, stone, soaring glass, and an olive-lined courtyard gazing across 70 estate acres to the Santa Ynez Mountains.",
    historyAndFarming: "Named after the early-1900s local \"Legend of Nojoqui Falls\" about two devoted lovers. 100% single-estate, SIP Certified sustainable, strictly herbicide-free, solar-powered winery practicing night harvesting and zero-additive cellar winemaking.",
    varietals: ["Cabernet Sauvignon", "Syrah", "Cabernet Franc", "Merlot", "Grenache", "Sauvignon Blanc"],
    signatureItems: [
      {
        name: "Cailloux Cheese Shop Artisan Charcuterie",
        price: 0,
        note: "Included with your 2:00 PM group reservation!"
      },
      {
        name: "Estate Limited Cabernet Sauvignon",
        price: 95,
        note: " Plush cassis, graphite & warm Santa Ynez structure"
      },
      {
        name: "Bequest Limited Bordeaux Blend",
        price: 115,
        note: "97-pt acclaimed Cab Sauv, Cab Franc, Merlot & Petit Verdot"
      },
      {
        name: "Estate Cabernet Franc",
        price: 85,
        note: "Savory herbs, crushed raspberry & cocoa"
      },
      {
        name: "Estate Syrah",
        price: 78,
        note: "Dark blackberry, cracked pepper & violet"
      },
      {
        name: "Estate Sauvignon Blanc",
        price: 50,
        note: "Crisp stone fruit & vibrant aromatics"
      }
    ],
    proTips: "Only a 12-minute scenic country drive west from Grassini across Santa Ynez—leaving plenty of relaxed lounge time before your 6:00 PM Mexican feast at La Tequila in Buellton!",
    wineClub: {
      summary: "2 customizable shipments/yr (Spring & Fall; limited reds $75–$125/btl)",
      shipmentsPerYear: 2,
      entryAnnualCost: 960,
      maxDiscountPct: 15,
      compGuests: 4,
      tiers: [
        {
          name: "Estate Membership (6 Btls)",
          bottles: "6 btls (2x/yr)",
          cost: "~$450–$600 / allocation",
          discountPct: 10,
          compTastings: "8 complimentary seated tasting flights/year",
          perks: "Free shipping on allocations & 3+ btls + 1 private Library daytime gathering (up to 20 guests)"
        },
        {
          name: "Reserve Membership (12 Btls)",
          bottles: "12 btls (2x/yr)",
          cost: "~$900–$1,200 / allocation",
          discountPct: 15,
          compTastings: "16 comp seated flights/yr + private tour for 4",
          perks: "Free shipping + 1 expedited summer shipment + Library gathering"
        },
        {
          name: "Legacy Membership (24 Btls)",
          bottles: "24 btls (2x/yr)",
          cost: "~$1,800+ / allocation",
          discountPct: 20,
          compTastings: "Unlimited tasting flights & tours for 4/visit",
          perks: "Comp entry for 2 to member events + free shipping on all orders"
        }
      ],
      clubUrl: "https://braveandmaiden.com/membership/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://braveandmaiden.com/"
      },
      {
        label: "Our Story",
        url: "https://braveandmaiden.com/our-story/"
      },
      {
        label: "Membership",
        url: "https://braveandmaiden.com/membership/"
      }
    ]
  },
  {
    id: "tribute-to-grace",
    name: "A Tribute to Grace Wine Company",
    category: "estate-winery",
    categoryLabel: "Bonus Winery (Los Alamos)",
    scheduledDay: "Flexible",
    scheduledTime: "Walkable from Base",
    slotOrder: 10,
    town: "Los Alamos",
    ava: "Los Alamos / Multi-AVA Grenache",
    hubId: "los_alamos",
    address: "490 Bell St, No. 5, Los Alamos, CA 93440",
    phone: "tasting@gracewinecompany.com",
    hours: "Fri–Sun 11:00 AM–5:00 PM (Thu on Maps; midweek by appt)",
    reservationPolicy: "60-min seated appointments requested online (\"Space of Grace\")",
    walkInFriendly: false,
    priceLabel: "$25 Seasonal / $50 Library Flight",
    tastingFeeNum: 25,
    waiverRule: "Private/midweek $50 fee waived with 6-bottle purchase",
    bottleRange: "$30–$61 (1.5L Magnums $85)",
    foundersAndTeam: "Founder & Winemaker Angela Osborne + Co-Proprietor Jason Osborne",
    groundsAndVibe: "Custom-built minimalist \"Space of Grace\" sanctuary inside the historic Mercantile Building right on Bell Street where you're staying—adorned with pressed Queen Anne's Lace botanical labels.",
    historyAndFarming: "New Zealand native Angela Osborne moved to California in 2006 solely to champion Grenache, naming the winery after her grandmother Grace and favorite virtue. 100% Grenache Noir & Grenache Blanc harvested on lunar/biodynamic cycles with native yeasts and partial whole clusters from old-vine & high-altitude sites (3,200-ft SB Highlands, Thompson, Vie Caprice, 1910 Besson).",
    varietals: ["Grenache"],
    signatureItems: [
      {
        name: "Santa Barbara County Grenache",
        price: 36,
        note: "Translucent ruby cherry, rose petal & white pepper"
      },
      {
        name: "Santa Barbara Highlands Vineyard Grenache",
        price: 52,
        note: "3,200-ft high-desert flagship sourced since 2007"
      },
      {
        name: "Thompson Vineyard Grenache (Alisos Canyon)",
        price: 61,
        note: "Own-rooted savory spice & wild strawberry"
      },
      {
        name: "Vie Caprice Estate-Farmed Grenache",
        price: 57,
        note: "Biodynamically farmed Santa Ynez limestone block"
      },
      {
        name: "Rosé of Grenache",
        price: 30,
        note: "Pure, vibrant dry Grenache rosé"
      }
    ],
    proTips: "Claire & Zach's top pick right in Los Alamos! Steps from Bob's Well Bread and Plenty on Bell—ideal Friday afternoon after Presqu'ile (~4 PM) or Sunday morning.",
    wineClub: {
      summary: "2 shipments/yr (Mar & Sep); 1-yr min commitment",
      shipmentsPerYear: 2,
      entryAnnualCost: 450,
      maxDiscountPct: 20,
      compGuests: 2,
      tiers: [
        {
          name: "Home Club (6 Btls)",
          bottles: "6 btls (2x/yr; incl. 1 NZ wine)",
          cost: "~$170 Spring / ~$280 Fall",
          discountPct: 10,
          compTastings: "Member priority seating",
          perks: "10% off shipments & re-orders + curated NZ guest bottle"
        },
        {
          name: "The Gracest (12 Btls)",
          bottles: "12 btls (2x/yr)",
          cost: "~$290 Spring / ~$560 Fall",
          discountPct: 20,
          compTastings: "2 comp private tastings/yr",
          perks: "20% off all wines + library & single-vineyard access"
        },
        {
          name: "I Heart Magnums (9x 1.5L)",
          bottles: "3 magnums Mar / 6 Sep",
          cost: "~$210 Spring / ~$585 Fall",
          discountPct: 20,
          compTastings: "2 comp private tastings/yr",
          perks: "20% off all purchases + rare large-format Grenaches"
        }
      ],
      clubUrl: "https://gracewinecompany.com/wine-club-home/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://gracewinecompany.com/"
      },
      {
        label: "Space of Grace Visit",
        url: "https://gracewinecompany.com/space-of-grace/"
      },
      {
        label: "Wine Clubs",
        url: "https://gracewinecompany.com/wine-club-home/"
      }
    ]
  },
  {
    id: "dovecote",
    name: "Dovecote Estate Winery",
    category: "estate-winery",
    categoryLabel: "Bonus Estate Winery",
    scheduledDay: "Flexible",
    scheduledTime: "By Reservation",
    slotOrder: 11,
    town: "Los Alamos",
    ava: "Alisos Canyon AVA",
    hubId: "foxen_alisos",
    address: "9229 Alisos Canyon Rd, Los Alamos, CA 93440",
    phone: "(805) 350-9699",
    hours: "Daily 10:30 AM–5:00 PM (Strictly by advance reservation)",
    reservationPolicy: "Advance Tock/phone reservation required (private working ranch, no walk-ins)",
    walkInFriendly: false,
    priceLabel: "$45 or $75 Pondside Flight",
    tastingFeeNum: 45,
    waiverRule: "Waived with 3-bottle purchase; Lakeside Bottle Service also available ($50 deposit)",
    bottleRange: "$65–$100",
    foundersAndTeam: "Owner, Farmer & Winemaker Noah Rowles (also co-owns Plenty on Bell!) · GM & Advanced Sommelier Cameron Porter · Vine Steward Tino Cervantes",
    groundsAndVibe: "Idyllic 250-acre working oak ranch where tastings happen outdoors at \"The Shack on Mission Pond\"—a rustic redwood lakeside cabana overlooking rolling vines and dovecotes. Outside picnics welcome!",
    historyAndFarming: "Home to the famed 1989–1990 own-rooted Thompson Vineyard (only the 3rd Syrah planting in SB County, tended by 3 generations of the Cervantes family). Noah Rowles bought the ranch in 2014 and co-wrote the 2020 Alisos Canyon AVA petition. 100% estate, regenerative organic, native-yeast spontaneous fermentations.",
    varietals: ["Syrah", "Grenache", "Mourvèdre", "Petite Sirah", "Chardonnay", "Viognier"],
    signatureItems: [
      {
        name: "Estate Alisos Canyon Syrah",
        price: 68,
        note: "Own-rooted Estrella clone savory blackberry & olive"
      },
      {
        name: "Noumenon Barrel-Select Syrah",
        price: 100,
        note: "95-pt flagship collector Syrah"
      },
      {
        name: "Redtail or Mantle Rhône Blend",
        price: 65,
        note: "Sequentially co-fermented medium-bodied elegance"
      },
      {
        name: "Underwing Estate Chardonnay",
        price: 70,
        note: "1990 own-rooted Wente clone sur-lie richness"
      }
    ],
    proTips: "Fun connection: Owners Noah & Codi Rowles also run Friday night's dinner spot Plenty on Bell (where the short ribs are braised in Dovecote Syrah)! Just 8 minutes from Los Alamos.",
    wineClub: {
      summary: "6 customizable bottles 2x/yr (Spring & Fall)",
      shipmentsPerYear: 2,
      entryAnnualCost: 660,
      maxDiscountPct: 25,
      compGuests: 4,
      tiers: [
        {
          name: "Dovecote Membership (Estate / Reds / Whites)",
          bottles: "6 btls (2x/yr)",
          cost: "$270–$390 / allocation (~$45–$65/btl member pricing)",
          discountPct: 25,
          compTastings: "Comp tastings for up to 4 guests at The Shack + annual estate tour for 2",
          perks: "Allocation-only estate wines, culinary gift + pairing recipe in every box & on-call sommelier"
        }
      ],
      clubUrl: "https://dovecotewine.com/club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://dovecotewine.com/"
      },
      {
        label: "Pondside Tastings",
        url: "https://dovecotewine.com/taste/"
      },
      {
        label: "Wine Club",
        url: "https://dovecotewine.com/club/"
      }
    ]
  },
  {
    id: "spear-vineyards",
    name: "Spear Vineyards & Winery",
    category: "estate-winery",
    categoryLabel: "Bonus Estate Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Hwy 246 Corridor",
    slotOrder: 12,
    town: "Sta. Rita Hills / Lompoc",
    ava: "Sta. Rita Hills AVA",
    hubId: "sta_rita_hills",
    address: "6700 E Hwy 246, Lompoc, CA 93436",
    phone: "(805) 737-1829",
    hours: "Thu–Mon 10:00 AM–5:00 PM (Closed Tue–Wed; 21+ only)",
    reservationPolicy: "Itinerary notes casual drop-in, though Tock/website currently requests advance appointments (21+ only)—quick Tock check recommended!",
    walkInFriendly: false,
    priceLabel: "$40 Tasting / $80 Tour",
    tastingFeeNum: 40,
    waiverRule: "$40 tasting waived with 3-bottle purchase",
    bottleRange: "$45–$75",
    foundersAndTeam: "Founder & Vigneron Ofer Shepher · Winemaker Sonja Magdevski (joined 2022)",
    groundsAndVibe: "Airy contemporary glass-and-wood tasting barn built on the exact footprint and roofline of a historic 1920s dairy barn, framed by a string-lit patio overlooking steep 900-ft Sta. Rita Hills vines.",
    historyAndFarming: "UC Davis alum Ofer Shepher (\"Spear\" is the English rendering of Shepher) planted this 40-acre CCOF-certified organic, herbicide-free hillside estate in 2014 alongside the 1997 own-rooted pure-sand Gnesa Vineyard.",
    varietals: ["Pinot Noir", "Chardonnay", "Syrah", "Grüner Veltliner", "Grenache"],
    signatureItems: [
      {
        name: "Estate Sta. Rita Hills Pinot Noir",
        price: 65,
        note: "7-clone organic hillside blend (Pommard, Swan, 943)"
      },
      {
        name: "Gnesa Vineyard Own-Rooted Stainless Chardonnay",
        price: 50,
        note: "1997 pure-sand ungrafted vines, electric & unoaked"
      },
      {
        name: "Estate Grüner Veltliner",
        price: 45,
        note: "Rare Sta. Rita Hills organic Austrian white"
      },
      {
        name: "Estate Cool-Climate Syrah",
        price: 60,
        note: "Alban & 470 clones, dark violet & cracked pepper"
      }
    ],
    proTips: "Strictly 21+ (except infants under 1 yr in arms/stroller); pack-in/pack-out patio picnics and leashed dogs welcome.",
    wineClub: {
      summary: "2 shipments/yr (Spring & Fall)",
      shipmentsPerYear: 2,
      entryAnnualCost: 600,
      maxDiscountPct: 20,
      compGuests: 2,
      tiers: [
        {
          name: "6-Bottle Organic Club",
          bottles: "6 btls (2x/yr)",
          cost: "~$280–$340 / ship",
          discountPct: 15,
          compTastings: "Complimentary tastings for 2 guests",
          perks: "15% off organic estate releases"
        },
        {
          name: "12-Bottle Organic Club",
          bottles: "12 btls (2x/yr)",
          cost: "~$520–$650 / ship",
          discountPct: 20,
          compTastings: "Complimentary tastings for 2+ guests",
          perks: "20% off all wines & library access"
        }
      ],
      clubUrl: "https://www.spearwinery.com/wine-club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://www.spearwinery.com/"
      },
      {
        label: "Visit & Tock",
        url: "https://www.spearwinery.com/visit-us/"
      },
      {
        label: "Wine Club",
        url: "https://www.spearwinery.com/wine-club/"
      }
    ]
  },
  {
    id: "andrew-murray",
    name: "Andrew Murray Vineyards",
    category: "estate-winery",
    categoryLabel: "Bonus Estate Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Walk-Ins Welcome",
    slotOrder: 13,
    town: "Los Olivos",
    ava: "Santa Ynez Valley / Foxen Canyon",
    hubId: "foxen_alisos",
    address: "5249 Foxen Canyon Rd, Los Olivos, CA 93441",
    phone: "(805) 686-9604",
    hours: "Daily 10:30 AM–5:30 PM",
    reservationPolicy: "Walk-ins welcome; reservations recommended on holiday weekends",
    walkInFriendly: true,
    priceLabel: "~$30 Estate Flight",
    tastingFeeNum: 30,
    waiverRule: "Tasting fee waived with 2-bottle purchase!",
    bottleRange: "$25–$100 ($40 dessert 375ml)",
    foundersAndTeam: "Founder & Winemaker Andrew Murray (also proprietor of E11even Wines & iconic Central Coast label Qupé)",
    groundsAndVibe: "Sun-drenched modern tasting room and expansive vineyard terrace tucked along the iconic Foxen Canyon Wine Trail, famously featured in the 2004 film Sideways. Kid- and dog-friendly.",
    historyAndFarming: "After falling for Rhône wines in France and interning in Australia at age 18, Andrew Murray traded UC Berkeley for UC Davis Enology and founded AMV in 1990—becoming one of California's defining Syrah masters across SIP Certified Curtis Estate slopes.",
    varietals: ["Syrah", "Grenache", "Mourvèdre", "Viognier", "Roussanne"],
    signatureItems: [
      {
        name: "Tous les Jours Syrah",
        price: 25,
        note: "14-year streak of 90+ pts; plush black cherry & white pepper value icon"
      },
      {
        name: "Roasted Slope Vineyard Syrah",
        price: 55,
        note: "Côte-Rôtie style co-fermented with Viognier"
      },
      {
        name: "Espérance GSM Blend",
        price: 42,
        note: "Silky Southern Rhône Grenache, Syrah & Mourvèdre"
      },
      {
        name: "Estate Grown Syrah",
        price: 48,
        note: "Brooding dark fruit, black tea & savory herbs"
      },
      {
        name: "Enchanté White Rhône Blend",
        price: 34,
        note: "Aromatic Roussanne, Marsanne & Viognier"
      }
    ],
    proTips: "Membership perks work BOTH here on Foxen Canyon Road AND at E11even Wines right on Grand Avenue in Los Olivos!",
    wineClub: {
      summary: "3 shipments/yr (Feb, May, Oct) or 2x/yr for Case",
      shipmentsPerYear: 3,
      entryAnnualCost: 360,
      maxDiscountPct: 25,
      compGuests: 4,
      tiers: [
        {
          name: "Estate 3-Bottle Club",
          bottles: "3 btls (3x/yr)",
          cost: "~$120 / ship",
          discountPct: 20,
          compTastings: "Comp tastings for 4 at Estate & E11even",
          perks: "20% off AMV & merch"
        },
        {
          name: "Reserve 6-Bottle Club",
          bottles: "6 btls (3x/yr)",
          cost: "~$220 / ship",
          discountPct: 25,
          compTastings: "Comp tastings for 4 at Estate & E11even",
          perks: "25% off wines & merch"
        },
        {
          name: "Select 12-Bottle Club",
          bottles: "12 btls (2x/yr, Feb & Oct)",
          cost: "$360+ min / ship",
          discountPct: 25,
          compTastings: "Comp tastings for 4 at Estate & E11even",
          perks: "25% off + inclusive free shipping on all orders"
        }
      ],
      clubUrl: "https://www.andrewmurrayvineyards.com/wine-club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://www.andrewmurrayvineyards.com/"
      },
      {
        label: "Wine Club",
        url: "https://www.andrewmurrayvineyards.com/wine-club/"
      }
    ]
  },
  {
    id: "peake-ranch",
    name: "Peake Ranch Winery",
    category: "estate-winery",
    categoryLabel: "Bonus Estate Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Zach's Favorite Patio",
    slotOrder: 14,
    town: "Sta. Rita Hills / Lompoc",
    ava: "Sta. Rita Hills AVA (Buellton / Santa Rosa Rd)",
    hubId: "sta_rita_hills",
    address: "7290 Santa Rosa Rd, Buellton, CA 93427",
    phone: "(805) 688-7093",
    hours: "Daily 11:00 AM–5:00 PM",
    reservationPolicy: "Reservations recommended; walk-ins accommodated as space allows",
    walkInFriendly: true,
    priceLabel: "$50 Classic / $80 Legacy Flight",
    tastingFeeNum: 50,
    waiverRule: "4 complimentary tastings per visit for VI & XII Club members",
    bottleRange: "$40–$75+",
    foundersAndTeam: "Founders John & Gillian Wagner · Viticulturist Michael Anderson (30-yr UC Davis Oakville Station mgr) · Consulting Enologist Dr. Maria Nikolantonaki (Univ. of Burgundy) · Asst. Winemaker Masatoshi Hara · Rita the Vineyard Dog",
    groundsAndVibe: "Zach's favorite patio in the valley! Sleek indoor lounge opening onto a sweeping lawn and shaded terrace along scenic Santa Rosa Road, framed by steep Sta. Rita Hills vineyards.",
    historyAndFarming: "Planted on historic 19th-century ranchland with precision UC Davis & Dijon scientific viticulture—producing estate bottlings alongside fruit from legendary neighboring Sanford & Benedict (1971) and John Sebastiano vineyards.",
    varietals: ["Pinot Noir", "Chardonnay", "Syrah", "Grenache"],
    signatureItems: [
      {
        name: "Sta. Rita Hills Pinot Noir",
        price: 50,
        note: " vibrant red cherry, baking spice & silky coastal acidity"
      },
      {
        name: "Peake Ranch Vineyard Pinot Noir",
        price: 75,
        note: "Flagship estate block selection"
      },
      {
        name: "Sanford & Benedict Vineyard Chardonnay",
        price: 65,
        note: "Historic Sta. Rita Hills lemon curd & wet stone"
      },
      {
        name: "John Sebastiano Vineyard Pinot Noir / Syrah",
        price: 75,
        note: "Wind-swept eastern SRH intensity"
      }
    ],
    proTips: "Heads-up for drivers: Google Maps sometimes drops the pin ~500 yards past the driveway on Santa Rosa Road—watch closely for the Peake Ranch entrance sign!",
    wineClub: {
      summary: "2 customizable shipments/yr (Spring & Fall)",
      shipmentsPerYear: 2,
      entryAnnualCost: 600,
      maxDiscountPct: 20,
      compGuests: 4,
      tiers: [
        {
          name: "Club VI (6 Btls)",
          bottles: "6 btls (2x/yr)",
          cost: "$240–$450 / ship",
          discountPct: 15,
          compTastings: "4 complimentary tastings per visit",
          perks: "15% off shipment wine + $20 flat shipping"
        },
        {
          name: "Club XII (12 Btls)",
          bottles: "12 btls (2x/yr)",
          cost: "$480–$900 / ship",
          discountPct: 20,
          compTastings: "4 complimentary tastings per visit",
          perks: "20% off shipment wine + free shipping included"
        }
      ],
      clubUrl: "https://www.peakeranch.com/membership/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://www.peakeranch.com/"
      },
      {
        label: "Our Team",
        url: "https://www.peakeranch.com/who-we-are/"
      },
      {
        label: "Membership",
        url: "https://www.peakeranch.com/membership/"
      }
    ]
  },
  {
    id: "melville",
    name: "Melville Vineyards & Winery",
    category: "estate-winery",
    categoryLabel: "Bonus Estate Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Zach's #1 Winery · Walk-In",
    slotOrder: 15,
    town: "Sta. Rita Hills / Lompoc",
    ava: "Sta. Rita Hills AVA",
    hubId: "sta_rita_hills",
    address: "5185 E Hwy 246, Lompoc, CA 93436",
    phone: "(805) 735-7030",
    hours: "Sun–Thu 11:00 AM–4:00 PM; Fri–Sat 11:00 AM–5:00 PM",
    reservationPolicy: "No reservation needed for lawn/patio flights; reservations available via Tock",
    walkInFriendly: true,
    priceLabel: "$35 Estate Flight",
    tastingFeeNum: 35,
    waiverRule: "$35 flight waived with 3-bottle purchase or Club membership",
    bottleRange: "$38–$98",
    foundersAndTeam: "Founder Ron Melville (planted 1996) · Lead Winegrower Chad Melville",
    groundsAndVibe: "Zach's favorite winery! Sun-drenched Mediterranean-style Tuscan villa surrounded by 120 acres of estate vines and expansive picnic lawns right off Highway 246.",
    historyAndFarming: "Sonoma veteran Ron Melville gambled early on the frigid western Hwy 246 corridor in 1996 (with founding winemaker Greg Brewer before Chad Melville took the helm). 100% estate-grown with our own hands, whole-cluster and neutral-oak driven across 16 Pinot Noir clones and 9 Syrah clones.",
    varietals: ["Pinot Noir", "Chardonnay", "Syrah"],
    signatureItems: [
      {
        name: "Estate Sta. Rita Hills Pinot Noir",
        price: 46,
        note: "Benchmark value SRH Pinot: wild strawberry, blood orange & forest floor"
      },
      {
        name: "Estate Sta. Rita Hills Chardonnay",
        price: 40,
        note: "Crisp saline orchard fruit, zero buttery heaviness"
      },
      {
        name: "Estate Sta. Rita Hills Syrah / Donna's Block",
        price: 48,
        note: "Cold-climate cracked black pepper, smoked meat & violet"
      },
      {
        name: "Sandy's / Anna's / Block M Pinot Noir",
        price: 76,
        note: "Single-soil micro-block estate collector bottlings"
      }
    ],
    proTips: "Pairs effortlessly as a 2-for-1 stop with next-door neighbor Babcock Winery (literally 30 seconds between driveways on Hwy 246)!",
    wineClub: {
      summary: "3 shipments/yr across 3 tiers (9, 18, or 36 btls/yr)",
      shipmentsPerYear: 3,
      entryAnnualCost: 420,
      maxDiscountPct: 25,
      compGuests: 4,
      tiers: [
        {
          name: "3-Bottle Tier (9/yr)",
          bottles: "3 btls (3x/yr)",
          cost: "~$130–$170 / ship",
          discountPct: 15,
          compTastings: "2 complimentary tastings/month",
          perks: "15% off estate & block-designate releases"
        },
        {
          name: "6-Bottle Tier (18/yr)",
          bottles: "6 btls (3x/yr)",
          cost: "~$250–$330 / ship",
          discountPct: 20,
          compTastings: "4 complimentary tastings/month",
          perks: "20% off all wines & member block access"
        },
        {
          name: "12-Bottle Tier (36/yr)",
          bottles: "12 btls (3x/yr)",
          cost: "~$470–$620 / ship",
          discountPct: 25,
          compTastings: "Up to 8 complimentary tastings/month",
          perks: "25% off + library & large-format access"
        }
      ],
      clubUrl: "https://www.exploretock.com/melvillewinery/faq"
    },
    links: [
      {
        label: "Official Site",
        url: "http://melvillewinery.com/"
      },
      {
        label: "Estate Pinot Info",
        url: "https://www.melvillevineyards.com/product/2025-estate-pinot-noir-sta-rita-hills/"
      },
      {
        label: "Tock & FAQ",
        url: "https://www.exploretock.com/melvillewinery/faq"
      }
    ]
  },
  {
    id: "babcock",
    name: "Babcock Winery & Vineyards",
    category: "estate-winery",
    categoryLabel: "Bonus Estate Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Next to Melville · Walk-In",
    slotOrder: 16,
    town: "Sta. Rita Hills / Lompoc",
    ava: "Sta. Rita Hills AVA",
    hubId: "sta_rita_hills",
    address: "5175 E Hwy 246, Lompoc, CA 93436",
    phone: "(805) 736-1455",
    hours: "Sun–Thu 11:00 AM–5:00 PM; Fri–Sat 11:00 AM–5:30 PM",
    reservationPolicy: "No reservation needed for groups of 7 or fewer!",
    walkInFriendly: true,
    priceLabel: "$24 or $34 Tasting Flights",
    tastingFeeNum: 24,
    waiverRule: "Complimentary tastings & special daily glass pricing for Club members",
    bottleRange: "$20–$95 (up to $120 lounge)",
    foundersAndTeam: "Pioneering Winemaker Bryan Babcock · Creative Director Lisa Babcock (Soulstruck Vintage) · Label Artist Chloe Babcock",
    groundsAndVibe: "Part world-class winery, part 5,000-sq-ft mid-century vintage market (\"Soulstruck Vintage\"), vinyl record lounge, and 70s/80s rock-and-roll hangout surrounded by nearly 1,000 newly planted oak trees.",
    historyAndFarming: "Founded in 1978 by dentist/restaurateur Walter & Mona Babcock; Bryan left UC Davis grad school in 1984 to crush Gewürztraminer and later led the 2001 petition establishing the Sta. Rita Hills AVA. Today Bryan pioneers \"Agristhetics\" & \"Integrated Nature\" alongside micro-block sourcing across the county.",
    varietals: ["Pinot Noir", "Chardonnay", "Sauvignon Blanc", "Syrah", "Cabernet Sauvignon"],
    signatureItems: [
      {
        name: "Terroir Extraordinaire Single-Block Pinot Noir",
        price: 65,
        note: "Bryan's sublime Sta. Rita Hills micro-block selections"
      },
      {
        name: "Rita's Earth Pinot Noir / Chardonnay",
        price: 38,
        note: "Approachable, expressive SRH classics"
      },
      {
        name: "Top Cream / Ocean-View Chardonnay",
        price: 52,
        note: "Layered citrus, brioche & coastal minerality"
      },
      {
        name: "Late Harvest & Port-Style Dessert Wines",
        price: 45,
        note: "Rare sweet & fortified treats highlighted in your itinerary!"
      }
    ],
    proTips: "Leave 20 extra minutes just to browse Lisa's curated vintage jackets, vinyl records, and retro decor vignettes!",
    wineClub: {
      summary: "4 shipments/yr (~$145–$185/ship) with 20%–25% off wine, food & vintage merch!",
      shipmentsPerYear: 4,
      entryAnnualCost: 580,
      maxDiscountPct: 25,
      compGuests: 2,
      tiers: [
        {
          name: "Red Central",
          bottles: "2–4 red btls (4x/yr)",
          cost: "~$145 / ship",
          discountPct: 25,
          compTastings: "Complimentary tastings + daily glass deals",
          perks: "25% off second-label wines, charcuterie & merch; 20% off Single Vineyard"
        },
        {
          name: "Terroir Extraordinaire",
          bottles: "2–4 single-block btls (4x/yr)",
          cost: "~$180 / ship",
          discountPct: 25,
          compTastings: "Complimentary tastings + daily glass deals",
          perks: "Crème de la crème single-vineyard releases + 20%–25% off"
        },
        {
          name: "Expanding Universe",
          bottles: "4–6 btls (4x/yr)",
          cost: "~$185 / ship",
          discountPct: 25,
          compTastings: "Complimentary tastings + free case shipping",
          perks: "25% off ALL wines (including Single Vineyard & Library), food & merch"
        }
      ],
      clubUrl: "https://www.babcockwinery.com/wine-club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://www.babcockwinery.com/"
      },
      {
        label: "Our Story",
        url: "https://www.babcockwinery.com/about/"
      },
      {
        label: "Wine Club",
        url: "https://www.babcockwinery.com/wine-club/"
      }
    ]
  },
  {
    id: "dragonette",
    name: "Dragonette Cellars",
    category: "los-olivos-winery",
    categoryLabel: "Los Olivos Walkable Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Sat Free Window",
    slotOrder: 20,
    town: "Los Olivos",
    ava: "Los Olivos Walkable (SRH & Happy Canyon fruit)",
    hubId: "los_olivos",
    address: "2445 Alamo Pintado Ave, Ste 103, Los Olivos, CA 93441",
    phone: "(805) 693-0077",
    hours: "Daily 11:00 AM–5:00 PM",
    reservationPolicy: "Walk-ins welcome as space permits; Tock reservations recommended ($50 \"The Study\" is appt-only)",
    walkInFriendly: true,
    priceLabel: "$30 Flight / $50 Study",
    tastingFeeNum: 30,
    waiverRule: "Free Tasting Room flights for 4–6 guests for Club members",
    bottleRange: "$40–$150",
    foundersAndTeam: "Brothers John & Steve Dragonette + Winemaker Brandon Sparks-Gillis",
    groundsAndVibe: "Half a block off the Los Olivos flagpole with a modern bar, dog-friendly sunny patio, and next-door private terroir room \"The Study\" displaying diatomaceous earth rocks.",
    historyAndFarming: "Founded in 2005 after the trio worked together at an LA wine shop. They contract strictly by the acre (never by the ton) across premier vineyards like Radian, Bentrock, Sanford & Benedict, and Grassini, fermenting with native yeasts and bottling unfined/unfiltered.",
    varietals: ["Sauvignon Blanc", "Pinot Noir", "Chardonnay", "Syrah", "Grenache"],
    signatureItems: [
      {
        name: "Happy Canyon Sauvignon Blanc",
        price: 40,
        note: "Barrel-kissed Meyer lemon, guava & crystalline minerality"
      },
      {
        name: "Grassini or Grimm's Bluff Sauvignon Blanc",
        price: 60,
        note: "Single-vineyard serious age-worthy Sauv Blanc"
      },
      {
        name: "Radian or Sanford & Benedict Pinot Noir",
        price: 85,
        note: "Wind-sculpted Sta. Rita Hills complexity"
      },
      {
        name: "MJM Syrah",
        price: 95,
        note: "Flagship Syrah named for the founders' wives"
      }
    ],
    proTips: "Right around the corner from Horizon Cellars and Story of Soil—arguably the top Sauvignon Blanc & Pinot benchmark in downtown Los Olivos.",
    wineClub: {
      summary: "3 customizable shipments/yr (Winter, Spring, Fall; Classic, Red, or Pinot)",
      shipmentsPerYear: 3,
      entryAnnualCost: 480,
      maxDiscountPct: 20,
      compGuests: 4,
      tiers: [
        {
          name: "3 Bottles Club",
          bottles: "3 btls (3x/yr)",
          cost: "~$135–$240+ / ship",
          discountPct: 10,
          compTastings: "Free Los Olivos flights for up to 4 ($120 value)",
          perks: "10% off + $20 Study tastings"
        },
        {
          name: "6 Bottles Club",
          bottles: "6 btls (3x/yr)",
          cost: "~$255–$450+ / ship",
          discountPct: 15,
          compTastings: "Free Los Olivos flights for up to 4",
          perks: "15% off + Blending Seminar invites"
        },
        {
          name: "Case Club (12 Btls)",
          bottles: "12 btls (3x/yr)",
          cost: "~$480–$860+ / ship",
          discountPct: 20,
          compTastings: "Free Los Olivos flights for up to 6",
          perks: "20% off + top Black Label allocations"
        }
      ],
      clubUrl: "https://dragonettecellars.com/wine-club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://dragonettecellars.com/"
      },
      {
        label: "Visit & Tock",
        url: "https://dragonettecellars.com/visit-us/"
      },
      {
        label: "Wine Club",
        url: "https://dragonettecellars.com/wine-club/"
      }
    ]
  },
  {
    id: "holus-bolus",
    name: "Holus Bolus & The Joy Fantastic",
    category: "los-olivos-winery",
    categoryLabel: "Los Olivos Walkable Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Sat Free Window",
    slotOrder: 21,
    town: "Los Olivos",
    ava: "Los Olivos Walkable (Organic SRH Estate)",
    hubId: "los_olivos",
    address: "2902 San Marcos Ave, Ste B, Los Olivos, CA 93441",
    phone: "(805) 637-1005",
    hours: "Daily 12:00 PM–5:00 PM",
    reservationPolicy: "Walk-ins welcome as space permits; 30-min slots online",
    walkInFriendly: true,
    priceLabel: "~$20–$25 Flight",
    tastingFeeNum: 25,
    waiverRule: "Typically waived with bottle purchase; free for Club members",
    bottleRange: "$25–$85",
    foundersAndTeam: "Husband-and-wife winemakers Peter Hunken (Piedrasassi co-founder / Stolpman alum) & Amy Christine, MW (one of ~419 Masters of Wine worldwide!)",
    groundsAndVibe: "Zero-pretense, witty San Marcos Ave room (right next door to Lucky Penny Pizza and steps from Story of Soil!) with playful art labels and pups Joey Coco & Birdie.",
    historyAndFarming: "Making wine together since 2003 under Black Sheep Finds, they planted their 5-acre organic western Sta. Rita Hills estate \"The Joy Fantastic\" in 2014 (farmed with essential citrus/cinnamon oils and zero synthetics). Moderate ~13%–13.9% ABV European-proportioned wines.",
    varietals: ["Syrah", "Pinot Noir", "Chardonnay", "Roussanne", "Gamay", "Grenache"],
    signatureItems: [
      {
        name: "The Joy Fantastic Estate Pinot Noir",
        price: 62,
        note: "Organic diatomaceous-earth Sta. Rita Hills purity"
      },
      {
        name: "Franc de Pied Own-Rooted Syrah (John Sebastiano)",
        price: 50,
        note: "25% whole-cluster ungrafted savory Syrah"
      },
      {
        name: "Bien Nacido Vineyard Roussanne",
        price: 40,
        note: "Textural beeswax, pear & brisk acidity"
      },
      {
        name: "Hocus Pocus Syrah / WineSlut Orange or Rosé",
        price: 25,
        note: "Irreverent, delicious everyday crowd-pleasers"
      }
    ],
    proTips: "Right next door to Lucky Penny Pizza at 2902 San Marcos Ave and two doors down from your 3 PM Story of Soil booking!",
    wineClub: {
      summary: "2 customizable shipments/yr (Spring & Fall)",
      shipmentsPerYear: 2,
      entryAnnualCost: 493,
      maxDiscountPct: 15,
      compGuests: 2,
      tiers: [
        {
          name: "6 Bottle Club",
          bottles: "6 btls (2x/yr)",
          cost: "~$246.50 / ship ($290 value)",
          discountPct: 15,
          compTastings: "Complimentary Los Olivos tastings",
          perks: "15% off all wines + $30 private Lompoc barrel tastings"
        },
        {
          name: "12 Bottle Club",
          bottles: "12 btls (2x/yr)",
          cost: "~$493 / ship ($580 value)",
          discountPct: 15,
          compTastings: "Complimentary Los Olivos tastings",
          perks: "15% off all wines + priority pre-releases"
        }
      ],
      clubUrl: "https://holusboluswine.com/club"
    },
    links: [
      {
        label: "Official Site",
        url: "https://holusboluswine.com/"
      },
      {
        label: "Reservations",
        url: "https://holusboluswine.com/reservation"
      },
      {
        label: "Wine Club",
        url: "https://holusboluswine.com/club"
      }
    ]
  },
  {
    id: "brewer-clifton",
    name: "Brewer-Clifton (By Greg Brewer)",
    category: "los-olivos-winery",
    categoryLabel: "Los Olivos Walkable Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Sat Free Window",
    slotOrder: 22,
    town: "Los Olivos",
    ava: "Los Olivos Walkable (60-Acre SRH Estate)",
    hubId: "los_olivos",
    address: "2367 Alamo Pintado Ave, Los Olivos, CA 93441",
    phone: "(805) 866-6080",
    hours: "Wed–Sun 10:00 AM–5:00 PM (Closed Mon–Tue)",
    reservationPolicy: "Walk-ins welcome; appointments preferred",
    walkInFriendly: true,
    priceLabel: "$25 Dialects / $35 Signature Flight",
    tastingFeeNum: 25,
    waiverRule: "Complimentary flights for Club members",
    bottleRange: "$27–$145",
    foundersAndTeam: "Founder & Winemaker Greg Brewer (2020 Wine Enthusiast Winemaker of the Year & 2026 SRH Vintner of the Year)",
    groundsAndVibe: "Serene white Victorian clapboard cottage framed by twin palm trees and a white picket fence along Alamo Pintado Ave.",
    historyAndFarming: "Former UCSB French instructor Greg Brewer co-founded Brewer-Clifton in 1996, helped map the Sta. Rita Hills AVA in 2001, and practices \"monastic subtraction\": 100% neutral barrels (zero new oak) and whole-cluster Pinot Noir across 4 estate vineyards (3D, Machado, Hapgood, Perilune), plus sister steel-aged label Diatom.",
    varietals: ["Pinot Noir", "Chardonnay", "Syrah", "Sparkling"],
    signatureItems: [
      {
        name: "Sta. Rita Hills Chardonnay",
        price: 45,
        note: "Signature lemon blossom, kiwi & saline chalk"
      },
      {
        name: "Sta. Rita Hills Pinot Noir",
        price: 50,
        note: "Whole-cluster rose stem, pomegranate & black tea"
      },
      {
        name: "3D or Machado Single-Vineyard Pinot Noir",
        price: 85,
        note: "Collector single-ranch Sta. Rita Hills icons"
      },
      {
        name: "Diatom Unoaked Chardonnay",
        price: 27,
        note: "100% stainless-steel pure ocean electricity"
      }
    ],
    proTips: "Opens at 10:00 AM Saturday if early risers want a crisp Chardonnay warm-up before 11 AM Horizon Cellars!",
    wineClub: {
      summary: "3 customizable shipments/yr (Winter, Spring, Fall)",
      shipmentsPerYear: 3,
      entryAnnualCost: 560,
      maxDiscountPct: 20,
      compGuests: 2,
      tiers: [
        {
          name: "4-Bottle Member",
          bottles: "4 btls (3x/yr)",
          cost: "~$160–$305 / ship",
          discountPct: 10,
          compTastings: "Complimentary Los Olivos tastings",
          perks: "10% off across Brewer-Clifton, Diatom & Ex Post Facto"
        },
        {
          name: "6-Bottle Member",
          bottles: "6 btls (3x/yr)",
          cost: "~$230–$435 / ship",
          discountPct: 15,
          compTastings: "Complimentary Los Olivos tastings",
          perks: "15% off + $20 flat-rate shipping"
        },
        {
          name: "12-Bottle Member",
          bottles: "12 btls (3x/yr)",
          cost: "~$430–$815 / ship",
          discountPct: 20,
          compTastings: "Complimentary Los Olivos tastings",
          perks: "20% off + complimentary shipping included"
        }
      ],
      clubUrl: "https://www.bygregbrewer.com/wine-club.html"
    },
    links: [
      {
        label: "Official Site",
        url: "https://www.bygregbrewer.com/"
      },
      {
        label: "Visit Los Olivos",
        url: "https://www.bygregbrewer.com/visit.html"
      },
      {
        label: "Wine Club",
        url: "https://www.bygregbrewer.com/wine-club.html"
      }
    ]
  },
  {
    id: "e11even",
    name: "E11even Wines (by Andrew Murray)",
    category: "los-olivos-winery",
    categoryLabel: "Los Olivos Walkable Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Across from Horizon Cellars",
    slotOrder: 23,
    town: "Los Olivos",
    ava: "Los Olivos District AVA",
    hubId: "los_olivos",
    address: "2901 Grand Ave, Los Olivos, CA 93441",
    phone: "(805) 693-9644",
    hours: "Daily 11:00 AM–5:00 PM",
    reservationPolicy: "Walk-ins welcome; casual porch & bar seating",
    walkInFriendly: true,
    priceLabel: "~$25–$30 Playlist Flight",
    tastingFeeNum: 25,
    waiverRule: "Comp tastings for 4 guests for Fan Club & AMV members",
    bottleRange: "$30–$42",
    foundersAndTeam: "Founder & Winemaker Andrew Murray",
    groundsAndVibe: "Classic-rock \"amps turned up to 11\" lounge inspired by Spinal Tap & a vintage Led Zeppelin ticket—featuring concert \"Playlist\" menus and plush couches on the covered Grand Ave porch right across from Horizon Cellars.",
    historyAndFarming: "Created by Rhône specialist Andrew Murray as a dedicated showcase for his SIP Certified sustainable non-Rhône estate blocks (Cabernet Franc, Petit Verdot, Chenin Blanc, Sauvignon Blanc) aged 18 months in French oak.",
    varietals: ["Cabernet Franc", "Petit Verdot", "Petite Sirah", "Sauvignon Blanc", "Chenin Blanc"],
    signatureItems: [
      {
        name: "2023 E11even Estate Cabernet Franc",
        price: 42,
        note: "Uplifted gravel-bench summer plum, lilac & crushed gravel"
      },
      {
        name: "2023 E11even Petit Verdot",
        price: 40,
        note: "Velvety dark cherry, mocha & vibrant acidity"
      },
      {
        name: "2023 E11even Remix Bordeaux Blend",
        price: 40,
        note: "Crowd-pleasing estate red blend"
      },
      {
        name: "E11even Sauvignon Blanc / Chenin Blanc",
        price: 32,
        note: "Passionfruit, lemongrass & crisp citrus"
      }
    ],
    proTips: "Literally across the street from Horizon Cellars (2890A vs. 2901 Grand Ave) and next door to PANINO!",
    wineClub: {
      summary: "2 customizable shipments/yr (Mar & Sep) — mix E11even, AMV & Qupé!",
      shipmentsPerYear: 2,
      entryAnnualCost: 350,
      maxDiscountPct: 20,
      compGuests: 4,
      tiers: [
        {
          name: "E11even Fan Club (6 Btls)",
          bottles: "6 btls (2x/yr; 12/yr min)",
          cost: "$150–$200 / ship",
          discountPct: 20,
          compTastings: "Comp tastings for you + 3 guests at DTLO & Foxen Estate",
          perks: "20% off E11even & Andrew Murray wines; build to 12 btls for FREE shipping"
        }
      ],
      clubUrl: "https://www.e11even.wine/wine-club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://www.e11even.wine/"
      },
      {
        label: "Visit DTLO",
        url: "https://www.e11even.wine/visit/"
      },
      {
        label: "Fan Club",
        url: "https://www.e11even.wine/wine-club/"
      }
    ]
  },
  {
    id: "future-perfect",
    name: "Future Perfect Wine",
    category: "los-olivos-winery",
    categoryLabel: "Los Olivos Walkable Winery",
    scheduledDay: "Flexible",
    scheduledTime: "Across from Story of Soil",
    slotOrder: 24,
    town: "Los Olivos",
    ava: "Los Olivos Walkable (Multi-AVA Organic/Biodynamic)",
    hubId: "los_olivos",
    address: "2933 San Marcos Ave, Ste 101, Los Olivos, CA 93441",
    phone: "(805) 697-7162",
    hours: "Daily 11:00 AM–5:00 PM",
    reservationPolicy: "Reservations recommended (held 15 min); walk-ins accommodated as space allows",
    walkInFriendly: true,
    priceLabel: "$35 Tasting Flight",
    tastingFeeNum: 35,
    waiverRule: "Refunded/complimentary for Club members ($145 Mountaintop Diamond Sky Ranch tour also offered)",
    bottleRange: "$38–$88",
    foundersAndTeam: "Founder & Winemaker Sunny Doench Stricker (\"Sunshine\")",
    groundsAndVibe: "\"Just look for the Disco Ball!\" Joyful, sunlit, celebratory lounge right across San Marcos Ave from Story of Soil, acclaimed by Food & Wine as Los Olivos' go-to bubbles destination.",
    historyAndFarming: "Former LA actor Sunny Doench Stricker moved to a Los Olivos farm in 2017 and learned winemaking alongside mentors Jessica Gasca (Story of Soil) and Amy Christine & Peter Hunken (Holus Bolus), crafting small-batch neutral-oak wines and 3-to-4-year en tirage Méthode Champenoise sparklers.",
    varietals: ["Sparkling", "Sauvignon Blanc", "Grenache", "Pinot Noir", "Syrah", "Cabernet Sauvignon"],
    signatureItems: [
      {
        name: "2021 Prestige Blanc de Blancs (4 yrs en tirage)",
        price: 88,
        note: "Méthode Champenoise sparkling flagship"
      },
      {
        name: "2022 Sparkling Brut Rosé (3 yrs en tirage)",
        price: 78,
        note: "\"Tiny Bubbles, Tiny Troubles!\""
      },
      {
        name: "2025 \"Breakfast Wine\" Sauvi B",
        price: 38,
        note: "94-pt Somm Journal zippy Sauvignon Blanc"
      },
      {
        name: "2024 Portico Hills Los Alamos Grenache",
        price: 54,
        note: "94-pt bright red-fruited Grenache"
      },
      {
        name: "2023 Our Lady of Guadalupe SRH Pinot Noir",
        price: 64,
        note: "93-pt Wine Enthusiast women-farmed vineyard Pinot"
      }
    ],
    proTips: "Located at 2933 San Marcos Ave—literally steps across the street from your 3:00 PM Story of Soil tasting (2928 San Marcos Ave)! Perfect 2:00 PM bubbles stop.",
    wineClub: {
      summary: "2x/yr Still Wine Clubs (Feb & Sep) OR 4x/yr Bubble Club",
      shipmentsPerYear: 2,
      entryAnnualCost: 540,
      maxDiscountPct: 20,
      compGuests: 3,
      tiers: [
        {
          name: "6 Bottle Club",
          bottles: "6 btls (2x/yr, Feb & Sep)",
          cost: "~$260–$340 / ship",
          discountPct: 15,
          compTastings: "Comp tastings for member + 2 guests quarterly",
          perks: "15% off wine, 10% off merch + Diamond Sky Ranch event invites"
        },
        {
          name: "12 Bottle Club",
          bottles: "12 btls (2x/yr, Feb & Sep)",
          cost: "~$490–$650 / ship",
          discountPct: 20,
          compTastings: "Comp tastings for member + 4 guests quarterly",
          perks: "20% off all wine + Diamond Sky Ranch VIP access"
        },
        {
          name: "The Bubble Club",
          bottles: "2 sparkling btls (4x/yr)",
          cost: "~$135–$150 / quarter",
          discountPct: 15,
          compTastings: "2 comp glasses of sparkling wine every month!",
          perks: "15% off sparkling + Bubbles Bash invites at Diamond Sky Ranch"
        }
      ],
      clubUrl: "https://futureperfectwine.com/wine-club/"
    },
    links: [
      {
        label: "Official Site",
        url: "https://futureperfectwine.com/"
      },
      {
        label: "Wine Club",
        url: "https://futureperfectwine.com/wine-club/"
      },
      {
        label: "The Bubble Club",
        url: "https://futureperfectwine.com/the-bubb-club/"
      }
    ]
  }
]
