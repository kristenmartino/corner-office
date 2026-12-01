// CX-3 numbers: an acquisition recommendation at Larkfield Industrial (fictional); the target, Brightwater Controls, and
// its owner are fictional. Whole dollars. Python twin: cx3.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const M = 1e6;
  // Larkfield
  const mktVal = 3000 * M, eb = 215 * M, netDebt = 250 * M, levLimit = 3, hpRev = 300 * M;
  // Brightwater Controls
  const tRev = 160 * M, tEb = 32 * M, standalone = 400 * M, ask = 520 * M;
  // Synergies at yearly run rate; the bank values each at pvMult times run rate. Brightwater's own plant consolidation
  // (ownPlan) is already inside the standalone value, so the draft's synergy list counts it twice.
  const pvMult = 5, sProc = 8 * M, sSales = 5 * M, ownPlan = 6 * M, sCross = 12 * M;
  const draftRun = sProc + sSales + ownPlan + sCross, draftPv = pvMult * draftRun, draftWalk = standalone + draftPv;
  const costRun = sProc + sSales, costPv = pvMult * costRun, crossPv = pvMult * sCross, ownPv = pvMult * ownPlan;
  const revHaircut = 0.5, crossCounted = crossPv * revHaircut, integ = 35 * M;
  const netSyn = costPv + crossCounted - integ, walk = standalone + netSyn, walkGap = draftWalk - walk;
  const valueAtAsk = standalone + netSyn - ask, lossAtAsk = -valueAtAsk;
  const premWalk = walk - standalone, premAsk = ask - standalone, premWalkPct = premWalk / standalone, premAskPct = premAsk / standalone;
  const svarWalk = premWalk / mktVal, svarAsk = premAsk / mktVal, sizeWalk = walk / mktVal, sizeAsk = ask / mktVal;
  // Funded with debt; leverage on EBITDA before synergies
  const ebPro = eb + tEb, levWalk = (netDebt + walk) / ebPro, levAsk = (netDebt + ask) / ebPro, levDraft = (netDebt + draftWalk) / ebPro;
  const levMaxPrice = levLimit * ebPro - netDebt;
  // Build and partner alternatives
  const buildYears = 3, buildCost = 70 * M, buildEng = 40, haveEng = 6, royalty = 0.06, royaltyYr = royalty * hpRev;
  // Integration
  const y1Run = costRun / 2, keyEng = 25, retain = 5 * M, hsrDays = 30;
  return { mktVal, eb, netDebt, levLimit, hpRev, tRev, tEb, standalone, ask, pvMult, sProc, sSales, ownPlan, sCross,
    draftRun, draftPv, draftWalk, costRun, costPv, crossPv, ownPv, procPv: pvMult * sProc, salesPv: pvMult * sSales, revHaircut, crossCounted, integ,
    netSyn, walk, walkGap, valueAtAsk, lossAtAsk, premWalk, premAsk, premWalkPct, premAskPct, svarWalk, svarAsk, sizeWalk, sizeAsk,
    ebPro, levWalk, levAsk, levDraft, levMaxPrice, buildYears, buildCost, buildEng, haveEng, royalty, royaltyYr, y1Run, keyEng, retain, hsrDays };
} };
