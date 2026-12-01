// CXL-2 numbers: an activist investor with a public letter (Larkfield Industrial, fictional; the fund is fictional).
// Python twin: cl2.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const sharesOut = 80e6, price = 64, stakeShares = 3.6e6, costBasis = 52;
  const startPrice = 60, dividends3 = 0.8, peerTsr = 0.31;
  const legacyEbitda = 44e6, saleMultiple = 8, stranded = 9e6;
  const legacyCapex = 45e6, legacyReturn = 0.05, wacc = 0.09;
  const holdersSpoken = 0.22, nominationWeeks = 6, investorDayDays = 90, meetWeeks = 2;
  const marketCap = sharesOut * price, stakePct = stakeShares / sharesOut, stakeValue = stakeShares * price, stakeGain = price / costBasis - 1;
  const tsr = (price + dividends3 - startPrice) / startPrice, tsrGap = peerTsr - tsr;
  const saleValue = legacyEbitda * saleMultiple, salePerShare = saleValue / sharesOut;
  const strandedValue = stranded * saleMultiple, strandedPerShare = strandedValue / sharesOut, netPerShare = salePerShare - strandedPerShare;
  const capexShortfall = (wacc - legacyReturn) * legacyCapex;
  return { sharesOut, price, marketCap, stakeShares, stakePct, stakeValue, costBasis, stakeGain, startPrice, dividends3, tsr, peerTsr, tsrGap,
    legacyEbitda, saleMultiple, saleValue, salePerShare, stranded, strandedValue, strandedPerShare, netPerShare,
    legacyCapex, legacyReturn, wacc, capexShortfall, holdersSpoken, nominationWeeks, investorDayDays, meetWeeks };
} };
