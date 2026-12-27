#!/usr/bin/env python3
"""
CAAS (NASDAQ: CAAS) — 2031 4-Scenario Mathematical Valuation & Pipeline Model (Rev 2 — Post-Audit)
Anchored to FY2025 Form 20-F, H1 2026 Form 6-K, Q3 2026 Preliminary EPS 6-K,
seasonally-adjusted FY2026E Y0 revenue ($900.0M), and Dec 24, 2026 NASDAQ close ($4.31).
"""
import math

# =====================================================================
# 1. MARKET & STARTING BALANCE SHEET ANCHORS (Dec 24, 2026 Close)
# =====================================================================
PRICE_USD = 4.31
SHARES_M = 30.170702  # 30,170,702 basic & diluted (zero dilutive options)
MKT_CAP_M = PRICE_USD * SHARES_M  # $130.036M

# Balance Sheet Liquidity Bridge (June 30, 2026 6-K Est., USD Millions):
#   Unpledged Cash & Deposits: $98.41M cash + $128.39M ST inv/LT time deposits = $226.80M
#   (Strictly excludes $57.16M pledged cash backing supplier bank acceptance notes)
#   Total Bank Debt: $87.13M ($74.99M ST + ~$12.13M LT; avg rate ~1.8%)
#   Consolidated Unpledged Net Cash = $139.67M
#   Less NCI pro-rata equity share (10.723% = $53.302M / $497.093M) = -$14.98M
#   Parent-Attributable Unpledged Net Cash = $124.69M ($4.13/share)
#   Less Industrial Operating Cash Buffer (4.0% of $900.0M FY26E sales) = -$36.00M
#   Starting Excess Parent Net Cash (excessCash0) = $88.69M ($2.94/share)
#   Notes:
#     (a) Assigns $0 to $61.52M LT investments (Sentient AB, Bebest, 5 LP funds, Jinyu Hotel).
#     (b) Keeps June 30, 2026 reported balances conservatively (unmodeled H2 2026 FCF cushion),
#         which also offsets potential disproportionate NCI cash inside 40%-KYB Henglong KYB.

CONSOL_UNPLEDGED_CASH_H1_26 = 226.80
TOTAL_BANK_DEBT_H1_26 = 87.13
CONSOL_UNPLEDGED_NET_CASH = CONSOL_UNPLEDGED_CASH_H1_26 - TOTAL_BANK_DEBT_H1_26  # 139.67
NCI_EQUITY_SHARE = 53.302 / 497.093  # 10.723%
PARENT_UNPLEDGED_NET_CASH = round(CONSOL_UNPLEDGED_NET_CASH * (1.0 - NCI_EQUITY_SHARE), 2)  # 124.69
REV_Y0 = 900.0  # Seasonally-adjusted FY2026E (H1 $412.5M / 44.84% FY25 H1 share = $919.9M; Q3 EPS units +40.1%)
OPERATING_CASH_BUFFER = round(0.04 * REV_Y0, 2)  # 36.00 (4.0% of $900M FY26E sales)
EXCESS_CASH_0 = round(PARENT_UNPLEDGED_NET_CASH - OPERATING_CASH_BUFFER, 2)  # 88.69

EBIT_Y0_PCT = 9.0  # Normalized FY26E EBIT margin (TTM H1 26 = 9.02%; 150 bps below H1 26's 10.50%)

# Fixed industrial model parameters (post-forensic-audit tightening)
SALES_TO_CAP = 2.8        # Stricter than CAAS's audited 2.86x FY25 Sales / Operating Invested Capital (incl. pledged cash in IC)
MAINT_NET_CAPEX_PCT = 0.004  # Extra 0.4% of rev net CapEx above D&A for automation/tooling & D&A catch-up
CASH_YIELD = 0.015        # 1.5% pre-tax yield on excess net cash (matches audited FY25 1.43% cash/deposit yield)
DEBT_COST = 0.040         # 4.0% pre-tax borrowing rate charged if cash turns negative in extreme stress states
WHT_RATE = 0.10           # 10% PRC dividend withholding tax on cash dividends
CAT_YEAR = 3              # Year 3 (2029) tail event: forced U.S. delisting / severe embargo / lowball squeeze-out
CAT_RECOVERY_USD = 1.00   # $1.00/sh ($30.2M eq, ~0.07x book): distressed OTC / lowball Cayman take-private floor
                          # (Honest legal note: Brazil/Mexico/Sentient sit below PRC Hubei Henglong, not ring-fenced under Cayman)

