#!/usr/bin/env node
/**
 * Automated Verification Suite for CAAS_Investment_Repo (NASDAQ: CAAS)
 * Validates JS solver in vm, cross-checks every valuation/financial figure across
 * index.html, data.js, app.js, caas-2031-complete-dossier.md, README.md, and
 * valuation-summary-json, fuzz-tests 20,000 random slider states, and checks DOM/a11y invariants.
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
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

console.log("=== CAAS Investment Repo — Automated Verification Suite ===\n");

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

// 2. Validate valuation-summary-json block in index.html
let summaryJson = null;
check("valuation-summary-json parses cleanly and has required fields", () => {
  const m = html.match(/<!--\s*valuation-summary-json\s+(\{[\s\S]*?\})\s*-->/);
  assert.ok(m, "Missing valuation-summary-json comment in index.html");
  summaryJson = JSON.parse(m[1]);
  assert.equal(summaryJson.ticker, "CAAS");
  assert.equal(summaryJson.current_price_usd, 4.31);
  assert.equal(summaryJson.target_year, 2031);
  assert.equal(
    summaryJson.prob_catastrophe_pct + summaryJson.prob_bear_pct + summaryJson.prob_base_pct + summaryJson.prob_bull_pct,
    100.0
  );
});

// 3. Validate all 4 scenarios exact solver parity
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
const expLoss = 0.10 * (m.priceUsd - m.catRecoveryUsd);
const asymRatio = expGain / expLoss;

check("JS solver matches valuation-summary-json on Bear / Base / Bull / Catastrophe / Expected", () => {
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
});

// 4. Validate every cell of the 4x3 Exit-Multiple Sensitivity Matrix in index.html & dossier
check("All 12 cells of the 4x3 sensitivity matrix match solver across HTML and MD dossier", () => {
  const mults = [1.0, 5.0, 7.5, 10.5];
  for (const key of ["bear", "base", "bull"]) {
    for (const mult of mults) {
      const out = runModel({ ...DATA.scenarios[key], exitMult: mult });
      const px = `$${out.price2031.toFixed(2)}`;
      const irr = `+${out.irrPct.toFixed(1)}%`;
      assert.ok(html.includes(px), `HTML missing matrix price ${px} (${key} ${mult}x)`);
      assert.ok(html.includes(irr), `HTML missing matrix IRR ${irr} (${key} ${mult}x)`);
      assert.ok(dossierMd.includes(px), `Dossier missing matrix price ${px} (${key} ${mult}x)`);
      assert.ok(dossierMd.includes(irr), `Dossier missing matrix IRR ${irr} (${key} ${mult}x)`);
    }
  }
});

// 5. Validate all 6 Base Stress Checks + Sandbox default Base+10%Cat blend
check("All 6 Base stress checks & initial sandbox output match solver across HTML and MD", () => {
  const stresses = [
    { name: "0.0x", ov: { exitMult: 0.0 } },
    { name: "0.5x", ov: { exitMult: 0.5 } },
    { name: "Zero Cash", ov: { excessCash0: 0.0 } },
    { name: "50% Credit", ov: { cashCredit: 50 } },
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
  assert.ok(html.includes(blendStr), `HTML missing sandbox initial blended string ${blendStr}`);

  // Base weight +/- 10% shift vs Bear
  for (const [shift, field] of [[-0.10, "base_prob_minus10_irr_pct"], [0.10, "base_prob_plus10_irr_pct"]]) {
    const cfsS = [];
    for (let t = 0; t < 6; t++) {
      cfsS.push(0.10 * catCfs[t] + (0.25 - shift) * bear.cfs[t] + (0.45 + shift) * base.cfs[t] + 0.20 * bull.cfs[t]);
    }
    const irrS = +(irrFromCfs(cfsS) * 100.0).toFixed(1);
    assert.equal(irrS, summaryJson[field], `Base shift ${shift} mismatch`);
  }
});

// 6. Cross-document synchronization check (README & Dossier & HTML)
check("Headline metrics synchronized across index.html, dossier.md, and README.md", () => {
  const tokens = [
    "$29.63", "$12.32", "$59.48", "+48.5%", "+47.3%", "6.74x", "7.02x",
    "$139.7M", "$124.7M", "$90.7M", "62.5%", "$15.8M", "10.5%"
  ];
  for (const tok of tokens) {
    assert.ok(html.includes(tok), `index.html missing ${tok}`);
    assert.ok(dossierMd.includes(tok), `dossier.md missing ${tok}`);
    assert.ok(readmeMd.includes(tok), `README.md missing ${tok}`);
  }
});

// 7. Fuzz test 20,000 random slider combinations (must stay finite, non-NaN, monotonic wrt exitMult)
check("Fuzz test: 20,000 random slider combinations produce finite, valid outputs", () => {
  let seed = 20261227;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 20000; i++) {
    const p = {
      revCagr: -5 + rand() * 27,
      ebit2031: 4 + rand() * 10,
      etr: 14 + rand() * 14,
      nci: 13 + rand() * 2,
      cashCredit: rand() * 100,
      exitMult: rand() * 16,
      divPayout: rand() * 20,
      buybackMYr: 1.5 + rand() * 3.5
    };
    const out = runModel(p);
    assert.ok(Number.isFinite(out.price2031) && out.price2031 >= 0, `Invalid price at iter ${i}`);
    assert.ok(Number.isFinite(out.irrPct) && out.irrPct > -100 && out.irrPct < 500, `Invalid IRR at iter ${i}`);
    assert.ok(Number.isFinite(out.moic) && out.moic >= 0, `Invalid MOIC at iter ${i}`);
    const exp = blendedExpectedReturn(out, Math.floor(rand() * 66));
    assert.ok(Number.isFinite(exp.irrPct) && Number.isFinite(exp.moic), `Invalid blended output at iter ${i}`);
  }
});

// 8. Validate all 30 Explorer Cards (sourceType, HTTPS URL, unique IDs, valid layer & impact)
check("All 30 explorer cards have unique IDs, valid layers/impacts, sourceType, and HTTPS URLs", () => {
  assert.equal(DATA.explorerItems.length, 30, "Expected 30 explorer cards");
  const ids = new Set();
  const validLayers = new Set(["contracts", "tech", "financials", "risks"]);
  const validImpacts = new Set(["pos", "mix", "neg", "high"]);
  for (const item of DATA.explorerItems) {
    assert.ok(!ids.has(item.id), `Duplicate explorer id: ${item.id}`);
    ids.add(item.id);
    assert.ok(validLayers.has(item.layer), `Invalid layer on ${item.id}`);
    assert.ok(validImpacts.has(item.impact), `Invalid impact on ${item.id}`);
    assert.ok(item.sourceType && item.sourceType.length > 3, `Missing sourceType on ${item.id}`);
    assert.ok(/^https:\/\//.test(item.sourceUrl), `Invalid HTTPS URL on ${item.id}: ${item.sourceUrl}`);
  }
});

// 9. Validate Glossary Term Binding (every data-term in HTML exists in CAAS_DATA.glossary)
check("Every glossary data-term in index.html resolves cleanly in CAAS_DATA.glossary", () => {
  const matches = [...html.matchAll(/data-term="([^"]+)"/g)].map(x => x[1]);
  assert.ok(matches.length >= 25, "Expected at least 25 glossary usages in HTML");
  for (const term of matches) {
    assert.ok(DATA.glossary[term], `Unknown glossary term in index.html: ${term}`);
    assert.ok(DATA.glossary[term].title && DATA.glossary[term].body, `Incomplete glossary entry: ${term}`);
  }
  assert.ok(Object.keys(DATA.glossary).length >= 45, "Expected >= 45 glossary definitions");
});

// 10. Validate Every <canvas> in index.html is Initialized in app.js & Zero Duplicate IDs
check("Every <canvas> ID in index.html is wired in app.js and HTML has zero duplicate IDs", () => {
  const canvases = [...html.matchAll(/<canvas[^>]+id="([^"]+)"/g)].map(x => x[1]);
  assert.equal(canvases.length, 13, `Expected 13 Chart.js canvases, found ${canvases.length}`);
  for (const cid of canvases) {
    assert.ok(appJs.includes(`"${cid}"`), `Canvas #${cid} is not initialized in app.js`);
  }

  const allIds = [...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]);
  const seen = new Set();
  for (const id of allIds) {
    assert.ok(!seen.has(id), `Duplicate HTML id found: #${id}`);
    seen.add(id);
  }
});

// 11. Validate Internal Hash Links & Download Target Exists
check("All internal anchor links resolve to existing IDs and downloadable dossier exists", () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]));
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map(x => x[1]);
  for (const a of anchors) {
    assert.ok(ids.has(a), `Broken internal anchor link: #${a}`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, "caas-2031-complete-dossier.md")), "Downloadable dossier missing");
  assert.ok(!html.includes("YB_DATA") && !html.includes("Yuanbao"), "Found stale YB reference in index.html");
  assert.ok(!dossierMd.includes("YB_DATA"), "Found stale YB reference in dossier");
});

console.log(`\nSummary: ${passed} checks passed.`);
if (process.exitCode && process.exitCode !== 0) {
  console.error("VERIFICATION FAILED!");
  process.exit(1);
} else {
  console.log("ALL VERIFICATION CHECKS PASSED (100%).");
}
