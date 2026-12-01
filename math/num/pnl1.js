// pnl1 numbers: worked examples in "Running a P&L as a general manager" at Larkfield Industrial (fictional). Inputs, then
// everything derived. Python twin: pnl1.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // pnl1-1: the legacy unit's P&L as reported, and what dropping it would change
  const legRev = 40000000, legVar = 26000000, legAvoid = 9000000, legAlloc = 7000000;
  const legContrib = legRev - legVar, legSegment = legContrib - legAvoid, legReported = legSegment - legAlloc;
  const legLoss = -legReported;               // the reported operating loss, as a positive number
  const legCmPct = legContrib / legRev;
  // pnl1-2: the core unit's revenue variance, split into volume and price
  const budUnits = 50000, budPrice = 400, actUnits = 46000, actPrice = 420;
  const budRev = budUnits * budPrice, actRev = actUnits * actPrice;
  const volVar = (actUnits - budUnits) * budPrice, priceVar = (actPrice - budPrice) * actUnits, totVar = actRev - budRev;
  const volVarAbs = -volVar, totVarAbs = -totVar, unitShort = budUnits - actUnits;
  // pnl1-4: the cash conversion cycle and the cash freed by collecting faster
  const dio = 70, dso = 55, dpo = 40, ccc = dio + dso - dpo;
  const annRev = 900000000, days = 365, dsoCut = 10, cashFreed = annRev / days * dsoCut, cccNew = ccc - dsoCut;
  return { legRev, legVar, legAvoid, legAlloc, legContrib, legSegment, legReported, legLoss, legCmPct,
    budUnits, budPrice, actUnits, actPrice, budRev, actRev, volVar, priceVar, totVar, volVarAbs, totVarAbs, unitShort,
    dio, dso, dpo, ccc, annRev, days, dsoCut, cashFreed, cccNew };
} };
