// scn1 numbers: the staged bet in "Scenarios and strategic options" (scn1-3) at Larkfield Industrial (fictional).
// Inputs, then everything derived. Two equally likely demand cases, no discounting. Python twin: scn1.py, written
// separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const pStrong = 0.5, buildCost = 100000000, valStrong = 180000000, valWeak = 40000000;
  const pilotCost = 8000000, valStrongLate = 165000000;
  // Build now: the plant is built in both cases
  const evCommit = pStrong * valStrong + (1 - pStrong) * valWeak - buildCost;
  const lossWeakCommit = buildCost - valWeak;
  // Stage: pay for the pilot, build only if demand proves strong
  const evStaged = pStrong * (valStrongLate - buildCost) - pilotCost;
  const stageGain = evStaged - evCommit;
  const lossWeakStaged = pilotCost;
  const lossAvoided = lossWeakCommit - lossWeakStaged;
  // The pilot cost at which the two plans are worth the same
  const pilotBreak = pStrong * (valStrongLate - buildCost) - evCommit;
  return { pStrong, buildCost, valStrong, valWeak, pilotCost, valStrongLate, evCommit, lossWeakCommit, evStaged, stageGain,
    lossWeakStaged, lossAvoided, pilotBreak };
} };
