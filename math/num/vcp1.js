// vcp1 numbers: worked examples in "Value capture and benefit tracking" at Larkfield Industrial (fictional). Inputs, then
// everything derived. Python twin: vcp1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // vcp1-1: one plant's cost against three baselines after volume rose
  const fixed = 50000000, varRate = 70, baseUnits = 1000000, actUnits = 1100000, actCost = 121000000;
  const baseCost = fixed + varRate * baseUnits;
  const staticGap = actCost - baseCost;                 // costs rose by this much against last year's total
  const unitBase = baseCost / baseUnits, unitAct = actCost / actUnits;
  const perUnitSave = (unitBase - unitAct) * actUnits;  // overstates: treats fixed cost as if it grew with volume
  const flexBase = fixed + varRate * actUnits, flexSave = flexBase - actCost;
  const volPct = actUnits / baseUnits - 1;
  // vcp1-2 and vcp1-3: the program's value walk, in dollars of annual run rate
  const planned = 48000000, booked = 41000000;
  const lkBack = 3000000, lkDisc = 2500000, lkReinv = 2000000, lkInput = 1500000;
  const leak = lkBack + lkDisc + lkReinv + lkInput, realized = booked - leak;
  const ctrl = lkBack + lkDisc + lkReinv;
  const bookedOfPlan = booked / planned, realOfBooked = realized / booked, realOfPlan = realized / planned;
  const leakPct = leak / booked, ctrlPct = ctrl / booked, planGap = planned - booked;
  return { fixed, varRate, baseUnits, actUnits, actCost, baseCost, staticGap, unitBase, unitAct, perUnitSave, flexBase, flexSave, volPct,
    planned, booked, lkBack, lkDisc, lkReinv, lkInput, leak, realized, ctrl, bookedOfPlan, realOfBooked, realOfPlan, leakPct, ctrlPct, planGap };
} };
