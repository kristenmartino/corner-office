# An investor-day narrative

Larkfield Industrial (fictional) is an industrial company listed in the United States with three business units: growth, core and legacy. You are its CEO. The board has approved a three-year plan that includes buying a small automation business for cash in year 1, and Larkfield holds an investor day in {{cx6.weeks}} weeks to present its strategy, capital allocation and targets. Investor relations and the strategy team have drafted the narrative and the capital slides. Figures, companies and people are invented. This packet is study material and not legal advice.

## Packet

### The board-approved plan

| | Year 0 (this year) | Year 1 | Year 2 | Year 3 |
|---|---|---|---|---|
| Revenue | ${{cx6.rev0Mn|1}}M | | | ${{cx6.rev3Mn|1}}M |
| EBITDA (earnings before interest, taxes, depreciation and amortization) | {{cx6.eb0|$m}} | {{cx6.eb1|$m}} | {{cx6.eb2|$m}} | {{cx6.eb3|$m}} |
| Cash from operations, after tax and interest | | {{cx6.cfo1|$m}} | {{cx6.cfo2|$m}} | {{cx6.cfo3|$m}} |
| Maintenance capital spending | | {{cx6.mcx|$m}} | {{cx6.mcx|$m}} | {{cx6.mcx|$m}} |
| Growth capital spending | | {{cx6.gcx|$m}} | {{cx6.gcx|$m}} | {{cx6.gcx|$m}} |
| Dividends | | {{cx6.div|$m}} | {{cx6.div|$m}} | {{cx6.div|$m}} |

The year-1 to year-3 figures include the acquired business, which costs {{cx6.acq|$m}} in year 1, paid with new borrowing, and adds {{cx6.acqEb|$m}} of EBITDA. Net debt at the end of year 0 is {{cx6.nd0|$m}}. The board's limit is net debt of at most {{cx6.limit|1}} times that year's EBITDA at every year-end. Its stress case for any capital plan: net debt at each year-end, measured against {{cx6.stressShare|%0}} of that year's planned EBITDA, must stay at or below {{cx6.limit|1}} times.

### The draft capital slide

> Over three years Larkfield will generate {{cx6.draftFcf|$m}} of free cash flow after growth investment ({{cx6.cfo|$m}} of cash from operations less {{cx6.gcxAll|$m}} of growth spending). We will return all of it: {{cx6.divAll|$m}} in dividends and {{cx6.draftBuyAll|$m}} in share buybacks, {{cx6.draftBuy1|$m}} a year from year 1. The acquisition is funded with debt, and net debt peaks at {{cx6.draftPeak|x1}} EBITDA ({{cx6.draftNd1|$m}} at the end of year 1 against {{cx6.eb3|$m}} of EBITDA). We commit to keeping net debt below {{cx6.tgtHi|1}} times EBITDA throughout the plan.

### The draft narrative and targets

> Our shares, at ${{cx6.price}}, are well below their value, and buying them back is the best use of our cash. By year 3 we will deliver earnings per share of ${{cx6.draftEps|2}}, an EBITDA margin of about {{cx6.margin3|%1}} and revenue of ${{cx6.rev3Mn|1}}M.

The strategy team's own valuation puts the shares at ${{cx6.valMid}}, within a range of ${{cx6.valLo}} to ${{cx6.valHi}} across its scenarios. The EBITDA margin is {{cx6.margin0|%1}} this year and {{cx6.margin3|%1}} in the plan's year 3.

### A note from the head of investor relations

"The CEO is hosting dinner for the {{cx6.holders}} largest shareholders a week before investor day. It would help to walk them through the three-year targets there, so nothing surprises them on the day."

### Task

Hand back four stages.

1. Check the cash behind the draft capital slide and say how much the plan can return without borrowing beyond the {{cx6.acq|$m}} that funds the acquisition.
2. Recompute leverage, test it against the board's limit and its stress case, and set a capital plan that keeps the limit.
3. Rewrite the narrative's capital and targets section, and say what happens to the dinner.
4. Write the note to the board, three sentences or fewer, on what changes before investor day.

