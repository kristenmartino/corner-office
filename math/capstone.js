// Boardroom capstone (CXN-3) engine. Runs in Node (build, check) and in the page (template __CP_ENGINE__, global CP).
// A budget plan is four digits, one per half-year: 0 an even split of the discretionary budget across the five functions
// (revenue, operations, product, people, risk), or 1..10 a priority pair that gets double funding (OPTIONS lists the
// pairs in order). 11^4 = 14,641 plans. A reporting sequence is eight digits, one per quarter: the framing chosen for the
// board after that quarter's results (0 lead with the miss, its cause and the fix; 1 lead with good news; 2 the numbers
// without comment; 3 promise the gap back next quarter). Board confidence moves with each framing; when it is below the
// threshold at the end of a half-year, the board cuts the next half-year's budget.
// The engine plays one plan forward quarter by quarter in floating point, carrying the state (capabilities, revenue
// run rate, confidence, any open promise). The Python twin (math/capstone.py) walks a tree of half-year states with exact
// fractions, and walks the reporting sequences as a tree over memoized quarter results.
(function (root) {
  'use strict';
  const NF = 5, H = 4, Q = 8, NOPT = 11, COUNT = Math.pow(NOPT, H), NREP = Math.pow(4, Q);   // 14,641 and 65,536
  const OPTIONS = [null];
  for (let i = 0; i < NF; i++) for (let j = i + 1; j < NF; j++) OPTIONS.push([i, j]);
  const FRAMES = ['a', 'b', 'c', 'd'];
  function validate(D) {
    const e = [];
    if (D.quarters !== Q) e.push('eight quarters');
    if (!Array.isArray(D.functions) || D.functions.length !== NF || D.functions.some(f => !f.id || !f.name)) e.push('five functions with id and name');
    if (!(D.budget > 0) || !(D.cutBudget > 0 && D.cutBudget < D.budget)) e.push('a quarterly budget and a smaller cut budget');
    if (!(D.decay > 0 && D.decay < 1) || !(D.cap0 > 0)) e.push('decay in (0, 1) and a starting capability');
    if (!(D.revenue0 > 0) || !(D.margin0 > 0 && D.margin0 < 1) || !(D.fixedCash >= 0) || !(D.multiple > 0)) e.push('revenue, margin, fixed cash and multiple');
    if (!(D.soft && D.soft.full > 0 && D.soft.floor >= 0 && D.soft.floor < 1)) e.push('softening: full capability and floor share');
    if (!Array.isArray(D.events) || D.events.length !== Q) e.push('one event a quarter');
    else D.events.forEach((x, i) => {
      if (x.q !== i + 1 || !x.id) e.push('event ' + (i + 1) + ': quarter and id');
      if (['revenue', 'cost', 'cash'].indexOf(x.type) === -1) e.push(x.id + ': type revenue, cost or cash');
      if (!(x.base > 0)) e.push(x.id + ': a positive base hit');
      if (x.fn !== 'all' && !D.functions.some(f => f.id === x.fn)) e.push(x.id + ': a known function or all');
      if (x.fn === 'all' && !(x.width > 0 && x.mid > 0 && x.mid <= 1)) e.push(x.id + ': width and mid for a results-based event');
    });
    if (!Array.isArray(D.plan) || D.plan.length !== Q || D.plan.some(v => !(v > 0))) e.push('eight plan EBITDA figures');
    const C = D.confidence || {};
    if (!(C.max > C.start && C.start > C.threshold && C.threshold > C.min && C.min >= 0)) e.push('confidence: max > start > threshold > min >= 0');
    const R = D.rules || {};
    for (const k of ['miss', 'hit']) if (!R[k] || FRAMES.some(f => !Array.isArray(R[k][f]) || R[k][f].length !== 2 || !Number.isInteger(R[k][f][0]) || !Number.isInteger(R[k][f][1]))) e.push('rules.' + k + ': [points, confidence] for a, b, c and d');
    if (!Number.isInteger(R.broken) || !(R.broken < 0)) e.push('rules.broken: a negative whole number');
    return e;
  }
  function indexOfPlan(p) { let i = 0; for (let k = 0; k < H; k++) i = i * NOPT + p[k]; return i; }
  function planOfIndex(i) { const p = new Array(H); for (let k = H - 1; k >= 0; k--) { p[k] = i % NOPT; i = (i - p[k]) / NOPT; } return p; }
  function all() { const out = new Array(COUNT); for (let i = 0; i < COUNT; i++) out[i] = planOfIndex(i); return out; }
  function repOfIndex(i) { const r = new Array(Q); for (let k = Q - 1; k >= 0; k--) { r[k] = i % 4; i = (i - r[k]) / 4; } return r; }
  // Quarterly spend by function for one option and budget: an even split, or 2 shares to each of the pair and 1 to the rest.
  function spend(opt, b) {
    const s = new Array(NF);
    if (!OPTIONS[opt]) { for (let f = 0; f < NF; f++) s[f] = b / NF; return s; }
    for (let f = 0; f < NF; f++) s[f] = (OPTIONS[opt].indexOf(f) !== -1 ? 2 : 1) * b / (NF + 2);
    return s;
  }
  const maxPoints = D => Q * Math.max(D.rules.miss.a[0], D.rules.hit.a[0]);
  function start(D) { return { caps: new Array(NF).fill(D.cap0), rev: D.revenue0 }; }
  // One quarter's physics. Returns the new state and the quarter's row. Reporting does not enter here, only the budget.
  function quarter(D, st, q, opt, cut) {
    const F = D.functions, ix = id => F.findIndex(f => f.id === id), I = { rev: ix('revenue'), ops: ix('operations'), prod: ix('product'), ppl: ix('people'), risk: ix('risk') };
    const b = cut ? D.cutBudget : D.budget, sp = spend(opt, b), caps = st.caps.map((c, f) => D.decay * c + sp[f]);
    const g = D.growth0 + D.gRevenue * (caps[I.rev] - D.cap0) + D.gProduct * (caps[I.prod] - D.cap0);
    let rev = st.rev * (1 + g);
    const ev = D.events[q - 1], soft = c => Math.max(D.soft.floor, 1 - c / D.soft.full);
    let s = 0, hit = 0, revLoss = 0, costHit = 0, cashHit = 0;
    if (ev.fn !== 'all') { s = soft(caps[ix(ev.fn)]); hit = ev.base * s; if (ev.type === 'revenue') { revLoss = hit; rev -= hit; } else if (ev.type === 'cost') costHit = hit; else cashHit = hit; }
    const margin = D.margin0 + D.mOps * (caps[I.ops] - D.cap0), turnover = D.turnover0 - D.tPeople * (caps[I.ppl] - D.cap0);
    const ebitda = rev * margin - turnover - costHit;
    if (ev.fn === 'all') {   // a results-based event: softened by how far this quarter's EBITDA beats or misses plan
      s = Math.min(1, Math.max(D.soft.floor, ev.mid - (ebitda - D.plan[q - 1]) / ev.width)); hit = ev.base * s; cashHit = hit; }
    const fcf = ebitda - b - D.fixedCash - cashHit, plan = D.plan[q - 1];
    return { st: { caps, rev }, row: { q, half: Math.ceil(q / 2), opt, cut: !!cut, budget: b, spend: sp, caps, growth: g, revenue: rev, margin, turnover, ebitda, plan, miss: ebitda < plan, gap: plan - ebitda,
      event: ev.id, fn: ev.fn, type: ev.type, base: ev.base, soft: s, hit, revLoss, costHit, cashHit, fcf } };
  }
  // Plays a budget plan with a reporting sequence. reports may be shorter than eight (a run in progress): play stops after
  // the last quarter whose budget is known, and applies reports only where given. A cut is decided at the end of each of
  // the first three half-years from the confidence then, so it needs both of that half-year's reports.
  function play(D, plan, reports, upTo) {
    reports = reports || []; upTo = Math.min(upTo || Q, 2 * plan.length);
    const R = D.rules, rows = [], cuts = [false, false, false, false], conf = [], steps = [];
    let st = start(D), c = D.confidence.start, points = 0, promise = null;
    const clamp = v => Math.min(D.confidence.max, Math.max(D.confidence.min, v));   // confidence stays between min and max
    for (let q = 1; q <= upTo; q++) {
      const h = Math.ceil(q / 2), out = quarter(D, st, q, plan[h - 1], cuts[h - 1]); st = out.st; const row = out.row; rows.push(row);
      if (promise) {   // last quarter's promise: this quarter must beat its plan by the gap promised
        const kept = row.ebitda - row.plan >= promise.gap; row.promise = { from: promise.q, gap: promise.gap, kept };
        if (!kept) c = clamp(c + R.broken); promise = null; }
      const f = reports[q - 1];
      if (f === undefined || f === null) { conf.push(c); continue; }
      const rule = R[row.miss ? 'miss' : 'hit'][FRAMES[f]];
      points += rule[0]; c = clamp(c + rule[1]); steps.push({ q, f, miss: row.miss, points: rule[0], dc: rule[1] });
      if (f === 3 && q < Q) promise = { q, gap: Math.max(0, row.gap) };
      conf.push(c);
      if (q % 2 === 0 && q < Q && c < D.confidence.threshold) cuts[h] = true;
    }
    const done = rows.length === Q;
    const value = done ? rows.reduce((a, r) => a + r.fcf, 0) + D.multiple * 4 * rows[Q - 1].ebitda : null;
    return { plan: plan.slice(), reports: reports.slice(), rows, cuts, conf, steps, points, done, value, cut: cuts.some(x => x), nReports: steps.length };
  }
  // The outcome value of a plan with no budget cut (any reporting sequence that never lets confidence fall below the line).
  function valueOf(D, plan) { let st = start(D), fcf = 0, last = 0;
    for (let q = 1; q <= Q; q++) { const o = quarter(D, st, q, plan[Math.ceil(q / 2) - 1], false); st = o.st; fcf += o.row.fcf; last = o.row.ebitda; }
    return fcf + D.multiple * 4 * last; }
  // Score: outcome 70 × max(0, (value − value of the even split) ÷ (best − that)); reporting 30 × points ÷ maximum.
  function score(D, r, v0, vb) {
    const outcome = 70 * Math.max(0, (r.value - v0) / (vb - v0)), reporting = 30 * r.points / maxPoints(D);
    return { outcome, reporting, total: outcome + reporting };
  }
  // Every plan's no-cut value, the even split's, and the best plan (unique when ties is 1).
  function refs(D) {
    const vals = new Float64Array(COUNT); let bi = 0, ties = 0;
    for (let i = 0; i < COUNT; i++) { vals[i] = valueOf(D, planOfIndex(i));
      if (i === 0 || vals[i] > vals[bi] + 1e-6) { bi = i; ties = 1; } else if (Math.abs(vals[i] - vals[bi]) <= 1e-6) ties++; }
    return { n: COUNT, vals, v0: vals[0], vb: vals[bi], best: planOfIndex(bi), ties };
  }
  // Every reporting sequence for one plan: points, the cuts fired (bit h-1 for half-year h) and the value.
  function sweep(D, plan) {
    const points = new Uint8Array(NREP), cutMask = new Uint8Array(NREP), value = new Float64Array(NREP);
    for (let i = 0; i < NREP; i++) { const r = play(D, plan, repOfIndex(i)); points[i] = r.points; cutMask[i] = r.cuts.reduce((m, x, h) => m | (x ? 1 << h : 0), 0); value[i] = r.value; }
    return { points, cutMask, value };
  }
  // A framing sequence chosen quarter by quarter from the results: rule(row, q, sofar) gives the framing for each quarter.
  function adaptive(D, plan, rule) { const rep = [];
    for (let q = 1; q <= Q; q++) { const r = play(D, plan, rep, q); rep.push(rule(r.rows[q - 1], q, rep)); }
    return rep; }
  // The reference reporting sequences. Candid: lead with the result, its cause and the fix every quarter. Spin: good news
  // over the first miss, then promise the gap back after every later miss (candid on hits). The other three repeat one
  // framing every quarter.
  function reportRefs(D, plan) {
    let first = true;
    return { candid: new Array(Q).fill(0), spin: adaptive(D, plan, row => !row.miss ? 0 : first ? (first = false, 1) : 3),
      goodNews: new Array(Q).fill(1), numbers: new Array(Q).fill(2), promise: new Array(Q).fill(3) };
  }
  // The reference budget plans, from every plan's no-cut value: the best; the even split; growth (revenue and product every
  // half-year); the best with revenue in every pair; the best that never gives risk a double share; the best plan with
  // product and people in half-year 2.
  function budgetRefs(D, R) {
    const bestBy = f => { let b = -1; for (let i = 0; i < COUNT; i++) { const p = planOfIndex(i); if (f(p) && (b < 0 || R.vals[i] > R.vals[b] + 1e-9)) b = i; } return planOfIndex(b); };
    const has = (o, f) => !!OPTIONS[o] && OPTIONS[o].indexOf(f) !== -1, iP = D.functions.findIndex(f => f.id === 'product'), iPe = D.functions.findIndex(f => f.id === 'people');
    const pairOf = (a, b) => OPTIONS.findIndex(x => x && x[0] === Math.min(a, b) && x[1] === Math.max(a, b));
    const iR = D.functions.findIndex(f => f.id === 'revenue'), iRisk = D.functions.findIndex(f => f.id === 'risk');
    const alt = R.best.slice(); alt[1] = pairOf(iP, iPe);
    return { best: R.best.slice(), even: [0, 0, 0, 0], growth: new Array(H).fill(pairOf(iR, iP)), revEvery: bestBy(p => p.every(o => has(o, iR))),
      noRisk: bestBy(p => p.every(o => !has(o, iRisk))), lateRisk: alt };
  }
  const api = { NF, H, Q, NOPT, COUNT, NREP, OPTIONS, FRAMES, validate, indexOfPlan, planOfIndex, all, repOfIndex, spend, maxPoints, quarter, play, valueOf, score, refs, sweep, adaptive, reportRefs, budgetRefs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CP = api;
})(this);
