/* ==========================================================================
   CAAS (NASDAQ: CAAS) — Interactive Research Controller
   Progress bar, Chart.js exhibits, 32-card contract/risk explorer, WAI-ARIA
   global competitor tabs, deterministic 2031 valuation sandbox & glossary.
   ========================================================================== */

let payoffChartInstance = null;
const peerChartInstances = { hk: [], japan: [], korea: [], germany: [] };

/* ==========================================================================
   1. 2031 CASH-FLOW VALUATION SOLVER (Exact 1:1 mirror of review/model_caas_2031.py)
   Horizon: Jan 1, 2027 – Dec 31, 2031 | $0 buybacks | 0% divs | Uniform 14% NCI
   ========================================================================== */
function irrFromCfs(cfs) {
  let lo = -0.95;
  let hi = 5.0;
  for (let i = 0; i < 120; i++) {
    const mid = (lo + hi) / 2.0;
    let npv = 0;
    for (let t = 0; t < cfs.length; t++) {
      npv += cfs[t] / Math.pow(1.0 + mid, t);
    }
    if (npv > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2.0;
}

function runModel(params) {
  const m = window.CAAS_DATA.meta;
  const price0 = m.priceUsd;
  const revY0 = params.revY0 !== undefined ? params.revY0 : m.revY0;
  const ebitY0Pct = params.ebitY0Pct !== undefined ? params.ebitY0Pct : m.ebitY0Pct;
  const excessCash0 = params.excessCash0 !== undefined ? params.excessCash0 : m.excessCash0;
  const ltInvNav = params.ltInvNav !== undefined ? params.ltInvNav : m.ltInvIntrinsicNav;
  const salesToCap = params.salesToCap !== undefined ? params.salesToCap : m.salesToCap;
  const nciPct = params.nci !== undefined ? params.nci : m.nciPct;
  const dilPctYr = params.dilPctYr !== undefined ? params.dilPctYr : 0.0;

  let rev = revY0;
  let cash = excessCash0;
  let shares = m.sharesM;

  const g = params.revCagr / 100.0;
  const etr = params.etr / 100.0;
  const nci = nciPct / 100.0;
  const divP = params.divPayout / 100.0;
  const exitMult = params.exitMult;
  const cashCredit = params.cashCredit / 100.0;

  const divsPerSh = [];
  const yearly = [];

  for (let yr = 1; yr <= 5; yr++) {
    const prevRev = rev;
    rev = prevRev * (1.0 + g);
    const dRev = rev - prevRev;

    const ebitM = (ebitY0Pct + (params.ebit2031 - ebitY0Pct) * (yr / 5.0)) / 100.0;
    const ebit = rev * ebitM;
    const consolNopat = ebit * (1.0 - etr);
    const parentNopat = consolNopat * (1.0 - nci);

    const growthReinv = Math.max(0.0, dRev / salesToCap);
    const maintReinv = rev * m.maintNetCapexPct;
    const parentReinv = (growthReinv + maintReinv) * (1.0 - nci);

    const interestAfterTax = (cash >= 0.0 ? cash * m.cashYield : cash * m.debtCost) * (1.0 - etr);
    const parentNi = parentNopat + interestAfterTax;
    const parentFcf = parentNi - parentReinv;

    const grossDiv = Math.max(0.0, parentFcf) * divP;
    const netDivToSh = grossDiv * (1.0 - m.whtRate);

    // $0 modeled buybacks (any actual execution under $5M / <=$5.50 cap is unmodeled upside)
    const prevShares = shares;
    shares = prevShares * (1.0 + dilPctYr / 100.0);
    const avgShares = 0.5 * (prevShares + shares);
    const divPs = netDivToSh / avgShares;
    divsPerSh.push(divPs);

    cash = cash + parentFcf - grossDiv;

    yearly.push({
      year: 2026 + yr,
      rev,
      ebitPct: ebitM * 100.0,
      ebit,
      parentNopat,
      parentNi,
      parentReinv,
      parentFcf,
      cash,
      shares,
      divPs
    });
  }

  const end = yearly[yearly.length - 1];
  const ev2031 = end.parentNopat * exitMult;
  const creditedCash = end.cash >= 0 ? end.cash * cashCredit : end.cash;
  const creditedLtInv = ltInvNav * cashCredit;
  const eqVal2031 = Math.max(0.0, ev2031 + creditedCash + creditedLtInv);
  const price2031 = eqVal2031 / end.shares;

  const cumDivs = divsPerSh.reduce((a, b) => a + b, 0);
  const totalProceeds = price2031 + cumDivs;
  const moic = totalProceeds / price0;

  const cfs = [-price0, divsPerSh[0], divsPerSh[1], divsPerSh[2], divsPerSh[3], divsPerSh[4] + price2031];
  const irr = irrFromCfs(cfs);

  return {
    rev2031: end.rev,
    ebit2031: end.ebit,
    parentNopat2031: end.parentNopat,
    parentNi2031: end.parentNi,
    endingCash: end.cash,
    endingShares: end.shares,
    ev2031,
    creditedCash,
    creditedLtInv,
    price2031,
    cumDivs,
    moic,
    irrPct: irr * 100.0,
    cfs,
    yearly
  };
}

function blendedExpectedReturn(survRes, catProbPct) {
  const m = window.CAAS_DATA.meta;
  const catP = Math.max(0, Math.min(1, catProbPct / 100.0));
  const survP = 1.0 - catP;
  const catCfs = [-m.priceUsd, 0, 0, m.catRecoveryUsd, 0, 0];
  const catMoic = m.catRecoveryUsd / m.priceUsd;

  const wtdCfs = [];
  for (let t = 0; t < 6; t++) {
    wtdCfs.push(catP * catCfs[t] + survP * survRes.cfs[t]);
  }
  const irrPct = irrFromCfs(wtdCfs) * 100.0;
  const moic = catP * catMoic + survP * survRes.moic;
  return { irrPct, moic };
}

/* ==========================================================================
   2. READING PROGRESS & ACTIVE NAV
   ========================================================================== */
function initScrollChrome() {
  const bar = document.getElementById("readingProgress");
  const navLinks = Array.from(document.querySelectorAll("nav.nav-links a[href^='#']"));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (bar) bar.style.width = `${Math.min(100, Math.max(0, (window.scrollY / max) * 100))}%`;

    const y = window.scrollY + 130;
    let activeId = sections[0] ? sections[0].id : "";
    for (const sec of sections) {
      if (sec.offsetTop <= y) activeId = sec.id;
    }
    navLinks.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   3. PRIMARY CHARTS (Historical Trajectory, Industry Exhibits, Pipeline)
   ========================================================================== */
function initCoreCharts() {
  if (typeof Chart === "undefined" || !window.CAAS_DATA) return;
  Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
  Chart.defaults.color = "#475569";

  const d = window.CAAS_DATA;
  const legendBottom = { position: "bottom", labels: { boxWidth: 11, padding: 12, font: { size: 11 } } };

  // Chart 1: CAAS Historical Revenue Mix (EPS vs. Traditional) & EBIT Margin
  const hCtx = document.getElementById("historicalChart");
  if (hCtx) {
    const hs = d.historicalSeries;
    new Chart(hCtx, {
      type: "bar",
      data: {
        labels: hs.labels,
        datasets: [
          {
            label: "EPS Revenue ($M)",
            data: hs.epsRev,
            backgroundColor: "#2563EB",
            borderRadius: 4,
            stack: "rev",
            yAxisID: "y",
            order: 2
          },
          {
            label: "Traditional & Parts ($M)",
            data: hs.tradRev,
            backgroundColor: "#CBD5E1",
            borderRadius: 4,
            stack: "rev",
            yAxisID: "y",
            order: 2
          },
          {
            type: "line",
            label: "GAAP EBIT Margin (%)",
            data: hs.ebitPct,
            borderColor: "#059669",
            backgroundColor: "#059669",
            pointBackgroundColor: "#059669",
            pointBorderColor: "#FFFFFF",
            pointBorderWidth: 1.5,
            borderWidth: 2.8,
            pointRadius: 4.5,
            tension: 0.22,
            yAxisID: "y1",
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: legendBottom,
          tooltip: {
            callbacks: {
              label: ctx => ctx.dataset.yAxisID === "y1"
                ? `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%`
                : `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(1)}M`
            }
          }
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: {
            stacked: true,
            beginAtZero: true,
            suggestedMax: 900,
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `$${v}M` }
          },
          y1: {
            position: "right",
            beginAtZero: true,
            max: 14,
            grid: { drawOnChartArea: false },
            ticks: { callback: v => `${v}%` }
          }
        }
      }
    });
  }

  // Industry Exhibit 1: Global Steering TAM & EPS Shift
  const tamCtx = document.getElementById("industryTamChart");
  if (tamCtx) {
    const t = d.industryData.tamSeries;
    new Chart(tamCtx, {
      type: "bar",
      data: {
        labels: t.years,
        datasets: [
          {
            label: "Total Steering Market ($B)",
            data: t.totalUsdB,
            backgroundColor: "#CBD5E1",
            borderRadius: 5,
            order: 2
          },
          {
            label: "Electric Power Steering / SbW ($B)",
            data: t.epsUsdB,
            backgroundColor: "#2563EB",
            borderRadius: 5,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: legendBottom,
          tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(1)}B` } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, suggestedMax: 55, grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${v}B` } }
        }
      }
    });
  }

  // Industry Exhibit 2: Per-Vehicle Content (ASP) Upgrade Ladder
  const aspCtx = document.getElementById("industryAspChart");
  if (aspCtx) {
    const a = d.industryData.aspLadder;
    new Chart(aspCtx, {
      type: "bar",
      data: {
        labels: a.labels,
        datasets: [{
          label: "Typical Midpoint ASP per Vehicle ($)",
          data: a.midUsd,
          backgroundColor: ["#94A3B8", "#60A5FA", "#3B82F6", "#1D4ED8", "#0F766E", "#059669"],
          borderRadius: 5
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 6, right: 12 } },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const i = ctx.dataIndex;
                return `Typical range: $${a.lowUsd[i]}–$${a.highUsd[i]} / vehicle (mid ~$${a.midUsd[i]})`;
              }
            }
          }
        },
        scales: {
          x: { beginAtZero: true, max: 1000, grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${v}` } },
          y: { grid: { display: false }, ticks: { font: { size: 10.5 } } }
        }
      }
    });
  }

  // Industry Exhibit 3: China Chassis Upgrade & Domestic Localization Multiplier
  const chCtx = document.getElementById("industryChinaSbWChart");
  if (chCtx) {
    const c = d.industryData.chinaChassisShift;
    new Chart(chCtx, {
      type: "bar",
      data: {
        labels: c.labels.map(s => s.split("\n")),
        datasets: [
          {
            label: "Total 5-Module Chassis BOM ($/car)",
            data: c.totalBomUsd,
            backgroundColor: "#CBD5E1",
            borderRadius: 5
          },
          {
            label: "Chinese Tier-1 Addressable Value ($/car)",
            data: c.domesticAddrUsd,
            backgroundColor: "#1D4ED8",
            borderRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: legendBottom,
          tooltip: {
            callbacks: {
              label: ctx => {
                const extra = ctx.datasetIndex === 1 ? ` (${c.domesticSharePct[ctx.dataIndex]}% domestic share)` : "";
                return `${ctx.dataset.label}: $${ctx.parsed.y.toLocaleString()}${extra}`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${(v / 1000).toFixed(0)}k` } }
        }
      }
    });
  }

  // Industry Exhibit 4: Global Steering Peer Profitability vs. Growth (Apples-to-Apples EBIT Only)
  const mgCtx = document.getElementById("industryMarginGrowthChart");
  if (mgCtx) {
    const mg = d.industryData.globalMarginGrowth;
    new Chart(mgCtx, {
      type: "bar",
      data: {
        labels: mg.labels,
        datasets: [
          {
            label: "Operating Margin (%)",
            data: mg.ebitMarginPct,
            backgroundColor: mg.ebitMarginPct.map((v, i) => i === 0 ? "#059669" : (v < 0 ? "#DC2626" : "#64748B")),
            borderRadius: 4
          },
          {
            label: "Latest YoY Revenue Growth (%)",
            data: mg.revGrowthPct,
            backgroundColor: mg.revGrowthPct.map((v, i) => i === 0 ? "#2563EB" : (v < 0 ? "#FCA5A5" : "#93C5FD")),
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: legendBottom,
          tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y > 0 ? "+" : ""}${ctx.parsed.y.toFixed(1)}%` } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}%` } }
        }
      }
    });
  }

  // Part 02 Chart: Illustrative Two-Stage Revenue Bridge (FY25 -> FY26E $900M Start -> 2031 Base $1,384.8M, ex-Malaysia)
  const pbCtx = document.getElementById("pipelineBridgeChart");
  if (pbCtx) {
    const pb = d.pipelineBridge;
    let running = 0;
    const floatingData = pb.values.map((v, idx) => {
      if (pb.isTotal[idx]) {
        running = v;
        return [0, v];
      }
      const start = running;
      running += v;
      return v >= 0 ? [start, running] : [running, start];
    });
    const bgColors = pb.values.map((v, idx) => {
      if (idx === 0) return "#1E3A8A";
      if (idx === 1) return "#60A5FA";
      if (idx === 2) return "#4338CA";
      if (idx === pb.values.length - 1) return "#059669";
      return v < 0 ? "#DC2626" : "#2563EB";
    });

    new Chart(pbCtx, {
      type: "bar",
      data: {
        labels: pb.labels.map(s => s.split("\n")),
        datasets: [{
          label: "Revenue Bridge ($M)",
          data: floatingData,
          backgroundColor: bgColors,
          borderRadius: 4,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const v = pb.values[ctx.dataIndex];
                if (pb.isTotal[ctx.dataIndex]) return `Revenue Level: $${v.toFixed(1)}M`;
                return `Incremental: ${v >= 0 ? "+" : ""}$${v.toFixed(1)}M`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 9.5 } } },
          y: { beginAtZero: true, suggestedMax: 1650, grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${v}M` } }
        }
      }
    });
  }

  // Part 02 Chart: R-EPS Annual Capacity Ramp (2024 -> 2030)
  const rcCtx = document.getElementById("rEpsCapChart");
  if (rcCtx) {
    const rc = d.pipelineBridge.rEpsCapacity;
    new Chart(rcCtx, {
      type: "bar",
      data: {
        labels: rc.years,
        datasets: [{
          label: "Annual R-EPS Capacity (Thousands of Units)",
          data: rc.unitsK,
          backgroundColor: ["#93C5FD", "#60A5FA", "#2563EB", "#059669"],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const k = ctx.parsed.y;
                const estRev = Math.round((k * 340) / 1000);
                return `${k.toLocaleString()}k units/yr (~$${estRev}M full-utilization rev at $340 ASP)`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, max: 1150, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}k` } }
        }
      }
    });
  }
}

