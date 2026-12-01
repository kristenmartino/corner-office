// CX-6 numbers: an investor-day narrative at Larkfield Industrial (fictional). Inputs, then everything derived. Python
// twin: cx6.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const M = 1e6;
  // The board-approved three-year plan (year 0 is this year)
  const rev0 = 1660 * M, rev3 = 1870 * M;
  const eb0 = 240 * M, eb1 = 260 * M, eb2 = 285 * M, eb3 = 310 * M;
  const cfo1 = 190 * M, cfo2 = 210 * M, cfo3 = 230 * M;             // cash from operations after tax and interest
  const mcx = 60 * M, gcx = 50 * M, div = 40 * M;                   // maintenance and growth capital spending, dividends, each year
  const acq = 300 * M, acqEb = 30 * M, nd0 = 410 * M, limit = 3, stress = 0.2;
  const rev0Mn = rev0 / M, rev3Mn = rev3 / M;   // printed as $1,660.0M
  const margin0 = eb0 / rev0, margin3 = eb3 / rev3, lev0 = nd0 / eb0, acqMult = acq / acqEb;
  const cfo = cfo1 + cfo2 + cfo3, mcxAll = 3 * mcx, gcxAll = 3 * gcx, divAll = 3 * div;
  // The draft: free cash flow after growth spending only, all of it returned, leverage on year-3 EBITDA
  const draftBuy1 = 120 * M, draftBuyAll = 3 * draftBuy1;
  const draftFcf = cfo - gcxAll, draftReturn = divAll + draftBuyAll;
  const draftFcf1 = cfo1 - gcx, draftNd1 = nd0 + acq - (draftFcf1 - div - draftBuy1), draftPeak = draftNd1 / eb3;
  const halfFix = draftNd1 / eb1;
  // Corrected free cash flow
  const fcf1 = cfo1 - mcx - gcx, fcf2 = cfo2 - mcx - gcx, fcf3 = cfo3 - mcx - gcx, fcf = fcf1 + fcf2 + fcf3;
  const buyRoom = fcf - divAll, overBuy = draftBuyAll - buyRoom;
  const nd1Draft = nd0 + acq - (fcf1 - div - draftBuy1), lev1Draft = nd1Draft / eb1;
  // A plan that keeps the limit: no buyback in year 1, then what free cash flow leaves after the dividend
  const buy1 = 0, buy2 = fcf2 - div, buy3 = fcf3 - div, buyAll = buy1 + buy2 + buy3, returnAll = divAll + buyAll;
  const nd1 = nd0 + acq - (fcf1 - div - buy1), nd2 = nd1 - (fcf2 - div - buy2), nd3 = nd2 - (fcf3 - div - buy3);
  const lev1 = nd1 / eb1, lev2 = nd2 / eb2, lev3 = nd3 / eb3;
  // The board's stress case: year-1 EBITDA falls by a fifth
  const stressShare = 1 - stress, eb1s = eb1 * stressShare, lev1s = nd1 / eb1s, lev2s = nd2 / (eb2 * stressShare), lev3s = nd3 / (eb3 * stressShare), room = 1 - nd1 / (limit * eb1), cutNeeded = nd1 - limit * eb1s;
  // Share price against the strategy team's value range; the draft's earnings target
  const price = 64, valLo = 58, valMid = 70, valHi = 82, draftEps = 5.1;
  const weeks = 8, holders = 5, tgtLo = 2, tgtHi = 2.5;
  return { rev0, rev3, rev0Mn, rev3Mn, eb0, eb1, eb2, eb3, cfo1, cfo2, cfo3, mcx, gcx, div, acq, acqEb, nd0, limit, stress, margin0, margin3, lev0, acqMult,
    cfo, mcxAll, gcxAll, divAll, draftBuy1, draftBuyAll, draftFcf, draftReturn, draftFcf1, draftNd1, draftPeak, halfFix,
    fcf1, fcf2, fcf3, fcf, buyRoom, overBuy, nd1Draft, lev1Draft, buy1, buy2, buy3, buyAll, returnAll, nd1, nd2, nd3, lev1, lev2, lev3,
    stressShare, eb1s, lev1s, lev2s, lev3s, room, cutNeeded, price, valLo, valMid, valHi, draftEps, weeks, holders, tgtLo, tgtHi };
} };
