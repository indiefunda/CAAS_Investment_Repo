#!/usr/bin/env python3
"""
CAAS (NASDAQ: CAAS) — 2031 4-Scenario Mathematical Valuation Model (Rev 3)
Horizon: Jan 1, 2027 – Dec 31, 2031 (5 Years), starting from FY2026E $900.0M revenue base.
Policy: $0 modeled buybacks (any actual repurchase under the $5M / <=$5.50 cap is unmodeled upside),
0% baseline dilution (matching zero FY24–FY25 grants), fixed 14.0% NCI (matching 14.1% TTM actual).
"""
import json
import sys

# =====================================================================
# 1. MARKET & STARTING BALANCE SHEET ANCHORS (Dec 24, 2026 Close)
# =====================================================================
PRICE_USD = 4.31
SHARES_M = 30.170702  # 30,170,702 basic & diluted (zero dilutive options; flat at $0 buybacks)
MKT_CAP_M = PRICE_USD * SHARES_M  # $130.036M

# Liquidity Bridge (June 30, 2026 6-K Est., USD Millions):
CONSOL_UNPLEDGED_CASH_H1_26 = 226.80  # $98.41M cash + $128.39M ST inv/LT deposits (excludes $57.16M pledged cash)
TOTAL_BANK_DEBT_H1_26 = 87.13         # $74.99M ST + ~$12.13M LT bank loans
CONSOL_UNPLEDGED_NET_CASH = CONSOL_UNPLEDGED_CASH_H1_26 - TOTAL_BANK_DEBT_H1_26  # 139.67
NCI_EQUITY_SHARE = 53.302 / 497.093   # 10.723%
PARENT_UNPLEDGED_NET_CASH = round(CONSOL_UNPLEDGED_NET_CASH * (1.0 - NCI_EQUITY_SHARE), 2)  # 124.69

REV_Y0 = 900.0        # Estimated FY2026E starting base as of Jan 1, 2027 (H1 $412.5M / 44.84% = $919.9M; Q3 EPS +40.1%)
OPERATING_CASH_BUFFER = round(0.04 * REV_Y0, 2)  # 36.00 (4.0% of $900M FY26E sales)
EXCESS_CASH_0 = round(PARENT_UNPLEDGED_NET_CASH - OPERATING_CASH_BUFFER, 2)  # 88.69

EBIT_Y0_PCT = 9.0     # Normalized FY26E EBIT margin (TTM H1 26 = 9.02%; 150 bps below H1 26's 10.50%)
NCI_PCT = 14.0        # Fixed across scenarios (matches TTM actual 14.1%; eliminates hidden sandbox knobs)

# Fixed industrial parameters
SALES_TO_CAP = 2.8           # Stricter than audited FY25 2.86x Sales / Operating Invested Capital
MAINT_NET_CAPEX_PCT = 0.004  # Extra 0.4% of rev net CapEx above D&A for automation/tooling
CASH_YIELD = 0.015           # 1.5% pre-tax yield on surplus cash (matches audited FY25 1.43%)
DEBT_COST = 0.040            # 4.0% pre-tax borrowing cost if cash turns negative in stress states
WHT_RATE = 0.10              # 10% PRC dividend withholding tax
CAT_YEAR = 3                 # Year 3 (2029) tail event: forced U.S. delisting / embargo / punitive squeeze-out
CAT_RECOVERY_USD = 1.00      # $1.00/sh ($30.2M equity, ~0.07x book): distressed OTC / lowball Cayman take-private floor


