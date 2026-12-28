#!/usr/bin/env node
/**
 * Cross-Platform (Windows / macOS / Linux) Automated Verification Suite
 * for CAAS_Investment_Repo (NASDAQ: CAAS).
 *
 * Performs independent, non-self-referential checks:
 *  1. Cross-executes Python reference solver (review/model_caas_2031.py --json) vs. JS engine
 *  2. Verifies exact audited 20-F & 6-K cash-flow arithmetic (OCF - PP&E - Intang === FCF) & TTM identity
 *  3. Validates two-stage revenue bridge arithmetic (Stage 1: FY25->FY26E $900M; Stage 2: $900M->2031 Base)
 *  4. Verifies constant 30.17M share count across all 12 cells of the 4x3 exit-multiple matrix
 *  5. Verifies sandbox path-independence (zero hidden preset knobs) & 20,000-iteration fuzz test
 *  6. Enforces peer chart fairness, 32-card Explorer integrity, 48/48 glossary binding, and zero jargon/leftovers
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

console.log("=== CAAS Investment Repo — Cross-Platform Verification Suite ===\n");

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
check("valuation-summary-json parses cleanly and declares Jan 1 2027 horizon, $900M Y0, $0 buybacks, and 0% regular divs", () => {
  const m = html.match(/<!--\s*valuation-summary-json\s+(\{[\s\S]*?\})\s*-->/);
  assert.ok(m, "Missing valuation-summary-json comment in index.html");
  summaryJson = JSON.parse(m[1]);
  assert.equal(summaryJson.ticker, "CAAS");
  assert.equal(summaryJson.current_price_usd, 4.31);
  assert.equal(summaryJson.horizon_start, "2027-01-01");
  assert.equal(summaryJson.horizon_end, "2031-12-31");
  assert.equal(summaryJson.y0_revenue_usd_m, 900.0);
  assert.equal(summaryJson.modeled_buybacks_usd_m, 0.0);
  assert.equal(summaryJson.modeled_div_payout_pct, 0.0);
  assert.equal(summaryJson.baseline_dilution_pct, 0.0);
  assert.equal(summaryJson.fixed_nci_pct, 14.0);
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
});

// 4. Independent Python cross-execution check (review/model_caas_2031.py --json)
check("Independent Python solver (review/model_caas_2031.py --json) matches JS solver 1:1", () => {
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

  // Confirm exact formatted FCF & Total CapEx appear in HTML & Dossier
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

// 7. Base Stress Checks & Sandbox Initial Tail Blend Check
check("All 6 Base stress checks & initial sandbox tail blend match solver across HTML and MD", () => {
  const stresses = [
    { name: "0.0x", ov: { exitMult: 0.0 } },
    { name: "0.5x", ov: { exitMult: 0.5 } },
    { name: "Zero Cash", ov: { excessCash0: 0.0 } },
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
});

// 8. Two-Stage Revenue Bridge Arithmetic & Zero-Double-Count Check
check("Part 02 two-stage pipelineBridge reconciles Stage 1 ($765.7M->$900M) and Stage 2 ($900M->$1,416.8M) exactly", () => {
  const pb = DATA.pipelineBridge;
  // Stage 1: values[0] (765.7) + values[1] (134.3) === values[2] (900.0)
  assert.ok(pb.isTotal[0] && !pb.isTotal[1] && pb.isTotal[2] && pb.isTotal[pb.values.length - 1]);
  assert.ok(Math.abs(pb.values[0] + pb.values[1] - pb.values[2]) < 0.05, "Stage 1 bridge sum mismatch");
  assert.equal(pb.values[2], m.revY0, "Stage 1 subtotal must equal Jan 1, 2027 starting revY0 ($900.0M)");

  // Stage 2: values[2] (900.0) + sum(values[3..n-2]) === values[n-1] (1416.8)
  const stage2Sum = pb.values[2] + pb.values.slice(3, -1).reduce((a, b) => a + b, 0);
  const statedEnd = pb.values[pb.values.length - 1];
  assert.ok(Math.abs(stage2Sum - statedEnd) < 0.05, `Stage 2 sum mismatch: ${stage2Sum} vs ${statedEnd}`);
  assert.ok(Math.abs(statedEnd - base.rev2031) < 0.1, `Bridge end $${statedEnd}M != Base 2031 rev $${base.rev2031.toFixed(1)}M`);
});

// 9. Peer Chart Integrity & Seasonality Guardrails
check("Peer charts enforce apples-to-apples periods, zero naive H1x2, and zero net-margin-in-EBIT mislabeling", () => {
  assert.equal(DATA.peers.hkCompare.ebitMarginPct[2], null, "Shibao EBIT margin must be null (not net margin)");
  assert.equal(DATA.peers.japanSegments.salesUsdB[0], 0.90, "Japan chart CAAS sales must equal $0.90B FY26E");
  assert.ok(html.includes("$0.90B (FY26E)"), "HTML Japan table missing $0.90B (FY26E)");
  assert.ok(!DATA.peers.koreaTrend.labels.includes("Q3 2026"), "Korea chart must not mislabel CAAS under bare 'Q3 2026'");
  assert.equal(DATA.peers.koreaTrend.caasEbit[3], 9.0, "Korea chart CAAS latest EBIT must be apples-to-apples TTM 9.0%");
});

// 10. Headline Synchronization Across HTML, Dossier, README
check("Headline metrics synchronized across index.html, dossier.md, and README.md", () => {
  const tokens = [
    "$26.67", "$6.14", "$54.30", "$1.00", "+44.0%", "+41.7%", "5.68x", "6.19x",
    "$139.7M", "$124.7M", "$88.7M", "$156.5M", "$93.9M", "$900.0M", "$1,416.8M", "$1,810.2M", "10.5%"
  ];
  for (const tok of tokens) {
    assert.ok(html.includes(tok), `index.html missing ${tok}`);
    assert.ok(dossierMd.includes(tok), `dossier.md missing ${tok}`);
    assert.ok(readmeMd.includes(tok), `README.md missing ${tok}`);
  }
});

// 11. Deterministic Path-Independence & 20,000-Iteration Fuzz Test
check("Sandbox has zero hidden knobs (0% preset divs per 20-F) and passes 20,000 random slider combinations", () => {
  // Every preset exposes ONLY visible slider fields (revCagr, ebit2031, etr, cashCredit, exitMult, divPayout=0)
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

// 12. Validate Explorer (32 cards), Glossary (48/48 incl. DSO & DPO), Canvases (13/13), Anchors & Zero Jargon/Leftovers
check("32 Explorer cards, 48/48 glossary keys (incl. DSO/DPO), 13 canvases, valid links, and zero jargon/template leftovers", () => {
  assert.equal(DATA.explorerItems.length, 32, "Expected 32 explorer cards");
  const ids = new Set();
  for (const item of DATA.explorerItems) {
    assert.ok(!ids.has(item.id), `Duplicate explorer id: ${item.id}`);
    ids.add(item.id);
    assert.ok(/^https:\/\//.test(item.sourceUrl), `Invalid HTTPS URL on ${item.id}`);
    if (item.sourceUrl2) assert.ok(/^https:\/\//.test(item.sourceUrl2), `Invalid URL2 on ${item.id}`);
  }

  const gMatches = [...html.matchAll(/data-term="([^"]+)"/g)].map(x => x[1]);
  const usedSet = new Set(gMatches);
  for (const term of gMatches) assert.ok(DATA.glossary[term], `Unknown glossary term: ${term}`);
  const definedKeys = Object.keys(DATA.glossary);
  assert.equal(definedKeys.length, 48, "Expected 48 glossary keys");
  assert.ok(usedSet.has("dso") && usedSet.has("dpo"), "DSO and DPO must be wired as glossary tooltips in index.html");
  for (const key of definedKeys) assert.ok(usedSet.has(key), `Unused glossary key: ${key}`);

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
  }
});

console.log(`\nSummary: ${passed} checks passed.`);
if (process.exitCode && process.exitCode !== 0) {
  console.error("VERIFICATION FAILED!");
  process.exit(1);
} else {
  console.log("ALL VERIFICATION CHECKS PASSED (100%).");
}
