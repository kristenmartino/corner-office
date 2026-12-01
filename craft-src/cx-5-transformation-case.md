# A transformation case for the board

Larkfield Industrial (fictional) is a listed industrial company with three business units: growth, core and legacy. A year ago its board approved a three-year transformation program. You are its Chief Transformation Officer. Next month the board decides whether to fund year two and whether to confirm the year-three target, and finance has drafted the board page from the initiative owners' returns. Figures, companies and people are invented.

## Packet

### The draft board page

Value is the annual run rate at year end. Gate L1 is an idea logged with a first estimate. Planned value is in approved business cases (gate L2), booked value is completed actions signed off by finance (L4), and realized value is the change in the P&L against the baseline (L5).

| Initiative | Unit | Planned | Booked | Realized |
|---|---|---|---|---|
| Procurement: direct materials and freight | all units | {{cx5.pProc|$m}} | {{cx5.bProc|$m}} | {{cx5.rProc|$m}} |
| Logistics network | core | {{cx5.pLog|$m}} | {{cx5.bLog|$m}} | {{cx5.rLog|$m}} |
| Plant consolidation | core | {{cx5.pPlant|$m}} | {{cx5.bPlant|$m}} | {{cx5.rPlant|$m}} |
| Pricing discipline | growth | {{cx5.pPrice|$m}} | {{cx5.bPrice|$m}} | {{cx5.rPrice|$m}} |
| Shared services | all units | {{cx5.pShared|$m}} | {{cx5.bShared|$m}} | {{cx5.rShared|$m}} |
| Legacy service portal | legacy | {{cx5.pPortal|$m}} | {{cx5.bPortal|$m}} | {{cx5.rPortal|$m}} |
| Total | | {{cx5.dP|$m}} | {{cx5.dB|$m}} | {{cx5.dR|$m}} |

The draft's headline: "Year one reached {{cx5.dR|$m}} of realized run rate. On year one's conversion, {{cx5.draftKeep|%0}} of idea value realized, a pipeline of {{cx5.draftNeed|$m}} at L1 reaches the target, and we hold {{cx5.pipe|$m}}."

### Notes from the initiative owners

- Procurement: "Our figures include the freight contract we tendered in March: {{cx5.fP|$m}} planned, {{cx5.fB|$m}} booked, {{cx5.fR|$m}} realized."
- Logistics network: "Our figures include the new freight contract, which came out of the network redesign: {{cx5.fP|$m}} planned, {{cx5.fB|$m}} booked, {{cx5.fR|$m}} realized."
- Plant consolidation: "Cost per unit fell from ${{cx5.unitBase|2}} to ${{cx5.unitAct|2}}. On this year's {{cx5.actUnits}} units, that is {{cx5.perUnitSave|$m}} realized, ahead of the business case."

### The consolidated plant's cost lines

| Line | Last year (baseline) |
|---|---|
| Fixed costs | {{cx5.fixed|$m}} |
| Variable cost a unit | ${{cx5.varRate}} |
| Units made | {{cx5.baseUnits}} |
| Total cost | {{cx5.baseCost|$m}} |

This year the plant made {{cx5.actUnits}} units at a total cost of {{cx5.actCost|$m}}; finance has not yet split this year's cost into fixed and variable. Volume rose with demand in the core unit; prices and the product mix were steady.

### The ambition

The board's year-three target, set from a full-potential view of the business, is {{cx5.target|$m}} of realized run rate. The idea log held {{cx5.l1Hist|$m}} of year-one ideas at L1, each idea entered once, and those ideas are the ones on the board page. The L1 pipeline for years two and three holds {{cx5.pipe|$m}} of new ideas.

### The checkpoint

Three initiatives reach their year-one checkpoint this month.

- Legacy service portal: a self-service portal for legacy customers. The business case assumed {{cx5.adoptPlan|%0}} of target customers would use it; the pilot reached {{cx5.adoptAct|%0}}. {{cx5.portalSunk|$m}} has been spent and {{cx5.portalSpend|$m}} remains to spend. The owner says the portal would add {{cx5.portalRR|$m}} a year of run rate if adoption recovers, and finance puts the odds at {{cx5.portalOdds|%0}}. Finance counts run rate over the {{cx5.yearsLeft}} years left in the program when it compares value with one-off cost.
- Pricing discipline: milestones are on time. {{cx5.priceQ1|$m}} of planned value sits in contracts that renew in the first quarter.
- Shared services: sites A and B are live, with {{cx5.siteA|$m}} and {{cx5.siteB|$m}} planned. Site C's {{cx5.siteC|$m}} depends on the enterprise resource planning (ERP) system replacement, now a year late.

