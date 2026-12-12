// One entry per car analysis. Newest first.
const CARS = [
  {
    id: "palisade-sel-premium-awd",
    name: "2027 Hyundai Palisade SEL Premium AWD (gas 3.5 V6)",
    short: "Palisade",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$727", "$637", "$586"],
      ["Effective /mo (incl. $2,000 down)", "$782", "$692", "$642"],
      ["Selling price (MSRP $50,560)", "$50,560", "$49,060", "$47,510"],
      ["Discount asked", "$0", "$1,500 (3%)", "$3,050 (6%)"],
      ["Money factor (APR)", "0.00290 (7.0%) marked up", "0.00247 (5.9%) buy rate", "0.00247 (5.9%) buy rate"],
      ["Residual", "70% = $35,392", "70% = $35,392", "70% = $35,392"],
      ["NJ tax rolled in (6.625% + 0.4% luxury)", "$1,979", "$1,751", "$1,623"]
    ],
    notes: [
      {
        title: "Gas vs hybrid: take the hybrid",
        items: [
          "The Palisade Hybrid SEL Premium AWD is about the same payment ($633 fair vs $637), because its lower money factor offsets its ~$1,000 higher MSRP.",
          "The hybrid also saves roughly $50/mo in fuel at 12k mi/yr (~21 vs ~32 mpg). With equal payments, the gas model only makes sense if you prefer the V6 or find a much bigger discount on one."
        ]
      },
      {
        title: "Included in every column",
        items: [
          "Acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in. $2,000 = cap cost reduction."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $50,560 = typical local AWD unit with options (listings $50,225-$50,890; base $49,250 incl. destination).",
          "Official Hyundai offer: $499/mo, $3,999 due, net cap $45,750, residual $34,967 = 71% at 10k (ends Jan 4, 2027). 70% at 12k assumed. Verify.",
          "Money factor 0.00247 back-solved from that offer. The ad already prices the car ~$650 under MSRP. No Hyundai lease cash found for this trim."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "35 new 2027 SEL Premium units within 50 mi on Edmunds. Nearly all are listed at MSRP; one dealer 6 mi away is ~$355 under. The oldest unit checked had 50 days listed (gray).",
          "Fair ($637): likely with competing written quotes. Aggressive ($586): Dec 27-31 push or a unit that has sat 60+ days.",
          "Palisade demand is strong, so expect less give than on the Santa Fe."
        ]
      }
    ],
    sources: [
      ["Hyundai official offers", "https://www.hyundaiusa.com/us/en/offers"],
      ["Edmunds Palisade SEL Premium inventory", "https://www.edmunds.com/inventory/srp.html?make=hyundai&model=hyundai%7Cpalisade&inventorytype=new&radius=50&zip=08502&year=2027-2027&trim=sel-premium"]
    ]
  },
  {
    id: "sorento-x-line-sx-awd",
    name: "2027 Kia Sorento X-Line SX AWD (gas 2.5T)",
    short: "Sorento SX",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$724", "$572", "$529"],
      ["Effective /mo (incl. $2,000 down)", "$779", "$627", "$584"],
      ["Selling price (MSRP $46,030)", "$46,030", "$44,180", "$42,830"],
      ["Discount asked", "$0", "$1,850 (4%)", "$3,200 (7%)"],
      ["Money factor (APR)", "0.00290 (7.0%) marked up", "0.00183 (4.4%) buy rate", "0.00183 (4.4%) buy rate"],
      ["Residual", "65% = $29,920", "65% = $29,920", "65% = $29,920"],
      ["NJ tax rolled in (6.625%, +0.4% if price ≥ $45k)", "$1,971", "$1,496", "$1,394"]
    ],
    notes: [
      {
        title: "Which SX",
        items: [
          "For 2027 the plain Sorento SX is FWD only. The AWD SX is the X-Line SX (2.5T, 281 hp). The hybrid has no plain SX for 2027: its only SX is the X-Line SX Prestige (see the Sorento SX HEV tab).",
          "Gas vs hybrid: the hybrid SX Prestige is ~$56/mo more at fair, and saves ~$45/mo in fuel (about 23 vs 34 mpg at 12k mi/yr). It also adds the Prestige equipment, so the hybrid is roughly a wash against a gas X-Line SX Prestige (~$49.2k)."
        ]
      },
      {
        title: "Included in every column",
        items: [
          "Acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in. $2,000 = cap cost reduction."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $46,030 = X-Line SX listed locally ($46,030-$46,525).",
          "Kia advertises no SX lease. Program taken from the official 2027 Sorento S AWD offer ($389/mo, $3,999 due, MSRP $38,985, residual $26,120 = 67% at 10k, ends Jan 4, 2027).",
          "SX residual assumed 66% at 10k (higher trims usually run 1 pt lower) and 65% at 12k. Verify with the dealer.",
          "Money factor 0.00183 back-solved from that offer assuming no dealer discount in the ad. If the ad assumed a discount, the real buy rate is higher. Ask the dealer for the buy rate.",
          "No lease cash found: the $1,000 2027 Customer Cash appears to be purchase only. Ask whether it applies to a lease."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "56 new 2027 Sorentos within 50 mi, but stock is fresh (2027 launched this fall). The X-Line SX checked had 42 days listed. Some dealers list ~$490 over MSRP (add-ons).",
          "Fair ($572): likely now with a written quote from 2-3 dealers. Aggressive ($529): realistic Dec 27-31 or on a unit that has sat 60+ days.",
          "Not 2026: the 2026 lease residual is only 60%, which more than cancels its extra cash."
        ]
      }
    ],
    sources: [
      ["Kia official Sorento offers", "https://www.kia.com/us/en/offers"],
      ["Edmunds 2027 Sorento pricing", "https://www.edmunds.com/kia/sorento/2027/msrp/"],
      ["Edmunds Sorento inventory", "https://www.edmunds.com/inventory/srp.html?make=kia&model=kia%7Csorento&inventorytype=new&radius=50&zip=08502&year=2027-2027"]
    ]
  },
  {
    id: "sorento-hybrid-x-line-sx-prestige-awd",
    name: "2027 Kia Sorento Hybrid X-Line SX Prestige AWD",
    short: "Sorento SX HEV",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$762", "$628", "$582"],
      ["Effective /mo (incl. $2,000 down)", "$818", "$684", "$637"],
      ["Selling price (MSRP $49,330)", "$49,330", "$47,830", "$46,380"],
      ["Discount asked", "$0", "$1,500 (3%)", "$2,950 (6%)"],
      ["Money factor (APR)", "0.00290 (7.0%) marked up", "0.00195 (4.7%) buy rate", "0.00195 (4.7%) buy rate"],
      ["Residual", "66% = $32,558", "66% = $32,558", "66% = $32,558"],
      ["NJ tax rolled in (6.625% + 0.4% luxury)", "$2,069", "$1,729", "$1,611"]
    ],
    notes: [
      {
        title: "Hybrid vs gas",
        items: [
          "For 2027 this is the only SX hybrid. It is ~$56/mo more than the gas X-Line SX at fair, and saves ~$45/mo in fuel (about 34 vs 23 mpg at 12k mi/yr). It also adds the Prestige equipment.",
          "Against a gas X-Line SX Prestige (~$49.2k), the hybrid is roughly a wash after fuel, so pick on drive and features."
        ]
      },
      {
        title: "Included in every column",
        items: [
          "Acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in. $2,000 = cap cost reduction."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $49,330 = typical local unit ($49,330-$49,825).",
          "Program taken from the official 2027 Sorento Hybrid EX AWD offer ($429/mo, $3,999 due, MSRP $42,385, residual $28,822 = 68% at 10k, ends Jan 4, 2027).",
          "SX Prestige residual assumed 67% at 10k and 66% at 12k. Verify.",
          "Money factor 0.00195 back-solved from that offer assuming no dealer discount in the ad. Ask the dealer for the buy rate.",
          "No lease cash found."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "45 new Sorento Hybrids within 50 mi, mostly X-Line SX Prestige and EX. Stock is fresh: the oldest SX Prestige checked had 44 days listed (Volcanic Sand, $49,330). Hybrids discount less than gas.",
          "One dealer ~40 mi away already lists an SX Prestige ~$300 under MSRP. Others list ~$490 over (add-ons).",
          "Fair ($628): achievable now with competing quotes. Aggressive ($582): Dec 27-31 push or on a 60+ day unit.",
          "Not 2026: the 2026 hybrid lease residual is only 61%."
        ]
      }
    ],
    sources: [
      ["Kia official Sorento Hybrid offers", "https://www.kia.com/us/en/offers"],
      ["Edmunds 2027 Sorento Hybrid pricing", "https://www.edmunds.com/kia/sorento-hybrid/2027/msrp/"],
      ["Edmunds Sorento Hybrid inventory", "https://www.edmunds.com/inventory/srp.html?make=kia&model=kia%7Csorento-hybrid&inventorytype=new&radius=50&zip=08502"]
    ]
  },
  {
    id: "santa-fe-calligraphy-awd",
    name: "2027 Hyundai Santa Fe Calligraphy AWD (gas 2.5T)",
    short: "Santa Fe Calligraphy",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$778", "$637", "$568"],
      ["Effective /mo (incl. $2,000 down)", "$834", "$692", "$623"],
      ["Selling price (MSRP $52,500)", "$52,500", "$49,350", "$47,250"],
      ["Discount asked (before lease cash)", "$0", "$3,150 (6%)", "$5,250 (10%)"],
      ["Money factor (APR)", "0.00290 (7.0%) marked up", "0.00250 (6.0%) buy rate", "0.00250 (6.0%) buy rate"],
      ["Residual", "66% = $34,650", "66% = $34,650", "66% = $34,650"],
      ["Hyundai lease cash", "$1,000", "$1,000", "$1,000"],
      ["NJ tax rolled in (6.625% + 0.4% luxury)", "$2,108", "$1,751", "$1,577"]
    ],
    notes: [
      {
        title: "Vs Limited and Palisade",
        items: [
          "About $67/mo more than the Santa Fe Limited at fair ($637 vs $570): residual is 66% vs 69% and MSRP is ~$3,350 higher.",
          "About the same as the Palisade Hybrid SEL Premium ($633 fair), which is bigger and a hybrid (~$90/mo less fuel). Calligraphy gets you the nicer interior.",
          "Hybrid Calligraphy not recommended: Santa Fe hybrid residual runs ~5 pts lower and gets no lease cash."
        ]
      },
      {
        title: "Included in every column",
        items: [
          "Acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in. $2,000 = cap cost reduction."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $52,500 = typical local unit with options (listings $52,090-$53,200; base $51,300 incl. destination).",
          "Residual: official Hyundai offer ($519/mo, $3,999 due, Dec 5 - Jan 4) shows $34,371 on $51,300 = 67% at 10k. 66% at 12k assumed. Verify.",
          "Money factor 0.00250 back-solved from the official offer, same as every other Santa Fe trim. The ad already prices the car ~$2,650 under MSRP ($1,000 lease cash + dealer contribution)."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "43 Calligraphy units within 50 mi on Edmunds. A Serenity White unit 13 mi away ($52,760 MSRP) has been listed 133 days: the aggressive target.",
          "A dealer 6 mi away already advertises one at $49,870 on a $52,225 MSRP (~$2,350 off before lease cash; gray, so excluded).",
          "Fair ($637): achievable now. Aggressive ($568): on the 133-day unit or during the Dec 27-31 push. Program ends Jan 4, 2027."
        ]
      }
    ],
    sources: [
      ["Hyundai official offers", "https://www.hyundaiusa.com/us/en/offers"],
      ["Edmunds Calligraphy inventory", "https://www.edmunds.com/inventory/srp.html?make=hyundai&model=hyundai%7Csanta-fe&inventorytype=new&trim=calligraphy&radius=50&zip=08502"]
    ]
  },
  {
    id: "carnival-hybrid-ex",
    name: "2027 Kia Carnival Hybrid EX (FWD)",
    short: "Carnival HEV",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$672", "$583", "$538"],
      ["Effective /mo (incl. $2,000 down)", "$727", "$638", "$594"],
      ["Selling price (MSRP $45,800)", "$45,800", "$44,425", "$43,050"],
      ["Discount asked", "$0", "$1,375 (3%)", "$2,750 (6%)"],
      ["Money factor (APR)", "0.00247 (5.9%) marked up", "0.00207 (5.0%) buy rate", "0.00207 (5.0%) buy rate"],
      ["Residual", "66% = $30,228", "66% = $30,228", "66% = $30,228"],
      ["Bonus cash", "$0", "$250 (tagged units)", "$250 (tagged units)"],
      ["NJ tax rolled in (6.625%; +0.4% only if price ≥ $45k)", "$1,839", "$1,522", "$1,417"]
    ],
    notes: [
      {
        title: "Hybrid vs gas: hybrid is worth it",
        items: [
          "Carnival has no AWD in any version (FWD only).",
          "Gas EX fair: $553/mo. Hybrid EX fair: $583/mo, so +$30/mo.",
          "Fuel at 12k mi/yr: gas ~21 mpg vs hybrid ~31 mpg at ~$3.10/gal saves ~$48/mo. Net: hybrid ~$18/mo cheaper, plus more low-end torque and quieter in town.",
          "Kia program shows the same residual (67% at 10k) for gas and hybrid LXS, so the hybrid isn't penalized on the lease."
        ]
      },
      {
        title: "Included in every column",
        items: [
          "Kia acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in. $2,000 = cap cost reduction.",
          "EX chosen as the package closest to the Palisade/Telluride picks (power sliding doors and liftgate, heated seats, SynTex)."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $45,800 = typical local Hybrid EX (listings $45,235-$46,965; base $43,690 + $1,545 destination).",
          "Residual: Kia's official 08502 offer for the Hybrid LXS shows 67% at 10k ($28,833 on $43,035). EX assumed at 66% for 12k. Verify.",
          "Money factor 0.00207 back-solved from the official Hybrid LXS offer ($449/mo, $3,999 due, $250 bonus cash). Offer only advertised on LX/LXS; ask for the EX buy rate. Program expires Jan 4, 2027."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "Plenty of supply: 47 new Carnival Hybrid EX units within 50 mi on Edmunds, priced roughly at MSRP. At least one non-black unit (Ceramic Silver) has been listed 78 days.",
          "Fair ($583): realistic now with competing written quotes.",
          "Aggressive ($538): target 60+ day units (like the 78-day silver one) or the Dec 27-31 year-end push.",
          "Kia loyalty/conquest $750 reported for some models in Dec; Genesis likely not eligible for conquest. Ask."
        ]
      }
    ],
    sources: [
      ["Kia official offers (ZIP-based)", "https://www.kia.com/us/en/offers/landing"],
      ["Kia 2027 Carnival pricing", "https://www.morningstar.com/news/pr-newswire/20260706la97464/kia-announces-pricing-for-2027-carnival"],
      ["Carnival Hybrid pricing", "https://autofinder.com/cars/kia/carnival-hybrid/2027"],
      ["Edmunds local inventory", "https://www.edmunds.com/inventory/srp.html?make=kia&model=kia%7Ccarnival-hybrid&inventorytype=new&trim=ex&radius=50&zip=08502"]
    ]
  },
  {
    id: "santa-fe-limited-awd",
    name: "2027 Hyundai Santa Fe Limited AWD (gas 2.5T)",
    short: "Santa Fe Limited",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$687", "$570", "$503"],
      ["Effective /mo (incl. $2,000 down)", "$742", "$626", "$559"],
      ["Selling price (MSRP $49,150)", "$49,150", "$46,700", "$44,750"],
      ["Discount asked (before lease cash)", "$0", "$2,450 (5%)", "$4,400 (9%)"],
      ["Money factor (APR)", "0.00290 (7.0%) marked up", "0.00250 (6.0%) buy rate", "0.00250 (6.0%) buy rate"],
      ["Residual", "69% = $33,914", "69% = $33,914", "69% = $33,914"],
      ["Hyundai lease cash", "$1,000", "$1,000", "$1,000"],
      ["NJ tax rolled in (6.625%; +0.4% only if price ≥ $45k)", "$1,877", "$1,582", "$1,333"]
    ],
    notes: [
      {
        title: "Hybrid vs gas: gas wins on a lease",
        items: [
          "Santa Fe Hybrid Limited AWD fair: ~$685/mo vs gas $570/mo, so +$115/mo.",
          "Fuel at 12k mi/yr: gas ~23 mpg vs hybrid ~32 mpg saves only ~$38/mo.",
          "Why: hybrid residual is 65% vs 70% for gas, the hybrid MSRP is ~$1,100 higher, and only the gas lease gets the $1,000 lease cash.",
          "If buying instead of leasing: 0% APR for 60 months applies to both, which changes the math. Ask me to rerun as a purchase."
        ]
      },
      {
        title: "Trim choice",
        items: [
          "Limited is the package match for the Palisade SEL Premium (leather, ventilated front seats, sunroof, power liftgate).",
          "Cheaper option: gas SEL AWD (official $389/mo ad, MSRP $41,290, 67% residual) lands around $485-$515/mo all-in (5-7% off) on these terms, with fewer features."
        ]
      },
      {
        title: "Included in every column",
        items: [
          "Acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in. $2,000 = cap cost reduction."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $49,150 = typical local Limited AWD unit with minor options (listings $49,055-$49,650; base $48,300 incl. destination).",
          "Residual: official Hyundai offer (Dec 5 - Jan 4) shows $33,810 on $48,300 = 70% at 10k. 69% at 12k assumed. Verify.",
          "Money factor 0.00250 back-solved from the official $479/mo offer. Identical 0.00250 across all Santa Fe gas and hybrid trims, so it's very likely the program rate.",
          "The official ad already builds in ~$1,400 off MSRP (the $1,000 lease cash plus dealer contribution)."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "Soft demand: Hyundai is running its Winter Getaway event with 0% APR for 60 months, up to $2,750 purchase cash, and $1,000 lease cash.",
          "29 new Limited AWD units within 50 mi on Edmunds. The oldest have been listed 114-115 days (black and gray, so excluded, but they show dealers are carrying aging stock). Nearest stocking dealer is about 13 mi away.",
          "Fair ($570): achievable now at most dealers.",
          "Aggressive ($503): needs a 90+ day unit or the Dec 27-31 year-end push. Total off would be ~$5,400 (11%) including lease cash. Doable on aged stock given current incentives.",
          "Possible extra: Genesis-to-Hyundai loyalty unconfirmed. Ask."
        ]
      }
    ],
    sources: [
      ["Hyundai official offers", "https://www.hyundaiusa.com/us/en/offers"],
      ["Santa Fe Hybrid pricing", "https://cars.com/articles/how-much-is-the-2027-hyundai-santa-fe-531584/"],
      ["Edmunds local inventory", "https://www.edmunds.com/inventory/srp.html?make=hyundai&model=hyundai%7Csanta-fe&inventorytype=new&trim=limited&drivetrain=all%20wheel%20drive&radius=50&zip=08502"]
    ]
  },
  {
    id: "telluride-hybrid-ex-awd",
    name: "2027 Kia Telluride Hybrid EX AWD",
    short: "Telluride HEV",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$683", "$612", "$570"],
      ["Effective /mo (incl. $2,000 down)", "$739", "$668", "$626"],
      ["Selling price (MSRP $50,800)", "$50,800", "$49,800", "$48,500"],
      ["Discount asked", "$0", "$1,000 (2%)", "$2,300 (4.5%)"],
      ["Money factor (APR)", "0.00255 (6.1%) marked up", "0.00215 (5.2%) buy rate", "0.00215 (5.2%) buy rate"],
      ["Residual", "71% = $36,068", "71% = $36,068", "71% = $36,068"],
      ["Lease cash / rebates", "$0", "$0", "$0 ($546 if $750 conquest applies)"],
      ["NJ tax rolled in (6.625% + 0.4% luxury)", "$1,868", "$1,689", "$1,583"]
    ],
    notes: [
      {
        title: "Included in every column",
        items: [
          "Kia acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in.",
          "$2,000 treated as cap cost reduction. Lease-end termination fee up to $400; overage $0.20/mile.",
          "There is no 'Select' trim; EX is the base hybrid trim (AWD +$2,000). Base MSRP $48,490 + $1,545 destination = $50,035."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $50,800 = typical non-black local EX AWD unit with minor options (local listings $50,285-$51,995).",
          "Residual: Kia's official 08502 offer shows $36,025 on $50,035 = 72% at 10k. 71% at 12k assumed (-1 pt). Verify.",
          "Money factor 0.00215 back-solved from Kia's official offer ($489/mo, 36 mo, $3,999 due incl. $2,860 cap reduction), assuming the ad is priced at MSRP. Demand the buy rate in writing.",
          "Official program expires Jan 4, 2027 (must take delivery by then)."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "17 new EX AWD units within 50 mi on Edmunds. Most priced at MSRP including dealer fees; some North Brunswick units of other trims are advertised ~$2,000 over MSRP.",
          "Oldest local units have been listed 53-59 days (both Ebony Black, so excluded); non-black units are newer. Units turn in under ~2 months: moderate demand, less room than the Palisade.",
          "Fair ($612): realistic now, essentially MSRP with the doc fee absorbed plus a little. Get written quotes from several dealers (Bridgewater, North Brunswick and others within 50 mi).",
          "Aggressive ($570): needs a unit that has sat 45-60+ days, or the Dec 27-31 year-end push / just before Jan 4. Below ~$560 would need >5% off or a stacked bonus."
        ]
      },
      {
        title: "Possible extras (not in numbers)",
        items: [
          "Kia loyalty $750 and conquest $750 reported for Dec 2026. Conquest usually excludes Hyundai Motor Group brands (Hyundai/Genesis), so a Genesis likely won't qualify. Ask anyway; $750 = about -$24/mo.",
          "Military $500 exists (not applicable). Costco Auto Program: usually near fair price; use as a floor quote.",
          "Negotiate selling price (before doc fee), never the monthly payment. Ask for MF, residual at 36/12k, and itemized fees by email."
        ]
      }
    ],
    sources: [
      ["Kia official offers (ZIP-based)", "https://www.kia.com/us/en/offers/landing"],
      ["Kia build & price", "https://www.kia.com/us/en/telluride-hybrid/build"],
      ["Edmunds local inventory", "https://www.edmunds.com/new-kia-telluride-hybrid-for-sale-edison-nj/"],
      ["RealCarTips Kia incentives", "https://www.realcartips.com/kia-incentives/"],
      ["HyundaiHQ Kia Dec 2026", "https://hyundaihq.com/2026/12/kia-deals-2026-12/"],
      ["TrueCar local listings", "https://www.truecar.com/new-cars-for-sale/listings/kia/location-bound-brook-nj/"],
      ["NJ lease tax", "https://njfinancemanager.com/nj/lease-vs-finance-tax"]
    ]
  },
  {
    id: "palisade-hybrid-sel-premium-awd",
    name: "2027 Hyundai Palisade Hybrid SEL Premium AWD",
    short: "Palisade HEV",
    date: "2026-12-12",
    deal: "Lease · 36 mo · 12k mi/yr · $2,000 down · tax & fees rolled in · Tier 1",
    columns: ["MSRP-based", "Fair", "Aggressive"],
    rows: [
      ["Monthly payment (all-in)", "$725", "$633", "$583"],
      ["Effective /mo (incl. $2,000 down)", "$780", "$689", "$639"],
      ["Selling price (MSRP $52,500)", "$52,500", "$50,900", "$49,350"],
      ["Discount asked", "$0", "$1,600 (3%)", "$3,150 (6%)"],
      ["Money factor (APR)", "0.00268 (6.4%) marked up", "0.00228 (5.5%) buy rate", "0.00228 (5.5%) buy rate"],
      ["Residual", "70% = $36,750", "70% = $36,750", "70% = $36,750"],
      ["Lease cash", "$250", "$250", "$250"],
      ["NJ tax rolled in (6.625% + 0.4% luxury)", "$1,974", "$1,742", "$1,615"]
    ],
    notes: [
      {
        title: "Included in every column",
        items: [
          "Acquisition fee $650, doc fee $799, registration/title ~$400, tire fee $7.50, NJ tax. All rolled in.",
          "$2,000 treated as cap cost reduction. Disposition fee at lease end: $400.",
          "Leftover 2026 MY loses: $688 fair / $619 aggressive even at $3,100-$5,200 off, because residual is only ~64-65% vs ~70-71%."
        ]
      },
      {
        title: "Assumptions",
        items: [
          "MSRP $52,500 = typical in-stock unit (NJ units list $52,425-$53,375 incl. destination; base $51,570).",
          "Residual: Dec program (Dec 5 - Jan 4) shows 71% at 10k; 70% at 12k assumed (-1 pt, Hyundai's usual step). Verify.",
          "Money factor 0.00228 back-solved from the advertised $519/mo program offer; not published. Demand the buy rate in writing.",
          "Discount reference: NJ dealers advertise at MSRP + $599-$899 doc fee; real prices paid average ~3% off (2027) and ~5% off (2026)."
        ]
      },
      {
        title: "Market and when each offer gets accepted",
        items: [
          "Industry supply 92 days (above the 75-day norm): buyer-leaning market. Palisade Hybrid still in demand; Hyundai incentives thin ($250 lease cash; $750-$1,500 Dealer Choice cash is finance-only).",
          "Aging stock exists: a Woodbridge unit on the lot ~4 months, a Burlington unit cut $750 on Dec 1 (both black, so excluded).",
          "Fair ($633): achievable now. Get written quotes from Flemington, Ewing (Trenton), Woodbridge, Freehold, Burlington and play them against each other.",
          "Aggressive ($583): only on a 60+ day unit, or Dec 27-31 year-end push, or just before the program ends Jan 4. A new January program may change residual/MF.",
          "Floor: below ~$570 would need >7% off; unlikely without a stacked loyalty rebate."
        ]
      },
      {
        title: "Possible extras (not in numbers)",
        items: [
          "Loyalty from another Hyundai Motor Group brand: unconfirmed. Ask each dealer; $500-$1,000 would cut $15-$30/mo.",
          "Costco Auto Program: usually lands near the fair price. Use as a floor quote.",
          "Negotiate selling price (before doc fee), never the monthly payment. Ask for MF, residual at 36/12k, and itemized fees by email."
        ]
      }
    ],
    sources: [
      ["CarsDirect", "https://www.carsdirect.com/hyundai/palisade/prices-deals"],
      ["RealCarTips Palisade", "https://www.realcartips.com/hyundai-palisade-deals/"],
      ["RealCarTips Hyundai", "https://www.realcartips.com/hyundai-incentives/"],
      ["HyundaiHQ Dec 2026", "https://hyundaihq.com/2026/12/hyundai-palisade-deals-2026-12/"],
      ["Doug's Hyundai program", "https://www.dougshyundai.com/incentives/hyundai-palisade-hybrid-lease-deals-finance-offers-doug's-hyundai/?md=26011"],
      ["Freehold Hyundai", "https://www.freeholdhyundai.com/models/hyundai-palisade-hybrid-freehold-nj.htm"],
      ["Toms River Hyundai", "https://www.tomsriverhyundai.com/palisade-hybrid-specials"],
      ["McFarland 2027 pricing", "https://www.mcfarlandhyundai.com/research/2027-palisade-hybrid"],
      ["Cox Nov 2026 inventory", "https://www.coxautoinc.com/insights/november-2026-new-vehicle-inventory/"],
      ["NJ lease tax", "https://njfinancemanager.com/nj/lease-vs-finance-tax"],
      ["NJ dealer fees", "https://honkautos.com/guides/new-jersey-dealer-fees/"]
    ]
  }
];
