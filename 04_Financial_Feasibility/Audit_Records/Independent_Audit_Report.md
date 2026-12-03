# Swachh Seva Phase 4 — Independent Audit of the Corrected Financial Workbook

**Audited file:** `Swachh_Seva_Phase4_Consolidated_Model_Corrected.xlsx`
(SHA-256 `6D178E2B84C2D50C5346F47D5446292CCE2A38C14E5D1FEBEA415625F5AD3A11`)
**Correction log audited:** `Swachh_Seva_Phase4_Correction_Cell_Log.md` (766 rows)
**Reference (pre-correction) file:** `Swachh_Seva_Phase4_Consolidated_Model.xlsx`
(SHA-256 `FA7E6EC053A7EB336DE62C3AF9190F5F2B047E2F1A2E038514E4FA09BAECF70E`)

**Scope of this audit.** Independent re-derivation of every headline figure from raw inputs and formulas; verification of each logged correction against the corrected file; recalculation of the 12-month cash flow; audit of the three scenarios and the funding summary; and identification of errors, inconsistencies and unverified assumptions. No file was modified, corrected or regenerated. All figures below were recomputed from `Inputs`, `CAPEX`, `Monthly OPEX`, `Revenue`, `Buy-back`, `Cash Flow`, `Scenarios` and `Scenario Cash Flow` and cross-checked against stored cached values.

---

## A. Overall verdict

**PASS WITH CORRECTIONS — the workbook is arithmetically sound in its headline figures but contains one real formula error and several presentation/definition defects that must be fixed before the package is presented as a validated financial model.**

What is confirmed:

1. Every headline number in the revised feasibility narrative reproduces exactly from the corrected workbook: CAPEX ₹5,68,920; monthly OPEX ₹2,92,734.55; monthly gap ₹2,84,345.02; annual OPEX ₹35,12,814.57; annual recurring requirement ₹34,12,140.25; first-year cash ₹40,31,124.78; six-month cash ₹23,25,054.65.
2. All four previously flagged corrections are genuinely present and correct: the OPEX contingency is applied once (not twice), `Buy-back!L7` is a live formula, the scenario CAPEX cells link to `CAPEX!D16/D17` instead of hardcoding, and the base scenario reconciles to the main model to the paisa.
3. The 766-row log is a complete and accurate record of **formula and value changes**: 211 changed existing cells plus 555 cells in the new `Scenario Cash Flow` sheet, with no missing or extra changed formula cells, and all logged cached values match the workbook.
4. The ₹2,225 apparent discrepancy is **fully explained and is not an arithmetic error** — it is a gross-vs-net presentation inconsistency (Section C.3).
5. The workbook has 1,267 formula cells, **zero** missing cached values and **zero** error values (`#REF!`, `#DIV/0!`, `#VALUE!`), and no external links or defined names.

What blocks a clean pass:

1. **Confirmed formula error — `Cash Flow!J3:J13` and `J14`.** The closing household-payable column is computed as a monthly difference (`=D-E`) instead of a cumulative balance (`=J_prev+D-E`). It reports ₹0 payable at year-end when the correct balance is ₹1,925. This is a genuine defect, not a presentation choice.
2. **`Funding summary!B10` is labelled as the requirement but is a gross cash-paid figure** that ignores opening cash and funding received (`B12`, `B13`), while the actual position is shown separately in `B14` as −₹40,31,124.78. The label and the number disagree.
3. **`Revenue!C5` (₹10,614.53) is gross sales and is not comparable with `Revenue!C9` (₹2,84,345.02)**, which is net of buy-back payouts. Both are "correct" but the sheet invites the ₹2,225 misreading.
4. **Buyer-payment lag is modelled as 2 months in `Cash Flow!F4:F13` but `Inputs!B73` says 30 days.** Conservative, but the input does not drive the schedule.
5. **The lean scenario no longer differentiates CAPEX** — `Scenarios!O2` now points at the full essential CAPEX `CAPEX!D16` (₹5,68,920), replacing the former ₹5,59,020.
6. **`Scenarios!P2:P4` duplicate the OPEX build with hardcoded headcount, vehicle days and route counts**, and `Q:R:S:T:U:V` duplicate the Revenue/Buy-back formulas rather than linking to them. They reconcile today; they will silently drift on the next input change.