/* ==========================================================================
   4. LAZY COMPETITOR TAB CHARTS (Part 04)
   ========================================================================== */
function initPeerTabCharts(tabName) {
  if (typeof Chart === "undefined" || !window.CAAS_DATA) return;
  if (peerChartInstances[tabName] && peerChartInstances[tabName].length > 0) {
    peerChartInstances[tabName].forEach(c => c && c.resize());
    return;
  }

  const p = window.CAAS_DATA.peers;
  const legendBottom = { position: "bottom", labels: { boxWidth: 11, padding: 10, font: { size: 11 } } };

  if (tabName === "hk") {
    const mCtx = document.getElementById("hkMarginChart");
    if (mCtx) {
      peerChartInstances.hk.push(new Chart(mCtx, {
        type: "bar",
        data: {
          labels: p.hkCompare.labels,
          datasets: [
            { label: "YoY Rev Growth (%)", data: p.hkCompare.revGrowthPct, backgroundColor: "#2563EB", borderRadius: 4 },
            { label: "Operating Margin (%)", data: p.hkCompare.ebitMarginPct, backgroundColor: "#059669", borderRadius: 4 },
            { label: "Net Margin (%)", data: p.hkCompare.netMarginPct, backgroundColor: "#93C5FD", borderRadius: 4 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: legendBottom,
            tooltip: {
              callbacks: {
                label: ctx => ctx.parsed.y === null || ctx.parsed.y === undefined
                  ? `${ctx.dataset.label}: N/D (Net margin reported)`
                  : `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%`
              }
            }
          },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true, max: 25, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}%` } }
          }
        }
      }));
    }
    const vCtx = document.getElementById("hkValChart");
    if (vCtx) {
      peerChartInstances.hk.push(new Chart(vCtx, {
        type: "bar",
        data: {
          labels: p.hkCompare.labels,
          datasets: [
            { label: "Trailing / TTM P/E (x)", data: p.hkCompare.peRatio, backgroundColor: ["#059669", "#1E3A8A", "#D97706"], borderRadius: 5 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: ctx => `${ctx.parsed.y.toFixed(2)}x P/E (P/B: ${p.hkCompare.pbRatio[ctx.dataIndex].toFixed(2)}x)`
              }
            }
          },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true, max: 16, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}x` } }
          }
        }
      }));
    }
  } else if (tabName === "japan") {
    const jCtx = document.getElementById("jpSegChart");
    if (jCtx) {
      peerChartInstances.japan.push(new Chart(jCtx, {
        type: "bar",
        data: {
          labels: p.japanSegments.labels.map(s => s.split("\n")),
          datasets: [{
            label: "Automotive / Steering Segment Operating Margin (%)",
            data: p.japanSegments.marginPct,
            backgroundColor: ["#059669", "#2563EB", "#94A3B8", "#64748B", "#475569"],
            borderRadius: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: ctx => {
                  const tag = ctx.dataIndex === 0 ? "TTM H1 26 actual" : "Ann. segment sales";
                  return `${ctx.parsed.y.toFixed(2)}% EBIT margin (${tag} ~$${p.japanSegments.salesUsdB[ctx.dataIndex].toFixed(2)}B)`;
                }
              }
            }
          },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true, max: 12, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}%` } }
          }
        }
      }));
    }
  } else if (tabName === "korea") {
    const kCtx = document.getElementById("krTrendChart");
    if (kCtx) {
      peerChartInstances.korea.push(new Chart(kCtx, {
        type: "line",
        data: {
          labels: p.koreaTrend.labels.map(s => s.split("\n")),
          datasets: [
            {
              label: "CAAS GAAP EBIT Margin (%) — TTM H1 26 latest (H1: 10.5%)",
              data: p.koreaTrend.caasEbit,
              borderColor: "#059669",
              backgroundColor: "#059669",
              borderWidth: 3,
              pointRadius: 5,
              tension: 0.2
            },
            {
              label: "HL Mando (204320.KS) Operating Margin (%) — Q3 26 latest",
              data: p.koreaTrend.mandoEbit,
              borderColor: "#DC2626",
              backgroundColor: "#DC2626",
              borderWidth: 2.6,
              borderDash: [5, 4],
              pointRadius: 5,
              tension: 0.2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: { legend: legendBottom, tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%` } } },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true, max: 12, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}%` } }
          }
        }
      }));
    }
  } else if (tabName === "germany") {
    const gCtx = document.getElementById("deLayoffChart");
    if (gCtx) {
      peerChartInstances.germany.push(new Chart(gCtx, {
        type: "bar",
        data: {
          labels: p.germanyCrisis.labels.map(s => s.split("\n")),
          datasets: [{
            label: "Announced Restructuring Job Cuts (Thousands)",
            data: p.germanyCrisis.jobCutsK,
            backgroundColor: ["#DC2626", "#B91C1C", "#F59E0B"],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: ctx => `~${ctx.parsed.y.toFixed(1)}k announced job cuts (2024–2030 programs)` } }
          },
          scales: {
            x: { grid: { display: false } },
            y: { beginAtZero: true, max: 25, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}k` } }
          }
        }
      }));
    }
  }
}

