// tfo1 numbers: the stage-gate pipeline in "The transformation office" at Larkfield Industrial (fictional). Stage drops
// are the averages Bucy, Fagan, Maraite and Piaia report (McKinsey, 2017), each relative to the stage before. Inputs,
// then everything derived. Python twin: tfo1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const d12 = 0.45, d23 = 0.13, d34 = 0.28, d45 = 0.09;      // average drop in the estimate between gates
  const keep = (1 - d12) * (1 - d23) * (1 - d34) * (1 - d45); // share of an L1 estimate that reaches L5
  const lost = 1 - keep, multiple = 1 / keep;
  const target = 60000000;                                     // Larkfield's realized-savings target
  const l1 = target / keep, l2 = l1 * (1 - d12), l3 = l2 * (1 - d23), l4 = l3 * (1 - d34), l5 = l4 * (1 - d45);
  const shortL1 = target;                                      // a pipeline sized to the target at L1
  const shortL5 = shortL1 * keep;                              // what that pipeline delivers on average
  return { d12, d23, d34, d45, keep, lost, multiple, target, l1, l2, l3, l4, l5, shortL1, shortL5 };
} };
