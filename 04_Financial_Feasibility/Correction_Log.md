# Swachh Seva Phase 4 — Final Correction Log

**Source workbook:** `Swachh_Seva_Phase4_Consolidated_Model_Corrected.xlsx`  
SHA-256 `6D178E2B84C2D50C5346F47D5446292CCE2A38C14E5D1FEBEA415625F5AD3A11`  
**Revised workbook:** `Swachh_Seva_Phase4_Final_Corrected.xlsx`  
SHA-256 `E5D61483EFA4AB68EB6768E32BC59502DEFB269EDFDAE0E1A959B8846B75F1C3`

This log records every stored-content change made in this revision. It replaces the earlier 766-cell log as the authoritative change record for the final workbook. No financial assumption, price, quantity or funding figure was changed: every change is a formula correction, a label/definition fix, a new check, or a new disclosure line.

## 0. Scope definitions

| Category | Definition | Count |
|---|---|---:|
| Formula changed | A cell whose stored formula string changed | 63 |
| Constant / label changed | A cell whose stored literal (text or number) changed | 23 |
| Newly populated | A cell that was empty in the source and has content in the revised file | 73 |
| Cached-value-only | Formula unchanged, recalculated result changed | 1 |
| Removed | A cell that had content and is now empty | 0 |
| **Total stored-content changes** | Formula + constant + new + cached-only | **160** |

Cached-value-only changes are **not** formula changes. They arise only where a corrected upstream formula changes a downstream result, or where a formula that previously had no stored result was recalculated.

## 1. Formula changes

