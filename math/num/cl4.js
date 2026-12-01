// CXL-4 numbers: an executive team member who must be replaced (Larkfield Industrial, fictional). Python twin: cl4.py,
// written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const unitRevenue = 900e6, plan1 = 108e6, plan2 = 112e6, plan3 = 116e6, actual1 = 86e6, actual2 = 83e6, actual3 = 79e6;
  const capexBefore = 40e6, capexAfter = 30e6, capexTraced = 9e6, customerRev = 162e6;
  const base = 520000, bonusTarget = 0.7, severanceMonths = 12, unvested = 1.2e6;
  const tenureYears = 14, renewalMonths = 4, vestMonths = 5, handoverAfter = 2, disclosureDays = 4;
  const adviserMonths = renewalMonths + handoverAfter, adviserPay = base * adviserMonths / 12;
  const miss1 = 1 - actual1 / plan1, miss2 = 1 - actual2 / plan2, miss3 = 1 - actual3 / plan3;
  const planTotal = plan1 + plan2 + plan3, actualTotal = actual1 + actual2 + actual3, gapTotal = planTotal - actualTotal, missTotal = gapTotal / planTotal;
  const gap3 = plan3 - actual3, capexCut = 1 - capexAfter / capexBefore, capexShare = capexTraced / gap3, otherGap3 = gap3 - capexTraced;
  const customerShare = customerRev / unitRevenue;
  const severance = base * (1 + bonusTarget) * severanceMonths / 12;
  return { unitRevenue, plan1, plan2, plan3, actual1, actual2, actual3, miss1, miss2, miss3, planTotal, actualTotal, gapTotal, missTotal, gap3,
    capexBefore, capexAfter, capexCut, capexTraced, capexShare, otherGap3, customerRev, customerShare,
    base, bonusTarget, severanceMonths, severance, unvested, tenureYears, renewalMonths, vestMonths, handoverAfter, adviserMonths, adviserPay, disclosureDays };
} };
