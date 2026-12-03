# Swachh Seva — Corrected Operational Capacity Audit

**Scope:** Siwalibari South pilot only; 100–150 planning households, with 125 as base. This audit is a provisional recalculation, not field validation.

## Key findings

1. The ordinary collection calendar serves Cluster A Monday/Wednesday/Friday and Cluster B Tuesday/Thursday/Saturday. Because Sunday has no ordinary collection, Monday A and Tuesday B accumulate **three days**, while most other scheduled routes accumulate two. Treating every route as a two-day pickup undercounts the heaviest route and aggregate monthly mass.
2. The prior Phase 4 finance assumption of 0.8 kg/household/day conflicts with the earlier operational simulation of 3.3 persons/household × 0.5 kg/person/day = 1.65 kg/household/day. Use 1.65 only as a provisional planning base and 0.8 as a low sensitivity until local weighing.
3. Use the 50/50 Cluster A/B division and 75% participation as explicit editable assumptions. Apply participation once. At 125 households, each cluster has 62.5 planning households, of which about 46.9 participate at 75%.
4. Three collectors appear able to complete a six-hour ordinary route in the 125-household base case under the assumptions below. Thursday has two collectors on ordinary collection and one assigned to separate buy-back. This remains conditional on route mapping and test results.
5. Cart and vehicle assumptions are not measured. The 60 kg/150 L standard cart can be volume-limited; a 200/220 L prototype should be compared on safe load, wheel/handle ergonomics, stability and container separation.
6. The 14-day exercise is proposed; it has not occurred. Do not represent any capacity as field-tested.

## Source limitations and corrections

Available files include earlier generated Phase 4 financial report/workbook and operational audit report/workbook. The original Phase 3 solution design and original Handcart Operations Report were not in the working folder. The supplied operational audit's 247.5 kg/day and 1,266 L/day for 150 households follow 150 × 3.3 × 0.5; those values are a whole-pilot daily estimate before applying cluster allocation and participation. Its 422 L/worker is a high scenario, not a measured load or normal route. The earlier formulas that omitted participation, divided loads twice, or used unreliable storage references have been replaced in the consolidated model.

## Reproducible calculation

Let:

- \(H\) = registered pilot households
- \(s\) = cluster share (placeholder 50%)
- \(p\) = participation
- \(g\) = ordinary waste kg per participating household/day
- \(d\) = route accumulation days (2 on most days; 3 on Monday A/Tuesday B)
- \(v\) = provisional loose-volume factor 5.114 L/kg

Then:

- Scheduled households = \(H × s\)
- Participating households per route = \(H × s × p\)
- Route mass = \(H × s × p × g × d\)
- Route loose volume = route mass × \(v\)
- Per-worker route load = route load ÷ collectors on ordinary route
- Cart trips = max(ceil(worker kg ÷ rated kg), ceil(worker litres ÷ usable litres))

For monthly operating expenses and saleable material, use total ordinary generation = \(H × p × g × 365.25/12\), rather than multiplying a route mass by an incorrectly interpreted number of route days.

## Route loads

| Pilot target / participation | Participating HH per cluster | Two-day cluster kg / L | Three-day cluster kg / L | Three-day kg / L per 3 collectors |
|---|---:|---:|---:|---:|
| 100 / 75% | 37.5 | 123.8 / 633 | 185.6 / 949 | 61.9 / 316 |
| **125 / 75%** | **46.9** | **154.7 / 791** | **232.0 / 1,187** | **77.3 / 396** |
| 150 / 75% | 56.3 | 185.6 / 949 | 278.4 / 1,424 | 92.8 / 475 |
| 150 / 90% | 67.5 | 222.8 / 1,139 | 334.1 / 1,709 | 111.4 / 570 |

The same base two-day calculation gives 51.6 kg/264 L per collector on a three-person route. On Thursday, the two ordinary-route collectors each carry approximately 77.3 kg/396 L because Cluster B has a two-day interval; the third worker does not count as ordinary route capacity while assigned to buy-back.

## Cart capacity and trips

| Cart option | Rated kg | Nominal usable L assumed | Trips for 422 L/82.5 kg historical upper-worker case | Base 125 HH / 75% three-day route, per worker | Base Thursday, per worker |
|---|---:|---:|---:|---|---|
| 60 kg / 150 L | 60 | 150 | 3 (volume-limited) | 3 trips (396 L; 2 by weight) | 3 trips |
| 60 kg / 200 L | 60 | 200 | 3 (`ceil(422/200)`) | 2 trips (396 L; 2 by weight) | 2 trips |
| 60 kg / 220 L | 60 | 220 | 2 | 2 trips | 2 trips |

The 422 L scenario is historical and not measured. At the 150-household/90% three-day peak, each of three collectors handles approximately 111 kg/570 L; estimated trips are 4 with 150 L and 3 with 200 or 220 L carts. The 150 L option therefore has materially more repeated trips at high participation.

Cart volume must be actual usable payload after compartments, liners and headspace—not catalog capacity. A prototype should be assessed for safe pushing/pulling, braking, center of gravity, loading height, turning radius, wheel/road performance, wet containment, separate streams, unloading and worker feedback. The workbook models nominal 150/200/220 L; procurement must wait for these tests.

## Six-hour route window

Planning formula per worker:

`(HH × 3.6 min + trips × (10 min unload/weigh + 2 × 0.8 km ÷ 3 km/h × 60) + 30 min delay/rest allowance) ÷ 60`

