// CX-5 numbers: a transformation case for the board at Larkfield Industrial (fictional). Inputs, then everything
// derived. Python twin: cx5.py, written separately. All figures invented. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // The draft board page: year-one value by initiative, annual run rate in dollars (planned L2, booked L4, realized L5)
  const pProc = 24000000, bProc = 21000000, rProc = 17000000;
  const pLog = 10000000, bLog = 8000000, rLog = 6000000;
  const pPlant = 12000000, bPlant = 12000000, rPlant = 13500000;
  const pPrice = 9000000, bPrice = 6000000, rPrice = 5000000;
  const pShared = 8000000, bShared = 4500000, rShared = 3500000;
  const pPortal = 8000000, bPortal = 1000000, rPortal = 0;
  const dP = pProc + pLog + pPlant + pPrice + pShared + pPortal;
  const dB = bProc + bLog + bPlant + bPrice + bShared + bPortal;
  const dR = rProc + rLog + rPlant + rPrice + rShared + rPortal;
  // The freight contract sits in both Procurement's and Logistics network's figures
  const fP = 3000000, fB = 3000000, fR = 2400000;
  // The plant consolidation's realized claim, read three ways (vcp1-1's method; this plant's own figures)
  const fixed = 40000000, varRate = 55, baseUnits = 800000, actUnits = 880000, actCost = 78900000;
  const baseCost = fixed + varRate * baseUnits, unitBase = baseCost / baseUnits, unitAct = actCost / actUnits;
  const perUnitSave = (unitBase - unitAct) * actUnits, flexBase = fixed + varRate * actUnits, flexSave = flexBase - actCost;
  const staticSave = baseCost - actCost, volPct = actUnits / baseUnits - 1, plantOver = perUnitSave - flexSave;
  // Corrected value walk
  const P = dP - fP, B = dB - fB, R = dR - fR - plantOver;
  const bookedOfPlan = B / P, realOfBooked = R / B, realOfPlan = R / P, delivery = P - B, leak = B - R, leakPct = leak / B, overstated = dR - R;
  // Ambition: the board's year-three target and Larkfield's own year-one conversion from the idea log (L1)
  const target = 150000000, l1Hist = 100000000, keep = R / l1Hist, gap = target - R, l1Need = gap / keep;
  const pipe = 180000000, pipeYield = pipe * keep, l1Short = l1Need - pipe, endR = R + pipeYield, endPct = endR / target;
  const draftKeep = dR / l1Hist, draftNeed = (target - dR) / draftKeep, draftShort = draftNeed - pipe;
  // The checkpoint: three calls
  const adoptAct = 0.08, adoptPlan = 0.40, portalRR = 3500000, yearsLeft = 2, portalLeft = portalRR * yearsLeft, portalOdds = 0.2, portalExp = portalLeft * portalOdds, portalSpend = 5000000, portalSunk = 4000000;
  const priceQ1 = 3000000, siteA = 2500000, siteB = 2500000, siteC = 3000000, sharedNew = siteA + siteB;
  const planAfter = P - (pShared - sharedNew) - (pPortal - bPortal);
  return { pProc, bProc, rProc, pLog, bLog, rLog, pPlant, bPlant, rPlant, pPrice, bPrice, rPrice, pShared, bShared, rShared, pPortal, bPortal, rPortal, dP, dB, dR,
    fP, fB, fR, fixed, varRate, baseUnits, actUnits, actCost, baseCost, unitBase, unitAct, perUnitSave, flexBase, flexSave, staticSave, volPct, plantOver,
    P, B, R, bookedOfPlan, realOfBooked, realOfPlan, delivery, leak, leakPct, overstated,
    target, l1Hist, keep, gap, l1Need, pipe, pipeYield, l1Short, endR, endPct, draftKeep, draftNeed, draftShort,
    adoptAct, adoptPlan, portalRR, yearsLeft, portalLeft, portalOdds, portalExp, portalSpend, portalSunk, priceQ1, siteA, siteB, siteC, sharedNew, planAfter };
} };
