#!/usr/bin/env python3
"""
CAAS (NASDAQ: CAAS) — 2031 4-Scenario Mathematical Valuation Model (Rev 4)
Horizon: Jan 1, 2027 – Dec 31, 2031 (5 Years), starting from FY2026E $900.0M revenue base.
Policy:
  - $0 modeled buybacks (any actual execution under $5M / <=$5.50 cap is unmodeled upside)
  - 0% modeled regular dividends (per Form 20-F Item 8 policy; retains cash for global scale/M&A)
  - 0% baseline dilution (matching zero FY24–FY25 grants; +1.5%/yr stress-tested)
  - Uniform 14.0% NCI across BOTH earnings and opening net cash (matching 14.1% TTM actual)
  - Conservative normalized +$20.0M H2 2026E Parent FCF cash roll-forward (June 30 -> Jan 1, 2027)
  - Conservative discounted Long-Term Investments recovery ($38.23M intrinsic NAV = 65% of $58.82M
    net book after $2.70M unfunded LP commitments, credited at market's cashCredit: 35% / 70% / 85%)
  - Malaysia KYB-UMW SP25 (Perodua & Proton MoU) excluded ($0) as pure unmodeled upside
  - Severe Tail (10%, Yr 3 / 2029): $2.00/sh forced OTC delisting / lowball squeeze-out floor
"""
import json
import sys

# =====================================================================
# 1. MARKET & STARTING BALANCE SHEET ANCHORS (Dec 24, 2026 Close)
# =====================================================================
PRICE_USD = 4.31
SHARES_M = 30.170702  # 30,170,702 basic & diluted (zero dilutive options; flat at $0 buybacks)
MKT_CAP_M = PRICE_USD * SHARES_M  # $130.036M

# Liquidity Bridge (June 30, 2026 6-K -> Estimated Jan 1, 2027 Opening Cash, USD Millions):
CONSOL_UNPLEDGED_CASH_H1_26 = 226.80  # $98.41M cash + $128.39M ST inv/LT deposits (excludes $57.16M pledged)
TOTAL_BANK_DEBT_H1_26 = 87.13         # $74.99M ST + ~$12.13M LT bank loans
CONSOL_UNPLEDGED_NET_CASH = round(CONSOL_UNPLEDGED_CASH_H1_26 - TOTAL_BANK_DEBT_H1_26, 2)  # 139.67
NCI_PCT = 14.0                        # Uniform 14.0% NCI on BOTH earnings and opening cash (14.1% TTM actual)
PARENT_NET_CASH_H1_26 = round(CONSOL_UNPLEDGED_NET_CASH * (1.0 - NCI_PCT / 100.0), 2)  # 120.12

# Conservative normalized H2 2026E Parent FCF roll-forward (July 1 -> Dec 31, 2026):
# H2 26E sales ~$487.5M x 9.5% EBIT -> ~$31.5M Parent NOPAT minus ~$11.5M net CapEx/NWC above D&A
# (61% of CFO's $50M FY26 CapEx guide—incl. $15.8M Mexico shell—already paid in H1). Roughly half of
# H2 2025's $40.8M consolidated FCF ($35.1M ex-NCI), stripping out H2 2025's payables timing swing.
H2_2026E_PARENT_FCF = 20.00
PARENT_NET_CASH_JAN27 = round(PARENT_NET_CASH_H1_26 + H2_2026E_PARENT_FCF, 2)  # 140.12

REV_Y0 = 900.0        # Estimated FY2026E starting base as of Jan 1, 2027 (H1 $412.5M / 44.84% = $919.9M; Q3 EPS +40.1%)
OPERATING_CASH_BUFFER = round(0.04 * REV_Y0, 2)  # 36.00 (4.0% of $900M FY26E sales)
EXCESS_CASH_0 = round(PARENT_NET_CASH_JAN27 - OPERATING_CASH_BUFFER, 2)  # 104.12

# Long-Term Investments ($61.52M H1 2026 book: $38.9M PRC LP funds + $19.1M Sentient AB + $3.5M other):
# Less $2.70M unfunded LP commitments = $58.82M net book. 65% intrinsic recovery = $38.23M non-interest NAV,
# then scaled uniformly by market's cashCredit slider (35% Bear=$13.4M [22% book], 70% Base=$26.8M [44%],
# 85% Bull=$32.5M [53%]) so illiquid stakes NEVER get a higher market multiple than liquid bank cash.
LT_INV_BOOK_H1_26 = 61.52
LT_INV_UNFUNDED_LP = 2.70
LT_INV_INTRINSIC_NAV = round((LT_INV_BOOK_H1_26 - LT_INV_UNFUNDED_LP) * 0.65, 2)  # 38.23

