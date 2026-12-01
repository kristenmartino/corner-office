// Craft packet CX-5 (study-kit loadCraft), Phase 4a, outline approved by Kristen Dec 1, 2026. Chief Transformation
// Officer lane. Markdown source craft-src/cx-5-transformation-case.md; numbers from math/num/cx5.js. Larkfield Industrial
// and its people are fictional. Draft until Kristen reviews.
'use strict';
const FACTS = 'Every figure used traces to the packet or the lessons, or is labelled an assumption';
module.exports = { id: 'CX-5', file: 'cx-5-transformation-case.md', status: 'Draft', lane: 'chief-transformation-officer', section: 'cases', levels: ['director', 'vp', 'c-level'],
  kind: 'Board case', title: 'A transformation case for the board: a value walk to rebuild, a pipeline to size and stop rules to set', role: 'Chief Transformation Officer',
  stages: [
    { id: 'CX-5.1', level: 'director', title: 'Rebuild the value walk', parts: [1], model: ['Stage 1', 'Value walk', 'Plant baseline'], lessons: ['vcp1-2', 'vcp1-1', 'vcp1-3'],
      checklist: ['Finds the freight contract in both Procurement and Logistics network and keeps it once, in Procurement ({{cx5.fP|$m}} planned, {{cx5.fB|$m}} booked, {{cx5.fR|$m}} realized)',
        'Re-measures the plant on a baseline flexed for the {{cx5.volPct|%0}} volume rise: {{cx5.flexBase|$m}} − {{cx5.actCost|$m}} = {{cx5.flexSave|$m}}, against the {{cx5.perUnitSave|$m}} per-unit claim',
        'Gives the corrected walk: planned {{cx5.P|$m}}, booked {{cx5.B|$m}}, realized {{cx5.R|$m}}',
        'States the delivery gap ({{cx5.delivery|$m}}) and leakage ({{cx5.leak|$m}}, {{cx5.leakPct|%0}} of booked, above the 10 to 20 percent range)',
        'Shows the draft overstated realized value by {{cx5.overstated|$m}} and keeps booked value apart from savings', FACTS] },
    { id: 'CX-5.2', level: 'vp', title: 'Test the ambition and size the pipeline', parts: [2], model: ['Stage 2', 'Ambition and pipeline'], lessons: ['tfo1-2', 'tfo1-4'],
      checklist: ['Uses Larkfield\'s own corrected conversion, {{cx5.R|$m}} realized from {{cx5.l1Hist|$m}} at L1 ({{cx5.keep|%1}}), and states that it applies to new ideas only',
        'Sizes the need: {{cx5.gap|$m}} more realized value needs {{cx5.l1Need|$m}} at L1',
        'Shows the {{cx5.pipe|$m}} pipeline brings the year-three total to about {{cx5.endR|$m}}, {{cx5.endPct|%0}} of the target, {{cx5.l1Short|$m}} short at L1',
        'Notes the draft\'s {{cx5.draftKeep|%0}} conversion carries both errors and understates the need ({{cx5.draftNeed|$m}})',
        'Keeps the target owned by the CEO and the board and sets a dated ask to the units to fill the pipeline', FACTS] },
    { id: 'CX-5.3', level: 'vp', title: 'Governance, stop rules and the checkpoint calls', parts: [3], model: ['Stage 3', 'Governance', 'Checkpoint calls'], lessons: ['vcp1-4', 'tfo1-3', 'tfo1-4'],
      checklist: ['Stops the legacy service portal: {{cx5.adoptAct|%0}} adoption against {{cx5.adoptPlan|%0}}, and {{cx5.portalExp|$m}} of value ({{cx5.portalRR|$m}} a year over {{cx5.yearsLeft}} years at finance\'s odds) against {{cx5.portalSpend|$m}} still to spend',
        'Leaves the {{cx5.portalSunk|$m}} already spent out of the call',
        'Continues pricing discipline, with the slip in {{cx5.priceQ1|$m}} of first-quarter renewals',
        'Rescopes shared services to sites A and B ({{cx5.sharedNew|$m}} planned) and records planned value falling from {{cx5.P|$m}} to {{cx5.planAfter|$m}}',
        'Writes the stop rules before each checkpoint and says who decides: the office proposes, the CEO decides above an agreed size, finance signs off value',
        'Sets the rhythm: weekly office review, monthly steering chaired by the CEO, a quarterly board page with all three value lines', FACTS] },
    { id: 'CX-5.4', level: 'c-level', title: 'Note to the board', parts: [4], model: ['Stage 4'], lessons: ['xto1-2', 'vcp1-2'],
      checklist: ['Gives realized value after the corrections, with booked and planned beside it', 'States what the target needs at L1 against the pipeline held', 'Says what the board is asked to decide',
        'Names the stop and the rescope and the rules behind them', 'Fits in three sentences', FACTS] }
  ] };