# =====================================================================
# 2. SOLVER (EXACT 1:1 MIRROR OF JS SANDBOX ENGINE IN app.js)
# =====================================================================
def irr_from_cfs(cfs):
    """Bisection IRR solver."""
    lo, hi = -0.95, 5.0
    for _ in range(120):
        mid = (lo + hi) / 2.0
        npv = sum(cf / ((1.0 + mid) ** t) for t, cf in enumerate(cfs))
        if npv > 0:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2.0

def run_scenario(
    rev_cagr_pct,       # 5-year revenue CAGR (2027-2031)
    ebit_2031_pct,      # 2031 consolidated EBIT margin (%)
    etr_pct,            # Consolidated effective tax rate (%)
    nci_pct,            # Non-controlling interest share of consolidated NOPAT (%)
    cash_credit_pct,    # % credit market gives to 2031 ending excess parent net cash
    exit_mult,          # 2031 EV / Parent-Attributable NOPAT
    div_payout_pct,     # % of Parent FCF paid as cash dividends (gross before 10% WHT)
    buyback_m_yr,       # Annual USD millions spent on open-market share repurchases
    rev_y0=REV_Y0,
    excess_cash_0=EXCESS_CASH_0,
    sales_to_cap=SALES_TO_CAP,
    dil_pct_yr=0.0,     # Optional annual share dilution stress test (default 0% per 20-F Note 16)
    ebit_y0_pct=EBIT_Y0_PCT
):
    rev = rev_y0
    cash = excess_cash_0
    shares = SHARES_M
    g = rev_cagr_pct / 100.0
    etr = etr_pct / 100.0
    nci = nci_pct / 100.0
    div_p = div_payout_pct / 100.0

    divs_per_sh = []
    yearly = []
    tot_fcf = 0.0
    tot_reinv = 0.0

    for yr in range(1, 6):
        prev_rev = rev
        rev = prev_rev * (1.0 + g)
        d_rev = rev - prev_rev

        ebit_m = (ebit_y0_pct + (ebit_2031_pct - ebit_y0_pct) * (yr / 5.0)) / 100.0
        ebit = rev * ebit_m
        consol_nopat = ebit * (1.0 - etr)
        parent_nopat = consol_nopat * (1.0 - nci)

        growth_reinv = max(0.0, d_rev / sales_to_cap)
        maint_reinv = rev * MAINT_NET_CAPEX_PCT
        parent_reinv = (growth_reinv + maint_reinv) * (1.0 - nci)

        # Earn 1.5% pre-tax on surplus cash; pay 4.0% pre-tax interest on any cash deficit
        interest_after_tax = (cash * CASH_YIELD if cash >= 0.0 else cash * DEBT_COST) * (1.0 - etr)

        parent_net_income = parent_nopat + interest_after_tax
        parent_fcf = parent_net_income - parent_reinv
        tot_fcf += parent_fcf
        tot_reinv += parent_reinv

        gross_div = max(0.0, parent_fcf) * div_p
        net_div_to_sh = gross_div * (1.0 - WHT_RATE)

        prev_shares = shares
        bb_spend = min(buyback_m_yr, max(0.0, cash + parent_fcf - gross_div))
        implied_px_yr = PRICE_USD + max(0.0, (parent_nopat * exit_mult + max(0.0, cash) * (cash_credit_pct / 100.0)) / shares - PRICE_USD) * (yr / 5.0)
        repurchase_px = max(PRICE_USD, 0.5 * (PRICE_USD + implied_px_yr))
        shares_retired = bb_spend / repurchase_px if repurchase_px > 0 else 0.0
        shares = max(15.0, prev_shares * (1.0 + dil_pct_yr / 100.0) - shares_retired)

        # Mid-year average shares for dividend per share (avoids full-year buyback timing bias)
        avg_shares = 0.5 * (prev_shares + shares)
        div_ps = net_div_to_sh / avg_shares
        divs_per_sh.append(div_ps)

        cash = cash + parent_fcf - gross_div - bb_spend

        yearly.append({
            "year": 2026 + yr,
            "rev": rev,
            "ebit_pct": ebit_m * 100.0,
            "ebit": ebit,
            "parent_nopat": parent_nopat,
            "parent_ni": parent_net_income,
            "parent_reinv": parent_reinv,
            "parent_fcf": parent_fcf,
            "gross_div": gross_div,
            "bb_spend": bb_spend,
            "cash": cash,
            "shares": shares,
            "div_ps": div_ps,
        })

    end = yearly[-1]
    ev_2031 = end["parent_nopat"] * exit_mult
    credited_cash = end["cash"] * (cash_credit_pct / 100.0) if end["cash"] >= 0 else end["cash"]
    eq_val_2031 = max(0.0, ev_2031 + credited_cash)
    price_2031 = eq_val_2031 / end["shares"]

    cum_divs = sum(divs_per_sh)
    total_proceeds = price_2031 + cum_divs
    moic = total_proceeds / PRICE_USD

    cfs = [-PRICE_USD] + divs_per_sh[:4] + [divs_per_sh[4] + price_2031]
    irr = irr_from_cfs(cfs)

    eps_nopat_2031 = end["parent_nopat"] / end["shares"]
    eps_ni_2031 = end["parent_ni"] / end["shares"]

    return {
        "rev_2031": end["rev"],
        "ebit_2031": end["ebit"],
        "ebit_pct_2031": end["ebit_pct"],
        "parent_nopat_2031": end["parent_nopat"],
        "parent_ni_2031": end["parent_ni"],
        "eps_nopat_2031": eps_nopat_2031,
        "eps_ni_2031": eps_ni_2031,
        "pe_ni_2031": price_2031 / eps_ni_2031 if eps_ni_2031 > 0 else 0.0,
        "ending_cash": end["cash"],
        "ending_shares": end["shares"],
        "ev_2031": ev_2031,
        "credited_cash": credited_cash,
        "price_2031": price_2031,
        "cum_divs": cum_divs,
        "divs_per_sh": divs_per_sh,
        "moic": moic,
        "irr_pct": irr * 100.0,
        "cfs": cfs,
        "tot_fcf": tot_fcf,
        "tot_reinv": tot_reinv,
        "yearly": yearly,
    }

