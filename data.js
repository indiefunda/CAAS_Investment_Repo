/* ==========================================================================
   CAAS (NASDAQ: CAAS) — Structured Research Data, 32-Card Contract/Risk Index,
   Global Steering Peers, Industry Exhibits, 46-Term Glossary & 2031 Presets
   All figures in USD unless explicitly noted. Market close: Dec 24, 2026 ($4.31)
   ========================================================================== */

window.CAAS_DATA = {
  meta: {
    ticker: "CAAS",
    priceUsd: 4.31,
    sharesM: 30.170702,
    // 2031 Valuation Engine Anchors (exact 1:1 mirror of review/model_caas_2031.py)
    revY0: 900.0,            // Seasonally-adjusted FY2026E ($412.5M H1 / 44.84% FY25 H1 share = $919.9M; Q3 EPS units +40.1%)
    ebitY0Pct: 9.0,          // Normalized FY26E EBIT margin (TTM H1 26 = 9.02%; 150 bps below H1 26's 10.50%)
    excessCash0: 88.69,      // $139.67M consol unpledged - $14.98M NCI (10.72%) - $36.00M (4% of $900M) buffer
    salesToCap: 2.8,         // Stricter than audited FY25 2.86x Sales / Operating Invested Capital
    maintNetCapexPct: 0.004, // Ongoing net automation/tooling CapEx above D&A
    cashYield: 0.015,        // 1.5% pre-tax yield on surplus net cash (matches audited FY25 1.43% cash/deposit yield)
    debtCost: 0.040,         // 4.0% pre-tax borrowing cost if cash goes negative in extreme stress states
    whtRate: 0.10,           // 10% PRC dividend withholding tax
    catRecoveryUsd: 1.00     // Year-3 distressed OTC / lowball Cayman take-private floor (~0.07x book)
  },

  /* Historical Annual & Half-Year Operating Trajectory (USD Millions) */
  historicalSeries: {
    labels: ["FY2023", "FY2024", "FY2025", "H1 2025", "H2 2025", "H1 2026", "TTM H1 26"],
    epsRev:  [194.8, 253.0, 317.5, 145.9, 171.6, 192.9, 364.5],
    tradRev: [381.6, 397.9, 448.2, 197.4, 250.8, 219.6, 470.4],
    ebitPct: [6.8,   6.2,   7.0,   6.3,   7.6,   10.5,  9.0]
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
    /* Pure Operating Margin (EBIT %) vs YoY Growth — Apples-to-Apples TTM/FY (excludes peers without reported EBIT) */
    globalMarginGrowth: {
      labels: ["CAAS (TTM)*", "KYB AC (9M)", "Nexteer (TTM)", "HL Mando (FY25/TTM)", "NSK Steering (H1)", "JTEKT Auto (FY25)", "ZF Group (FY25)"],
      ebitMarginPct: [9.0,  6.8,  4.7, 3.8, 3.5, 3.0, -3.5],
      revGrowthPct:  [20.0, 12.0, 3.9, 1.9, 0.0, 1.5, -8.0]
    }
  },

  /* Bottom-Up FY2025 -> 2031 Base Revenue Bridge (Exact Arithmetic Sum: 765.7 + 766.0 - 114.9 = 1416.8) */
  pipelineBridge: {
    labels: [
      "FY2025 Actual",
      "Europe C-EPS\n(300k units)",
      "Global R-EPS &\nAP04 (EU+CN)",
      "Brazil C-EPS\n(300k / $40M)",
      "China C/DP-EPS\nCore & RWS",
      "CV iRCB &\nHyoseong eRCB",
      "ASEAN, Mexico &\nEarly SbW",
      "OEM Price-Down\n& Risk Haircut",
      "2031 Base\nModel Target"
    ],
    values:  [765.7, 42.0, 190.0, 40.0, 244.0, 110.0, 140.0, -114.9, 1416.8],
    isTotal: [true, false, false, false, false, false, false, false, true],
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
      ebitMarginPct: [9.0,  4.7,  null], // Shibao reports Net Margin (5.8% 9M / 4.7% TTM), not comparable EBIT
      netMarginPct:  [6.9,  3.7,  5.8],
      peRatio:       [2.27, 13.2, 12.0],
      pbRatio:       [0.29, 0.74, 0.95]
    },
    japanSegments: {
      labels: ["CAAS\n(TTM H1 26)*", "KYB AC Auto\n(9M FY26)", "NSK Steering\n(H1 FY26)", "NSK Auto\n(H1 FY26)", "JTEKT Auto\n(FY25)"],
      marginPct: [9.0, 6.77, 3.46, 4.54, 2.96],
      salesUsdB: [0.90, 2.08, 1.10, 2.48, 8.82] // CAAS = $0.90B seasonally-adjusted FY26E (never naive H1x2)
    },
    koreaTrend: {
      labels: ["FY2023", "FY2024", "FY2025", "Latest 2026\n(CAAS TTM / Mando Q3)"],
      caasEbit:  [6.8, 6.2, 7.0, 9.0],  // TTM H1 2026 = 9.0% (H1 26 standalone = 10.5%; FPI does not report Q3 EBIT)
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
      summary: "CAAS won its first high-load Rack-Assist EPS (R-EPS) production contract from a major European automaker, with management explicitly disclosing >$100M in projected annual sales starting in 2027. To support the ramp, CAAS is scaling R-EPS capacity from 100k units (2024) to 250k (2025), 400k+ (2027), and >1,000,000 units by 2030.",
      caasDetail: "Mathematical impact: Scaling from 250k (2025) to 1,000k capacity by 2030 adds +750k incremental units × ~$340 R-EPS ASP = +$255M full potential (modeled at +$190M in 2031 Base), directly displacing distressed German incumbents (ZF/Bosch Steering) inside Europe.",
      tags: ["Europe OEM", "R-EPS", "2027 SOP", "1M Capacity 2030"]
    },
    {
      id: "OEM-02", layer: "contracts", layerName: "OEM Contract & Plant", date: "May 18, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-began-volume-shipment-eps-systems-global-automaker-europe",
      sourceLabel: "Nasdaq / PRNewswire (May 18, 2026)",
      impact: "pos", impactLabel: "+$40M–$44M/yr Live",
      title: "Volume Shipments Begin to Global Automaker in Europe (~300,000 Units/Yr)",
      summary: "CAAS began mass-production volume shipments of Column-Assist EPS systems for two new European vehicle models from a global automaker, targeting ~300,000 units annually. The program passed 65 of 66 DV/PV validation tests on the first pass using an automated line integrating MES, AGVs, computer vision Poka-Yoke, and 100% robotic inspection.",
      caasDetail: "Mathematical impact: 300,000 units/yr × ~$140 C-EPS ASP = +$42M/yr of high-visibility European revenue already ramping in H2 2026–2028—and management noted this European launch helped CAAS win South America's 300k-unit C-EPS award.",
      tags: ["Europe", "C-EPS", "300k Units/Yr", "Live Shipments"]
    },
    {
      id: "OEM-03", layer: "contracts", layerName: "OEM Contract & Plant", date: "Dec 17, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-awarded-first-south-american-eps-contract-2025-12-17",
      sourceLabel: "Nasdaq / PRNewswire (Dec 17, 2025)",
      impact: "pos", impactLabel: "+$40M/yr Confirmed",
      title: "First South American C-EPS Contract (>300,000 Units/Yr, Early 2028 SOP)",
      summary: "Won CAAS's first large-scale C-EPS vehicle platform contract from a leading South American automaker (>300,000 units/yr planned volume; mass production early 2028). CAAS already holds >30% local steering share in Brazil ($68.7M FY2025 revenue at 20.5% segment gross margin).",
      caasDetail: "Mathematical impact & nuance: CFO Jie Li confirmed ~$40M/yr incremental revenue (~$133/unit ASP). Per 20-F Note 26, Brazil Henglong (94.19% owned, 80 staff) currently operates primarily as an import/trading entity ($195k FY25 CapEx), meaning 2028 C-EPS will either ship from China kits or require localized assembly CapEx.",
      tags: ["Brazil / South America", "C-EPS", ">300k Units/Yr", "Early 2028 SOP"]
    },
    {
      id: "OEM-04", layer: "contracts", layerName: "OEM Contract & Plant", date: "Mar 20, 2026",
      sourceType: "Audited Form 20-F Note 27",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Note 27 & H1 2026 Call",
      impact: "pos", impactLabel: "USMCA Tariff Shield",
      title: "$15.8M Saltillo, Mexico Plant Acquisition (Henglong Mexico — USMCA Hub)",
      summary: "On March 20–21, 2026, wholly-owned CHL Mexico / Henglong Mexico paid $15.8M ($14.0M property + $1.8M taxes) to acquire industrial land and facilities in Derramadero, Saltillo, Coahuila—directly adjacent to Stellantis's major Saltillo truck and van manufacturing complex.",
      caasDetail: "Strategic math & execution watch: Protects CAAS's $125.1M North America revenue (16.3% of FY25) from the 52.5%–62.5% China-origin U.S. tariff stack, unlocking net NA expansion in 2027–2028. Caveat: $15.8M buys the land/shell; equipping EPS lines and meeting USMCA 75% regional value content (RVC) requires ~$20M–$40M incremental CapEx (fully absorbed in our 2.8x sales-to-capital model).",
      tags: ["Saltillo Mexico", "$15.8M Shell", "USMCA 75% RVC", "Stellantis / Ford"]
    },
    {
      id: "OEM-05", layer: "contracts", layerName: "OEM Contract & Plant", date: "Nov 3, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-signs-strategic-cooperation-mou-kyb-umw-advance-high-end",
      sourceLabel: "Nasdaq / PRNewswire (Nov 3, 2025)",
      impact: "pos", impactLabel: "ASEAN Expansion",
      title: "Strategic Cooperation MoU with KYB-UMW Malaysia (SP25 Serendah Plant)",
      summary: "Signed strategic MoU with KYB-UMW Malaysia Sdn. Bhd. (owned by Japan's KYB and Malaysia's UMW) leveraging KYB-UMW's new SP25 plant at its Serendah campus (completed Dec 2025 / operational 2026) to localize steering production for Perodua (~350k+ vehicles/yr) and ASEAN OEM/aftermarket channels.",
      caasDetail: "Strategic math: Capital-light entry into ASEAN via CAAS's existing 40% JV partner KYB; modeled at +$40M/yr Base (+$55M Bull) by 2031 while bypassing Southeast Asian import duties.",
      tags: ["Malaysia", "KYB-UMW", "Perodua / ASEAN", "SP25 Plant"]
    },
    {
      id: "OEM-06", layer: "contracts", layerName: "OEM Contract & Plant", date: "Oct 5, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-fully-redundant-ap04-eps-platform-meets-aspice-40-cl2-joint",
      sourceLabel: "Nasdaq / PRNewswire (Oct 5, 2026)",
      impact: "pos", impactLabel: "China OEM R-EPS Win",
      title: "Leading China OEM Mainstream R-EPS Platform Award (Alongside AP04 Audit)",
      summary: "Disclosed inside the Oct 5, 2026 ASPICE 4.0 CL2 press release, CAAS won development rights for a leading Chinese automaker's mainstream R-EPS vehicle platform—proof that European ASIL-D/ASPICE certification is directly converting into high-ASP domestic EV awards.",
      caasDetail: "Validates dual-market leverage: R-EPS carries 2.2x–2.5x the ASP of C-EPS and historically belonged to Bosch Huayu, ZF, and Nexteer inside China. Counted strictly inside Row 2 of our revenue bridge (zero double-counting).",
      tags: ["China OEM", "R-EPS Award", "AP04 Platform", "Import Substitution"]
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
      summary: "Expanded CAAS's 20-year partnership with BYD (>3 million steering systems supplied historically) across C-EPS, DP-EPS, and R-EPS platforms, making CAAS the first domestic DP-EPS supplier for the flagship BYD Tang. Per 20-F Item 3, BYD reached 16.2% of CAAS's FY2025 consolidated sales ($124M).",
      caasDetail: "Together with Chery (5.6% FY25; Wuhu EPS units +138.6% YoY in Q3 2026), Geely, and GAC (5.1%), BYD anchors CAAS's domestic NEV scale as China NEV penetration reached 49.6% in H1 2026.",
      tags: ["BYD 16.2%", "DP-EPS / R-EPS", "Chery (+139%)", "NEV Anchor"]
    },
    {
      id: "OEM-08", layer: "contracts", layerName: "OEM Contract & Plant", date: "Jan 7, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-wins-supplier-awards-leading-oems-2025-01-07",
      sourceLabel: "Nasdaq / PRNewswire (Jan 7, 2025)",
      impact: "pos", impactLabel: "CV +42.9% H1 26",
      title: "Foton Motor (6.8% Sales) & Shaanxi Heavy Truck Top Supplier Awards (Jiulong CV Boom)",
      summary: "Recognized with top quality and strategic supplier awards from China's leading commercial vehicle OEMs—Foton Motor (#3 CAAS customer at 6.8% of FY25 sales) and Shaanxi Heavy Truck. Wholly-owned Jiulong CV subsidiary subsequently grew +28.9% in FY2025 ($92.3M) and accelerated +42.9% YoY to $61.7M in H1 2026.",
      caasDetail: "Heavy-duty trucks and buses are upgrading rapidly from pure HPS to electro-hydraulic iRCB/eRCB steering—driving higher ASP and margin at 100%-owned Jiulong.",
      tags: ["Foton 6.8%", "Shaanxi Heavy Truck", "Jiulong 100%", "CV +42.9%"]
    },

    /* === TECH, CERTIFICATIONS & 2030 STRATEGIC PLAN (8 Cards) === */
    {
      id: "TECH-01", layer: "tech", layerName: "Tech & 2030 Plan", date: "Jan 6, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-2026-2030-strategic-plan-2026-01-06",
      sourceLabel: "Nasdaq / PRNewswire (Jan 6, 2026)",
      impact: "pos", impactLabel: ">RMB 20B Group Goal",
      title: "2026–2030 Strategic Plan ('23144'): >RMB 20 Billion Sales Target (Incl. VAT)",
      summary: "Unveiled the 2026–2030 '23144' plan for Hubei Henglong Enterprise Group (with CAAS as core member): targeting >RMB 20B incl. VAT (~RMB 17.7B ex-13% VAT ≈ $2.65B USD) via 2 pillars (Domestic + Global), 3 hubs (China, Americas, Europe), 1 digital/AI core, 4 product lines (EPS/R-EPS, SbW/RWS, CV iRCB/eRCB, Motors/ECUs), and 4 operational upgrades.",
      caasDetail: "Critical distinction: The >RMB 20B target applies to Hubei Henglong Enterprise Group (including non-listed affiliates). Our 2031 CAAS Base model assumes $1,416.8M (~53.5% of Group's ex-VAT target) and Bull assumes $1,810.2M (~68.3%).",
      tags: ["23144 Plan", ">RMB 20B Group", "Global 3-Hub", "Zero-Defect"]
    },
    {
      id: "TECH-02", layer: "tech", layerName: "Tech & 2030 Plan", date: "Oct 9, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-fully-redundant-ap04-eps-platform-receives-ul-iso-26262-asil",
      sourceLabel: "Nasdaq / PRNewswire (Oct 9, 2026)",
      impact: "pos", impactLabel: "ASIL-D Certified",
      title: "AP04 Redundant EPS Platform Achieves UL ISO 26262:2018 ASIL-D Certification",
      summary: "CAAS's self-developed fully redundant AP04 EPS platform passed UL Solutions' ISO 26262:2018 ASIL-D certification—the automotive industry's highest functional safety standard (<10 FIT hardware failure rate, SPFM ≥99%, LFM ≥90%)—with European mass production scheduled for Q4 2026.",
      caasDetail: "Why it matters: ASIL-D redundant architecture is a non-negotiable ticket to bid on European Tier-1 OEM platforms and L2+/L3 autonomous vehicles, permanently moving CAAS out of the low-end commodity tier.",
      tags: ["ISO 26262 ASIL-D", "UL Solutions", "AP04 Redundant", "Q4 2026 EU SOP"]
    },
    {
      id: "TECH-03", layer: "tech", layerName: "Tech & 2030 Plan", date: "Oct 5, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-fully-redundant-ap04-eps-platform-meets-aspice-40-cl2-joint",
      sourceLabel: "Nasdaq / PRNewswire (Oct 5, 2026)",
      impact: "pos", impactLabel: "ASPICE 4.0 CL2",
      title: "AP04 Redundant EPS Passes ASPICE 4.0 CL2 Joint European OEM + UL Audit",
      summary: "Achieved ASPICE 4.0 Capability Level 2 across 16 software/system engineering process areas in a joint assessment conducted directly by a European OEM and UL Solutions—proving CAAS's embedded software maturity.",
      caasDetail: "Removes the #1 Western OEM objection to Chinese steering suppliers (software lifecycle traceability & safety governance), accelerating RFQ invitations across Europe.",
      tags: ["ASPICE 4.0 CL2", "Embedded Software", "European OEM Audit"]
    },
    {
      id: "TECH-04", layer: "tech", layerName: "Tech & 2030 Plan", date: "Oct 21, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/caas-introduces-rear-wheel-active-steering-technology-upper-mass-market-evs-china",
      sourceLabel: "Nasdaq / PRNewswire (Oct 21, 2025)",
      impact: "pos", impactLabel: "+$250–$350/Car ASP",
      title: "Rear-Wheel Active Steering (RWS) Launched for RMB 200k Upper Mass-Market EVs",
      summary: "Launched dual-independent-motor Rear-Wheel Active Steering (RWS) with dedicated automated production at Jingzhou Henglong, bringing a feature historically limited to luxury European sedans down into China's high-volume RMB 200,000+ EV tier.",
      caasDetail: "Pure incremental content per vehicle: RWS does NOT replace front steering—it adds a second ~$250–$350 actuator set to the same car (+$60.2M Base at 215k sets; +$98.0M Bull at 350k sets).",
      tags: ["Rear-Wheel Steering", "Dual Motor", "RMB 200k EVs", "Incremental ASP"]
    },
    {
      id: "TECH-05", layer: "tech", layerName: "Tech & 2030 Plan", date: "Jul 9, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-begins-mass-production-first-ircb-compatible-l2-assisted",
      sourceLabel: "Nasdaq / PRNewswire (Jul 9, 2025)",
      impact: "pos", impactLabel: "Heavy Truck L2+",
      title: "2nd-Gen iRCB L2+ Assisted-Driving Steering Enters Mass Production",
      summary: "Moved CAAS's 2nd-generation intelligent Recirculating Ball (iRCB) steering system for L2+ commercial trucks into mass production within 8 months of design lock, enabling lane keeping, automatic steering assistance, and ~RMB 36,000/yr in operating/fuel savings per heavy truck.",
      caasDetail: "Directly fueled Jiulong's +42.9% YoY revenue surge in H1 2026 ($61.7M), expanding gross margin in China's recovering heavy-duty truck cycle.",
      tags: ["iRCB L2+", "Heavy Trucks", "8-Month SOP", "Fuel Savings"]
    },
    {
      id: "TECH-06", layer: "tech", layerName: "Tech & 2030 Plan", date: "Dec 5, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-advances-high-torque-intelligent-steering-motors-mass",
      sourceLabel: "Nasdaq / PRNewswire (Dec 5, 2025)",
      impact: "pos", impactLabel: "Vertical Integration",
      title: "Hyoseong (Wuhan) 115-Platform >20 N·m High-Torque Steering Motor Mass Production",
      summary: "CAAS's 51%-owned Korean-JV subsidiary Hyoseong (Wuhan) entered mid-Dec 2025 mass production on its 115-platform >20 N·m high-torque commercial steering motor for eRCB systems, already verified by ~10 global commercial vehicle OEMs.",
      caasDetail: "Vertical integration moat: Building high-torque brushless motors and ECUs (Wuhan Chuguanjie, 85%) in-house keeps gross margins at 20.9% TTM / 21.5% H1 26—far above peers who outsource powerpacks.",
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
      summary: "Flagship Jingzhou Henglong surpassed 5 million annual steering units (hitting 620k units in Dec 2024 alone alongside Nanjing Iveco R-EPS SOP) and won MIIT National 'Green Factory' recognition in Aug 2026 (CAAS's second, featuring 8MW rooftop solar PV).",
      caasDetail: "Scale + European ESG compliance: Low-carbon Green Factory certification directly satisfies European OEM Scope-3 carbon audit requirements.",
      tags: ["5M Units/Yr", "Green Factory", "8MW Solar PV", "EU ESG Ready"]
    },
    {
      id: "TECH-08", layer: "tech", layerName: "Tech & 2030 Plan", date: "FY2025 20-F Note 8",
      sourceType: "Audited Form 20-F Note 8",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Note 8 ($65.5M YE25 LT Inv.)",
      impact: "mix", impactLabel: "Tech Option / RP Watch",
      title: "Strategic Stakes: Sentient AB (40%, Sweden — Bought from RP) & Bebest Brake-by-Wire",
      summary: "CAAS carries $61.5M of long-term investments (June 30, 2026)—including a 40% stake in Swedish ADAS/steering software specialist Sentient AB ($19.14M carrying; −$0.5M FY25 equity loss) and $2.85M in Bebest Shanghai (One-Box brake-by-wire). Forensic disclosure (Note 8(6)): CAAS bought Sentient AB in 2022 for $24.5M from Chairman Hanlin Chen's related party Jingzhou WiseDawn, and also put $2.05M into related-party Jingzhou Jinyu Hotel (Note 8(8)).",
      caasDetail: "Conservative valuation discipline: Because Sentient AB is loss-making and originated from a related party (alongside LP funds & Jinyu Hotel), our 2031 model values ALL $61.5M of long-term investments at $0.00—eliminating any governance inflation while retaining Sentient/Bebest software IP as free optionality.",
      tags: ["Sentient AB 40%", "Bought from RP", "Bebest EHB", "$0 in Model"]
    },

    /* === FINANCIAL INFLECTION & CAPITAL RETURNS (7 Cards) === */
    {
      id: "FIN-01", layer: "financials", layerName: "Financials & Capital", date: "Nov 11, 2026",
      sourceType: "SEC Form 6-K",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-record-third-quarter-2026-eps-sales-board-approves-5",
      sourceLabel: "Form 6-K / Nasdaq (Nov 11, 2026)",
      impact: "pos", impactLabel: "EPS Units +40.1%",
      title: "Record Q3 2026 EPS Volume (567,314 Units, +40.1% YoY) & New $5M Buyback",
      summary: "Consolidated Q3 2026 EPS shipments surged +40.1% YoY to an all-time quarterly high of 567,314 units (9M: 1,461,381 units, +32.7%), led by Henglong KYB (466,899, +33.1%) and Wuhu/Chery (101,040, +138.6%). CFO Jie Li cited 'robust' Q3 FCF, and the Board approved a new $5M share repurchase program up to $5.50/share through Nov 10, 2027.",
      caasDetail: "Seasonality & mix reality: We avoid naive Q3×4 annualization (Q3 is seasonally strong and lower-ASP Wuhu rose to 17.8% of Q3 units). Still, combined with H1's $412.5M (44.8% seasonal weight → $920M implied), Q3's +40.1% acceleration strongly supports our $900.0M seasonally-adjusted FY2026E baseline (+$50M above stale August $850M guidance).",
      tags: ["Q3 EPS +40.1%", "Wuhu +138.6%", "$5M Buyback <=$5.50", "$900M FY26E"]
    },
    {
      id: "FIN-02", layer: "financials", layerName: "Financials & Capital", date: "Aug 13, 2026",
      sourceType: "SEC Form 6-K",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-record-earnings-share-rose-98-first-half-2026-2026-08-13",
      sourceLabel: "H1 2026 Form 6-K (Aug 13, 2026)",
      impact: "pos", impactLabel: "EBIT +100% / 10.5%",
      title: "H1 2026 Inflection: Revenue +20.1% ($412.5M), EBIT +100.4% (10.5%), EPS +98% ($0.97)",
      summary: "Against a −4.1% contraction in overall China vehicle sales (CAAM), CAAS grew H1 2026 sales +20.1% (aided modestly by RMB appreciation; EPS +32.2% to 46.8% of mix), expanded gross margin +430 bps to 21.5%, doubled operating income to $43.3M (10.5% margin), nearly doubled Parent EPS to $0.97, and raised FY2026 revenue guidance from $810M to $850.0M.",
      caasDetail: "Crucially, NCI share of net income fell from 21.7% (H1 25) to 13.1% (H1 26) as 100%-owned Henglong (+25.3%), Jiulong (+42.9%), and Wuhu (+40.3%) led growth—lifting TTM Parent NI to $57.4M ($1.90 EPS).",
      tags: ["Rev +20.1%", "GP 21.5%", "EBIT 10.5%", "TTM NI $57.4M"]
    },
    {
      id: "FIN-03", layer: "financials", layerName: "Financials & Capital", date: "Apr 22, 2026",
      sourceType: "Audited Form 20-F",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-record-earnings-share-and-net-sales-2025-2026-04-22",
      sourceLabel: "FY2025 Form 20-F (Apr 22, 2026)",
      impact: "pos", impactLabel: "54.8% FY25 FCF Yield",
      title: "FY2025 Audited Record: $765.7M Sales (+17.6%), $111.6M OCF & $71.3M FCF",
      summary: "Audited FY2025 revenue reached $765.7M, EBIT rose +33.2% to $53.6M (7.0% even as R&D surged +63% to $45.1M), Parent NI rose +42.9% to $42.8M ($1.42 EPS), and OCF reached $111.6M ($71.3M FCF after $37.2M PP&E and $3.1M intangible CapEx; TTM FCF = $55.0M).",
      caasDetail: "Forensic check: FY2025 OCF included +$47.1M working-capital/accrual tailwinds (DPO 206 days, warranty accrual +$13.9M; 3-yr FY23–25 cumulative FCF was $34.8M), and Net PP&E rose +52% to $157.8M (plus $28.3M CIP + Saltillo), meaning D&A will step up in 2027–2028—already buffered in our 9.0% Base EBIT.",
      tags: ["$111.6M OCF", "$71.3M FCF", "R&D +63%", "WC & D&A Audit"]
    },
    {
      id: "FIN-04", layer: "financials", layerName: "Financials & Capital", date: "Mar 2024",
      sourceType: "Audited Form 20-F Equity & CF Stmt",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F CF & Note 26",
      impact: "pos", impactLabel: "$156.5M Post-Money",
      title: "KYB Primary Injection Valued Just Henglong KYB at $156.5M (60% Stake = $93.9M)",
      summary: "In March 2024, Japanese Tier-1 partner KYB injected $15.50M (RMB 110M) of primary capital into Henglong KYB (20-F CF Statement: capital contribution by NCI), diluting CAAS from 66.6% to 60.0%. Exact ASC 810 primary-injection math implies $141.0M pre-money / $156.5M post-money for 100% of that single JV (~6.8x FY25 pre-tax segment profit of $22.9M / ~8.0x FY25 after-tax NOPAT / ~12.4x FY24 deal-date NOPAT).",
      caasDetail: "Sum-of-the-parts power: CAAS's 60% stake in Henglong KYB alone ($93.9M) represents 72% of CAAS's entire $130.0M Nasdaq market cap—implying buyers pay just $36.2M for 100%-owned Henglong ($365M rev), Jiulong ($92M), Hubei Henglong ($122M), Wuhu, Brazil, Mexico, AND $124.7M parent net cash.",
      tags: ["KYB $156.5M Post", "8.0x FY25 NOPAT", "60% = $93.9M", "ASC 810 Verified"]
    },
    {
      id: "FIN-05", layer: "financials", layerName: "Financials & Capital", date: "FY2025 20-F Notes 14 & 21",
      sourceType: "Audited Form 20-F Notes 14 & 21",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Notes 14 & 21",
      impact: "pos", impactLabel: "+$8.8M/yr FCF Boost",
      title: "$35.1M U.S. TCJA Transition Tax Fully Paid Off in 2025 ($0 Due in 2026+)",
      summary: "CAAS completed the final $8.8M installment in 2025 (following $7.0M in 2024) of its 8-year, $35.1M trued-up U.S. 2017 TCJA deemed-repatriation transition tax liability (initially estimated at $35.6M in 2017)—permanently eliminating a recurring cash outflow starting in 2026.",
      caasDetail: "Cash-flow tailwind vs. OBBBA offset: Frees +$8.8M/yr cash starting FY2026 (6.8% of CAAS's market cap), helping offset new 2026 U.S. OBBBA foreign-tax tightening and funding Saltillo CapEx.",
      tags: ["TCJA $35.1M Paid", "$0 Due 2026+", "+$8.8M/yr Cash"]
    },
    {
      id: "FIN-06", layer: "financials", layerName: "Financials & Capital", date: "Jul 2024 – Nov 2026",
      sourceType: "Official Press Releases & 20-F Note 18",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-special-cash-dividend-2024-07-19",
      sourceLabel: "Special Div (Jul 19, 2024)",
      sourceUrl2: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-share-repurchase-program-5-million-2024-11-18",
      sourceLabel2: "2024 Buyback (Nov 18, 2024)",
      impact: "mix", impactLabel: "Mixed Track Record",
      title: "Capital Return Reality: $0.80 Special Div ($24.1M) Paid in 2024, Minimal Buybacks",
      summary: "CAAS proved it can distribute USD cash to U.S. shareholders via a $0.80/share ($24.15M) special dividend in 2024. However, under its Nov 2024–Nov 2025 $5M buyback authorization (≤$5.50/sh), CAAS repurchased only 15,000 shares ($68k) in FY2024 and zero shares in FY2025, and pays no regular dividend.",
      caasDetail: "Honest discipline: Non-execution explains the market's cash discount. Our model therefore assumes $0 buybacks / 0% dividend in Bear, and a realistic $2.0M/yr buyback (within Rule 10b-18's 25% ADTV cap) + 10% FCF dividend in Base.",
      tags: ["$0.80 Div 2024", "0 Shares in FY25", "Rule 10b-18 Cap"]
    },
    {
      id: "FIN-07", layer: "financials", layerName: "Financials & Capital", date: "Nov 12, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-778-eps-growth-third-quarter-2025-and-raises-full",
      sourceLabel: "Nasdaq / PRNewswire (Nov 12, 2025)",
      impact: "pos", impactLabel: "Beat-and-Raise History",
      title: "Q3 2025 Turning Point: +77.8% EPS Growth & FY2025 Revenue Guidance Raised to $730M",
      summary: "In Q3 2025 (its final full Form 10-Q before FPI conversion), CAAS reported +77.8% YoY EPS growth and raised full-year FY2025 revenue guidance from $700M to $730M—before ultimately beating even the raised figure by +$35.7M ($765.7M actual!).",
      caasDetail: "Guidance credibility pattern: Management systematically guides conservatively in H1/Q3 and outperforms in seasonally heavy H2—reinforcing why August 2026's $850M guidance (requiring only +3.6% H2 growth) understates likely FY2026 actuals (~$900M).",
      tags: ["Q3 25 +77.8% EPS", "Guidance Beat Pattern", "H2 Seasonality"]
    },

    /* === TRADE, REGULATION, ACCOUNTING & GOVERNANCE RISKS (9 Cards) === */
    {
      id: "RISK-01", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Feb–Jul 2026",
      sourceType: "Audited 20-F Item 3 & USTR Rules",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 20-F Item 3 & July 2026 Trade Law",
      impact: "high", impactLabel: "#1 Macro Risk (52.5%–62.5%)",
      title: "U.S. Tariff Stack on PRC Exports (62.5% Per Apr 20-F; Sec 122 Lapsed Jul 24, 2026)",
      summary: "CAAS's April 2026 Form 20-F Item 3 reported a 62.5% statutory U.S. tariff stack on Chinese steering gears: 2.5% MFN + 25% Sec 301 + 25% Sec 232 (May 3, 2025) + 10% temporary Sec 122 (Feb 24, 2026, after SCOTUS struck down IEEPA tariffs on Feb 20, 2026). Post-filing update: Sec 122 expired by law on July 24, 2026 (150-day limit), with USTR backfilling non-232 goods via 10%–12.5% forced-labor Sec 301 duties while Sec 232 auto parts remain at 52.5% core China duties (up to 62.5%–65% on non-232 SKUs).",
      caasDetail: "Mitigation check: U.S. sales ($125.1M / 16.3% of FY25) still grew +3.5% in H1 2026 ($59.2M) via contractual OEM cost-sharing, while Saltillo, Mexico targets USMCA-exempt local production—though meeting 75% USMCA regional value content requires non-PRC sub-component sourcing.",
      tags: ["52.5%–62.5% Tariffs", "Sec 122 Lapsed Jul 24", "Sec 232 / 301", "Mexico USMCA"]
    },
    {
      id: "RISK-02", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Eff. MY2027 / MY2030",
      sourceType: "U.S. Federal Regulation",
      sourceUrl: "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-E/part-791",
      sourceLabel: "15 CFR Part 791 (U.S. BIS Rule)",
      impact: "neg", impactLabel: "NA Software Constraint",
      title: "U.S. BIS Connected Vehicle Rule (15 CFR Part 791) — VCS & ADS Software Ban",
      summary: "The U.S. Commerce Department (BIS) final rule bars PRC-linked Vehicle Connectivity Systems (VCS) and Level 3+ Automated Driving Systems (ADS) software starting MY2027, and VCS hardware starting MY2030, in U.S. passenger vehicles (<10,001 lbs).",
      caasDetail: "Nuanced scope: Pure EPS steering hardware/actuators are NOT classified as VCS (bluetooth/cellular/Wi-Fi/satellite). However, L3+ ADS software lineage rules could limit PRC-owned steering software in U.S. autonomous vehicles even with 40%-owned Swedish Sentient AB.",
      tags: ["BIS 15 CFR 791", "MY2027 / MY2030", "Hardware Exempt", "ADS Software Watch"]
    },
    {
      id: "RISK-03", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Eff. Jul 1, 2026",
      sourceType: "PRC National Standard",
      sourceUrl: "https://openstd.samr.gov.cn/",
      sourceLabel: "SAMR Mandatory Standard GB 17675-2025",
      impact: "pos", impactLabel: "SbW Regulatory Unlock",
      title: "China GB 17675-2025 Lifts Mechanical Steering Mandate (Unlocks Steer-by-Wire)",
      summary: "Effective July 1, 2026, China's mandatory national standard GB 17675-2025 removed the legacy requirement for a physical steering shaft, legally authorizing full Steer-by-Wire (SbW) mass production. Early 9M 2026 China SbW installations (59,400 units; 0.46% share) are 85.1% held by foreign ZF & Nexteer.",
      caasDetail: "Both opportunity and competitive hurdle: Unlocks $650–$950/vehicle SbW TAM, but CAAS must prove mass-production SbW competitiveness against Nexteer (7 SOP awards), Bosch Huayu, and A-share rival Bethel (603596.SH, SbW in validation) in 2027–2029.",
      tags: ["GB 17675-2025", "Steer-by-Wire", "ZF/Nexteer 85%", "Bethel / Huayu"]
    },
    {
      id: "RISK-04", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Sep 11, 2025",
      sourceType: "Official Press Release & 20-F Item 6.C",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-completes-redomiciliation-merger-2025-09-11",
      sourceLabel: "Nasdaq (Sep 11, 2025) & 20-F Item 6.C",
      impact: "neg", impactLabel: "FPI & Nasdaq Opt-Outs",
      title: "Cayman FPI Status, Semi-Annual 6-Ks & Nasdaq Home-Country Governance Opt-Outs",
      summary: "Redomiciling to the Cayman Islands (Sept 11, 2025) shifted CAAS to semi-annual 6-K reporting and let CAAS opt out of Nasdaq Rules 5605(b)(1)-(2), 5620(a)-(b), and 5635(a)-(d)—removing mandatory shareholder votes for >20% share issuances, insider acquisitions, or equity comp plans (CAAS extended its 2.2M-share option pool to 2035). Note 21 confirms CAAS remains treated as a U.S. corporation for U.S. federal income tax.",
      caasDetail: "Structural warning: Also per 20-F Item 4, nearly all foreign subs (Brazil, Mexico, Sentient AB, Italy) sit below PRC Hubei Henglong—not ring-fenced directly under Cayman CAAS—which is why our Catastrophe case prices a punitive $1.00/sh distressed OTC/squeeze-out floor.",
      tags: ["Cayman FPI", "Nasdaq 5635 Opt-Out", "2.2M Pool to 2035", "PRC Sub Chain"]
    },
    {
      id: "RISK-05", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Items 15, 16C & 16F",
      sourceType: "Audited Form 20-F Items 15–16F",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Items 15, 16C & 16F",
      impact: "neg", impactLabel: "No SOX 404(b) Audit",
      title: "Auditor Switch (PwC → Grant Thornton, −47% Fees) & Non-Accelerated Filer SOX 404(b) Exemption",
      summary: "CAAS switched from PwC Zhong Tian to PCAOB-registered Grant Thornton Zhitong for FY2025 with an unqualified opinion, zero disagreements/reportable events with PwC (Item 16F), effective management ICFR (Item 15), and a −47% fee cut ($718k → $380k, Item 16C). Crucially, as a non-accelerated filer (~$46M float < $75M), Grant Thornton is exempt from SOX 404(b) and does NOT audit ICFR.",
      caasDetail: "Why institutions hesitate: Leaving a Big-4 firm alongside zero external ICFR attestation keeps institutional multiples compressed until multi-year Grant Thornton continuity (and float >$75M triggering SOX 404(b)) builds trust.",
      tags: ["Grant Thornton", "Zero PwC Disputes", "−47% Audit Fee", "No SOX 404(b)"]
    },
    {
      id: "RISK-06", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Note 24 & H1 6-K",
      sourceType: "Audited 20-F Notes 8, 21, 23 & 24",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 20-F Notes 8, 21, 23 & 24",
      impact: "neg", impactLabel: "Governance & Cash Traps",
      title: "Chairman 57.3% Control, 62% Related-Party CapEx, LP Funds & PRC Cash Repatriation Limits",
      summary: "Chairman Hanlin Chen owns 57.25% (family insiders Andy Tse & son Henry Chen sit in top management). In FY25, 62.3% of all PP&E CapEx ($23.2M/$37.2M, incl. Hubei Wiselink $15.6M & Henglong Real Estate $2.2M) went to related parties ($6.7M in H1 26); total RP sales/materials/rentals hit $42.9M; RP AR jumped +57.7% in H1 26 ($15.7M → $24.8M); and CAAS holds $38.9M in 5 LP funds + $2.05M in related-party Jinyu Hotel. Moreover, RMB 585.2M (~$88M) of PRC statutory capital is legally restricted, $316.9M PRC earnings are indefinitely reinvested ($31.7M unrecorded WHT), and HK Genesis's $38.6M is not planned for Cayman upstream distribution.",
      caasDetail: "Why we discount cash: Even though executive pay is modest (~$1.3M) with zero SBC dilution and ex-Nexteer President Tao Liu joined the Board, these real governance and repatriation frictions explain why we apply a 30% Base (65% Bear) cash discount and value all $61.5M LT investments at $0.",
      tags: ["62% RP CapEx", "RP AR +58% H1", "RMB 585M Restricted", "Jinyu Hotel $2M"]
    },
    {
      id: "RISK-07", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Dec 2026 Market",
      sourceType: "Market & Filing Data",
      sourceUrl: "https://www.nasdaq.com/market-activity/stocks/caas",
      sourceLabel: "Nasdaq Market Activity (Dec 2026)",
      impact: "mix", impactLabel: "Institutional Lockout",
      title: "Micro-Cap Illiquidity (~12k Shares/Day ADTV) & Zero Sell-Side Coverage",
      summary: "With a 35.2% public float (~10.6M shares / ~$46M) and ~$55k/day average dollar trading volume (~12k–13k shares/day), CAAS is uninvestable for large mutual funds, capped by SEC Rule 10b-18 at ~$3.5M/yr in open-market buybacks at current volume, and has zero Wall Street coverage.",
      caasDetail: "Double-edged sword: Illiquidity forces a steep valuation trap today (2.3x TTM P/E, 0.29x P/B), requiring strict limit orders—yet any mix of buyback execution, earnings compounding, or HKEX dual-listing can re-rate a thin float rapidly.",
      tags: ["~12k Shares/Day", "$46M Float", "Zero Sell-Side", "Limit Orders Only"]
    },
    {
      id: "RISK-08", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Item 3 & Note 2",
      sourceType: "Audited Form 20-F Item 3 & Note 2",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Item 3 & Note 2",
      impact: "neg", impactLabel: "Stellantis 21.6% / BYD 16.2%",
      title: "Customer Concentration (Top 5 = 55.3%: Stellantis 21.6%, BYD 16.2%) & OEM Captives",
      summary: "Item 3 names CAAS's Top 5 FY2025 customers: Stellantis (21.6%, ~$165M), BYD (16.2%, ~$124M), Foton (6.8%), Chery (5.6%), and GAC (5.1%)—and Stellantis + BYD alone account for 36.5% of total AR (Note 2). CAAS also flags competition from Bosch Huayu, Bethel, and OEM captive spin-offs (e.g., BYD FinDreams).",
      caasDetail: "Reality check: Heavy Stellantis exposure across North America, Brazil, and Europe is a real volume risk during Stellantis's turnaround, though CAAS expanded gross margin from 16.8% (FY24) to 21.5% (H1 26) despite China's EV price war.",
      tags: ["Stellantis 21.6%", "BYD 16.2%", "36.5% AR in Top 2", "BYD FinDreams"]
    },
    {
      id: "RISK-09", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Notes 2, 3, 5, 13 & 21",
      sourceType: "Audited 20-F Forensic Notes",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 20-F Notes 2, 3, 5, 13 & 21",
      impact: "neg", impactLabel: "Forensic Accounting Watch",
      title: "Warranty Reserves +39% ($49.3M), 172-Day DSO, AR Write-Offs 11x, U.S. OBBBA & HNTE Renewals",
      summary: "Forensic 20-F audit flags five subtle watch items: (1) Warranty reserves jumped +39.4% ($35.3M → $49.3M; provisions doubled to $23.5M / 3.07% of sales while settlements fell, lifting FY25 OCF by +$13.9M); (2) DSO hit 172 days at YE25 (158 days H1 26; DPO 206 days) as AR write-offs rose 11x ($0.41M → $4.59M) and inventory write-downs hit $11.0M; (3) U.S. OBBBA (Jul 4, 2025) tightens foreign tax (Sec. 250 50%→40%, repeals 10% QBAI factory exemption, raises rate 10.5%→12.6%); (4) 5 of 8 PRC 15% HNTE certificates expired Dec 31, 2025 awaiting 2026 renewal; (5) $117.1M assessed PP&E/land are bank-mortgaged and Net PP&E +52% signals rising 2027–28 D&A.",
      caasDetail: "Built into our model: Rather than ignoring these forensic flags, our Base Case models 21.0% ETR (23% Bear), 9.0% EBIT (150 bps below H1 26 to absorb rising D&A/warranty), and strict 2.8x sales-to-capital reinvestment.",
      tags: ["Warranty +39%", "172d DSO / 11x Write-Offs", "U.S. OBBBA Tax", "5 HNTE Renewals"]
    }
  ],

  /* 2031 Scenario Presets (Exact 1:1 Mirror of review/model_caas_2031.py) */
  scenarios: {
    bear: {
      name: "Bear",
      prob: 0.25,
      label: "Bear (25% weight) — Valuation trap (2.5x), tariff/price-war margin squeeze (5.5% EBIT), zero buybacks/divs & 35% cash credit",
      revCagr: 2.0,
      ebit2031: 5.5,
      etr: 23.0,
      nci: 15.0,
      cashCredit: 35,
      exitMult: 2.5,
      divPayout: 0,
      buybackMYr: 0.0
    },
    base: {
      name: "Base",
      prob: 0.45,
      label: "Base (45% weight) — $900M Y0 -> $1.42B (9.5% CAGR); 9.0% EBIT (buffers rising D&A); 7.0x exit (below KYB's 8.0x mark)",
      revCagr: 9.5,
      ebit2031: 9.0,
      etr: 21.0,
      nci: 14.0,
      cashCredit: 70,
      exitMult: 7.0,
      divPayout: 10,
      buybackMYr: 2.0
    },
    bull: {
      name: "Bull",
      prob: 0.20,
      label: "Bull (20% weight) — Full R-EPS 1M scale, RWS/ASEAN/Mexico ramp ($1.81B), 11.0% EBIT & 10.0x exit (still below HK peers)",
      revCagr: 15.0,
      ebit2031: 11.0,
      etr: 19.0,
      nci: 13.0,
      cashCredit: 85,
      exitMult: 10.0,
      divPayout: 20,
      buybackMYr: 3.5
    }
  },

  /* 46-Term Plain-English Glossary (100% Wired in index.html) */
  glossary: {
    eps: {
      title: "EPS — Electric Power Steering",
      body: "Modern steering system powered by an electric motor and ECU instead of engine-driven hydraulic fluid. Mandatory for EVs (no engine belt) and ADAS (lane-keeping/auto-parking); grew to 46.8% of CAAS sales in H1 2026."
    },
    ceps: {
      title: "C-EPS — Column-Assist EPS",
      body: "Entry-to-mid-tier EPS where the electric motor sits inside the cabin on the steering column. Ideal for compact/mid-size passenger cars; typically ~$130–$160 ASP. CAAS won 300k/yr C-EPS contracts in both Europe and South America."
    },
    dpeps: {
      title: "DP-EPS — Dual-Pinion EPS",
      body: "Higher-load EPS using a second dedicated pinion gear on the steering rack for heavier SUVs and EVs (~$210–$260 ASP). CAAS was the first domestic DP-EPS supplier to the BYD Tang."
    },
    reps: {
      title: "R-EPS — Rack-Assist EPS",
      body: "Premium, high-force EPS with a belt-driven motor and ball-screw mounted directly on the steering rack for heavy EVs, SUVs, and trucks (~$320–$380 ASP). CAAS won a >$100M/yr European OEM R-EPS award and is scaling capacity to >1M units by 2030."
    },
    sbw: {
      title: "SbW — Steer-by-Wire",
      body: "Next-generation steering that eliminates the mechanical steel shaft between steering wheel and front wheels, transmitting commands purely via redundant electrical signals (~$650–$950 ASP). Unlocked legally in China on July 1, 2026 under GB 17675-2025."
    },
    rws: {
      title: "RWS — Rear-Wheel Active Steering",
      body: "An additional electric steering actuator on the rear axle that turns rear wheels slightly for tighter urban turning radii and high-speed stability. Pure incremental content (+$250–$350/car) on top of front EPS."
    },
    hps: {
      title: "HPS — Hydraulic Power Steering",
      body: "Traditional power steering using hydraulic fluid and an engine-driven pump. Still widely used in legacy combustion vehicles and heavy-duty commercial trucks, though gradually being replaced by EPS and iRCB/eRCB."
    },
    ircb: {
      title: "iRCB — Intelligent Recirculating Ball Steering",
      body: "CAAS's electro-hydraulic assisted steering gear for heavy-duty commercial trucks supporting L2+ lane-keeping and automatic steering while cutting fuel/operating costs by ~RMB 36,000/yr per truck."
    },
    ercb: {
      title: "eRCB — Electric Recirculating Ball Steering",
      body: "Fully electric high-torque steering system for commercial trucks and electric buses, powered by high-torque (>20 N·m) motors manufactured by CAAS's 51%-owned Wuhan Hyoseong subsidiary."
    },
    asild: {
      title: "ISO 26262 ASIL-D (Functional Safety)",
      body: "Automotive Safety Integrity Level D—the strictest functional safety rating in global automotive engineering (<10 failures per billion operating hours, SPFM ≥99%). CAAS's AP04 redundant EPS platform achieved UL ASIL-D certification in Oct 2026."
    },
    aspice: {
      title: "ASPICE 4.0 CL2 (Software Maturity)",
      body: "Automotive SPICE 4.0 Capability Level 2—the European OEM benchmark auditing embedded software design, testing, and traceability. CAAS's AP04 passed a joint European OEM + UL audit in Oct 2026."
    },
    sop: {
      title: "SOP — Start of Production",
      body: "The date when an automotive supplier transitions from prototype/validation testing into full commercial mass production for an automaker's vehicle platform."
    },
    oem: {
      title: "OEM — Original Equipment Manufacturer",
      body: "The automaker that designs, assembles, and sells finished vehicles (e.g., Stellantis, BYD, Foton, Chery, GAC, Ford, Geely, Volkswagen)."
    },
    tier1: {
      title: "Tier-1 Supplier",
      body: "A component systems manufacturer that designs, validates, and ships complete safety-critical assemblies (like full EPS systems) directly to vehicle OEM assembly plants."
    },
    usmca: {
      title: "USMCA — U.S.-Mexico-Canada Agreement",
      body: "North American free-trade pact allowing automotive components meeting 75% regional value content (RVC) made in Mexico (such as CAAS's new Saltillo plant) to enter the U.S. exempt from China-origin tariffs."
    },
    bis791: {
      title: "U.S. BIS Rule (15 CFR Part 791)",
      body: "U.S. Commerce Department national-security rule banning PRC-linked Vehicle Connectivity Systems (VCS) and Level 3+ Automated Driving Systems (ADS) software (MY2027) and VCS hardware (MY2030) in U.S. passenger cars. Mechanical/EPS hardware is not VCS, though L3+ ADS software requires strict compliance."
    },
    gb17675: {
      title: "China GB 17675-2025",
      body: "China's mandatory national automotive steering standard (effective July 1, 2026) that repealed the legacy requirement for a physical mechanical steering shaft—officially enabling legal Steer-by-Wire mass production."
    },
    sec301: {
      title: "U.S. Section 301 Tariffs (25%+)",
      body: "China-specific U.S. trade tariffs levied under the Trade Act of 1974 (25% on Chinese automotive steering parts since 2018; plus new July 24, 2026 10%–12.5% forced-labor Sec 301 duties on non-232 goods)."
    },
    sec232: {
      title: "U.S. Section 232 Auto Parts Tariffs (25%)",
      body: "National-security tariffs on imported automotive parts effective May 3, 2025 (with USMCA compliance carve-outs), raising the incentive for CAAS's Saltillo, Mexico localization."
    },
    sec122: {
      title: "U.S. Section 122 Surcharge (Expired Jul 24, 2026)",
      body: "Temporary 10% global balance-of-payments tariff imposed Feb 24, 2026 for 150 days after SCOTUS struck down IEEPA tariffs. Listed in CAAS's April 2026 20-F (62.5% stack), it expired by law on July 24, 2026 without Congressional extension."
    },
    ieepa: {
      title: "IEEPA — Supreme Court Tariff Ruling (Feb 2026)",
      body: "On Feb 20, 2026, the U.S. Supreme Court struck down broad tariffs imposed under the International Emergency Economic Powers Act, prompting the temporary 150-day Section 122 surcharge (Feb 24–Jul 24, 2026) and subsequent USTR Section 301 actions."
    },
    mes: {
      title: "MES / AGV / Poka-Yoke Automation",
      body: "Manufacturing Execution Systems (MES), Automated Guided Vehicles (AGVs), and computer-vision error-proofing (Poka-Yoke) deployed on CAAS's European EPS line to achieve zero-defect traceability."
    },
    ebit: {
      title: "EBIT — Operating Income",
      body: "Earnings Before Interest and Taxes (Income from Operations). Measures core factory profitability before financing, FX noise, government grants, and taxes. CAAS reached $75.3M TTM EBIT (9.0% margin) and $43.3M (10.5%) in H1 2026."
    },
    nopat: {
      title: "Parent-Attributable NOPAT",
      body: "Net Operating Profit After Tax belonging strictly to CAAS common shareholders: Consolidated EBIT × (1 − Effective Tax Rate) × (1 − Non-Controlling Interest Share). Eliminates NCI double-counting."
    },
    fcf: {
      title: "FCF — Free Cash Flow",
      body: "Operating cash flow (OCF) minus capital expenditures (both PP&E and intangibles, matching CFO Jie Li's definition). CAAS generated $71.3M FCF in FY2025 (54.8% yield) and $55.0M TTM FCF (42.3% yield), though 3-year FY23–25 cumulative FCF was $34.8M due to working-capital swings."
    },
    ocf: {
      title: "OCF — Operating Cash Flow",
      body: "Actual cash collected from customers minus cash paid to suppliers, employees, and tax authorities. CAAS generated $111.6M OCF in FY2025 (aided by +$47.1M WC/accrual tailwinds) and $110.4M TTM OCF."
    },
    ev: {
      title: "EV — Enterprise Value",
      body: "Market Cap minus Excess Net Cash (plus total bank debt). Using consolidated unpledged net cash ($139.7M), CAAS trades at negative EV (−$9.6M); even after stripping NCI's 10.72% share and a $36.0M operating buffer, model EV is just $41.3M (0.55x TTM EBIT)."
    },
    nci: {
      title: "NCI — Non-Controlling Interest",
      body: "The share of consolidated subsidiary earnings and equity owned by minority joint-venture partners—primarily Japan's KYB (40% of Henglong KYB) and Korea's Hyoseong (49% of Wuhan Hyoseong). NCI took 13.1% of H1 2026 net income."
    },
    pledged: {
      title: "Pledged Cash (Excluded from Net Cash)",
      body: "Cash deposited as collateral at Chinese banks to issue supplier bank acceptance notes payable ($52.3M at YE25; $57.2M at H1 26). Because it backs working-capital notes, our valuation model strictly EXCLUDES 100% of pledged cash from net cash."
    },
    hnte: {
      title: "HNTE — High & New Technology Enterprise (15%)",
      body: "China's preferential 15% corporate income tax rate (vs. 25% standard) for qualified tech manufacturers. Eight core CAAS PRC subsidiaries hold HNTE status, renewed every 3 years (5 certificates expired Dec 31, 2025 and require 2026 renewal)."
    },
    gilti: {
      title: "U.S. Tax Status, GILTI & 2025 OBBBA",
      body: "Per FY2025 Form 20-F Note 21, even after redomiciling to the Cayman Islands, CAAS remains treated as a U.S. corporation for U.S. federal tax purposes ($0.8M GILTI in FY25). The July 2025 OBBBA tightened foreign-tax rules (Sec. 250 cut 50%→40%, 10% QBAI factory exemption repealed), which we buffer with a 21% Base / 23% Bear ETR."
    },
    tcja: {
      title: "2017 U.S. TCJA Transition Tax ($35.1M Paid Off)",
      body: "A one-time $35.1M trued-up U.S. deemed-repatriation tax assessed on CAAS in 2017 (initially estimated at $35.6M) and paid over 8 annual installments. The final $8.8M payment was completed in FY2025, leaving $0 due in 2026+."
    },
    fpi: {
      title: "FPI — Foreign Private Issuer",
      body: "SEC status gained after CAAS's Sept 2025 Cayman redomiciliation. Allows semi-annual Form 6-K reporting and Nasdaq home-country governance opt-outs (Rules 5605(b), 5620, 5635)."
    },
    vie: {
      title: "VIE — Variable Interest Entity (CAAS Has NONE!)",
      body: "A contractual shell structure used by Chinese internet stocks (like Alibaba or Tencent ADRs) to bypass foreign ownership bans. CAAS has ZERO VIEs—it directly owns equity in its operating subsidiaries (note: overseas subs like Brazil/Mexico/Sentient sit below PRC Hubei Henglong)."
    },
    wht: {
      title: "PRC Dividend WHT (10%)",
      body: "China's 10% withholding tax on profits repatriated from mainland subsidiaries to foreign parent holding companies (5% if Hong Kong Genesis qualifies under China–HK treaty; modeled conservatively at 10%)."
    },
    etr: {
      title: "ETR — Effective Tax Rate",
      body: "Total income tax expense divided by pre-tax income. CAAS's ETR was 18.9% in FY2025 (helped by −$5.42M PRC 100% R&D super-deduction) and 21.3% in H1 2026; modeled at 21.0% Base / 23.0% Bear."
    },
    pb: {
      title: "P/B — Price-to-Book Ratio",
      body: "Share price divided by parent stockholders' equity per share. At $4.31 vs. $14.71 H1 2026 parent book value per share, CAAS trades at 0.29x P/B—a 71% discount to tangible net assets."
    },
    pe: {
      title: "P/E — Price-to-Earnings Ratio",
      body: "Share price divided by diluted earnings per share attributable to parent shareholders. At $4.31, CAAS trades at 3.04x FY2025 EPS ($1.42) and just 2.27x TTM H1 2026 EPS ($1.90)."
    },
    roic: {
      title: "ROIC — Return on Invested Capital",
      body: "After-tax operating profit divided by operating invested capital (Equity + Bank Debt − Unpledged Cash/Deposits − LT Inv., keeping pledged cash inside working capital). Audited FY25 Sales/IC = 2.86x (16.2% ROIC; 22.0% TTM ROIC)."
    },
    moic: {
      title: "MOIC — Multiple on Invested Capital",
      body: "Total cumulative USD return (2031 share price + cumulative net dividends) divided by the $4.31 entry price. Example: Base case $27.02 + $0.59 divs = $27.61 ÷ $4.31 = 6.41x MOIC."
    },
    irr: {
      title: "IRR — Internal Rate of Return",
      body: "Compound annual percentage return accounting for exact timing of annual dividends and 2031 terminal exit value."
    },
    cagr: {
      title: "CAGR — Compound Annual Growth Rate",
      body: "Smoothed annualized growth rate over a multi-year period (e.g., Base 9.5% 5Y CAGR takes CAAS from $900.0M seasonally-adjusted FY26E to $1,416.8M in 2031)."
    },
    adtv: {
      title: "ADTV — Average Daily Trading Volume",
      body: "Average number of shares traded per day. CAAS trades ~12k–13k shares/day (~$55k/day), capping Rule 10b-18 buybacks at ~$3.5M/yr at current liquidity and requiring patient limit orders."
    },
    lp: {
      title: "PRC Limited Partnership (LP) Venture Funds",
      body: "Five domestic private equity/venture funds in which CAAS holds minority LP stakes ($38.9M carrying value at YE25). Returned $3.4M cash in FY25 and $3.1M in H1 26, but valued at $0 in our 2031 model."
    },
    sbc: {
      title: "SBC — Stock-Based Compensation",
      body: "Share dilution granted to executives/staff. CAAS had zero options granted in FY24–FY25 and its final 7,500 options ($6.26 strike) expired in early 2026 (note: its 2.2M-share option pool was extended to 2035, so we stress-test +1.5%/yr dilution)."
    },
    base_irr_split: {
      title: "Base IRR Return Decomposition (+45.8%/yr)",
      body: "Of Base's +45.8%/yr IRR, +44.4%/yr comes from 2031 share-price appreciation ($4.31 → $27.02) and +1.4%/yr from cumulative net dividends ($0.59/sh after 10% PRC WHT). Even at 0.0x EV/NOPAT (zero business value), net cash accumulation yields +10.4%/yr."
    }
  }
};
