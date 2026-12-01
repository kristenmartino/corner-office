# Corner Office

General management study app: the CEO, President and General Manager chair, with Chief Strategy Officer, Chief Transformation Officer and Boardroom lanes; owner of the shared first 90 days module and the boardroom capstone sim. Plan of record: `claude/general-management-app-plan.md` in the claude.ai Project "Interview, Cert Exam, and Career Prep Apps". Status and handoffs: `claude/corner-office-status.md`. Shared rules: `claude/study-apps-index.md`. Shared module owners: `claude/c-suite-series-plan.md`.

## Rules
- Engines come from study-kit, pinned in `vendor/study-kit/VERSION` (v0.2.3, 0fd3156). Never edit `vendor/study-kit/` by hand: engine fixes go to study-kit, get a new tag, and are copied in. Kit changes this app needs are listed in the status doc for Kristen's approval.
- Routes use the dash form only (`#lane-chief-executive-officer`, `#stage-cx-1-1`, `#run-cxn-1`).
- Never rename or drop a published id. `build.js` refuses to build if an id in `published-ids.json` is missing. After a publish, run `node build.js --record`. Section ids are claimed only when a phase's outline is approved; until then a lane lists its topics as Planned, with no ids.
- Lane names and all text use full titles. No bare colliding acronyms (CDO, CRO, CPO, CCO, CSO, CTO): write "Chief Strategy Officer", "Chief Transformation Officer" and "Chief Technology Officer" in full every time. "CEO" and "CFO" stand alone. The build checks lane names, blurbs and planned topics.
- Role-plays: rules `guarded`, `noCoaching`, `noUnpromptedOffer` and scoring `outcomeAgreesWithScore`, `verifiedQuotes` are on. Learner label 'executive' (approved Nov 30).
- Id prefixes (approved Nov 30): Craft packets CX-n, runs CXN-n, role-plays CXL-n. The other apps' prefixes are in `TAKEN` in `build.js`.
- Level tags Director / VP / C-level on every item in a leveled lane; the filter is the saved preference `levels`.
- Saving: study-kit's `save.createStore`; confirmations use the in-page dialog (`host.confirm`), never `window.confirm`.
- New content: helper drafts; sources opened before writing, every claim tagged Read, Relayed or Inferred; blind check by a second model (record and fixes in `docs/`); all arithmetic in `math/`, JS checked against an independently written Python twin, text gets numbers only through placeholders; Draft label until Kristen reviews. Practice-exam and certification questions (including NACD's) are never copied.
- Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each letter is keyed 20–30% of the time.
- Boundaries (link, never copy; check each address exists in the other repo): finance math, valuation, deal mechanics and the strategy and go-to-market decks live in Going Concern; board communication lives in Blast Radius (bd-1..6); operating cadence and S&OP live in Throughput (coo1, coo3); digital transformation programs and NSN-3 live in North Star (dtp1); org design, change management and CEO succession live in Bench Strength (ogd1, chm1, bcc1); enterprise risk and risk appetite live in Due Diligence; the revenue plan lives in Run Rate (ar1); every metric formula and Kristen's stories live in Dry Run. First 90 days lives here; the other apps' chair-specific packets (NS-1, DG-1, BN-1) stay and link here.
- One branch per phase; open the pull request with `gh api` (`gh pr create` is refused); never push to main or force-push; publish from the branch; merge only on Kristen's word.

## Content (Phase 1, Draft): the taster
- Outline: `claude/corner-office-phase1-proposal.md` (approved Nov 30).
- Decks: `content/fnd1.js` the first 90 days as CEO (CEO lane, section `chief-executive-officer-first-90-days`); `content/stp1.js` the strategy process (Chief Strategy Officer lane, `chief-strategy-officer-strategy-process`). Each deck carries its own `sources`; `DECKCHECK=<id> node build.js` checks drafts (it exits before the sim loads). Links out in `content/outside.js` (Bench Strength BN-1, bcc1-4, chr1-2; Due Diligence DG-1; North Star NS-1; Blast Radius bd-1..3; Throughput coo1-1; Run Rate ar1-1, ar1-5; Going Concern strategy and deals decks; each id checked in that repo).
- The capital allocation sim CXN-1 (`#run-cxn-1`, section `chief-executive-officer-capital-sim`): fictional Larkfield Industrial, three units (growth, core, legacy) set none/maintain/grow each year for three years, leftover cash to buybacks or debt paydown, an optional borrowed acquisition in year 1, 2 or 3; net debt at most 3 × that year's EBITDA; value = 7 × exit EBITDA − net debt + 1.10 × buybacks. Data `data/capital.json`, engine `math/capital.js` (global `CX`, plan by plan, `levText` for leverage figures), twin `math/capital.py` (a tree of year-end states, exact fractions); `math/check.js` compares all 629,856 plans (226,449 within the limit) on every build. Score 100 × (value − value of doing nothing) ÷ (best − that). Saved in `cx`.
- Blind check record: `docs/blind-check-phase1.md`.

## Content (Phase 2, Draft): the CEO lane complete
- Outline: `claude/corner-office-phase2-proposal.md` (approved Nov 30: six decks, one pull request).
- Decks: `content/dir1.js` setting direction; `cpa1.js` capital allocation as CEO; `xtm1.js` building and running the executive team; `cbd1.js` the CEO and the board; `pnl1.js` running a P&L as a general manager; `ivc1.js` investors, stakeholders and crises. Sections `chief-executive-officer-direction`, `-capital`, `-executive-team`, `-board`, `-pnl`, `-investors`.
- Numbers: `math/num/cpa1` and `math/num/pnl1` with Python twins, merged by `math/numbers.js` and `math/numbers.py`. Each lesson's worked example uses its own invented figures; cpa1-5 starts from the capital sim's.
- Links added to `content/outside.js`: Bench Strength bcc1-1..3, ogd1-4; Blast Radius bd-4..6; Due Diligence crc1-2, orr1-2, orr1-5; Throughput coo1-3; Going Concern `#deck-ma` (management accounting; mergers stay on `#deck-deals`).
- Blind check record: `docs/blind-check-phase2.md`.

## Content (Phase 3a, Draft): the Chief Strategy Officer lane
- Outline: `claude/corner-office-phase3-proposal.md` (approved Nov 30: ten decks, CXN-2 with two checkpoints, 3a then 3b).
- Decks: `content/cmk1.js` competitive and market analysis for executives; `scn1.js` scenarios and strategic options; `pcd1.js` portfolio strategy and corporate development (not legal advice on spin-offs and merger review); `exe1.js` strategy execution and OKRs; `cso1.js` the Chief Strategy Officer chair. Sections `chief-strategy-officer-markets`, `-scenarios`, `-portfolio`, `-execution`, `-chair`.
- Numbers: `math/num/cmk1` (market sizing) and `math/num/scn1` (a staged bet), each with a Python twin.
- Links added to `content/outside.js`: Run Rate gm1-1, gm1-3; Due Diligence sst1-1, sst1-4; Bench Strength mar1-1, mar1-3; Going Concern `#deck-micro`.
- Blind check record: `docs/blind-check-phase3a.md`.

## Content (Phase 3b, Draft): the Chief Transformation Officer lane and CXN-2
- Same approved outline (`claude/corner-office-phase3-proposal.md`). The lane opens.
- Decks: `content/tfo1.js` the transformation office; `vcp1.js` value capture and benefit tracking; `ctf1.js` cost transformation (not legal advice on notice laws); `trn1.js` turnarounds (not legal advice on restructuring); `xto1.js` the Chief Transformation Officer chair. Sections `chief-transformation-officer-office`, `-value`, `-cost`, `-turnaround`, `-chair`. Numbers: `math/num/tfo1`, `vcp1`, `ctf1`, `trn1`, each with a Python twin.
- The transformation value sim CXN-2 (`#run-cxn-2`, section `chief-transformation-officer-value-sim`): Larkfield's two-year program, six initiatives, quarterly reports of planned, booked and realized value (vcp1-2's definitions); after quarters 2 and 4 each initiative is continued, rescoped, restored or stopped (7 paths, 117,649 plans; 21,080 within the yearly one-off caps of $55M and $35M). Value = 5 × realized run rate at quarter 8 − one-off cost. Data `data/transformation.json`, engine `math/transformation.js` (global `TX`, closed form by initiative), twin `math/transformation.py` (quarter by quarter, exact fractions); `math/check.js` compares every plan and 1,344 report figures on every build. Score against stopping everything at quarter 2. Saved in `tx`.
- Links added to `content/outside.js`: Bench Strength chm1-2, chm1-3, chm1-5, ogd1-3, ogd1-5, mar1-4; North Star dtp1-2, dtp1-5; Throughput cpo1-3.
- Blind check record: `docs/blind-check-phase3b.md`.

