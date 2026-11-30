# Corner Office

General management study app: the CEO, President and General Manager chair, with Chief Strategy Officer, Chief Transformation Officer and Boardroom lanes; owner of the shared first 90 days module and the boardroom capstone sim. Plan of record: `claude/general-management-app-plan.md` in the claude.ai Project "Interview, Cert Exam, and Career Prep Apps". Status and handoffs: `claude/corner-office-status.md`. Shared rules: `claude/study-apps-index.md`. Shared module owners: `claude/c-suite-series-plan.md`.

## Rules
- Engines come from study-kit, pinned in `vendor/study-kit/VERSION` (v0.2.3, 0fd3156). Never edit `vendor/study-kit/` by hand: engine fixes go to study-kit, get a new tag, and are copied in. Kit changes this app needs are listed in the status doc for Kristen's approval.
- Routes use the dash form only (`#lane-chief-executive-officer`, `#stage-cx-1-1`, `#run-cxn-1`).
- Never rename or drop a published id. `build.js` refuses to build if an id in `published-ids.json` is missing. After a publish, run `node build.js --record`. Section ids are claimed only when a phase's outline is approved; until then a lane lists its topics as Planned, with no ids.
- Lane names and all text use full titles. No bare colliding acronyms (CDO, CRO, CPO, CCO, CSO, CTO): write "Chief Strategy Officer", "Chief Transformation Officer" and "Chief Technology Officer" in full every time. "CEO" and "CFO" stand alone. The build checks lane names, blurbs and planned topics.
- Role-plays: rules `guarded`, `noCoaching`, `noUnpromptedOffer` and scoring `outcomeAgreesWithScore`, `verifiedQuotes` are on. Learner label 'executive' (proposed).
- Id prefixes (proposed): Craft packets CX-n, runs CXN-n, role-plays CXL-n. The other apps' prefixes are in `TAKEN` in `build.js`.
- Level tags Director / VP / C-level on every item in a leveled lane; the filter is the saved preference `levels`.
- Saving: study-kit's `save.createStore`; confirmations use the in-page dialog (`host.confirm`), never `window.confirm`.
- New content: helper drafts; sources opened before writing, every claim tagged Read, Relayed or Inferred; blind check by a second model (record and fixes in `docs/`); all arithmetic in `math/`, JS checked against an independently written Python twin, text gets numbers only through placeholders; Draft label until Kristen reviews. Practice-exam and certification questions (including NACD's) are never copied.
- Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each letter is keyed 20–30% of the time.
- Boundaries (link, never copy; check each address exists in the other repo): finance math, valuation, deal mechanics and the strategy and go-to-market decks live in Going Concern; board communication lives in Blast Radius (bd-1..6); operating cadence and S&OP live in Throughput (coo1, coo3); digital transformation programs and NSN-3 live in North Star (dtp1); org design, change management and CEO succession live in Bench Strength (ogd1, chm1, bcc1); enterprise risk and risk appetite live in Due Diligence; the revenue plan lives in Run Rate (ar1); every metric formula and Kristen's stories live in Dry Run. First 90 days lives here; the other apps' chair-specific packets (NS-1, DG-1, BN-1) stay and link here.
- One branch per phase; open the pull request with `gh api` (`gh pr create` is refused); never push to main or force-push; publish from the branch; merge only on Kristen's word.

## Build and test
```sh
node build.js        # build/index.html
node test.js         # Playwright: 360/390/414 px in light and dark, lane picker, routes, level filter, confirm dialog, idle-write check
```