# =====================================================================
# 2. SOLVER (EXACT 1:1 MIRROR OF JS SANDBOX ENGINE IN app.js)
# =====================================================================
def irr_from_cfs(cfs):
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
    cash_credit_pct,    # % credit market gives to 2031 ending excess parent net cash
    exit_mult,          # 2031 EV / Parent-Attributable NOPAT
    div_payout_pct,     # % of Parent FCF paid as cash dividends (gross before 10% WHT)
    nci_pct=NCI_PCT,
    rev_y0=REV_Y0,
    excess_cash_0=EXCESS_CASH_0,
    sales_to_cap=SALES_TO_CAP,
    dil_pct_yr=0.0,     # Baseline 0.0% (no FY24-25 grants); stressed at +1.5%/yr in stress checks
    ebit_y0_pct=EBIT_Y0_PCT,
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

        interest_after_tax = (cash * CASH_YIELD if cash >= 0.0 else cash * DEBT_COST) * (1.0 - etr)
        parent_ni = parent_nopat + interest_after_tax
        parent_fcf = parent_ni - parent_reinv
        tot_fcf += parent_fcf
        tot_reinv += parent_reinv

        gross_div = max(0.0, parent_fcf) * div_p
        net_div_to_sh = gross_div * (1.0 - WHT_RATE)

        prev_shares = shares
        # $0 modeled buybacks (any actual execution under $5M / <=$5.50 cap is unmodeled upside)
        shares = prev_shares * (1.0 + dil_pct_yr / 100.0)
        avg_shares = 0.5 * (prev_shares + shares)
        div_ps = net_div_to_sh / avg_shares
        divs_per_sh.append(div_ps)

        cash = cash + parent_fcf - gross_div

        yearly.append({
            "year": 2026 + yr,
            "rev": rev,
            "ebit_pct": ebit_m * 100.0,
            "ebit": ebit,
            "parent_nopat": parent_nopat,
            "parent_ni": parent_ni,
            "parent_reinv": parent_reinv,
            "parent_fcf": parent_fcf,
            "gross_div": gross_div,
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

    eps_ni_2031 = end["parent_ni"] / end["shares"]
    return {
        "rev_2031": end["rev"],
        "ebit_2031": end["ebit"],
        "ebit_pct_2031": end["ebit_pct"],
        "parent_nopat_2031": end["parent_nopat"],
        "parent_ni_2031": end["parent_ni"],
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
# 3. 4 SCENARIOS (100% weight; $0 buybacks, 0% regular dividends per 20-F policy, 0% dilution, 14% NCI)
# =====================================================================
WEIGHTS = {"cat": 0.10, "bear": 0.25, "base": 0.45, "bull": 0.20}

PRESETS = {
    "bear": dict(
        rev_cagr_pct=2.0,     # $900M -> $993.7M (tariffs + price war + delayed global ramps)
        ebit_2031_pct=5.5,    # Below FY24 trough (6.2%) as D&A rises & price-downs bite
        etr_pct=23.0,         # OBBBA / HNTE renewal drag
        cash_credit_pct=35.0, # Persistent China micro-cap trapped-cash discount
        exit_mult=2.5,        # Valuation trap (no peer re-rating)
        div_payout_pct=0.0,   # Per 20-F Dividend Policy: retains earnings for scale & expansion
    ),
    "base": dict(
        rev_cagr_pct=9.5,     # $900M -> $1,416.8M (53.5% of Group's $2.65B ex-VAT 2030 target)
        ebit_2031_pct=9.0,    # Matches TTM (9.02%); 150 bps below H1 26 (10.5%) to buffer rising D&A
        etr_pct=21.0,         # Buffers OBBBA & Brazil mix (FY25 18.9% / H1 26 21.3%)
        cash_credit_pct=70.0, # 10% PRC WHT + 20% governance/micro-cap discount
        exit_mult=7.0,        # Below KYB's 8.0x FY25 NOPAT Henglong KYB mark; ~50% below Nexteer/Shibao HK
        div_payout_pct=0.0,   # Per 20-F Dividend Policy: retains 100% of earnings for global plants & M&A
    ),
    "bull": dict(
        rev_cagr_pct=15.0,    # $900M -> $1,810.2M (68.3% of Group's $2.65B ex-VAT 2030 target)
        ebit_2031_pct=11.0,   # +50 bps over H1 26 (10.5%) on R-EPS / RWS / iRCB mix
        etr_pct=19.0,         # Matches FY25 (18.9%) via 15% HNTE + 100% PRC R&D super-deduction
        cash_credit_pct=85.0, # 10% WHT + 5% friction after scale & balance-sheet validation
        exit_mult=10.0,       # Still below Nexteer (13.2x), Shibao HK (12.0x), Bethel (15.7x) & KYB FY24 mark (12.4x)
        div_payout_pct=0.0,   # Per 20-F Dividend Policy: retains earnings (any special div / M&A is upside)
    ),
}


def compute_all():
    res = {k: run_scenario(**v) for k, v in PRESETS.items()}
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
    exp_gain = (
        WEIGHTS["bear"] * max(0.0, res["bear"]["price_2031"] + res["bear"]["cum_divs"] - PRICE_USD) +
        WEIGHTS["base"] * max(0.0, res["base"]["price_2031"] + res["base"]["cum_divs"] - PRICE_USD) +
        WEIGHTS["bull"] * max(0.0, res["bull"]["price_2031"] + res["bull"]["cum_divs"] - PRICE_USD)
    )
    exp_loss = (
        WEIGHTS["cat"] * max(0.0, PRICE_USD - CAT_RECOVERY_USD) +
        WEIGHTS["bear"] * max(0.0, PRICE_USD - (res["bear"]["price_2031"] + res["bear"]["cum_divs"]))
    )
    asym_ratio = exp_gain / exp_loss if exp_loss > 0 else float("inf")
    raw_bull_cat = (res["bull"]["price_2031"] + res["bull"]["cum_divs"] - PRICE_USD) / (PRICE_USD - CAT_RECOVERY_USD)

    b_base = res["base"]
    b_cfs = [0.10 * cat_res["cfs"][t] + 0.90 * b_base["cfs"][t] for t in range(6)]
    b_moic = 0.10 * cat_res["moic"] + 0.90 * b_base["moic"]
    b_irr = irr_from_cfs(b_cfs) * 100.0

    shift_irrs = {}
    for shift, key in [(-0.10, "base_prob_minus10_irr_pct"), (0.10, "base_prob_plus10_irr_pct")]:
        cfs_s = [
            WEIGHTS["cat"] * cat_res["cfs"][t] +
            (WEIGHTS["bear"] - shift) * res["bear"]["cfs"][t] +
            (WEIGHTS["base"] + shift) * res["base"]["cfs"][t] +
            WEIGHTS["bull"] * res["bull"]["cfs"][t]
            for t in range(6)
        ]
        shift_irrs[key] = round(irr_from_cfs(cfs_s) * 100.0, 1)

    return {
        "cat": cat_res,
        "res": res,
        "wtd_cf_irr": wtd_cf_irr,
        "exp_moic": exp_moic,
        "ann_exp_moic": ann_exp_moic,
        "avg_scen_irr": avg_scen_irr,
        "asym_ratio": asym_ratio,
        "raw_bull_cat": raw_bull_cat,
        "base_tail_blend_irr": b_irr,
        "base_tail_blend_moic": b_moic,
        **shift_irrs,
    }


if __name__ == "__main__":
    out_all = compute_all()
    if "--json" in sys.argv:
        summary = {
            "bear_price_usd": round(out_all["res"]["bear"]["price_2031"], 2),
            "base_price_usd": round(out_all["res"]["base"]["price_2031"], 2),
            "bull_price_usd": round(out_all["res"]["bull"]["price_2031"], 2),
            "bear_moic": round(out_all["res"]["bear"]["moic"], 2),
            "base_moic": round(out_all["res"]["base"]["moic"], 2),
            "bull_moic": round(out_all["res"]["bull"]["moic"], 2),
            "catastrophe_moic": round(out_all["cat"]["moic"], 2),
            "expected_moic": round(out_all["exp_moic"], 2),
            "bear_irr_pct": round(out_all["res"]["bear"]["irr_pct"], 1),
            "base_irr_pct": round(out_all["res"]["base"]["irr_pct"], 1),
            "bull_irr_pct": round(out_all["res"]["bull"]["irr_pct"], 1),
            "catastrophe_irr_pct": round(out_all["cat"]["irr_pct"], 1),
            "wtd_cf_irr_pct": round(out_all["wtd_cf_irr"], 1),
            "avg_scenario_irr_pct": round(out_all["avg_scen_irr"], 1),
            "ann_expected_moic_pct": round(out_all["ann_exp_moic"], 1),
            "asymmetry_ratio": round(out_all["asym_ratio"], 2),
            "base_prob_minus10_irr_pct": out_all["base_prob_minus10_irr_pct"],
            "base_prob_plus10_irr_pct": out_all["base_prob_plus10_irr_pct"],
        }
        print(json.dumps(summary))
        sys.exit(0)

    res = out_all["res"]
    cat_res = out_all["cat"]
    print("=" * 84)
    print("CAAS (NASDAQ: CAAS) — 2031 VALUATION (JAN 1 2027 START, $900M Y0, $0 BUYBACKS)")
    print("=" * 84)
    print(f"Price: ${PRICE_USD:.2f} | Shares: {SHARES_M:.2f}M (flat) | Mkt Cap: ${MKT_CAP_M:.2f}M | Y0 Rev: ${REV_Y0:.1f}M")
    print(f"Excess Parent Net Cash: ${EXCESS_CASH_0:.2f}M (${EXCESS_CASH_0/SHARES_M:.2f}/sh) | Model EV: ${MKT_CAP_M - EXCESS_CASH_0:.2f}M | NCI: {NCI_PCT:.1f}% fixed")
    print("-" * 84)
    print(f"{'Scenario':<12} {'Prob':>5} {'2031 Rev':>9} {'EBIT%':>6} {'P-NOPAT':>8} {'EndCash':>8} {'Price':>7} {'Divs':>6} {'MOIC':>6} {'IRR':>7} {'$10k':>8} {'EPS(NI)':>8} {'P/E':>5}")
    print("-" * 84)
    print(f"{'Catastrophe':<12} {WEIGHTS['cat']*100:4.0f}% {'—':>9} {'—':>6} {'—':>8} {'—':>8} ${cat_res['price_2031']:6.2f} ${cat_res['cum_divs']:5.2f} {cat_res['moic']:5.2f}x {cat_res['irr_pct']:+6.1f}% ${round(cat_res['moic']*10000):7,d} {'—':>8} {'—':>5}")
    for name in ["bear", "base", "bull"]:
        r = res[name]
        print(f"{name.title():<12} {WEIGHTS[name]*100:4.0f}% ${r['rev_2031']:7.1f}M {r['ebit_pct_2031']:5.1f}% ${r['parent_nopat_2031']:6.1f}M ${r['ending_cash']:6.1f}M ${r['price_2031']:6.2f} ${r['cum_divs']:5.2f} {r['moic']:5.2f}x {r['irr_pct']:+6.1f}% ${round(r['moic']*10000):7,d} ${r['eps_ni_2031']:6.2f} {r['pe_ni_2031']:4.1f}x")
    print("-" * 84)
    print(f"4-Scenario Wtd CF IRR: {out_all['wtd_cf_irr']:+.1f}%/yr | Exp MOIC: {out_all['exp_moic']:.2f}x (${round(out_all['exp_moic']*10000):,d}) | 5Y Equiv: {out_all['ann_exp_moic']:+.1f}%/yr | Avg Scen IRR: {out_all['avg_scen_irr']:+.1f}%")
    print(f"Asymmetry Ratio: {out_all['asym_ratio']:.2f}x | Raw Bull/Cat: {out_all['raw_bull_cat']:.1f}x | Base+10% Tail Blend: {out_all['base_tail_blend_irr']:+.1f}% ({out_all['base_tail_blend_moic']:.2f}x)")
    print()

    MULTS = [1.0, 2.5, 7.0, 10.0]
    print("4x3 EXIT MULTIPLE SENSITIVITY MATRIX (Constant 30.17M Shares — Pure Multiple Sensitivity)")
    print("-" * 84)
    print(f"{'Scenario':<14}" + "".join(f"{f'{m:.1f}x':>17}" for m in MULTS))
    for name in ["bear", "base", "bull"]:
        row_str = f"{name.title():<14}"
        for m in MULTS:
            p = dict(PRESETS[name])
            p["exit_mult"] = m
            o = run_scenario(**p)
            row_str += f"   ${o['price_2031']:5.2f} ({o['irr_pct']:+5.1f}%)"
        print(row_str)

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
        o = run_scenario(**p)
        print(f"  {label:<38}: Price ${o['price_2031']:.2f} + ${o['cum_divs']:.2f} divs | {o['moic']:.2f}x | {o['irr_pct']:+.1f}% IRR")
    print(f"  {'Base -10% (Bear +10%)':<38}: Wtd CF IRR {out_all['base_prob_minus10_irr_pct']:+.1f}%/yr")
    print(f"  {'Base +10% (Bear -10%)':<38}: Wtd CF IRR {out_all['base_prob_plus10_irr_pct']:+.1f}%/yr")

    b_base = res["base"]
    price_only_irr = ((b_base["price_2031"] / PRICE_USD) ** 0.2 - 1.0) * 100.0
    print(f"\nBase IRR Split: Total {b_base['irr_pct']:+.1f}% = Price {price_only_irr:+.1f}% + Divs {b_base['irr_pct'] - price_only_irr:+.1f}%")
    print("\nBASE CASE YEAR-BY-YEAR (2027-2031):")
    for y in b_base["yearly"]:
        print(f"  {y['year']}: Rev ${y['rev']:6.1f}M | P-NOPAT ${y['parent_nopat']:5.1f}M | P-NI ${y['parent_ni']:5.1f}M | Reinv ${y['parent_reinv']:4.1f}M | P-FCF ${y['parent_fcf']:5.1f}M | Div ${y['gross_div']:4.1f}M | Cash ${y['cash']:5.1f}M | Sh {y['shares']:.2f}M")
    print(f"Base Totals: 5Y Reinv = ${b_base['tot_reinv']:.1f}M | 5Y Parent FCF = ${b_base['tot_fcf']:.1f}M | Shares = {b_base['ending_shares']:.2f}M")
