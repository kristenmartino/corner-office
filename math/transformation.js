// Transformation value tracking (CXN-2) engine. Runs in Node (build, check) and in the page (template __TX_ENGINE__, global TX).
// A plan is six digits, one per initiative in data order. Each digit is the initiative's path through the two checkpoints
// (after quarter 2 and after quarter 4): 0 S (stop at quarter 2), 1 CC (continue, continue), 2 CR (continue, then rescope),
// 3 CS (continue, then stop), 4 RR (rescope, keep rescoped), 5 RC (rescope, then restore to full scope), 6 RS (rescope,
// then stop). The engine works initiative by initiative in closed form: for each path it writes down the end-of-quarter-8
// run-rate and each year's one-off cost directly, then adds the six initiatives. rows() lays out the quarter-by-quarter
// report the page shows. The Python twin (math/transformation.py) steps every initiative through the eight quarters with
// explicit state instead, in exact fractions.
(function (root) {
  'use strict';
  const PATHS = ['S', 'CC', 'CR', 'CS', 'RR', 'RC', 'RS'];
  const K = 6, COUNT = Math.pow(7, K);   // 117,649
  // First decision (0 stop, 1 continue, 2 rescope) and second decision (0 continue or keep, 1 rescope or restore, 2 stop).
  const pathOf = (a, b) => a === 0 ? 0 : a === 1 ? 1 + b : 4 + b;
  const firstOf = p => p === 0 ? 0 : p <= 3 ? 1 : 2, secondOf = p => p === 0 ? 0 : p <= 3 ? p - 1 : p - 4;
  const sum = (a, i, j) => { let s = 0; for (let q = i; q <= j; q++) s += a[q - 1]; return s; };
  function validate(D) {
    const e = [];
    if (D.quarters !== 8) e.push('eight quarters');
    if (!Array.isArray(D.initiatives) || D.initiatives.length !== K) e.push('six initiatives');
    else for (const x of D.initiatives) {
      if (!x.id || !x.name || !(x.plan > 0)) e.push((x.id || '?') + ': id, name and a positive planned saving');
      if (!(x.delivery > 0 && x.delivery <= 1) || !(x.realization > 0 && x.realization <= 1)) e.push(x.id + ': delivery and realization in (0, 1]');
      if (!Array.isArray(x.ramp) || x.ramp.length !== 8 || x.ramp.some((v, q) => !(v >= 0 && v <= 1) || (q && v < x.ramp[q - 1]))) e.push(x.id + ': eight ramp shares, rising, from 0 to 1');
      if (!Array.isArray(x.cost) || x.cost.length !== 8 || x.cost.some(v => !(v >= 0))) e.push(x.id + ': eight one-off costs');
    }
    if (!(D.multiple > 0) || !(D.keep >= 0 && D.keep <= 1)) e.push('multiple and keep share');
    const R = D.rescope || {};
    if (!(R.saving > 0 && R.saving < 1) || !(R.cost > 0 && R.cost < 1) || !(R.leakCut > 0 && R.leakCut <= 1)) e.push('rescope saving, cost and leak cut in (0, 1)');
    if (!(D.restore && D.restore.fee >= 0 && D.restore.lag >= 0 && D.restore.lag <= 3)) e.push('restore fee and lag');
    if (!Array.isArray(D.limits) || D.limits.length !== 2 || !(D.limits[0] > 0 && D.limits[1] > 0)) e.push('two yearly one-off limits');
    return e;
  }
  function indexOfPlan(p) { let i = 0; for (let k = 0; k < K; k++) i = i * 7 + p[k]; return i; }
  function planOfIndex(i) { const p = new Array(K); for (let k = K - 1; k >= 0; k--) { p[k] = i % 7; i = (i - p[k]) / 7; } return p; }
  function all() { const out = new Array(COUNT); for (let i = 0; i < COUNT; i++) out[i] = planOfIndex(i); return out; }
  const rescopedRate = (D, x) => x.realization + D.rescope.leakCut * (1 - x.realization);
  // One initiative on one path, closed form: booked and realized run-rate at the end of quarter 8, one-off cost each year.
  function one(D, x, path) {
    const P = x.plan * x.delivery, r = x.realization, rR = rescopedRate(D, x), s = D.rescope.saving, kc = D.rescope.cost, keep = D.keep;
    const A = x.ramp, c = x.cost, at = q => q <= 0 ? 0 : A[q - 1];
    const c12 = sum(c, 1, 2), c34 = sum(c, 3, 4), c58 = sum(c, 5, 8), lag = D.restore.lag;
    let booked, rate, y1, y2;
    switch (PATHS[path]) {
      case 'S': booked = keep * P * at(2); rate = r; y1 = c12; y2 = 0; break;
      case 'CC': booked = P * at(8); rate = r; y1 = c12 + c34; y2 = c58; break;
      case 'CR': booked = s * P * at(8); rate = rR; y1 = c12 + c34; y2 = kc * c58; break;
      case 'CS': booked = keep * P * at(4); rate = r; y1 = c12 + c34; y2 = 0; break;
      case 'RR': booked = s * P * at(8); rate = rR; y1 = c12 + kc * c34; y2 = kc * c58; break;
      case 'RC': booked = P * at(8 - lag); rate = r; y1 = c12 + kc * c34; y2 = D.restore.fee + c58; break;
      case 'RS': booked = keep * s * P * at(4); rate = rR; y1 = c12 + kc * c34; y2 = 0; break;
    }
    return { booked, realized: rate * booked, y1, y2, cost: y1 + y2 };
  }
  // Quarter-by-quarter report rows for one initiative on one path, quarters 1..upTo. planned is the business case's run-rate
  // for the current scope (before delivery shortfall); mode is 'full', 'rescoped', 'restored' or 'stopped'.
  function rows(D, i, path, upTo) {
    const x = D.initiatives[i], ps = PATHS[path], out = [], rR = rescopedRate(D, x), s = D.rescope.saving, lag = D.restore.lag;
    const at = q => q <= 0 ? 0 : x.ramp[q - 1];
    let stopB = 0, stopR = 0;
    for (let q = 1; q <= (upTo || 8); q++) {
      const MODE2 = { S: 'stopped', CC: 'full', CR: 'rescoped', CS: 'stopped', RR: 'rescoped', RC: 'restored', RS: 'stopped' };
      const mode = q <= 2 ? 'full' : q <= 4 ? { S: 'stopped', C: 'full', R: 'rescoped' }[ps[0]] : MODE2[ps];
      let planned, booked, realized, cost;
      if (mode === 'stopped') { planned = 0; booked = stopB; realized = stopR; cost = 0; }
      else {
        const sc = mode === 'rescoped' ? s : 1, qq = mode === 'restored' ? q - lag : q;
        planned = sc * x.plan * at(qq); booked = planned * x.delivery; realized = (mode === 'rescoped' ? rR : x.realization) * booked;
        cost = (mode === 'rescoped' ? D.rescope.cost : 1) * x.cost[q - 1] + (mode === 'restored' && q === 5 ? D.restore.fee : 0);
        stopB = D.keep * booked; stopR = D.keep * realized;
      }
      out.push({ q, mode, planned, booked, realized, cost });
    }
    return out;
  }
  function play(D, plan) {
    const per = plan.map((p, i) => one(D, D.initiatives[i], p));
    const realized = per.reduce((a, r) => a + r.realized, 0), booked = per.reduce((a, r) => a + r.booked, 0);
    const y1 = per.reduce((a, r) => a + r.y1, 0), y2 = per.reduce((a, r) => a + r.y2, 0), cost = y1 + y2;
    const over = [y1 > D.limits[0] + 1e-9, y2 > D.limits[1] + 1e-9], ok = !over[0] && !over[1];
    return { plan: plan.slice(), per, realized, booked, y1, y2, cost, over, ok, broke: over[0] ? 1 : over[1] ? 2 : 0,
      value: D.multiple * realized - cost, bookedValue: D.multiple * booked - cost };
  }
  // Plans over either year's one-off limit get no score (null).
  function score(r, v0, vb) { return r.ok ? 100 * (r.value - v0) / (vb - v0) : null; }
  // Plays every plan once from a table of the 42 initiative-path results. vals[i], bvals[i] and broke[i] are indexed by indexOfPlan.
  function refs(D) {
    const T = D.initiatives.map(x => PATHS.map((p, k) => one(D, x, k)));
    const vals = new Float64Array(COUNT), bvals = new Float64Array(COUNT), broke = new Uint8Array(COUNT);
    let bi = -1, ties = 0, nOk = 0;
    for (let i = 0; i < COUNT; i++) {
      const p = planOfIndex(i); let re = 0, bo = 0, y1 = 0, y2 = 0;
      for (let k = 0; k < K; k++) { const t = T[k][p[k]]; re += t.realized; bo += t.booked; y1 += t.y1; y2 += t.y2; }
      vals[i] = D.multiple * re - y1 - y2; bvals[i] = D.multiple * bo - y1 - y2;
      broke[i] = y1 > D.limits[0] + 1e-9 ? 1 : y2 > D.limits[1] + 1e-9 ? 2 : 0;
      if (broke[i]) continue; nOk++;
      if (bi < 0 || vals[i] > vals[bi] + 1e-6) { bi = i; ties = 1; } else if (Math.abs(vals[i] - vals[bi]) <= 1e-6) ties++;
    }
    const none = play(D, new Array(K).fill(0)), best = play(D, planOfIndex(bi));
    return { n: COUNT, nOk, none, best, ties, v0: none.value, vb: best.value, vals, bvals, broke };
  }
  const api = { PATHS, K, COUNT, pathOf, firstOf, secondOf, validate, indexOfPlan, planOfIndex, all, one, rows, play, score, refs, rescopedRate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TX = api;
})(this);