EBIT_Y0_PCT = 10.0    # Estimated FY26E blended EBIT (H1 actual 10.5% clean [zero tariff refunds] + conservative 9.5% H2)

# Fixed industrial parameters
SALES_TO_CAP = 2.8           # Stricter than audited FY25 2.86x Sales / Operating Invested Capital
MAINT_NET_CAPEX_PCT = 0.004  # Extra 0.4% of rev net CapEx above D&A for automation/tooling
CASH_YIELD = 0.012           # 1.2% pre-tax PRC deposit yield (between 0.83% total pool & 1.43% unrestricted cash)
DEBT_COST = 0.040            # 4.0% pre-tax borrowing cost if cash turns negative in stress states
WHT_RATE = 0.10              # 10% PRC dividend withholding tax (applied if optional div slider > 0%)
CAT_YEAR = 3                 # Year 3 (2029) severe tail event: forced OTC delisting / lowball squeeze-out
CAT_RECOVERY_USD = 2.00      # $2.00/sh ($60.3M equity, ~0.14x book): -53.6% total / -22.6%/yr over 3 yrs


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
    cash_credit_pct,    # % market credit on 2031 non-operating assets (ending cash + LT investments NAV)
    exit_mult,          # 2031 EV / Parent-Attributable NOPAT
    div_payout_pct,     # % of Parent FCF paid as cash dividends (gross before 10% WHT; default 0% per 20-F)
    nci_pct=NCI_PCT,
    rev_y0=REV_Y0,
    excess_cash_0=EXCESS_CASH_0,
    lt_inv_nav=LT_INV_INTRINSIC_NAV,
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
    credited_lt_inv = lt_inv_nav * (cash_credit_pct / 100.0)
    eq_val_2031 = max(0.0, ev_2031 + credited_cash + credited_lt_inv)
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
        "credited_lt_inv": credited_lt_inv,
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
# 3. 4 SCENARIOS (100% weight; $0 buybacks, 0% divs per 20-F, 0% dil, 14% NCI, Malaysia = $0 upside)
# =====================================================================
WEIGHTS = {"cat": 0.10, "bear": 0.25, "base": 0.45, "bull": 0.20}