| Route | Approx HH per worker | Cart trips (150 L; 200/220 L) | Estimated time (150 L; 200/220 L) |
|---|---:|---:|---:|
| Base two-day, 3 collectors | 15.6 | 2; 2 | 2.8 h; 2.8 h |
| Base three-day, 3 collectors | 15.6 | 3; 2 | 3.5 h; 2.8 h |
| Base Thursday ordinary, 2 collectors | 23.4 | 3; 2 | 4.0 h; 3.3 h |
| 150 HH/90% three-day, 3 collectors | 22.5 | 4; 3 | 4.7 h; 4.0 h |

These are not measured route times. The estimate assumes 3.6 min per served household inclusive of local movement, 10 minutes per trip for weighing/unloading, 0.8 km one-way transfer distance, 3 km/h loaded walking speed and 30 minutes allowance. It excludes access delays, queues, sorting, additional trips for separate compartments and destination turnaround. The upper case has limited spare time; if a field route exceeds six hours, stage enrollment, redesign zone boundaries/stagger starts, or add paid capacity only with evidence.

## Vehicle bottleneck

The prior proposal of 250 kg payload / 1.5 m³ is insufficient for the base peak when applying a 25% margin. Recommended procurement target for the base case is at least **300 kg net usable payload and 1.5 m³ usable body volume** (peak 232 kg / 1.19 m³). For the 150 HH/90% three-day peak, target approximately **420 kg and 2.2 m³** or schedule safe, costed staged trips. Verify legal/net payload after body, crew and containers, not gross vehicle rating.

Wet waste must be carried sealed to the confirmed processor, bypassing RRC. Dry goes to RRC, residual to an authorized destination, and sanitary/special-care streams need separate approved containment/receivers. A single unpartitioned body may require multiple trips; sum the stream-specific loads and test time, capacity and mileage. Vehicle availability must cover six ordinary days plus Sunday. Thursday's extra buy-back tour is added to the same hired day but requires extra distance/time. Quote replacement cover, driver rest, fuel inclusion and Sunday access.

## Transfer point and RRC capacity

Base monthly ordinary waste is approximately 4.71 tonnes using the provisional 1.65 kg/HH/day and 75% participation. Under provisional 60/35/5 composition, wet is about 2.82 t/month, dry 1.65 t/month and residual 0.24 t/month. Seven days of dry material occupy approximately 1.94 m³ loose before aisle/handling space; use roughly 2.33 m³ as a preliminary footprint planning allowance. Donations and buy-back inventory are additional segregated areas and cannot be sized from current data. Wet storage at RRC is **zero**. Residual stock must have a short, controlled limit and an assured dispatch.

The common RRC is proposed in Siwalibari North and the pilot in South. No site permission, measured distance, rent, layout, utility, drainage, security, receiving-hour or dispatch arrangement is confirmed. RRC handling capacity is therefore not proven. The site inspection and 14-day flow/storage test are launch gates.

## Staffing and duty feasibility

Seven paid roles are retained: three collectors, one driver, one experienced operator, one trainee and one coordinator. Proposed duty division:

- Monday/Wednesday/Friday: Cluster A; Tuesday/Thursday/Saturday: Cluster B.
- Thursday: two collectors remain ordinary; one rotating collector handles separate buy-back. No staff member is counted twice.
- Sunday: no routine ordinary route; one rotating collector, driver/relief and coordinator run the separate buy-back/donation tour. RRC receiving only by prior arrangement.
- Give each collector one rest day weekly; rotate the Sunday worker's weekday rest and cover scheduled ordinary work with the other two only if the route-time test confirms it.
- Driver works no more than six shifts without a relief driver or contractually provided alternative. Cost one relief shift/week unless written vehicle terms include it.
- Operator and trainee are scheduled Monday–Saturday; coordinator owns planning, complaint log, monitoring, household credits, inventory records, dispatch records and Sunday supervision.

Wage figures and statutory contributions are not verified; consult local payroll/labour guidance. The modeled ₹3,000/month collector absence/relief allowance is provisional, not a substitute for legally required benefits or a demonstrated staffing plan.

## Proposed 14-day field test

Record each operating day in the workbook's 14-day sheet. Days 1–2: map routes, confirm site/receivers, calibrate scales, train on safety and establish data IDs. Days 3–14: record every collection, including Monday/Tuesday three-day loads, Thursday separate routes and Sunday buy-back/donation.

**Daily fields:** scheduled/visited/served households and misses; category kg and loose litres; rejected loads; cart ID, peak kg/L and trips; route distance, start/finish, worker allocation, handling time and delays; vehicle kg/L/trips and stream compartments; wet/dry/residual/sanitary/special receiver, acceptance and charges; RRC stock volume and time-to-dispatch; weather/access; fatigue, near misses, PPE and incidents; buy-back category, credited household amount, inventory balance, sale date, buyer payment and household payout date.

**Pass:** route completed safely within six hours; cart loads fit rated weight and usable segregated volume without overflow; actual vehicle payload and volume with margin or fully costed multi-trip plan; no wet at RRC; dry stock and aisles fit permitted site; residual/sanitary/special-care receiver acceptance is documented; no simultaneous assignment or missed rest; buy-back ledger reconciles. Any unsafe handling, unapproved disposal, unresolved destination, overloaded route or inadequate site is a fail and blocks launch.

## Decision

Retain three collectors for the 125-household pilot pending field validation. Compare 150, 200 and 220 L prototypes rather than selecting on nominal volume; 200/220 L provisionally handles the base route in two trips while 150 L requires three on the weekend peak/Thursday. Contract a vehicle sized to measured peak loads—provisionally 300 kg/1.5 m³ for base; more for 150 HH/90%—with stream segregation, Sunday availability and relief-driver terms. Do not launch until household mapping, site permission, route-time test, safe receiver acceptance, worker roster and recurring funding are evidenced.
