# Blind check, Phase 4c (capstone sim CXN-3), Dec 1, 2026

Checker: a Claude Sonnet agent with no web access, given only the briefing, options, event cards and reporting rules as the page shows them (`/tmp/cx4c/packet.md`). It wrote its own model in Python from that text.

## Result (Measured against the engine, `.scratch/blind4c-keys.json`)
- Seven budget plans with candid reporting (best 1-10-7-6, even split, revenue and product every half-year, revenue in every pair, operations and product, product and risk, operations and risk): value, quarter-8 EBITDA and the miss pattern equal the engine for all seven.
- Three reporting sequences on the best plan (spin 0-1-0-3-3-0-0-0, good news every quarter, numbers only): points and budget cuts equal the engine for all three; its values for the cut runs ($2,601.7M) match too.
- No banned constructions; no bare colliding acronyms.

## Fixes after the check
The checker had to calibrate two readings against the even split's stated value. The briefing now says:
1. Growth applies from quarter 1 (quarter 1's revenue is the opening figure grown once).
2. A revenue hit lowers the revenue base, and later growth compounds on the lower base.
3. An event uses the capability after that quarter's spend.
4. No capability softens the activist hit, and the hit does not change EBITDA.
5. Framing c on a miss: "confidence falls" (it had said "falls a little" against −5).

## Left for Kristen
- The reporting points are Inferred; each rule's reason is Relayed or Inferred through cbd1, ivc1 and Blast Radius bd-3, bd-4, bd-6 (the helper reopened those lessons, not their primary sources).
- Value is mostly the exit figure: free cash flow is $100.5M of the best plan's $2,628.0M, so EBITDA effects weigh 28 times what one-off cash hits weigh.
- The best plan never gives product a double share; the launch slip is small by design.
- The even split and revenue and product every half-year both score 30.0 (outcome points stop at 0).
- The rate-rise event links Going Concern's deals deck; its `credit` deck is personal credit, so it was not used.
- All figures are invented assumptions; every legal mention is study material, not legal advice.
