// CX-1 numbers: first 90 days as CEO at Larkfield Industrial (fictional). Inputs, then everything derived. Python twin:
// cx1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // The three units last year (revenue, operating profit, invested capital, revenue growth)
  const revG = 300000000, revC = 900000000, revL = 400000000;
  const opG = 48000000, opC = 117000000, opL = 12000000;
  const capG = 250000000, capC = 700000000, capL = 300000000;
  const growG = 0.14, growC = 0.02, growL = -0.06, shrinkL = -growL;
  const corp = 49000000, tax = 0.25, wacc = 0.09;
  const rev = revG + revC + revL, opUnits = opG + opC + opL, opCo = opUnits - corp, cap = capG + capC + capL;
  const revMn = rev / 1e6, capMn = cap / 1e6;   // printed as $1,600.0M
  const marG = opG / revG, marC = opC / revC, marL = opL / revL;
  const marginStated = opUnits / rev, marginTrue = opCo / rev;
  // Returns after tax against the cost of capital (cpa1-2)
  const nopG = opG * (1 - tax), nopC = opC * (1 - tax), nopL = opL * (1 - tax);
  const roicG = nopG / capG, roicC = nopC / capC, roicL = nopL / capL;
  const epG = nopG - wacc * capG, epC = nopC - wacc * capC, epLossL = wacc * capL - nopL;
  const roicStated = opUnits * (1 - tax) / cap, nopCo = opCo * (1 - tax), roicCo = nopCo / cap, epLossCo = wacc * cap - nopCo;
  // Last year's plan for the legacy unit
  const planL = 20000000, missL = planL - opL, missPct = missL / planL;
  // The listening tour so far
  const mgrs = 36, mgrsAgree = 30, front = 10, frontAgree = 3, cust = 6, custAgree = 1, custLate = 5;
  const outside = front + cust, outsideAgree = frontAgree + custAgree;
  const heard = mgrs + outside, heardAgree = mgrsAgree + outsideAgree;
  const agreeStated = mgrsAgree / mgrs, agreeTrue = heardAgree / heard, agreeOutside = outsideAgree / outside;
  // Delivery, the rebrand and the team
  const onTime = 0.81, onTimePromise = 0.95, onTimeFix = 0.92, fixCost = 1200000, rebrand = 6000000;
  const directs = 8, directors = 9;
  return { revG, revC, revL, opG, opC, opL, capG, capC, capL, growG, growC, growL, shrinkL, corp, tax, wacc, rev, opUnits, opCo, cap, revMn, capMn,
    marG, marC, marL, marginStated, marginTrue, nopG, nopC, nopL, roicG, roicC, roicL, epG, epC, epLossL, roicStated, nopCo, roicCo, epLossCo,
    planL, missL, missPct, mgrs, mgrsAgree, front, frontAgree, cust, custAgree, custLate, outside, outsideAgree, heard, heardAgree, agreeStated, agreeTrue, agreeOutside,
    onTime, onTimePromise, onTimeFix, fixCost, rebrand, directs, directors };
} };