Severity: none of the errors changes the funding requirement by more than ₹1,925 (0.05%). The model is usable as a **provisional planning package** but is **not yet a validated financial model** and must not be frozen as final until items D1–D6 are fixed and the P0 field data in Section F is obtained.

---

## B. Correction verification

### B.1 OPEX contingency applied once — CONFIRMED

| Cell | Formula | Cached value | Verdict |
|---|---|---:|---|
| `Monthly OPEX!C26` | `=SUM(C2:C25)` | 2,71,050.51 | Operating subtotal |
| `Monthly OPEX!C27` | `=C26*Inputs!$B$61` (B61 = 8%) | 21,684.04 | Single 8% contingency |
| `Monthly OPEX!C28` | `=SUM(C26:C27)` | **2,92,734.55** | Correct total |

Independent check: 2,71,050.5067 × 1.08 = 2,92,734.5472. The pre-correction file carried the contingency description in the wrong row (`B27` formula, `C27` text) and `C27` was a literal; the corrected file has the formula in `C27` and the note in `D27`. No double application exists anywhere in the sheet. **Pass.**

### B.2 Buy-back payable formula — CONFIRMED

| Cell | Before | After | Verdict |
|---|---|---|---|
| `Buy-back!L7` | `=F5; amount due by 5th following month.` (text, cached blank) | `=F5` → **1,925** | Fixed |
| `Buy-back!M7` | blank | "Amount due by the 5th of the following month." | Note relocated |

The former cell was a text string beginning with `=`, so it silently evaluated to nothing. It is now a live formula equal to the monthly household credit total `F5` = ₹1,925 (900 + 400 + 625). **Pass.**

### B.3 Scenario CAPEX links — CONFIRMED

| Cell | Before | After | Cached |
|---|---|---|---|
| `Scenarios!O2` (lean) | `559020` (hardcoded) | `=CAPEX!D16` | 5,68,920 |
| `Scenarios!O3` (base) | `568920` (hardcoded) | `=CAPEX!D16` | 5,68,920 |
| `Scenarios!O4` (higher) | `688920` (hardcoded) | `=CAPEX!D16+CAPEX!D17` | 6,88,920 |

The links are live and `CAPEX!D17` = ₹1,20,000. However, see D5: the lean scenario now inherits the **full** essential CAPEX, so the scenario no longer models a leaner asset set. The correction fixed the hardcoding but removed the differentiation the old ₹5,59,020 value encoded. **Pass on linkage, regression on scenario design.**

### B.4 Base scenario reconciles to the main model — CONFIRMED

| Item | `Scenarios` base (row 3) | Main model | Difference |
|---|---:|---:|---:|
| Monthly OPEX | `P3` = 2,92,734.55 | `Monthly OPEX!C28` = 2,92,734.55 | 0.00 |
| Monthly gap | `U3` = 2,84,345.02 | `Revenue!C9` = 2,84,345.02 | 0.00 |
| Year-1 cash | `Y3` = 40,31,124.78 | `Funding summary!B10` = 40,31,124.78 | 0.00 |
| Six-month cash | `Z3` = 23,25,054.65 | `Funding summary!B11` = 23,25,054.65 | 0.00 |

`Y3`/`Z3` are now sums of the new `Scenario Cash Flow` schedule (`N14:N25`, `N14:N19`) rather than a closed-form approximation, and they agree with the main `Cash Flow` schedule to the paisa. **Pass.**

### B.5 Correction log completeness — CONFIRMED FOR FORMULA/VALUE CHANGES

- Log rows: **766**.
- Changed existing cells in the 19 original sheets: **211**.
- Non-empty cells in the new `Scenario Cash Flow` sheet: **555**.
- 211 + 555 = 766 — exact match, no duplicates, no orphans.
- All 676 logged cached values that could be compared match the corrected workbook's stored values. The three apparent mismatches are comparator artefacts on numeric "old value" text (e.g. `559020` vs `559,020`), not real disagreements.
- No logged cell has a different formula in the workbook than the log records, and no changed formula cell is missing from the log.

**One qualification:** 591 pre-existing formula cells had **no formula change** but received cached values during the correction pass (the original file stored many formulas with no cached result). These are not in the 766-row log. If "cell log" is defined as *formula or literal value changed*, the log is complete. If it is defined as *every cell whose stored content changed, including cached results*, the log under-reports by 591 cells. The log's own header should state which definition it uses. **Recommendation:** add a one-line scope note rather than 591 rows.

### B.6 Structural integrity — CONFIRMED

