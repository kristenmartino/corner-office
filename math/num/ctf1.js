// ctf1 numbers: worked examples in "Cost transformation" at Larkfield Industrial (fictional). Inputs, then everything
// derived. Python twin: ctf1.py, written separately. All figures invented. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  // ctf1-2: managers needed above 2,400 frontline staff when every manager has the same span, before and after
  const staff = 2400, spanOld = 5, spanNew = 6, mgrCost = 165000;
  const build = span => { let below = staff, mgrs = 0, layers = 0; while (below > 1) { below = Math.ceil(below / span); mgrs += below; layers++; } return { mgrs, layers }; };
  const a = build(spanOld), b = build(spanNew);
  const mgrsOld = a.mgrs, layersOld = a.layers, mgrsNew = b.mgrs, layersNew = b.layers;
  const mgrsCut = mgrsOld - mgrsNew, mgrsCutPct = mgrsCut / mgrsOld, mgrSaving = mgrsCut * mgrCost, mgrBase = mgrsOld * mgrCost;
  // ctf1-3: closing a plant and moving its volume to a sister plant
  const fixedOut = 14500000, freightUp = 2000000, labourUp = 3500000;
  const runRate = fixedOut - freightUp - labourUp;
  const severance = 6000000, moveCost = 4500000, dualRun = 3000000, oneTime = severance + moveCost + dualRun;
  const payback = oneTime / runRate, years = 3, net3 = runRate * years - oneTime;
  // ctf1-4: what is left of the booked savings by year three
  const gross = 24000000, reinvest = 6000000, rehire = 3500000, contractors = 2000000;
  const creep = rehire + contractors, kept = gross - reinvest - creep, keptPct = kept / gross, notReinvested = gross - reinvest;
  const keptOfBanked = kept / notReinvested;
  return { staff, spanOld, spanNew, mgrCost, mgrsOld, layersOld, mgrsNew, layersNew, mgrsCut, mgrsCutPct, mgrSaving, mgrBase,
    fixedOut, freightUp, labourUp, runRate, severance, moveCost, dualRun, oneTime, payback, years, net3,
    gross, reinvest, rehire, contractors, creep, kept, keptPct, notReinvested, keptOfBanked };
} };