/* ==========================================================================
   5. INTERACTIVE 32-CARD AGREEMENTS, TECH & RISKS EXPLORER
   ========================================================================== */
function initExplorer() {
  const listEl = document.getElementById("explorerList");
  const countEl = document.getElementById("explorerCount");
  const searchEl = document.getElementById("explorerSearch");
  const layerBtns = Array.from(document.querySelectorAll("[data-layer-filter]"));
  const impactBtns = Array.from(document.querySelectorAll("[data-impact-filter]"));
  if (!listEl || !window.CAAS_DATA) return;

  let activeLayer = "all";
  let activeImpact = "all";
  let query = "";
  let showAll = false;
  const toggleBtn = document.getElementById("explorerToggleBtn");
  const toggleWrap = document.getElementById("explorerToggleWrap");

  const badgeClass = imp => {
    if (imp === "pos") return "badge-pos";
    if (imp === "high") return "badge-high";
    if (imp === "neg") return "badge-neg";
    return "badge-mix";
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const items = window.CAAS_DATA.explorerItems.filter(it => {
      if (activeLayer !== "all" && it.layer !== activeLayer) return false;
      if (activeImpact !== "all" && it.impact !== activeImpact) return false;
      if (query) {
        const hay = `${it.id} ${it.layerName} ${it.date} ${it.title} ${it.summary} ${it.caasDetail} ${(it.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const isFiltered = activeLayer !== "all" || activeImpact !== "all" || Boolean(query);
    const shouldCollapse = !isFiltered && !showAll && items.length > 6;
    const visibleItems = shouldCollapse ? items.slice(0, 6) : items;

    if (countEl) {
      countEl.textContent = shouldCollapse
        ? `Showing top 6 of ${items.length} verified records (expand or filter below)`
        : `Showing ${items.length} of ${window.CAAS_DATA.explorerItems.length} verified records`;
    }
    if (toggleWrap && toggleBtn) {
      if (!isFiltered && items.length > 6) {
        toggleWrap.hidden = false;
        toggleBtn.textContent = showAll ? "Collapse to Top 6 Records" : `Show All ${items.length} Verified Records`;
      } else {
        toggleWrap.hidden = true;
      }
    }

    if (visibleItems.length === 0) {
      listEl.innerHTML = `<div class="reg-item"><p class="reg-impact">No matching items. Try clearing filters or searching another term (e.g., R-EPS, Mexico, ASIL-D, KYB, tariff, warranty).</p></div>`;
      return;
    }

    listEl.innerHTML = visibleItems.map(it => {
      const chips = (it.tags || []).map(t => `<span class="player-chip">${esc(t)}</span>`).join("");
      const srcLink = it.sourceUrl
        ? `<a href="${esc(it.sourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-blue); text-decoration:underline; font-weight:600;">${esc(it.sourceLabel || it.sourceType)}</a>`
        : esc(it.sourceLabel || it.sourceType);
      const srcLink2 = it.sourceUrl2
        ? ` &middot; <a href="${esc(it.sourceUrl2)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-blue); text-decoration:underline; font-weight:600;">${esc(it.sourceLabel2 || "Related Release")}</a>`
        : "";

      return `<article class="reg-item">
        <div class="reg-item-top">
          <div>
            <span class="reg-id">${esc(it.id)}</span>
            <span style="font-size:0.74rem; color:var(--ink-muted); margin-left:0.45rem;">${esc(it.layerName)} &bull; ${esc(it.date)}</span>
          </div>
          <span class="badge ${badgeClass(it.impact)}">${esc(it.impactLabel)}</span>
        </div>
        <h4 class="reg-rule">${esc(it.title)}</h4>
        <p class="reg-impact">${esc(it.summary)}</p>
        <p class="reg-impact" style="margin-top:0.42rem; color:var(--ink-primary);"><strong>CAAS Impact:</strong> ${esc(it.caasDetail)}</p>
        <div class="reg-players">
          ${chips}
          <span class="player-chip" style="background:#EFF6FF; border-color:#BFDBFE;">Source: ${srcLink}${srcLink2}</span>
        </div>
      </article>`;
    }).join("");
    if (typeof autoWireGlossaryTerms === "function") {
      autoWireGlossaryTerms(listEl);
    }
  }

  layerBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeLayer = btn.dataset.layerFilter;
      layerBtns.forEach(b => b.classList.toggle("active", b === btn));
      render();
    });
  });

  impactBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeImpact = btn.dataset.impactFilter;
      impactBtns.forEach(b => b.classList.toggle("active", b === btn));
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", e => {
      query = (e.target.value || "").trim().toLowerCase();
      render();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      showAll = !showAll;
      render();
    });
  }

  if (typeof window.addEventListener === "function") {
    window.addEventListener("beforeprint", () => {
      if (!showAll) {
        showAll = true;
        render();
      }
    });
  }

  render();
}

/* ==========================================================================
   6. WAI-ARIA COMPETITOR TABS
   ========================================================================== */
function initCompetitorTabs() {
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn[data-tab]"));
  const panels = Array.from(document.querySelectorAll(".tab-panel[data-panel]"));
  if (!tabBtns.length) return;

  function activate(tabName, moveFocus) {
    tabBtns.forEach(btn => {
      const isAct = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
      btn.setAttribute("tabindex", isAct ? "0" : "-1");
      if (isAct && moveFocus) btn.focus();
    });
    panels.forEach(panel => {
      const isAct = panel.dataset.panel === tabName;
      panel.classList.toggle("active", isAct);
      panel.hidden = !isAct;
    });
    initPeerTabCharts(tabName);
  }

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => activate(btn.dataset.tab, false));
    btn.addEventListener("keydown", e => {
      let next = null;
      if (e.key === "ArrowRight") next = (idx + 1) % tabBtns.length;
      else if (e.key === "ArrowLeft") next = (idx - 1 + tabBtns.length) % tabBtns.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabBtns.length - 1;
      if (next !== null) {
        e.preventDefault();
        activate(tabBtns[next].dataset.tab, true);
      }
    });
  });

  activate("hk", false);
}

/* ==========================================================================
   7. DETERMINISTIC 2031 VALUATION SANDBOX & PAYOFF CHART
   ========================================================================== */
function initPayoffChart(currentBlendMoic) {
  const pCtx = document.getElementById("payoffChart");
  if (!pCtx || typeof Chart === "undefined" || !window.CAAS_DATA) return;
  const d = window.CAAS_DATA;
  const m = d.meta;
  const pBear = runModel(d.scenarios.bear);
  const pBase = runModel(d.scenarios.base);
  const pBull = runModel(d.scenarios.bull);
  const catMoic = m.catRecoveryUsd / m.priceUsd;
  const expMoic4 = 0.10 * catMoic + 0.25 * pBear.moic + 0.45 * pBase.moic + 0.20 * pBull.moic;
  const isCustom = currentBlendMoic !== undefined;

  const vals = [
    Math.round(catMoic * 10000),
    Math.round(pBear.moic * 10000),
    Math.round((isCustom ? currentBlendMoic : expMoic4) * 10000),
    Math.round(pBase.moic * 10000),
    Math.round(pBull.moic * 10000)
  ];
  const labels = [
    ["Severe Tail", "(Yr 3, 10%)"],
    ["Bear", "(Yr 5, 25%)"],
    isCustom ? ["Custom + Tail", "(2-Scenario)"] : ["Expected Return", "(4-Scenario)"],
    ["Base", "(Yr 5, 45%)"],
    ["Bull", "(Yr 5, 20%)"]
  ];

  if (payoffChartInstance) {
    payoffChartInstance.data.labels = labels;
    payoffChartInstance.data.datasets[0].data = vals;
    payoffChartInstance.update("none");
    return;
  }

  payoffChartInstance = new Chart(pCtx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: `Cumulative USD Proceeds on $10,000 Invested at $${m.priceUsd.toFixed(2)}`,
        data: vals,
        backgroundColor: ["#B91C1C", "#475569", "#4338CA", "#1D4ED8", "#047857"],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => {
              const v = ctx.parsed.y;
              return `$${Math.round(v).toLocaleString()} (${(v / 10000).toFixed(2)}x total return)`;
            }
          }
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 10.5 } } },
        y: { grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${(v / 1000).toFixed(0)}k` } }
      }
    }
  });
}

