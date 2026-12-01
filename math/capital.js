// Capital allocation (CXN-1) engine. Runs in Node (build, check) and in the page (template __CX_ENGINE__, global CX).
// A plan is thirteen digits: for each of years 1 to 3, a level for the growth, core and legacy units (0 none, 1 maintain,
// 2 grow), nine digits in all; then the use of each year's leftover cash (0 pay down debt, 1 buy back shares), three
// digits; then the acquisition year (0 never, 1, 2 or 3). The engine plays one whole plan at a time in floating point.
// The Python twin (math/capital.py) walks a tree of year-end states with exact fractions instead.
(function (root) {
  'use strict';
  const N = [3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 4];
  const COUNT = N.reduce((a, b) => a * b, 1);   // 629,856
  const EPS = 1e-9;                             // tolerance on the debt limit test (check.js asserts no plan sits this close)
  function validate(D) {
    const e = [];
    if (D.years !== 3) e.push('three years');
    if (!Array.isArray(D.units) || D.units.length !== 3) e.push('three units');
    else for (const u of D.units) {
      if (!(u.ebitda > 0) || !u.name) e.push(u.id + ': name and positive starting EBITDA');
      if (!Array.isArray(u.cost) || u.cost.length !== 3 || u.cost[0] !== 0 || !(u.cost[1] > 0 && u.cost[2] > u.cost[1])) e.push(u.id + ': three rising costs from 0');
      if (!Array.isArray(u.change) || u.change.length !== 3 || !(u.change[0] < u.change[1] && u.change[1] < u.change[2])) e.push(u.id + ': three rising EBITDA changes');
    }
    if (!Array.isArray(D.levels) || D.levels.length !== 3) e.push('three level names');
    if (!(D.debt > 0) || !(D.rate > 0 && D.rate < 1) || !(D.tax > 0 && D.tax < 1)) e.push('debt, rate and tax');
    if (!(D.limit > 0) || !(D.multiple > 0) || !(D.buybackValue >= 1)) e.push('limit, multiple and buyback value');
    const A = D.acquisition || {};
    if (!(A.price > 0 && A.ebitda > 0 && A.integration >= 0)) e.push('acquisition price, EBITDA and integration cost');
    return e;
  }
  function indexOfPlan(p) { let i = 0; for (let k = 0; k < N.length; k++) i = i * N[k] + p[k]; return i; }
  function planOfIndex(i) { const p = new Array(N.length); for (let k = N.length - 1; k >= 0; k--) { p[k] = i % N[k]; i = (i - p[k]) / N[k]; } return p; }
  function all() { const out = new Array(COUNT); for (let i = 0; i < COUNT; i++) out[i] = planOfIndex(i); return out; }
  function play(D, plan) {
    const U = D.units, A = D.acquisition, E = U.map(u => u.ebitda), rows = [];
    let acqE = 0, debt = D.debt, returned = 0, broke = 0;
    for (let y = 0; y < 3; y++) {
      const buy = plan[12] === y + 1;
      const opening = debt + (buy ? A.price : 0);
      const unitE = E.slice(), ebitda = E[0] + E[1] + E[2] + acqE;
      const interest = D.rate * opening, tax = D.tax * Math.max(0, ebitda - interest);
      const levels = [plan[3 * y], plan[3 * y + 1], plan[3 * y + 2]];
      const invest = U[0].cost[levels[0]] + U[1].cost[levels[1]] + U[2].cost[levels[2]];
      const integration = buy ? A.integration : 0;
      const cash = ebitda - interest - tax - invest - integration;
      const use = plan[9 + y], buyback = cash > 0 && use === 1 ? cash : 0;
      debt = opening - (cash - buyback);   // leftover cash pays down debt; a shortfall is borrowed
      returned += buyback;
      const cap = D.limit * ebitda, over = debt > cap + EPS;
      if (over && !broke) broke = y + 1;
      rows.push({ year: y + 1, unitE, acqE, ebitda, opening, interest, tax, levels, invest, integration, cash, use, buyback, paydown: cash - buyback, debt, cap, leverage: debt / ebitda, over, buy });
      for (let u = 0; u < 3; u++) E[u] += U[u].change[levels[u]];
      if (buy) acqE = A.ebitda;
    }
    const exitE = E[0] + E[1] + E[2] + acqE, equity = D.multiple * exitE - debt;
    return { plan: plan.slice(), rows, exitE, unitExitE: E.slice(), acqE, debt, returned, equity, value: equity + D.buybackValue * returned, ok: !broke, broke };
  }
  // Leverage (net debt ÷ EBITDA) as shown to the learner, two decimals. Within the limit it rounds down; over the limit it
  // rounds to the nearest hundredth but never below the limit + 0.01; exactly on the limit it reads the limit. So a figure
  // never reads on the wrong side of the limit.
  // build.js checks every year end of every plan against this rule.
  function levText(x, limit) {
    if (Math.abs(x - limit) < EPS) return limit.toFixed(2);
    return (x < limit ? Math.floor(x * 100 + EPS) / 100 : Math.max(Math.round(limit * 100) + 1, Math.round(x * 100)) / 100).toFixed(2);
  }
  // Plans that break the debt limit get no score (null).
  function score(r, v0, vb) { return r.ok ? 100 * (r.value - v0) / (vb - v0) : null; }
  // Plays every plan once. vals[i] and broke[i] are indexed by indexOfPlan.
  function refs(D) {
    const vals = new Float64Array(COUNT), broke = new Uint8Array(COUNT);
    let bi = -1, ties = 0, nOk = 0;
    for (let i = 0; i < COUNT; i++) {
      const r = play(D, planOfIndex(i)); vals[i] = r.value; broke[i] = r.broke;
      if (!r.ok) continue; nOk++;
      if (bi < 0 || r.value > vals[bi] + 1e-6) { bi = i; ties = 1; } else if (Math.abs(r.value - vals[bi]) <= 1e-6) ties++;
    }
    const none = play(D, new Array(N.length).fill(0)), best = play(D, planOfIndex(bi));
    return { n: COUNT, nOk, none, best, ties, v0: none.value, vb: best.value, vals, broke };
  }
  const api = { N, COUNT, validate, indexOfPlan, planOfIndex, all, play, score, refs, levText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CX = api;
})(this);
