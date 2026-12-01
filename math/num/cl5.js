// CXL-5 numbers: a lender during the turnaround (Larkfield Industrial and Halverson Bank, fictional). Python twin:
// cl5.py, written separately. All figures invented. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const commit = 500000000, agentShare = 0.22, top3 = 0.58, fundShare = 0.14;
  const feeAskRate = 0.0075, feeRate = 0.005, feeAsk = commit * feeAskRate, fee = commit * feeRate, feeHalf = fee / 2;
  const miss1 = 3100000, miss2 = 2600000, varLimit = 1000000;
  const forbOffer = 60, forbWant = 120, planDay = 100, testDay = 91, diagWeek = 6, signWeek = 3;
  // One clock: days from today. Signing at the end of week 3; the checkpoint 60 days after signing; the diagnostic at the end of week 6
  const signDay = signWeek * 7, offerEnd = signDay + forbOffer, forbEnd = signDay + forbWant, checkDay = signDay + 60, diagDay = diagWeek * 7;
  const netDebt = 427700000, ebitda = 115000000, maxLev = 3.5, lev = netDebt / ebitda;
  const others = 1 - top3 - fundShare;
  return { commit, agentShare, top3, fundShare, others, feeAskRate, feeRate, feeAsk, fee, feeHalf, miss1, miss2, varLimit, forbOffer, forbWant, checkDay, planDay, testDay, diagWeek, signWeek, signDay, offerEnd, forbEnd, diagDay, netDebt, ebitda, maxLev, lev };
} };