# =====================================================================
# 3. DEFINE 4 SCENARIOS (Probabilities sum to 100%)
# =====================================================================
WEIGHTS = {"cat": 0.10, "bear": 0.25, "base": 0.45, "bull": 0.20}

PRESETS = {
    "bear": dict(
        rev_cagr_pct=2.0,     # $900M -> $993.7M (tariffs + China EV price war + stalled Europe/Mexico ramps)
        ebit_2031_pct=5.5,    # Below FY24 trough (6.2%) as D&A rises & price-downs bite
        etr_pct=23.0,         # Higher ETR (OBBBA / partial HNTE renewal friction)
        nci_pct=15.0,         # Higher NCI share
        cash_credit_pct=35.0, # Persistent trapped-cash / China micro-cap governance discount
        exit_mult=2.5,        # Valuation trap: stays deeply discounted vs global peers (still above today's ~0.5x)
        div_payout_pct=0.0,   # Zero regular dividends
        buyback_m_yr=0.0,     # Zero buybacks executed (matching FY2025 non-execution)
    ),
    "base": dict(
        rev_cagr_pct=9.5,     # $900M -> $1,416.8M (~53.5% of Group's $2.65B ex-VAT 2030 target; ties to bottom-up bridge!)
        ebit_2031_pct=9.0,    # Matches TTM H1 26 (9.02%); 150 bps BELOW H1 26 (10.5%) to absorb rising D&A & Mexico ramp
        etr_pct=21.0,         # Slightly above FY25 (18.9%) & matches H1 26 (21.3%) for OBBBA / Brazil mix buffer
        nci_pct=14.0,         # Slightly above H1 26 (13.1%), below FY25 (17.5%) as 100%-owned Henglong/Jiulong/Mexico grow faster
        cash_credit_pct=70.0, # 10% PRC WHT + 20% governance/micro-cap liquidity friction
        exit_mult=7.0,        # Below KYB's true ~8.0x FY25 NOPAT Henglong KYB mark; ~50% discount to Nexteer (13.2x)/Shibao HK (12.0x)
        div_payout_pct=10.0,  # Modest 10% Parent FCF payout (net of 10% WHT)
        buyback_m_yr=2.0,     # Realistic $2.0M/yr within Rule 10b-18 25%-of-ADTV cap & liquidity constraints
    ),
    "bull": dict(
        rev_cagr_pct=15.0,    # $900M -> $1,810.2M (~68.3% of Group's $2.65B ex-VAT 2030 target; full R-EPS 1M + RWS + ASEAN + Mexico)
        ebit_2031_pct=11.0,   # +50 bps over H1 26 (10.5%) on high-ASP R-EPS / RWS / iRCB mix
        etr_pct=19.0,         # Matches audited FY25 (18.9%) via 15% HNTE + 100% PRC R&D super-deduction
        nci_pct=13.0,         # Matches H1 26 actual (13.1%)
        cash_credit_pct=85.0, # 10% WHT + 5% friction after consistent buybacks & recurring dividends
        exit_mult=10.0,       # Still below Nexteer (13.2x), Shibao HK (12.0x), Bethel A-share (15.7x) & KYB's 12.4x FY24 deal-date mark
        div_payout_pct=20.0,  # Recurring dividend initiation once Mexico/Europe CapEx matures
        buyback_m_yr=3.5,     # Realistic utilization of $5M authorization as re-rating deepens daily liquidity
    ),
}

