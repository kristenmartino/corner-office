// CX-2 numbers: a three-year strategy for the board at Larkfield Industrial (fictional). Inputs, then everything derived.
// Values are whole dollars. Python twin: cx2.py, written separately. Draft until Kristen reviews.
'use strict';
module.exports = { compute() {
  const M = 1e6;
  // This year, by unit
  const revG = 300 * M, revC = 900 * M, revL = 400 * M;
  const ebG = 36 * M, ebC = 135 * M, ebL = 44 * M, eb0 = ebG + ebC + ebL;
  const target = 300 * M;
  // Year-3 EBITDA bridge. The growth unit's plan already includes the second heat-pump line (lineEb); the draft adds it again.
  const growthBase = 15 * M, lineEb = 30 * M, coreChg = 25 * M, legacyChg = -10 * M, autoEb = 5 * M;
  const growthPlan = growthBase + lineEb;
  const draftY3 = eb0 + growthPlan + coreChg + legacyChg + lineEb + autoEb;
  const fixedY3 = draftY3 - lineEb, draftGap = target - fixedY3;
  const baseY3 = eb0 + growthBase + coreChg + legacyChg;
  const lineLateEb = 15 * M, recY3 = baseY3 + lineLateEb, recGapHi = target - recY3, recGapLo = target - baseY3;
  // Capital: three-year envelope, maintenance first, the draft splits the envelope by last year's shares
  const capex = 360 * M, maintG = 20 * M, maintC = 90 * M, maintL = 40 * M, maint = maintG + maintC + maintL, disc = capex - maint;
  const shG = 0.25, shC = 0.5, shL = 0.25;
  const draftG = capex * shG, draftC = capex * shC, draftL = capex * shL;
  // Options: value of each option's cash flows in each scenario (S1 fast electrification, S2 steady, S3 gas holds), less its cost
  const limit = 50 * M;
  const aCost = 120 * M, aV = [260 * M, 150 * M, 40 * M], aNet = aV.map(v => v - aCost);
  const bPilot = 25 * M, bLate = [235 * M, 140 * M, 60 * M];
  const bNet = bLate.map(v => Math.max(v - aCost, 0) - bPilot);   // build in year 2 only where the late line is worth its cost
  const cCost = 60 * M, cV = [110 * M, 105 * M, 100 * M], cNet = cV.map(v => v - cCost);
  const dCost = 40 * M, dImpl = 15 * M, dV = [45 * M, 70 * M, 85 * M];
  const dNetDraft = dV.map(v => v - dCost), dNet = dV.map(v => v - dCost - dImpl), dFull = dCost + dImpl;
  // The recommended plan: pilot B now, the line held for the trigger, C funded; D deferred
  const committed = bPilot + cCost, held = aCost, reserve = disc - committed - held;
  const recG = maintG + bPilot + held, recC = maintC + cCost, recL = maintL;
  const chG = recG - draftG, chC = recC - draftC, chL = recL - draftL;
  const moved = chG + reserve, movedShare = moved / capex, recShG = recG / capex, recShC = recC / capex, recShL = recL / capex;
  const growthRoom = draftG - maintG, growthShort = aCost - growthRoom;
  const dOver = committed + held + dFull - disc;
  const sigOrders = 40 * M, sigNow = 28 * M;
  const o = { revG, revC, revL, ebG, ebC, ebL, eb0, target, growthBase, lineEb, coreChg, legacyChg, legacyAbs: -legacyChg, autoEb, growthPlan,
    draftY3, fixedY3, draftGap, baseY3, lineLateEb, recY3, recGapHi, recGapLo,
    capex, maintG, maintC, maintL, maint, disc, shG, shC, shL, draftG, draftC, draftL, limit,
    aCost, bPilot, cCost, dCost, dImpl, dFull, committed, held, reserve, recG, recC, recL, chG, chCabs: -chC, chLabs: -chL,
    moved, movedShare, growthRoom, growthShort, recShG, recShC, recShL, dOver, sigOrders, sigNow };
  ['1', '2', '3'].forEach((s, i) => { o['aV' + s] = aV[i]; o['aNet' + s] = aNet[i]; o['bLate' + s] = bLate[i]; o['bNet' + s] = bNet[i];
    o['cV' + s] = cV[i]; o['cNet' + s] = cNet[i]; o['dV' + s] = dV[i]; o['dNetDraft' + s] = dNetDraft[i]; o['dNet' + s] = dNet[i]; });
  for (const k of Object.keys(o)) if (/Net\d$/.test(k)) o[k + 'Abs'] = Math.abs(o[k]);
  o.aLoss3 = -aNet[2]; o.bLoss = bPilot; o.dLoss1 = -dNet[0];
  return o;
} };
