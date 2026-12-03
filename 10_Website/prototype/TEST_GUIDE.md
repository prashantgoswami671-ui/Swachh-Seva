# SWACHH SEVA Prototype — Test Guide

Use the fictional seeded data. Start at `index.html`, switch workspaces from the top-right **Workspace** selector, and use **Reset demo data** to restore the seed between runs. Any saved changes are local to the current browser profile.

## Manual workflow tests

### A — Household registration

1. Switch to **Collector → Register household**.
2. Submit a new name, Gram Panchayat, area and cluster.
3. Switch to **Coordinator → Household approvals**.
4. Approve the new submission with a review note.
5. Confirm the new household ID and demonstration QR identifier appear, and the audit history records the submitter and separate approver.
6. Confirm a rejected or returned submission does not create an active household.

### B — Ordinary collection

1. Switch to **Collector → Households** and use one household to record each outcome: Collected, No waste available, Household unavailable and Collection missed.
2. For the missed visit, choose a reason; verify the reason and optional note are saved.
3. Confirm the visit record includes household, collector, timestamp and area.
4. Confirm the ordinary visit form has no weight or payment fields and the screen states that the service is free.

### C — Buy-back

1. In **Collector → Buy-back**, choose a household.
2. Enter actual measured weights for Newspapers and Accepted plastics; add a second material row.
3. Check that the calculated value uses the displayed illustrative rates: Newspapers ₹12/kg, Accepted plastics ₹10/kg and Iron / other metals ₹25/kg.
4. Save, then open **Citizen → My earnings** and **Coordinator → Monthly settlements**.
5. Confirm material quantities, the transaction-time rates and the accrued value appear consistently. Confirm the collector screen does not offer a payment method or immediate payment.

### D — Monthly settlement

1. In **Coordinator → Monthly settlements**, select an accrual month and inspect a household's material-wise transactions.
2. Click **Verify** for that household and month. Confirm the prompt names the transaction count and total; cancel once and confirm nothing changes, then confirm and verify that no other household or month changed.
3. Confirm the audit history identifies the coordinator and verification time. An unverified balance must not be settleable.
4. Record a partial settlement no greater than the verified balance, with a date inside the selected payment month and a note.
5. Confirm the ledger shows opening balance, verified and unverified current-month accrual, current-month settlements and closing balance. Attempting an amount above verified outstanding must be rejected.
6. Expand the household lifetime ledger to inspect the original transactions, material weights/rates, verification state and settlement allocations.

**Carry-forward example:** October accrual ₹500 less ₹300 settlement leaves ₹200. In November, add ₹400, so opening balance is ₹200 and total verified payable is ₹600. Record two November settlements of ₹200 and ₹300; closing balance should be ₹100. November payments should allocate ₹200 to October and ₹300 to November, without altering October's monthly summary.

### E — Donation

1. Record a voluntary offer in **Collector → Donations**, selecting a category, quantity, condition and whether offered in advance or during a regular visit.
2. Switch to **RRC operator → Donation inspections**.
3. Accept, reject or hold the offer with an inspection note.
4. Confirm only accepted offers enter the separate donation inventory; no payment or partner is assigned.

### F — Dry-waste dispatch

1. In **RRC operator → Dry-waste inventory**, record a material receipt with actual weight and date.
2. Open **Dispatch records**, select that material and dispatch less than the available weight.
3. Confirm available stock is reduced by the dispatched quantity.
4. Attempt to dispatch more than available; confirm the entry is rejected.
5. Confirm dispatch is not labelled as confirmed recycling, a sale or cash received.
6. In **Coordinator → Recycler verification**, record a verified sale quantity and revenue for the dispatch; confirm it is not shown as cash received.
7. Record an actual buyer receipt separately and confirm the sale revenue and receipt amounts remain distinct.

### G — Community report

1. In **Citizen → Community**, submit a report with manual Gram Panchayat, area, location description and issue details. GPS is not required.
2. Copy the tracking ID, switch to **Coordinator → Community reports**, and move it through Verified → Assigned → In Progress → Resolved.
3. Add a responsible team before marking Assigned and a resolution note before marking Resolved.
4. Return to the public Community feed; confirm the report status is visible but no reporter name, phone or household ID appears.

### H — Persistence

1. Save a buy-back record, issue update or other change.
2. Refresh the browser.
3. Confirm the record remains available in the appropriate workspace.
4. Use **Reset demo data** only when you want to erase local test changes and restore the fictional seed.

### I — Role consistency

1. Record a transaction in Collector, then inspect it in Citizen and Coordinator views.
2. Record a donation offer in Collector, inspect it in the RRC workspace, and verify accepted stock in Donation inventory.
3. Receive and dispatch dry stock in the RRC workspace, then inspect dispatch and sale/receipt tracking in Coordinator.
4. Switch through all four roles and confirm each workspace renders and uses the same browser-local dataset.