res = {k: run_scenario(**v) for k, v in PRESETS.items()}

# Catastrophe scenario (Year 3 = 2029 forced delisting / severe embargo / lowball squeeze-out)
cat_cfs = [-PRICE_USD, 0.0, 0.0, CAT_RECOVERY_USD]
cat_moic = CAT_RECOVERY_USD / PRICE_USD
cat_irr = irr_from_cfs(cat_cfs) * 100.0
cat_res = {
    "price_2031": CAT_RECOVERY_USD,
    "cum_divs": 0.0,
    "moic": cat_moic,
    "irr_pct": cat_irr,
    "cfs": cat_cfs + [0.0, 0.0],
}

# 4-Scenario Probability-Weighted Metrics
wtd_cfs = [
    WEIGHTS["cat"] * cat_res["cfs"][t] +
    WEIGHTS["bear"] * res["bear"]["cfs"][t] +
    WEIGHTS["base"] * res["base"]["cfs"][t] +
    WEIGHTS["bull"] * res["bull"]["cfs"][t]
    for t in range(6)
]
wtd_cf_irr = irr_from_cfs(wtd_cfs) * 100.0
exp_moic = (
    WEIGHTS["cat"] * cat_res["moic"] +
    WEIGHTS["bear"] * res["bear"]["moic"] +
    WEIGHTS["base"] * res["base"]["moic"] +
    WEIGHTS["bull"] * res["bull"]["moic"]
)
ann_exp_moic = ((exp_moic ** (1.0 / 5.0)) - 1.0) * 100.0
avg_scen_irr = (
    WEIGHTS["cat"] * cat_res["irr_pct"] +
    WEIGHTS["bear"] * res["bear"]["irr_pct"] +
    WEIGHTS["base"] * res["base"]["irr_pct"] +
    WEIGHTS["bull"] * res["bull"]["irr_pct"]
)

# Asymmetry Ratio = Prob-weighted upside gain ($) / Prob-weighted downside loss ($)
exp_upside_gain = (
    WEIGHTS["bear"] * max(0.0, res["bear"]["price_2031"] + res["bear"]["cum_divs"] - PRICE_USD) +
    WEIGHTS["base"] * max(0.0, res["base"]["price_2031"] + res["base"]["cum_divs"] - PRICE_USD) +
    WEIGHTS["bull"] * max(0.0, res["bull"]["price_2031"] + res["bull"]["cum_divs"] - PRICE_USD)
)
exp_downside_loss = (
    WEIGHTS["cat"] * max(0.0, PRICE_USD - CAT_RECOVERY_USD) +
    WEIGHTS["bear"] * max(0.0, PRICE_USD - (res["bear"]["price_2031"] + res["bear"]["cum_divs"]))
)
asym_ratio = exp_upside_gain / exp_downside_loss if exp_downside_loss > 0 else float("inf")
raw_bull_cat = (res["bull"]["price_2031"] + res["bull"]["cum_divs"] - PRICE_USD) / (PRICE_USD - CAT_RECOVERY_USD)

