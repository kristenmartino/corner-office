// CXL-1 numbers: a board chair who wants faster results (Larkfield Industrial, fictional). Python twin: cl1.py, written
// separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const monthsIn = 7, callWeeks = 3, boardWeeks = 6, teamDays = 30, dirs = 2;
  const revenue = 1600000000, margin = 0.08, peerMargin = 0.115, holderPct = 0.065;
  const target = 40000000, targetMonth = 24, milestone = 9000000, saved = 12000000;
  const staff = 6200, cutPct = 0.1;
  const gapPts = peerMargin - margin, gapDollars = gapPts * revenue, ahead = saved - milestone, cutRoles = staff * cutPct, revMn = revenue / 1e6;
  return { monthsIn, callWeeks, boardWeeks, teamDays, dirs, revenue, margin, peerMargin, holderPct, target, targetMonth, milestone, saved, staff, cutPct, gapPts, gapDollars, ahead, cutRoles, revMn };
} };
