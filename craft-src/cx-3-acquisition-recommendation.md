# An acquisition recommendation

Larkfield Industrial (fictional) is a listed industrial company with a growth unit (heat pumps and building controls), a core unit (industrial pumps and service) and a legacy unit (gas-fired boilers). The strategy says the growth unit wins by selling controls with each heat pump, and Larkfield's own controls are a generation behind. Brightwater Controls (fictional), a maker of heat-pump controls and the software that runs them, is for sale by its private equity owner, Harrow Lane Partners (fictional). You are the Chief Strategy Officer. The corporate development team has drafted the recommendation, and the board meets in three weeks. Figures, companies and people are invented. Study material, not legal advice.

## Packet

### Larkfield

| Measure | Amount |
|---|---|
| Market value of Larkfield's shares | {{cx3.mktVal|$m}} |
| EBITDA this year | {{cx3.eb|$m}} |
| Net debt | {{cx3.netDebt|$m}} |
| The board's limit on net debt, as a multiple of EBITDA | {{cx3.levLimit|x1}} |
| Growth unit heat-pump revenue this year | {{cx3.hpRev|$m}} |

- Larkfield's last acquisition, in 2019, was a pump foundry. It has never bought a software business.
- Larkfield has {{cx3.haveEng}} controls engineers.

### Ways to get the capability

- Build: the growth unit estimates {{cx3.buildYears}} years and {{cx3.buildCost|$m}} to develop controls of Brightwater's standard, with {{cx3.buildEng}} controls engineers hired over that time.
- Partner: a controls supplier offers a license at {{cx3.royalty|%0}} of heat-pump revenue. The supplier licenses the same controls to two of Larkfield's competitors and keeps the product roadmap.
- Buy: Brightwater has revenue of {{cx3.tRev|$m}} and EBITDA of {{cx3.tEb|$m}}. About half its sales are to heat-pump makers other than Larkfield.

### The bank's valuation

- Brightwater's standalone value: {{cx3.standalone|$m}}, from the sell-side bank (Harrow Lane's adviser) and its discounted cash flow model. The model includes Brightwater's own plan to close one of its two plants, which saves {{cx3.ownPlan|$m}} a year.
- Harrow Lane's banker has said the owner expects {{cx3.ask|$m}}.
- The bank values each synergy at {{cx3.pvMult}} times its yearly run rate.

### Larkfield's deal policy

- The board's policy for walk-away prices: cost synergies count in full, revenue synergies count at half, and one-off integration costs come off.
- The board set the policy after a 2017 deal whose revenue synergies did not arrive.
- Deals are paid in cash, funded with debt where needed, inside the board's limit on net debt. The limit is tested on pro forma EBITDA: Larkfield's plus the target's, before synergies.
- One-off integration costs are paid from operating cash flow over the first two years; they are left out of the debt at closing.

### The integration team's notes

- One-off integration cost: {{cx3.integ|$m}}, covering systems, the move of Brightwater's sales offices into Larkfield's, and a retention pool of {{cx3.retain|$m}} for Brightwater's {{cx3.keyEng}} key software engineers.
- Brightwater's founder-engineers say they would leave if their team were folded into Larkfield's engineering function.
- The deal is above the U.S. filing threshold under the Hart-Scott-Rodino Act; counsel expects the standard {{cx3.hsrDays}}-day waiting period. Larkfield would file after signing, and closing waits until the period ends.

### The draft recommendation

> Recommendation: acquire Brightwater, with a walk-away price of {{cx3.draftWalk|$m}}.
>
> Synergies at run rate: procurement {{cx3.sProc|$m}}, combined sales offices {{cx3.sSales|$m}}, plant consolidation {{cx3.ownPlan|$m}}, cross-selling controls with Larkfield heat pumps {{cx3.sCross|$m}} of EBITDA. Total {{cx3.draftRun|$m}} a year, worth {{cx3.pvMult}} × {{cx3.draftRun|$m}} = {{cx3.draftPv|$m}}.
>
> Walk-away price: standalone {{cx3.standalone|$m}} + synergies {{cx3.draftPv|$m}} = {{cx3.draftWalk|$m}}. The owner's {{cx3.ask|$m}} is well inside it.