| Check | Result |
|---|---|
| Formula cells | 1,267 |
| Missing cached values | 0 |
| Error values (`#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`) | 0 |
| External links | 0 |
| Defined names | 0 |
| Sheets | 19, including new `Scenario Cash Flow` |

**Pass.**

---

## C. Financial reconciliation

### C.1 Headline figures — workbook vs independent recalculation

| Figure | Cell | Workbook | Independent | Difference |
|---|---|---:|---:|---:|
| Essential CAPEX | `CAPEX!D16` | 5,68,920.00 | 5,68,920.00 | 0.00 |
| Additional asset (higher scenario) | `CAPEX!D17` | 1,20,000.00 | 1,20,000.00 | 0.00 |
| Security deposit | `Inputs!B77` | 24,000.00 | 24,000.00 | 0.00 |
| Buy-back working-capital float | `Inputs!B76` | 15,000.00 | 15,000.00 | 0.00 |
| **Startup cash** | `Funding summary!C2+C3+C4` | **6,07,920.00** | 6,07,920.00 | 0.00 |
| Operating OPEX subtotal | `Monthly OPEX!C26` | 2,71,050.51 | 2,71,050.51 | 0.00 |
| OPEX contingency (8%) | `Monthly OPEX!C27` | 21,684.04 | 21,684.04 | 0.00 |
| **Monthly OPEX** | `Monthly OPEX!C28` | **2,92,734.55** | 2,92,734.55 | 0.00 |
| Ordinary dry-waste sales | `Revenue!C2` | 8,239.53 | 8,239.53 | 0.00 |
| Buy-back household credits | `Buy-back!F5` | 1,925.00 | 1,925.00 | 0.00 |
| Buy-back resale receipts | `Revenue!C3` | 2,375.00 | 2,375.00 | 0.00 |
| Buy-back handling charge | `Revenue!C7` | 300.00 | 300.00 | 0.00 |
| Buy-back net contribution | `Revenue!C8` | 150.00 | 150.00 | 0.00 |
| **Monthly funding gap** | `Revenue!C9` | **2,84,345.02** | 2,84,345.02 | 0.00 |
| Annual OPEX | `Revenue!C10` | 35,12,814.57 | 35,12,814.57 | 0.00 |
| **Annual recurring requirement** | `Funding summary!B9` | **34,12,140.25** | 34,12,140.25 | 0.00 |
| **First-year cash requirement** | `Funding summary!B10` | **40,31,124.78** | 40,31,124.78 | 0.00 |
| **Six-month cash requirement** | `Funding summary!B11` | **23,25,054.65** | 23,25,054.65 | 0.00 |
| Net unfunded position | `Funding summary!B14` | −40,31,124.78 | −40,31,124.78 | 0.00 |

All nineteen figures reproduce exactly. The arithmetic chain is internally consistent:

- `Revenue!C9` = `Monthly OPEX!C28` − `Revenue!C2` − `Revenue!C8` = 2,92,734.55 − 8,239.53 − 150.00 = 2,84,345.02 ✓
- `Revenue!C10` = 2,92,734.55 × 12 = 35,12,814.57 ✓
- `Revenue!C11` = 2,84,345.02 × 12 = 34,12,140.25 ✓
- `Funding summary!B10` − startup = 40,31,124.78 − 6,07,920.00 = 34,23,204.78 = `Cash Flow!H14` (total 12-month outflow) ✓

### C.2 First-year cash vs recurring requirement — the ₹11,064.53 bridge

`B10` exceeds startup + annual recurring requirement by ₹11,064.53:

40,31,124.78 − (6,07,920.00 + 34,12,140.25) = **11,064.53**

This is a genuine timing effect inside the 12-month schedule, not an error: twelve monthly buy-back resale receipts (₹28,500) are collected against only eleven household settlements falling inside the year (₹21,175), plus the one-month receipt lag on ordinary sales. It is small, internally consistent and correctly signed. **No adjustment needed**, but the narrative should state the bridge rather than leave the ₹11,064.53 unexplained.

### C.3 The ₹2,225 discrepancy — RESOLVED, NOT AN ERROR

The apparent mismatch is between:

- `Revenue!C5` = **₹10,614.53** — "gross earned revenue" = ordinary sales ₹8,239.53 + buy-back resale ₹2,375.00
- `Revenue!C9` = **₹2,84,345.02** — monthly gap, which nets off only the **₹150** buy-back contribution, not the ₹2,375 gross resale