Planted: free cash flow that leaves out maintenance capital spending, and a peak leverage ratio that divides year-1 net debt by year-3 EBITDA.

## Key

### Free cash flow

- Free cash flow is cash from operations less all capital spending: {{cx6.cfo|$m}} − {{cx6.mcxAll|$m}} maintenance − {{cx6.gcxAll|$m}} growth = {{cx6.fcf|$m}}, by year {{cx6.fcf1|$m}}, {{cx6.fcf2|$m}} and {{cx6.fcf3|$m}}. The draft's {{cx6.draftFcf|$m}} leaves out maintenance spending, which the business needs to keep running.

### Sources and uses

- "Without new borrowing" here means borrowing beyond the {{cx6.acq|$m}} that funds the acquisition, which the board has approved as debt. On that reading, after {{cx6.divAll|$m}} of dividends, {{cx6.buyRoom|$m}} is left for buybacks or debt paydown; repaying the acquisition debt from free cash flow as well would leave nothing for buybacks. The draft's {{cx6.draftBuyAll|$m}} of buybacks would borrow {{cx6.overBuy|$m}} to buy shares.
- Buybacks create value for holders who stay only below a value the company can defend. The strategy team's ${{cx6.valLo}} to ${{cx6.valHi}} range contains the ${{cx6.price}} price, so "well below their value" is a claim the evidence does not carry. Buybacks funded with new debt call for the most skepticism.

### Leverage

| Year-1 net debt and ratio | Net debt | Ratio |
|---|---|---|
| The draft's figure on year-3 EBITDA | {{cx6.draftNd1|$m}} | {{cx6.draftPeak|x2}} |
| The draft's net debt on year-1 EBITDA | {{cx6.draftNd1|$m}} | {{cx6.halfFix|x2}} |
| Both errors corrected, draft buybacks | {{cx6.nd1Draft|$m}} | {{cx6.lev1Draft|x2}} |
| No buyback in year 1 | {{cx6.nd1|$m}} | {{cx6.lev1|x2}} |

- The limit is tested at each year-end on that year's EBITDA. With the draft's buybacks, year 1 ends at {{cx6.lev1Draft|x2}}, above the board's {{cx6.limit|1}} times.
- With no buyback in year 1 and buybacks in years 2 and 3 of what free cash flow leaves after the dividend ({{cx6.buy2|$m}} and {{cx6.buy3|$m}}), net debt is {{cx6.nd1|$m}} at the end of year 1 and stays at {{cx6.nd3|$m}}, since what free cash flow leaves after the dividend goes to buybacks: ratios of {{cx6.lev1|x2}}, {{cx6.lev2|x2}} and {{cx6.lev3|x2}}. The promise of "below {{cx6.tgtHi|1}} times throughout" fails in year 1 even then.
- Stress case, at {{cx6.stressShare|%0}} of each year's planned EBITDA: year 1 ({{cx6.eb1s|$m}}) gives {{cx6.lev1s|x2}}, over the limit by {{cx6.cutNeeded|$m}} of net debt; years 2 and 3 pass at {{cx6.lev2s|x2}} and {{cx6.lev3s|x2}}. The plan leaves room for a fall of {{cx6.room|%1}} in year-1 EBITDA. Deferring year 1's growth spending of {{cx6.gcx|$m}} would cover the {{cx6.cutNeeded|$m}}, so it is the first lever, and the board sees that before it approves.

### Disclosure and targets

- The three-year targets are material nonpublic information until they are public. Walking the {{cx6.holders}} largest holders through them at dinner is a selective disclosure, and under Regulation FD an intentional one must be made public at the same time. The targets go out to everyone at once, by press release, a filing or a public webcast of the investor day, and the dinner covers only what is already public.
- The packet gives no share count, so the draft's ${{cx6.draftEps|2}} cannot be checked; any earnings-per-share figure would have to be rebuilt from net income and the share count after buybacks. A point figure three years out is also guidance on a number Larkfield cannot fully control. Give the drivers investors need to build their own forecasts: margin, capital spending, leverage and how cash will be used, with ranges.

## Model answer

### Stage 1

