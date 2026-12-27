/* ==========================================================================
   CAAS (NASDAQ: CAAS) — Structured Research Data, 30-Card Contract/Risk Index,
   Global Steering Peers, Industry Exhibits, 46-Term Glossary & 2031 Presets
   All figures in USD unless explicitly noted. Market close: Dec 24, 2026 ($4.31)
   ========================================================================== */

window.CAAS_DATA = {
  meta: {
    asOfDate: "December 27, 2026",
    marketDate: "December 24, 2026",
    ticker: "CAAS",
    companyName: "China Automotive Systems, Inc.",
    priceUsd: 4.31,
    sharesM: 30.170702,
    mktCapM: 130.04,
    // ECB Official Reference Cross Rates (Dec 24, 2026)
    fxUsdCny: 6.6791,
    fxUsdHkd: 7.8378,
    fxUsdJpy: 161.954,
    fxUsdKrw: 1334.75,
    eurUsd: 1.0695,
    // 2031 Valuation Engine Anchors (matching model_caas_2031.py)
    revY0: 850.0,
    ebitY0Pct: 9.0,
    consolUnpledgedNetCash: 139.67,
    parentUnpledgedNetCash: 124.69,
    operatingCashBuffer: 34.00,
    excessCash0: 90.69,
    salesToCap: 3.2,
    maintNetCapexPct: 0.004,
    cashYield: 0.020,
    whtRate: 0.10,
    catYear: 3,
    catRecoveryUsd: 1.50
  },

  /* Historical Annual & Half-Year Operating Trajectory (USD Millions) */
  historicalSeries: {
    labels: ["FY2023", "FY2024", "FY2025", "H1 2025", "H2 2025", "H1 2026", "TTM H1 26"],
    epsRev:  [194.8, 253.0, 317.5, 145.9, 171.6, 192.9, 364.5],
    tradRev: [381.6, 397.9, 448.2, 197.4, 250.8, 219.6, 470.4],
    totalRev:[576.4, 650.9, 765.7, 343.3, 422.4, 412.5, 834.9],
    ebitPct: [6.8,   6.2,   7.0,   6.3,   7.6,   10.5,  9.0],
    gpPct:   [18.0,  16.8,  19.0,  17.2,  20.4,  21.5,  20.9],
    parentNi:[37.7,  30.0,  42.8,  14.7,  28.1,  29.3,  57.3]
  },

  /* 2025 Quarterly Progression + H1 2026 Half-Year (USD Millions, SEC 10-Q/6-K/20-F) */
  quarterly2025: {
    labels: ["Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025", "H1 2026 (Avg/Q)"],
    rev:    [167.1, 176.2, 193.2, 229.2, 206.2],
    gpPct:  [17.1,  17.3,  17.3,  23.1,  21.5],
    ebitPct:[5.8,   6.8,   7.2,   7.9,   10.5]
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
      labels: ["CAAS (H1 26)", "KYB AC (9M)", "Nexteer (TTM)", "Zhejiang Shibao*", "HL Mando (FY25)", "NSK Steering (H1)", "JTEKT Auto (FY25)", "ZF Group (FY25)"],
      ebitMarginPct: [10.5, 6.8, 4.7, 5.8, 3.8, 3.5, 3.0, -3.5],
      revGrowthPct:  [20.1, 12.0, 3.9, 13.7, 6.9, 0.0, 1.5, -8.0]
    }
  },

  /* Bottom-Up 2025 -> 2030/2031 Quantified Revenue Bridge (USD Millions) */
  pipelineBridge: {
    labels: [
      "FY2025 Actual",
      "Europe C-EPS\n(300k units)",
      "Europe R-EPS\n& AP04",
      "Brazil C-EPS\n(300k / $40M)",
      "China EPS Core\n& RWS",
      "CV iRCB &\nHyoseong eRCB",
      "Malaysia ASEAN\n& Mexico Net",
      "OEM Price-Down\n& Risk Haircut",
      "2031 Base\nModel Target"
    ],
    values: [765.7, 42.0, 140.0, 40.0, 185.0, 85.0, 75.0, -132.4, 1400.3],
    isTotal: [true, false, false, false, false, false, false, false, true],
    rEpsCapacity: {
      years: ["2024", "2025", "2027E", "2030 Target"],
      unitsK: [100, 250, 400, 1000]
    }
  },

  /* Global Steering Competitors (Part 04 Tabs — All Translated to USD at Dec 24, 2026 FX) */
  peers: {
    hkCompare: {
      labels: ["CAAS (NASDAQ)", "Nexteer (1316.HK)", "Zhejiang Shibao (1057.HK)"],
      revGrowthPct: [20.1, 3.9, 13.7],
      ebitMarginPct: [10.5, 4.7, 5.8],
      netMarginPct: [7.1, 3.7, 5.8],
      peRatio: [2.27, 13.2, 12.0],
      pbRatio: [0.29, 0.74, 0.95]
    },
    japanSegments: {
      labels: ["CAAS\n(H1 2026)", "KYB AC Auto\n(9M FY26)", "NSK Steering\n(H1 FY26)", "NSK Auto\n(H1 FY26)", "JTEKT Auto\n(FY25)"],
      marginPct: [10.5, 6.77, 3.46, 4.54, 2.96],
      salesUsdB: [0.825, 2.08, 1.10, 2.48, 8.82]
    },
    koreaTrend: {
      labels: ["FY2023", "FY2024", "FY2025", "Q3 2026"],
      caasEbit:  [6.8, 6.2, 7.0, 10.5],
      mandoEbit: [3.3, 4.1, 3.8, 2.2]
    },
    germanyCrisis: {
      labels: ["Robert Bosch\n(Mobility)", "ZF Group\n(Germany)", "Thyssenkrupp\n(Auto Tech)"],
      jobCutsK: [22.0, 14.0, 1.8],
      loss2025UsdB: [-0.39, -2.25, -0.35]
    }
  },

  /* 30-Card Interactive Agreements, Certifications, Financials & Risks Explorer */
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
      caasDetail: "Mathematical impact: At ~$320–$360 R-EPS ASP, 1,000,000 units by 2030 equals $320M–$360M/yr at full run-rate—nearly half of CAAS's entire FY2025 revenue—while directly displacing distressed German incumbents (ZF/Bosch Steering) inside Europe.",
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
      caasDetail: "Mathematical impact: 300,000 units/yr × ~$135–$145 C-EPS ASP ≈ $40M–$44M/yr of incremental high-visibility European revenue already ramping in H2 2026–2028—and management noted this exact European launch helped CAAS win South America's 300k-unit C-EPS award.",
      tags: ["Europe", "C-EPS", "300k Units/Yr", "Live Shipments"]
    },
    {
      id: "OEM-03", layer: "contracts", layerName: "OEM Contract & Plant", date: "Dec 17, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-awarded-first-south-american-eps-contract-2025-12-17",
      sourceLabel: "Nasdaq / PRNewswire (Dec 17, 2025)",
      impact: "pos", impactLabel: "+$40M/yr Confirmed",
      title: "First South American C-EPS Contract (>300,000 Units/Yr, Early 2028 SOP)",
      summary: "Won CAAS's first large-scale C-EPS vehicle platform contract from a leading South American automaker (>300,000 units/yr planned volume; mass production early 2028). CAAS already holds >30% local steering market share in Brazil ($68.7M FY2025 revenue at 20.5% segment gross margin).",
      caasDetail: "Mathematical impact: On the H1 2026 earnings call, CFO Jie Li explicitly confirmed ~$40M/yr in incremental revenue (~$133/unit ASP), lifting Brazil Henglong (94.19% owned) by >50% above FY2025 sales.",
      tags: ["Brazil / South America", "C-EPS", ">300k Units/Yr", "Early 2028 SOP"]
    },
    {
      id: "OEM-04", layer: "contracts", layerName: "OEM Contract & Plant", date: "Mar 20, 2026",
      sourceType: "Audited Form 20-F Note 27",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Note 27 & H1 2026 Call",
      impact: "pos", impactLabel: "USMCA Tariff Shield",
      title: "$15.8M Saltillo, Mexico Plant Acquisition (Henglong Mexico — USMCA Hub)",
      summary: "On March 20–21, 2026, wholly-owned CHL Mexico / Henglong Mexico paid $15.8M to acquire industrial land and facilities in Derramadero, Saltillo, Coahuila—directly adjacent to Stellantis's major Saltillo truck and van manufacturing complex.",
      caasDetail: "Strategic math: Protects CAAS's $125.1M North America revenue (16.3% of FY2025) from the 62.5% China-origin U.S. tariff stack by localizing USMCA-compliant EPS production, unlocking $30M–$60M/yr in net North American expansion once commissioned in 2027–2028.",
      tags: ["Saltillo Mexico", "$15.8M CapEx", "USMCA Shield", "Stellantis / Ford"]
    },
    {
      id: "OEM-05", layer: "contracts", layerName: "OEM Contract & Plant", date: "Nov 3, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-signs-strategic-cooperation-mou-kyb-umw-advance-high-end",
      sourceLabel: "Nasdaq / PRNewswire (Nov 3, 2025)",
      impact: "pos", impactLabel: "ASEAN Expansion",
      title: "Strategic Cooperation MoU with KYB-UMW Malaysia (SP25 Serendah Plant)",
      summary: "Signed strategic MoU with KYB-UMW Malaysia Sdn. Bhd. (owned by Japan's KYB and Malaysia's UMW) leveraging KYB-UMW's new SP25 plant at its Serendah campus (completed Dec 2025 / operational 2026) to localize steering production for Perodua (~350k+ vehicles/yr) and ASEAN OEM/aftermarket channels.",
      caasDetail: "Strategic math: Capital-light entry into ASEAN via CAAS's existing 40% JV partner KYB; potential $25M–$50M/yr incremental regional sales by 2030 while bypassing Southeast Asian import duties.",
      tags: ["Malaysia", "KYB-UMW", "Perodua / ASEAN", "SP25 Plant"]
    },
    {
      id: "OEM-06", layer: "contracts", layerName: "OEM Contract & Plant", date: "Oct 5, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-fully-redundant-ap04-eps-platform-meets-aspice-40-cl2-joint",
      sourceLabel: "Nasdaq / PRNewswire (Oct 5, 2026)",
      impact: "pos", impactLabel: "China OEM R-EPS Win",
      title: "Leading China OEM Mainstream R-EPS Platform Award (Alongside AP04 Audit)",
      summary: "Hidden inside the Oct 5, 2026 ASPICE 4.0 CL2 press release, CAAS revealed it also won development rights for a leading Chinese automaker's mainstream R-EPS vehicle platform—proof that European ASIL-D/ASPICE certification is directly converting into high-ASP domestic EV awards.",
      caasDetail: "Validates dual-market leverage: R-EPS carries 2.2x–2.5x the ASP of C-EPS and historically belonged to Bosch, ZF, and Nexteer inside China.",
      tags: ["China OEM", "R-EPS Award", "AP04 Platform", "Import Substitution"]
    },
    {
      id: "OEM-07", layer: "contracts", layerName: "OEM Contract & Plant", date: "Nov–Dec 2022",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-launches-new-electric-power-steering-systems-for-byd-2022-12",
      sourceLabel: "Nasdaq / PRNewswire (Nov 29 & Dec 12, 2022)",
      impact: "pos", impactLabel: "Anchor EV Partner",
      title: "BYD 20-Year Strategic Partnership (>3M Sets; First DP-EPS Supplier to BYD Tang)",
      summary: "Expanded CAAS's 20-year partnership with BYD (>3 million steering systems supplied historically) with new C-EPS, DP-EPS, and R-EPS platform awards, making CAAS the first domestic DP-EPS supplier for the flagship BYD Tang.",
      caasDetail: "Together with Chery (Wuhu EPS units +138.6% YoY in Q3 2026), Geely, FAW, and Dongfeng, BYD anchors CAAS's domestic NEV scale as China NEV penetration hit 49.6% in H1 2026.",
      tags: ["BYD", "DP-EPS / R-EPS", "Chery (+139%)", "NEV Anchor"]
    },
    {
      id: "OEM-08", layer: "contracts", layerName: "OEM Contract & Plant", date: "Jan 7, 2025",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-wins-supplier-awards-leading-oems-2025-01-07",
      sourceLabel: "Nasdaq / PRNewswire (Jan 7, 2025)",
      impact: "pos", impactLabel: "CV +42.9% H1 26",
      title: "Foton Motor & Shaanxi Heavy Truck Top Supplier Awards (Jiulong CV Boom)",
      summary: "Recognized with top quality and strategic supplier awards from China's leading commercial vehicle OEMs (Foton Motor and Shaanxi Heavy Truck). Wholly-owned Jiulong CV subsidiary subsequently grew +28.9% in FY2025 ($92.3M) and accelerated +42.9% YoY to $61.7M in H1 2026.",
      caasDetail: "Heavy-duty trucks and buses are upgrading rapidly from pure HPS to electro-hydraulic iRCB/eRCB steering—driving higher ASP and margin at 100%-owned Jiulong.",
      tags: ["Foton", "Shaanxi Heavy Truck", "Jiulong 100%", "CV +42.9%"]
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
      caasDetail: "Critical distinction: The >RMB 20B target applies to Hubei Henglong Enterprise Group (which includes CAAS plus non-listed affiliates). Our 2031 CAAS Base model assumes just $1.40B (~53% of Group's ex-VAT target)—leaving massive upside if CAAS captures 65%–75%.",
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
      caasDetail: "Pure incremental content per vehicle: RWS does NOT replace front steering—it adds a second ~$250–$350 actuator set to the same car (potential +$42M–$84M/yr at 150k–300k units).",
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
      caasDetail: "Vertical integration moat: Building high-torque brushless motors and ECUs (Wuhan Chuguanjie, 85%) in-house keeps gross margins at 21.5%—far above peers who outsource powerpacks.",
      tags: ["Wuhan Hyoseong 51%", ">20 N·m Motor", "eRCB", "Vertical Integration"]
    },
    {
      id: "TECH-07", layer: "tech", layerName: "Tech & 2030 Plan", date: "Jan 24, 2025 & Aug 17, 2026",
      sourceType: "Official Press Release",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-adds-another-national-green-factory-its-manufacturing",
      sourceLabel: "Nasdaq / PRNewswire (Jan 24, 2025 & Aug 17, 2026)",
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
      sourceLabel: "FY2025 Form 20-F Note 8 ($65.5M LT Inv.)",
      impact: "pos", impactLabel: "Free Software Option",
      title: "Strategic Tech Stakes: Sentient AB (40%, Sweden) & Bebest Shanghai (Brake-by-Wire)",
      summary: "CAAS carries $61.5M of long-term investments (June 30, 2026)—including a 40% stake ($19.14M) in Swedish ADAS/steering software specialist Sentient AB and an equity stake ($2.85M / RMB 20M) in Bebest Shanghai (intelligent One-Box brake-by-wire & chassis domain startups).",
      caasDetail: "Pure valuation upside: Our 2031 valuation model assigns $0.00 to all $61.5M of long-term investments—making Sentient AB's European ADAS software IP and Bebest's brake-by-wire partnership a free call option.",
      tags: ["Sentient AB 40%", "Bebest EHB", "ADAS Software", "$0 in Model"]
    },

    /* === FINANCIAL INFLECTION & CAPITAL RETURNS (6 Cards) === */
    {
      id: "FIN-01", layer: "financials", layerName: "Financials & Capital", date: "Nov 11, 2026",
      sourceType: "SEC Form 6-K",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-record-third-quarter-2026-eps-sales-board-approves-5",
      sourceLabel: "Form 6-K / Nasdaq (Nov 11, 2026)",
      impact: "pos", impactLabel: "EPS Units +40.1%",
      title: "Record Q3 2026 EPS Volume (567,314 Units, +40.1% YoY) & New $5M Buyback",
      summary: "Consolidated Q3 2026 EPS shipments surged +40.1% YoY to an all-time quarterly high of 567,314 units (9M: 1,461,381 units, +32.7%), led by Henglong KYB (466,899, +33.1%) and Wuhu/Chery (101,040, +138.6%). Board approved a new $5M share repurchase program up to $5.50/share through Nov 10, 2027.",
      caasDetail: "Implied Q3 EPS revenue ≈ $122M (~$490M annualized run-rate vs. $317.5M FY2025!), pointing to a likely beat of $850M FY2026 guidance. Caveat: watch actual buyback execution given minimal 2025 repurchases.",
      tags: ["Q3 EPS +40.1%", "Wuhu +138.6%", "$5M Buyback <=$5.50", "Guidance Beat Signal"]
    },
    {
      id: "FIN-02", layer: "financials", layerName: "Financials & Capital", date: "Aug 13, 2026",
      sourceType: "SEC Form 6-K",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-record-earnings-share-rose-98-first-half-2026-2026-08-13",
      sourceLabel: "H1 2026 Form 6-K (Aug 13, 2026)",
      impact: "pos", impactLabel: "EBIT +100% / 10.5%",
      title: "H1 2026 Inflection: Revenue +20.1% ($412.5M), EBIT +100.4% (10.5%), EPS +98% ($0.97)",
      summary: "Against a −4.1% contraction in overall China vehicle sales (CAAM), CAAS grew H1 2026 sales +20.1% (EPS +32.2% to 46.8% of mix), expanded gross margin +430 bps to 21.5%, doubled operating income to $43.3M (10.5% margin), nearly doubled Parent EPS to $0.97, and raised FY2026 revenue guidance from $810M to $850.0M.",
      caasDetail: "Crucially, NCI share of net income fell from 21.7% (H1 25) to 13.1% (H1 26) as 100%-owned Henglong (+25.3%), Jiulong (+42.9%), and Wuhu (+40.3%) led growth—magnifying Parent EPS leverage.",
      tags: ["Rev +20.1%", "GP 21.5%", "EBIT 10.5%", "Guidance $850M"]
    },
    {
      id: "FIN-03", layer: "financials", layerName: "Financials & Capital", date: "Apr 22, 2026",
      sourceType: "Audited Form 20-F",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-reports-record-earnings-share-and-net-sales-2025-2026-04-22",
      sourceLabel: "FY2025 Form 20-F (Apr 22, 2026)",
      impact: "pos", impactLabel: "57% FY25 FCF Yield",
      title: "FY2025 Audited Record: $765.7M Sales (+17.6%), $111.6M OCF & $74.4M FCF",
      summary: "Audited FY2025 revenue reached $765.7M, EBIT rose +33.2% to $53.6M (7.0% even as R&D surged +63% to $45.1M), Parent NI rose +42.9% to $42.8M ($1.42 EPS), and Operating Cash Flow exploded to $111.6M ($74.4M FCF after $37.2M PP&E CapEx).",
      caasDetail: "Forensic check: FY2025 depreciation dipped $6.0M YoY ($18.7M → $12.7M, ~78 bps margin help), but H1 2026 D&A normalized ($7.85M vs $8.27M H1 25) while gross margin STILL expanded to 21.5%—confirming genuine structural mix upgrade.",
      tags: ["$111.6M OCF", "$74.4M FCF", "R&D +63%", "Audited 20-F"]
    },
    {
      id: "FIN-04", layer: "financials", layerName: "Financials & Capital", date: "Mar 2024",
      sourceType: "Audited Form 20-F Note 20",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Equity Statement",
      impact: "pos", impactLabel: "$235M Private Mark",
      title: "KYB Valued Just Henglong KYB at $235M (60% Stake = $141M > Entire CAAS Mkt Cap)",
      summary: "In March 2024, Japanese Tier-1 partner KYB Corporation invested $15.5M (RMB 110M) to raise its stake in the Henglong KYB EPS joint venture by 6.6% (from 33.4% to 40.0%), pricing 100% of this single subsidiary at $235M (~10.3x its FY2025 segment net income of $22.9M).",
      caasDetail: "Sum-of-the-parts absurdity: CAAS's 60% stake in Henglong KYB alone ($141M) exceeds CAAS's entire $130.0M Nasdaq market cap—meaning buyers get 100%-owned Henglong ($365M rev), Jiulong ($92M rev), Hubei Henglong ($122M rev), Brazil, Wuhu, Mexico, and $125M parent net cash for LESS THAN ZERO.",
      tags: ["KYB Mark $235M", "10.3x Private P/E", "SOTP Floor"]
    },
    {
      id: "FIN-05", layer: "financials", layerName: "Financials & Capital", date: "FY2025 20-F Note 14",
      sourceType: "Audited Form 20-F Note 14",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Note 14 (Taxes Payable)",
      impact: "pos", impactLabel: "+$8.8M/yr FCF Boost",
      title: "$35.6M U.S. TCJA Transition Tax Fully Paid Off in 2025 ($0 Due in 2026+)",
      summary: "CAAS completed the final $8.8M installment in 2025 (following $7.0M in 2024) of its 8-year, $35.6M U.S. 2017 Tax Cuts and Jobs Act deemed-repatriation transition tax liability—eliminating an annual cash drain permanently starting in 2026.",
      caasDetail: "Hidden cash-flow tailwind: Frees ~$8.8M/yr of recurring cash flow starting FY2026 (equal to 6.8% of CAAS's entire market cap!), directly funding Saltillo Mexico CapEx or the $5M buyback.",
      tags: ["TCJA Paid Off", "$0 Due 2026+", "+$8.8M/yr Cash"]
    },
    {
      id: "FIN-06", layer: "financials", layerName: "Financials & Capital", date: "Jul 2024 – Nov 2026",
      sourceType: "Audited Form 20-F Note 18",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-announces-special-cash-dividend-2024-07-19",
      sourceLabel: "Nasdaq (Jul 19, 2024) & 20-F Note 18",
      impact: "mix", impactLabel: "Mixed Track Record",
      title: "Capital Return Reality: $0.80 Special Div ($24.1M) Paid in 2024, Minimal Buybacks",
      summary: "CAAS proved it can distribute USD cash to U.S. shareholders via a $0.80/share ($24.15M) special dividend in 2024. However, under its Nov 2024–Nov 2025 $5M buyback authorization, CAAS repurchased only 15,000 shares ($0.07M) and zero shares in FY2025, and has no regular dividend policy currently.",
      caasDetail: "Honest discipline: This uneven follow-through explains why the market discounts CAAS's cash. Our valuation model therefore assumes zero regular dividend in Bear, a conservative 10% FCF payout in Base, and only $3M/yr of buybacks.",
      tags: ["$0.80 Div 2024", "15k Shares Bought", "Capital Return Watch"]
    },

    /* === TRADE, REGULATION & GOVERNANCE RISKS (8 Cards) === */
    {
      id: "RISK-01", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Feb–Apr 2026",
      sourceType: "Audited Form 20-F Item 3",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Item 3 & Q4 25 Call",
      impact: "high", impactLabel: "#1 Macro Risk (62.5%)",
      title: "62.5% U.S. Tariff Stack on PRC Steering Exports (Post-SCOTUS IEEPA Ruling)",
      summary: "Form 20-F Item 3 details a 62.5% cumulative U.S. tariff stack on Chinese-made auto parts: 2.5% MFN + 25% Sec 301 + 25% Sec 232 (May 3, 2025) + 10% Sec 122 (Feb 24, 2026, replacing IEEPA tariffs struck down by the U.S. Supreme Court on Feb 20, 2026). CAAS's effective rate eased from ~70% to ~60%.",
      caasDetail: "Mitigation check: U.S. sales ($125.1M / 16.3% of FY25) still grew +3.5% in H1 2026 ($59.2M) via OEM cost-sharing and tariff refunds, while the $15.8M Saltillo, Mexico facility directly builds a USMCA-exempt manufacturing bypass.",
      tags: ["62.5% U.S. Tariffs", "Sec 301/232/122", "SCOTUS IEEPA", "Mexico Hedge"]
    },
    {
      id: "RISK-02", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Eff. MY2027 / MY2030",
      sourceType: "U.S. Federal Regulation",
      sourceUrl: "https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-E/part-791",
      sourceLabel: "15 CFR Part 791 (U.S. BIS Rule)",
      impact: "neg", impactLabel: "NA Software Constraint",
      title: "U.S. BIS Connected Vehicle Rule (15 CFR Part 791) — VCS & ADS Software Ban",
      summary: "The U.S. Commerce Department (BIS) final rule bars PRC-linked Vehicle Connectivity Systems (VCS) and Level 3+ Automated Driving Systems (ADS) software starting MY2027, and VCS hardware starting MY2030, in U.S. passenger vehicles (<10,001 lbs).",
      caasDetail: "Nuanced scope: Pure EPS steering hardware/actuators are NOT classified as VCS (bluetooth/cellular/Wi-Fi/satellite). However, L3+ ADS software lineage rules could limit PRC-developed autonomous steering software in U.S. cars—where 40%-owned Swedish Sentient AB helps, though PRC parent ownership still warrants caution.",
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
      caasDetail: "Both opportunity and competitive hurdle: Unlocks $650–$950/vehicle SbW TAM, but CAAS must prove mass-production SbW competitiveness against Nexteer (7 SOP awards) and Bethel/Shibao in 2027–2029.",
      tags: ["GB 17675-2025", "Steer-by-Wire", "ZF/Nexteer 85% Share", "2027–2029 Race"]
    },
    {
      id: "RISK-04", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Sep 11, 2025",
      sourceType: "Official Press Release & 20-F",
      sourceUrl: "https://www.nasdaq.com/press-release/china-automotive-systems-completes-redomiciliation-merger-2025-09-11",
      sourceLabel: "Nasdaq (Sep 11, 2025) & Form 20-F",
      impact: "neg", impactLabel: "Lower Disclosure Cadence",
      title: "Cayman Islands Redomiciliation & Foreign Private Issuer (FPI) Reporting Shift",
      summary: "Completed redomiciliation from Delaware to the Cayman Islands on Sept 11, 2025, transitioning from U.S. domestic 10-K/10-Q/proxy reporting to Foreign Private Issuer (20-F / semi-annual 6-K) status. Note 21 confirms CAAS remains treated as a U.S. corporation for U.S. federal tax (IRC §7874, minor GILTI).",
      caasDetail: "Double-edged impact: Cuts SEC compliance cost and keeps direct equity ownership (NOT a VIE, NOT ADSs), but dropping full Q1/Q3 10-Q financial statements reduces quarterly visibility—a key reason U.S. institutions stay away.",
      tags: ["Cayman FPI", "Semi-Annual 6-K", "Not a VIE", "IRC §7874 GILTI"]
    },
    {
      id: "RISK-05", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Item 16F",
      sourceType: "Audited Form 20-F Item 15/16F",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Items 15 & 16F",
      impact: "neg", impactLabel: "Audit & Controls Watch",
      title: "Auditor Rotation (PwC Zhong Tian → Grant Thornton Zhitong) & ICFR History",
      summary: "Rotated independent auditor from PwC Zhong Tian to Grant Thornton Zhitong (PCAOB-registered) for FY2025 with an unqualified opinion. Management disclosed past material weaknesses in U.S. GAAP reporting controls that required remediation investments.",
      caasDetail: "Important micro-cap governance check: Leaving a Big-4 auditor (common across U.S.-listed China small-caps in 2024–2025) keeps the valuation multiple compressed until Grant Thornton builds multi-year audit continuity and clean ICFR sign-offs.",
      tags: ["Grant Thornton", "Ex-PwC", "Unqualified Opinion", "ICFR Watch"]
    },
    {
      id: "RISK-06", layer: "risks", layerName: "Tariffs & Governance Risk", date: "FY2025 20-F Item 7",
      sourceType: "Audited Form 20-F Item 7 & Note 8",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Item 7 & H1 2026 6-K",
      impact: "neg", impactLabel: "Governance Discount",
      title: "Chairman 57.3% Control, Related-Party CapEx & $38.9M LP Venture Funds",
      summary: "Chairman Hanlin Chen owns 57.25% (insiders 64.76%). In FY2025, CAAS recorded $33.5M related-party sales (4.4%), $34.0M related-party COGS purchases (5.5%), $23.2M related-party PP&E/equipment purchases ($6.7M in H1 26), and holds $38.9M across 5 domestic LP venture funds (distributing $3.4M in FY25 and $3.1M in H1 26).",
      caasDetail: "Balanced view: Insiders take modest cash pay (~$1.3M total in FY25), have zero SBC dilution, and added ex-Nexteer President Tao Liu as Independent Director (June 2025). Still, related-party CapEx and LP funds require constant 20-F scrutiny.",
      tags: ["57.3% Chairman", "Related-Party CapEx", "$38.9M LP Funds", "Ex-Nexteer Board"]
    },
    {
      id: "RISK-07", layer: "risks", layerName: "Tariffs & Governance Risk", date: "Dec 2026 Market",
      sourceType: "Market & Filing Data",
      sourceUrl: "https://www.nasdaq.com/market-activity/stocks/caas",
      sourceLabel: "Nasdaq Market Activity (Dec 2026)",
      impact: "mix", impactLabel: "Institutional Lockout",
      title: "Micro-Cap Illiquidity (~12k Shares/Day ADTV) & Zero Sell-Side Coverage",
      summary: "With a 35.2% public float (~10.6M shares) and ~$55k/day average dollar trading volume (~12k–13k shares/day), CAAS is completely uninvestable for large mutual funds and has virtually zero Wall Street analyst coverage.",
      caasDetail: "Why it creates opportunity: Illiquidity forces a steep multiple discount today (2.3x TTM P/E, 0.29x P/B), but any combination of earnings compounding, buyback execution, or a secondary/HKEX catalyst can re-rate thin floats sharply.",
      tags: ["~12k Shares/Day", "$130M Mkt Cap", "Zero Sell-Side", "Limit Orders Only"]
    },
    {
      id: "RISK-08", layer: "risks", layerName: "Tariffs & Governance Risk", date: "2025–2026 Macro",
      sourceType: "Audited Form 20-F Item 5",
      sourceUrl: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001157762&type=20-F",
      sourceLabel: "FY2025 Form 20-F Item 5 & CAAM Data",
      impact: "neg", impactLabel: "Ongoing Margin Test",
      title: "China OEM Price War, Top-5 Customer Concentration (55.3%) & EU Trade Friction",
      summary: "CAAS's top 5 customers represent 55.3% of FY2025 revenue (two >10% customers = 21.6% and 16.2%, $286.7M combined). Chinese OEMs demand 2%–5% annual price-downs amid fierce domestic EV price competition, while EU countervailing duties on China-built EVs reshape European sourcing.",
      caasDetail: "Reality check: Despite China's brutal 2025–2026 auto price war, CAAS expanded gross margin from 16.8% (FY24) to 19.0% (FY25) to 21.5% (H1 2026) via EPS/R-EPS mix and vertical integration—while rival Zhejiang Shibao's Q2 2026 gross margin fell to 15.3%.",
      tags: ["Top-5 = 55.3%", "OEM Price-Downs", "EU Trade Policy", "21.5% GP Proof"]
    }
  ],

  /* 2031 Scenario Presets (Exact Mirror of model_caas_2031.py) */
  scenarios: {
    cat: {
      name: "Catastrophe",
      prob: 0.10,
      priceUsd: 1.50,
      divsUsd: 0.00,
      moic: 0.35,
      irrPct: -29.7,
      year: 3
    },
    bear: {
      name: "Bear",
      prob: 0.25,
      label: "Bear (25% weight) — U.S. tariff shock, China EV price war, delayed ramps & 50% cash discount",
      revCagr: 4.0,
      ebit2031: 6.5,
      etr: 22.0,
      nci: 15.0,
      cashCredit: 50,
      exitMult: 5.0,
      divPayout: 0,
      buybackMYr: 1.5
    },
    base: {
      name: "Base",
      prob: 0.45,
      label: "Base (45% weight) — Steady EPS/R-EPS & Europe/Brazil/Mexico ramp; 9.0% EBIT (~150 bps below H1 26)",
      revCagr: 10.5,
      ebit2031: 9.0,
      etr: 20.0,
      nci: 14.0,
      cashCredit: 75,
      exitMult: 7.5,
      divPayout: 10,
      buybackMYr: 3.0
    },
    bull: {
      name: "Bull",
      prob: 0.20,
      label: "Bull (20% weight) — Full R-EPS 1M scale, RWS/SbW adoption & KYB-equivalent 10.5x exit multiple",
      revCagr: 16.0,
      ebit2031: 11.0,
      etr: 18.5,
      nci: 13.0,
      cashCredit: 85,
      exitMult: 10.5,
      divPayout: 20,
      buybackMYr: 5.0
    }
  },

  /* 46-Term Plain-English Glossary (Automotive Steering + Financial Forensics) */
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
      body: "The automaker that designs, assembles, and sells finished vehicles (e.g., BYD, Stellantis, Ford, Chery, Volkswagen, Geely, Foton)."
    },
    tier1: {
      title: "Tier-1 Supplier",
      body: "A component systems manufacturer that designs, validates, and ships complete safety-critical assemblies (like full EPS systems) directly to vehicle OEM assembly plants."
    },
    usmca: {
      title: "USMCA — U.S.-Mexico-Canada Agreement",
      body: "North American free-trade pact allowing automotive components meeting regional content rules made in Mexico (such as CAAS's new $15.8M Saltillo plant) to enter the U.S. exempt from China-origin Section 301/122 tariffs."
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
      title: "U.S. Section 301 Tariffs (25%)",
      body: "China-specific U.S. trade tariffs levied under the Trade Act of 1974 (25% on Chinese-made automotive steering parts), forming part of CAAS's 62.5% China-to-U.S. export tariff stack."
    },
    sec232: {
      title: "U.S. Section 232 Auto Parts Tariffs (25%)",
      body: "National-security tariffs on imported automotive parts effective May 3, 2025 (with USMCA compliance carve-outs), raising the incentive for CAAS's Saltillo, Mexico localization."
    },
    sec122: {
      title: "U.S. Section 122 Surcharge (10%)",
      body: "Temporary 10% global balance-of-payments tariff imposed Feb 24, 2026 after the U.S. Supreme Court struck down IEEPA tariffs on Feb 20, 2026—bringing CAAS's statutory China-origin U.S. stack to 62.5% (down from ~70% under IEEPA)."
    },
    ieepa: {
      title: "IEEPA — Supreme Court Tariff Ruling (Feb 2026)",
      body: "On Feb 20, 2026, the U.S. Supreme Court struck down broad tariffs imposed under the International Emergency Economic Powers Act, lowering CAAS's effective China-to-U.S. tariff burden from ~70% to ~60% (after 10% Sec 122 replacement)."
    },
    mes: {
      title: "MES / AGV / Poka-Yoke Automation",
      body: "Manufacturing Execution Systems (MES), Automated Guided Vehicles (AGVs), and computer-vision error-proofing (Poka-Yoke) deployed on CAAS's European EPS line to achieve zero-defect traceability."
    },
    ebit: {
      title: "EBIT — Operating Income",
      body: "Earnings Before Interest and Taxes (Income from Operations). Measures core factory profitability before financing, FX noise, government grants, and taxes. CAAS doubled EBIT to $43.3M (10.5% margin) in H1 2026."
    },
    nopat: {
      title: "Parent-Attributable NOPAT",
      body: "Net Operating Profit After Tax belonging strictly to CAAS common shareholders: Consolidated EBIT × (1 − Effective Tax Rate) × (1 − Non-Controlling Interest Share). Eliminates NCI double-counting."
    },
    fcf: {
      title: "FCF — Free Cash Flow",
      body: "Cash generated by operations (OCF) minus capital expenditures (PP&E and intangibles). CAAS generated $74.4M of FCF in FY2025 (57.2% FCF yield on its $130.0M market cap!)."
    },
    ocf: {
      title: "OCF — Operating Cash Flow",
      body: "Actual cash collected from customers minus cash paid to suppliers, employees, and tax authorities. CAAS generated $111.6M OCF in FY2025 (215% of consolidated net income) and $47.8M in H1 2026."
    },
    ev: {
      title: "EV — Enterprise Value",
      body: "Market Cap minus Excess Net Cash (plus total bank debt). Using consolidated unpledged net cash ($139.7M), CAAS trades at negative EV (−$9.6M); even after stripping NCI's share and a $34M operating cash buffer, model EV is just $39.3M (0.52x TTM EBIT)."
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
      body: "China's preferential 15% corporate income tax rate (vs. 25% standard) for qualified tech manufacturers. Eight core CAAS PRC subsidiaries hold HNTE status, renewed every 3 years."
    },
    gilti: {
      title: "IRC §7874 / U.S. GILTI Tax",
      body: "Per FY2025 Form 20-F Note 21, even after redomiciling to the Cayman Islands, CAAS remains treated as a U.S. corporation for U.S. federal tax purposes, creating a minor Global Intangible Low-Taxed Income (GILTI) tax (~$0.8M in FY25)."
    },
    tcja: {
      title: "2017 U.S. TCJA Transition Tax",
      body: "A one-time $35.6M U.S. deemed-repatriation tax assessed on CAAS in 2017 and paid over 8 annual installments. The final $8.8M payment was completed in FY2025, leaving $0 due in 2026+."
    },
    fpi: {
      title: "FPI — Foreign Private Issuer",
      body: "SEC status gained after CAAS's Sept 2025 Cayman redomiciliation. Allows semi-annual financial reporting (Form 6-K) and annual Form 20-F instead of full quarterly Form 10-Q filings."
    },
    vie: {
      title: "VIE — Variable Interest Entity (CAAS Has NONE!)",
      body: "A contractual shell structure used by Chinese internet stocks (like Alibaba or Yuanbao) to bypass foreign ownership bans. CAAS has ZERO VIEs—it directly owns equity in its PRC, Mexican, Brazilian, Italian, and U.S. operating subsidiaries."
    },
    wht: {
      title: "PRC Dividend WHT (10%)",
      body: "China's 10% withholding tax on profits repatriated from mainland subsidiaries to foreign parent holding companies (5% if Hong Kong Genesis qualifies under China–HK treaty; modeled conservatively at 10%)."
    },
    etr: {
      title: "ETR — Effective Tax Rate",
      body: "Total income tax expense divided by pre-tax income. CAAS's ETR was 18.9% in FY2025 (helped by −$5.42M PRC 100% R&D super-deduction) and 21.3% in H1 2026; modeled at 20.0% in Base."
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
      body: "After-tax operating profit divided by net fixed assets plus non-cash working capital. CAAS generates ~25%–30% ROIC (~3.7x sales-to-invested-capital), far above global Tier-1 steering peers."
    },
    moic: {
      title: "MOIC — Multiple on Invested Capital",
      body: "Total cumulative USD return (2031 share price + cumulative net dividends) divided by the $4.31 entry price. Example: Base case $29.63 + $0.63 divs = $30.26 ÷ $4.31 = 7.02x MOIC."
    },
    irr: {
      title: "IRR — Internal Rate of Return",
      body: "Compound annual percentage return accounting for exact timing of annual dividends and 2031 terminal exit value."
    },
    cagr: {
      title: "CAGR — Compound Annual Growth Rate",
      body: "Smoothed annualized growth rate over a multi-year period (e.g., Base 10.5% 5Y CAGR takes CAAS from $850M FY26E to $1,400M in 2031)."
    },
    adtv: {
      title: "ADTV — Average Daily Trading Volume",
      body: "Average number of shares traded per day. CAAS trades ~12k–13k shares/day (~$55k/day), requiring patient limit orders and preventing large institutional funds from buying easily."
    },
    lp: {
      title: "PRC Limited Partnership (LP) Venture Funds",
      body: "Five domestic private equity/venture funds in which CAAS holds minority LP stakes ($38.9M carrying value at YE25). Returned $3.4M cash in FY25 and $3.1M in H1 26, but valued at $0 in our 2031 model."
    },
    sbc: {
      title: "SBC — Stock-Based Compensation",
      body: "Share dilution granted to executives/staff. CAAS has ZERO ongoing SBC dilution: zero options granted in FY24–FY25, and the final 7,500 options ($6.26 strike) expired in early 2026."
    },
    base_irr_split: {
      title: "Base IRR Return Decomposition (+48.5%/yr)",
      body: "Of Base's +48.5%/yr IRR, +47.0%/yr comes from 2031 share-price appreciation ($4.31 → $29.63) and +1.4%/yr from cumulative net dividends ($0.63/sh after 10% PRC WHT). Even at 0.0x EV/NOPAT (zero business value), net cash accumulation yields +13.3%/yr."
    }
  }
};
