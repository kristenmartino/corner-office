# Blind check, Phase 3a (decks cmk1, scn1, pcd1, exe1, cso1), Nov 30, 2026

Checkers: Claude Sonnet agents with no web access, each opening only the packet named. Packets were built from the built page (numbers filled), with no keys.

## First pass
- One checker opened `/tmp/cx3/<deck>.md` for all five decks. 52 of 52 answers equal the key (Measured against `.scratch/blind3a-keys.json`).
- It recomputed the market sizing (cmk1-3) and staged-bet (scn1-3) examples: correct.

## Fixes after the first pass (applied by a helper; sources reopened where noted)
1. **cmk1-3:** the bottom-up figure is about 7% above the top-down one; the serviceable share applies to the bottom-up market (equal spend per plant, Inferred).
2. **scn1-3, SCN1-07:** "a pilot costing ..." reads right for any number; the plant costs the same if built a year later.
3. **cmk1-4:** level-three uncertainty uses a few scenarios covering the probable range (Courtney, Kirkland and Viguerie reopened, Read).
4. **Options and stems:** CMK1-08 C, PCD1-03 D, PCD1-10 C (and A lengthened for the key rule), CSO1-10 B; stems SCN1-07, SCN1-10, PCD1-08 (names the 1997 guidance; pcd1-3 names Staff Legal Bulletin No. 4), PCD1-09, EXE1-10 (mid-year, under a stop rule set in advance).
5. **scn1-1:** Davis's definition stated (PDF reopened). The talk gives six scenarios in 1972, two in 1995 and two or three in later rounds; an unsupported "usually two to four" was replaced.
6. **exe1:** ten priorities at most, three to five one-year objectives; the 84 percent and 9 percent figures carry their source's different wording ("could rely on" and "consistently"); the second survey's sample is stated as a different sample.
7. **cso1:** "two to four times faster" is the growth in strategists who also run another area (McKinsey 2023 transcript reopened); CSO1C-03's "may not need all six" is supported by Deloitte (reopened).
8. **Jargon spelled out or glossed:** IPCC, BCG, FTC, Harvard Business Review and School, MaRS, choice cascade, run rate, Day 1 must-haves, pro rata, aide de camp.

## Recheck
- A second checker opened `/tmp/cx3re/recheck.md` (13 changed or flagged questions, their lessons and six changed cards). 13 of 13 equal the key (`.scratch/blind3a-key2.json`). All numbers recomputed correct.
- Its wording flags, fixed: two negation sentences in cso1-4; a contrast in pcd1-3; "date stamping", "mothball" and "gating factors" glossed; exe1-1 "the five that firm kept" now "that firm's limit of five a year".
- Its letter-balance note covered only the 13 questions; the build checks each whole deck (20–30% per letter).

## Left for Kristen
- Glosses for pro rata, run rate and Day 1 must-haves are the helper's own wording (no source).
- The 1992 workshop count in scn1 was not reopened.
- Author name on cso1b: the McKinsey page's metadata lists Emma Parry; the article names Emma Gibbs (used).
- Sull, Homkes and Sull (2015) figures come from two secondary pages; Harvard Business Review did not load.
- pcd1-3 cites SEC staff guidance from 1997 on spin-offs (not legal advice).
- scn1-2's split of signposts and triggers is this deck's own convention (Inferred).