PRESETS = {
    "bear": dict(
        rev_cagr_pct=2.0,     # $900M -> $993.7M (tariffs + China price war + delayed global ramps)
        ebit_2031_pct=6.0,    # Below FY25 (7.0%) as OEM price-downs & new-plant D&A compress margins
        etr_pct=23.0,         # OBBBA / HNTE renewal drag
        cash_credit_pct=35.0, # Persistent China micro-cap discount (35% on cash; 22% effective on LT inv book)
        exit_mult=2.5,        # Valuation trap (no peer re-rating)
        div_payout_pct=0.0,   # Per Form 20-F Item 8: retains earnings for scale & expansion
    ),
    "base": dict(
        rev_cagr_pct=9.0,     # $900M -> $1,384.8M (Malaysia SP25 excluded as $0 pure upside)
        ebit_2031_pct=10.5,   # Holds H1 26's clean 10.5% EBIT (mix/automation/MX offset D&A & price-downs)
        etr_pct=21.0,         # Buffers OBBBA & Brazil mix (FY25 18.9% / H1 26 21.3%)
        cash_credit_pct=70.0, # 10% PRC WHT + 20% discount (70% on cash; 44% effective on LT inv book)
        exit_mult=7.0,        # Implies 9.5x 2031 GAAP P/E (well below Nexteer 13.2x & Shibao 12.0x P/E)
        div_payout_pct=0.0,   # Per Form 20-F Item 8: retains 100% of earnings for global plants & M&A
    ),
    "bull": dict(
        rev_cagr_pct=14.5,    # $900M -> $1,771.2M (Malaysia SP25 still pure unmodeled upside)
        ebit_2031_pct=12.5,   # +200 bps over H1 26 on full 1M R-EPS, RWS, commercial iRCB & automation
        etr_pct=19.0,         # Matches FY25 (18.9%) via 15% HNTE + 100% PRC R&D super-deduction
        cash_credit_pct=85.0, # 10% WHT + 5% friction (85% on cash; 53% effective on LT inv book)
        exit_mult=10.0,       # Implies 12.1x 2031 GAAP P/E (still below Nexteer 13.2x & Bethel 15.7x)
        div_payout_pct=0.0,   # Per Form 20-F Item 8: retains earnings (any special div / M&A is upside)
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
    print("=" * 90)
    print("CAAS (NASDAQ: CAAS) — 2031 VALUATION (REV 4: JAN 1 2027, $900M Y0, $0 BUYBACKS / 0% DIVS)")
    print("=" * 90)
    print(f"Price: ${PRICE_USD:.2f} | Shares: {SHARES_M:.2f}M (flat) | Mkt Cap: ${MKT_CAP_M:.2f}M | Y0 Rev: ${REV_Y0:.1f}M")
    print(f"Jan 1 2027 Excess Net Cash: ${EXCESS_CASH_0:.2f}M (${EXCESS_CASH_0/SHARES_M:.2f}/sh) | LT Inv NAV: ${LT_INV_INTRINSIC_NAV:.2f}M | Uniform NCI: {NCI_PCT:.1f}%")
    print("-" * 90)
    print(f"{'Scenario':<12} {'Prob':>5} {'2031 Rev':>9} {'EBIT%':>6} {'P-NOPAT':>8} {'EndCash':>8} {'LT-Cred':>7} {'Price':>7} {'MOIC':>6} {'IRR':>7} {'$10k':>8} {'EPS':>6} {'P/E':>5}")
    print("-" * 90)
    print(f"{'Severe Tail':<12} {WEIGHTS['cat']*100:4.0f}% {'—':>9} {'—':>6} {'—':>8} {'—':>8} {'—':>7} ${cat_res['price_2031']:6.2f} {cat_res['moic']:5.2f}x {cat_res['irr_pct']:+6.1f}% ${round(cat_res['moic']*10000):7,d} {'—':>6} {'—':>5}")
    for name in ["bear", "base", "bull"]:
        r = res[name]
        print(f"{name.title():<12} {WEIGHTS[name]*100:4.0f}% ${r['rev_2031']:7.1f}M {r['ebit_pct_2031']:5.1f}% ${r['parent_nopat_2031']:6.1f}M ${r['ending_cash']:6.1f}M ${r['credited_lt_inv']:5.1f}M ${r['price_2031']:6.2f} {r['moic']:5.2f}x {r['irr_pct']:+6.1f}% ${round(r['moic']*10000):7,d} ${r['eps_ni_2031']:5.2f} {r['pe_ni_2031']:4.1f}x")
    print("-" * 90)
    print(f"4-Scenario Wtd CF IRR: {out_all['wtd_cf_irr']:+.1f}%/yr | Exp MOIC: {out_all['exp_moic']:.2f}x (${round(out_all['exp_moic']*10000):,d}) | 5Y Equiv: {out_all['ann_exp_moic']:+.1f}%/yr | Avg Scen IRR: {out_all['avg_scen_irr']:+.1f}%")
    print(f"Asymmetry Ratio: {out_all['asym_ratio']:.2f}x | Raw Bull/Tail: {out_all['raw_bull_cat']:.1f}x | Base+10% Tail Blend: {out_all['base_tail_blend_irr']:+.1f}% ({out_all['base_tail_blend_moic']:.2f}x)")
    print()

    MULTS = [1.0, 2.5, 7.0, 10.0]
    print("4x3 EXIT MULTIPLE SENSITIVITY MATRIX (Constant 30.17M Shares — Pure Multiple Sensitivity)")
    print("-" * 90)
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
        ("Zero Starting Cash & $0 LT Inv", {"excess_cash_0": 0.0, "lt_inv_nav": 0.0}),
        ("Zero Long-Term Investments Only", {"lt_inv_nav": 0.0}),
        ("40% Market Credit (Trapped Cash)", {"cash_credit_pct": 40.0}),
        ("Heavier CapEx (salesToCap = 1.8x)", {"sales_to_cap": 1.8}),
        ("+1.5%/yr Dilution Stress", {"dil_pct_yr": 1.5}),
    ]:
        p = dict(PRESETS["base"])
        p.update(overrides)
        o = run_scenario(**p)
        print(f"  {label:<38}: Price ${o['price_2031']:.2f} | {o['moic']:.2f}x | {o['irr_pct']:+.1f}% IRR")
    print(f"  {'Base -10% (Bear +10%)':<38}: Wtd CF IRR {out_all['base_prob_minus10_irr_pct']:+.1f}%/yr")
    print(f"  {'Base +10% (Bear -10%)':<38}: Wtd CF IRR {out_all['base_prob_plus10_irr_pct']:+.1f}%/yr")

    b_base = res["base"]
    print("\nBASE CASE YEAR-BY-YEAR (2027-2031):")
    for y in b_base["yearly"]:
        print(f"  {y['year']}: Rev ${y['rev']:6.1f}M | P-NOPAT ${y['parent_nopat']:5.1f}M | P-NI ${y['parent_ni']:5.1f}M | Reinv ${y['parent_reinv']:4.1f}M | P-FCF ${y['parent_fcf']:5.1f}M | Cash ${y['cash']:5.1f}M | Sh {y['shares']:.2f}M")
    print(f"Base Totals: 5Y Reinv = ${b_base['tot_reinv']:.1f}M | 5Y Parent FCF = ${b_base['tot_fcf']:.1f}M | Shares = {b_base['ending_shares']:.2f}M")
