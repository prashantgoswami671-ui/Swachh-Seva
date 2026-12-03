# Swachh Seva Phase 4 — Final Validation Report

**Revised workbook:** `Swachh_Seva_Phase4_Final_Corrected.xlsx`
SHA-256 `E5D61483EFA4AB68EB6768E32BC59502DEFB269EDFDAE0E1A959B8846B75F1C3`

**Source workbook (preserved unchanged):** `Swachh_Seva_Phase4_Consolidated_Model_Corrected.xlsx`
SHA-256 `6D178E2B84C2D50C5346F47D5446292CCE2A38C14E5D1FEBEA415625F5AD3A11`

**Change record:** `Swachh_Seva_Phase4_Final_Correction_Log.md` (160 stored-content changes: 63 formulas, 23 constants/labels, 73 newly populated, 1 cached-value-only)

**Audit basis:** `Swachh_Seva_Phase4_Independent_Audit_Report.md`, Section G.2.

---

## 1. Final verdict

**PASS — all eight audit items are addressed; one item (lean CAPEX differentiation) is documented rather than changed because no defensible component-level basis exists in the workbook.**

The revision is **value-neutral**. Every headline figure from the audited workbook reproduces exactly in the revised workbook:

- Monthly OPEX ₹2,92,734.55
- Monthly funding gap ₹2,84,345.02
- Annual recurring requirement ₹34,12,140.25
- First-year cash requirement ₹40,31,124.78
- Six-month requirement ₹23,25,054.65

The only numerical change anywhere in the workbook is the household-payable column, which now correctly reports ₹1,925 instead of ₹0. That is a correction of a genuine formula error, not a change of assumption.

**This is a reliable provisional planning workbook. It is not a validated financial model and is not evidence that the project is ready to launch.** The cost base remains placeholder-driven, and the P0 field evidence listed in Section 8 is still outstanding.

---

## 2. Eight-item audit checklist (Section G.2)

| # | Audit item (G.2) | Action taken | Status |
|---|---|---|---|
| 1 | Make the payable cumulative — `Cash Flow!J3:J13`, `J14` | `J3:J13` changed from `=D−E` to `=J(prev)+D−E`; `J14` remains `=J13`. New check `Cash Flow!B16` proves `J14 = D14 − E14`. | **Corrected and verified** |
| 2 | Separate gross requirement from net position — `Funding summary!B10`, `B12`, `B13`, `B14` | `A10`/`D10` now define B10 as months 1–12 cash-paid, gross of opening cash and funding; `A14` defines B14 as the net position; new `B15` proves closing cash = opening + funding − requirement. | **Corrected and verified** |
| 3 | Put revenue on one basis — `Revenue!C5` | `A5`/`D5` relabelled gross; new memo rows 12–14 compute the net basis (₹8,389.53), recompute the gap (₹2,84,345.02) and prove it equals row 9. `Funding summary!A6`/`D6` relabelled. | **Corrected and verified** |
| 4 | Align the buyer lag — `Inputs!B73` vs `Cash Flow!F2:F13` | `F2:F13` and `Scenario Cash Flow!G2:G37` now derive the lag as `ROUNDUP((B72+B73)/B18,0)` = 2 months. `B73` is now a live input; values are unchanged. | **Corrected and verified** |
| 5 | Restore lean CAPEX differentiation — `Scenarios!O2` | `O2` = `CAPEX!D16 + CAPEX!D20`, where `D20` is a new, explicitly unverified lean adjustment (default 0). The prior ₹5,59,020 hardcode is not restored because no CAPEX component is throughput-variable and the ₹9,900 reduction was never supported. | **Not changed by design — requires external information** |
| 6 | De-duplicate scenario formulas — `Scenarios!P2:V4` | All hardcodes in `P2:P4` (3 collectors, 7 vehicle days, 6 + 2 routes, combined wet/residual rate) replaced by scenario input columns `AA:AE` and `L`, which default to `Inputs!B32/B16/B14/B15/B47/B48`. `Q:V` retained as parameterised scenario formulas and reconciled by new checks `B13:B16`. | **Corrected where linking is possible; remainder documented** |
| 7 | Disclose the year-end payable — `Funding summary` | New rows 17–19: payable at end of month 12 (₹1,925), total obligations through month 13 (₹40,33,049.78), and a single-count check. `D10` states the exclusion explicitly. | **Corrected and verified** |
| 8 | Define log scope | New final log opens with explicit definitions of formula change, constant change, newly populated, and cached-value-only; counts are machine-generated from a cell-by-cell diff. | **Corrected and verified** |

---

## 3. Corrected key financial summary

### 3.1 Unchanged headline figures