### What the CEO told you

"The board will ask two things: is the value real, and how will we know when to stop something. I want a case they can approve, on one page."

### Task

Hand back four stages.

1. Check the draft board page and rebuild the value walk: planned, booked and realized, with the gaps between them.
2. Test the year-three target against Larkfield's own conversion and size the pipeline it needs.
3. Set the governance and stop rules, and make the three checkpoint calls.
4. Write the note to the board, three sentences or fewer.

Planted: freight savings counted in two initiatives, and a plant saving claimed on cost per unit while volume rose.

## Key

### Value walk

- The freight contract sits in both Procurement and Logistics network. Count it once: keep it in Procurement, which ran the tender, and take {{cx5.fP|$m}} planned, {{cx5.fB|$m}} booked and {{cx5.fR|$m}} realized off Logistics network.
- Corrected walk: planned {{cx5.P|$m}}, booked {{cx5.B|$m}}, realized {{cx5.R|$m}}. Booked is {{cx5.bookedOfPlan|%0}} of planned, realized is {{cx5.realOfBooked|%0}} of booked and {{cx5.realOfPlan|%0}} of planned.
- The delivery gap, planned to booked, is {{cx5.delivery|$m}}. Leakage, booked to realized, is {{cx5.leak|$m}}, {{cx5.leakPct|%0}} of booked, above the 10 to 20 percent range in vcp1-3.
- The draft overstates realized value by {{cx5.overstated|$m}}: {{cx5.fR|$m}} of freight counted twice and {{cx5.plantOver|$m}} of plant cost that no one changed.

### Plant baseline

- Last year's cost: {{cx5.fixed|$m}} + ${{cx5.varRate}} × {{cx5.baseUnits}} = {{cx5.baseCost|$m}}. Volume rose {{cx5.volPct|%0}} to {{cx5.actUnits}} units.
- The per-unit claim, {{cx5.perUnitSave|$m}}, counts the fixed cost spread over more units as a saving. The static comparison, {{cx5.staticSave|$m}}, charges the program for the growth.
- Flexed baseline: {{cx5.fixed|$m}} + ${{cx5.varRate}} × {{cx5.actUnits}} = {{cx5.flexBase|$m}}. Realized saving: {{cx5.flexBase|$m}} − {{cx5.actCost|$m}} = {{cx5.flexSave|$m}}, below the {{cx5.bPlant|$m}} booked. The difference from the claim, {{cx5.plantOver|$m}}, is the fixed cost times the volume rise.

### Ambition and pipeline

- Year one turned {{cx5.l1Hist|$m}} of L1 ideas into {{cx5.R|$m}} realized: {{cx5.keep|%1}}.
- Assumption: the {{cx5.keep|%1}} applies to new ideas in years two and three, and year-one ideas still short of L5 add nothing more.
- To reach {{cx5.target|$m}}, Larkfield needs {{cx5.gap|$m}} more realized value, so {{cx5.gap|$m}} ÷ {{cx5.keep|%1}} = {{cx5.l1Need|$m}} at L1.
- The {{cx5.pipe|$m}} pipeline yields about {{cx5.pipeYield|$m}} on that conversion, for a year-three total of {{cx5.endR|$m}}, {{cx5.endPct|%0}} of the target. The pipeline is {{cx5.l1Short|$m}} short at L1.
- The draft's {{cx5.draftKeep|%0}} conversion carries both planted errors; it puts the need at {{cx5.draftNeed|$m}} and the shortfall at {{cx5.draftShort|$m}}.

### Checkpoint calls