print("=" * 84)
print("CAAS (NASDAQ: CAAS) — 2031 4-SCENARIO VALUATION SUMMARY (POST-AUDIT, $900M Y0)")
print("=" * 84)
print(f"Price: ${PRICE_USD:.2f} | Shares: {SHARES_M:.2f}M | Mkt Cap: ${MKT_CAP_M:.2f}M | Y0 Rev: ${REV_Y0:.1f}M")
print(f"Consol Unpledged Net Cash: ${CONSOL_UNPLEDGED_NET_CASH:.2f}M | Parent Unpledged Net Cash: ${PARENT_UNPLEDGED_NET_CASH:.2f}M (${PARENT_UNPLEDGED_NET_CASH/SHARES_M:.2f}/sh)")
print(f"Starting Excess Parent Net Cash (ex-$36M buffer): ${EXCESS_CASH_0:.2f}M (${EXCESS_CASH_0/SHARES_M:.2f}/sh) | Model EV: ${MKT_CAP_M - EXCESS_CASH_0:.2f}M")
print("-" * 84)
print(f"{'Scenario':<12} {'Prob':>5} {'2031 Rev':>9} {'EBIT%':>6} {'P-NOPAT':>8} {'EndCash':>8} {'Price':>7} {'Divs':>6} {'MOIC':>6} {'IRR':>7} {'$10k':>8} {'EPS(NI)':>8} {'P/E':>5}")
print("-" * 84)
print(f"{'Catastrophe':<12} {WEIGHTS['cat']*100:4.0f}% {'—':>9} {'—':>6} {'—':>8} {'—':>8} ${cat_res['price_2031']:6.2f} ${cat_res['cum_divs']:5.2f} {cat_res['moic']:5.2f}x {cat_res['irr_pct']:+6.1f}% ${round(cat_res['moic']*10000):7,d} {'—':>8} {'—':>5}")
for name in ["bear", "base", "bull"]:
    r = res[name]
    print(f"{name.title():<12} {WEIGHTS[name]*100:4.0f}% ${r['rev_2031']:7.1f}M {r['ebit_pct_2031']:5.1f}% ${r['parent_nopat_2031']:6.1f}M ${r['ending_cash']:6.1f}M ${r['price_2031']:6.2f} ${r['cum_divs']:5.2f} {r['moic']:5.2f}x {r['irr_pct']:+6.1f}% ${round(r['moic']*10000):7,d} ${r['eps_ni_2031']:6.2f} {r['pe_ni_2031']:4.1f}x")
print("-" * 84)
print(f"4-Scenario Wtd CF IRR: {wtd_cf_irr:+.1f}%/yr | Exp MOIC: {exp_moic:.2f}x (${round(exp_moic*10000):,d}) | 5Y Equiv: {ann_exp_moic:+.1f}%/yr | Avg Scen IRR: {avg_scen_irr:+.1f}%")
print(f"Asymmetry Ratio (Prob-Wtd Gain/Loss): {asym_ratio:.2f}x | Raw Bull/Cat: {raw_bull_cat:.1f}x")
print()

# =====================================================================
# 4. 4x3 SENSITIVITY MATRIX (No Re-Rate 1.0x | Bear 2.5x | Base 7.0x | Bull 10.0x)
# =====================================================================
MULTS = [1.0, 2.5, 7.0, 10.0]
print("4x3 EXIT MULTIPLE SENSITIVITY MATRIX (Price / 5Y IRR)")
print("-" * 84)
header = f"{'Scenario':<14}" + "".join(f"{f'{m:.1f}x':>17}" for m in MULTS)
print(header)
for name in ["bear", "base", "bull"]:
    row_str = f"{name.title():<14}"
    for m in MULTS:
        p = dict(PRESETS[name])
        p["exit_mult"] = m
        out = run_scenario(**p)
        row_str += f"   ${out['price_2031']:5.2f} ({out['irr_pct']:+5.1f}%)"
    print(row_str)