function initSandbox() {
  if (!window.CAAS_DATA) return;
  const presets = window.CAAS_DATA.scenarios;

  const slCagr = document.getElementById("slCagr");
  const slEbit = document.getElementById("slEbit");
  const slTax  = document.getElementById("slTax");
  const slCash = document.getElementById("slCash");
  const slMult = document.getElementById("slMult");
  const slDiv  = document.getElementById("slDiv");
  const slCat  = document.getElementById("slCat");
  if (!slCagr) return;

  const valCagr = document.getElementById("valCagr");
  const valEbit = document.getElementById("valEbit");
  const valTax  = document.getElementById("valTax");
  const valCash = document.getElementById("valCash");
  const valMult = document.getElementById("valMult");
  const valDiv  = document.getElementById("valDiv");
  const valCat  = document.getElementById("valCat");

  const outPrice     = document.getElementById("outPrice");
  const outIrr       = document.getElementById("outIrr");
  const outDivs      = document.getElementById("outDivs");
  const outMoic      = document.getElementById("outMoic");
  const outNopat     = document.getElementById("outNopat");
  const outCash      = document.getElementById("outCash");
  const outLtInv     = document.getElementById("outLtInv");
  const outExpLabel  = document.getElementById("outExpLabel");
  const outExpIrr    = document.getElementById("outExpIrr");
  const presetNote   = document.getElementById("sandboxPresetNote");

  const presetBtns = Array.from(document.querySelectorAll("[data-preset]"));
  const resetBtn = document.getElementById("resetSandbox");

  function findMatchingPreset(vals) {
    if (Math.abs(vals.catProb - 10) > 1e-6) return null;
    for (const [key, p] of Object.entries(presets)) {
      if (
        Math.abs(vals.revCagr - p.revCagr) < 1e-6 &&
        Math.abs(vals.ebit2031 - p.ebit2031) < 1e-6 &&
        Math.abs(vals.etr - p.etr) < 1e-6 &&
        Math.abs(vals.cashCredit - p.cashCredit) < 1e-6 &&
        Math.abs(vals.exitMult - p.exitMult) < 1e-6 &&
        Math.abs(vals.divPayout - p.divPayout) < 1e-6
      ) {
        return key;
      }
    }
    return null;
  }

  function applyPreset(key) {
    const p = presets[key];
    if (!p) return;
    slCagr.value = p.revCagr;
    slEbit.value = p.ebit2031;
    slTax.value  = p.etr;
    slCash.value = p.cashCredit;
    slMult.value = p.exitMult;
    slDiv.value  = p.divPayout;
    slCat.value  = 10;
    update();
  }

  function update() {
    const revCagr = parseFloat(slCagr.value);
    const ebit2031 = parseFloat(slEbit.value);
    const etr = parseFloat(slTax.value);
    const cashCredit = parseFloat(slCash.value);
    const exitMult = parseFloat(slMult.value);
    const divPayout = parseFloat(slDiv.value);
    const catProb = parseFloat(slCat.value);

    valCagr.textContent = `${revCagr.toFixed(1)}%`;
    valEbit.textContent = `${ebit2031.toFixed(1)}%`;
    valTax.textContent  = `${etr.toFixed(1)}%`;
    valCash.textContent = `${Math.round(cashCredit)}%`;
    valMult.textContent = `${exitMult.toFixed(1)}x`;
    valDiv.textContent  = `${Math.round(divPayout)}%`;
    valCat.textContent  = `${Math.round(catProb)}%`;

    const out = runModel({ revCagr, ebit2031, etr, cashCredit, exitMult, divPayout });
    const exp = blendedExpectedReturn(out, catProb);

    outPrice.textContent = `$${out.price2031.toFixed(2)}`;
    outIrr.textContent   = `${out.irrPct >= 0 ? "+" : ""}${out.irrPct.toFixed(1)}% / yr`;
    outIrr.style.color   = out.irrPct >= 0 ? "var(--accent-green)" : "var(--accent-red)";
    outDivs.textContent  = `+$${out.cumDivs.toFixed(2)} / sh`;
    outMoic.textContent  = `${out.moic.toFixed(2)}x ($${Math.round(out.moic * 10000).toLocaleString()})`;
    outNopat.textContent = `$${out.parentNopat2031.toFixed(1)}M`;
    outCash.textContent  = `$${Math.round(out.endingCash).toLocaleString()}M`;
    if (outLtInv) {
      outLtInv.textContent = `+$${out.creditedLtInv.toFixed(1)}M ($${(out.creditedLtInv / window.CAAS_DATA.meta.sharesM).toFixed(2)}/sh)`;
    }
    if (outExpLabel) {
      outExpLabel.textContent = `Selected Scenario + ${Math.round(catProb)}% Tail Blend`;
    }
    outExpIrr.textContent = `${exp.irrPct >= 0 ? "+" : ""}${exp.irrPct.toFixed(1)}% (${exp.moic.toFixed(2)}x)`;
    outExpIrr.style.color = exp.irrPct >= 0 ? "var(--accent-green)" : "var(--accent-red)";

    const matchedKey = findMatchingPreset({ revCagr, ebit2031, etr, cashCredit, exitMult, divPayout, catProb });
    presetBtns.forEach(b => b.classList.toggle("selected", b.dataset.preset === matchedKey));
    if (matchedKey) {
      if (presetNote) {
        presetNote.textContent = presets[matchedKey].label;
        autoWireGlossaryTerms(presetNote);
      }
      initPayoffChart(undefined);
    } else {
      if (presetNote) {
        presetNote.textContent = "Custom assumptions ($900M starting revenue · 14% NCI · $0 buybacks · 0% dilution)";
        autoWireGlossaryTerms(presetNote);
      }
      initPayoffChart(exp.moic);
    }
  }

  [slCagr, slEbit, slTax, slCash, slMult, slDiv, slCat].forEach(sl => {
    sl.addEventListener("input", () => update());
  });

  presetBtns.forEach(btn => {
    btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => applyPreset("base"));
  }

  applyPreset("base");
}