Difference = 2,375 − 150 = **₹2,225** = household payout ₹1,925 + handling ₹300.

So the gap formula is **correct on a net-contribution basis**. The defect is presentational: `Revenue!C5` is gross and is displayed next to a gap that is net, inviting the reader to subtract ₹10,614.53 from OPEX and conclude the gap should be ₹2,82,120. It should not.

**Impact:** nil to the funding requirement. **Defect:** the sheet should either show gross sales, purchases and handling as three separate lines feeding a net revenue line, or label `C5` explicitly as "gross sales (not comparable to gap)". As written, `C5` is a misleading headline.

### C.4 What the correction did *not* change

- No double counting was introduced or removed. Vehicle hire, fuel, driver, relief, cleaning, loading and maintenance each appear once in `Monthly OPEX!C2:C25`.
- Wet/residual, sanitary/special and ordinary dry-waste revenue streams are mutually exclusive; buy-back material is excluded from ordinary recovery (`Monthly OPEX!B28` "Buy-back inventory excluded").
- CAPEX, deposit and working-capital float are separate and non-overlapping; the float is not counted as an expense.
- Contingency is applied once and only to the operating subtotal, not to the buy-back flow.

**No double counting established.**

---

## D. Critical errors and defects

Ordered by severity. Each item gives the exact cells, what is wrong, the numerical impact, and what would need to change. **No file has been altered** — these are findings only.

### D1 — CONFIRMED FORMULA ERROR: closing household payable is not cumulative

**Cells:** `Cash Flow!J3:J13`, and therefore `Cash Flow!J14`.

| Cell | Current formula | Cached | Correct formula | Correct value |
|---|---|---:|---|---:|
| `J2` | `=D2-E2` | 1,925 | `=D2-E2` | 1,925 |
| `J3` | `=D3-E3` | **0** | `=J2+D3-E3` | 1,925 |
| `J4` | `=D4-E4` | **0** | `=J3+D4-E4` | 1,925 |
| … | … | 0 | … | 1,925 |
| `J13` | `=D13-E13` | **0** | `=J12+D13-E13` | 1,925 |
| `J14` | `=J13` | **0** | `=J13` | **1,925** |

Column `D` accrues ₹1,925 of household credits each month; column `E` pays the *prior* month's credits. A closing balance must therefore carry forward. As written, `J` is a monthly difference, so the balance is destroyed every month and the year-end payable reads zero.

Independent proof: `D14` = Σ`D2:D13` = ₹23,100; `E14` = Σ`E2:E13` = ₹21,175; the true year-end payable is 23,100 − 21,175 = **₹1,925**, not ₹0.

**Impact:** understates the closing liability by ₹1,925 and, if `J14` feeds any funding or balance-sheet line, understates the requirement by the same amount. It does not affect `Funding summary!B10`, which uses `Cash Flow!H14` (outflows), so the ₹40,31,124.78 headline is unaffected — but the payable is then an unfunded obligation outside the funding total (see D2).

**Severity: high.** This is the only unambiguous formula error found.

### D2 — Funding summary mixes "requirement" and "position"

**Cells:** `Funding summary!B10`, `B12`, `B13`, `B14`.

| Cell | Formula | Value | Meaning |
|---|---|---:|---|
| `B10` | `=C2+C3+C4+'Cash Flow'!H14` | 40,31,124.78 | Gross cash needed, **before** opening cash and funding received |
| `B12` | `=Inputs!$B$81` | 0 | Opening cash |
| `B13` | `='Cash Flow'!M14` | 0 | Funding received |
| `B14` | `='Cash Flow'!V13` | −40,31,124.78 | Actual net position |

`B10` is presented as *the* requirement while `B14` is presented as *the* position, and the two only coincide because opening cash and funding received are both zero. If `Inputs!B81` or `Cash Flow!M14` is ever populated, `B10` will not move and the sheet will overstate the ask by exactly that amount.

**Also:** `B10` is a **cash-paid** figure. It includes 11 household settlements (₹21,175) but not the 12th month's accrued ₹1,925 payable that falls due after month 12. If the funding ask must cover all obligations accrued in year 1, `B10` should be ₹40,33,049.78.

**Severity: medium.** No numerical error today; a definitional trap and a ₹1,925 completeness gap.

### D3 — Gross revenue displayed against a net gap