| # | Sheet | Cell | Old formula | New formula | Old value | New value | Reason |
|---:|---|---|---|---|---:|---:|---|
| 1 | `Scenarios` | `O2` | `=CAPEX!D16` | `=CAPEX!D16+CAPEX!D20` | 568,920 | 568,920 | Lean CAPEX = essential CAPEX + explicit lean adjustment CAPEX!D20 (default 0); differentiation documented (audit item 4). |
| 2 | `Scenarios` | `P2` | `=((3*Inputs!$B$42+Inputs!$B$41+Inputs!$B$43+Inputs!$B$44+Inputs!$B$45)*(1+F2)*(1+Inputs!$B$46)+7*Inputs!$B$13*G2+((6*H2+2*I2)*Inputs!$B$13/Inputs!$B$38)*J2+Inputs!$B$13*Inputs!$B$40+Inputs!$B$59+Inputs!$B$60+K2+Inputs!$B$52+Inputs!$B$53+Inputs!$B$54+Inputs!$B$55+Inputs!$B$56+Inputs!$B$57+B2*C2*D2*Inputs!$B$18*(Inputs!$B$21+Inputs!$B$23)*L2+M2+N2+Inputs!$B$58+Inputs!$B$80)*(1+Inputs!$B$61)` | `=((AA2*Inputs!$B$42+Inputs!$B$41+Inputs!$B$43+Inputs!$B$44+Inputs!$B$45)*(1+F2)*(1+Inputs!$B$46)+AB2*Inputs!$B$13*G2+((AC2*H2+AD2*I2)*Inputs!$B$13/Inputs!$B$38)*J2+Inputs!$B$13*Inputs!$B$40+Inputs!$B$59+Inputs!$B$60+K2+Inputs!$B$52+Inputs!$B$53+Inputs!$B$54+Inputs!$B$55+Inputs!$B$56+Inputs!$B$57+B2*C2*D2*Inputs!$B$18*(Inputs!$B$21*L2+Inputs!$B$23*AE2)+M2+N2+Inputs!$B$58+Inputs!$B$80)*(1+Inputs!$B$61)` | 258,500.53 | 258,500.53 | Hardcoded staff/vehicle/route values and combined wet/residual rate replaced by scenario input cells (audit item 6). |
| 3 | `Scenarios` | `P3` | `=((3*Inputs!$B$42+Inputs!$B$41+Inputs!$B$43+Inputs!$B$44+Inputs!$B$45)*(1+F3)*(1+Inputs!$B$46)+7*Inputs!$B$13*G3+((6*H3+2*I3)*Inputs!$B$13/Inputs!$B$38)*J3+Inputs!$B$13*Inputs!$B$40+Inputs!$B$59+Inputs!$B$60+K3+Inputs!$B$52+Inputs!$B$53+Inputs!$B$54+Inputs!$B$55+Inputs!$B$56+Inputs!$B$57+B3*C3*D3*Inputs!$B$18*(Inputs!$B$21+Inputs!$B$23)*L3+M3+N3+Inputs!$B$58+Inputs!$B$80)*(1+Inputs!$B$61)` | `=((AA3*Inputs!$B$42+Inputs!$B$41+Inputs!$B$43+Inputs!$B$44+Inputs!$B$45)*(1+F3)*(1+Inputs!$B$46)+AB3*Inputs!$B$13*G3+((AC3*H3+AD3*I3)*Inputs!$B$13/Inputs!$B$38)*J3+Inputs!$B$13*Inputs!$B$40+Inputs!$B$59+Inputs!$B$60+K3+Inputs!$B$52+Inputs!$B$53+Inputs!$B$54+Inputs!$B$55+Inputs!$B$56+Inputs!$B$57+B3*C3*D3*Inputs!$B$18*(Inputs!$B$21*L3+Inputs!$B$23*AE3)+M3+N3+Inputs!$B$58+Inputs!$B$80)*(1+Inputs!$B$61)` | 292,734.55 | 292,734.55 | Hardcoded staff/vehicle/route values and combined wet/residual rate replaced by scenario input cells (audit item 6). |
| 4 | `Scenarios` | `P4` | `=((3*Inputs!$B$42+Inputs!$B$41+Inputs!$B$43+Inputs!$B$44+Inputs!$B$45)*(1+F4)*(1+Inputs!$B$46)+7*Inputs!$B$13*G4+((6*H4+2*I4)*Inputs!$B$13/Inputs!$B$38)*J4+Inputs!$B$13*Inputs!$B$40+Inputs!$B$59+Inputs!$B$60+K4+Inputs!$B$52+Inputs!$B$53+Inputs!$B$54+Inputs!$B$55+Inputs!$B$56+Inputs!$B$57+B4*C4*D4*Inputs!$B$18*(Inputs!$B$21+Inputs!$B$23)*L4+M4+N4+Inputs!$B$58+Inputs!$B$80)*(1+Inputs!$B$61)` | `=((AA4*Inputs!$B$42+Inputs!$B$41+Inputs!$B$43+Inputs!$B$44+Inputs!$B$45)*(1+F4)*(1+Inputs!$B$46)+AB4*Inputs!$B$13*G4+((AC4*H4+AD4*I4)*Inputs!$B$13/Inputs!$B$38)*J4+Inputs!$B$13*Inputs!$B$40+Inputs!$B$59+Inputs!$B$60+K4+Inputs!$B$52+Inputs!$B$53+Inputs!$B$54+Inputs!$B$55+Inputs!$B$56+Inputs!$B$57+B4*C4*D4*Inputs!$B$18*(Inputs!$B$21*L4+Inputs!$B$23*AE4)+M4+N4+Inputs!$B$58+Inputs!$B$80)*(1+Inputs!$B$61)` | 389,793.71 | 389,793.71 | Hardcoded staff/vehicle/route values and combined wet/residual rate replaced by scenario input cells (audit item 6). |
| 5 | `Cash Flow` | `F2` | `=0` | `=IF($A2>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 0 | 0 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 6 | `Cash Flow` | `F3` | `=0` | `=IF($A3>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 0 | 0 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 7 | `Cash Flow` | `F4` | `=Revenue!C3` | `=IF($A4>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 8 | `Cash Flow` | `F5` | `=Revenue!C3` | `=IF($A5>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 9 | `Cash Flow` | `F6` | `=Revenue!C3` | `=IF($A6>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 10 | `Cash Flow` | `F7` | `=Revenue!C3` | `=IF($A7>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 11 | `Cash Flow` | `F8` | `=Revenue!C3` | `=IF($A8>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 12 | `Cash Flow` | `F9` | `=Revenue!C3` | `=IF($A9>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 13 | `Cash Flow` | `F10` | `=Revenue!C3` | `=IF($A10>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 14 | `Cash Flow` | `F11` | `=Revenue!C3` | `=IF($A11>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 15 | `Cash Flow` | `F12` | `=Revenue!C3` | `=IF($A12>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 16 | `Cash Flow` | `F13` | `=Revenue!C3` | `=IF($A13>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Revenue!C3,0)` | 2,375 | 2,375 | Buyer receipt lag now derived from Inputs!B72 (holding) + B73 (payment) = 60 days -> 2 months; values unchanged (audit item 5). |
| 17 | `Cash Flow` | `J3` | `=D3-E3` | `=J2+D3-E3` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 18 | `Cash Flow` | `J4` | `=D4-E4` | `=J3+D4-E4` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 19 | `Cash Flow` | `J5` | `=D5-E5` | `=J4+D5-E5` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 20 | `Cash Flow` | `J6` | `=D6-E6` | `=J5+D6-E6` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 21 | `Cash Flow` | `J7` | `=D7-E7` | `=J6+D7-E7` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 22 | `Cash Flow` | `J8` | `=D8-E8` | `=J7+D8-E8` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 23 | `Cash Flow` | `J9` | `=D9-E9` | `=J8+D9-E9` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 24 | `Cash Flow` | `J10` | `=D10-E10` | `=J9+D10-E10` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 25 | `Cash Flow` | `J11` | `=D11-E11` | `=J10+D11-E11` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 26 | `Cash Flow` | `J12` | `=D12-E12` | `=J11+D12-E12` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 27 | `Cash Flow` | `J13` | `=D13-E13` | `=J12+D13-E13` | 0 | 1,925 | Payable carry-forward: closing = prior closing + credits - settlements (audit item 1). |
| 28 | `Scenario Cash Flow` | `G2` | `=0` | `=IF($B2>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 0 | 0 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 29 | `Scenario Cash Flow` | `G3` | `=0` | `=IF($B3>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 0 | 0 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 30 | `Scenario Cash Flow` | `G4` | `=Scenarios!S2` | `=IF($B4>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 31 | `Scenario Cash Flow` | `G5` | `=Scenarios!S2` | `=IF($B5>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 32 | `Scenario Cash Flow` | `G6` | `=Scenarios!S2` | `=IF($B6>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 33 | `Scenario Cash Flow` | `G7` | `=Scenarios!S2` | `=IF($B7>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 34 | `Scenario Cash Flow` | `G8` | `=Scenarios!S2` | `=IF($B8>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 35 | `Scenario Cash Flow` | `G9` | `=Scenarios!S2` | `=IF($B9>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 36 | `Scenario Cash Flow` | `G10` | `=Scenarios!S2` | `=IF($B10>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 37 | `Scenario Cash Flow` | `G11` | `=Scenarios!S2` | `=IF($B11>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 38 | `Scenario Cash Flow` | `G12` | `=Scenarios!S2` | `=IF($B12>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 39 | `Scenario Cash Flow` | `G13` | `=Scenarios!S2` | `=IF($B13>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S2,0)` | 1,187.50 | 1,187.50 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 40 | `Scenario Cash Flow` | `G14` | `=0` | `=IF($B14>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 0 | 0 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 41 | `Scenario Cash Flow` | `G15` | `=0` | `=IF($B15>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 0 | 0 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 42 | `Scenario Cash Flow` | `G16` | `=Scenarios!S3` | `=IF($B16>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 43 | `Scenario Cash Flow` | `G17` | `=Scenarios!S3` | `=IF($B17>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 44 | `Scenario Cash Flow` | `G18` | `=Scenarios!S3` | `=IF($B18>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 45 | `Scenario Cash Flow` | `G19` | `=Scenarios!S3` | `=IF($B19>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 46 | `Scenario Cash Flow` | `G20` | `=Scenarios!S3` | `=IF($B20>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 47 | `Scenario Cash Flow` | `G21` | `=Scenarios!S3` | `=IF($B21>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 48 | `Scenario Cash Flow` | `G22` | `=Scenarios!S3` | `=IF($B22>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 49 | `Scenario Cash Flow` | `G23` | `=Scenarios!S3` | `=IF($B23>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 50 | `Scenario Cash Flow` | `G24` | `=Scenarios!S3` | `=IF($B24>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 51 | `Scenario Cash Flow` | `G25` | `=Scenarios!S3` | `=IF($B25>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S3,0)` | 2,375 | 2,375 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 52 | `Scenario Cash Flow` | `G26` | `=0` | `=IF($B26>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 0 | 0 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 53 | `Scenario Cash Flow` | `G27` | `=0` | `=IF($B27>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 0 | 0 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 54 | `Scenario Cash Flow` | `G28` | `=Scenarios!S4` | `=IF($B28>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 55 | `Scenario Cash Flow` | `G29` | `=Scenarios!S4` | `=IF($B29>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 56 | `Scenario Cash Flow` | `G30` | `=Scenarios!S4` | `=IF($B30>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 57 | `Scenario Cash Flow` | `G31` | `=Scenarios!S4` | `=IF($B31>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 58 | `Scenario Cash Flow` | `G32` | `=Scenarios!S4` | `=IF($B32>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 59 | `Scenario Cash Flow` | `G33` | `=Scenarios!S4` | `=IF($B33>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 60 | `Scenario Cash Flow` | `G34` | `=Scenarios!S4` | `=IF($B34>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 61 | `Scenario Cash Flow` | `G35` | `=Scenarios!S4` | `=IF($B35>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 62 | `Scenario Cash Flow` | `G36` | `=Scenarios!S4` | `=IF($B36>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |
| 63 | `Scenario Cash Flow` | `G37` | `=Scenarios!S4` | `=IF($B37>ROUNDUP((Inputs!$B$72+Inputs!$B$73)/Inputs!$B$18,0),Scenarios!S4,0)` | 4,275 | 4,275 | Buyer lag now input-driven; values unchanged (audit item 5). |

## 2. Constant and label changes

| # | Sheet | Cell | Old value | New value | Reason |
|---:|---|---|---|---|---|
| 1 | `Revenue` | `A5` | Total earned revenue | Total gross sales (ordinary + buy-back resale) | Gross basis label; gap is net of the 150 buy-back contribution (audit item 3). |
| 2 | `Revenue` | `D5` | Gross sales. | Gross basis only. Not comparable with the funding gap in row 9; see memo rows 12-14. | Gross basis label; gap is net of the 150 buy-back contribution (audit item 3). |
| 3 | `Scenarios` | `L1` | Wet/resid rate | Wet rate INR/kg | Column repurposed to wet rate; L2:L3 link to Inputs!B47; L4 preserves the higher-case 15 override (audit item 6). |
| 4 | `Scenarios` | `L2` | 8 | =Inputs!$B$47 | Column repurposed to wet rate; L2:L3 link to Inputs!B47; L4 preserves the higher-case 15 override (audit item 6). |
| 5 | `Scenarios` | `L3` | 8 | =Inputs!$B$47 | Column repurposed to wet rate; L2:L3 link to Inputs!B47; L4 preserves the higher-case 15 override (audit item 6). |
| 6 | `Funding summary` | `A6` | Earned gross revenue | Gross sales (ordinary + buy-back resale) | Gross/net revenue basis clarified (audit item 3). |
| 7 | `Funding summary` | `A10` | First-year cash requirement | First-year cash requirement (months 1-12, cash-paid basis) | Definition clarified: months 1-12 cash-paid, gross of opening cash and funding, excludes month-13 settlement (audit items 2 and 7). |
| 8 | `Funding summary` | `A14` | Year-end closing available cash balance | Net position after entered opening cash and funding (negative = unfunded) | Label now matches the calculation: net position, negative = unfunded (audit item 2). |
| 9 | `Funding summary` | `D6` | No unconfirmed grants/donations/compost. | Gross basis. Not comparable with the monthly gap in row 7, which nets only the buy-back contribution (INR 150). | Gross/net revenue basis clarified (audit item 3). |
| 10 | `Funding summary` | `D10` | Setup + refundable deposit + buy-back float + first-year cash-flow net need after receipt/settlement timing. | Setup + refundable deposit + buy-back float + months 1-12 net cash need. Gross of opening cash and entered funding; net position in row 14. Excludes the month-12 household payable settled in month 13 (row 17). | Definition clarified: months 1-12 cash-paid, gross of opening cash and funding, excludes month-13 settlement (audit items 2 and 7). |
| 11 | `Funding summary` | `D11` | Setup + refundable deposit + float + first six months' cash flow; written path required for months 7–12. | Setup + deposit + float + first six months' cash flow. Gross of opening cash and funding. The month-7 settlement of month-6 credits is inside the 12-month figure. | Definition clarified: months 1-12 cash-paid, gross of opening cash and funding, excludes month-13 settlement (audit items 2 and 7). |
| 12 | `Cash Flow` | `K2` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 13 | `Cash Flow` | `K3` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 14 | `Cash Flow` | `K4` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 15 | `Cash Flow` | `K5` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 16 | `Cash Flow` | `K6` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 17 | `Cash Flow` | `K7` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 18 | `Cash Flow` | `K8` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 19 | `Cash Flow` | `K9` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 20 | `Cash Flow` | `K10` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 21 | `Cash Flow` | `K11` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 22 | `Cash Flow` | `K12` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |
| 23 | `Cash Flow` | `K13` | Household account credited at acceptance; payment due by 5th next month; buyer receipt modeled with 2-month lag. | Household account credited at acceptance; payment due by the 5th of the following month. Buyer receipt lag = holding (Inputs!B72) + buyer payment lag (Inputs!B73) = 60 days, rounded up to 2 months. | Note updated to document the derived buyer lag (audit item 5). |

## 3. Newly populated cells

| # | Sheet | Cell | Content (formula or text) | Result | Reason |
|---:|---|---|---|---:|---|
| 1 | `CAPEX` | `A20` | Lean-scenario CAPEX adjustment (unverified; enter approved reduction as negative) | Lean-scenario CAPEX adjustment (unverified; enter approved reduction as negative) | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 2 | `CAPEX` | `B20` | 1 | 1 | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 3 | `CAPEX` | `C20` | 0 | 0 | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 4 | `CAPEX` | `D20` | =B20*C20 | 0 | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 5 | `CAPEX` | `E20` | Unverified scenario assumption | Unverified scenario assumption | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 6 | `CAPEX` | `F20` | None | None | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 7 | `CAPEX` | `G20` | Lean | Lean | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 8 | `CAPEX` | `H20` | No approved lean asset list exists. Prior INR 559,020 implied an unexplained INR 9,900 reduction and is not restored. Enter only a quoted, approved reduction. | No approved lean asset list exists. Prior INR 559,020 implied an unexplained INR 9,900 reduction and is not restored. Enter only a quoted, approved reduction. | New lean CAPEX adjustment line, default 0, flagged unverified (audit item 4). |
| 9 | `Revenue` | `A12` | Memo: gross sales less buy-back payouts and handling | Memo: gross sales less buy-back payouts and handling | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 10 | `Revenue` | `A13` | Memo: monthly gap recomputed on the net basis | Memo: monthly gap recomputed on the net basis | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 11 | `Revenue` | `A14` | Check: net-basis gap equals row 9 (should be 0) | Check: net-basis gap equals row 9 (should be 0) | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 12 | `Revenue` | `B12` | =C5-C6-C7 | 8,389.53 | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 13 | `Revenue` | `B13` | ='Monthly OPEX'!C28-B12 | 284,345.02 | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 14 | `Revenue` | `B14` | =ROUND(B13-B9,2) | 0 | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 15 | `Revenue` | `C12` | =B12 | 8,389.53 | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 16 | `Revenue` | `C13` | =B13 | 284,345.02 | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 17 | `Revenue` | `C14` | =IF(ABS(B14)<0.005,"OK","CHECK") | OK | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 18 | `Revenue` | `D12` | Ordinary sales + net buy-back contribution. | Ordinary sales + net buy-back contribution. | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 19 | `Revenue` | `D13` | Equals row 9; the INR 2,225 difference is presentation only. | Equals row 9; the INR 2,225 difference is presentation only. | New net-basis memo and proof that the monthly gap is unchanged (audit item 3). |
| 20 | `Scenarios` | `A6` | Notes | Notes | Note documenting lean CAPEX basis and scenario input structure (audit items 4 and 6). |
| 21 | `Scenarios` | `A7` | Lean CAPEX is set equal to essential CAPEX plus the explicit lean adjustment in CAPEX!D20 (default 0). No CAPEX component is throughput-variable at 100 HH with 3 collectors, so the prior INR 559,020 hardcode implied an unexplained INR 9,900 reduction and is not restored. Treat lean CAPEX as unverified until a lean asset list is approved. | Lean CAPEX is set equal to essential CAPEX plus the explicit lean adjustment in CAPEX!D20 (default 0). No CAPEX component is throughput-variable at 100 HH with 3 collectors, so the prior INR 559,020 hardcode implied an unexplained INR 9,900 reduction and is not restored. Treat lean CAPEX as unverified until a lean asset list is approved. | Note documenting lean CAPEX basis and scenario input structure (audit items 4 and 6). |
| 22 | `Scenarios` | `A8` | Collectors, vehicle days, route days, buy-back events, wet rate and residual rate are scenario inputs (columns AA-AE, L). They default to Inputs!B32/B16/B14/B15/B47/B48 and can be overridden per scenario. | Collectors, vehicle days, route days, buy-back events, wet rate and residual rate are scenario inputs (columns AA-AE, L). They default to Inputs!B32/B16/B14/B15/B47/B48 and can be overridden per scenario. | Note documenting lean CAPEX basis and scenario input structure (audit items 4 and 6). |
| 23 | `Scenarios` | `A9` | OPEX, sales and buy-back columns are scenario-parameterised implementations of the same formulas as Monthly OPEX, Revenue and Buy-back. The base row is reconciled to the main model in A12:C16. | OPEX, sales and buy-back columns are scenario-parameterised implementations of the same formulas as Monthly OPEX, Revenue and Buy-back. The base row is reconciled to the main model in A12:C16. | Note documenting lean CAPEX basis and scenario input structure (audit items 4 and 6). |
| 24 | `Scenarios` | `A12` | Reconciliation to main model (base row 3) | Reconciliation to main model (base row 3) | New reconciliation check: base scenario row vs main model (audit item 6). |
| 25 | `Scenarios` | `A13` | Monthly OPEX: base scenario - Monthly OPEX!C28 | Monthly OPEX: base scenario - Monthly OPEX!C28 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 26 | `Scenarios` | `A14` | Monthly gap: base scenario - Revenue!C9 | Monthly gap: base scenario - Revenue!C9 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 27 | `Scenarios` | `A15` | Year-1 cash: base scenario - Funding summary!B10 | Year-1 cash: base scenario - Funding summary!B10 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 28 | `Scenarios` | `A16` | Six-month cash: base scenario - Funding summary!B11 | Six-month cash: base scenario - Funding summary!B11 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 29 | `Scenarios` | `B13` | =ROUND(P3-'Monthly OPEX'!C28,2) | 0 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 30 | `Scenarios` | `B14` | =ROUND(U3-Revenue!C9,2) | 0 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 31 | `Scenarios` | `B15` | =ROUND(Y3-'Funding summary'!B10,2) | 0 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 32 | `Scenarios` | `B16` | =ROUND(Z3-'Funding summary'!B11,2) | 0 | New reconciliation check: base scenario row vs main model (audit item 6). |
| 33 | `Scenarios` | `C13` | =IF(ABS(B13)<0.005,"OK","CHECK") | OK | New reconciliation check: base scenario row vs main model (audit item 6). |
| 34 | `Scenarios` | `C14` | =IF(ABS(B14)<0.005,"OK","CHECK") | OK | New reconciliation check: base scenario row vs main model (audit item 6). |
| 35 | `Scenarios` | `C15` | =IF(ABS(B15)<0.005,"OK","CHECK") | OK | New reconciliation check: base scenario row vs main model (audit item 6). |
| 36 | `Scenarios` | `C16` | =IF(ABS(B16)<0.005,"OK","CHECK") | OK | New reconciliation check: base scenario row vs main model (audit item 6). |
| 37 | `Scenarios` | `AA1` | Collectors (persons) | Collectors (persons) | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 38 | `Scenarios` | `AA2` | =Inputs!$B$32 | 3 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 39 | `Scenarios` | `AA3` | =Inputs!$B$32 | 3 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 40 | `Scenarios` | `AA4` | =Inputs!$B$32 | 3 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 41 | `Scenarios` | `AB1` | Vehicle days/week | Vehicle days/week | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 42 | `Scenarios` | `AB2` | =Inputs!$B$16 | 7 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 43 | `Scenarios` | `AB3` | =Inputs!$B$16 | 7 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 44 | `Scenarios` | `AB4` | =Inputs!$B$16 | 7 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 45 | `Scenarios` | `AC1` | Ordinary days/week | Ordinary days/week | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 46 | `Scenarios` | `AC2` | =Inputs!$B$14 | 6 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 47 | `Scenarios` | `AC3` | =Inputs!$B$14 | 6 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 48 | `Scenarios` | `AC4` | =Inputs!$B$14 | 6 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 49 | `Scenarios` | `AD1` | BB events/week | BB events/week | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 50 | `Scenarios` | `AD2` | =Inputs!$B$15 | 2 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 51 | `Scenarios` | `AD3` | =Inputs!$B$15 | 2 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 52 | `Scenarios` | `AD4` | =Inputs!$B$15 | 2 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 53 | `Scenarios` | `AE1` | Residual rate INR/kg | Residual rate INR/kg | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 54 | `Scenarios` | `AE2` | =Inputs!$B$48 | 8 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 55 | `Scenarios` | `AE3` | =Inputs!$B$48 | 8 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 56 | `Scenarios` | `AE4` | =L4 | 15 | New scenario input column replacing a hardcoded value or the combined wet/residual rate (audit item 6). |
| 57 | `Funding summary` | `A15` | Check: closing cash = opening + funding - requirement (should be 0) | Check: closing cash = opening + funding - requirement (should be 0) | New check: closing cash = opening + funding - requirement. |
| 58 | `Funding summary` | `A17` | Household payable at end of month 12 (settled in month 13) | Household payable at end of month 12 (settled in month 13) | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 59 | `Funding summary` | `A18` | Total funding required to meet all obligations through month 13 | Total funding required to meet all obligations through month 13 | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 60 | `Funding summary` | `A19` | Check: month-13 settlement counted once (should be 0) | Check: month-13 settlement counted once (should be 0) | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 61 | `Funding summary` | `B15` | =ROUND(B12+B13-B10-B14,2) | 0 | New check: closing cash = opening + funding - requirement. |
| 62 | `Funding summary` | `B17` | ='Cash Flow'!J14 | 1,925 | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 63 | `Funding summary` | `B18` | =B10+B17 | 4,033,049.78 | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 64 | `Funding summary` | `B19` | =ROUND(B18-B10-B17,2) | 0 | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 65 | `Funding summary` | `C15` | =IF(ABS(B15)<0.005,"OK","CHECK") | OK | New check: closing cash = opening + funding - requirement. |
| 66 | `Funding summary` | `C17` | =B17 | 1,925 | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 67 | `Funding summary` | `C18` | =B18 | 4,033,049.78 | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 68 | `Funding summary` | `C19` | =IF(ABS(B19)<0.005,"OK","CHECK") | OK | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 69 | `Funding summary` | `D17` | Accrued household credits from month 12, paid by the 5th of month 13. Not included in B10. | Accrued household credits from month 12, paid by the 5th of month 13. Not included in B10. | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 70 | `Funding summary` | `D18` | First-year cash requirement plus the month-13 settlement. | First-year cash requirement plus the month-13 settlement. | New month-13 settlement disclosure, total obligations and single-count check (audit item 7). |
| 71 | `Cash Flow` | `A16` | Check: closing payable equals accrued less settled (should be 0) | Check: closing payable equals accrued less settled (should be 0) | New check: closing payable equals accrued less settled. |
| 72 | `Cash Flow` | `B16` | =ROUND(J14-(D14-E14),2) | 0 | New check: closing payable equals accrued less settled. |
| 73 | `Cash Flow` | `C16` | =IF(ABS(B16)<0.005,"OK","CHECK") | OK | New check: closing payable equals accrued less settled. |

## 4. Cached-value-only changes

| # | Sheet | Cell | Formula (unchanged) | Old result | New result | Explanation |
|---:|---|---|---|---:|---:|---|
| 1 | `Cash Flow` | `J14` | `=J13` | 0 | 1,925 | Downstream result of the corrected J13 carry-forward. |

No other cell changed its cached result. The revision is value-neutral: every headline figure in the source workbook is reproduced exactly in the revised workbook.

## 5. Reconciliation with the previous 766-cell log

The earlier log recorded 766 cells: 211 changed existing cells plus 555 non-empty cells in the new `Scenario Cash Flow` sheet. The independent audit established that those 766 rows correctly captured every formula and literal change, and separately identified 591 pre-existing formula cells that received cached results without any formula change.

| Item | Count | Treatment in this log |
|---|---:|---|
| Earlier log: changed existing cells | 211 | Superseded; the cells that changed again in this revision appear in Sections 1-3 |
| Earlier log: new `Scenario Cash Flow` cells | 555 | Unchanged in this revision except column G (Section 1) |
| Cached-value-only cells identified by the audit | 591 | Out of scope by definition (no formula or literal change); not re-logged |
| Changes made in this revision | 160 | Sections 1-4 |

## 6. Deliberate non-changes

| Item | Decision | Why |
|---|---|---|
| `Scenarios!Q2:V4` remain parameterised re-implementations of the Revenue/Buy-back formulas | Retained, with reconciliation checks added | These columns must vary by scenario inputs (households, participation, kg/HH/day). Linking them to `Revenue` would destroy the scenario differentiation. The base row is now checked against the main model in `Scenarios!B13:B16`. |
| `Funding summary!B10` remains gross of opening cash and funding | Retained, with explicit label and net-position row | The gross requirement and the net position are both meaningful; mixing them was the defect. `B10` is now labelled, `B14` is labelled as the net position, and `B15` proves the identity. |
| Buyer receipt lag remains two months | Retained, now derived from `Inputs!B72` + `B73` | Holding (30 days) plus buyer payment (30 days) equals 60 days. The input is now live, so changing it changes the schedule. |
| Lean CAPEX equals essential CAPEX | Retained with an explicit zero adjustment line | No CAPEX component is throughput-variable at 100 HH with 3 collectors. The prior INR 559,020 hardcode implied an unexplained INR 9,900 reduction and was not restored. `CAPEX!C20` is the only place to enter an approved lean reduction. |
| Prior 591 cached-value-only cells | Not re-logged | They are not formula or literal changes; the earlier audit already quantified them. |

## 7. Verification of the log

The log was generated by a cell-by-cell comparison of the source and revised workbooks (formula strings and stored values), not from a manual list. Every row above is reproducible from the two files. The revised workbook was recalculated in Excel (`CalculateFullRebuild`) before the comparison, so all cached results are current.
