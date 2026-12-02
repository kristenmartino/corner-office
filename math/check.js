// Runs the Python twins and compares. Called by build.js before anything is built.
//   numbers: every deck number within 1e-9 (relative), and every placeholder the content uses prints the same text.
//   capital allocation (CXN-1): every plan's value, broken year and score, the counts, the do-nothing value, the unique
//   best plan, and that no year-end net debt sits closer to its limit than the float engine's tolerance.
//   transformation value tracking (CXN-2): every plan's value, booked-view value, broken year and score, the counts, the
//   stop-everything value, the unique best plan, that no yearly one-off total sits within the float tolerance of its limit
//   without being on it, and every initiative's quarter rows on every path (the page's reports).
//   boardroom capstone (CXN-3): every budget plan's no-cut value and score (full reporting marks), the even-split value,
//   the unique best plan, that no quarter's EBITDA sits within the float tolerance of its plan; then, for the best plan and
//   every reference budget plan, every one of the 4^8 reporting sequences: its points, which cuts fire and its value, and
//   that no promise test sits within the float tolerance of its line.
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const NJ = require('./numbers.js'), CX = require('./capital.js'), CXD = require('../data/capital.json');
const TX = require('./transformation.js'), TXD = require('../data/transformation.json');
const CPE = require('./capstone.js'), CPD = require('../data/capstone.json');

function py(file, input, args) { return JSON.parse(execFileSync('python3', ['-I', path.join(__dirname, file)].concat(args || []), { input: input || '', maxBuffer: 1 << 28, timeout: 600000 }).toString()); }