- Legacy service portal: stop. The evidence for the case has failed ({{cx5.adoptAct|%0}} adoption against {{cx5.adoptPlan|%0}}), and the value still to come, {{cx5.portalRR|$m}} a year × {{cx5.yearsLeft}} years = {{cx5.portalLeft|$m}}, at finance's odds of {{cx5.portalOdds|%0}} is {{cx5.portalExp|$m}}, which is below the {{cx5.portalSpend|$m}} still to spend. The {{cx5.portalSunk|$m}} already spent is out of the calculation.
- Pricing discipline: continue. The slip is timing, with {{cx5.priceQ1|$m}} in first-quarter renewals and milestones met.
- Shared services: rescope to sites A and B, whose evidence holds. Planned value falls from {{cx5.pShared|$m}} to {{cx5.sharedNew|$m}}; site C returns to the pipeline when the ERP date is firm.
- Record the rescope and the stop as changes to planned value: {{cx5.P|$m}} falls to {{cx5.planAfter|$m}}, with the reasons. The {{cx5.portalSpend|$m}} not spent goes back to the pipeline.

## Model answer

### Stage 1

- Two corrections before the board sees anything: count the freight contract once, and measure the plant against a baseline flexed for volume.
- The value walk is planned {{cx5.P|$m}}, booked {{cx5.B|$m}}, realized {{cx5.R|$m}}. Report all three, with the delivery gap of {{cx5.delivery|$m}} and leakage of {{cx5.leak|$m}} ({{cx5.leakPct|%0}} of booked) explained by initiative.
- The draft's {{cx5.dR|$m}} overstates realized value by {{cx5.overstated|$m}}. The plant's realized figure above its booked figure was the signal to check the baseline.
- Agree the rules with the CFO now: one baseline period, adjustment for volume, mix and price, one owner per saving, and finance's final say on valuation.

### Stage 2

- On Larkfield's own year-one conversion of {{cx5.keep|%1}}, the {{cx5.target|$m}} target needs {{cx5.l1Need|$m}} of ideas at L1; the pipeline holds {{cx5.pipe|$m}}, which brings the year-three total to about {{cx5.endR|$m}}.
- Keep the target and fill the pipeline: ask each unit for ideas worth {{cx5.l1Short|$m}} more at L1 by the end of the next quarter, from the full-potential view.
- Replace the conversion with each quarter's own gate history as it builds, and show the board the pipeline by gate each quarter.

### Stage 3

- Stop the legacy service portal, continue pricing discipline, and rescope shared services to sites A and B, for planned value of {{cx5.planAfter|$m}}.
- Publish the stop rule before each checkpoint: continue when the slip is timing and the recovery plan is credible; rescope when part of the case holds; stop when the evidence has failed or the value still to come at realistic odds is below the cost still to spend.

### Governance

- The CEO chairs a monthly steering meeting; the transformation office runs a weekly review of gate moves, missed dates and decisions; finance signs off value at L2 and L4 and has the final say on valuation.
- The office can approve gates, apply the valuation rules and propose stops; the CEO decides stops above an agreed size; line owners own their targets.
- The board sees one page each quarter: planned, booked and realized, finance's sign-off, the initiatives at a checkpoint and the decision it is asked to take.

### Stage 4

- "Year one realized {{cx5.R|$m}} of run rate, after we counted the freight contract once and measured the plant against a baseline flexed for volume, with {{cx5.B|$m}} booked and {{cx5.P|$m}} planned. On our own conversion the {{cx5.target|$m}} target needs {{cx5.l1Need|$m}} of ideas against the {{cx5.pipe|$m}} we hold, so we ask you to fund year two on the condition that the units close that gap by next quarter. We are stopping the legacy service portal and rescoping shared services under rules set before each checkpoint, and you will see all three value lines, signed off by finance, every quarter."

## Grading notes

- A strong hand-back finds the freight counted twice and re-measures the plant on a flexed baseline before it reports any total.
- It reports planned, booked and realized separately, with the delivery gap and leakage, and never presents booked value as savings.
- It sizes the pipeline from Larkfield's own corrected conversion and shows how short it is.
- It makes the three checkpoint calls on rules set in advance, leaves sunk cost out and records the changes to planned value.
- Governance names who decides what, finance's sign-off and the quarterly board page.
- The board note gives the corrected value, the ambition and what it needs, the stops and the reporting in three sentences.