### What the CEO asked

"Is this the right way to get the capability, what is the most we should pay, and can we integrate a software business without losing the people we are buying?"

### Task

Hand back four stages.

1. Make the strategic case: the capability, and build, partner or buy.
2. Check the walk-away price, correct it, and test the owner's price against the policy and the board's limit on debt.
3. Set out the integration plan at the decision level.
4. Write the memo to the board, four sentences or fewer.

Planted: a plant consolidation counted both in the standalone value and in the synergies, and a walk-away price that leaves out the one-off integration cost.

## Key

### Strategic case

- The capability: controls sold with every heat pump, on Larkfield's own roadmap, soon enough to matter to the strategy.
- Build takes {{cx3.buildYears}} years and {{cx3.buildCost|$m}}, with {{cx3.buildEng}} engineers against the {{cx3.haveEng}} Larkfield has. Partnering costs {{cx3.royalty|%0}} × {{cx3.hpRev|$m}} = {{cx3.royaltyYr|$m}} a year today and gives Larkfield the same controls as two competitors, with no say over the roadmap. Buying gives the capability now and control of the roadmap.
- At the walk-away price the deal is {{cx3.sizeWalk|%0}} of Larkfield's market value: an operational bolt-on, paid in cash. Larkfield has never integrated a software business, which is the main risk to the case.

### Walk-away price

| Line | Draft | Corrected |
|---|---|---|
| Standalone value | {{cx3.standalone|$m}} | {{cx3.standalone|$m}} |
| Procurement ({{cx3.sProc|$m}} a year) | {{cx3.procPv|$m}} | {{cx3.procPv|$m}} |
| Combined sales offices ({{cx3.sSales|$m}} a year) | {{cx3.salesPv|$m}} | {{cx3.salesPv|$m}} |
| Plant consolidation ({{cx3.ownPlan|$m}} a year) | {{cx3.ownPv|$m}} | 0: already in the standalone value |
| Cross-selling ({{cx3.sCross|$m}} a year, a revenue synergy) | {{cx3.crossPv|$m}} | {{cx3.crossCounted|$m}}: half, under the policy |
| One-off integration cost | 0 | −{{cx3.integ|$m}} |
| Walk-away price | {{cx3.draftWalk|$m}} | {{cx3.walk|$m}} |

- The draft's walk-away is {{cx3.walkGap|$m}} too high: {{cx3.ownPv|$m}} counted twice, {{cx3.crossPv|$m}} − {{cx3.crossCounted|$m}} of revenue synergy above the policy, and {{cx3.integ|$m}} of integration cost left out.
- Net synergies Larkfield can name: {{cx3.costPv|$m}} + {{cx3.crossCounted|$m}} − {{cx3.integ|$m}} = {{cx3.netSyn|$m}}. At {{cx3.walk|$m}} the premium over standalone, {{cx3.premWalk|$m}} ({{cx3.premWalkPct|%0}}), equals them, so the deal is worth nothing extra to Larkfield's shareholders at that price.
- At the owner's {{cx3.ask|$m}}, the premium is {{cx3.premAsk|$m}} ({{cx3.premAskPct|%0}}) and Larkfield would pay {{cx3.lossAtAsk|$m}} more than the deal is worth to it. Shareholder value at risk (premium ÷ Larkfield's market value) is {{cx3.svarAsk|%1}} at the asking price and {{cx3.svarWalk|%1}} at the walk-away.

### Debt limit

- Pro forma EBITDA before synergies, Larkfield's plus Brightwater's: {{cx3.eb|$m}} + {{cx3.tEb|$m}} = {{cx3.ebPro|$m}}. The price is borrowed; the {{cx3.integ|$m}} integration cost comes from cash flow and is left out of net debt at closing. The most Larkfield can pay inside the {{cx3.levLimit|x1}} limit: {{cx3.levLimit}} × {{cx3.ebPro|$m}} − {{cx3.netDebt|$m}} = {{cx3.levMaxPrice|$m}}.
- Net debt to EBITDA after the deal: {{cx3.levWalk|x1}} at {{cx3.walk|$m}}, {{cx3.levAsk|x1}} at {{cx3.ask|$m}} and {{cx3.levDraft|x1}} at the draft's {{cx3.draftWalk|$m}}. The asking price breaks the board's limit as well as the policy.