function check(usedFormats) {
  const errs = []; let n = 0;
  // ---- deck numbers
  const J = NJ.flat(NJ.compute()), P = py('numbers.py');
  for (const k of new Set(Object.keys(J).concat(Object.keys(P)))) {
    n++;
    if (!(k in J) || !(k in P)) { errs.push('number ' + k + ' only in ' + (k in J ? 'JS' : 'Python')); continue; }
    if (Math.abs(J[k] - P[k]) > 1e-9 * Math.max(1, Math.abs(P[k]))) errs.push('number ' + k + ': JS ' + J[k] + ' vs Python ' + P[k]);
  }
  const fm = (usedFormats || []).filter(u => u[0] in J);
  if (fm.length) { const PF = py('numbers.py', JSON.stringify(fm), ['--fmt']);
    for (const [k, f] of fm) { n++; if (NJ.fmt(J[k], f) !== PF[k + '|' + f]) errs.push('number ' + k + '|' + f + ' prints ' + NJ.fmt(J[k], f) + ' in JS and ' + PF[k + '|' + f] + ' in Python'); } }
  // ---- capital allocation (CXN-1): every plan in both engines (the twin walks year-end states with exact fractions).
  const cv = CX.validate(CXD); if (cv.length) errs.push('capital data: ' + cv.join('; '));
  const R = CX.refs(CXD), CP = py('capital.py');
  n++; if (CP.n !== R.n || CP.n !== CX.COUNT) errs.push('capital: plan counts differ (JS ' + R.n + ', Python ' + CP.n + ')');
  n++; if (CP.nOk !== R.nOk) errs.push('capital: plans within the limit differ (JS ' + R.nOk + ', Python ' + CP.nOk + ')');
  n++; if (Math.abs(CP.v0 - R.v0) > 1e-6) errs.push('capital: do-nothing value JS ' + R.v0 + ' vs Python ' + CP.v0);
  n++; if (!(CP.minGap > 1e-6)) errs.push('capital: a year-end net debt sits within ' + CP.minGap + ' of the limit, too close for the float engine');
  let cCompared = 0;
  for (let i = 0; i < R.n; i++) { const pv = CP.values[i], ps = CP.scores[i], key = CX.planOfIndex(i).join(''); n += 3; cCompared++;
    if (Math.abs(R.vals[i] - pv) > 1e-6 * Math.max(1, Math.abs(pv))) errs.push('capital plan ' + key + ' value: JS ' + R.vals[i] + ' vs Python ' + pv);
    if (R.broke[i] !== CP.broke[i]) errs.push('capital plan ' + key + ' broken year: JS ' + R.broke[i] + ' vs Python ' + CP.broke[i]);
    const js = R.broke[i] ? null : 100 * (R.vals[i] - R.v0) / (R.vb - R.v0);
    if ((js === null) !== (ps === null) || (js !== null && Math.abs(js - ps) > 1e-9)) errs.push('capital plan ' + key + ' score: JS ' + js + ' vs Python ' + ps);
    if (errs.length > 40) break; }
  n++; if (CX.indexOfPlan(R.best.plan) !== CP.best || Math.abs(R.vb - CP.vb) > 1e-6 || CP.ties !== 1 || R.ties !== 1) errs.push('capital: best plan differs or is not unique (JS ' + R.best.plan.join('') + ', Python ' + CX.planOfIndex(CP.best).join('') + ', ties ' + R.ties + '/' + CP.ties + ')');
  const capital = Object.assign(R, { compared: cCompared, atLimit: CP.atLimit, minGap: CP.minGap });
  // ---- transformation value tracking (CXN-2): every plan in both engines (the twin steps every initiative quarter by
  // quarter with exact fractions; the engine adds closed-form results initiative by initiative).
  const t0 = Date.now();
  const tv = TX.validate(TXD); if (tv.length) errs.push('transformation data: ' + tv.join('; '));
  const T = TX.refs(TXD), TP = py('transformation.py');
  n++; if (TP.n !== T.n || TP.n !== TX.COUNT) errs.push('transformation: plan counts differ (JS ' + T.n + ', Python ' + TP.n + ')');
  n++; if (TP.nOk !== T.nOk) errs.push('transformation: plans within the limits differ (JS ' + T.nOk + ', Python ' + TP.nOk + ')');
  n++; if (Math.abs(TP.v0 - T.v0) > 1e-6) errs.push('transformation: stop-everything value JS ' + T.v0 + ' vs Python ' + TP.v0);
  n++; if (!(TP.minGap > 1e-6)) errs.push('transformation: a yearly one-off total sits within ' + TP.minGap + ' of its limit, too close for the float engine');
  let tCompared = 0;
  for (let i = 0; i < T.n; i++) { const key = TX.planOfIndex(i).join(''); n += 4; tCompared++;
    if (Math.abs(T.vals[i] - TP.values[i]) > 1e-6) errs.push('transformation plan ' + key + ' value: JS ' + T.vals[i] + ' vs Python ' + TP.values[i]);
    if (Math.abs(T.bvals[i] - TP.bvalues[i]) > 1e-6) errs.push('transformation plan ' + key + ' booked value: JS ' + T.bvals[i] + ' vs Python ' + TP.bvalues[i]);
    if (T.broke[i] !== TP.broke[i]) errs.push('transformation plan ' + key + ' broken year: JS ' + T.broke[i] + ' vs Python ' + TP.broke[i]);
    const js = T.broke[i] ? null : 100 * (T.vals[i] - T.v0) / (T.vb - T.v0), ps = TP.scores[i];
    if ((js === null) !== (ps === null) || (js !== null && Math.abs(js - ps) > 1e-9)) errs.push('transformation plan ' + key + ' score: JS ' + js + ' vs Python ' + ps);
    if (errs.length > 40) break; }
  n++; if (TX.indexOfPlan(T.best.plan) !== TP.best || Math.abs(T.vb - TP.vb) > 1e-6 || TP.ties !== 1 || T.ties !== 1) errs.push('transformation: best plan differs or is not unique (JS ' + T.best.plan.join('') + ', Python ' + TX.planOfIndex(TP.best).join('') + ', ties ' + T.ties + '/' + TP.ties + ')');
  let tRows = 0;
  TXD.initiatives.forEach((x, i) => { for (let k = 0; k < 7; k++) { const J = TX.rows(TXD, i, k, 8), P = TP.rows[i][k];
    J.forEach((r, q) => { [r.planned, r.booked, r.realized, r.cost].forEach((v, j) => { n++; tRows++; if (Math.abs(v - P[q][j]) > 1e-9) errs.push('transformation rows ' + x.id + ' ' + TX.PATHS[k] + ' quarter ' + (q + 1) + ' field ' + j + ': JS ' + v + ' vs Python ' + P[q][j]); }); });
    const o = TX.one(TXD, x, k), e = J[7]; n++;   // the closed form agrees with the engine's own quarter rows
    if (Math.abs(o.booked - e.booked) > 1e-9 || Math.abs(o.realized - e.realized) > 1e-9 || Math.abs(o.cost - J.reduce((a, r) => a + r.cost, 0)) > 1e-9) errs.push('transformation: closed form and rows disagree for ' + x.id + ' ' + TX.PATHS[k]); } });
  const transformation = Object.assign(T, { compared: tCompared, rowsCompared: tRows, atLimit: TP.atLimit, minGap: TP.minGap, ms: Date.now() - t0 });
  // ---- boardroom capstone (CXN-3): every budget plan in both engines (the twin walks a tree of half-year states with
  // exact fractions; the engine plays each plan forward in floats); every reporting sequence for the best plan and every
  // reference budget plan (the twin walks the framing tree over memoized quarter results; the engine plays each sequence).
  const c0 = Date.now();
  const cpv = CPE.validate(CPD); if (cpv.length) errs.push('capstone data: ' + cpv.join('; '));
  const C = CPE.refs(CPD), refPlans = CPE.budgetRefs(CPD, C), keys = Object.keys(refPlans);
  const CY = py('capstone.py', JSON.stringify(keys.map(k => refPlans[k])));
  n++; if (CY.n !== C.n || CY.n !== CPE.COUNT) errs.push('capstone: plan counts differ (JS ' + C.n + ', Python ' + CY.n + ')');
  n++; if (Math.abs(CY.v0 - C.v0) > 1e-6) errs.push('capstone: even-split value JS ' + C.v0 + ' vs Python ' + CY.v0);
  n++; if (!(CY.minGap > 1e-6)) errs.push('capstone: a quarter\'s EBITDA sits within ' + CY.minGap + ' of its plan, too close for the float engine');
  let cCompared2 = 0;
  for (let i = 0; i < C.n; i++) { const key = CPE.planOfIndex(i).join(','); n += 2; cCompared2++;
    if (Math.abs(C.vals[i] - CY.values[i]) > 1e-6) errs.push('capstone plan ' + key + ' value: JS ' + C.vals[i] + ' vs Python ' + CY.values[i]);
    const js = CPE.score(CPD, { value: C.vals[i], points: CPE.maxPoints(CPD) }, C.v0, C.vb).total;
    if (Math.abs(js - CY.scores[i]) > 1e-9) errs.push('capstone plan ' + key + ' score: JS ' + js + ' vs Python ' + CY.scores[i]);
    if (errs.length > 40) break; }
  n++; if (CPE.indexOfPlan(C.best) !== CY.best || Math.abs(C.vb - CY.vb) > 1e-6 || CY.ties !== 1 || C.ties !== 1) errs.push('capstone: best plan differs or is not unique (JS ' + C.best.join(',') + ', Python ' + CPE.planOfIndex(CY.best).join(',') + ', ties ' + C.ties + '/' + CY.ties + ')');
  let seqCompared = 0; const sweeps = {};
  keys.forEach((k, j) => { const S = CPE.sweep(CPD, refPlans[k]), P = CY.sweeps[j];
    n++; if (!(P.promiseMargin > 1e-6) || !(P.minGap > 1e-6)) errs.push('capstone ' + k + ': a promise or miss test sits within ' + Math.min(P.promiseMargin, P.minGap) + ' of its line');
    for (let i = 0; i < CPE.NREP; i++) { n += 3; seqCompared++;
      if (S.points[i] !== P.points[i]) errs.push('capstone ' + k + ' sequence ' + CPE.repOfIndex(i).join('') + ' points: JS ' + S.points[i] + ' vs Python ' + P.points[i]);
      if (S.cutMask[i] !== (P.masks[i] << 1)) errs.push('capstone ' + k + ' sequence ' + CPE.repOfIndex(i).join('') + ' cuts: JS ' + S.cutMask[i] + ' vs Python ' + (P.masks[i] << 1));
      if (Math.abs(S.value[i] - P.values[P.masks[i]]) > 1e-6) errs.push('capstone ' + k + ' sequence ' + CPE.repOfIndex(i).join('') + ' value: JS ' + S.value[i] + ' vs Python ' + P.values[P.masks[i]]);
      if (errs.length > 40) break; }
    sweeps[k] = S; });
  const capstone = Object.assign(C, { compared: cCompared2, seqCompared, sweeps, refPlans, minGap: CY.minGap, ms: Date.now() - c0 });
  return { errs, n, capital, transformation, capstone };
}
module.exports = { check };
if (require.main === module) { const r = check(); console.log(r.errs.length ? r.errs.join('\n') : 'ok, ' + r.n + ' values'); }
