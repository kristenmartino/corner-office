// trn1 numbers: the 13-week cash view in "Turnarounds" at Larkfield Industrial (fictional). Inputs, then everything
// derived. Python twin: trn1.py, written separately. All figures invented. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // trn1-2: weekly receipts and disbursements in dollars, the lenders' minimum cash, and one lever
  const opening = 6000000, floor = 2000000, lever = 200000;
  const rec = [3800000, 3600000, 3900000, 3500000, 3700000, 3600000, 3800000, 4000000, 3900000, 4100000, 4000000, 4200000, 4100000];
  const dis = [3900000, 4600000, 3800000, 4700000, 3900000, 5600000, 3900000, 4600000, 3800000, 4500000, 3800000, 4400000, 5200000];
  let cash = opening, low = Infinity, lowWeek = 0, firstBreach = 0, weeksBelow = 0, cash2 = opening, low2 = Infinity, low2Week = 0, totRec = 0, totDis = 0;
  for (let w = 0; w < 13; w++) {
    totRec += rec[w]; totDis += dis[w];
    cash += rec[w] - dis[w]; cash2 += rec[w] - dis[w] + lever;
    if (cash < low) { low = cash; lowWeek = w + 1; }
    if (cash2 < low2) { low2 = cash2; low2Week = w + 1; }
    if (cash < floor) { weeksBelow++; if (!firstBreach) firstBreach = w + 1; }
  }
  const closing = cash, deficit = -low, shortfall = floor - low, leverTotal = lever * 13, headroom2 = low2 - floor, netBurn = totDis - totRec;
  return { opening, floor, lever, totRec, totDis, netBurn, closing, low, deficit, lowWeek, firstBreach, weeksBelow, shortfall, leverTotal, low2, low2Week, headroom2 };
} };
