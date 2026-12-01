// CXL-3 numbers: a business-unit head resists a portfolio exit (Larkfield Industrial, fictional). Whole dollars.
// Python twin: cl3.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const M = 1e6;
  const rev = 400 * M, ebitda = 44 * M, ebDrop = 4 * M, hold = 260 * M, multiple = 7, standAlone = 6 * M;
  const pool = 1.5 * M, keyPeople = 15, staff = 1100, startWeeks = 6, sepWeeks = 4;
  const margin = ebitda / rev, indic = multiple * ebitda, overHold = indic - hold;
  const waitLoss = multiple * ebDrop, indicNet = indic - multiple * standAlone;
  return { rev, ebitda, ebDrop, hold, multiple, standAlone, pool, keyPeople, staff, startWeeks, sepWeeks, margin, indic, overHold, waitLoss, indicNet };
} };