/* ==========================================================================
   8. AUTOMATIC PLAIN-ENGLISH GLOSSARY LINKER & TOOLTIPS (Hover / Focus / Tap)
   ========================================================================== */
const GLOSSARY_PATTERNS = [
  ["GB 17675-2025", "gb17675"],
  ["ASPICE 4.0 CL2", "aspice"],
  ["ASPICE 4.0", "aspice"],
  ["ASPICE", "aspice"],
  ["SOX 404(b)", "sox"],
  ["ASC 810", "asc810"],
  ["Section 238", "sec238"],
  ["Sec. 238", "sec238"],
  ["Section 301", "sec301"],
  ["Sec. 301", "sec301"],
  ["Sec 301", "sec301"],
  ["Section 232", "sec232"],
  ["Sec. 232", "sec232"],
  ["Sec 232", "sec232"],
  ["Section 122", "sec122"],
  ["Sec. 122", "sec122"],
  ["Sec 122", "sec122"],
  ["MES/AGV/Poka-Yoke", "mes"],
  ["ISO 26262", "asild"],
  ["ASIL-D", "asild"],
  ["DP-EPS", "dpeps"],
  ["C-EPS", "ceps"],
  ["R-EPS", "reps"],
  ["DV/PV", "dvpv"],
  ["Tier-1", "tier1"],
  ["USMCA", "usmca"],
  ["NOPAT", "nopat"],
  ["OBBBA", "obbba"],
  ["GILTI", "gilti"],
  ["PCAOB", "pcaob"],
  ["CapEx", "capex"],
  ["IEEPA", "ieepa"],
  ["CAGR", "cagr"],
  ["MOIC", "moic"],
  ["ROIC", "roic"],
  ["ADTV", "adtv"],
  ["COGS", "cogs"],
  ["GAAP", "gaap"],
  ["HNTE", "hnte"],
  ["TCJA", "tcja"],
  ["ICFR", "icfr"],
  ["ADAS", "adas"],
  ["PPAP", "ppap"],
  ["iRCB", "ircb"],
  ["eRCB", "ercb"],
  ["EBIT", "ebit"],
  ["USTR", "ustr"],
  ["CPCA", "cpca"],
  ["VIEs", "vie"],
  ["ADSs", "ads"],
  ["ECUs", "ecu"],
  ["OEMs", "oem"],
  ["SOPs", "sop"],
  ["NCI", "nci"],
  ["TTM", "ttm"],
  ["YoY", "yoy"],
  ["OCF", "ocf"],
  ["FCF", "fcf"],
  ["DSO", "dso"],
  ["DPO", "dpo"],
  ["NWC", "nwc"],
  ["CIP", "cip"],
  ["ETR", "etr"],
  ["WHT", "wht"],
  ["VIE", "vie"],
  ["ADS", "ads"],
  ["SBC", "sbc"],
  ["FPI", "fpi"],
  ["OTC", "otc"],
  ["NAV", "nav"],
  ["MoU", "mou"],
  ["VAT", "vat"],
  ["ROE", "roe"],
  ["SEC", "sec"],
  ["IRR", "irr"],
  ["P/E", "pe"],
  ["P/B", "pb"],
  ["D&A", "da"],
  ["HPS", "hps"],
  ["RWS", "rws"],
  ["SbW", "sbw"],
  ["ECU", "ecu"],
  ["ICE", "ice"],
  ["ASP", "asp"],
  ["BOM", "bom"],
  ["TAM", "tam"],
  ["OEM", "oem"],
  ["SOP", "sop"],
  ["RVC", "rvc"],
  ["BIS", "bis791"],
  ["EPS", "eps"],
  ["LP", "lp"],
  ["EV", "ev"]
];

