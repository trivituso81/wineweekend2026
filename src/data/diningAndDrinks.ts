import type { Venue } from '../types/trip'

export const DINING_AND_DRINK_VENUES: Venue[] = [
  {
    id: "bobs-well-bread",
    name: "Bob's Well Bread Bakery",
    category: "breakfast-lunch",
    categoryLabel: "Breakfast & Grab-and-Go",
    scheduledDay: "Fri 11/27",
    scheduledTime: "Mornings (7 AM–3 PM)",
    slotOrder: 1,
    town: "Los Alamos",
    ava: "Bell Street Home Base",
    hubId: "los_alamos",
    address: "550 Bell St, Los Alamos, CA 93440",
    phone: "(805) 344-3000",
    hours: "Thu–Mon 7:00 AM–3:00 PM (Closed Tue–Wed)",
    reservationPolicy: "Walk-in counter service + online pickup ordering (no sit-down reservations)",
    walkInFriendly: true,
    priceLabel: "$10–$20 avg item",
    tastingFeeNum: 0,
    waiverRule: "Free street & lot parking; dog-friendly sunny patio",
    bottleRange: "Pastries $4–$7 · Café plates $10–$20",
    foundersAndTeam: "Founders Bob & Jane Oswaks (est. 2014 after Bob trained at San Francisco Baking Institute)",
    groundsAndVibe: "Charming restored 1920s service station at the east end of Bell Street anchored by a custom Italian stone-deck hearth, rustic communal wood tables, and mountain-view patio.",
    historyAndFarming: "Former Sony Pictures TV marketing exec Bob Oswaks turned Los Alamos into a pilgrimage baking town with naturally leavened, slow-fermented Pain au Levain loaves and French viennoiserie.",
    varietals: [],
    signatureItems: [
      {
        name: "Egg-in-a-Jar",
        price: 13,
        note: "Iconic purple potato purée, Gruyère, poached egg, bacon lardons & baguette soldiers"
      },
      {
        name: "Caramelized Kouign-Amann & Canelés",
        price: 6,
        note: "Grab a Friday pastry box for the house before sellout!"
      },
      {
        name: "Croque Monsieur or House-Cured Reuben",
        price: 16,
        note: "Ideal Sunday grab-and-go fuel before 11 AM Grassini"
      },
      {
        name: "Avocado Tartine on Pain au Levain",
        price: 15,
        note: "Stone-deck naturally leavened sourdough"
      }
    ],
    proTips: "Weekend lines build by 8:30 AM—send an early scout Friday or Sunday morning, or place an online pickup box!",
    wineClub: null,
    links: [
      {
        label: "Official Bakery & Pre-Order",
        url: "https://www.bobswellbread.com/"
      }
    ]
  },
  {
    id: "gandolfo-market",
    name: "Gandolfo Family Market & Deli",
    category: "breakfast-lunch",
    categoryLabel: "Sat Walkable Lunch Option",
    scheduledDay: "Sat 11/28",
    scheduledTime: "12:15 PM Lunch Window",
    slotOrder: 2,
    town: "Los Olivos",
    ava: "Downtown Grand Ave",
    hubId: "los_olivos",
    address: "2948 Grand Ave, Ste A, Los Olivos, CA 93441",
    phone: "(805) 697-7183",
    hours: "Market: Sun–Thu 9 AM–6:30 PM, Fri–Sat 9 AM–8 PM (Deli 10 AM–4 PM)",
    reservationPolicy: "Walk-in deli counter, patio tables & direct delivery to Los Olivos tasting rooms!",
    walkInFriendly: true,
    priceLabel: "$10–$20 sandwiches & boxes",
    tastingFeeNum: 0,
    waiverRule: "100% walkable on Grand Ave (former R Country Market—not to be confused with Los Olivos Grocery on Hwy 154)",
    bottleRange: "Deli subs & charcuterie $12–$20",
    foundersAndTeam: "Gandolfo Family (operated by Carly Gandolfo; building family-owned since the 1980s, rebranded 2024)",
    groundsAndVibe: "Beloved small-town gourmet market, deli counter, craft beer/wine shop, and shaded patio one block north of the flagpole.",
    historyAndFarming: "Originally opened in 1978 as R Country Market; revitalized in 2024 by the local Gandolfo family whose Santa Barbara County culinary roots stretch back to the late 1800s.",
    varietals: [],
    signatureItems: [
      {
        name: "Grandpa's Grub Deli Sub",
        price: 16,
        note: "Signature stacked Italian-style market sandwich"
      },
      {
        name: "Santa Maria–Style BBQ Tri-Tip Sandwich",
        price: 17,
        note: "Central Coast red-oak tri-tip favorite"
      },
      {
        name: "Grab-and-Go Tasting Room Charcuterie Box",
        price: 18,
        note: "Can even be delivered to nearby tasting patios!"
      }
    ],
    proTips: "Great option if half the group wants deli tri-tip while others grab Lucky Penny pizza—everything is 2 minutes apart on foot.",
    wineClub: null,
    links: [
      {
        label: "Official Market Site",
        url: "https://www.gandolfofamilymarket.com/"
      }
    ]
  },
  {
    id: "lucky-penny",
    name: "Lucky Penny — Los Olivos",
    category: "breakfast-lunch",
    categoryLabel: "Sat Walkable Lunch Option",
    scheduledDay: "Sat 11/28",
    scheduledTime: "12:15 PM Lunch Window",
    slotOrder: 2,
    town: "Los Olivos",
    ava: "Downtown San Marcos Ave",
    hubId: "los_olivos",
    address: "2902 San Marcos Ave, Ste A, Los Olivos, CA 93441",
    phone: "(805) 691-8159",
    hours: "Daily 8:00 AM–8:00 PM (Breakfast, Wood-Fired Pizza & Dinner)",
    reservationPolicy: "Walk-in counter & picnic lawn (plus Toast online ordering)",
    walkInFriendly: true,
    priceLabel: "$18–$24 wood-fired pizzas",
    tastingFeeNum: 0,
    waiverRule: "Opened May 2026 in the former Corner House cottage—walkable 1/2 block off Grand Ave!",
    bottleRange: "Espresso $4–$7 · Pizzas $18–$24",
    foundersAndTeam: "Acme Hospitality · Executive Chef Jason Paluska & GM Morgan Gray",
    groundsAndVibe: "Brand-new May 2026 Santa Ynez Valley outpost of Santa Barbara's famous penny-tiled Funk Zone pizzeria, set in the charming historic Corner House cottage with sunny lawn picnic tables.",
    historyAndFarming: "Expanded north from SB's Funk Zone in spring 2026, firing 900°F Neapolitan-style blistered pies, morning Helena Avenue Bakery pastries, Frosé, McConnell's ice cream, and private-label wines with Presqu'ile & Stolpman.",
    varietals: [],
    signatureItems: [
      {
        name: "The OG Wood-Fired Pizza",
        price: 21,
        note: "House fennel sausage, San Marzano tomato & Calabrian chile"
      },
      {
        name: "The Californian Pizza",
        price: 22,
        note: "Fennel sausage, fingerling potatoes, baked egg & maple drizzle"
      },
      {
        name: "East Coast Pepperoni Pizza",
        price: 20,
        note: "Cup-and-char Ezzo pepperoni & fresh mozzarella"
      },
      {
        name: "Salted Maple Latte & McConnell's Scoops",
        price: 7,
        note: "All-day espresso & local Santa Barbara ice cream"
      }
    ],
    proTips: "Neighboring tasting rooms (like Holus Bolus next door in Suite B!) happily welcome Lucky Penny pizzas on their patios.",
    wineClub: null,
    links: [
      {
        label: "Visit SYV Listing",
        url: "https://www.visitsyv.com/member/lucky-penny-los-olivos/"
      },
      {
        label: "Toast Online Menu",
        url: "https://order.toasttab.com/online/lucky-penny-los-olivos-2902-san-marcos-ave-ste-a"
      }
    ]
  },
  {
    id: "panino",
    name: "PANINO Los Olivos",
    category: "breakfast-lunch",
    categoryLabel: "Sat Walkable Lunch Option",
    scheduledDay: "Sat 11/28",
    scheduledTime: "12:15 PM Lunch Window",
    slotOrder: 2,
    town: "Los Olivos",
    ava: "Flagpole Corner (Grand Ave)",
    hubId: "los_olivos",
    address: "2900 Grand Ave, Los Olivos, CA 93441",
    phone: "(805) 688-9304",
    hours: "Daily 10:00 AM–4:00 PM",
    reservationPolicy: "Quick walk-in counter service (white-umbrella corner patio)",
    walkInFriendly: true,
    priceLabel: "$12–$20 panini & salads",
    tastingFeeNum: 0,
    waiverRule: "Right across the street from Horizon Cellars (2890A Grand Ave)",
    bottleRange: "Sandwiches & half-combos $12–$20",
    foundersAndTeam: "Benson Family (20+ year Los Olivos flagpole cornerstone)",
    groundsAndVibe: "Bright historic corner storefront at Grand & Alamo Pintado Avenues with white-umbrella sidewalk patio tables.",
    historyAndFarming: "A beloved family-owned Santa Barbara County staple serving 20+ numbered Italian-inspired sandwiches on house focaccia, baguette, or sourdough.",
    varietals: [],
    signatureItems: [
      {
        name: "#12 Roast Chicken, Pesto, Feta & Pine Nuts",
        price: 16,
        note: "Pressed on warm rosemary focaccia"
      },
      {
        name: "#4 Roast Beef & Horseradish Cheddar",
        price: 16,
        note: "Hearty wine-tasting base layer"
      },
      {
        name: "English Stilton & Asian Pear Panino",
        price: 15,
        note: "Standout vegetarian pairing with Pinot Noir"
      }
    ],
    proTips: "Look for the white patio umbrellas (adjacent un-umbrellaed tables belong to neighboring tasting rooms); closes promptly at 4:00 PM.",
    wineClub: null,
    links: [
      {
        label: "Official PANINO Site",
        url: "https://www.eatpanino.com/"
      }
    ]
  },
  {
    id: "plenty-on-bell",
    name: "Plenty on Bell",
    category: "scheduled-dinner",
    categoryLabel: "Scheduled Fri Dinner",
    scheduledDay: "Fri 11/27",
    scheduledTime: "6:00 PM",
    slotOrder: 4,
    town: "Los Alamos",
    ava: "Bell Street Home Base",
    hubId: "los_alamos",
    address: "508 Bell St, Los Alamos, CA 93440",
    phone: "(805) 344-3020",
    hours: "Tue–Sun 8 AM–3 PM; **Friday Supper ONLY 5:30 PM–9:00 PM** (Closed Mon & Sat–Thu nights)",
    reservationPolicy: "Booked for Friday 11/27 at 6:00 PM (walkable on Bell St!)",
    walkInFriendly: false,
    priceLabel: "$20–$45 avg menu item",
    tastingFeeNum: 0,
    waiverRule: "Hyperlocal Alisos Canyon wine list ($13–$20/glass, $38–$70/btl)",
    bottleRange: "Starters $12–$16 · Entrées $22–$42",
    foundersAndTeam: "Chef Jesper Johansson · Proprietors Noah & Codi Rowles (of Dovecote Estate & Silversage farm)",
    groundsAndVibe: "Warm, candlelit 140-year-old western redwood storefront (originally the 1880s Junction Saloon) with a cozy wood-table bistro room and tree-lined patio.",
    historyAndFarming: "Supplies its scratch kitchen directly from raised beds behind the restaurant, Noah & Codi's 75-acre regenerative Alisos Canyon farm, and Codi's hand-milled wild-yeast sourdough.",
    varietals: [],
    signatureItems: [
      {
        name: "Codi's Hand-Milled Wild Sourdough & Cultured Butter",
        price: 12,
        note: "Must-order table starter"
      },
      {
        name: "Wine-Braised Beef Short Ribs",
        price: 38,
        note: "Braised in Dovecote Estate Alisos Canyon Syrah demi-glace"
      },
      {
        name: "Steak Béarnaise or Salmon alla Puttanesca",
        price: 42,
        note: "Friday Supper bistro classics"
      },
      {
        name: "Plenty Wagyu Bistro Burger w/ Raclette",
        price: 22,
        note: "1/2-lb Wagyu, melted Raclette & smoky bacon"
      }
    ],
    proTips: "Timing win: Friday is the ONLY night of the week Plenty on Bell serves dinner, and your itinerary has it locked on Friday 11/27 at 6 PM—an easy stroll home afterward!",
    wineClub: null,
    links: [
      {
        label: "Official Site",
        url: "https://plentyonbell.com/"
      },
      {
        label: "Friday Supper Menu",
        url: "https://plentyonbell.com/menu"
      }
    ]
  },
  {
    id: "nella-kitchen",
    name: "Nella Kitchen & Bar",
    category: "scheduled-dinner",
    categoryLabel: "Scheduled Sat Dinner",
    scheduledDay: "Sat 11/28",
    scheduledTime: "5:30 PM",
    slotOrder: 4,
    town: "Los Olivos",
    ava: "Fess Parker Wine Country Inn",
    hubId: "los_olivos",
    address: "2860 Grand Ave, Los Olivos, CA 93441",
    phone: "(805) 686-1359",
    hours: "Daily 11:30 AM–8:45 PM (Bar & fireplace lounge open until 10:00 PM)",
    reservationPolicy: "Booked for Saturday 11/28 at 5:30 PM (smart-casual; service animals only)",
    walkInFriendly: false,
    priceLabel: "$30–$50 avg menu item",
    tastingFeeNum: 0,
    waiverRule: "Full Italian/Central Coast cellar & bespoke cocktails by Chris Hewes",
    bottleRange: "Pinsas $24–$30 · Pastas & Mains $28–$52",
    foundersAndTeam: "Verona-born Executive Chef Luca Crestanelli (S.Y. Kitchen), Chef de Cuisine Marco Longinotti, Kathie & Mike Gordon (Toscana), & Mixologist Chris Hewes",
    groundsAndVibe: "Casual-elegant wine country dining room, glowing fireplace couch lounge, and Grand Avenue patio inside the historic Fess Parker Wine Country Inn.",
    historyAndFarming: "Opened Valentine's Day 2021 by the acclaimed S.Y. Kitchen & Brentwood Toscana partnership, famous across the valley for Roman-style \"pinsas\"—cloud-light, crisp oval flatbreads fermented from rice, soy, and durum wheat flours.",
    varietals: [],
    signatureItems: [
      {
        name: "Seasonal Black Truffle Pinsa",
        price: 32,
        note: "House signature crisp-airy Roman flatbread"
      },
      {
        name: "Bianca 2.0 or Mortadella & Pistachio Pinsa",
        price: 30,
        note: "Caramelized onion, fior di latte & Challerhocker cheese"
      },
      {
        name: "Handmade Northern Italian Pastas",
        price: 34,
        note: "Seasonal local farm ragùs & truffle pastas"
      },
      {
        name: "Chris Hewes' Custom Bar Cocktails",
        price: 18,
        note: "Playful, top-shelf seasonal mixology"
      }
    ],
    proTips: "Order 2–3 Roman pinsas for the center of the table alongside pastas—everyone raves about the featherlight soy-rice-wheat crust!",
    wineClub: null,
    links: [
      {
        label: "Official Site",
        url: "https://nellakitchen.com/"
      },
      {
        label: "Dinner & Pinsa Menu",
        url: "https://nellakitchen.com/menu"
      }
    ]
  },
  {
    id: "la-tequila",
    name: "La Tequila Mexican Restaurant",
    category: "scheduled-dinner",
    categoryLabel: "Scheduled Sun Dinner",
    scheduledDay: "Sun 11/29",
    scheduledTime: "6:00 PM",
    slotOrder: 3,
    town: "Buellton",
    ava: "Hwy 246 / US-101 Gateway",
    hubId: "buellton",
    address: "35 W Hwy 246, Buellton, CA 93427",
    phone: "(805) 697-7776",
    hours: "Mon, Wed, Thu 11 AM–8 PM; Fri–Sun 11 AM–9 PM (Closed Tue)",
    reservationPolicy: "Scheduled Sunday 11/29 at 6:00 PM (post-Claire & Zach departure)",
    walkInFriendly: true,
    priceLabel: "$18–$30 avg menu item",
    tastingFeeNum: 0,
    waiverRule: "Right beside US-101 in Buellton for an easy 15-min hop north to Los Alamos afterward",
    bottleRange: "Tacos/Enchiladas $15–$20 · Molcajete $39.50",
    foundersAndTeam: "Local family-operated Buellton Mexican favorite",
    groundsAndVibe: "Vibrant, festive, welcoming Mexican dining room & cantina bar—the ultimate palate reset after three days of Pinot and Cabernet!",
    historyAndFarming: "Known for house-made tortillas, sizzling lava-stone molcajetes, rich mole & chile verde, and fresh agave margaritas.",
    varietals: [],
    signatureItems: [
      {
        name: "Agripina's Molcajete",
        price: 39.5,
        note: "Sizzling volcanic-stone feast to share"
      },
      {
        name: "Chile La Tequila or Mole Enchiladas",
        price: 19,
        note: "Top-ordered Buellton house specialties"
      },
      {
        name: "Tacos Maya (Steak, Chorizo & Crispy Chicharrón)",
        price: 15,
        note: "Served on homemade tortillas w/ guac & pico"
      },
      {
        name: "Burrito Don Julio (Fresh Fish & Shrimp)",
        price: 15,
        note: "Chipotle-topped coastal favorite"
      }
    ],
    proTips: "If you finish Brave & Maiden around 3:30 PM and want a pre-dinner wild sour beer or 805 pint, Firestone Walker Barrelworks is 2 minutes away in Buellton!",
    wineClub: null,
    links: [
      {
        label: "Online Menu",
        url: "https://latequilabuellton.com/menu"
      },
      {
        label: "Our Story",
        url: "https://latequilabuellton.com/story"
      }
    ]
  },
  {
    id: "figueroa-mountain",
    name: "Figueroa Mountain Brewing Co. (\"The Cottage\")",
    category: "brewery",
    categoryLabel: "Brewery Taproom",
    scheduledDay: "Flexible",
    scheduledTime: "Walkable in Los Olivos",
    slotOrder: 30,
    town: "Los Olivos",
    ava: "Downtown Alamo Pintado Ave",
    hubId: "los_olivos",
    address: "2363 Alamo Pintado Ave, Los Olivos, CA 93441",
    phone: "(805) 697-7601",
    hours: "Mon–Fri 12:00 PM–8:00 PM; Sat–Sun 11:00 AM–8:00 PM",
    reservationPolicy: "Casual walk-in taproom, game room & firepit beer garden",
    walkInFriendly: true,
    priceLabel: "$8–$14 pints & flights",
    tastingFeeNum: 0,
    waiverRule: "No cover; 32oz crowlers & cans to-go",
    bottleRange: "Taster flights & pints $8–$14",
    foundersAndTeam: "Founded in the Santa Ynez Valley in 2010 by Jim & Jaime Dietenhofer",
    groundsAndVibe: "Nicknamed \"The Cottage\"—features a cozy fireplace room, game room, outdoor firepit garden, and weekend food truck right next door to Brewer-Clifton.",
    historyAndFarming: "Named after nearby Figueroa Mountain, pouring GABF medal-winning Central Coast lagers, IPAs, and taproom-only cask specialties.",
    varietals: [],
    signatureItems: [
      {
        name: "Hoppy Poppy IPA or Lizard's Mouth IIPA",
        price: 9,
        note: "Crisp hop palate cleanser between Pinot tastings"
      },
      {
        name: "Danish Red Lager & Davy Brown Ale",
        price: 9,
        note: "Malt-forward autumn valley classics"
      }
    ],
    proTips: "Stays open until 8:00 PM when surrounding Los Olivos tasting rooms close at 5:00 PM.",
    wineClub: null,
    links: [
      {
        label: "Los Olivos Taproom",
        url: "https://www.figmtnbrew.com/losolivos"
      }
    ]
  },
  {
    id: "the-other-room",
    name: "The Other Room",
    category: "brewery",
    categoryLabel: "Craft Beer & Natural Wine Bar",
    scheduledDay: "Flexible",
    scheduledTime: "Post-5 PM Los Olivos Hangout",
    slotOrder: 31,
    town: "Los Olivos",
    ava: "Downtown Alamo Pintado Ave",
    hubId: "los_olivos",
    address: "2446 Alamo Pintado Ave, Ste C, Los Olivos, CA 93441",
    phone: "Walk-in bar",
    hours: "Thu–Mon 12:30 PM–7:00 PM (Closed Tue–Wed)",
    reservationPolicy: "Walk-in bar & bottle shop",
    walkInFriendly: true,
    priceLabel: "$9–$16 pours",
    tastingFeeNum: 0,
    waiverRule: "Where local winemakers grab a cold beer after pouring wine all day!",
    bottleRange: "Drafts $8–$12 · Bottle shop $20–$60",
    foundersAndTeam: "Curated by local beverage veteran Greg Ryan",
    groundsAndVibe: "Intimate, minimalist insiders' hangout tucked off Alamo Pintado Ave with rotating California microbrew taps, crunchy beer snacks, and small-lot natural wines.",
    historyAndFarming: "Famous among SYV cellar crews for pouring cult California beers (Third Window, There Does Not Exist, Firestone Barrelworks, and annual Pliny the Younger) plus crisp low-ABV \"dad beers.\"",
    varietals: [],
    signatureItems: [
      {
        name: "Rotating California Microbrew Taps",
        price: 10,
        note: "Belgian tripels, stouts, crisp pilsners & wild sours"
      },
      {
        name: "Curated Local & Natural Wine Bottles",
        price: 15,
        note: "Drink in-house or grab a bottle for Los Alamos"
      }
    ],
    proTips: "Ideal 4:30–5:25 PM bridge spot on Saturday right between Story of Soil (ends ~4:15 PM) and Nella dinner (5:30 PM)!",
    wineClub: null,
    links: [
      {
        label: "Official Site",
        url: "https://www.theotherroomlosolivos.com/"
      }
    ]
  },
  {
    id: "firestone-walker",
    name: "Firestone Walker Taproom & Barrelworks",
    category: "brewery",
    categoryLabel: "Brewery & Wild Ale Cellar",
    scheduledDay: "Flexible",
    scheduledTime: "Sun Afternoon Option (Buellton)",
    slotOrder: 32,
    town: "Buellton",
    ava: "Buellton",
    hubId: "buellton",
    address: "620 McMurray Rd, Buellton, CA 93427",
    phone: "(805) 697-4777",
    hours: "Mon–Thu 11 AM–8 PM; Fri–Sat 11 AM–9 PM; Sun 10 AM–8 PM",
    reservationPolicy: "Walk-in only (no reservations for <25 guests)",
    walkInFriendly: true,
    priceLabel: "$9–$22 beers & gastropub fare",
    tastingFeeNum: 0,
    waiverRule: "Exclusive home of Barrelworks oak-aged wild ales!",
    bottleRange: "Flights $12–$18 · Wood-fired pub plates $15–$26",
    foundersAndTeam: "Founded 1996 in Buellton by Adam Firestone & David Walker · Brewmaster Matt Brynildson",
    groundsAndVibe: "Spacious two-story taproom restaurant alongside the cathedral-like Barrelworks oak-foeder blending warehouse.",
    historyAndFarming: "Firestone Walker actually began in wine barrels on the Firestone family vineyard before opening this original Buellton facility—still the sole home of their wine-grape and foraged-fruit wild sour ales.",
    varietals: [],
    signatureItems: [
      {
        name: "Barrelworks Oak-Aged Wild & Wine-Hybrid Ales",
        price: 12,
        note: "Poured like fine wine amongst oak barrels—rarely sold elsewhere"
      },
      {
        name: "DBA (Double Barrel Ale) & 805 Blonde",
        price: 9,
        note: "Central Coast icons"
      }
    ],
    proTips: "2 minutes from Sunday's 6 PM dinner at La Tequila—great 4:00 PM stop after Brave & Maiden.",
    wineClub: null,
    links: [
      {
        label: "Buellton Taproom & Barrelworks",
        url: "https://www.firestonewalker.com/buellton/"
      }
    ]
  },
  {
    id: "bodega-los-alamos",
    name: "Bodega Los Alamos (+ Priedite Barbecue)",
    category: "brewery",
    categoryLabel: "Natural Wine & Beer Garden",
    scheduledDay: "Flexible",
    scheduledTime: "Walkable on Bell St",
    slotOrder: 33,
    town: "Los Alamos",
    ava: "Bell Street Home Base",
    hubId: "los_alamos",
    address: "273 Bell St, Los Alamos, CA 93440",
    phone: "Walk-in garden",
    hours: "Thu–Sun 11:00 AM–6:00 PM (up to 7 PM seasonally; Priedite BBQ Thu–Sun 11 AM–4 PM till sellout)",
    reservationPolicy: "Walk-in open-air garden (no reservations)",
    walkInFriendly: true,
    priceLabel: "$12–$18 pours & BBQ",
    tastingFeeNum: 0,
    waiverRule: "Companion Hospitality open-air live-oak oasis + plant greenhouse",
    bottleRange: "Natural wines, hard-to-find ciders & rare beers",
    foundersAndTeam: "Companion Hospitality + Priedite Barbecue pitmasters in the back lot",
    groundsAndVibe: "Sun-dappled California live oaks, firepits, bocce, an idyllic plant greenhouse, and cult ranchero-style Priedite Barbecue smoking in the back lot.",
    historyAndFarming: "Curates organic/natural wines, rare farmhouse ciders, and hard-to-find craft beers right at the west end of Bell Street.",
    varietals: [],
    signatureItems: [
      {
        name: "Natural Wines, Farmhouse Ciders & Rare Beers",
        price: 14,
        note: "Enjoy beneath live oaks or around firepits"
      },
      {
        name: "Priedite Barbecue (Thu–Sun 11 AM–4 PM)",
        price: 22,
        note: "Cult Central Coast smoked brisket & Bandito smashburgers"
      }
    ],
    proTips: "Walkable from anywhere in Los Alamos—perfect casual Friday or Sunday late-afternoon firepit hang.",
    wineClub: null,
    links: [
      {
        label: "Bodega Los Alamos",
        url: "https://www.bodegalosalamos.com/about"
      }
    ]
  },
  {
    id: "pico-los-alamos",
    name: "Pico Los Alamos (+ Lumen Wines)",
    category: "cocktail-bar",
    categoryLabel: "Cocktail Bar & Wine Lounge",
    scheduledDay: "Flexible",
    scheduledTime: "Nightcap on Bell St (till 9 PM)",
    slotOrder: 40,
    town: "Los Alamos",
    ava: "Bell Street Home Base",
    hubId: "los_alamos",
    address: "458 Bell St, Los Alamos, CA 93440",
    phone: "(805) 344-1122",
    hours: "Wed–Sun 3:00 PM–9:00 PM; Tue 5:00 PM–9:00 PM (Closed Mon)",
    reservationPolicy: "Walk-in bar/garden drinks or dinner reservations",
    walkInFriendly: true,
    priceLabel: "$16–$20 craft cocktails",
    tastingFeeNum: 0,
    waiverRule: "Also houses Will Henry's acclaimed Lumen Wines lounge!",
    bottleRange: "Artisan cocktails $16–$20 · Lumen wines $36–$65",
    foundersAndTeam: "Co-owner Will Henry (Lumen Wines, with Lane Tanner) · Mixologist Maria Camarena",
    groundsAndVibe: "Housed inside the historic 1880 Los Alamos General Store with a warm timber bar and edible garden patio half a block from Plenty on Bell.",
    historyAndFarming: "Pairs small-batch artisan distillers and fresh-squeezed Pico garden botanicals with Will Henry's low-intervention Lumen Pinot Noirs & Grenaches.",
    varietals: ["Pinot Noir", "Grenache"],
    signatureItems: [
      {
        name: "Maria Camarena's Garden-to-Glass Cocktails",
        price: 18,
        note: "Fresh-squeezed local ranch citrus & artisan spirits"
      },
      {
        name: "Lumen Wines Old-Vine Pinot Noir / Grenache",
        price: 16,
        note: "Crafted with Santa Barbara pioneer Lane Tanner"
      }
    ],
    proTips: "One door down from Plenty on Bell—your easiest Friday night pre-dinner aperitif at 5:00 PM or post-supper nightcap at 8:00 PM!",
    wineClub: null,
    links: [
      {
        label: "Pico General Store",
        url: "http://www.losalamosgeneralstore.com/"
      }
    ]
  },
  {
    id: "matteis-bar",
    name: "The Bar at Mattei's Tavern",
    category: "cocktail-bar",
    categoryLabel: "Historic Stagecoach Cocktail Bar",
    scheduledDay: "Flexible",
    scheduledTime: "Sat Post-Dinner Nightcap (till 11 PM)",
    slotOrder: 41,
    town: "Los Olivos",
    ava: "Downtown Los Olivos (Auberge)",
    hubId: "los_olivos",
    address: "2350 Railway Ave, Los Olivos, CA 93441",
    phone: "(844) 788-6145",
    hours: "Sun–Thu 11:00 AM–10:00 PM; Fri–Sat 11:00 AM–11:00 PM (Food till 9:30 PM)",
    reservationPolicy: "Walk-in bar seating (reservations for adjacent Tavern dining room)",
    walkInFriendly: true,
    priceLabel: "$20–$26 cocktails & bar bites",
    tastingFeeNum: 0,
    waiverRule: "Latest-open luxury bar in Los Olivos—1 block off Grand Ave!",
    bottleRange: "Craft cocktails $20–$26",
    foundersAndTeam: "Founded 1886 by Swiss dairyman Felix Mattei · Restored by Auberge Resorts Collection · Executive Chef Kevin Malone",
    groundsAndVibe: "Glowing stone fireplaces, original 19th-century stagecoach character, and refined ranch luxury one block west of Nella Kitchen & Bar.",
    historyAndFarming: "Built in 1886 as the premier stagecoach stop and Pacific Coast Railway terminus hotel; lovingly preserved as the centerpiece of The Inn at Mattei's Tavern.",
    varietals: [],
    signatureItems: [
      {
        name: "Bourbon & Pinot Noir Stagecoach Old-Fashioned",
        price: 23,
        note: "Russell's Reserve single-barrel, local Pinot Noir, Demerara & Stagecoach bitters"
      },
      {
        name: "Santa Barbara Uni Toast on Pan de Cristal",
        price: 26,
        note: "Local diver Stephanie Mutz sea urchin w/ lardo & bacon jam"
      }
    ],
    proTips: "After your 5:30 PM Saturday dinner at Nella, walk 3 minutes around the corner to Mattei's stone fireplace bar (open until 11 PM Saturday!).",
    wineClub: null,
    links: [
      {
        label: "The Bar at Mattei's Tavern",
        url: "https://auberge.com/matteis-tavern/dine/the-bar/"
      }
    ]
  },
  {
    id: "coast-range",
    name: "Coast Range & Vaquero Bar",
    category: "cocktail-bar",
    categoryLabel: "Steakhouse & Midnight Cocktail Bar",
    scheduledDay: "Flexible",
    scheduledTime: "Open till Midnight Daily",
    slotOrder: 42,
    town: "Solvang",
    ava: "Downtown Solvang",
    hubId: "solvang",
    address: "1635 Mission Dr, Solvang, CA 93463",
    phone: "(805) 691-9134",
    hours: "Vaquero Bar: Thu–Mon 10 AM–12 AM, Tue–Wed 5 PM–12 AM; Dinner 5–10 PM",
    reservationPolicy: "Walk-in seating at Vaquero Bar; reservations recommended for Coast Range dining room",
    walkInFriendly: true,
    priceLabel: "$16–$22 cocktails",
    tastingFeeNum: 0,
    waiverRule: "Latest-night craft cocktail bar in the entire Santa Ynez Valley (open till 12:00 AM)",
    bottleRange: "Cocktails $16–$22 · Steakhouse mains $32–$68",
    foundersAndTeam: "Opened by a trio of Los Angeles-expat chefs & hospitality veterans",
    groundsAndVibe: "Retro-cool Central Coast vaquero lounge crowned by an iconic portrait of Dolly Parton above the bar.",
    historyAndFarming: "Vaquero Bar debuted during the pandemic ahead of the adjacent Coast Range steakhouse and became the valley's go-to late-night industry & traveler watering hole.",
    varietals: [],
    signatureItems: [
      {
        name: "Mezcal Negronis, Martinis, Sours & Tiki Cocktails",
        price: 18,
        note: "Pay your respects to Dolly Parton above the bar!"
      },
      {
        name: "Coast Range Wood-Grilled Steaks & Seafood",
        price: 48,
        note: "Full dinner until 10 PM Fri–Sat"
      }
    ],
    proTips: "Only place in Solvang/SYV shaking serious craft cocktails until midnight if night owls want a post-dinner detour.",
    wineClub: null,
    links: [
      {
        label: "Coast Range & Vaquero Bar",
        url: "https://www.coastrange.restaurant/"
      }
    ]
  }
]
