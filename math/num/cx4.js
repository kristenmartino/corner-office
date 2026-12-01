// CX-4 numbers: a turnaround plan at Larkfield Industrial (fictional). Inputs, then everything derived. Python twin:
// cx4.py, written separately. All figures invented. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // Treasury's 13-week cash forecast, in dollars (weeks 1 to 13), and the lenders' minimum cash
  const opening = 18000000, floor = 10000000;
  const rec = [24200000, 23600000, 24400000, 23800000, 23500000, 24700000, 24600000, 24000000, 23700000, 24500000, 24100000, 25000000, 24300000];
  const dis = [24600000, 24900000, 23800000, 24300000, 23400000, 26600000, 23900000, 24500000, 23600000, 25000000, 23900000, 24400000, 26000000];
  // The facility: drawn debt, yearly interest rate, interest paid quarterly in week 11 (left out of treasury's forecast)
  const debt = 440000000, rate = 0.08, intWeek = 11, interest = debt * rate / 4;
  // Levers the operating team listed (the receivables release appears twice: overdue collections and the days-sales cut)
  const capexWk = 300000, capexFrom = 2, overdue = 4000000, overdueFrom = 3, overdueTo = 6, dso = 4000000, supplier = 3000000;
  const capexWeeks = 13 - capexFrom + 1, capexTot = capexWk * capexWeeks;
  const leverStated = capexTot + overdue + dso + supplier, leverNoDup = leverStated - dso, leverBase = leverNoDup - supplier;
  // Forbearance offered by the lenders' agent: a fee on total commitments, paid on signing in week 3
  const commit = 500000000, feeRate = 0.005, fee = commit * feeRate, feeWeek = 3, forbDays = 60, planDay = 100;
  const undrawn = commit - debt, signDay = feeWeek * 7, forbEnd = signDay + forbDays, forbEndWeek = Math.ceil(forbEnd / 7), testDay = 13 * 7;
  const gapTest = testDay - forbEnd, gapPlan = planDay - forbEnd, advFee = 200000;
  const overdueWk = overdue / (overdueTo - overdueFrom + 1);
  const out = { opening, floor, debt, rate, intWeek, interest, capexWk, capexFrom, capexWeeks, capexTot, overdue, overdueWk, dso, supplier,
    leverStated, leverNoDup, leverBase, commit, feeRate, fee, feeWeek, forbDays, planDay, undrawn, signDay, forbEnd, forbEndWeek, testDay, gapTest, gapPlan, advFee };
  let t = opening, c = opening, totRec = 0, totDis = 0;
  let tLow = Infinity, tLowWeek = 0, cLow = Infinity, cLowWeek = 0, firstBreach = 0, weeksBelow = 0, lLow = Infinity, lLowWeek = 0, fLow = Infinity, fLowWeek = 0;
  for (let w = 1; w <= 13; w++) {
    const net = rec[w - 1] - dis[w - 1];
    totRec += rec[w - 1]; totDis += dis[w - 1];
    t += net; c += net - (w === intWeek ? interest : 0);
    out['r' + w] = rec[w - 1]; out['d' + w] = dis[w - 1]; out['t' + w] = t; out['c' + w] = c;
    if (t < tLow) { tLow = t; tLowWeek = w; }
    if (c < cLow) { cLow = c; cLowWeek = w; }
    if (c < floor) { weeksBelow++; if (!firstBreach) firstBreach = w; }
  }
  // Corrected forecast with the base levers, then with the forbearance fee as well
  let lc = opening, fc = opening, cumLever = 0;
  for (let w = 1; w <= 13; w++) {
    const net = rec[w - 1] - dis[w - 1] - (w === intWeek ? interest : 0);
    const lev = (w >= capexFrom ? capexWk : 0) + (w >= overdueFrom && w <= overdueTo ? overdueWk : 0);
    cumLever += lev; lc += net + lev; fc += net + lev - (w === feeWeek ? fee : 0);
    out['l' + w] = lc;
    if (lc < lLow) { lLow = lc; lLowWeek = w; }
    if (fc < fLow) { fLow = fc; fLowWeek = w; }
  }
  const netFlow = totDis - totRec, cShort = floor - cLow, lHead = lLow - floor, fShort = floor - fLow;
  // Leverage covenant at quarter end (week 13): net debt over the last twelve months' EBITDA, at most 3.5 times
  const eGrowth = 28000000, eCore = 95000000, eLegacy = -8000000, ebitda = eGrowth + eCore + eLegacy, maxLev = 3.5;
  const levFee = (debt - fc) / ebitda, netDebt0 = debt - opening, lev0 = netDebt0 / ebitda, netDebt = debt - lc, lev = netDebt / ebitda, maxNetDebt = maxLev * ebitda, excess = netDebt - maxNetDebt, ebitdaNeed = netDebt / maxLev;
  const legacyBid = 25000000, pfNetDebt = netDebt - legacyBid, pfEbitda = ebitda - eLegacy, pfLev = pfNetDebt / pfEbitda;
  // The syndicate: an amendment needs lenders holding more than half the commitments
  const lenders = 9, top3 = 0.58, payCap = 250000;
  return Object.assign(out, { totRec, totDis, netFlow, tLow, tLowWeek, cLow, cLowWeek, firstBreach, weeksBelow, cShort, cumLever, lLow, lLowWeek, lHead, fLow, fLowWeek, fShort,
    eGrowth, eCore, eLegacy, eLegacyLoss: -eLegacy, ebitda, maxLev, levFee, netDebt0, lev0, netDebt, lev, maxNetDebt, excess, ebitdaNeed, legacyBid, pfNetDebt, pfEbitda, pfLev, lenders, top3, payCap });
} };