| Figure | Cell | Value (INR) |
|---|---|---:|
| Essential CAPEX | `CAPEX!D16` | 5,68,920.00 |
| Refundable deposit | `Funding summary!C3` | 24,000.00 |
| Buy-back working capital | `Funding summary!C4` | 15,000.00 |
| Startup cash | `Funding summary!C2+C3+C4` | 6,07,920.00 |
| Monthly OPEX | `Monthly OPEX!C28` | 2,92,734.55 |
| Ordinary dry-waste sales | `Revenue!C2` | 8,239.53 |
| Net buy-back contribution | `Revenue!C8` | 150.00 |
| Monthly funding gap | `Revenue!C9` | 2,84,345.02 |
| Annual gross OPEX | `Revenue!C10` | 35,12,814.57 |
| Annual recurring requirement | `Funding summary!B9` | 34,12,140.25 |
| First-year cash requirement (months 1–12) | `Funding summary!B10` | 40,31,124.78 |
| Six-month staged-launch requirement | `Funding summary!B11` | 23,25,054.65 |
| Net position (unfunded) | `Funding summary!B14` | −40,31,124.78 |

### 3.2 Corrected and newly disclosed figures

| Figure | Cell | Value (INR) |
|---|---|---:|
| Household payable at end of month 12 | `Cash Flow!J14` | **1,925.00** |
| Cross-check: accrued less settled | `Cash Flow!D14 − E14` | 23,100 − 21,175 = **1,925.00** |
| Payable check | `Cash Flow!B16` | 0.00 ("OK") |
| Month-13 settlement requirement | `Funding summary!B17` | **1,925.00** |
| **Total funding through month 13** | `Funding summary!B18` | **40,33,049.78** |
| Single-count check | `Funding summary!B19` | 0.00 ("OK") |
| Net-basis revenue memo | `Revenue!B12` | 8,389.53 |
| Net-basis gap recomputation | `Revenue!B13` | 2,84,345.02 |
| Net-basis check | `Revenue!B14` | 0.00 ("OK") |

### 3.3 What the ₹2,225 difference now means

`Revenue!C5` (₹10,614.53) is **gross sales**. `Revenue!C9` (₹2,84,345.02) is the gap after the **net** buy-back contribution of ₹150. The difference of ₹2,225 is the household payout (₹1,925) plus handling (₹300).

Memo rows 12–14 make this explicit: gross sales less payouts and handling = ₹8,389.53; OPEX less that = ₹2,84,345.02, identical to row 9. The gap was never wrong — only the presentation was.

---

## 4. First-year requirement and the month-13 settlement

### 4.1 Definitions now used

| Term | Cell | Definition |
|---|---|---|
| First-year cash requirement | `Funding summary!B10` | Startup cash + net cash needed in months 1–12, **on a cash-paid basis**, gross of opening cash and entered funding |
| Six-month requirement | `Funding summary!B11` | Startup cash + net cash needed in months 1–6, same basis |
| Month-13 settlement | `Funding summary!B17` | Household credits accrued in month 12 and paid by the 5th of month 13 |
| Total obligations through month 13 | `Funding summary!B18` | `B10 + B17` |

### 4.2 Why the settlement exists

Column `D` accrues ₹1,925 of household credits every month. Column `E` pays the **prior** month's credits. Over 12 months:

- Accrued: 12 × ₹1,925 = **₹23,100** (`Cash Flow!D14`)
- Settled inside the year: 11 × ₹1,925 = **₹21,175** (`Cash Flow!E14`)
- Remaining: **₹1,925** (`Cash Flow!J14`)

The month-12 accrual is settled in month 13, outside the 12-month schedule. It was previously invisible because `J` reset to zero every month.

### 4.3 Reconciliation

```
First-year cash requirement (B10)              40,31,124.78
  = Startup cash                                  6,07,920.00
  + Months 1-12 net cash need (Cash Flow!H14)   34,23,204.78

Month-13 settlement (B17)                          1,925.00

Total obligations through month 13 (B18)       40,33,049.78
```

`B10` is unchanged at ₹40,31,124.78 because it remains a 12-month cash-paid figure. The extra ₹1,925 is presented separately, never folded into it silently. If a funder is asked to cover all obligations arising from year 1, the ask is **₹40,33,049.78**; if the mandate is strictly 12 months of cash, the ask is **₹40,31,124.78** and the ₹1,925 must be met from working capital.

### 4.4 The ₹11,064.53 timing bridge (unchanged)

`B10 − startup − annual recurring requirement = 11,064.53`. This remains a receipt/settlement timing effect: twelve monthly buy-back resale receipts (₹28,500) against eleven household settlements inside the year (₹21,175), plus the one-month ordinary-sales receipt lag. It is correct and unchanged.

---

## 5. Final household payable

