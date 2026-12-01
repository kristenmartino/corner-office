# A three-year strategy for the board

Larkfield Industrial (fictional) is a listed industrial company with three business units: a growth unit that makes heat pumps and building controls, a core unit that makes industrial pumps and services them, and a legacy unit that makes gas-fired boilers. The board meets in six weeks to approve a three-year strategy, and it wants choices it can hold the executive team to. You are the Chief Strategy Officer. The strategy team drafted the plan under your predecessor, and the CEO has asked you to make it ready for the board. Figures, companies and people are invented.

## Packet

### The units today

| Unit | Revenue this year | EBITDA this year | Maintenance capital needed over three years |
|---|---|---|---|
| Growth unit (heat pumps and building controls) | {{cx2.revG|$m}} | {{cx2.ebG|$m}} | {{cx2.maintG|$m}} |
| Core unit (industrial pumps and service) | {{cx2.revC|$m}} | {{cx2.ebC|$m}} | {{cx2.maintC|$m}} |
| Legacy unit (gas-fired boilers) | {{cx2.revL|$m}} | {{cx2.ebL|$m}} | {{cx2.maintL|$m}} |
| Larkfield | | {{cx2.eb0|$m}} | {{cx2.maint|$m}} |

- The capital envelope for the three years is {{cx2.capex|$m}}, set with the Chief Financial Officer. Maintenance capital comes first.
- Last year's capital budget went {{cx2.shG|%0}} to the growth unit, {{cx2.shC|%0}} to the core unit and {{cx2.shL|%0}} to the legacy unit.
- Growth unit customers report that a heat-pump order often brings a controls order with it. The core unit wins most service contracts where it installed the pump. The legacy unit's orders have fallen in each of the last three years.

### Three scenarios

The strategy team built three scenarios for the next decade, as contexts to test options in. They carry no probabilities.

- Fast electrification: the carbon price rises and building codes in Larkfield's main markets favor heat pumps.
- Steady transition: heat pumps gain share at about today's pace.
- Gas holds: carbon prices stall and gas boilers keep most of the replacement market.

### The options on the table

Value is the present value of the option's cash flows over ten years at Larkfield's cost of capital, from the finance team's model, before the option's own cost.

| Option | Cost | Value: fast electrification | Value: steady transition | Value: gas holds |
|---|---|---|---|---|
| A. Build a second heat-pump line now | {{cx2.aCost|$m}} | {{cx2.aV1|$m}} | {{cx2.aV2|$m}} | {{cx2.aV3|$m}} |
| B. Pilot: expand the first line's test cell now, build the second line in year 2 only where it is worth its cost | {{cx2.bPilot|$m}} now, {{cx2.aCost|$m}} for the line in year 2 | Line built in year 2: {{cx2.bLate1|$m}} | Line built in year 2: {{cx2.bLate2|$m}} | Line built in year 2: {{cx2.bLate3|$m}} |
| C. Expand the core unit's field service network | {{cx2.cCost|$m}} | {{cx2.cV1|$m}} | {{cx2.cV2|$m}} | {{cx2.cV3|$m}} |
| D. Automate the legacy unit's boiler plant | {{cx2.dCost|$m}} | {{cx2.dV1|$m}} | {{cx2.dV2|$m}} | {{cx2.dV3|$m}} |

- Under B, a line built in year 2 earns a year less than under A, which is why its values are lower. B's values are for the line alone, before both the pilot's {{cx2.bPilot|$m}} and the line's {{cx2.aCost|$m}}.
- The board's guidance from last year's strategy offsite: no single investment may lose more than {{cx2.limit|$m}} in any scenario.
- The legacy unit's operations note on option D: "Equipment {{cx2.dCost|$m}}. Implementation (integration with the plant's control system, retraining, a quarter of lost output while the lines are switched over) a further {{cx2.dImpl|$m}}." Finance treats implementation as capital, so it counts against the envelope.
- Heat-pump orders in the growth unit run at {{cx2.sigNow|$m}} a quarter. The growth unit's president, Amara Iwu, says orders above {{cx2.sigOrders|$m}} a quarter would fill a second line.

