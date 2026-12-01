# Blind check, Phase 3b (decks tfo1, vcp1, ctf1, trn1, xto1; sim CXN-2), Nov 30, 2026

Checkers: Claude Sonnet agents with no web access, each opening only the packet named. Packets were built from the built page (numbers filled), with no keys.

## Decks, first pass
- One checker opened `/tmp/cx3b/<deck>.md` for all five decks. 54 of 54 answers equal the key (Measured against `.scratch/blind3b-keys.json`).
- It recomputed every worked example (stage-gate pipeline, baselines, the planned/booked/realized walk, leakage, spans and layers, plant payback, savings kept, the 13-week cash view): all correct.

## Sim CXN-2: reproduced from the briefing
- A checker opened only `/tmp/cx3b/sim.md` (the briefing and the data) and wrote its own script. Its one-off costs by year, cap checks, quarter-8 realized run rates and values equal the engine for seven plans: best, booked, noRescope, none, all, late and keepShared (Measured against `.scratch/blind3b-sim.json`). Its count of plans within both caps (21,080) and the stop-everything value (−3.29) also match.
- It listed where it had to guess. Each guess matched the engine; the briefing now states them: rescoping halves the leakage rate and keeps delivery and the ramp's calendar; a restored initiative's ramp runs one quarter behind and the restore fee counts in year 2; a stop keeps half the run rate of the quarter you stop in, at the scope in force then; reports show run rates.

## Deck fixes after the first pass (applied by a helper; sources reopened where noted)
1. tfo1-1: value lost given as shares of the total (McKinsey 2021 reopened); 20 percent after implementation is part of the 55.
2. tfo1-5 and xto1-4: "doubles", the 2022 source's word.
3. Stems: TFO1-11, CTF1-03, TRN1-11, XTO1-06; CTF1-01 option and stem.
4. vcp1-3: BCG's 10 to 20 percent "reduce realized P&L savings" (reopened), read here as the share of expected savings that never reaches the P&L (Inferred).
5. tfo1-4: L4 counted as booked value, as vcp1-2 defines it and CXN-2 uses it.
6. ctf1-1: the CEO sets the overall target; line owners hold the individual targets.
7. ctf1-2: span bands (the source's own overlap at 15 noted); layers stay at five in the example.
8. trn1-4: chapter 11 class votes count only claims of creditors that vote (11 U.S.C. section 1126 on GovInfo, opened; new source trn1k).
9. Cards TFO1C-02, -07, -09, VCP1C-06, CTF1C-01, -03, TRN1C-07, -09, XTO1C-06 aligned with their lessons.
10. Jargon glossed: EBITDA, run rate, covenant, debtor in possession, impaired class, super-priority, stalking-horse bid, executory contracts.

## Recheck
- A second checker opened `/tmp/cx3bre/recheck.md` (9 changed or flagged questions, their lessons and nine changed cards). 9 of 9 equal the key (`.scratch/blind3b-key2.json`). All numbers recomputed correct.
- Its flags, fixed: the WARN Act sentence in ctf1-2 overstated the mass-layoff trigger; it now gives the regulation's definition (at least 50 full-time employees who are at least 33 percent of the site, or 500 or more), Read on eCFR 20 CFR 639.3 (new source ctf1l); CTF1-01's stem now asks what zero-based budgeting does; XTO1-06 option A no longer claims "more contact"; "flexed baseline", "factor costs" and "13-week view" glossed or pointed to their lesson.

## Left for Kristen
- xto1's Inferred guidance (when to create the chair, the board page, the 90-day sequence, the handback list); XTO1-03 is keyed to the Inferred test.
- vcp1-2's mapping of planned, booked and realized to the stage gates is this app's convention (Inferred), shared with CXN-2.
- CXN-2's numbers are invented assumptions; the next-best plans score 99.7 (a restore fee close to two quarters of savings).
- The 1997-era and statute sources in trn1 and ctf1 are not legal advice.
