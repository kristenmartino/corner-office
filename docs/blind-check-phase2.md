# Blind check, Phase 2 (decks dir1, cpa1, xtm1, cbd1, pnl1, ivc1), Nov 30, 2026

Checkers: Claude Sonnet agents with no web access, each opening only the packet named. Packets were built from the built page (numbers filled), with no keys.

## First pass
- One checker opened `/tmp/cx2/<deck>.md` for all six decks (lessons, questions, cards). 66 of 66 answers equal the key (Measured against `.scratch/blind2-keys.json`). It found no question with a second defensible option.
- It recomputed every worked example (cpa1 buyback, unit returns and leverage; pnl1 legacy line, variance and cash cycle): all correct.

## Fixes after the first pass
1. **Larkfield's scale.** pnl1 gave the core unit $20.0M of budget revenue in pnl1-2 and $300.0M in pnl1-4, and cpa1 gave it $120M of NOPAT on $800M, more than the capital sim's core EBITDA of 100. Fixed: pnl1-1 and pnl1-2 now use one product line in the legacy and core units; pnl1-4's core unit has $900M of revenue (cash freed $24.7M); cpa1's core unit has $60M of NOPAT on $400M (15.0%, 13.2% after the spend). Both twins changed (`math/num/pnl1.*`, `math/num/cpa1.*`).
2. **CPA1C-05 card named five principles the lessons did not.** Opened Mauboussin and Callahan's paper (Nov 30): all five confirmed, and cpa1-2 now lists them. The paper also confirmed 1.3 times dividends, $7.5 trillion, the 1,267-deal figures (60 percent, -1.6 percent) and "more than 60 percent of CFOs" on dividends (Read).
3. **DIR1C-06 mixed a study figure with one company's.** Opened the MIT Sloan Management Review article: 28 percent is across 124 organizations; 51 and 22 percent are for a typical company in the study, the 22 percent being senior executives who report to the top team; 97 percent is one technology company. dir1-3 and the card now say so.
4. **Sources named consistently.** DIR1-05 names Teixeira, Koller and Lovallo; IVC1-02 names Hsieh, Koller and Rajan.
5. **Stems.** CBD1-06 now says combined roles are "still the norm" (the false premise is the director's); CBD1-07 says the board meets seven or eight times a year; CPA1-10 says "on average"; XTM1-07 option B grammar fixed.
6. **Jargon glossed.** Say on pay (ivc1-1, cbd1-4), tabletop exercise (ivc1-3), RACI, RAPID and DARE (xtm1-3); "HR" written as human resources (pnl1-1).
7. **Wording.** pnl1-2 "In their place" and ivc1-4's implied comparison reworded.

## Recheck
- A second checker opened `/tmp/cx2re/recheck.md` (the 11 changed questions, their lessons and the two changed cards). 11 of 11 equal the key (`.scratch/blind2-key2.json`). All numbers recomputed correct.
- Its flags, fixed: pnl1-4 now states the 365-day year; two caveats that defined by negation (pnl1-4, ivc1-1) reworded.

## Left for Kristen
- pnl1 states the cash conversion cycle and the price and volume variances in words; the rules put metric formulas in Dry Run and management accounting in Going Concern (linked).
- cpa1's worked paragraphs are tagged Computed (math/num/cpa1), as the build allows.
- xtm1-1 overlaps fnd1-4 on assessing the team; cbd1-2 links Due Diligence crc1-2, a loose fit.