**Cells:** `Revenue!C5` (₹10,614.53) vs `Revenue!C9` (₹2,84,345.02); supporting lines `C2`, `C3`, `C6`, `C7`, `C8`.

`C5 = SUM(C2:C4)` includes the ₹2,375 resale gross, but `C9` deducts only the ₹150 net contribution. The two lines are not on the same basis, producing the ₹2,225 apparent discrepancy (Section C.3).

**Severity: medium (presentation).** No numerical impact; high risk of misreading by a reviewer or funder.

### D4 — Buyer-payment lag: input says 30 days, schedule uses 2 months

**Cells:** `Inputs!B73` = 30 (days); `Cash Flow!F2:F13` with `F4:F13 = Revenue!C3`, `F2`/`F3` = 0.

The first buy-back resale receipt appears in month 3, i.e. a two-month lag, although the stated receivable term is 30 days. A 30-day term would put the first receipt in month 2.

The schedule does disclose the choice in `Cash Flow!K2:K13` ("buyer receipt modeled with 2-month lag"), so it is not hidden. The defect is that `Inputs!B73` is then a **dead input** that contradicts the schedule it appears to control.

**Impact:** defers ₹2,375 of receipts by one month — conservative by roughly one month's resale value, and it contributes to the ₹11,064.53 timing bridge. **Severity: low numerically, medium for credibility**, because an input that does not drive the model is a red flag in review.

### D5 — Lean scenario no longer differentiates CAPEX

**Cell:** `Scenarios!O2 = CAPEX!D16` = ₹5,68,920 (previously hardcoded ₹5,59,020).

The hardcoding was correctly removed, but the lean case now uses the identical asset base as the base case, so the only difference between lean and base is throughput/participation, not capital. `O4` correctly adds `CAPEX!D17`.

**Impact:** `Scenarios!Y2` = ₹36,82,314.60 and `Z2` = ₹21,47,101.93 are internally consistent but no longer represent a genuinely lean capital plan. **Severity: medium (analytical).**

### D6 — Scenario sheet duplicates formulas with hardcoded operational values

**Cells:** `Scenarios!P2:P4`, `Q2:Q4`, `R2:R4`, `S2:S4`, `T2:T4`, `U2:U4`, `V2:V4`.

`P2:P4` rebuild monthly OPEX from `Inputs` with **hardcoded** collector count (3), vehicle days (7), route counts (6 ordinary + 2 extra) and a combined wet/residual rate. `Q`–`V` re-implement the Revenue and Buy-back formulas rather than referencing them.

They reconcile exactly today (P3 = 2,92,734.55; U3 = 2,84,345.02), but:

- changing `Inputs!B16` (households), `B14`/`B15` (cluster split), `B32` (collectors), `B47`/`B48` (routes) will update `Monthly OPEX` and **not** `Scenarios!P`;
- adding any OPEX line to `Monthly OPEX!C2:C25` will not flow into `P2:P4` at all;
- any future edit to `Revenue` or `Buy-back` will not propagate to `Q`–`V`.

**Severity: medium.** Silent-drift risk; the scenario table will diverge from the base model on the next revision without any visible error.

### D7 — Year-end household payable sits outside the funding total

**Cells:** `Cash Flow!J14` (₹0, should be ₹1,925) and `Funding summary!B10` (₹40,31,124.78, cash-paid basis).

Related to D1 and D2 but distinct: even after D1 is fixed, `B10` remains a cash-paid figure. The ₹1,925 accrued in month 12 and settled in month 13 is a real obligation not covered by the headline ask.

**Severity: low (₹1,925 = 0.05%), but it must be stated explicitly** so the number is not later challenged.

### D8 — Correction log scope is undefined

**File:** `Swachh_Seva_Phase4_Correction_Cell_Log.md`.

766 rows = 211 changed existing cells + 555 new-sheet cells, all verified accurate. But **591 pre-existing formula cells received cached values without any formula change** and are absent from the log. The log is complete under "formula/value changed" and incomplete under "stored content changed".

**Severity: low (documentation).** Add a scope sentence to the log header.

### D9 — No other formula errors found

Systematic checks that came back clean:

| Check | Result |
|---|---|
| Error values anywhere in workbook | 0 |
| Missing cached values | 0 of 1,267 formula cells |
| Circular references | none detected |
| External links / broken defined names | 0 / 0 |
| Contingency double-applied | no |
| Buy-back counted in both ordinary recovery and resale | no |
| Deposit or float expensed as OPEX | no |
| CAPEX included in monthly OPEX | no |
| Scenario base ≠ main model | no (exact match) |
| Lean/higher cash flows ≠ their own schedules | no (exact match) |