| Month | Credits accrued (D) | Settlements paid (E) | Closing payable (J) |
|---:|---:|---:|---:|
| 1 | 1,925 | 0 | 1,925 |
| 2 | 1,925 | 1,925 | 1,925 |
| 3 | 1,925 | 1,925 | 1,925 |
| … | … | … | 1,925 |
| 12 | 1,925 | 1,925 | **1,925** |
| **Total** | **23,100** | **21,175** | **1,925** |

The balance is flat at ₹1,925 from month 1 onward, which is the expected steady state for a one-month payment cycle: one month's credits are always outstanding. It is calculated entirely by formula — no hardcoded ₹1,925 exists anywhere in the workbook.

---

## 6. Scenario reconciliation

### 6.1 Values — unchanged by this revision

| Line | Cell | Lean | Base | Higher |
|---|---|---:|---:|---:|
| CAPEX | `O` | 5,68,920 | 5,68,920 | 6,88,920 |
| OPEX/month | `P` | 2,58,500.53 | 2,92,734.55 | 3,89,793.71 |
| Ordinary sale | `Q` | 2,556.75 | 8,239.53 | 11,864.92 |
| BB purchases | `R` | 962.50 | 1,925.00 | 3,465.00 |
| BB resale | `S` | 1,187.50 | 2,375.00 | 4,275.00 |
| BB handling | `T` | 150.00 | 300.00 | 540.00 |
| Monthly gap | `U` | 2,55,868.78 | 2,84,345.02 | 3,77,658.79 |
| WC float | `V` | 15,000 | 15,000 | 15,000 |
| Year-1 cash | `Y` | 36,82,314.60 | 40,31,124.78 | 52,76,775.39 |
| Six-month cash | `Z` | 21,47,101.93 | 23,25,054.65 | 30,10,822.65 |

Every value is bit-identical to the audited workbook.

### 6.2 Base-case reconciliation to the main model

| Check | Cell | Result |
|---|---|---:|
| Base OPEX − `Monthly OPEX!C28` | `Scenarios!B13` | 0.00 ("OK") |
| Base gap − `Revenue!C9` | `Scenarios!B14` | 0.00 ("OK") |
| Base year-1 − `Funding summary!B10` | `Scenarios!B15` | 0.00 ("OK") |
| Base six-month − `Funding summary!B11` | `Scenarios!B16` | 0.00 ("OK") |

### 6.3 What changed structurally

- `P2:P4` no longer contain literal 3 / 7 / 6 / 2. They read `AA` (collectors), `AB` (vehicle days/week), `AC` (ordinary days/week) and `AD` (buy-back events/week), which default to `Inputs!B32/B16/B14/B15` and can be overridden per scenario.
- The combined `(B21+B23) × L` term is now `B21 × L + B23 × AE`, so wet and residual rates are separate and default to `Inputs!B47/B48`. `L4 = 15` preserves the higher scenario's original blended override; `AE4 = L4` mirrors it.
- `O2` now adds `CAPEX!D20`, a labelled zero adjustment, instead of a silent hardcode.
- Notes at `A6:A9` explain the lean CAPEX basis and the scenario input structure.

### 6.4 Residual risk (documented, not hidden)

`Q2:V4` remain scenario-parameterised re-implementations of the Revenue/Buy-back formulas. They must differ by scenario, so linking them to the main sheets would destroy the scenarios. The mitigation is the four reconciliation checks above, which will turn to "CHECK" if the base row ever diverges.

---

## 7. Validation test results

The workbook was recalculated twice in Excel (`Application.CalculateFullRebuild`). A second full recalculation changed **0 of 2,785 populated cells**, which is the practical test for absence of circular reference and unstable formulas.

| Test | Result |
|---|---|
| Formula cells | 1,309 |
| Missing cached values | 0 |
| `#REF!`, `#VALUE!`, `#DIV/0!`, `#NAME?`, `#N/A` | 0 |
| Broken worksheet references | 0 |
| External links | 0 |
| Defined names | 0 |
| Circular references (stability test) | None detected |
| Removed cells vs source | 0 |
| Sheets | 19 (unchanged, including `Scenario Cash Flow`) |
| OPEX contingency applied once | Yes — `Monthly OPEX!C27 = C26 × 8%`, `C28 = C26 + C27` |
| Household credits / settlements carried forward | Yes — `Cash Flow!J3:J13`, check `B16 = 0` |
| Monthly cash reconciles to closing cash | Yes — `Funding summary!B15 = 0`, `V13 = B12 + B13 − B10` |
| Scenario base reconciles to main model | Yes — four checks all "OK" |
| First-year / six-month definitions | Labelled and documented in `A10`, `D10`, `D11` |
| Unexplained hardcoded financial totals | None in output columns; only month indices and the zero funding input remain as constants outside input sheets |
| Double counting — vehicle hire, fuel, driver, relief, cleaning, loading, maintenance | None found; each appears once in `Monthly OPEX!C2:C25` and the scenario OPEX build replicates the same structure |
| Buy-back vs ordinary dry-waste revenue | Mutually exclusive; buy-back inventory excluded from ordinary recovery (`Monthly OPEX!B28`) |
| CAPEX / deposit / float | Separate; deposit and float not expensed; float not counted as OPEX |

