#!/usr/bin/env node
/**
 * Cross-Platform (Windows / macOS / Linux) Automated Consistency & Parity Suite
 * for CAAS_Investment_Repo (NASDAQ: CAAS).
 *
 * Verifies internal mathematical parity and content hygiene across Python, JS, HTML, and Markdown:
 *  1. Cross-executes Python reference solver (review/model_caas_2031.py --json) vs. JS engine
 *  2. Verifies exact audited 20-F & 6-K cash-flow arithmetic (OCF - PP&E - Intang === FCF) & TTM identity
 *  3. Validates illustrative two-stage revenue bridge arithmetic (Stage 1: FY25->$900M; Stage 2: $900M->$1,384.8M, ex-Malaysia)
 *  4. Verifies constant 30.17M share count across all 12 cells of the 4x3 exit-multiple matrix
 *  5. Verifies zero hidden preset knobs, path-independent preset detection (no stateful isPreset flag), & 20,000-iteration fuzz test
 *  6. Enforces strict TTM peer alignment ($0.835B / $0.84B TTM), ZF/Shibao verified data, 32-card Explorer integrity, 80/80 glossary wiring, Rev 6 UX controls, and zero stale tokens
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const stylesCss = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
const dataJs = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
const appJs = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const dossierMd = fs.readFileSync(path.join(ROOT, "caas-2031-complete-dossier.md"), "utf8");
const readmeMd = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");

let passed = 0;
function check(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("=== CAAS Investment Repo — Cross-Platform Parity & Hygiene Suite (Rev 6) ===\n");

// 1. Load data.js + app.js inside isolated Node vm sandbox
const sandbox = {
  window: {},
  document: {
    addEventListener: () => {},
    getElementById: () => null,
    querySelectorAll: () => [],
    querySelector: () => null,
    createElement: () => ({ setAttribute: () => {}, style: {}, hidden: true }),
    body: { appendChild: () => {} },
    documentElement: { scrollHeight: 1000 }
  },
  Chart: undefined,
  Math,
  Number,
  String,
  Array,
  Object,
  parseFloat,
  isFinite,
  console
};
vm.createContext(sandbox);
vm.runInContext(dataJs, sandbox);
vm.runInContext(appJs, sandbox);

const DATA = sandbox.window.CAAS_DATA;
const runModel = sandbox.runModel;
const irrFromCfs = sandbox.irrFromCfs;
const blendedExpectedReturn = sandbox.blendedExpectedReturn;

// 2. Parse valuation-summary-json in index.html
let summaryJson = null;
check("valuation-summary-json parses cleanly and declares Rev 4 anchors (Jan 1 2027, $104.12M cash, $38.23M LT NAV, $2.00 tail)", () => {
  const m = html.match(/<!--\s*valuation-summary-json\s+(\{[\s\S]*?\})\s*-->/);
  assert.ok(m, "Missing valuation-summary-json comment in index.html");
  summaryJson = JSON.parse(m[1]);
  assert.equal(summaryJson.ticker, "CAAS");
  assert.equal(summaryJson.current_price_usd, 4.31);
  assert.equal(summaryJson.horizon_start, "2027-01-01");
  assert.equal(summaryJson.horizon_end, "2031-12-31");
  assert.equal(summaryJson.y0_revenue_usd_m, 900.0);
  assert.equal(summaryJson.y0_ebit_pct, 10.0);
  assert.equal(summaryJson.starting_excess_cash_usd_m, 104.12);
  assert.equal(summaryJson.lt_inv_intrinsic_nav_usd_m, 38.23);
  assert.equal(summaryJson.catastrophe_recovery_usd, 2.0);
  assert.equal(summaryJson.modeled_buybacks_usd_m, 0.0);
  assert.equal(summaryJson.modeled_div_payout_pct, 0.0);
  assert.equal(summaryJson.baseline_dilution_pct, 0.0);
  assert.equal(summaryJson.fixed_nci_pct, 14.0);
  assert.equal(DATA.meta.cashYield, 0.012);
  assert.equal(
    summaryJson.prob_catastrophe_pct + summaryJson.prob_bear_pct + summaryJson.prob_base_pct + summaryJson.prob_bull_pct,
    100.0
  );
});

// 3. Validate JS solver vs. valuation-summary-json
const bear = runModel(DATA.scenarios.bear);
const base = runModel(DATA.scenarios.base);
const bull = runModel(DATA.scenarios.bull);
const m = DATA.meta;
const catCfs = [-m.priceUsd, 0, 0, m.catRecoveryUsd, 0, 0];
const catMoic = m.catRecoveryUsd / m.priceUsd;
const catIrr = irrFromCfs(catCfs) * 100.0;

const wtdCfs = [];
for (let t = 0; t < 6; t++) {
  wtdCfs.push(0.10 * catCfs[t] + 0.25 * bear.cfs[t] + 0.45 * base.cfs[t] + 0.20 * bull.cfs[t]);
}
const wtdCfIrr = irrFromCfs(wtdCfs) * 100.0;
const expMoic = 0.10 * catMoic + 0.25 * bear.moic + 0.45 * base.moic + 0.20 * bull.moic;
const annExpMoic = (Math.pow(expMoic, 0.2) - 1) * 100.0;
const avgScenIrr = 0.10 * catIrr + 0.25 * bear.irrPct + 0.45 * base.irrPct + 0.20 * bull.irrPct;

const expGain =
  0.25 * Math.max(0, bear.price2031 + bear.cumDivs - m.priceUsd) +
  0.45 * Math.max(0, base.price2031 + base.cumDivs - m.priceUsd) +
  0.20 * Math.max(0, bull.price2031 + bull.cumDivs - m.priceUsd);
const expLoss =
  0.10 * Math.max(0, m.priceUsd - m.catRecoveryUsd) +
  0.25 * Math.max(0, m.priceUsd - (bear.price2031 + bear.cumDivs));
const asymRatio = expGain / expLoss;

check("JS solver matches valuation-summary-json across all 4 scenarios and weighted returns", () => {
  assert.equal(+bear.price2031.toFixed(2), summaryJson.bear_price_usd);
  assert.equal(+base.price2031.toFixed(2), summaryJson.base_price_usd);
  assert.equal(+bull.price2031.toFixed(2), summaryJson.bull_price_usd);
  assert.equal(+catMoic.toFixed(2), summaryJson.catastrophe_moic);
  assert.equal(+bear.moic.toFixed(2), summaryJson.bear_moic);
  assert.equal(+base.moic.toFixed(2), summaryJson.base_moic);
  assert.equal(+bull.moic.toFixed(2), summaryJson.bull_moic);
  assert.equal(+expMoic.toFixed(2), summaryJson.expected_moic);
  assert.equal(+catIrr.toFixed(1), summaryJson.catastrophe_irr_pct);
  assert.equal(+bear.irrPct.toFixed(1), summaryJson.bear_irr_pct);
  assert.equal(+base.irrPct.toFixed(1), summaryJson.base_irr_pct);
  assert.equal(+bull.irrPct.toFixed(1), summaryJson.bull_irr_pct);
  assert.equal(+wtdCfIrr.toFixed(1), summaryJson.wtd_cf_irr_pct);
  assert.equal(+avgScenIrr.toFixed(1), summaryJson.avg_scenario_irr_pct);
  assert.equal(+annExpMoic.toFixed(1), summaryJson.ann_expected_moic_pct);
  assert.equal(+asymRatio.toFixed(2), summaryJson.asymmetry_ratio);
  assert.equal(bear.cumDivs, 0);
  assert.equal(base.cumDivs, 0);
  assert.equal(bull.cumDivs, 0);
  assert.ok(Math.abs(base.creditedLtInv - 26.76) < 0.05, `Unexpected Base creditedLtInv: ${base.creditedLtInv}`);
});

// 4. Independent Python cross-execution check (review/model_caas_2031.py --json)
check("Python reference solver (review/model_caas_2031.py --json) matches JS solver 1:1", () => {
  const pyScript = path.join(ROOT, "review", "model_caas_2031.py");
  assert.ok(fs.existsSync(pyScript), "review/model_caas_2031.py missing");
  const pyBin = process.platform === "win32" ? "python" : "python3";
  let raw = null;
  try {
    raw = execFileSync(pyBin, [pyScript, "--json"], { encoding: "utf8" });
  } catch {
    raw = execFileSync(pyBin === "python3" ? "python" : "python3", [pyScript, "--json"], { encoding: "utf8" });
  }
  const pyOut = JSON.parse(raw.trim());
  for (const [k, v] of Object.entries(pyOut)) {
    assert.equal(v, summaryJson[k], `Python vs JS mismatch on ${k}: py=${v} js=${summaryJson[k]}`);
  }
});

// 5. Audited Historical Cash Flow & FCF Accounting Identity Check (20-F & 6-K)
check("Audited historical OCF - PP&E - Intangibles === FCF and TTM === FY25 - H1 25 + H1 26 tie across HTML & MD", () => {
  const cf = DATA.historicalCashFlowK;
  for (const [period, row] of Object.entries(cf)) {
    assert.equal(row.ocf - row.ppeCapex - row.intangCapex, row.fcf, `FCF arithmetic error in ${period}`);
  }
  assert.equal(cf.fy2025.ocf - cf.h12025.ocf + cf.h12026.ocf, cf.ttm.ocf, "TTM OCF identity failed");
  assert.equal(cf.fy2025.fcf - cf.h12025.fcf + cf.h12026.fcf, cf.ttm.fcf, "TTM FCF identity failed");
  const cum3yr = cf.fy2023.fcf + cf.fy2024.fcf + cf.fy2025.fcf;
  assert.equal(cum3yr, 34840, "3-year FY23-FY25 cumulative FCF mismatch");

  for (const tok of ["$21.7M", "$44.5M", "$40.3M", "$18.6M", "$33.6M", "$55.3M", "$71.3M", "$30.5M", "$14.3M", "$55.0M"]) {
    assert.ok(html.includes(tok), `HTML missing audited CapEx/FCF token ${tok}`);
    assert.ok(dossierMd.includes(tok), `Dossier missing audited CapEx/FCF token ${tok}`);
  }
  assert.ok(html.includes("&minus;$1.8M") && html.includes("&minus;$34.7M"), "HTML missing FY23/FY24 negative FCF");
  assert.ok(dossierMd.includes("−$1.8M") && dossierMd.includes("−$34.7M"), "Dossier missing FY23/FY24 negative FCF");
});

// 6. Pure 4x3 Exit-Multiple Matrix Check (Constant 30.17M Shares Across Every Cell!)
check("All 12 cells of 4x3 exit-multiple matrix hold shares constant at 30.17M and match HTML & MD", () => {
  const mults = [1.0, 2.5, 7.0, 10.0];
  for (const key of ["bear", "base", "bull"]) {
    for (const mult of mults) {
      const out = runModel({ ...DATA.scenarios[key], exitMult: mult });
      assert.ok(
        Math.abs(out.endingShares - m.sharesM) < 1e-6,
        `Share count drifted in ${key} ${mult}x: ${out.endingShares}`
      );
      const px = `$${out.price2031.toFixed(2)}`;
      const irrVal = out.irrPct;
      const htmlIrr = irrVal < 0 ? `&minus;${Math.abs(irrVal).toFixed(1)}%` : `+${irrVal.toFixed(1)}%`;
      const mdIrr = irrVal < 0 ? `−${Math.abs(irrVal).toFixed(1)}%` : `+${irrVal.toFixed(1)}%`;
      assert.ok(html.includes(px), `HTML missing matrix price ${px} (${key} ${mult}x)`);
      assert.ok(html.includes(htmlIrr), `HTML missing matrix IRR ${htmlIrr} (${key} ${mult}x)`);
      assert.ok(dossierMd.includes(px), `Dossier missing matrix price ${px} (${key} ${mult}x)`);
      assert.ok(dossierMd.includes(mdIrr), `Dossier missing matrix IRR ${mdIrr} (${key} ${mult}x)`);
    }
  }
});

// 7. All 7 Base Stress Checks & Sandbox Initial Tail Blend Check
check("All 7 Base stress checks (incl. $0 LT Inv & $0 Cash+LT Inv) & initial tail blend match solver across HTML and MD", () => {
  const stresses = [
    { name: "0.0x", ov: { exitMult: 0.0 } },
    { name: "0.5x", ov: { exitMult: 0.5 } },
    { name: "Zero Cash & $0 LT Inv", ov: { excessCash0: 0.0, ltInvNav: 0.0 } },
    { name: "Zero LT Inv Only", ov: { ltInvNav: 0.0 } },
    { name: "40% Credit", ov: { cashCredit: 40 } },
    { name: "1.8x CapEx", ov: { salesToCap: 1.8 } },
    { name: "+1.5% Dil", ov: { dilPctYr: 1.5 } }
  ];
  for (const s of stresses) {
    const out = runModel({ ...DATA.scenarios.base, ...s.ov });
    const px = `$${out.price2031.toFixed(2)}`;
    const irr = `+${out.irrPct.toFixed(1)}%`;
    assert.ok(html.includes(px), `HTML missing stress price ${px} (${s.name})`);
    assert.ok(html.includes(irr), `HTML missing stress IRR ${irr} (${s.name})`);
    assert.ok(dossierMd.includes(px), `Dossier missing stress price ${px} (${s.name})`);
    assert.ok(dossierMd.includes(irr), `Dossier missing stress IRR ${irr} (${s.name})`);
  }

  const blend = blendedExpectedReturn(base, 10);
  const blendStr = `+${blend.irrPct.toFixed(1)}% (${blend.moic.toFixed(2)}x)`;
  assert.ok(html.includes(blendStr), `HTML missing sandbox initial tail blend ${blendStr}`);
  assert.ok(html.includes("Selected Scenario + 10% Tail Blend"), "HTML missing unambiguous tail blend label");
  assert.ok(html.includes('id="outLtInv"'), "HTML missing live #outLtInv sandbox output row");
});

// 8. Two-Stage Revenue Bridge Arithmetic & Zero-Double-Count Check (Ex-Malaysia)
check("Part 02 two-stage pipelineBridge reconciles Stage 1 ($765.7M->$900M) and Stage 2 ($900M->$1,384.8M, ex-Malaysia)", () => {
  const pb = DATA.pipelineBridge;
  assert.ok(pb.isTotal[0] && !pb.isTotal[1] && pb.isTotal[2] && pb.isTotal[pb.values.length - 1]);
  assert.ok(Math.abs(pb.values[0] + pb.values[1] - pb.values[2]) < 0.05, "Stage 1 bridge sum mismatch");
  assert.equal(pb.values[2], m.revY0, "Stage 1 subtotal must equal Jan 1, 2027 starting revY0 ($900.0M)");

  const stage2Sum = pb.values[2] + pb.values.slice(3, -1).reduce((a, b) => a + b, 0);
  const statedEnd = pb.values[pb.values.length - 1];
  assert.ok(Math.abs(stage2Sum - statedEnd) < 0.05, `Stage 2 sum mismatch: ${stage2Sum} vs ${statedEnd}`);
  assert.ok(Math.abs(statedEnd - base.rev2031) < 0.1, `Bridge end $${statedEnd}M != Base 2031 rev $${base.rev2031.toFixed(1)}M`);
  assert.ok(!pb.labels.join(" ").includes("Malaysia"), "Malaysia must be excluded from pipelineBridge bars");
});

// 9. Peer Chart Integrity & Strict TTM Alignment
check("Peer charts enforce apples-to-apples TTM ($0.835B / $0.84B TTM in Japan tab) and zero net-margin-in-EBIT mislabeling", () => {
  assert.equal(DATA.peers.hkCompare.ebitMarginPct[2], null, "Shibao EBIT margin must be null (not net margin)");
  assert.equal(DATA.peers.japanSegments.salesUsdB[0], 0.835, "Japan chart CAAS sales must equal $0.835B TTM actual");
  assert.ok(html.includes("$0.84B (TTM)"), "HTML Japan table missing $0.84B (TTM)");
  assert.ok(dossierMd.includes("$0.84B (TTM)"), "Dossier peer table missing $0.84B (TTM)");
  assert.ok(!DATA.peers.koreaTrend.labels.includes("Q3 2026"), "Korea chart must not mislabel CAAS under bare 'Q3 2026'");
  assert.equal(DATA.peers.koreaTrend.caasEbit[3], 9.0, "Korea chart CAAS latest EBIT must be apples-to-apples TTM 9.0%");
});

// 10. Headline Synchronization Across HTML, Dossier, README
check("Rev 4 headline metrics synchronized across index.html, dossier.md, and README.md", () => {
  const tokens = [
    "$32.06", "$7.28", "$62.89", "$2.00", "+49.4%", "+46.7%", "6.73x", "7.44x",
    "$140.1M", "$104.1M", "$38.2M", "$26.8M", "$156.5M", "$93.9M", "$900.0M", "$1,384.8M", "$1,771.2M", "10.5%", "0.34x"
  ];
  for (const tok of tokens) {
    assert.ok(html.includes(tok), `index.html missing ${tok}`);
    assert.ok(dossierMd.includes(tok), `dossier.md missing ${tok}`);
    assert.ok(readmeMd.includes(tok), `README.md missing ${tok}`);
  }
});

// 11. Deterministic Path-Independence & 20,000-Iteration Fuzz Test
check("Sandbox has zero hidden knobs, uses stateless findMatchingPreset(), and passes 20,000 random slider combinations", () => {
  assert.ok(appJs.includes("function findMatchingPreset"), "app.js missing path-independent findMatchingPreset()");
  assert.ok(!/\bisPreset\b/.test(appJs), "Stateful isPreset flag must not exist in app.js");
  for (const [key, sc] of Object.entries(DATA.scenarios)) {
    assert.equal(sc.buybackMYr, undefined, `Hidden buybackMYr found on preset ${key}`);
    assert.equal(sc.nci, undefined, `Hidden nci found on preset ${key}`);
    assert.equal(sc.divPayout, 0, `Preset ${key} divPayout must be 0 per Form 20-F Item 8 policy`);
  }
  let seed = 20261228;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 20000; i++) {
    const p = {
      revCagr: -5 + rand() * 27,
      ebit2031: 4 + rand() * 10,
      etr: 14 + rand() * 14,
      cashCredit: rand() * 100,
      exitMult: rand() * 16,
      divPayout: rand() * 30
    };
    const out = runModel(p);
    assert.ok(Number.isFinite(out.price2031) && out.price2031 >= 0, `Invalid price at iter ${i}`);
    assert.ok(Number.isFinite(out.irrPct) && out.irrPct > -100 && out.irrPct < 500, `Invalid IRR at iter ${i}`);
    assert.ok(Number.isFinite(out.moic) && out.moic >= 0, `Invalid MOIC at iter ${i}`);
    const exp = blendedExpectedReturn(out, Math.floor(rand() * 66));
    assert.ok(Number.isFinite(exp.irrPct) && Number.isFinite(exp.moic), `Invalid blended output at iter ${i}`);
  }
});

// 12. Validate Explorer (32 cards), Universal 80/80 Glossary Coverage, Canvases (13/13), Anchors & Reader-First Hygiene
check("32 Explorer cards, 80/80 universal glossary keys wired, 13 canvases, valid links, and reader-first tone hygiene", () => {
  assert.equal(DATA.explorerItems.length, 32, "Expected 32 explorer cards");
  const ids = new Set();
  for (const item of DATA.explorerItems) {
    assert.ok(!ids.has(item.id), `Duplicate explorer id: ${item.id}`);
    ids.add(item.id);
    assert.ok(/^https:\/\//.test(item.sourceUrl), `Invalid HTTPS URL on ${item.id}`);
    if (item.sourceUrl2) assert.ok(/^https:\/\//.test(item.sourceUrl2), `Invalid URL2 on ${item.id}`);
  }

  assert.ok(appJs.includes("function autoWireGlossaryTerms"), "app.js missing universal autoWireGlossaryTerms()");
  assert.ok(appJs.includes('e.target.closest(".glossary-term[data-term]")'), "app.js missing event-delegated glossary popover");

  const [patterns, autoRegex] = vm.runInContext("[GLOSSARY_PATTERNS, GLOSSARY_AUTO_REGEX];", sandbox);
  const patMap = new Map(patterns);
  const gMatches = [...html.matchAll(/data-term="([^"]+)"/g)].map(x => x[1]);
  const reachableSet = new Set(gMatches);
  for (const term of gMatches) assert.ok(DATA.glossary[term], `Unknown glossary term: ${term}`);

  let visibleText = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ");
  for (const item of DATA.explorerItems) {
    visibleText += " " + [item.title, item.summary, item.caasDetail, item.impactLabel, item.sourceLabel, ...(item.tags || [])].join(" ");
  }
  autoRegex.lastIndex = 0;
  let gm;
  while ((gm = autoRegex.exec(visibleText)) !== null) {
    const k = patMap.get(gm[1]);
    if (k) reachableSet.add(k);
  }

  const definedKeys = Object.keys(DATA.glossary);
  assert.equal(definedKeys.length, 80, `Expected 80 glossary keys, found ${definedKeys.length}`);
  for (const reqKey of [
    "nci", "ttm", "yoy", "gaap", "asc810", "vat", "capex", "nav", "sox", "sec", "sec238", "otc", "mou", "ustr", "cpca", "ads", "roe",
    "dso", "dpo", "ecu", "nwc", "rvc", "obbba", "cip", "ppap", "dvpv", "icfr", "pcaob", "adas", "asp", "bom", "tam", "cogs", "da", "ice"
  ]) {
    assert.ok(reachableSet.has(reqKey), `Required glossary key unreachable on site: ${reqKey}`);
  }
  for (const key of definedKeys) assert.ok(reachableSet.has(key), `Unused glossary key: ${key}`);

  const canvases = [...html.matchAll(/<canvas[^>]+id="([^"]+)"/g)].map(x => x[1]);
  assert.equal(canvases.length, 13, `Expected 13 canvases, found ${canvases.length}`);
  for (const cid of canvases) assert.ok(appJs.includes(`"${cid}"`), `Canvas #${cid} missing in app.js`);

  const allIds = [...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]);
  const seen = new Set();
  for (const id of allIds) {
    assert.ok(!seen.has(id), `Duplicate HTML id: #${id}`);
    seen.add(id);
  }
  for (const a of [...html.matchAll(/href="#([^"]+)"/g)].map(x => x[1])) {
    assert.ok(seen.has(a), `Broken anchor: #${a}`);
  }

  for (const [fname, content] of Object.entries({
    "index.html": html,
    "styles.css": stylesCss,
    "data.js": dataJs,
    "app.js": appJs,
    "caas-2031-complete-dossier.md": dossierMd,
    "README.md": readmeMd
  })) {
    assert.ok(!/YB_DATA|Yuanbao|wdh-/.test(content), `Stale template leftover in ${fname}`);
    assert.ok(!/trading sub|\$0 BB|Modeled BB/i.test(content), `Cryptic jargon found in ${fname}`);
    assert.ok(!/26\.67|54\.30|1,416\.8|1,810\.2|6\.19x|5\.68x|88\.69|88\.7M|124\.7M|ASC 810.*Proof/i.test(content), `Stale Rev 3 token found in ${fname}`);
  }
  for (const [fname, content] of Object.entries({
    "index.html": html,
    "data.js": dataJs,
    "caas-2031-complete-dossier.md": dossierMd,
    "README.md": readmeMd
  })) {
    assert.ok(
      !/indefensible|not audited backlog|zero hidden|path-independent|zero double-counting|why 10\.5%|never annualize|not a \$0 VIE|Zero-trust modeling|ex-Malaysia/i.test(content),
      `Defensive meta-commentary found in ${fname}`
    );
  }
});

// 13. Rev 6 Audit Fixes, Peer Accuracy & UX Controls
check("Rev 6 verified fixes (Shibao, ZF FY25, Gain on Other Sales, ~2.6x 2017 ratio, ~$175M disclosed, UX controls)", () => {
  assert.equal(DATA.peers.hkCompare.netMarginPct[2], 5.4, "Shibao 9-month net margin must be 5.4%");
  const zfIdx = DATA.industryData.globalMarginGrowth.labels.findIndex(l => /ZF Group/i.test(l));
  assert.ok(zfIdx >= 0, "Missing ZF Group in globalMarginGrowth");
  assert.equal(DATA.industryData.globalMarginGrowth.ebitMarginPct[zfIdx], 4.5, "ZF FY25 adj. EBIT margin must be 4.5%");
  assert.equal(DATA.industryData.globalMarginGrowth.revGrowthPct[zfIdx], -6.3, "ZF FY25 revenue growth must be -6.3%");

  for (const tok of ["Gain on Other Sales", "explorerToggleBtn", "btn-print", "preset-btn", "loss-grid", "$175M", "2.6x", "&minus;33.3%", "Nov 11, 2026", "d505b6899a85413db8e5e5674134122d"]) {
    assert.ok(html.includes(tok), `index.html missing Rev 6 token: ${tok}`);
  }
  for (const tok of ["Gain on Other Sales", "$175M", "2.6x", "−33.3%", "Nov 11, 2026"]) {
    assert.ok(dossierMd.includes(tok), `dossier.md missing Rev 6 token: ${tok}`);
  }
  assert.ok(appJs.includes("explorerToggleBtn") && appJs.includes("beforeprint"), "app.js missing Rev 6 collapsible explorer / print hooks");

  for (const [fname, content] of Object.entries({
    "index.html": html,
    "data.js": dataJs,
    "caas-2031-complete-dossier.md": dossierMd,
    "README.md": readmeMd
  })) {
    assert.ok(!/Steering HQ|boosted the quarter|2\.8x higher EBIT|fell −2\.6%|fell &minus;2\.6%/i.test(content), `Stale Rev 5 slip found in ${fname}`);
  }
});

console.log(`\nSummary: ${passed} checks passed.`);
if (process.exitCode && process.exitCode !== 0) {
  console.error("VERIFICATION FAILED!");
  process.exit(1);
} else {
  console.log("ALL VERIFICATION CHECKS PASSED (100%).");
}