## Content (Phase 4a, Draft): Craft packets and role-plays
- Outline: `claude/corner-office-phase4-proposal.md` (approved Dec 1: 4a packets and role-plays, 4b ten NACD-style director cases, 4c the capstone sim after its own outline). Each item sits in its own chair's lane, in sections `<lane>-cases` and `<lane>-role-plays`.
- Craft packets (`content/craft/cx-N.js`, `craft-src/cx-N-*.md`): CX-1 first 90 days as CEO and CX-6 an investor-day narrative (CEO lane; CX-6 not legal advice); CX-2 a three-year strategy for the board and CX-3 an acquisition recommendation (Chief Strategy Officer lane; CX-3 not legal advice); CX-4 a turnaround plan (not legal advice) and CX-5 a transformation case for the board (Chief Transformation Officer lane). Routes `#packet-cx-1`.
- Role-plays (`content/roleplay/cxl-N.js`): CXL-1 a board chair who wants faster results, CXL-2 an activist investor, CXL-4 an executive team member who must be replaced (CEO lane); CXL-3 a business-unit head resisting a portfolio exit (Chief Strategy Officer lane); CXL-5 a lender during the turnaround (Chief Transformation Officer lane). Routes `#rp-cxl-1`.
- Larkfield has an independent board chair, separate from the CEO (CBD1-05 asks about a company whose CEO chairs the board).
- Numbers: per-item files `math/num/<group>.js` with Python twins (groups cx1..cx6, cl1..cl5), merged by `math/numbers.js` and `math/numbers.py`.
- Validated by study-kit's `loadCraft` and `validateSims` (wiring ported from Bench Strength).
- Blind check record: `docs/blind-check-phase4a.md`.