## Correction test results (executed in browser)

All cases below were executed against fictional local browser data on the corrected application. They are functional prototype checks, not production security, accounting, accessibility, device-compatibility or operational acceptance tests.

| Test | Expected | Actual |
|---|---|---|
| Cumulative sales: 4 kg dispatch, sell 3 kg, then attempt 2 kg | Reject second sale; show dispatched, sold and 1 kg unsold | **Passed.** The 3 kg sale saved; the 2 kg attempt was rejected. The rendered ledger showed 4 kg dispatched, 3 kg sold and 1 kg remaining. An initial assertion looking for a literal “Previously sold” label did not match the column layout; direct page inspection confirmed the required displayed quantities. |
| Partial receipts against ₹10,000 sale: receive ₹6,000, attempt ₹5,000, then ₹4,000 | Reject over-receipt; accept the remaining ₹4,000 and show zero outstanding | **Passed.** ₹6,000 saved, ₹5,000 rejected, and ₹4,000 saved; total received reached ₹10,000 and the receipt form closed. |
| Attempt settlement of an unverified buy-back | No settlement saved; explain verified-balance limit | **Passed.** No settlement record was added and the form showed the verified/unsettled balance validation. |
| Household/month-scoped bulk verification | Confirmation states scope and total; cancel changes nothing; confirm changes only selected records | **Passed.** Cancel left both selected and unrelated transactions unverified. Confirm marked only the chosen household's selected-month transaction; another household and another month stayed unverified. Verifier, timestamp and audit entry were recorded. |
| Two-month carry-forward with multiple payments | Oct: ₹500 accrual, ₹300 paid, ₹200 carried; Nov: ₹400 accrual, ₹200 opening, ₹600 payable; two payments totalling ₹500 leave ₹100 | **Passed.** November payments allocated FIFO: ₹200 to October and ₹300 to November. November closing balance was ₹100; October still displayed ₹500 accrual, ₹300 settlement and ₹200 closing balance. |
| Material-specific stock and over-dispatch | Reject dispatch above material stock; a dispatch of one material must not alter another's balance | **Passed.** A 15 kg plastic dispatch was rejected when 14 kg remained; a 2 kg plastic dispatch was accepted, leaving 12 kg plastic and 12 kg newspapers. |
| Invalid/duplicate transaction inputs | Reject zero, negative and non-numeric sale quantities/receipt amounts, duplicate references, duplicate households and negative buy-back weight | **Passed.** No invalid records were saved; duplicate registration and reference attempts were blocked. |
| Refresh and persistence | Saved transactions and settlements remain after reload | **Passed.** Sale, receipt and month-specific settlement records remained in local storage after reload. The file-opened app also reloaded with the installed two-month scenario intact. |
| Cross-workspace consistency | Citizen, Collector and Coordinator views reflect the same household records | **Passed.** For HH-S-002, Citizen showed ₹116 accrued, Collector listed the ₹86 and ₹30 records, and Coordinator showed ₹116 unverified for the selected month. |
| Workspace navigation | Preserve and render all 21 existing pages across the four roles | **Passed.** Browser navigation rendered 6 Citizen, 5 Collector, 4 RRC operator and 6 Coordinator pages with non-empty content. |
| Missing/corrupt local-storage fields | App renders safely with missing collection arrays or malformed JSON | **Passed with limitation.** In localhost browser testing, missing collections normalized to the runtime seed and malformed JSON fell back to the seed; the app rendered. Recovery is not automatically written back until a subsequent saved change. |
| Direct `index.html` launch | App opens without a web server | **Passed.** The browser loaded `file:///.../index.html` with the Citizen workspace and navigation available. |

Earlier browser workflow checks recorded before this correction also covered registration/approval, the four collection outcomes, buy-back and illustrative rates, donation inspection, community report progression and public reporter privacy.

## Remaining limitations

- These are targeted browser checks, not a complete interaction rerun of every earlier workflow or every invalid date/ID edge case. All 21 routes were opened and rendered, but not every control on each page was exhaustively exercised.
- Data is browser-local and has no authentication, server-side validation, concurrent-edit protection or backup. A malformed localStorage record falls back to sample data; this fallback is not persisted until a later change is saved.
- All records and test values are fictional. No actual payment, collection, recycling, facility, buyer, partner or service delivery is verified.

Reset demo data after testing to restore the fictional starter dataset.

## Final targeted audit regression report

Browser execution used the direct `file:///C:/Users/sunit/Desktop/Swachh%20Seva/index.html` app. The browser seed was restored after testing.

