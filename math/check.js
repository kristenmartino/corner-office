// Runs the Python twins and compares. Called by build.js before anything is built.
//   numbers: every deck number within 1e-9 (relative), and every placeholder the content uses prints the same text.
//   capital allocation (CXN-1): every plan's value, broken year and score, the counts, the do-nothing value, the unique
//   best plan, and that no year-end net debt sits closer to its limit than the float engine's tolerance.
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
const NJ = require('./numbers.js'), CX = require('./capital.js'), CXD = require('../data/capital.json');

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
  return { errs, n, capital };
}
module.exports = { check };
if (require.main === module) { const r = check(); console.log(r.errs.length ? r.errs.join('\n') : 'ok, ' + r.n + ' values'); }