const GLOSSARY_PATTERN_MAP = new Map(GLOSSARY_PATTERNS);
const GLOSSARY_AUTO_REGEX = new RegExp(
  "(?<![A-Za-z0-9_-])(" +
    GLOSSARY_PATTERNS.map(([tok]) => tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") +
    ")(?![A-Za-z0-9_])",
  "g"
);

function autoWireGlossaryTerms(rootEl) {
  if (!rootEl || !window.CAAS_DATA || !window.CAAS_DATA.glossary || typeof document.createTreeWalker !== "function") {
    return;
  }
  const glossary = window.CAAS_DATA.glossary;
  const skipTags = new Set(["SCRIPT", "STYLE", "CODE", "CANVAS", "INPUT", "TEXTAREA", "SELECT", "BUTTON", "A", "H1", "H2"]);
  const textNodes = [];
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue || !node.nodeValue.trim()) continue;
    let p = node.parentElement;
    let skip = false;
    while (p && p !== rootEl.parentElement) {
      if (skipTags.has(p.tagName) || p.classList.contains("glossary-term")) {
        skip = true;
        break;
      }
      p = p.parentElement;
    }
    if (!skip) textNodes.push(node);
  }

  for (const tn of textNodes) {
    const text = tn.nodeValue;
    GLOSSARY_AUTO_REGEX.lastIndex = 0;
    let match;
    let lastIdx = 0;
    let frag = null;

    while ((match = GLOSSARY_AUTO_REGEX.exec(text)) !== null) {
      const tok = match[1];
      const key = GLOSSARY_PATTERN_MAP.get(tok);
      if (!key || !glossary[key]) continue;
      const before = text.slice(0, match.index);
      const after = text.slice(match.index + tok.length);
      // Avoid matching "EV" when referring to an electric vehicle (e.g., "EV awards", "EV mix")
      if (tok === "EV") {
        if (!/(\s*=|\s*\/|\s*multiple|\s*to\b)/i.test(after) && !/(Parent|Model|Consolidated|Implied|Exit)\s+$/i.test(before)) {
          continue;
        }
      }
      // Avoid matching "EPS" if an earnings-per-share figure ever appears
      if (tok === "EPS" && /\$\d[\d.]*\s*(?:TTM\s+|FY\d+\s+|diluted\s+)?$/i.test(before.slice(-24))) {
        continue;
      }
      if (!frag) frag = document.createDocumentFragment();
      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const span = document.createElement("span");
      span.className = "glossary-term";
      span.setAttribute("tabindex", "0");
      span.setAttribute("data-term", key);
      span.textContent = tok;
      frag.appendChild(span);
      lastIdx = match.index + tok.length;
    }

    if (frag) {
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      tn.parentNode.replaceChild(frag, tn);
    }
  }
}