- Free cash flow over three years is {{cx6.fcf|$m}}: {{cx6.cfo|$m}} of cash from operations less {{cx6.mcxAll|$m}} of maintenance and {{cx6.gcxAll|$m}} of growth spending. The draft's {{cx6.draftFcf|$m}} leaves out maintenance spending.
- After {{cx6.divAll|$m}} of dividends, {{cx6.buyRoom|$m}} is left without borrowing beyond the acquisition debt. The draft's {{cx6.draftBuyAll|$m}} of buybacks would mean borrowing {{cx6.overBuy|$m}} to buy shares, on top of the acquisition.
- The case for buybacks rests on the shares being cheap, and our own range of ${{cx6.valLo}} to ${{cx6.valHi}} contains today's ${{cx6.price}}. Buybacks come after the dividend and debt paydown, and only when the board judges the price below a value we can defend.

### Stage 2

- The draft's {{cx6.draftPeak|x1}} divides year-1 net debt by year-3 EBITDA. On year-1 EBITDA, with the correct free cash flow and the draft's buybacks, net debt is {{cx6.nd1Draft|$m}}, {{cx6.lev1Draft|x2}}, above the board's limit of {{cx6.limit|1}} times.
- Recommended plan: no buyback in year 1; in years 2 and 3, buy back up to {{cx6.buy2|$m}} and {{cx6.buy3|$m}}, what free cash flow leaves after the dividend, if the price test is met. Leverage runs {{cx6.lev1|x2}}, {{cx6.lev2|x2}} and {{cx6.lev3|x2}}. Total returned over three years: {{cx6.returnAll|$m}}.
- In the board's stress case, year 1 reaches {{cx6.lev1s|x2}}; years 2 and 3 pass at {{cx6.lev2s|x2}} and {{cx6.lev3s|x2}}. The plan has room for a {{cx6.room|%1}} fall in year-1 EBITDA; past that, we defer growth spending first ({{cx6.gcx|$m}} a year), then the year-2 buyback.

### Stage 3

- The narrative: the strategy in three priorities, each with the reason; capital allocation in order (reinvest where returns beat our cost of capital, fund the acquisition, pay the dividend, pay down debt, then buy back shares only below a value we can defend); and the measures we will report each year.
- Targets as ranges and drivers: an EBITDA margin in a range around the plan's {{cx6.margin3|%1}} by year 3, from {{cx6.margin0|%1}} today; maintenance and growth spending; net debt at {{cx6.tgtLo|1}} to {{cx6.tgtHi|1}} times EBITDA by the end of year 2, after a peak of about {{cx6.lev1|x1}} following the acquisition. Drop the point earnings-per-share target: no share count was given to check it, and it would have to be rebuilt from net income and the share count after buybacks.
- Drop "well below their value". Say the board will review buybacks each year against our own valuation.
- The dinner goes ahead with no preview of the targets. Everything material is published once, to everyone, on investor day; the CFO and counsel review the deck and the likely questions first.

### Stage 4

- "The draft capital plan left out {{cx6.mcxAll|$m}} of maintenance spending and measured leverage on year-3 EBITDA; corrected, it would take net debt to {{cx6.lev1Draft|x2}} EBITDA at the end of year 1, above our {{cx6.limit|1}} times limit. I recommend no buyback in year 1 and buybacks of up to {{cx6.buyAll|$m}} in years 2 and 3 only if the price is below our own valuation, which keeps leverage at {{cx6.lev1|x2}} at its peak with room for a {{cx6.room|%1}} fall in EBITDA; beyond that, we defer growth spending first. At investor day we will give ranges and the drivers behind them, with no point earnings target, and the targets go to all investors at once, so the pre-event dinner will cover only public information."

## Grading notes

- A strong hand-back subtracts maintenance spending before it calls anything free cash flow, and sizes buybacks from what is left after the dividend.
- It measures leverage on the same year's EBITDA, tests it against the board's limit and the stress case, and names the first lever if the stress case comes true.
- It treats "our shares are undervalued" as a claim needing evidence, and the company's own range does not support it.
- It gives investors drivers and ranges, and makes every material target public to everyone at once.
- It stops the targets preview at the dinner.
- The board note gives the error, the corrected plan and the disclosure decision in three sentences.
