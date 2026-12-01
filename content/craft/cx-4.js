// Craft packet CX-4 (study-kit loadCraft), Phase 4a, outline approved by Kristen Dec 1, 2026. Chief Transformation
// Officer lane. Markdown source craft-src/cx-4-turnaround-plan.md; numbers from math/num/cx4.js. Larkfield Industrial
// and its people are fictional. Study material, not legal advice. Draft until Kristen reviews.
'use strict';
const FACTS = 'Every figure used traces to the packet or the lessons, or is labelled an assumption';
module.exports = { id: 'CX-4', file: 'cx-4-turnaround-plan.md', status: 'Draft', lane: 'chief-transformation-officer', section: 'cases', levels: ['director', 'vp', 'c-level'],
  kind: 'Turnaround case', title: 'A turnaround plan: a cash forecast short of interest, levers counted twice and lenders at the door', role: 'Chief Transformation Officer',
  stages: [
    { id: 'CX-4.1', level: 'director', title: 'Correct the 13-week cash forecast', parts: [1], model: ['Stage 1', 'Cash forecast'], lessons: ['trn1-2', 'trn1-1'],
      checklist: ['Finds the quarterly interest missing from week {{cx4.intWeek}}: {{cx4.debt|$m}} × {{cx4.rate|%0}} ÷ 4 = {{cx4.interest|$m}}',
        'Shows corrected cash below the {{cx4.floor|$m}} minimum from week {{cx4.firstBreach}}, for {{cx4.weeksBelow}} weeks',
        'Gives the lowest corrected balance, {{cx4.cLow|$m}} in week {{cx4.cLowWeek}}, {{cx4.cShort|$m}} under the minimum, against treasury\'s {{cx4.tLow|$m}}',
        'Reads the timing week by week: the quarter\'s net outflow is only {{cx4.netFlow|$m}}, and the low week decides the breach',
        'Asks for a weekly roll-forward tied to the facility schedule, with forecast against actual and each gap explained', FACTS] },
    { id: 'CX-4.2', level: 'vp', title: 'Size the levers and test the leverage covenant', parts: [2], model: ['Stage 2', 'Levers', 'Leverage covenant'], lessons: ['trn1-2', 'cpa1-5', 'trn1-1'],
      checklist: ['Finds the receivables counted twice (the days-sales cut is the overdue collection) and cuts the list from {{cx4.leverStated|$m}} to {{cx4.leverNoDup|$m}}',
        'Keeps the {{cx4.supplier|$m}} supplier stretch out of the base case, since suppliers who see distress can shorten terms; base levers {{cx4.leverBase|$m}}',
        'With the base levers, gives the lowest balance as {{cx4.lLow|$m}} in week {{cx4.lLowWeek}}, {{cx4.lHead|$m}} above the minimum',
        'Tests leverage at quarter end: {{cx4.netDebt|$m}} of net debt over {{cx4.ebitda|$m}} of EBITDA is {{cx4.lev|x2}}, against {{cx4.maxLev|x1}}',
        'States the gap as {{cx4.excess|$m}} of net debt over the {{cx4.maxNetDebt|$m}} allowed, or EBITDA of {{cx4.ebitdaNeed|$m}} needed',
        'Concludes the levers keep the cash covenant and leave leverage breached at a second test (it was {{cx4.lev0|x2}} at the last), so the forbearance must cover both', FACTS] },
    { id: 'CX-4.3', level: 'vp', title: 'The first 100 days, the lenders and the restructuring choice', parts: [3], model: ['Stage 3', 'First 100 days', 'Forbearance and the restructuring choice'], lessons: ['trn1-3', 'trn1-4', 'trn1-5'],
      checklist: ['Counts the {{cx4.fee|$m}} fee in the cash view: paid in week {{cx4.feeWeek}} it leaves cash {{cx4.fShort|$k}} under the minimum, so asks for it at the amendment or finds the cash',
        'Asks for a forbearance that covers the week-13 test and runs past the day-{{cx4.planDay}} plan (the offer\'s {{cx4.forbDays}} days from day {{cx4.signDay}} end on day {{cx4.forbEnd}}, before the test on day {{cx4.testDay}} and the plan) and refuses long-term concessions for short-term relief',
        'Takes the out-of-court path first (more than half the commitments needed; the three largest lenders hold {{cx4.top3|%0}}) with chapter 11 as the fallback led by counsel, and says this is not legal advice',
        'Reads the legacy unit as a business-model problem and tests a sale at {{cx4.legacyBid|$m}}: pro forma leverage {{cx4.pfLev|x2}}, about six months to close',
        'Sets the first 100 days: central approval of payments over {{cx4.payCap|$}}, the weekly forecast, a diagnostic by week six and a plan the lenders can fund by day {{cx4.planDay}}',
        'Splits the roles: the Chief Restructuring Officer leads the lenders; the Chief Transformation Officer owns the operating plan; each stakeholder group gets one owner and one message', FACTS] },
    { id: 'CX-4.4', level: 'c-level', title: 'Note to the board', parts: [4], model: ['Stage 4'], lessons: ['xto1-2', 'trn1-3'],
      checklist: ['Gives the corrected cash low and why it differs from treasury\'s', 'Gives the base levers and the headroom they leave', 'Says the leverage covenant will be breached at quarter end and what is asked of the lenders',
        'Names the legacy sale as the operating move, with its pro forma leverage', 'Fits in three sentences', FACTS] }
  ] };