function initGlossary() {
  if (!window.CAAS_DATA || !window.CAAS_DATA.glossary) return;
  const glossary = window.CAAS_DATA.glossary;

  // Automatically ensure every remaining occurrence of any glossary acronym across <main> and <footer> has a pop-up
  const mainEl = document.querySelector("main");
  if (mainEl) autoWireGlossaryTerms(mainEl);
  const footerEl = document.querySelector("footer");
  if (footerEl) autoWireGlossaryTerms(footerEl);

  let pop = document.getElementById("glossaryPopover");
  if (!pop) {
    pop = document.createElement("div");
    pop.id = "glossaryPopover";
    pop.className = "glossary-popover";
    pop.setAttribute("role", "tooltip");
    pop.hidden = true;
    document.body.appendChild(pop);
  }

  let currentTrigger = null;
  let pinned = false;

  function show(el) {
    const entry = glossary[el.dataset.term];
    if (!entry) return;
    currentTrigger = el;
    pop.innerHTML = `<strong>${entry.title}</strong><span>${entry.body}</span>`;
    pop.hidden = false;

    const r = el.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    let top = r.bottom + 8;
    if (top + pr.height > window.innerHeight - 12) {
      top = Math.max(12, r.top - pr.height - 8);
    }
    let left = Math.min(window.innerWidth - pr.width - 12, Math.max(12, r.left));
    pop.style.top = `${Math.round(top)}px`;
    pop.style.left = `${Math.round(left)}px`;
  }

  function hide() {
    pop.hidden = true;
    currentTrigger = null;
    pinned = false;
  }

  // Event delegation handles both static HTML and dynamically rendered Explorer cards seamlessly
  document.addEventListener("mouseover", e => {
    const el = e.target && e.target.closest ? e.target.closest(".glossary-term[data-term]") : null;
    if (el && !pinned) show(el);
  });
  document.addEventListener("mouseout", e => {
    const el = e.target && e.target.closest ? e.target.closest(".glossary-term[data-term]") : null;
    if (el && !pinned && currentTrigger === el) hide();
  });
  document.addEventListener("focusin", e => {
    const el = e.target && e.target.closest ? e.target.closest(".glossary-term[data-term]") : null;
    if (el) show(el);
  });
  document.addEventListener("focusout", e => {
    const el = e.target && e.target.closest ? e.target.closest(".glossary-term[data-term]") : null;
    if (el && !pinned && currentTrigger === el) hide();
  });
  document.addEventListener("click", e => {
    const el = e.target && e.target.closest ? e.target.closest(".glossary-term[data-term]") : null;
    if (el) {
      e.preventDefault();
      if (!pop.hidden && currentTrigger === el && pinned) {
        hide();
      } else {
        pinned = true;
        show(el);
      }
      return;
    }
    if (!pop.hidden && !pop.contains(e.target) && !(currentTrigger && currentTrigger.contains(e.target))) {
      hide();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !pop.hidden) hide();
  });
  window.addEventListener("scroll", () => { if (!pop.hidden) hide(); }, { passive: true });
}

/* ==========================================================================
   9. BOOTSTRAP
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initScrollChrome();
  initCoreCharts();
  initExplorer();
  initCompetitorTabs();
  initSandbox();
  initGlossary();
  document.querySelectorAll(".btn-print").forEach(btn => {
    btn.addEventListener("click", () => window.print());
  });
});
