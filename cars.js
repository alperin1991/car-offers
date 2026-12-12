// One entry per car analysis. Newest first.
const CARS = [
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
