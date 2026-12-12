// One entry per car analysis. Newest first.
const CARS = [
  {
    id: "telluride-hybrid-ex-awd",
    name: "2027 Kia Telluride Hybrid EX AWD",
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
