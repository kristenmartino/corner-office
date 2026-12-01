# Blind check, Phase 1 (decks fnd1 and stp1, capital allocation sim CXN-1), Nov 30, 2026

Checkers: Claude Sonnet agents with no web access, each opening only the packet named.

## Decks
- **First pass.** One checker opened `/tmp/cx1_fnd1.md` and `/tmp/cx1_stp1.md` (lessons, questions, cards). 24 of 24 answers equal the key (Measured against `.scratch/blind1/key.json`). No question had a second defensible option.
- **Recheck.** A second checker answered the five questions changed after the fixes (`/tmp/cx1_re.md`). 5 of 5 equal the key (`key2.json`).
- **fnd1 fixes:**
  - **Transition situations.** The STARS lists are now given source by source: four in the 2003 interview, six stages in IMD's 2014 article, five in IMD's summary of the 10th-anniversary edition. The 2003 book itself was not opened.
  - **Rewordings.** FND1-06 is reworded to the source's advice (care whom to heed, partisan agendas). FND1-07's early-win example is stated in the lesson (Inferred). FND1-10's fix is stated in the lesson (Inferred).
  - **Positive phrasing.** The "neither too general nor too specific" line is rewritten positively.
  - **McKinsey 2016.** Re-checked on the page. The sample is CEOs who left S&P 500 companies, 2004–2014. A reshuffle means more than 50% turnover of direct reports within two years.
  - **Russell Reynolds 2025.** Re-checked on the page. 7.1 years is average global CEO tenure. The 79% is the rise in the share of CEOs leaving within 30–36 months.
- **stp1 fixes:**
  - **STP1-04.** Lesson 2 now says what a correlation near 1 means (Inferred).
  - **STP1-06.** The stem no longer says "a year", since Atsmon gives no period. The key matches the lesson: no sample size or study years.
  - **Scenarios.** The "neither projections, predictions nor preferences" clause is dropped.
  - **Davis 2000.** The wording is corrected to what the PDF says: every strategic planning unit had to show robustness against the global scenarios.
  - **re:Work.** The wording is corrected: organizational OKRs are shared and graded quarterly and yearly. Key-result counts are given per source (re:Work about three; What Matters three to five).
  - Every other figure was re-opened and confirmed by the drafting helper.

## Sim CXN-1
- **The checker's own model.** A separate checker read only the briefing and lesson (`/tmp/cx1_sim.md`). It wrote its own Python: exact fractions, plus a float brute force over all 629,856 plans.
- **What it reproduced:**
  - doing nothing: $888.6M;
  - the best plan: $1,401.0M, the unique best, with year-end ratios 1.92, 2.96 and 2.37;
  - 226,449 plans within the limit;
  - every reference score in the lesson (63.2, 70.0, 68.8, 94.4, 96.7, 98.9, 96.3, 96.8, 89.3; year-1 purchase 1,416.7 at 3.30).
- **One disagreement.** The grow-everything plan reads 3.12 in the lesson, and the checker gets 3.111. The page rounded over-limit figures up. Over-limit figures now print to the nearest hundredth, at least 3.01.
- **Briefing clarifications from its list of assumptions:**
  - the year-end ratio uses that year's EBITDA;
  - an acquired company's EBITDA counts from the next year;
  - the integration cost is paid from cash and is not deducted for tax.
- **Lesson wording tightened:**
  - the year-1 purchase plan's growth-unit choice is stated without "only";
  - the extra year of interest is named;
  - the return-on-next-dollar comparison says it uses the exit multiple.

## For Kristen's review
- **Sim assumptions:**
  - Exit value uses the EBITDA set up for the year after year 3.
  - Buybacks count $1.10 per dollar, because the board judges the shares cheap. Without that, paying down debt always wins.
  - Both are stated in the briefing.
- **Thin sources:**
  - fnd1a rests on an abstract.
  - fnd1c is a CBS MoneyWatch reprint.
  - stp1e and stp1f were read only in part, and their titles say so.
- **Unsourced McKinsey figure:** "one-third to one-half of new CEOs judged to be failing within 18 months" carries no sample, and the lesson says so.
- **What Matters:** this is John Doerr's own site.
- **Inferred paragraphs:** the closing paragraph of each lesson is Inferred.

Bare colliding acronyms: none (build check, which also refuses a bare CSO or CTO).
