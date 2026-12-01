// cpa1 numbers: the capital allocation deck's worked examples at Larkfield Industrial (fictional). Money in $ millions
// except per-share values. Inputs, then everything derived. Python twin: cpa1.py, written separately. Draft until
// Kristen reviews.
'use strict';
module.exports = { compute() {
  // cpa1-1: a buyback above and below intrinsic value
  const firmValue = 1000, shares = 10, spend = 100, priceHi = 125, priceLo = 80;   // $M, millions of shares, $ per share
  const ivShare = firmValue / shares;
  const boughtHi = spend / priceHi, leftHi = shares - boughtHi, valHi = (firmValue - spend) / leftHi, lossHi = ivShare - valHi;
  const boughtLo = spend / priceLo, leftLo = shares - boughtLo, valLo = (firmValue - spend) / leftLo, gainLo = valLo - ivShare;
  const dividendShare = spend / shares, valDiv = (firmValue - spend) / shares;
  // cpa1-2: average return against the return on the next dollar
  const wacc = 0.09;
  const coreIc = 400, coreNopat = 60, coreAdd = 100, coreAddNopat = 6;
  const coreAvg = coreNopat / coreIc, coreInc = coreAddNopat / coreAdd, coreAfter = (coreNopat + coreAddNopat) / (coreIc + coreAdd);
  const coreEp = (coreInc - wacc) * coreAdd;
  const grIc = 200, grNopat = 16, grAdd = 100, grAddNopat = 14;
  const grAvg = grNopat / grIc, grInc = grAddNopat / grAdd, grAfter = (grNopat + grAddNopat) / (grIc + grAdd);
  const grEp = (grInc - wacc) * grAdd;
  const coreLoss = -coreEp, coreAvgOnAdd = coreAvg * coreAdd;                 // the charge-free and average-rate mistakes
  // cpa1-4: Sirower's test on an invented deal
  const synPv = 60, premium = 90, dealNpv = synPv - premium, dealLoss = -dealNpv, dealSum = synPv + premium;
  // cpa1-5: leverage against the board's limit
  const ebitda0 = 200, netDebt0 = 400, limit = 3, price = 250, acqEbitda = 40, drop = 0.15;
  const lev0 = netDebt0 / ebitda0;
  const netDebt1 = netDebt0 + price, ebitda1 = ebitda0 + acqEbitda, lev1 = netDebt1 / ebitda1;
  const headroom1 = limit * ebitda1 - netDebt1;
  const ebitda2 = ebitda1 * (1 - drop), lev2 = netDebt1 / ebitda2, cutNeeded = netDebt1 - limit * ebitda2;
  const maxDrop = 1 - netDebt1 / (limit * ebitda1);
  const keep = 1 - drop, levWrong = lev1 * keep;                                 // the mistake: scale the ratio by 0.85
  return { firmValue, shares, spend, priceHi, priceLo, ivShare, boughtHi, leftHi, valHi, lossHi, boughtLo, leftLo, valLo, gainLo, dividendShare, valDiv,
    wacc, coreIc, coreNopat, coreAdd, coreAddNopat, coreAvg, coreInc, coreAfter, coreEp, grIc, grNopat, grAdd, grAddNopat, grAvg, grInc, grAfter, grEp, coreLoss, coreAvgOnAdd, synPv, premium, dealNpv, dealLoss, dealSum,
    ebitda0, netDebt0, limit, price, acqEbitda, drop, lev0, netDebt1, ebitda1, lev1, headroom1, ebitda2, lev2, cutNeeded, maxDrop, keep, levWrong };
} };