## Model answer

### Stage 1

- Larkfield needs controls sold with every heat pump, on its own roadmap. Building takes {{cx3.buildYears}} years and {{cx3.buildEng}} engineers it does not have; the license costs {{cx3.royaltyYr|$m}} a year and gives two competitors the same controls. Buying Brightwater is the only route that gives the capability now and control of it.
- The deal is {{cx3.sizeWalk|%0}} of Larkfield's value, a cash bolt-on of the kind that tends to do better. The case rests on keeping Brightwater's engineers, since Larkfield has never integrated a software business; that risk shapes the integration plan.

### Stage 2

- The plant consolidation is Brightwater's own plan and already sits in the standalone value; counting it as a synergy adds {{cx3.ownPv|$m}} twice. The draft also counts the cross-selling in full, against the board's policy, and leaves out the {{cx3.integ|$m}} integration cost.
- The walk-away price is {{cx3.walk|$m}}, {{cx3.walkGap|$m}} below the draft's. Set it before the auction and hold it.
- At the owner's {{cx3.ask|$m}}, Larkfield pays {{cx3.lossAtAsk|$m}} more than the deal is worth to it, and net debt rises to {{cx3.levAsk|x1}} EBITDA, above the {{cx3.levLimit|x1}} limit. Bid up to {{cx3.walk|$m}} and walk away above it.

### Stage 3

- Synergies with owners in their budgets: procurement {{cx3.sProc|$m}} a year (Larkfield's head of procurement), combined sales offices {{cx3.sSales|$m}} (growth unit president), cross-selling {{cx3.sCross|$m}} of EBITDA (growth unit sales leader). Year-1 target: half the cost synergies' run rate, {{cx3.y1Run|$m}}.
- Keep Brightwater's engineering team whole, under its own leader reporting to the growth unit president; combine procurement, finance and sales offices. The {{cx3.retain|$m}} retention pool for the {{cx3.keyEng}} key engineers is signed before announcement.
- Day 1 must-haves: payroll, customer support and supply to Brightwater's other heat-pump customers continue unchanged; those customers hear from Larkfield on the day.
- Larkfield files after signing and cannot close until the {{cx3.hsrDays}}-day waiting period ends. Planning before close stays within the limits counsel sets, and the plan has a version for a second request that delays closing. Guard the base business: the growth unit's heat-pump launches keep their own leaders and dates.

### Stage 4

- "Brightwater gives us the controls our growth strategy depends on years sooner than building them, and on our own roadmap, unlike a license our competitors share. Corrected for a cost saving counted twice, cross-selling counted above our policy and {{cx3.integ|$m}} of integration cost left out, our walk-away price is {{cx3.walk|$m}}, {{cx3.walkGap|$m}} below the draft. The owner's {{cx3.ask|$m}} would cost our shareholders {{cx3.lossAtAsk|$m}} and take net debt to {{cx3.levAsk|x1}} EBITDA against our {{cx3.levLimit|x1}} limit, so we ask the board to approve bidding up to {{cx3.walk|$m}} and walking away above it. If we win, Brightwater's engineers stay as one team with a {{cx3.retain|$m}} retention pool, and we will report synergies against a year-1 target of {{cx3.y1Run|$m}} a year."

## Grading notes

- A strong hand-back frames the capability and weighs build, partner and buy before it values anything.
- It rebuilds the walk-away price line by line, removes the saving counted twice, applies the board's policy on revenue synergies and deducts the integration cost.
- It tests the owner's price against the walk-away and the board's debt limit, and fixes the walk-away before the auction.
- The integration plan gives each synergy an owner in a budget, keeps apart what the deal is buying, and names the Day 1 must-haves and the waiting period.
- The board memo gives the case, the price and the walk-away, in four sentences or fewer.