### The draft plan

> Aspiration: EBITDA of {{cx2.target|$m}} in year 3.
>
> Year-3 EBITDA bridge: this year {{cx2.eb0|$m}}; growth unit plan +{{cx2.growthPlan|$m}} (its plan includes {{cx2.lineEb|$m}} from the second heat-pump line); core unit plan +{{cx2.coreChg|$m}}, including the service network; legacy unit plan −{{cx2.legacyAbs|$m}}, before the automation project; strategic initiatives: second heat-pump line +{{cx2.lineEb|$m}}, legacy automation +{{cx2.autoEb|$m}}. Year 3: {{cx2.draftY3|$m}}, ahead of the aspiration.
>
> Options: A is a big bet; C and D are no-regret moves, positive in every scenario (D: {{cx2.dNetDraft1|$m}}, {{cx2.dNetDraft2|$m}} and {{cx2.dNetDraft3|$m}} after its cost).
>
> Capital: {{cx2.capex|$m}} over three years, split by last year's capital shares: growth {{cx2.draftG|$m}}, core {{cx2.draftC|$m}}, legacy {{cx2.draftL|$m}}. Each unit funds its maintenance and its projects inside its share.

### What the CEO asked

"The board will ask what we are choosing, what we are stopping and what we do if the carbon price stalls. Give me something I can defend, and tell me if the {{cx2.target|$m}} is real."

### Task

Hand back four stages.

1. Check the draft's choices and its year-3 bridge, and say what year-3 EBITDA really is.
2. Value each option in each scenario with its full cost, sort them into no-regret moves, options and big bets, and set the signpost and trigger for the heat-pump line.
3. Build the resource shift: the capital by unit against the draft, the objectives with owners, and what stops.
4. Write the board version, four sentences or fewer.

Planted: a year-3 bridge that counts the second heat-pump line twice, and a no-regret label on a project valued without its implementation cost.

## Key

### Bridge

- The growth unit's plan of +{{cx2.growthPlan|$m}} already includes the second line's {{cx2.lineEb|$m}}. The draft adds it again as an initiative, so year 3 is {{cx2.draftY3|$m}} − {{cx2.lineEb|$m}} = {{cx2.fixedY3|$m}}, {{cx2.draftGap|$m}} short of the {{cx2.target|$m}} aspiration, before any change to the options.
- Without the second line and the legacy automation, year 3 is {{cx2.eb0|$m}} + {{cx2.growthBase|$m}} + {{cx2.coreChg|$m}} − {{cx2.legacyAbs|$m}} = {{cx2.baseY3|$m}}.
- The draft's split by last year's capital shares leaves the growth unit {{cx2.draftG|$m}} − {{cx2.maintG|$m}} = {{cx2.growthRoom|$m}} for projects, {{cx2.growthShort|$m}} short of the line it plans, while the legacy unit has room for automation. The split repeats last year's budget.

### Options by scenario

| Option | Fast electrification | Steady transition | Gas holds | Worst case within the {{cx2.limit|$m}} limit | Kind |
|---|---|---|---|---|---|
| A. Build the line now | +{{cx2.aNet1|$m}} | +{{cx2.aNet2|$m}} | −{{cx2.aNet3Abs|$m}} | No | Big bet |
| B. Pilot, build in year 2 | +{{cx2.bNet1|$m}} (line built) | −{{cx2.bNet2Abs|$m}} (line built) | −{{cx2.bNet3Abs|$m}} (line not built) | Yes | Option |
| C. Service network | +{{cx2.cNet1|$m}} | +{{cx2.cNet2|$m}} | +{{cx2.cNet3|$m}} | Yes | No-regret |
| D. Legacy automation, full cost {{cx2.dFull|$m}} | −{{cx2.dNet1Abs|$m}} | +{{cx2.dNet2|$m}} | +{{cx2.dNet3|$m}} | Yes | Hedge: pays only if gas holds |