---

## E. Scenario and cash-flow audit

### E.1 Scenario comparison — all three recomputed

| Line | Cell | Lean (row 2) | Base (row 3) | Higher (row 4) |
|---|---|---:|---:|---:|
| CAPEX | `O` | 5,68,920.00 | 5,68,920.00 | 6,88,920.00 |
| OPEX / month | `P` | 2,58,500.53 | 2,92,734.55 | 3,89,793.71 |
| Ordinary sales | `Q` | 2,556.75 | 8,239.53 | 11,864.92 |
| Buy-back purchases | `R` | 962.50 | 1,925.00 | 3,465.00 |
| Buy-back resale | `S` | 1,187.50 | 2,375.00 | 4,275.00 |
| Handling | `T` | 150.00 | 300.00 | 540.00 |
| Monthly gap | `U` | 2,55,868.78 | 2,84,345.02 | 3,77,658.79 |
| Year-1 cash | `Y` | 36,82,314.60 | 40,31,124.78 | 52,76,775.39 |
| Six-month cash | `Z` | 21,47,101.93 | 23,25,054.65 | 30,10,822.65 |

### E.2 Internal consistency of each scenario — PASS

Recomputed gap identity `U = P + R + T − Q − S`:

- Lean: 2,58,500.53 + 962.50 + 150.00 − 2,556.75 − 1,187.50 = **2,55,868.78** ✓
- Base: 2,92,734.55 + 1,925.00 + 300.00 − 8,239.53 − 2,375.00 = **2,84,345.02** ✓
- Higher: 3,89,793.71 + 3,465.00 + 540.00 − 11,864.92 − 4,275.00 = **3,77,658.79** ✓

`Y`/`Z` are sums of the corresponding 12- and 6-month blocks of `Scenario Cash Flow` (`N2:N13`, `N2:N7`; `N14:N25`, `N14:N19`; `N26:N37`, `N26:N31`) and agree with each block to the paisa. **Each scenario is internally coherent.**

### E.3 Scenario design weaknesses — see D5, D6

- `O2` no longer differs from `O3`, so "lean" is a throughput case only (D5).
- `P2:P4` hardcode 3 collectors, 7 vehicle days, 6 + 2 routes and a combined wet/residual rate (D6).
- `Q`–`V` duplicate rather than reference `Revenue`/`Buy-back` (D6).
- `V2:V4` all resolve to ₹15,000 because the ₹15,000 floor dominates: the purchase-linked term (`1.25 × R`) only exceeds the floor once monthly purchases pass ₹12,000 — about 6.2× the base case. The float formula is therefore inert across the whole scenario range.

Net effect: the scenarios are **correct today and fragile tomorrow**. They should not be quoted as sensitivities until they are re-linked.

### E.4 Cash-flow schedule mechanics — verified

`Cash Flow` is a 12-row monthly schedule (rows 2–13) with totals in row 14.

| Column | Header | Formula pattern | Basis |
|---|---|---|---|
| `B` | OPEX paid | `='Monthly OPEX'!C28` | Cash |
| `C` | Ordinary sale cash (1-month lag) | 0 in month 1, then `=Revenue!C2` | Cash |
| `D` | Household credits accrued | `='Buy-back'!F5` | Accrual |
| `E` | Household settlement paid (prior month) | `=D(prev)` | Cash |
| `F` | Buy-back sale cash (2-month lag) | 0 in months 1–3, then `=Revenue!C3` | Cash |
| `G` | Handling cash | `='Buy-back'!J5` | Cash |
| `H` | Net cash need | `=B+E+G−C−F` | **Cash only** |
| `I` | Cumulative operating cash need | running sum of `H` | Cash |
| `J` | Closing household payable | `=D−E` **(wrong, see D1)** | Balance |
| `L`–`V` | Opening cash → funding → receipts → payments → CAPEX/deposit/float → closing balance | see below | Cash |

Verified properties:

- `H` correctly **excludes** `D` (accrued credits) and therefore is a true cash figure; the accrual is carried in `J`. The `H`/`J` split is conceptually right — only `J`'s cumulative logic is wrong.
- Month 1 carries the one-off startup outflows: `Q2 = CAPEX!D16`, `R2 = Inputs!B77`, `S2 = Buy-back!L6` (= ₹15,000 float). `T2` = 9,00,954.55.
- `H14` = ₹34,23,204.78 total 12-month operating cash need; `V13` = −₹40,31,124.78 closing position with zero funding, matching `Funding summary!B10`/`B14`.
- The float is ring-fenced once and never released within the 12 months, which is correct for a working-capital float but means any float top-up or release beyond year 1 is unmodelled.

### E.5 Cash-flow observations

1. **`J` column error (D1)** is the only mechanical failure. Everything else in the schedule adds up.
2. **Revenue timing is conservative.** Ordinary sales start in month 2, buy-back resale in month 3, and household settlements in month 2 — receipts lag payments. That is the right direction for a funding ask.
3. **The gap is dominated by OPEX, not revenue.** Ordinary sales of ₹8,239.53 cover 2.81% of monthly OPEX (₹2,92,734.55). Buy-back contributes ₹150 net — 0.05% of OPEX. A 10% fall in buy-back resale price (−₹237.50) would turn the ₹150 contribution **negative**. The model's funding requirement is therefore effectively a pure cost-coverage number.
4. **`Cash Flow!S2` uses `Buy-back!L6`** (the float requirement formula), not `Inputs!B76` directly. That is arguably better, but it means the ₹15,000 in the funding total is formula-derived and will move if the float inputs change while `Inputs!B76` stays fixed — a second source of truth.
5. **No funding inflow is modelled.** `M2:M14` and `Funding summary!B13` are zero, so every scenario ends the year at −₹40.31 lakh (base). That is correct for a requirement calculation, but the workbook contains no drawdown, grant-tranche or interest schedule — it cannot answer "can this be financed", only "how much is needed".

### E.6 Sensitivity implied by the model (derived, not stored)

| Driver | Change | Effect on monthly gap | Effect on year-1 cash |
|---|---|---:|---:|
| Monthly OPEX | +₹1,000 | +₹1,000 | ≈ +₹12,000 |
| OPEX contingency | 8% → 10% | +₹5,421 | ≈ +₹65,052 |
| Buy-back resale price | −10% | +₹237.50 | ≈ +₹2,850 |
| Household credit rate | +10% | +₹192.50 | ≈ +₹2,310 |

These are arithmetic consequences of the existing formulas, not new assumptions, and they show the requirement is highly geared to OPEX — which is precisely the block still built on unquoted placeholder rates (Section F).

---

## F. Remaining assumptions requiring field verification

The model is arithmetically sound but **evidentially unsupported**. Every item below is an editable placeholder in `Inputs` or `CAPEX`; none is a measured or quoted value. Full detail is in `Swachh_Seva_Unresolved_Information_Report.md`; this is the audit's prioritised subset.

### F.1 P0 — must be resolved before the numbers mean anything

| # | Assumption | Where | Current value | Evidence required |
|---|---|---|---|---|
| 1 | Household count | `Inputs!B16` | 125 | Enumeration / verified register with household IDs |
| 2 | Cluster A/B split and route map | `Inputs!B14`, `B15` | 50/50 | Mapped route calendar per cluster |
| 3 | Ordinary waste intensity | `Inputs!B18` (base), lean alternative | 1.65 kg/HH/day base; 0.8 lean | Weighing study, minimum 2 weeks, seasonal |
| 4 | Waste composition (wet / dry / inert) | `Inputs!B22`, `B24` | 60 / 35 / 5 | Composition sampling |
| 5 | Participation rate | `Inputs!B25` | 75% | Household sign-up / trial |
| 6 | Buy-back participation and per-household quantities | `Inputs!B62:B64` | 40% of HH; 1.5 / 1.0 / 0.5 kg | Household survey + trial collection |
| 7 | Buy-back prices (credit and resale, 3 streams) | `Inputs!B65:B70` | placeholders | Written buyer quotations + household rate card |
| 8 | Handling charge | `Inputs!B71` | ₹2/kg equivalent | Policy decision / buyer agreement |

### F.2 P1 — cost lines that drive the ₹2.93 lakh monthly OPEX