### Value-neutrality statement

Apart from `Cash Flow!J3:J14` (₹0 → ₹1,925), no cached result changed. The correction log records exactly one cached-value-only change (`Cash Flow!J14`) and no other.

---

## 8. Remaining assumptions requiring field verification

Nothing in this revision substitutes for evidence. The following remain open and are unchanged from the audit. Full detail: `Swachh_Seva_Unresolved_Information_Report.md`.

### P0 — launch blockers

| Assumption | Where | Current placeholder | Evidence required |
|---|---|---|---|
| Household count | `Inputs!B16` | 125 | Verified register / enumeration |
| Cluster split and route map | `Inputs!B14`, `B15` | 50/50 | Mapped route calendar |
| Ordinary waste intensity | `Inputs!B18` | 1.65 kg/HH/day (lean 0.8) | Weighing study |
| Waste composition | `Inputs!B21:B23` | 60 / 35 / 5 | Composition sampling |
| Participation | `Inputs!B25` | 75% | Sign-up / trial |
| Buy-back participation and quantities | `Inputs!B62:B64` | 40%; 1.5 / 1.0 / 0.5 kg | Household survey + trial |
| Buy-back prices | `Inputs!B65:B70` | placeholders | Written buyer quotations |
| Handling charge | `Inputs!B71` | ₹2/kg | Policy / buyer agreement |

### P1 — cost lines behind the ₹2.93 lakh monthly OPEX

Wages and headcount (`B41:B45`, `B32`), vehicle hire and days (`B13`, `B47`), fuel and maintenance, cart specification and cost, loading labour, and the 8% contingency (`B61`) all remain planning estimates. Each needs a written quotation or a staffing decision.

### P2 — structural

Deposit ₹24,000, float ₹15,000, payment terms (buyer 30 days, household by the 5th), permissions, site use, and the absence of inflation, GST, financing cost, insurance and bad-debt allowances. The original Phase 3 design and Handcart Operations Report are still unavailable, so source-by-source reconciliation is incomplete.

---

## 9. Issues that could not be corrected safely

| Issue | Why not corrected | What is needed |
|---|---|---|
| **Lean CAPEX differentiation** (`Scenarios!O2`) | No CAPEX line in `CAPEX!D2:D13` is throughput-variable at 100 HH with 3 collectors. Carts are one per collector, PPE is one per role, and site infrastructure is fixed. The prior ₹5,59,020 implied an unexplained ₹9,900 reduction. Inventing a new reduction would breach the instruction not to invent cost changes. | An approved lean asset list, or a written decision that lean and base share the same asset base. Enter any approved reduction in `CAPEX!C20` (negative). |
| **Scenario `Q:V` duplication** | Linking to `Revenue`/`Buy-back` would break scenario differentiation. | Nothing further; reconciliation checks `Scenarios!B13:B16` now detect drift. |
| **Buyer lag remains two months** | The two-month lag is the correct consequence of 30-day holding plus 30-day payment. Changing the number would change the funding requirement without new evidence. | Buyer contract confirming payment terms. The lag now responds automatically to `Inputs!B72`/`B73`. |
| **Funding inflows not modelled** | `Cash Flow!M2:M13` and `Funding summary!B13` are zero by design; no funding commitment exists. | Confirmed grant/drawdown schedule, if and when available. |
| **Prior 591 cached-value-only cells** | They are not formula or literal changes and are outside the definition used in the new log. | Nothing; the earlier audit already quantified them. |

---

## 10. Status statement

| Use | Status |
|---|---|
| Internal planning and order-of-magnitude funding target | **Usable now**, including the ₹1,925 month-13 settlement |
| Board or funder submission | **Usable as a provisional ask** once the P0 evidence is attached; the formulas and definitions now withstand review |
| Sensitivity or scenario analysis quoted externally | **Usable**, with the caveat that `Q:V` are parameterised re-implementations protected by reconciliation checks |
| Validated financial model or launch budget | **Not yet** — requires the P0 field evidence; the requirement will move once real intensity, participation and prices replace placeholders |

**Bottom line:** the formula defects identified in the audit are fixed, the workbook recalculates cleanly and stably, the base case reconciles exactly, and every figure is now either traceable to an input or explicitly labelled as an unverified planning assumption. It is a sound provisional planning workbook — not a validated project financial model.