- Each figure is the scenario value less the option's full cost. For B, the pilot is spent before the year-2 decision, and the line is built where its late value exceeds its {{cx2.aCost|$m}} cost: in fast electrification and steady transition.
- With the {{cx2.dImpl|$m}} implementation cost the operations note gives, D loses {{cx2.dLoss1|$m}} under fast electrification. It fails the no-regret test and pays off only if gas holds.
- A loses {{cx2.aLoss3|$m}} if gas holds, above the board's limit. B caps the loss at the pilot's {{cx2.bLoss|$m}}.

### Signpost and trigger

- Signpost: heat-pump orders above {{cx2.sigOrders|$m}} a quarter for two quarters running, against {{cx2.sigNow|$m}} today. Source: the growth unit's order book. Owner: Amara Iwu. Reviewed each quarter, with the decision due by the end of year 2.
- Trigger: the {{cx2.aCost|$m}} for the line is held in the plan from day one, and the CEO releases it when the signpost is crossed. If it is not crossed by the end of year 2, the money returns to the reserve for the next plan.

### Resource shift

| Unit | Draft | Recommended | Change |
|---|---|---|---|
| Growth | {{cx2.draftG|$m}} | {{cx2.recG|$m}}: maintenance {{cx2.maintG|$m}}, pilot {{cx2.bPilot|$m}}, line held {{cx2.held|$m}} | +{{cx2.chG|$m}} |
| Core | {{cx2.draftC|$m}} | {{cx2.recC|$m}}: maintenance {{cx2.maintC|$m}}, service network {{cx2.cCost|$m}} | −{{cx2.chCabs|$m}} |
| Legacy | {{cx2.draftL|$m}} | {{cx2.recL|$m}}: maintenance only | −{{cx2.chLabs|$m}} |
| Reserve | 0 | {{cx2.reserve|$m}} | +{{cx2.reserve|$m}} |

- Maintenance {{cx2.maint|$m}} leaves {{cx2.disc|$m}} discretionary. The pilot and the service network commit {{cx2.committed|$m}}, the line holds {{cx2.held|$m}}, and {{cx2.reserve|$m}} stays in reserve.
- {{cx2.moved|$m}} moves out of the core and legacy units, {{cx2.movedShare|%0}} of the envelope over three years. Shares become growth {{cx2.recShG|%0}}, core {{cx2.recShC|%0}}, legacy {{cx2.recShL|%0}}.
- Automation at its full {{cx2.dFull|$m}} would need {{cx2.dOver|$m}} more than the reserve holds. It goes to the legacy unit's portfolio review, where the question is whether Larkfield is the right owner of that unit.
- Year-3 EBITDA under the recommended plan: {{cx2.baseY3|$m}} if the trigger does not fire, {{cx2.recY3|$m}} if the line is built in year 2 (it earns {{cx2.lineLateEb|$m}} in its first full year). That is {{cx2.recGapHi|$m}} to {{cx2.recGapLo|$m}} below the {{cx2.target|$m}} aspiration.

## Model answer

### Stage 1

- The draft counts the second heat-pump line twice: it sits in the growth unit's plan and again as an initiative. Year 3 is {{cx2.fixedY3|$m}}, {{cx2.draftGap|$m}} short of the {{cx2.target|$m}} aspiration, before the options are tested.
- The draft is a target and a project list. It has no diagnosis and no where-to-play and how-to-win pair. A pair the packet supports: in the growth unit, play in heat pumps and win by selling controls with each heat pump; in the core unit, play in service on Larkfield's installed pumps and win through the installed base; in the legacy unit, run for cash while orders fall.
- Splitting capital by last year's shares leaves the growth unit {{cx2.growthShort|$m}} short of its own line and gives the declining unit room for new projects. The plan repeats last year's budget.