## Content (Phase 4b, Draft): the NACD-style director cases
- Same approved outline (decision 3A): ten original multi-step cases about Larkfield's board, two per NACD domain group, three or four steps each. The Boardroom lane opens with section `boardroom-director-cases` (route `#cases-boardroom`); each case practises at `#case-cxb-N`; a timed run takes all ten in 94 minutes (NACD's 150 minutes for 16 cases, scaled). No pass mark is set.
- Files `content/cases/role.js`, `committees.js`, `ceo.js`, `oversight.js`, `emerging.js` (`{ domain, title, sources, cases }`; each step `[stem, right, [three wrong], why, [three why-nots], sources, lessons]`). Ids CXB-1..10 and steps CXB-n.k (prefix `case: 'CXB'`). The build places right answers from a fixed 16-step cycle, enforces the answer-key rules per file, refuses stems that repeat a deck or another step, and requires "Study material, not legal advice." where a step cites a regulator or rule page. `CASECHECK=<file,...> node build.js` checks drafts.
- Only NACD's public page was used (Part 2: 16 case studies in 150 minutes; five competency groups). Nothing from NACD's exam, handbook or syllabus is copied.
- Larkfield is a Delaware corporation (CXB-8); Ruth Calloway is the independent chair (also in CXL-1).
- Saved in `cases` (per-case results, the timed `run`, `last`).
- Blind check record: `docs/blind-check-phase4b.md`.

## Content (Phase 4c, Draft): the boardroom capstone sim CXN-3
- Outline: `claude/corner-office-phase4c-proposal.md` (approved Dec 1, all as recommended).
- `#run-cxn-3`, section `boardroom-capstone-sim`: eight quarters as CEO of Larkfield. Each half-year one of 11 budget options (even split or a priority pair across revenue, operations, product, people, risk), 14,641 plans; a fixed event each quarter, softened by the matching capability; after each quarter one of four reporting framings, with board confidence and a one-third budget cut below 50. Value = free cash flow over eight quarters + 7 × quarter-8 EBITDA at an annual rate. Score: outcome 70 against the even split, reporting 30.
- Data `data/capstone.json`, engine `math/capstone.js` (global `CP`), twin `math/capstone.py`; `math/check.js` compares every budget plan and 393,216 reporting sequences (six plans × 65,536) on every build. Text `content/capstone.js`. Saved in `cap`.
- Event links in `content/outside.js`: Run Rate rn1-1, Throughput coo3-3, North Star prm1-4, Bench Strength eng1-3, Blast Radius bd-4, Due Diligence inv1-3, Going Concern `#deck-deals`.
- Blind check record: `docs/blind-check-phase4c.md`.

## Build and test
```sh
node build.js        # build/index.html
node test.js         # Playwright: 360/390/414 px in light and dark, lane picker, routes, level filter, confirm dialog, idle-write check
```