| Test | Input/scenario | Expected | Actual | Status | Evidence |
|---|---|---|---|---|---|
| October/November over-allocation | October ₹500 accrual and ₹300 settlement; November ₹400 accrual and ₹250 + ₹250 settlements; select October and attempt ₹200 | Reject; October allocation ≤₹500; lifetime outstanding ₹100; no legacy unallocated amount | November: opening ₹200, accrual ₹400, settlements ₹500, closing ₹100. October: closing ₹200. October normal/correction UI showed no available balance. Malicious submit returned closed-period error. Reload preserved ₹500 Oct and ₹300 Nov allocations. | **PASS** | Browser localStorage and form DOM evaluated. |
| December/January carry-forward | Same ₹500/₹300/₹400/₹250/₹250 pattern across December-January | January opening ₹200, accrual ₹400, settlement ₹500, closing ₹100; December closing ₹200 | Results matched exactly; allocations Dec ₹500, Jan ₹300, unallocated ₹0 | **PASS** | Browser DOM and localStorage evaluated after reload. |
| Monday route | Override route day to Monday; open Collector Households | 3 Cluster A households; no Cluster B; denominator 3 | HH-S-001/002/003 options only; cluster B absent; route text showed 3 | **PASS** | Browser dropdown/options and route text evaluated. |
| Tuesday route | Override route day to Tuesday | 3 Cluster B households; no Cluster A; denominator 3 | HH-S-004/005/006 options only; cluster A absent | **PASS** | Browser dropdown/options and route text evaluated. |
| Sunday route | Override route day to Sunday | Ordinary visit form absent and ordinary collection blocked | Sunday warning shown; no `#visitForm` rendered | **PASS** | Browser DOM evaluated. |
| Outside-route visit | Monday, submit HH-S-004 in an ordinary visit form | Reject Cluster B household | Rejected with Cluster A route message; visit absent | **PASS** | Browser form submission and localStorage evaluated. |
| Donation accept and distribute | Accept 10 fictional units, distribute 4, attempt 7 | Remaining 6; over-distribution rejected | Accepted 10, remaining 6 after 4; 7-unit attempt rejected; 1 distribution in history | **PASS** | RRC/coordinator forms and localStorage evaluated. |
| Held item re-inspection acceptance | Put item on hold, re-inspect and accept | Inventory receives full held quantity and timestamp updates | Hold status, then Accepted status and 3-unit inventory entry passed | **PASS** | RRC browser form and localStorage evaluated. |
| Held item re-inspection rejection | Put item on hold, re-inspect and reject | Not enter inventory; status and new timestamp recorded | Rejected status, absent from inventory, timestamp and new note recorded | **PASS** | RRC browser form and localStorage evaluated. |
| LocalStorage write failure | Monkeypatch `Storage.prototype.setItem` to throw, submit a collection visit | Red NOT SAVED error; unsaved visit reverted; no success toast | Error toast shown; no success toast; in-memory/local data had no failed visit | **PASS** | Browser JS monkeypatch and state check; reload confirmed failed visit absent. |
| Empty household dataset | Set households to an empty array and reload | Citizen workspace shows useful empty state and restore action | Empty-state message and restore button passed | **PASS** | Browser DOM evaluated. |
| Future waste receipt | Submit 2099-01-01 receipt | Reject | Rejected by form validation; no 2099 receipt stored | **PASS** | Browser form/localStorage evaluated. |
| Future dispatch | Submit 2099-01-01 dispatch | Reject | Rejected; no future dispatch reference stored | **PASS** | Browser form/localStorage evaluated. |
| Material normalization | Submit ` newspapers ` with positive weight | Store only canonical `Newspapers` | Canonical category recorded; lowercase category absent; stock table showed Newspapers | **PASS** | Browser form, stock table and localStorage evaluated. |
| Persistence and reload | Reload after settlement/donation/write-failure scenarios | State remains or failed state remains absent | Correct records persisted after reload; failed visit absent; no normalization unallocated amount | **PASS** | Browser reload/localStorage evaluated. |
| All 21 page routes | Open each sidebar route across 4 roles | 6 Citizen + 5 Collector + 4 RRC + 6 Coordinator = 21, all non-empty | Rendered 6/5/4/6 = 21; all content non-empty | **PASS** | Direct browser DOM route loop evaluated. |
| JavaScript syntax | Run `node --check app.js` | Exit 0 | Exit 0 | **PASS** | PowerShell execution result. |

## Final remaining limitations

- Browser tested only on direct `file://` execution and synthetic demo data.
- LocalStorage write failure was simulated, not network/backend or device storage failure.
- Authentication, server persistence, concurrent transaction locking and real accounting controls remain intentionally absent.
- Historical settlement correction UI is demonstrative and does not transfer or reverse real money.
- All partner, household, route, stock and donation records remain fictional or illustrative.