# =====================================================================
# 5. BASE STRESS CHECKS
# =====================================================================
print("\nBASE STRESS CHECKS:")
for label, overrides in [
    ("0.0x EV/NOPAT (Zero Business Value)", {"exit_mult": 0.0}),
    ("0.5x EV/NOPAT", {"exit_mult": 0.5}),
    ("Zero Starting Cash ($0 excessCash0)", {"excess_cash_0": 0.0}),
    ("40% Cash Credit (Heavy Trapped Cash)", {"cash_credit_pct": 40.0}),
    ("Heavier CapEx (salesToCap = 1.8x)", {"sales_to_cap": 1.8}),
    ("+1.5%/yr Dilution Stress", {"dil_pct_yr": 1.5}),
]:
    p = dict(PRESETS["base"])
    p.update(overrides)
    out = run_scenario(**p)
    print(f"  {label:<38}: Price ${out['price_2031']:.2f} + ${out['cum_divs']:.2f} divs | {out['moic']:.2f}x | {out['irr_pct']:+.1f}% IRR")

# Base + 10% Catastrophe standalone sandbox blend
b_base = res["base"]
b_cfs = [0.10 * cat_res["cfs"][t] + 0.90 * b_base["cfs"][t] for t in range(6)]
b_moic = 0.10 * cat_res["moic"] + 0.90 * b_base["moic"]
print(f"  {'Sandbox Initial Base + 10% Cat':<38}: {irr_from_cfs(b_cfs)*100:+.1f}% ({b_moic:.2f}x)")

# Base Probability +/- 10% Sensitivity (shifting +/-10% between Base and Bear)
for shift, lbl in [(-0.10, "Base -10% (Bear +10%)"), (+0.10, "Base +10% (Bear -10%)")]:
    w_cat = WEIGHTS["cat"]
    w_bear = WEIGHTS["bear"] - shift
    w_base = WEIGHTS["base"] + shift
    w_bull = WEIGHTS["bull"]
    cfs_s = [
        w_cat * cat_res["cfs"][t] + w_bear * res["bear"]["cfs"][t] + w_base * res["base"]["cfs"][t] + w_bull * res["bull"]["cfs"][t]
        for t in range(6)
    ]
    print(f"  {lbl:<38}: Wtd CF IRR {irr_from_cfs(cfs_s)*100:+.1f}%/yr")

# Base IRR Split (Price Appreciation vs Dividends)
price_only_irr = ((b_base["price_2031"] / PRICE_USD) ** 0.2 - 1.0) * 100.0
print(f"\nBase IRR Split: Total {b_base['irr_pct']:+.1f}% = Price {price_only_irr:+.1f}% + Divs {b_base['irr_pct'] - price_only_irr:+.1f}%")

# Print Base Year-by-Year FCF & CapEx check
print("\nBASE CASE YEAR-BY-YEAR PROJECTION (2027-2031):")
print(f"{'Year':<6} {'Rev':>8} {'EBIT%':>6} {'EBIT':>7} {'P-NOPAT':>8} {'P-NI':>8} {'Reinv':>7} {'P-FCF':>8} {'Divs':>6} {'BB':>5} {'EndCash':>8} {'Shares':>7}")
for y in res["base"]["yearly"]:
    print(f"{y['year']:<6} ${y['rev']:6.1f}M {y['ebit_pct']:5.1f}% ${y['ebit']:5.1f}M ${y['parent_nopat']:6.1f}M ${y['parent_ni']:6.1f}M ${y['parent_reinv']:5.1f}M ${y['parent_fcf']:6.1f}M ${y['gross_div']:4.1f}M ${y['bb_spend']:3.1f}M ${y['cash']:6.1f}M {y['shares']:6.2f}M")
print(f"Base Totals: 5Y Reinv = ${b_base['tot_reinv']:.1f}M | 5Y Parent FCF = ${b_base['tot_fcf']:.1f}M | Ending Shares = {b_base['ending_shares']:.2f}M")