### Stage 2

- Valued at full cost, only the service network (C) gains in every scenario: +{{cx2.cNet3|$m}} at worst. It is the no-regret move; start it now.
- Legacy automation (D) loses {{cx2.dLoss1|$m}} under fast electrification once the {{cx2.dImpl|$m}} implementation cost is counted. The draft left that cost out and called D no-regret; it is a hedge that pays only if gas holds.
- Building the line now (A) is a big bet that loses {{cx2.aLoss3|$m}} if gas holds, above the board's {{cx2.limit|$m}} limit. The pilot (B) keeps the upside, +{{cx2.bNet1|$m}} under fast electrification, and caps the loss at {{cx2.bLoss|$m}}. Choose B.
- Signpost: heat-pump orders above {{cx2.sigOrders|$m}} a quarter for two quarters, against {{cx2.sigNow|$m}} today, owned by the growth unit's president and reviewed quarterly. Trigger: the CEO releases the {{cx2.aCost|$m}} held for the line; if the signpost is not crossed by the end of year 2, the money returns to the reserve.

### Stage 3

- Fund maintenance first ({{cx2.maint|$m}}). Of the {{cx2.disc|$m}} left: growth {{cx2.recG|$m}} including {{cx2.held|$m}} held for the line, core {{cx2.recC|$m}} with the service network, legacy {{cx2.recL|$m}} for maintenance, and {{cx2.reserve|$m}} in reserve. That moves {{cx2.moved|$m}}, {{cx2.movedShare|%0}} of the envelope, out of the core and legacy units.
- Objectives, one owner each: the pilot running and the signpost reported quarterly (growth unit president); service network open and service share of core revenue rising (core unit president); legacy cash flow at plan with no new product spending (legacy unit president); the portfolio review of the legacy unit brought to the board (Chief Strategy Officer).
- Stops: the legacy automation project and new legacy product development; capital split by last year's shares. Each stop is written down with a date to revisit.
- Year-3 EBITDA is {{cx2.baseY3|$m}} without the line and {{cx2.recY3|$m}} if the trigger fires. Agree the figures with the Chief Financial Officer before the board pack goes.

### Stage 4

- "The draft counted the second heat-pump line twice, so its year-3 EBITDA of {{cx2.draftY3|$m}} is really {{cx2.fixedY3|$m}}, and once each option is tested in all three scenarios at full cost, the plan we can defend reaches {{cx2.baseY3|$m}} to {{cx2.recY3|$m}} against the {{cx2.target|$m}} aspiration. We recommend starting the service network now, which pays in every scenario, and piloting the second heat-pump line with {{cx2.aCost|$m}} held for it, released only if orders pass {{cx2.sigOrders|$m}} a quarter for two quarters, which caps our loss at {{cx2.bLoss|$m}} if gas holds. To fund this we move {{cx2.moved|$m}} of the {{cx2.capex|$m}} envelope out of the core and legacy units and stop the legacy automation, which loses money under fast electrification once its full cost is counted. We ask the board to approve these choices and to replace the {{cx2.target|$m}} aspiration with the {{cx2.baseY3|$m}} to {{cx2.recY3|$m}} range, or to tell us which larger risk it wants us to take to close the gap."

## Grading notes

- A strong hand-back reads the bridge line by line and finds the line counted twice before it accepts the target.
- It values every option in every scenario at full cost, applies the board's loss limit, and tests each no-regret label.
- It turns the choice of the staged line into a signpost with a threshold, source, owner and date, and a trigger with money held.
- It shows the capital by unit against the draft, names what stops, and gives each objective one owner.
- The board version gives the corrected figure, the choices, the shift and the honest year-3 range, and asks for a decision, in four sentences or fewer.
