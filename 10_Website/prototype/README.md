# SWACHH SEVA — Interactive Web Prototype

A browser-based demonstration of the proposed Swachh Seva citizen, collector, Resource Recovery Centre (RRC) operator and coordinator workflows. It uses fictional sample records and saves changes in the current browser's local storage.

> **Demonstration only.** No real household is registered, no waste has been collected or recycled, and no payment, partner, destination, funding or operating approval is represented. Sample rates are illustrative and not officially adopted.

## Run on Windows 11

### Simplest option

1. Copy the project folder to the Windows 11 computer.
2. Open `index.html` in Microsoft Edge or Google Chrome.
3. Use the **Workspace** selector in the upper-right to switch among Citizen, Collector, RRC operator and Coordinator.
4. Changes are saved in that browser on that computer. Use **Reset demo data** in the sidebar to restore the fictional starter records.

No installation, account, paid API, backend, package manager or external network service is required. The core application is plain HTML, CSS and JavaScript and is intended to work when opened directly as a file.

### Optional local web server

If the browser restricts local-file storage, install Python 3 or use an existing Python installation. Open PowerShell in this folder and run:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000` in Edge or Chrome. Stop the server with `Ctrl+C`.

## Included files

- `index.html` — application shell and role switcher.
- `styles.css` — responsive visual design.
- `app.js` — sample data, role screens, workflow rules and local persistence.
- `TEST_GUIDE.md` — practical manual test cases and recorded prototype checks.

## Implemented features

| Area | Status |
|---|---|
| Four role-based workspaces sharing one local demonstration dataset | Implemented |
| Citizen schedule, profile, earnings ledger, advance notice, issue reporting and public feed | Implemented |
| Alternate-day Cluster A/B schedule; Sunday has no routine ordinary collection | Implemented |
| Collector lane-wise household list, search/filter, visit statuses and missed-visit reasons | Implemented |
| Separate measured buy-back entries with coordinator-controlled illustrative rates saved per transaction | Implemented |
| Monthly accrued household account, scoped coordinator verification, partial settlement and carried balance | Implemented |
| Voluntary donation offer, RRC inspection and separate accepted-donation inventory | Implemented |
| Dry-stock receipts, material balances and dispatch validation against available stock | Implemented |
| Separate dispatch, verified sale/revenue and actual buyer-receipt records | Implemented |
| Registration submission, coordinator maker-checker decision, generated demo ID and audit log | Implemented |
| Community report progression, resolution note requirement and reporter privacy in public feed | Implemented |
| Community performance comparison and participation/cleanliness recognition indicators | Implemented as explicitly illustrative, not measured |
| Local browser persistence and reset-to-seed control | Implemented |
| Cumulative dispatch-sale and sale-receipt limits with remaining-balance display | Implemented |
| FIFO settlement allocations and monthly opening/accrual/settlement/closing ledger | Implemented |
| Lifetime transaction allocation cap and historical-period settlement lock | Implemented |
| Route/cluster/day restrictions and Sunday ordinary-route block | Implemented |
| Donation distribution, inventory reduction and held-item re-inspection | Implemented |
| Explicit localStorage write-failure rollback and error state | Implemented |
| Optional image attachment | Partially implemented: file picker is present; only the selected filename is recorded |
| Map/location view | Partially implemented: illustrative map placeholder; manual location description works |
| GPS, live messaging, QR scanning, real payments, external services and backend | Not implemented by design |

## Operational boundaries represented

- Ordinary household collection is free; no ordinary household waste weight or payment is captured.
- Buy-back is separate from ordinary waste; collectors record actual measured quantities but cannot pay households or change rates.
- Donations are voluntary and unpaid, and are not added to buy-back inventory or recycling revenue.
- The RRC stock ledger covers dry materials only. Wet waste is described as intended for direct delivery to a confirmed processor; no processor is configured.
- Dispatch does not imply sale, money received or confirmed recycling. Residual, sanitary and special-care receiving channels are not asserted as confirmed.
- All four Gram Panchayat names and the proposed Siwalibari South pilot are context labels, while household, route, stock, performance and issue records are fictional.

## Correction report

- **Cumulative sales and receipts:** each sale is checked against the dispatch's remaining unsold weight, and each receipt against that sale's outstanding revenue. Invalid/non-positive values and missing or invalid linked records are rejected. The finance ledger shows dispatched, sold and unsold quantities, sale revenue, received money and receivables separately.
- **Buy-back verification and settlement:** review is limited to one household and the selected accrual month, requires confirmation, and records the coordinator and timestamp. Settlement accepts only verified, unsettled value; payments allocate oldest verified transactions first.
- **Monthly carry-forward:** the account separates opening verified balance, current-month verified and unverified accruals, settlements made, and closing balance. Transaction-level allocations preserve a household lifetime ledger and settlement history without copying transactions into later months.
- **Related safeguards:** duplicate household registrations and transaction references are rejected; measured weights, dates and household IDs are validated; dry stock remains material-specific; invalid/missing local-storage collections are normalized or fall back to the fictional seed data.
- **Settlement over-allocation:** normalization now reconciles stored settlement allocations chronologically, caps each allocation at transaction total and removes unapplied legacy amounts. Runtime outstanding is calculated from every allocation across every payment month. Historical periods with later settlements are locked, and a correction requires an explicit audit reason.
- **Route restrictions:** ordinary route lists and visit dropdowns contain only active Siwalibari South households assigned to the current cluster. Monday/Wednesday/Friday are Cluster A and Tuesday/Thursday/Saturday are Cluster B. Sunday shows no ordinary route and rejects ordinary visits.
- **Donation distribution:** the coordinator dashboard records illustrative distributions, person, recipient, date and optional note; accepted inventory is reduced and distribution cannot exceed remaining quantity. RRC inspection supports pending, accepted, rejected and held items; held items can be re-inspected.
- **Persistence failure:** `save()` now reports success or failure, rolls the in-memory state back to the last successful snapshot and shows a red NOT SAVED toast. Success notifications are emitted only after a successful write.
- **Data validation:** empty household datasets return a recovery state, future receipt/dispatch/distribution dates are rejected, dry material names are normalized and community/donation submissions receive JavaScript-level validation.

Actual browser checks and their observed results are recorded in `TEST_GUIDE.md`. These checks use synthetic demo records and are not an accounting or operational acceptance.

## Known limitations

- This is a front-end demonstration, not production software. It has no login, role permissions, server-side validation, backups, audit-service security or multi-user synchronization.
- Local storage is browser/profile-specific and can be removed by clearing site data. Do not enter real personal or operational information.
- Demo workspace labels are not authentication. There is no secure identity or enforced separation between real staff accounts.
- Demo records and rates are fabricated for interaction testing; they are not quotations, verified costs, official rates or evidence of service delivery.
- The community map is decorative and has no geographic coordinates. GPS is not requested.
- Image upload is not persisted; the prototype saves only an optional filename reference.
- A settlement record documents a transaction in the demo data; the application does not transfer money or verify that a real payment happened.
- Approvals, stock and financial records can be edited locally. Do not rely on them for accounting, compliance or operational decisions.
- Local storage does not provide transactional locking or protection from simultaneous edits, and malformed records may require restoring the demo seed. The test guide documents the exercised fallback behavior.
- The prototype does not confirm land, facility permissions, destination availability, waste weights, buyers, NGOs, recycler receipts or funding.

See `TEST_GUIDE.md` for the testing walkthrough and the validation performed for this prototype.