| # | Assumption | Where | Evidence required |
|---|---|---|---|
| 9 | Staff wages and headcount | `Inputs!B41:B45`, `B32` | Wage survey, statutory minimums, PF/ESI |
| 10 | Vehicle hire rate and days | `Inputs!B13`, `B47` | Written hire quotations |
| 11 | Fuel and maintenance | `Monthly OPEX` vehicle block | Quotations, consumption trial |
| 12 | Cart specification and unit cost | `CAPEX` cart lines | Prototype trial (150 L vs 200/220 L) + quotation |
| 13 | Collection and loading labour | `Monthly OPEX` | Quotations / staffing plan |
| 14 | Contingency rate | `Inputs!B61` = 8% | Finance policy decision, not a field input |

### F.3 P2 — structural and compliance assumptions

| # | Assumption | Evidence required |
|---|---|---|
| 15 | Security deposit ₹24,000 | Landowner / GP written terms |
| 16 | Buy-back float ₹15,000 | Derived from holding-period formula; confirm against actual buyer terms |
| 17 | Payment terms: buyer 30 days, household by 5th of following month | Signed buyer contract and household T&Cs |
| 18 | Permissions: waste handling, transport, site use | Written approvals |
| 19 | No inflation, no GST, no financing cost, no insurance, no bad debts | Explicit exclusions — must be stated in any funding note |
| 20 | Original Phase 3 design and Handcart Operations Report | Still unavailable; source-by-source reconciliation cannot be completed without them |

**No price, quotation, funding commitment or operational approval has been invented anywhere in this audit.** Where the workbook contains a number, it is reported as a placeholder; where evidence is absent, it is reported as absent.

---

## G. Final status

### G.1 What can be relied on now

- The **arithmetic** of the corrected workbook is sound. All 19 headline figures reproduce independently to the paisa.
- The **correction pass** did what it claimed: contingency fixed, `Buy-back!L7` fixed, scenario CAPEX linked, base scenario reconciled, 766-row log accurate for formula/value changes.
- The **₹2,225 discrepancy is closed** — explained, not an error.
- The **base-case funding requirement of ₹40,31,124.78 (year 1) / ₹23,25,054.65 (6 months)** is a correct computation *given the inputs*, and the ₹2,84,345.02 monthly gap is correctly derived on a net-contribution basis.

### G.2 What must be fixed before the workbook is called validated

| Priority | Action | Cells |
|---|---|---|
| 1 | Make the payable cumulative | `Cash Flow!J3:J13` → `=J2+D3-E3` etc.; `J14` follows |
| 2 | Separate "gross requirement" from "net position" | `Funding summary!B10` vs `B12`/`B13`/`B14` — relabel or add a net line |
| 3 | Put revenue on one basis | `Revenue!C5` label, or split gross → net explicitly |
| 4 | Align the buyer lag | `Inputs!B73` vs `Cash Flow!F2:F13` (30 days vs 2 months) |
| 5 | Restore lean CAPEX differentiation | `Scenarios!O2` |
| 6 | De-duplicate scenario formulas | `Scenarios!P2:V4` → link to `Monthly OPEX`/`Revenue`/`Buy-back` |
| 7 | Disclose the year-end payable | `Funding summary` note, +₹1,925 if all accrued obligations must be funded |
| 8 | Define log scope | `Swachh_Seva_Phase4_Correction_Cell_Log.md` header |

### G.3 Verdict by use

| Use | Status |
|---|---|
| Internal planning / order-of-magnitude funding target | **Usable now**, with the ₹1,925 payable caveat |
| Board or funder submission | **Not yet** — fix G.2 items 1–3 and 7 first |
| Sensitivity or scenario analysis quoted externally | **Not yet** — fix G.2 item 6 first |
| Validated financial model / launch budget | **No** — requires the P0 evidence in F.1; the requirement will move materially once real waste intensity, participation and prices replace placeholders |

### G.4 Bottom line

The corrected workbook is a **material improvement and is internally consistent**, but it is a *planning model*, not a validated one. The single genuine formula error (`Cash Flow!J`) understates a liability by ₹1,925 — small in money, but it must be fixed because it is the kind of error that invalidates a balance check. The larger risks are not arithmetic at all: they are the duplicated scenario formulas that will drift, the gross/net revenue presentation that already produced one ₹2,225 false alarm, and the fact that the entire cost base still rests on unquoted placeholders.

**Recommendation:** freeze the current file as **"Phase 4 provisional planning model, revision C"**, apply the eight fixes in G.2 in a revision D, and do not present any figure as validated until the P0 field evidence is attached.

---

*Prepared as an independent audit. No workbook, log or report file was modified, overwritten or regenerated in the course of this review.*
