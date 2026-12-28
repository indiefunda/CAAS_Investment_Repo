/* ==========================================================================
   CAAS (NASDAQ: CAAS) — Structured Research Data, 32-Card Contract/Risk Index,
   Global Steering Peers, Industry Exhibits, 80-Term Glossary & 2031 Presets
   All figures in USD unless explicitly noted. Market close: Dec 24, 2026 ($4.31)
   ========================================================================== */

window.CAAS_DATA = {
  meta: {
    ticker: "CAAS",
    priceUsd: 4.31,
    sharesM: 30.170702,
    // Valuation Model Horizon: Jan 1, 2027 – Dec 31, 2031 (exact 1:1 mirror of review/model_caas_2031.py)
    revY0: 900.0,            // Estimated FY2026E starting revenue base as of Jan 1, 2027
    ebitY0Pct: 10.0,         // Estimated FY26E blended EBIT (H1 actual 10.5% clean [zero tariff refunds] + 9.5% H2)
    nciPct: 14.0,            // Uniform 14.0% NCI across BOTH earnings and opening net cash (14.1% TTM actual)
    excessCash0: 104.12,     // $139.67M June 30 consol unpledged x 86% ($120.12M) + $20.0M H2 26E FCF - $36.0M buffer
    ltInvIntrinsicNav: 38.23,// 65% intrinsic recovery on $58.82M net book ($61.52M H1 - $2.70M unfunded); scaled by cashCredit
    salesToCap: 2.8,         // Stricter than audited FY25 2.86x Sales / Operating Invested Capital
    maintNetCapexPct: 0.004, // Ongoing net automation/tooling CapEx above D&A
    cashYield: 0.012,        // 1.2% pre-tax PRC deposit yield (between 0.83% total pool & 1.43% unrestricted cash)
    debtCost: 0.040,         // 4.0% pre-tax borrowing cost if cash turns negative in extreme stress states
    whtRate: 0.10,           // 10% PRC dividend withholding tax (applied if optional dividend slider > 0%)
    catRecoveryUsd: 2.00     // Year-3 Severe Tail: forced OTC delisting / lowball squeeze-out floor (~0.14x book; -53.6%)
  },

  /* Historical Annual & Half-Year Operating Trajectory (USD Millions) */
  historicalSeries: {
    labels: ["FY2023", "FY2024", "FY2025", "H1 2025", "H2 2025", "H1 2026", "TTM H1 26"],
    epsRev:  [194.8, 253.0, 317.5, 145.9, 171.6, 192.9, 364.5],
    tradRev: [381.6, 397.9, 448.2, 197.4, 250.8, 219.6, 470.4],
    ebitPct: [6.8,   6.2,   7.0,   6.3,   7.6,   10.5,  9.0]
  },

  /* Audited Historical Cash Flows (USD Thousands — verified in review/verify_site.mjs against 20-F & 6-K) */
  historicalCashFlowK: {
    fy2023: { ocf: 19906, ppeCapex: 18235, intangCapex: 3445, fcf: -1774 },
    fy2024: { ocf: 9776,  ppeCapex: 43656, intangCapex: 804,  fcf: -34684 },
    fy2025: { ocf: 111632, ppeCapex: 37189, intangCapex: 3145, fcf: 71298 },
    h12025: { ocf: 49082, ppeCapex: 18484, intangCapex: 67,   fcf: 30531 },
    h12026: { ocf: 47807, ppeCapex: 30425, intangCapex: 3126, fcf: 14256 },
    ttm:    { ocf: 110357, ppeCapex: 49130, intangCapex: 6204, fcf: 55023 }
  },

  /* Industry Exhibits (Part 01B — Code-Rendered Chart.js Visualizations) */
  industryData: {
    tamSeries: {
      years: ["2025", "2026E", "2027E", "2028E", "2029E", "2030E", "2035E"],
      totalUsdB: [36.2, 37.6, 39.0, 40.0, 41.1, 42.2, 49.1],
      epsUsdB:   [31.0, 32.7, 34.1, 35.5, 37.0, 38.6, 46.0]
    },
    aspLadder: {
      labels: [
        "Legacy HPS (Hydraulic)",
        "C-EPS (Column Assist)",
        "DP-EPS (Dual Pinion)",
        "R-EPS (Rack Assist)",
        "R-EPS + Rear-Wheel (RWS)",
        "Full Steer-by-Wire (SbW)"
      ],
      lowUsd:  [95,  130, 210, 320, 580, 650],
      highUsd: [120, 160, 260, 380, 720, 950],
      midUsd:  [108, 145, 235, 350, 650, 800]
    },
    chinaChassisShift: {
      labels: ["Legacy ICE\n(B-Segment)", "2026 Mainstream EV\n(RMB 200–250k)", "800V Flagship EV\n(C-Segment)"],
      totalBomUsd:     [1722, 4791, 8609],
      domesticAddrUsd: [637,  3634, 6516],
      domesticSharePct:[37.0, 75.8, 75.7]
    },
    globalMarginGrowth: {
      labels: ["CAAS (TTM)*", "KYB Auto (9-Mo)", "Nexteer (TTM)", "ZF Group (FY25 Adj.)", "HL Mando (FY25/TTM)", "NSK Steering (H1)", "JTEKT Auto (FY25)"],
      ebitMarginPct: [9.0,  6.8,  4.7,  4.5, 3.8, 3.5, 3.0],
      revGrowthPct:  [20.0, 12.0, 3.9, -6.3, 1.9, 0.0, 1.5]
    }
  },

  /* Two-Stage Revenue Scenario (Malaysia SP25 Excluded as $0 Upside):
     Stage 1: FY25 $765.7M + FY26E Ramp $134.3M = $900.0M (Jan 1, 2027 Start)
     Stage 2: $900.0M + 2027-31 Incremental ($592.0M) - Risk Haircut ($107.2M) = $1,384.8M (9.0% Base CAGR) */
  pipelineBridge: {
    labels: [
      "FY2025\nAudited",
      "FY2026E\nRamp",
      "Jan 1, 2027\nStart ($900M)",
      "Europe C-EPS\n27–31 Ramp",
      "Global R-EPS\n27–30 SOPs",
      "Brazil C-EPS\n(2028 SOP)",
      "Post-26 China\nEPS & RWS",
      "Post-26 Trucks\niRCB/eRCB",
      "Mexico & Early\nSteer-by-Wire",
      "27–31 Price\n& Slippage",
      "2031 Base\nScenario"
    ],
    values:  [765.7, 134.3, 900.0, 35.0, 170.0, 40.0, 182.0, 80.0, 85.0, -107.2, 1384.8],
    isTotal: [true,  false, true,  false, false, false, false, false, false, false, true],
    rEpsCapacity: {
      years: ["2024", "2025", "2027E", "2030 Target"],
      unitsK: [100, 250, 400, 1000]
    }
  },

  /* Global Steering Competitors (Part 04 Tabs — Translated to USD at Dec 24, 2026 ECB FX) */
  peers: {
    hkCompare: {
      labels: ["CAAS (NASDAQ, TTM)", "Nexteer (1316.HK, TTM)", "Zhejiang Shibao (1057.HK)*"],
      revGrowthPct:  [20.0, 3.9,  13.7],
      ebitMarginPct: [9.0,  4.7,  null], // Shibao reports Net Margin (5.4% 9-month / 4.4% Q3), not comparable EBIT
      netMarginPct:  [6.9,  3.7,  5.4],
      peRatio:       [2.27, 13.2, 12.0],
      pbRatio:       [0.29, 0.74, 0.95]
    },
    japanSegments: {
      labels: ["CAAS\n(TTM H1 26)*", "KYB Auto\n(9-Mo FY26)", "NSK Steering\n(H1 FY26)", "NSK Auto\n(H1 FY26)", "JTEKT Auto\n(FY25)"],
      marginPct: [9.0, 6.77, 3.46, 4.54, 2.96],
      salesUsdB: [0.835, 2.08, 1.10, 2.48, 8.82]
    },
    koreaTrend: {
      labels: ["FY2023", "FY2024", "FY2025", "Latest 2026\n(CAAS TTM / Mando Q3)"],
      caasEbit:  [6.8, 6.2, 7.0, 9.0],
      mandoEbit: [3.3, 4.1, 3.8, 2.2]
    },
    germanyCrisis: {
      labels: ["Robert Bosch\n(Mobility)", "ZF Group\n(Germany)", "Thyssenkrupp\n(Auto Tech)"],
      jobCutsK: [22.0, 14.0, 1.8]
    }
  },

  /* 32-Card Interactive Agreements, Certifications, Financials & Risks Explorer */
  explorerItems: [
    /* === OEM CONTRACTS & GLOBAL PLANTS (8 Cards) === */
    {
      id: "OEM-01", layer: "contracts", layerName: "OEM Contract & Plant", date: "May 21, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-wins-first-r-eps-steering-order-major-european-automaker",
      sourceLabel: "Nasdaq / PRNewswire (May 21, 2025)",
      impact: "pos", impactLabel: ">$100M/yr Landmark",
      title: "First European Global OEM R-EPS Order (>$100M/yr) & 1M-Unit 2030 Capacity Plan",
      summary: "Won a high-load Rack-Assist EPS (R-EPS) award from a major European automaker with >$100M projected annual sales starting in 2027. R-EPS capacity scales from 100k (2024) → 250k (2025) → 400k+ (2027) → >1,000,000 units by 2030.",
      caasDetail: "Post-2026 incremental impact: Scaling from ~300k units at year-end 2026E to 1,000k adds +700k units × $340 = +$238M full potential (+$170M Base credit: >$100M disclosed Europe award plus +$70M estimated China/follow-on R-EPS).",
      tags: ["Europe OEM", "R-EPS", "2027 SOP", "1M Capacity 2030"]
    },
    {
      id: "OEM-02", layer: "contracts", layerName: "OEM Contract & Plant", date: "May 18, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-began-volume-shipment-eps-systems-global-automaker-europe",
      sourceLabel: "Nasdaq / PRNewswire (May 18, 2026)",
      impact: "pos", impactLabel: "300k/yr Shipping Live",
      title: "Volume Shipments Begin to Global Automaker in Europe (~300,000 Units/Yr)",
      summary: "Began mass-production C-EPS shipments for two European models (~300,000 units/yr), passing 65 of 66 DV/PV validation tests on first pass on an automated MES/AGV/Poka-Yoke line.",
      caasDetail: "Full run-rate equals ~$42M/yr ($140 ASP); with initial shipments starting in H2 2026 (~50k units), the remaining +250k units add +$35.0M incremental revenue in 2027–2031.",
      tags: ["Europe", "C-EPS", "300k Units/Yr", "Live Shipments"]
    },
    {
      id: "OEM-03", layer: "contracts", layerName: "OEM Contract & Plant", date: "Dec 17, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-awarded-first-south-american-eps-contract-2025-12-17",
      sourceLabel: "Nasdaq / PRNewswire (Dec 17, 2025)",
      impact: "pos", impactLabel: "+$40M/yr Confirmed",
      title: "First South American C-EPS Contract (>300,000 Units/Yr, Early 2028 SOP)",
      summary: "Awarded first large-scale South American C-EPS platform (>300,000 units/yr; early 2028 SOP), building on >30% local share in Brazil ($68.7M FY25 sales, 20.5% segment gross margin).",
      caasDetail: "Management estimated ~$40M/yr incremental revenue (~$133 ASP), 100% incremental post-2026. Per Form 20-F Note 26, Brazil Henglong currently operates as an import and distribution subsidiary ($195k FY25 CapEx), selling China-built steering kits locally unless local assembly lines are added.",
      tags: ["Brazil / South America", "C-EPS", ">300k Units/Yr", "Early 2028 SOP"]
    },
    {
      id: "OEM-04", layer: "contracts", layerName: "OEM Contract & Plant", date: "Mar 20, 2026",
      sourceType: "Audited Form 20-F Note 27",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Note 27 & H1 2026 Call",
      impact: "pos", impactLabel: "USMCA Tariff Shield",
      title: "$15.8M Saltillo, Mexico Plant Acquisition (No Official SOP Date Yet)",
      summary: "Wholly-owned Henglong Mexico paid $15.8M ($14.0M property + $1.8M taxes) for industrial land and buildings in Derramadero, Saltillo—adjacent to Stellantis's major truck and van complex. Management has not disclosed an official start-of-production date.",
      caasDetail: "Two-phase payoff: (1) 2028–2029 margin shield protecting existing $125.1M U.S. sales from 52.5% China duties once 75% USMCA RVC is met; (2) 2029–2031 net-new North America awards (+$55M Base). Equipping lines requires ~$20M–$40M additional CapEx (absorbed inside our 2.8x sales-to-capital model).",
      tags: ["Saltillo Mexico", "$15.8M Shell", "No Official SOP Yet", "USMCA 75% RVC"]
    },
    {
      id: "OEM-05", layer: "contracts", layerName: "OEM Contract & Plant", date: "Nov 3, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-signs-strategic-cooperation-mou-kyb-umw-advance-high-end",
      sourceLabel: "Nasdaq / PRNewswire (Nov 3, 2025)",
      impact: "pos", impactLabel: "Unmodeled Upside",
      title: "Strategic Cooperation MoU with KYB-UMW Malaysia (SP25 Plant — Perodua & Proton)",
      summary: "Signed an MoU with KYB-UMW Malaysia to localize steering production inside its Serendah SP25 plant (opening 2026), targeting Perodua (~335k/yr, 41% share) and Proton (~220k+/yr, +38% YoY)—66% of Malaysia's ~820k/yr market plus Southeast Asia exports.",
      caasDetail: "Currently a non-binding MoU without firm unit-volume contracts, so Malaysia is excluded from our Base and Bull forecasts ($0 modeled) and treated strictly as upside.",
      tags: ["Malaysia SP25", "Perodua & Proton", "MoU ($0 Modeled)", "Upside Option"]
    },
    {
      id: "OEM-06", layer: "contracts", layerName: "OEM Contract & Plant", date: "Oct 5, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-fully-redundant-ap04-eps-platform-meets-aspice-40-cl2-joint",
      sourceLabel: "Nasdaq / PRNewswire (Oct 5, 2026)",
      impact: "pos", impactLabel: "China R-EPS Rights",
      title: "Leading China OEM Mainstream R-EPS Development Rights (Alongside AP04 Audit)",
      summary: "Inside the Oct 5, 2026 ASPICE 4.0 CL2 announcement, CAAS disclosed passing all development testing criteria to secure development rights for a leading Chinese automaker's mainstream R-EPS platform models (volume undisclosed).",
      caasDetail: "Confirms European ISO 26262 ASIL-D certification converts into domestic electric-vehicle R-EPS programs (~2.3x C-EPS pricing); modeled conservatively within the analyst-estimated portion of Row 2.",
      tags: ["China OEM", "R-EPS Rights", "AP04 Platform", "Import Substitution"]
    },
    {
      id: "OEM-07", layer: "contracts", layerName: "OEM Contract & Plant", date: "Nov–Dec 2022",
      sourceType: "Official Press Releases",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-launches-new-electric-power-steering-systems-for-byd-2022-12",
      sourceLabel: "Nasdaq (Dec 12, 2022)",
      sourceUrl2: "https://www.nasdaq.com/press-release/china-automotive-systems-expands-partnership-with-byd-2022-11-29",
      sourceLabel2: "BYD Expansion (Nov 29, 2022)",
      impact: "pos", impactLabel: "16.2% Customer",
      title: "BYD 20-Year Strategic Partnership (>3M Sets; First DP-EPS Supplier to BYD Tang)",
      summary: "Expanded 20-year BYD partnership (>3M units supplied) across C-EPS, DP-EPS, and R-EPS, making CAAS the first domestic DP-EPS supplier to the BYD Tang. BYD reached 16.2% of FY25 sales ($124M).",
      caasDetail: "Alongside Chery (5.6%; Wuhu Q3 EPS units +138.6% YoY), Geely, and GAC (5.1%), BYD anchors CAAS's domestic electric-vehicle scale.",
      tags: ["BYD 16.2%", "DP-EPS / R-EPS", "Chery (+139%)", "Electric-Vehicle Anchor"]
    },
    {
      id: "OEM-08", layer: "contracts", layerName: "OEM Contract & Plant", date: "Jan 7, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-wins-supplier-awards-leading-oems-2025-01-07",
      sourceLabel: "Nasdaq / PRNewswire (Jan 7, 2025)",
      impact: "pos", impactLabel: "Trucks +42.9% H1 26",
      title: "Foton Motor (6.8% Sales) & Shaanxi Heavy Truck Top Supplier Awards (Jiulong Growth)",
      summary: "Top quality and strategic supplier awards from Foton (#3 customer at 6.8% of FY25 sales) and Shaanxi Heavy Truck. Wholly-owned Jiulong grew +28.9% in FY25 ($92.3M) and +42.9% YoY in H1 26 ($61.7M).",
      caasDetail: "Heavy-duty truck transition from pure HPS to electro-hydraulic iRCB/eRCB lifts ASP and margin at 100%-owned Jiulong.",
      tags: ["Foton 6.8%", "Shaanxi Heavy Truck", "Jiulong 100%", "Trucks +42.9%"]
    },

    /* === TECH, CERTIFICATIONS & 2030 STRATEGIC PLAN (8 Cards) === */
    {
      id: "TECH-01", layer: "tech", layerName: "Tech & 2030 Plan", date: "Jan 6, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-2026-2030-strategic-plan-2026-01-06",
      sourceLabel: "Nasdaq / PRNewswire (Jan 6, 2026)",
      impact: "pos", impactLabel: ">RMB 20B Group Goal",
      title: "2026–2030 Strategic Plan ('23144'): >RMB 20 Billion Group Sales Target (Incl. VAT)",
      summary: "Hubei Henglong Enterprise Group (CAAS plus non-listed affiliates) targets >RMB 20B including VAT (~RMB 17.7B excluding 13% VAT ≈ $2.65B) across 3 global hubs (China, Americas, Europe) and 4 product pillars.",
      caasDetail: "Standalone CAAS 2031 Base ($1,384.8M) requires just 52.3% of the broader Group's ex-VAT target (Bull $1,771.2M = 66.8%).",
      tags: ["23144 Plan", ">RMB 20B Group", "Global 3-Hub", "Zero-Defect"]
    },
    {
      id: "TECH-02", layer: "tech", layerName: "Tech & 2030 Plan", date: "Oct 9, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-fully-redundant-ap04-eps-platform-receives-ul-iso-26262-asil",
      sourceLabel: "Nasdaq / PRNewswire (Oct 9, 2026)",
      impact: "pos", impactLabel: "ASIL-D Certified",
      title: "AP04 Redundant EPS Platform Achieves UL ISO 26262:2018 ASIL-D Certification",
      summary: "Self-developed fully redundant AP04 EPS passed UL Solutions' ISO 26262:2018 ASIL-D safety audit (<10 failures per billion hours, 99%+ fault coverage), with European mass production slated for Q4 2026.",
      caasDetail: "Required qualification to bid on European Tier-1 OEM platforms and Level 2+/Level 3 ADAS programs.",
      tags: ["ISO 26262 ASIL-D", "UL Solutions", "AP04 Redundant", "Q4 2026 Europe SOP"]
    },
    {
      id: "TECH-03", layer: "tech", layerName: "Tech & 2030 Plan", date: "Oct 5, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-fully-redundant-ap04-eps-platform-meets-aspice-40-cl2-joint",
      sourceLabel: "Nasdaq / PRNewswire (Oct 5, 2026)",
      impact: "pos", impactLabel: "ASPICE 4.0 CL2",
      title: "AP04 Redundant EPS Passes ASPICE 4.0 CL2 Joint European OEM + UL Audit",
      summary: "Passed ASPICE 4.0 Capability Level 2 across 19 core systems, software, hardware, and project process areas in a joint European automaker and UL assessment.",
      caasDetail: "Addresses Western automakers' primary software-maturity hurdle when qualifying Chinese steering Tier-1s.",
      tags: ["ASPICE 4.0 CL2", "Embedded Software", "European OEM Audit"]
    },
    {
      id: "TECH-04", layer: "tech", layerName: "Tech & 2030 Plan", date: "Oct 21, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/caas-introduces-rear-wheel-active-steering-technology-upper-mass-market-evs-china",
      sourceLabel: "Nasdaq / PRNewswire (Oct 21, 2025)",
      impact: "pos", impactLabel: "+$250–$350/Car ASP",
      title: "Rear-Wheel Active Steering (RWS) Launched for RMB 200k Upper Mass-Market EVs",
      summary: "Launched dual-independent-motor RWS with dedicated automated lines at Jingzhou Henglong, bringing luxury rear-axle steering down into RMB 200,000+ China electric vehicles.",
      caasDetail: "Pure incremental content per vehicle on top of front EPS (+$49M Base at 175k post-2026 sets; +$84M Bull at 300k sets).",
      tags: ["Rear-Wheel Steering", "Dual Motor", "RMB 200k EVs", "Incremental ASP"]
    },
    {
      id: "TECH-05", layer: "tech", layerName: "Tech & 2030 Plan", date: "Jul 9, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-begins-mass-production-first-ircb-compatible-l2-assisted",
      sourceLabel: "Nasdaq / PRNewswire (Jul 9, 2025)",
      impact: "pos", impactLabel: "Heavy Truck L2+",
      title: "2nd-Gen iRCB L2+ Assisted-Driving Steering Enters Mass Production",
      summary: "Entered mass production within 8 months of design lock, enabling heavy-truck lane keeping and ~RMB 36,000/yr operating and fuel savings per truck.",
      caasDetail: "Drove Jiulong's +42.9% YoY revenue surge in H1 2026 ($61.7M).",
      tags: ["iRCB L2+", "Heavy Trucks", "8-Month SOP", "Fuel Savings"]
    },
    {
      id: "TECH-06", layer: "tech", layerName: "Tech & 2030 Plan", date: "Dec 5, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-advances-high-torque-intelligent-steering-motors-mass",
      sourceLabel: "Nasdaq / PRNewswire (Dec 5, 2025)",
      impact: "pos", impactLabel: "Vertical Integration",
      title: "Hyoseong (Wuhan) 115-Platform >20 N·m High-Torque Steering Motor Mass Production",
      summary: "51%-owned Wuhan Hyoseong began Dec 2025 mass production of >20 N·m commercial eRCB steering motors, already verified by ~10 global truck OEMs.",
      caasDetail: "In-house motors (51%) and ECUs (85% Chuguanjie) underpin CAAS's 20.9% TTM / 21.5% H1 26 gross margin edge.",
      tags: ["Wuhan Hyoseong 51%", ">20 N·m Motor", "eRCB", "Vertical Integration"]
    },
    {
      id: "TECH-07", layer: "tech", layerName: "Tech & 2030 Plan", date: "Jan 24, 2025 & Aug 17, 2026",
      sourceType: "Official Press Releases",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-adds-another-national-green-factory-its-manufacturing",
      sourceLabel: "Green Factory (Aug 17, 2026)",
      sourceUrl2: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-subsidiarys-annual-sales-milestone-5-million-units",
      sourceLabel2: "5M Units Milestone (Jan 24, 2025)",
      impact: "pos", impactLabel: "5M+ Unit Scale",
      title: "Jingzhou Henglong Crosses 5M Annual Units & Wins 2nd National 'Green Factory'",
      summary: "Flagship Jingzhou plant surpassed 5M annual steering units (alongside Nanjing Iveco R-EPS SOP) and earned CAAS's second National 'Green Factory' award (8-megawatt rooftop solar power).",
      caasDetail: "Low-carbon factory certification directly helps clear European automaker supply-chain sustainability audits.",
      tags: ["5M Units/Yr", "Green Factory", "8MW Rooftop Solar", "Europe Low-Carbon"]
    },
    {
      id: "TECH-08", layer: "tech", layerName: "Tech & 2030 Plan", date: "FY2025 20-F Note 8",
      sourceType: "Audited Form 20-F Note 8",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Note 8 ($65.5M Year-End 2025)",
      impact: "mix", impactLabel: "Discounted Recovery",
      title: "Long-Term Investments ($61.5M H1 26): Sentient AB (40%, Sweden), Bebest & 5 China LP Funds",
      summary: "Carries $61.52M book value ($2.04/share, 47% of market cap; zero FY25 impairments; $6.54M cash returned in 18 months): $38.9M in 5 China venture LP funds, $19.1M Sentient AB (bought for $24.5M from Chairman-linked WiseDawn), $2.85M Bebest brake-by-wire, $2.05M Jinyu Hotel, with $2.7M unfunded LP commitments.",
      caasDetail: "We apply a steep valuation haircut: 65% estimated intrinsic recovery on $58.82M net book ($38.23M NAV) scaled by each scenario's cash credit—contributing $13.4M Bear (22% of book), $26.8M Base (44% of book / $0.89/share), and $32.5M Bull (53% of book).",
      tags: ["$61.5M Book", "$6.5M Cash Back", "44% Base Credit", "Sentient & LP Funds"]
    },

    /* === FINANCIAL INFLECTION & CAPITAL RETURNS (7 Cards) === */
    {
      id: "FIN-01", layer: "financials", layerName: "Financials & Capital", date: "Nov 11, 2026",
      sourceType: "SEC Form 6-K",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-record-third-quarter-2026-eps-sales-board-approves-5",
      sourceLabel: "Form 6-K / Nasdaq (Nov 11, 2026)",
      impact: "pos", impactLabel: "EPS Units +40.1%",
      title: "Record Q3 2026 EPS Volume (567,314 Units, +40.1% YoY) & New $5M Buyback",
      summary: "Q3 2026 EPS shipments hit an all-time record 567,314 units (+40.1% YoY; 9-month total: 1,461,381, +32.7%), led by Henglong KYB (466,899, +33.1%) and Wuhu/Chery (101,040, +138.6%). Management cited 'robust' Q3 FCF and approved a $5M buyback (≤$5.50/share through Nov 10, 2027).",
      caasDetail: "Lower-priced Wuhu units rose to 17.8% of Q3 volume, so we avoid simple Q3×4 annualization. Still, +40.1% unit growth outpaces August's $850M guidance and supports our $900.0M FY2026E starting base on Jan 1, 2027. Given zero FY25 repurchases, our model assumes $0 buybacks.",
      tags: ["Q3 EPS +40.1%", "Wuhu +138.6%", "$5M Cap ≤$5.50", "$900M FY26E"]
    },
    {
      id: "FIN-02", layer: "financials", layerName: "Financials & Capital", date: "Aug 13, 2026",
      sourceType: "SEC Form 6-K",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-record-earnings-share-rose-98-first-half-2026-2026-08-13",
      sourceLabel: "H1 2026 Form 6-K (Aug 13, 2026)",
      impact: "pos", impactLabel: "10.5% EBIT Margin",
      title: "H1 2026 Inflection: Revenue +20.1% ($412.5M), EBIT +100.4% (10.5%), Earnings +98% ($0.97/sh)",
      summary: "Outperformed China's −22% domestic retail car slump with +20.1% sales growth (EPS +32.2% to 46.8% of total sales), +4.3 percentage points gross margin expansion (21.5%), doubled EBIT ($43.3M, 10.5%), and $0.97 diluted earnings/share—with zero tariff refunds ($6.9M other income sits below EBIT) during peak 62.5% U.S. tariffs.",
      caasDetail: "NCI share dropped from 21.7% (H1 25) to 13.1% (H1 26; 14.1% TTM) as 100%-owned Henglong, Jiulong, and Wuhu led growth—lifting TTM parent net income to $57.4M ($1.90/share) and establishing our 10.5% Base EBIT.",
      tags: ["Sales +20.1%", "10.5% EBIT", "Zero Tariff Refunds", "TTM Profit $57.4M"]
    },
    {
      id: "FIN-03", layer: "financials", layerName: "Financials & Capital", date: "Apr 22, 2026",
      sourceType: "Audited Form 20-F",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-record-earnings-share-and-net-sales-2025-2026-04-22",
      sourceLabel: "FY2025 Form 20-F (Apr 22, 2026)",
      impact: "pos", impactLabel: "54.8% FY25 FCF Yield",
      title: "FY2025 Audited Record: $765.7M Sales (+17.6%), $111.6M OCF & $71.3M FCF",
      summary: "Audited FY25 sales hit $765.7M, EBIT rose +33.2% to $53.6M (7.0% despite research & development +63% to $45.1M), parent net income rose +42.9% to $42.8M ($1.42/share), and FCF hit $71.3M ($111.6M OCF − $37.2M equipment − $3.1M intangibles).",
      caasDetail: "Context: FY25 OCF included +$47.1M of working-capital, payables, and warranty-accrual tailwinds (3-year FY23–25 cumulative FCF = $34.8M), so our H2 2026E cash addition uses a normalized +$20.0M rather than repeating H2 2025's $40.8M.",
      tags: ["$111.6M OCF", "$71.3M FCF", "R&D +63%", "Working Capital"]
    },
    {
      id: "FIN-04", layer: "financials", layerName: "Financials & Capital", date: "Mar 2024",
      sourceType: "Audited Form 20-F Cash Flow & Note 26",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Cash Flow & Note 26",
      impact: "pos", impactLabel: "$156.5M Joint-Venture Mark",
      title: "KYB Primary Injection Valued Henglong KYB at $156.5M (CAAS 60% = $93.9M)",
      summary: "In March 2024, Japan's KYB injected $15.50M (RMB 110M) of primary cash into Henglong KYB, diluting CAAS from 66.6% to 60.0%. Recorded under ASC 810, this arm's-length cash transaction implies $141.0M pre-money / $156.5M post-money (~8.0x Henglong KYB's FY25 net income / ~12.4x FY24 deal-date net income).",
      caasDetail: "CAAS's 60% stake ($93.9M) equals 72% of CAAS's entire $130.0M market cap—leaving $36.2M implied for 100%-owned Henglong ($365M sales), Jiulong ($92M), Hubei Henglong ($122M), Wuhu, Brazil, Mexico, plus $120.1M June 30 parent net cash.",
      tags: ["KYB $156.5M Mark", "8.0x FY25 Net Income", "60% = $93.9M", "Arm's-Length Valuation"]
    },
    {
      id: "FIN-05", layer: "financials", layerName: "Financials & Capital", date: "FY2025 20-F Notes 14 & 21",
      sourceType: "Audited Form 20-F Notes 14 & 21",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Notes 14 & 21",
      impact: "pos", impactLabel: "+$8.8M/yr FCF Boost",
      title: "$35.1M U.S. TCJA Transition Tax Fully Paid Off in 2025 ($0 Due in 2026+)",
      summary: "Paid the final $8.8M installment in 2025 on the trued-up $35.1M 2017 U.S. TCJA transition tax liability, permanently removing an annual cash outflow starting in 2026.",
      caasDetail: "Frees +$8.8M/yr cash (6.8% of CAAS's market cap), helping offset 2026 U.S. OBBBA foreign-tax tightening.",
      tags: ["TCJA $35.1M Paid", "$0 Due 2026+", "+$8.8M/yr Cash"]
    },
    {
      id: "FIN-06", layer: "financials", layerName: "Financials & Capital", date: "Jul 2024 – Nov 2026",
      sourceType: "Official Press Releases & 20-F Note 18",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-special-cash-dividend-2024-07-19",
      sourceLabel: "Special Dividend (Jul 19, 2024)",
      sourceUrl2: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-share-repurchase-program-5-million-2024-11-18",
      sourceLabel2: "2024 Buyback (Nov 18, 2024)",
      impact: "mix", impactLabel: "0 Shares in FY25",
      title: "Capital Return History: $0.80 Special Dividend ($24.1M) in 2024, Zero FY25 Buybacks",
      summary: "Paid a $0.80/share ($24.15M) special dividend in 2024, proving cross-border cash distribution works—but repurchased only 15,000 shares ($68k) in FY24 and zero shares in FY25 under its prior $5M authorization.",
      caasDetail: "Model policy: Per Form 20-F Item 8, CAAS retains earnings for global expansion rather than paying regular dividends—and bought zero shares in FY25. Our model assumes $0 buybacks and 0% regular dividends across all scenarios; any future capital return is upside.",
      tags: ["$0.80 Special Dividend", "0 Shares in FY25", "$0 Buybacks / 0% Dividends"]
    },
    {
      id: "FIN-07", layer: "financials", layerName: "Financials & Capital", date: "Nov 12, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-778-eps-growth-third-quarter-2025-and-raises-full",
      sourceLabel: "Nasdaq / PRNewswire (Nov 12, 2025)",
      impact: "pos", impactLabel: "Beat-and-Raise History",
      title: "Q3 2025 Turning Point: +77.8% Earnings Growth & FY2025 Guidance Raised to $730M",
      summary: "In its final full quarterly report before FPI status, CAAS grew Q3 25 earnings/share +77.8% and raised FY25 revenue guidance from $700M to $730M—then beat even the raised target by +$35.7M ($765.7M actual).",
      caasDetail: "Illustrates management's pattern of conservative mid-year guidance followed by strong second-half seasonal beats.",
      tags: ["Q3 25 +77.8% Earnings", "Guidance Beat Pattern", "H2 Seasonality"]
    },

    /* === TRADE, REGULATION, ACCOUNTING & GOVERNANCE RISKS (9 Cards) === */
    {
      id: "RISK-01", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Feb–Jul 2026",
      sourceType: "Audited 20-F Item 3 & USTR Rules",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 20-F Item 3 & July 2026 Trade Law",
      impact: "high", impactLabel: "#1 Macro Risk (52.5%–62.5%)",
      title: "U.S. Tariff Stack on China Exports (62.5% Per Apr 20-F; Section 122 Lapsed Jul 24, 2026)",
      summary: "April 2026 Form 20-F Item 3 disclosed a 62.5% U.S. tariff stack (2.5% base duty + 25% Section 301 + 25% Section 232 + 10% temporary Section 122 after the U.S. Supreme Court struck down IEEPA). Section 122 expired by law July 24, 2026 (150-day limit); USTR backfilled non-Section-232 goods with 10%–12.5% Section 301 duties while Section 232 auto parts remain at 52.5% core China duties (up to 62.5%–65% on non-232 items).",
      caasDetail: "U.S. sales ($125.1M / 16.3% of FY25) still grew +3.5% in H1 26 via automaker cost-sharing; Saltillo targets USMCA localization (subject to 75% RVC execution).",
      tags: ["52.5%–62.5% Tariffs", "Section 122 Lapsed", "Section 232 / 301", "Mexico USMCA"]
    },
    {
      id: "RISK-02", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Eff. Model Year 2027 / 2030",
      sourceType: "U.S. Federal Regulation",
      sourceUrl: "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-E/part-791",
      sourceLabel: "15 CFR Part 791 (U.S. BIS Rule)",
      impact: "neg", impactLabel: "U.S. Software Constraint",
      title: "U.S. BIS Connected Vehicle Rule (15 CFR Part 791) — Connected & Autonomous Software Ban",
      summary: "Bans China-linked connected-vehicle systems and Level 3+ autonomous driving software (Model Year 2027) and connected hardware (Model Year 2030) in U.S. passenger cars (<10,001 lbs).",
      caasDetail: "Mechanical and EPS steering hardware are exempt from the connected-vehicle rule, though Level 3+ autonomous software rules may restrict China-owned autonomous steering software in the U.S.",
      tags: ["BIS 15 CFR 791", "Model Year 2027 / 2030", "Hardware Exempt", "Autonomous Software Watch"]
    },
    {
      id: "RISK-03", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Eff. Jul 1, 2026",
      sourceType: "China National Standard",
      sourceUrl: "https://openstd.samr.gov.cn/",
      sourceLabel: "China Mandatory Standard GB 17675-2025",
      impact: "pos", impactLabel: "SbW Regulatory Unlock",
      title: "China GB 17675-2025 Lifts Mechanical Steering Mandate (Unlocks Steer-by-Wire)",
      summary: "Effective July 1, 2026, repealed China's mandatory mechanical steering-shaft requirement. Early 2026 China SbW installs (59,400 units across Jan–Sept; 0.46% market share) were 85.1% held by foreign ZF and Nexteer.",
      caasDetail: "Unlocks a $650–$950/car TAM, though CAAS must compete against Nexteer (7 SOPs), Bosch Huayu, and Bethel (603596.SH) in 2027–2029.",
      tags: ["GB 17675-2025", "Steer-by-Wire", "ZF / Nexteer 85%", "Bethel / Huayu"]
    },
    {
      id: "RISK-04", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Sep 11, 2025",
      sourceType: "Official Press Release & 20-F Item 6.C",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-completes-redomiciliation-merger-2025-09-11",
      sourceLabel: "Nasdaq (Sep 11, 2025) & 20-F Item 6.C",
      impact: "neg", impactLabel: "FPI & Nasdaq Opt-Outs",
      title: "Cayman FPI Status, Semi-Annual Form 6-Ks & Nasdaq Home-Country Governance Opt-Outs",
      summary: "Cayman redomiciliation moved CAAS to semi-annual reporting and opted it out of Nasdaq Rules 5605(b), 5620, and 5635 (no mandatory shareholder votes for >20% share issuances, insider deals, or equity plans; 2.2M option pool extended to 2035). Form 20-F Note 21 retains U.S. federal corporate tax status.",
      caasDetail: "Per Item 4, Brazil, Mexico, Sentient, and Italy sit below mainland Hubei Henglong. Unlike a VIE shell, Cayman Section 238 gives dissenting investors statutory fair-value appraisal rights—anchoring our Severe Tail floor at $2.00/share (−54%).",
      tags: ["Cayman FPI", "Nasdaq 5635 Opt-Out", "Section 238 Appraisal", "Mainland Sub Chain"]
    },
    {
      id: "RISK-05", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Items 15, 16C & 16F",
      sourceType: "Audited Form 20-F Items 15–16F",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Items 15, 16C & 16F",
      impact: "neg", impactLabel: "No SOX 404(b) Audit",
      title: "Auditor Switch (PwC → Grant Thornton, −47% Fees) & Small-Float SOX 404(b) Exemption",
      summary: "Switched to PCAOB-registered Grant Thornton Zhitong for FY25 (clean opinion; zero PwC disagreements or ICFR weaknesses per Items 15–16F; fees cut −47% from $718k → $380k). Because CAAS's public float (~$46M) is under $75M, Grant Thornton is exempt from SOX 404(b) and does not separately audit ICFR.",
      caasDetail: "Leaving a Big-4 auditor without external ICFR attestation keeps institutional multiples discounted until multi-year continuity builds.",
      tags: ["Grant Thornton", "Zero PwC Disputes", "−47% Audit Fee", "No SOX 404(b)"]
    },
    {
      id: "RISK-06", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Notes 8, 21, 23 & 24",
      sourceType: "Audited 20-F Notes 8, 21, 23 & 24",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 20-F Notes 8, 21, 23 & 24",
      impact: "neg", impactLabel: "Governance & Cash Traps",
      title: "Chairman 57.3% Control, 62% Related-Party CapEx, LP Funds & China Cash Traps",
      summary: "In FY25, 62.3% of equipment CapEx ($23.2M/$37.2M) went to Chairman Hanlin Chen's entities (Hubei Wiselink $15.6M, Henglong Real Estate $2.2M); related-party sales and materials hit $42.9M; related-party receivables jumped +57.7% in H1 26 ($15.7M → $24.8M); and CAAS holds $38.9M in 5 LP funds plus $2.05M in Jinyu Hotel. Also RMB 585.2M (~$88M) China capital is restricted and $316.9M mainland earnings are indefinitely reinvested ($31.7M unrecorded WHT).",
      caasDetail: "Reflected directly in our 30% Base (65% Bear) ending-cash haircut and 56% Base (78% Bear) discount on $61.5M long-term investments.",
      tags: ["62% Related-Party CapEx", "Related-Party Receivables +58%", "RMB 585M Restricted", "Jinyu Hotel $2M"]
    },
    {
      id: "RISK-07", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Dec 2026 Market",
      sourceType: "Market & Filing Data",
      sourceUrl: "https://www.nasdaq.com/market-activity/stocks/caas",
      sourceLabel: "Nasdaq Market Activity (Dec 2026)",
      impact: "mix", impactLabel: "Institutional Lockout",
      title: "Micro-Cap Illiquidity (~12k Shares/Day ADTV) & Zero Sell-Side Coverage",
      summary: "With a 35.2% float (~10.6M shares / ~$46M) and ~$55k/day ADTV (~12k–13k shares/day), large funds cannot accumulate without moving the stock, and zero Wall Street analysts cover CAAS.",
      caasDetail: "Requires patient limit orders today, while creating sharp re-rating potential if earnings compounding or capital returns attract institutional volume.",
      tags: ["~12k Shares/Day", "$46M Float", "Zero Sell-Side", "Limit Orders Only"]
    },
    {
      id: "RISK-08", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Item 3 & Note 2",
      sourceType: "Audited Form 20-F Item 3 & Note 2",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Item 3 & Note 2",
      impact: "neg", impactLabel: "Stellantis 21.6% / BYD 16.2%",
      title: "Customer Concentration (Top 5 = 55.3%: Stellantis 21.6%, BYD 16.2%) & OEM Captives",
      summary: "Top 5 FY25 customers: Stellantis (21.6%, ~$165M), BYD (16.2%, ~$124M), Foton (6.8%), Chery (5.6%), GAC (5.1%). Stellantis and BYD hold 36.5% of total receivables (Note 2). CAAS also competes against Bosch Huayu, Bethel, and automaker captives (BYD FinDreams).",
      caasDetail: "Stellantis volume risk spans North America, Brazil, and Europe—partially offset by CAAS's rising gross margin (21.5% H1 26) and new platform wins.",
      tags: ["Stellantis 21.6%", "BYD 16.2%", "36.5% Receivables in Top 2", "BYD FinDreams"]
    },
    {
      id: "RISK-09", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Notes 2, 3, 5, 13 & 21",
      sourceType: "Audited 20-F Notes",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 20-F Notes 2, 3, 5, 13 & 21",
      impact: "neg", impactLabel: "Accounting & Tax Watch",
      title: "Warranty Reserves +39% ($49.3M), 172-Day DSO, Write-Offs 11x, U.S. OBBBA & HNTE Renewals",
      summary: "Five items to monitor: (1) Warranty reserves rose +39.4% ($35.3M → $49.3M; provisions 3.07% of sales, lifting FY25 OCF +$13.9M); (2) DSO hit 172 days at year-end 2025 (158 days H1 26; DPO 206 days), receivable write-offs rose 11x ($4.59M), inventory write-downs hit $11.0M; (3) July 2025 U.S. OBBBA trims Section 250 (50%→40%) and repeals the 10% tangible-factory exemption; (4) 5 of 8 China 15% HNTE certificates expired Dec 31, 2025 awaiting renewal; (5) $117.1M of factories and land are bank-mortgaged.",
      caasDetail: "Buffered directly in our model via 21% Base / 23% Bear ETR, 10.5% Base EBIT (balancing product-mix gains against rising D&A), and 2.8x sales-to-capital reinvestment.",
      tags: ["Warranty +39%", "172d DSO / 11x Write-Offs", "U.S. OBBBA Tax", "5 HNTE Renewals"]
    }
  ],

  /* 2031 Scenario Presets (7 visible sliders; $0 buybacks; 0% regular dividends) */
  scenarios: {
    bear: {
      name: "Bear",
      prob: 0.25,
      label: "Bear (25% weight) — Valuation trap (2.5x), 6.0% EBIT, 0% dividends, and 35% market credit on cash & long-term investments",
      revCagr: 2.0,
      ebit2031: 6.0,
      etr: 23.0,
      cashCredit: 35,
      exitMult: 2.5,
      divPayout: 0
    },
    base: {
      name: "Base",
      prob: 0.45,
      label: "Base (45% weight) — $900M to $1.38B (9.0% CAGR), 10.5% EBIT, 7.0x exit multiple, $0 buybacks & 0% dividends",
      revCagr: 9.0,
      ebit2031: 10.5,
      etr: 21.0,
      cashCredit: 70,
      exitMult: 7.0,
      divPayout: 0
    },
    bull: {
      name: "Bull",
      prob: 0.20,
      label: "Bull (20% weight) — Full 1M R-EPS + rear-wheel steering, Mexico & Steer-by-Wire ($1.77B), 12.5% EBIT & 10.0x multiple",
      revCagr: 14.5,
      ebit2031: 12.5,
      etr: 19.0,
      cashCredit: 85,
      exitMult: 10.0,
      divPayout: 0
    }
  },

  /* 80-Term Plain-English Glossary (Auto-Wired Everywhere Across Site & Explorer) */
  glossary: {
    eps: {
      title: "EPS — Electric Power Steering",
      body: "Steering powered by an electric motor and computer control unit instead of engine hydraulics. Mandatory for electric vehicles and driver-assistance features; reached 46.8% of CAAS H1 2026 sales."
    },
    ceps: {
      title: "C-EPS — Column-Assist Electric Power Steering",
      body: "Entry-to-mid-tier electric steering with the motor mounted on the steering column (~$130–$160 selling price). CAAS won 300k/yr C-EPS contracts in both Europe and South America."
    },
    dpeps: {
      title: "DP-EPS — Dual-Pinion Electric Power Steering",
      body: "Higher-load electric steering using a second dedicated pinion gear on the steering rack (~$210–$260 selling price). CAAS was the first domestic DP-EPS supplier to the BYD Tang."
    },
    reps: {
      title: "R-EPS — Rack-Assist Electric Power Steering",
      body: "Heavy-load electric steering with a belt-driven motor mounted directly on the steering rack (~$320–$380 selling price). CAAS won a >$100M/yr European automaker award and is scaling capacity to 1M units by 2030."
    },
    sbw: {
      title: "SbW — Steer-by-Wire",
      body: "Next-generation steering eliminating the physical metal shaft between wheel and tires via redundant electrical signals (~$650–$950 selling price). Authorized in China starting July 1, 2026 under GB 17675-2025."
    },
    rws: {
      title: "RWS — Rear-Wheel Active Steering",
      body: "Additional electric actuator on the rear axle for tighter turning and highway stability—pure incremental content (+$250–$350/car) on top of front steering."
    },
    hps: {
      title: "HPS — Hydraulic Power Steering",
      body: "Traditional engine-driven hydraulic steering (~$95–$120 selling price). Still used in gasoline cars and trucks, acting as CAAS's steady cash-generating base."
    },
    ircb: {
      title: "iRCB — Intelligent Recirculating Ball Steering",
      body: "Electro-hydraulic assisted heavy-truck steering supporting Level 2+ lane-keeping while saving ~RMB 36,000/yr in operating and fuel costs per truck."
    },
    ercb: {
      title: "eRCB — Electric Recirculating Ball Steering",
      body: "Fully electric high-torque commercial truck and bus steering powered by >20 N·m brushless motors built by 51%-owned Wuhan Hyoseong."
    },
    ecu: {
      title: "ECU — Electronic Control Unit",
      body: "The onboard automotive computer board that reads steering-torque sensors and commands the electric assist motor. CAAS builds ECUs in-house via 85%-owned Wuhan Chuguanjie."
    },
    adas: {
      title: "ADAS — Advanced Driver-Assistance Systems",
      body: "Safety and semi-autonomous driving features such as lane-keep assist, automatic parking, and highway autopilot (Levels 2–3), all of which require electric power steering."
    },
    ice: {
      title: "ICE — Internal Combustion Engine",
      body: "Traditional gasoline or diesel-powered vehicles (as opposed to battery-electric or plug-in hybrid New Energy Vehicles)."
    },
    asp: {
      title: "ASP — Average Selling Price",
      body: "Average revenue earned per steering unit shipped. Moving from legacy HPS (~$108) to R-EPS (~$350) or Steer-by-Wire (~$800) multiplies revenue per car 3x–7x."
    },
    bom: {
      title: "BOM — Bill of Materials",
      body: "Total cost of all parts and subsystems inside a finished vehicle. Smart electric vehicles carry 2.8x–5.0x higher chassis/steering content than legacy gasoline sedans."
    },
    tam: {
      title: "TAM — Total Addressable Market",
      body: "The total annual global revenue pool for automotive steering systems (~$37.6B in 2026E, growing toward $42.2B by 2030E)."
    },
    asild: {
      title: "ISO 26262 ASIL-D (Functional Safety)",
      body: "Strictest automotive functional safety certification (<10 failures per billion hours). Achieved by CAAS's redundant AP04 steering platform via UL Solutions in Oct 2026."
    },
    aspice: {
      title: "ASPICE 4.0 CL2 (Software Maturity)",
      body: "European automaker benchmark auditing embedded software engineering quality. CAAS's AP04 passed a joint European automaker and UL Solutions audit in Oct 2026."
    },
    dvpv: {
      title: "DV / PV — Design & Production Validation",
      body: "Strict automaker durability, environmental, and crash tests required before mass shipments. CAAS's European EPS line passed 65 of 66 DV/PV tests on first try."
    },
    ppap: {
      title: "PPAP — Production Part Approval Process",
      body: "Formal automaker sign-off verifying a new factory (such as Saltillo, Mexico) can mass-produce safety parts at consistent zero-defect quality—typically 12–18 months."
    },
    sop: {
      title: "SOP — Start of Production",
      body: "The milestone when a validated automotive component enters full commercial mass production on an automaker's vehicle platform."
    },
    oem: {
      title: "OEM — Original Equipment Manufacturer",
      body: "The automaker designing and assembling finished vehicles (e.g., Stellantis, BYD, Foton, Chery, GAC, Ford, Geely, Volkswagen)."
    },
    tier1: {
      title: "Tier-1 Supplier",
      body: "A systems manufacturer designing, crash-validating, and shipping complete safety-critical assemblies directly to automaker factories."
    },
    mou: {
      title: "MoU — Memorandum of Understanding",
      body: "A formal cooperation framework signaling commercial intent before binding unit-volume supply contracts are signed (such as CAAS's Malaysia SP25 agreement with KYB-UMW)."
    },
    usmca: {
      title: "USMCA — U.S.-Mexico-Canada Agreement",
      body: "North American free-trade pact exempting Mexican-built auto components meeting 75% Regional Value Content from China-origin U.S. tariffs."
    },
    rvc: {
      title: "RVC — Regional Value Content (USMCA 75% Rule)",
      body: "The share of a component's manufacturing value that must originate inside North America (75% for core auto parts) to enter the U.S. duty-free from Mexico under USMCA."
    },
    bis791: {
      title: "U.S. BIS Rule (15 CFR Part 791)",
      body: "U.S. Commerce Dept. national-security rule banning China-linked connected-vehicle and Level 3+ autonomous software (Model Year 2027) and connected hardware (Model Year 2030) in U.S. cars. Mechanical and EPS hardware are exempt."
    },
    gb17675: {
      title: "China GB 17675-2025",
      body: "China's mandatory steering standard (effective July 1, 2026) repealing the physical steering-shaft requirement and authorizing Steer-by-Wire mass production."
    },
    sec301: {
      title: "U.S. Section 301 Tariffs (25%+)",
      body: "China-specific U.S. tariffs under the Trade Act of 1974 (25% on Chinese steering parts since 2018, plus July 24, 2026 10%–12.5% duties on non-Section-232 goods)."
    },
    sec232: {
      title: "U.S. Section 232 Auto Parts Tariffs (25%)",
      body: "U.S. national-security tariff on imported auto parts effective May 3, 2025 (with USMCA Mexican content carve-outs), motivating CAAS's Saltillo, Mexico plant."
    },
    sec122: {
      title: "U.S. Section 122 Surcharge (Expired Jul 24, 2026)",
      body: "Temporary 10% global tariff (Feb 24–Jul 24, 2026) invoked after the U.S. Supreme Court struck down IEEPA tariffs; cited in CAAS's Apr 2026 20-F before expiring at its 150-day limit."
    },
    ieepa: {
      title: "IEEPA — U.S. Supreme Court Tariff Ruling (Feb 2026)",
      body: "Feb 20, 2026 U.S. Supreme Court ruling striking down broad emergency IEEPA tariffs, prompting the temporary 150-day Section 122 surcharge and July 24 Section 301 backfill."
    },
    ustr: {
      title: "USTR — Office of the U.S. Trade Representative",
      body: "The U.S. executive agency responsible for administering Section 301 China tariffs and bilateral trade policy."
    },
    cpca: {
      title: "CPCA — China Passenger Car Association",
      body: "China's primary industry body tracking monthly retail passenger-car sales to consumers (distinct from factory wholesale shipment figures)."
    },
    mes: {
      title: "MES / AGV / Poka-Yoke Automation",
      body: "Manufacturing Execution Systems (digital shop-floor tracking), Automated Guided Vehicles (factory robots), and vision error-proofing deployed on CAAS's automated lines."
    },
    ttm: {
      title: "TTM — Trailing Twelve Months",
      body: "Combined results over the most recent twelve months (July 1, 2025 – June 30, 2026), removing first-half vs. second-half seasonal swings."
    },
    yoy: {
      title: "YoY — Year-over-Year",
      body: "Percentage change compared with the exact same period one year earlier (for example, H1 2026 compared against H1 2025)."
    },
    gaap: {
      title: "U.S. GAAP — Accounting Standards",
      body: "Generally Accepted Accounting Principles—the official U.S. accounting rules governing CAAS's audited SEC financial statements."
    },
    asc810: {
      title: "ASC 810 — Consolidation Accounting",
      body: "U.S. GAAP rule governing how parent companies record subsidiary equity changes when an outside partner (such as Japan's KYB) invests cash directly into a joint venture."
    },
    vat: {
      title: "VAT — Value-Added Tax (13% in China)",
      body: "China's 13% consumption tax on manufactured goods. Group revenue targets quoted including VAT are divided by 1.13 to compare cleanly with U.S. GAAP net sales."
    },
    ebit: {
      title: "EBIT — Operating Income",
      body: "Core operating profit before interest, currency swings, other income, and taxes. CAAS reached $75.3M TTM EBIT (9.0%) and $43.3M H1 2026 EBIT (10.5%)."
    },
    nopat: {
      title: "Parent-Attributable NOPAT",
      body: "Consolidated EBIT × (1 − Effective Tax Rate) × (1 − 14.0% NCI share). Isolates after-tax operating profit belonging strictly to CAAS common shareholders."
    },
    cogs: {
      title: "COGS — Cost of Goods Sold",
      body: "Direct factory costs to build steering units (steel, motors, chips, labor, and plant depreciation). Gross Profit = Revenue minus COGS (21.5% gross margin in H1 2026)."
    },
    da: {
      title: "D&A — Depreciation & Amortization",
      body: "Non-cash accounting expense spreading factory machinery and tooling costs over their useful life ($14.3M FY25; $7.8M H1 2026)."
    },
    capex: {
      title: "CapEx — Capital Expenditures",
      body: "Cash spent on factories, production equipment, tooling, and intangible assets to maintain or expand manufacturing capacity ($40.3M FY25; $33.6M H1 2026 including Saltillo)."
    },
    cip: {
      title: "CIP — Construction in Progress",
      body: "Capital spent on factories and production lines still being built or installed (such as Saltillo, Mexico and new R-EPS lines) before they enter production and begin depreciating."
    },
    nwc: {
      title: "NWC — Net Working Capital",
      body: "Short-term operating liquidity: Current Assets minus Current Liabilities ($249.8M at June 30, 2026—almost twice CAAS's $130.0M market cap)."
    },
    fcf: {
      title: "FCF — Free Cash Flow",
      body: "Operating Cash Flow minus total Capital Expenditures (equipment + intangibles). Audited FY25 FCF = $71.3M (54.8% yield), TTM FCF = $55.0M (42.3%), and 3-year FY23–25 cumulative FCF = $34.8M."
    },
    ocf: {
      title: "OCF — Operating Cash Flow",
      body: "Actual cash collected from operations ($111.6M FY25; $110.4M TTM). Structurally heavier in the second half (~44% H1 / ~56% H2)."
    },
    dso: {
      title: "DSO — Days Sales Outstanding",
      body: "Average number of days to collect cash from customers after a sale (Receivables ÷ Annual Sales × 365). CAAS hit 172 days at year-end 2025 (158 days H1 26) largely because Chinese automakers pay via 3–6 month bank acceptance bills."
    },
    dpo: {
      title: "DPO — Days Payable Outstanding",
      body: "Average number of days a company takes to pay its own parts suppliers (Payables ÷ Annual COGS × 365). CAAS reached 206 days at year-end 2025—matching China's auto supply-chain bank-bill norm and offsetting customer collection times."
    },
    ev: {
      title: "EV — Enterprise Value",
      body: "Market Cap minus Excess Net Cash. Consolidated unpledged net cash ($139.7M) implies −$9.6M EV; after 14% NCI, +$20M H2 2026E FCF, and a $36.0M operating buffer, starting model EV is $25.9M (0.34x TTM EBIT)."
    },
    nav: {
      title: "NAV — Net Asset Value",
      body: "Estimated realizable value of non-operating investments after deducting unfunded commitments and applying a valuation haircut ($38.2M estimated NAV on $61.5M long-term investments)."
    },
    nci: {
      title: "NCI — Non-Controlling Interest (Minority Share)",
      body: "Outside joint-venture partners' ownership share of subsidiary profits and cash—principally KYB's 40% stake in Henglong KYB and Hyoseong's 49% stake in Wuhan Hyoseong. Applied uniformly at 14.0% to both earnings and opening net cash (matching 14.1% TTM actual)."
    },
    pledged: {
      title: "Pledged Cash (Excluded from Net Cash)",
      body: "Bank cash held as collateral backing supplier acceptance notes ($57.2M at June 30, 2026). Excluded 100% from our net-cash calculation."
    },
    hnte: {
      title: "HNTE — High & New Technology Enterprise (15%)",
      body: "China's preferential 15% corporate tax rate (vs. 25% standard). Eight CAAS China plants qualify; 5 certificates expired Dec 31, 2025 awaiting 2026 renewal."
    },
    gilti: {
      title: "U.S. Tax Status & GILTI",
      body: "Per Form 20-F Note 21, CAAS remains treated as a U.S. corporation for U.S. federal income tax purposes after its Cayman merger ($0.8M GILTI minimum tax on foreign profits in FY25)."
    },
    obbba: {
      title: "U.S. OBBBA — 2025 Tax Act (One Big Beautiful Bill Act)",
      body: "July 2025 U.S. tax law trimming the Section 250 foreign-income deduction (50% → 40%) and repealing the 10% tangible-factory exemption—buffered in our 21% Base / 23% Bear effective tax rate."
    },
    tcja: {
      title: "2017 U.S. TCJA Transition Tax ($35.1M Paid Off)",
      body: "One-time $35.1M U.S. deemed-repatriation tax paid over 8 annual installments; the final $8.8M was paid in 2025, freeing +$8.8M/yr cash starting in 2026."
    },
    fpi: {
      title: "FPI — Foreign Private Issuer",
      body: "SEC status gained via CAAS's Sept 2025 Cayman redomiciliation: permits semi-annual Form 6-K reporting and Nasdaq home-country governance opt-outs (Rules 5605(b), 5620, 5635)."
    },
    sox: {
      title: "SOX 404(b) — Sarbanes-Oxley Audit Rule",
      body: "U.S. law requiring large public companies' external auditors to audit internal financial controls separately. Because CAAS's public float (~$46M) is below $75M, it is legally exempt."
    },
    icfr: {
      title: "ICFR — Internal Control Over Financial Reporting",
      body: "The internal accounting checks and safeguards designed to prevent financial misstatements. Under the SOX 404(b) small-float exemption, Grant Thornton audits financial statements but does not separately attest to ICFR."
    },
    pcaob: {
      title: "PCAOB — U.S. Audit Regulator",
      body: "Public Company Accounting Oversight Board—the U.S. watchdog that inspects auditors of Nasdaq-listed companies. CAAS's auditor Grant Thornton Zhitong is PCAOB-registered."
    },
    sec: {
      title: "SEC — U.S. Securities & Exchange Commission",
      body: "The U.S. federal securities regulator where CAAS files audited annual Form 20-F reports and semi-annual Form 6-K financial updates."
    },
    sec238: {
      title: "Cayman Companies Act Section 238",
      body: "Statutory right enabling dissenting minority shareholders in a Cayman take-private merger to petition the court for an independent fair-value appraisal—providing real downside protection against lowball buyouts."
    },
    otc: {
      title: "OTC — Over-the-Counter Market",
      body: "Off-exchange trading venues where delisted stocks trade with much lower liquidity and wider bid-ask spreads—priced into our 10% Severe Tail ($2.00/share)."
    },
    vie: {
      title: "VIE — Variable Interest Entity (CAAS Has None)",
      body: "Contractual shell used by Chinese internet depositary receipts (like Alibaba or Tencent). CAAS has zero VIEs—shareholders hold direct legal equity in Cayman CAAS (note: overseas operating units sit below mainland Hubei Henglong)."
    },
    ads: {
      title: "ADS — American Depositary Share (CAAS Has None)",
      body: "A U.S.-traded bank certificate representing underlying foreign stock. CAAS shareholders own direct ordinary shares on Nasdaq with no depositary bank fees."
    },
    wht: {
      title: "WHT — China Dividend Withholding Tax (10%)",
      body: "China's 10% withholding tax on mainland profits remitted to foreign holding companies (applied in the sandbox if you test a dividend payout above 0%)."
    },
    etr: {
      title: "ETR — Effective Tax Rate",
      body: "Income tax divided by pre-tax income (18.9% FY25; 21.3% H1 2026). Modeled at 21.0% Base and 23.0% Bear."
    },
    pb: {
      title: "P/B — Price-to-Book Ratio (0.29x / 0.34x Adj.)",
      body: "$4.31 ÷ $14.71 H1 2026 parent book value per share = 0.29x reported P/B (or 0.34x excluding all $61.5M of long-term investments)."
    },
    pe: {
      title: "P/E — Price-to-Earnings Ratio",
      body: "$4.31 ÷ $1.90 TTM earnings per share = 2.27x TTM P/E (3.04x FY2025 audited earnings of $1.42)—less than half CAAS's 2012–2016 profitable-cycle P/E of 4.5x–6.9x."
    },
    roic: {
      title: "ROIC — Return on Invested Capital",
      body: "After-tax EBIT divided by Operating Invested Capital (keeping pledged cash in working capital). Audited FY25 Sales/Invested Capital = 2.86x (16.2% FY25 / 22.0% TTM ROIC)."
    },
    roe: {
      title: "ROE — Return on Equity",
      body: "Parent net income divided by shareholders' book equity—measures how much profit a company earns per dollar of shareholder equity."
    },
    moic: {
      title: "MOIC — Multiple on Invested Capital",
      body: "Cumulative USD proceeds (2031 share price plus any net dividends) divided by the $4.31 entry price. Base case: $32.06 ÷ $4.31 = 7.44x."
    },
    irr: {
      title: "IRR — Internal Rate of Return",
      body: "Annualized compound return accounting for the exact timing of any cash dividends and the 2031 terminal exit price."
    },
    cagr: {
      title: "CAGR — Compound Annual Growth Rate",
      body: "Smoothed annual growth rate over the 5-year model horizon (Jan 1, 2027 – Dec 31, 2031): Base 9.0% compounds $900.0M to $1,384.8M."
    },
    adtv: {
      title: "ADTV — Average Daily Trading Volume",
      body: "CAAS trades ~12k–13k shares/day (~$55k/day), locking out large funds and requiring patient limit orders."
    },
    lp: {
      title: "LP — Limited Partnership Venture Funds",
      body: "Five domestic Chinese venture funds ($38.9M year-end 2025 carrying value; zero impairments; $6.54M cash returned across FY25–H1 26), valued inside our steeply discounted long-term investments NAV."
    },
    sbc: {
      title: "SBC — Stock-Based Compensation",
      body: "Zero options granted in FY24–FY25 and final 7,500 expired early 2026 (0% baseline dilution; 2.2M pool extended to 2035 is stress-tested at +1.5%/yr)."
    },
    base_irr_split: {
      title: "Base Case Annual Return (+49.4%/yr)",
      body: "Per Form 20-F Item 8, CAAS retains earnings to fund global expansion rather than paying regular dividends—so 100% of Base's +49.4%/yr IRR comes from share-price compounding ($4.31 → $32.06)."
    }
  }
};
