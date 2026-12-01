// Click-tests build/index.html in headless Chrome: every screen at 360, 390 and 414 px in light and dark with no
// horizontal overflow (study-kit's width helper), the lane picker, routes, the level filter, the theme switch, the decks in
// the bank (shapes, every keyed answer marked Right, why-nots, cards, the level filter), the capital allocation sim CXN-1
// (reference plans played through the page equal the engine, live figures, a plan that breaks the debt limit gets no score
// and says why, a draft surviving a reload, start over, best so far), the in-page confirm dialog, persistence after a
// reload, study-kit's idle-write check against a database stand-in that sorts keys, and the director cases (Boardroom lane:
// the section page, practice through every step of a case, the timed run with flags, review, submit, time-out and results
// by competency group; with a fixture until the content lands: CASES_DIR=/tmp/fixture node build.js && node test.js), and
// the boardroom capstone CXN-3 (reference plans and reporting sequences played through the page equal the engine, the
// budget cut fires and says why, back one step, a run resuming after a reload, start over, the lane link, the briefing).
// The deck checks follow BANK.decks (fnd1 and stp1 once lanes.js places them), so they also run with no decks.
// The stand-in lives in the test process (exposeBinding), so it survives the reload that plays the second device.
// Native dialogs are stubbed to fail loudly: the claude.ai frame refuses window.confirm.
// Run: node build.js && node test.js
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/opt/npm-tools/node_modules/playwright'); } })();
const { overflow, shell, WIDTHS, SCHEMES } = require('./vendor/study-kit/widths.js');
const CE = require('./math/capital.js'), TE = require('./math/transformation.js'), PE = require('./math/capstone.js');

const SCRATCH = process.env.SCRATCH || require('os').tmpdir();
// claude.ai serves the artifact body inside its own document; shell() reproduces that wrapper.
const html = fs.readFileSync(path.join(__dirname, 'build', 'index.html'), 'utf8');
const body = html.replace(/^[\s\S]*?<head>/, '').replace(/<\/head>\s*<body>/, '').replace(/<\/body>\s*<\/html>\s*$/, '').replace(/<meta[^>]*>/g, '').replace(/<title>.*?<\/title>/, '');
const file = path.join(SCRATCH, 'corner-office-test.html');
fs.writeFileSync(file, shell(body));
const URL = 'file://' + file;
const BANK = JSON.parse(/const BANK = (.*?);<\/script>/s.exec(html)[1]);
const CXB = BANK.capital, CXD = CXB.data, REF = k => CXB.ref.find(x => x.k === k);
const TXB = BANK.transformation, TXD = TXB.data, TREF = k => TXB.ref.find(x => x.k === k);
const CPB = BANK.capstone, CPD = CPB.data, CPREF = k => CPB.ref.find(x => x.k === k), CPREP = k => CPB.reports.find(x => x.k === k);
const DC = BANK.cases, DSTEPS = [].concat(...(DC.cases || []).map(c => c.steps));
const n2 = x => (x < 0 ? '−' : '') + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const OUTLINE = { fnd1: [5, 12, 10], stp1: [5, 12, 10], dir1: [4, 10, 8], cpa1: [5, 12, 10], xtm1: [5, 12, 10], cbd1: [5, 12, 10], pnl1: [4, 10, 8], ivc1: [4, 10, 8], cmk1: [4, 10, 8], scn1: [4, 10, 8], pcd1: [5, 12, 10], exe1: [4, 10, 8], cso1: [4, 10, 8], tfo1: [5, 12, 10], vcp1: [4, 10, 8], ctf1: [4, 10, 8], trn1: [5, 12, 10], xto1: [4, 10, 8] };
const m1 = x => (x < 0 ? '−' : '') + '$' + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'M';
const BARE = t => /\b(CDO|CRO|CPO|CCO|CSO|CTO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO|CSO|CTO)\)/g, ''));
const NO_NATIVE = () => { for (const k of ['alert', 'confirm', 'prompt']) window[k] = () => { throw new Error('native ' + k + ' called'); }; };

let pass = 0; const fails = [];
function ok(c, m) { if (c) pass++; else { fails.push(m); console.log('FAIL', m); } }

(async () => {
  const browser = await chromium.launch();
  const errs = [];
  const newPage = async (opts, init) => {
    const binds = (opts || {}).__bindings; if (opts) delete opts.__bindings;
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, opts));
    for (const k in (binds || {})) await ctx.exposeBinding(k, binds[k]);
    await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await ctx.addInitScript(NO_NATIVE);
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(); page.setDefaultTimeout(6000);
    page.on('pageerror', e => errs.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('dialog', d => { errs.push('native dialog: ' + d.type()); d.dismiss(); });
    return { ctx, page };
  };
  const fit = async (page, label) => { const r = await overflow(page); ok(r.ok, 'overflow ' + label + ' ' + JSON.stringify(r)); };
  const act = (page, a, id) => page.locator('[data-act="' + a + '"]' + (id ? '[data-id="' + id + '"]' : '')).first().click();
  const go = async (page, hash, sel) => { if (hash && page.url() === URL + hash) await page.goto(URL); await page.goto(URL + hash); await page.waitForSelector(sel || '.playtop, .mast'); };
  // Sets a plan (thirteen digits) through the page.
  const setPlan = async (page, plan) => {
    for (let y = 0; y < 3; y++) { for (let u = 0; u < 3; u++) await page.locator('[data-act="cx-lvl"][data-y="' + y + '"][data-u="' + u + '"][data-v="' + plan[3 * y + u] + '"]').click();
      await page.locator('[data-act="cx-use"][data-y="' + y + '"][data-v="' + plan[9 + y] + '"]').click(); }
    await page.locator('[data-act="cx-acq"][data-v="' + plan[12] + '"]').click();
  };
  const pressedPlan = page => page.evaluate(() => { const one = s => (document.querySelector(s + '[aria-pressed="true"]') || {}).dataset;
    const d = []; for (let y = 0; y < 3; y++) for (let u = 0; u < 3; u++) d.push(one('[data-act="cx-lvl"][data-y="' + y + '"][data-u="' + u + '"]').v);
    for (let y = 0; y < 3; y++) d.push(one('[data-act="cx-use"][data-y="' + y + '"]').v);
    d.push(one('[data-act="cx-acq"]').v); return d.join(''); });
  // Plays a plan through the page and submits it; returns the debrief score text.
  const playPlan = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-cxn-1', '.wq');
    await setPlan(page, plan);
    if (opts && opts.reload) { await page.reload(); await page.waitForSelector('.wq');
      ok(await pressedPlan(page) === plan.join(''), 'capital: a reload keeps every choice'); }
    await act(page, 'cx-submit');
    await page.waitForSelector('#cx-score');
    return (await page.locator('#cx-score .v').first().textContent()).trim();
  };

  // CXN-3: plays a run through the page, a budget option at each half-year start and a framing after each quarter;
  // returns the debrief's total score text. opts.reloadAt: reload once after that many decisions and check the run resumes.
  const playCp = async (page, plan, reports, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-cxn-3', '#cp-budget, #cp-report');
    if (await page.locator('[data-act="cp-back"]').count()) { await act(page, 'cp-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#cp-budget'); }
    let n = 0;
    for (let q = 1; q <= 8; q++) {
      if (q % 2) { await page.locator('[data-act="cp-opt"][data-o="' + plan[(q - 1) / 2] + '"]').click(); n++; }
      if (opts && opts.reloadAt === n) { await page.reload(); await page.waitForSelector('#cp-report');
        ok(await page.locator('#cp-event .qid').textContent() === 'Quarter ' + q, 'capstone: a reload resumes the run at quarter ' + q); }
      await page.waitForSelector('#cp-report');
      if (opts && opts.check) await opts.check(page, q);
      await page.locator('[data-act="cp-rep"][data-f="' + reports[q - 1] + '"]').click(); n++;
      if (q < 8) await page.waitForSelector(q % 2 ? '#cp-report' : '#cp-budget');
    }
    await page.waitForSelector('#cp-score');
    return (await page.locator('#cp-score .v').first().textContent()).trim();
  };

  // CXN-2: sets a plan (six path digits) through the two decision rows; reads it back; plays and submits it.
  const setTx = async (page, plan) => {
    for (let i = 0; i < plan.length; i++) { const a = TE.firstOf(plan[i]);
      await page.locator('[data-act="tx-a"][data-i="' + i + '"][data-v="' + a + '"]').click();
      if (a) await page.locator('[data-act="tx-b"][data-i="' + i + '"][data-v="' + TE.secondOf(plan[i]) + '"]').click(); }
  };
  const pressedTx = page => page.evaluate(n => { const out = [];
    for (let i = 0; i < n; i++) { const a = +(document.querySelector('[data-act="tx-a"][data-i="' + i + '"][aria-pressed="true"]') || {}).dataset.v;
      const b = a ? +(document.querySelector('[data-act="tx-b"][data-i="' + i + '"][aria-pressed="true"]') || {}).dataset.v : 0;
      out.push(a === 0 ? 0 : a === 1 ? 1 + b : 4 + b); } return out.join(''); }, TE.K);
  const playTx = async (page, plan, opts) => {
    await go(page, '', '.lanebtn'); await go(page, '#run-cxn-2', '#tx2-h');
    await setTx(page, plan);
    if (opts && opts.reload) { await page.reload(); await page.waitForSelector('#tx2-h');
      ok(await pressedTx(page) === plan.join(''), 'transformation: a reload keeps every choice'); }
    await act(page, 'tx-submit');
    await page.waitForSelector('#tx-score');
    return (await page.locator('#tx-score .v').first().textContent()).trim();
  };

  // ---- 1. every screen, every width, both themes (system scheme and the forced opposite theme)
  const lessonIds = [].concat(...BANK.decks.map(d => d.lessons.map(l => l.id)));
  for (const w of WIDTHS) for (const scheme of SCHEMES) {
    const { ctx, page } = await newPage({ viewport: { width: w, height: 800 }, colorScheme: scheme });
    const tag = w + ' ' + scheme;
    await go(page, '', '.lanebtn'); await fit(page, tag + ' home');
    await go(page, '#lane-chief-executive-officer', '.secrow'); await fit(page, tag + ' CEO lane');
    await go(page, '#lane-chief-strategy-officer', '.secrow'); await fit(page, tag + ' Chief Strategy Officer lane');
    await page.evaluate(() => window.__cx.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => {}));
    await page.waitForSelector('.cfm'); await fit(page, tag + ' confirm dialog');
    await page.keyboard.press('Escape');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150); await fit(page, tag + ' craft list');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150); await fit(page, tag + ' sims list');
    for (const d of BANK.decks) {
      await go(page, '#deck-' + d.id, '.itemrow'); await fit(page, tag + ' deck ' + d.id);
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip'); await fit(page, tag + ' cards ' + d.id);
      await go(page, '#practice-' + d.id, '.opt'); await page.locator('.opt').first().click(); await fit(page, tag + ' practice ' + d.id);
    }
    for (const id of lessonIds) { await go(page, '#lesson-' + id, '.prose'); if (await page.locator('.opt').count()) await page.locator('.opt').first().click(); await fit(page, tag + ' lesson ' + id); }
    await go(page, '#run-cxn-1', '.wq'); await fit(page, tag + ' capital plan');
    await playPlan(page, REF('best').plan); await fit(page, tag + ' capital debrief');
    await playPlan(page, REF('growAll').plan); await fit(page, tag + ' capital debrief, a plan that breaks the limit');
    await go(page, '#run-cxn-1', '.wq'); await fit(page, tag + ' capital plan over the limit');
    await go(page, '#lane-chief-transformation-officer', '.secrow'); await fit(page, tag + ' Chief Transformation Officer lane');
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' packet ' + p.id); }
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(150); await fit(page, tag + ' role-play ' + r.id); }
    await go(page, '#lane-boardroom', '.secrow'); await fit(page, tag + ' Boardroom lane');
    await go(page, '#cases-boardroom', DC.placed ? '#dc-intro' : '.playtop'); await fit(page, tag + ' director cases');
    if (DC.placed) {
      for (const c of DC.cases) { await go(page, '#case-' + c.id.toLowerCase(), '#dc-situation');
        for (let k = 0; k < c.steps.length; k++) { await page.locator('[data-act="dc-ppick"]:not([disabled])').first().click(); if (k + 1 < c.steps.length) await act(page, 'dc-pnext'); }
        await page.waitForSelector('#dc-case-score'); await fit(page, tag + ' case practice ' + c.id); }
      await go(page, '#cases-boardroom', '#dc-intro'); await act(page, 'dc-start'); await page.waitForSelector('#dq'); await fit(page, tag + ' timed run step');
      await page.evaluate(() => { const m = window.__cx.dcs, r = m.get('run'); m.put('run', Object.assign({}, r, { i: r.ids.length - 1 })); });
      await go(page, '#cases-boardroom', '#dc-earlier'); await page.locator('#dc-earlier summary').click(); await fit(page, tag + ' timed run, last step with earlier steps open');
      await act(page, 'dc-review'); await page.waitForSelector('.mgrid'); await fit(page, tag + ' timed run review');
      await page.evaluate(() => { const m = window.__cx.dcs, r = m.get('run'); window.__cx.dFinish(Object.assign({}, r, { picks: {} })); });
      await page.waitForSelector('#dc-score'); await page.locator('#dc-misses details').first().click(); await fit(page, tag + ' timed run result');
    }
    await go(page, '#run-cxn-2', '#tx2-h'); await fit(page, tag + ' transformation plan');
    await playTx(page, TREF('best').plan); await fit(page, tag + ' transformation debrief');
    await playTx(page, TREF('all').plan); await fit(page, tag + ' transformation debrief, a plan over a cap');
    await go(page, '#run-cxn-3', '#cp-budget, #cp-report'); await fit(page, tag + ' capstone start');
    await playCp(page, CPREF('best').plan, CPREP('spin').seq, { check: async (pg, q) => { if (q === 7) { await pg.locator('#cp-brief summary').click(); await fit(pg, tag + ' capstone quarter 7 after the cut, briefing open'); } } });
    await fit(page, tag + ' capstone debrief with a cut');
    await go(page, '#run-cxn-3', '#cp-budget'); await page.locator('[data-act="cp-opt"][data-o="1"]').click(); await page.waitForSelector('#cp-report'); await fit(page, tag + ' capstone quarter 1');
    await page.locator('[data-act="cp-rep"][data-f="0"]').click(); await page.waitForSelector('#cp-report'); await fit(page, tag + ' capstone quarter 2 with history');
    await go(page, '', '.lanebtn');
    await act(page, 'theme', scheme === 'dark' ? 'light' : 'dark');
    ok(await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === (scheme === 'dark' ? 'light' : 'dark'), tag + ' theme switch sets data-theme');
    await fit(page, tag + ' home, forced other theme');
    for (const h of ['#lane-chief-executive-officer', '#lane-chief-strategy-officer', '#lane-chief-transformation-officer', '#lane-boardroom', '#cases-boardroom', '#run-cxn-1', '#run-cxn-2', '#run-cxn-3'].concat(DC.placed ? ['#case-cxb-1'] : []).concat(BANK.decks.map(d => '#deck-' + d.id), lessonIds.slice(0, 2).map(id => '#lesson-' + id))) { await go(page, h); await fit(page, tag + ' forced other theme ' + h); }
    await go(page, '#run-cxn-1', '[data-act="cx-debrief"]'); await act(page, 'cx-debrief'); await page.waitForSelector('#cx-score'); await fit(page, tag + ' capital debrief, forced other theme');
    await ctx.close();
  }

  // ---- 2. lane picker, routes, level filter, confirm dialog, reload
  {
    const { ctx, page } = await newPage();
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    ok(/Corner Office/.test(await page.locator('.brand').textContent()), 'brand reads Corner Office');
    const lanes = await page.locator('.lanebtn').evaluateAll(b => b.map(x => ({ id: x.dataset.id, off: x.disabled, t: x.textContent })));
    ok(lanes.map(l => l.id).join() === 'chief-executive-officer,chief-strategy-officer,chief-transformation-officer,boardroom', 'lane order ' + lanes.map(l => l.id).join());
    ok(lanes.filter(l => !l.off).map(l => l.id).join() === 'chief-executive-officer,chief-strategy-officer,chief-transformation-officer,boardroom', 'Phase 4b: all four lanes are open');
    ok(lanes.filter(l => l.off).length === 0 && lanes.every(l => !/Later$/.test(l.t)), 'no lane shows Later');
    const names = ['CEO, President and General Manager', 'Chief Strategy Officer', 'Chief Transformation Officer', 'Boardroom'];
    ok(names.every((n, i) => lanes[i].t.indexOf(n) === 0), 'lane names use full titles');
    const text = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO|CSO|CTO)\b/.test(text.replace(/\((CDO|CRO|CPO|CCO|CSO|CTO)\)/g, '')), 'no bare colliding acronyms on the home screen');
    await act(page, 'lane', 'boardroom'); await page.waitForSelector('.secrow');
    ok(/#lane-boardroom$/.test(page.url()), 'opening the Boardroom lane sets #lane-boardroom');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === 'boardroom-director-cases,boardroom-capstone-sim', 'the Boardroom lane lists the director cases and the capstone sim sections');
    ok(await page.locator('.planrow').count() === 0 && (BANK.planned.boardroom || []).length === 0, 'Phase 4c: the Boardroom lane has nothing left in Planned');
    ok(DC.placed ? await page.locator('#boardroom-director-cases a.itemrow[href="#cases-boardroom"]').count() === 1 : /Planned/.test(await page.locator('#boardroom-director-cases').textContent()), 'the director cases row ' + (DC.placed ? 'links #cases-boardroom' : 'shows Planned until the five files land'));
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the Boardroom lane');
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await act(page, 'lane', 'chief-executive-officer'); await page.waitForSelector('.secrow');
    ok(/#lane-chief-executive-officer$/.test(page.url()), 'opening the CEO lane sets #lane-chief-executive-officer');
    ok(await page.locator('.planrow').count() === (BANK.planned['chief-executive-officer'] || []).length, 'planned topics listed (' + (BANK.planned['chief-executive-officer'] || []).length + ')');
    const secIds = l => (BANK.sections[l] || []).map(x => l + '-' + x.id).join();
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-executive-officer') && secIds('chief-executive-officer').split(',').includes('chief-executive-officer-capital-sim'), 'CEO sections and ids: ' + secIds('chief-executive-officer'));
    ok(BANK.decks.length === 0 || secIds('chief-executive-officer') === ['first-90-days','capital-sim','direction','capital','executive-team','board','pnl','investors','cases','role-plays'].map(x => 'chief-executive-officer-' + x).join(), 'with the decks placed, the CEO lane holds the first 90 days deck, the sim and the six phase 2 decks in order');
    ok(await page.locator('a.itemrow[href="#run-cxn-1"]').count() === 1, 'the lane lists the capital allocation sim');
    ok(await page.locator('.planrow .soon').evaluateAll(r => r.every(x => !/Phase 1$/.test(x.textContent))), 'no Phase 1 row left in Planned');
    for (const d of BANK.decks) ok(await page.locator('a.itemrow[href="#deck-' + d.id + '"]').count() === (d.lane === 'chief-executive-officer' ? 1 : 0), 'the lane lists the decks of its own lane (' + d.id + ')');
    const laneText = await page.locator('main').textContent();
    ok(!/\b(CDO|CRO|CPO|CCO|CSO|CTO)\b/.test(laneText.replace(/\((CDO|CRO|CPO|CCO|CSO|CTO)\)/g, '')), 'no bare colliding acronyms on the lane screen');
    // level filter: all three on by default; turn one off; the last one cannot be turned off; survives a reload
    const pressed = async () => page.locator('.tog[data-act="level"]').evaluateAll(b => b.map(x => x.dataset.id + ':' + x.getAttribute('aria-pressed')).join());
    ok(await pressed() === 'director:true,vp:true,c-level:true', 'level filter: all levels on by default');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: C-level only');
    await act(page, 'level', 'c-level');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter: the last level stays on');
    ok(/Keep at least one level on/.test(await page.locator('.toast').last().textContent()), 'level filter: says why');
    await page.reload(); await page.waitForSelector('.secrow');
    ok(await pressed() === 'director:false,vp:false,c-level:true', 'level filter survives a reload');
    await act(page, 'level', 'director'); await act(page, 'level', 'vp');
    ok(await page.locator('.planrow').count() === (BANK.planned['chief-executive-officer'] || []).length, 'lane route survives a reload');
    // in-page confirm: focus on Cancel; Cancel, Escape and an outside click cancel; OK runs the action
    const res = [];
    await page.exposeFunction('__cfmDone', v => res.push(v));
    const ask = () => page.evaluate(() => window.__cx.host.confirm('Abandon this run?', 'Your choices so far are discarded.', 'Abandon', () => window.__cfmDone('ok')));
    await ask(); await page.waitForSelector('.cfm');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: focus starts on Cancel');
    ok(await page.locator('.cfm[role="alertdialog"]').count() === 1, 'confirm: alertdialog role');
    await page.locator('[data-cfm="cancel"]').click(); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Cancel closes without acting');
    await ask(); await page.keyboard.press('Escape'); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: Escape cancels');
    await ask(); await page.mouse.click(5, 5); ok(await page.locator('.cfm').count() === 0 && !res.length, 'confirm: outside click cancels');
    await ask(); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
    ok(await page.evaluate(() => document.activeElement && document.activeElement.dataset.cfm) === 'cancel', 'confirm: Tab stays inside the dialog');
    await page.locator('[data-cfm="ok"]').click(); await page.waitForTimeout(50);
    ok(res.join() === 'ok' && await page.locator('.cfm').count() === 0, 'confirm: OK runs the action');
    await act(page, 'home'); await page.waitForSelector('.lanebtn');
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-executive-officer"]').textContent()), 'home marks the last lane');
    ok(/Saved on this device/.test(await page.locator('#prefs-saved').textContent()), 'save line without Claude');
    ok(BANK.craft.map(p => p.id).join() === 'CX-1,CX-2,CX-3,CX-4,CX-5,CX-6' && BANK.roleplays.map(r => r.id).join() === 'CXL-1,CXL-2,CXL-3,CXL-4,CXL-5' && BANK.runs.length === 0, 'Phase 4a: packets CX-1..6 and role-plays CXL-1..5');
    const where = { 'chief-executive-officer': [['CX-1', 'CX-6'], ['CXL-1', 'CXL-2', 'CXL-4']], 'chief-strategy-officer': [['CX-2', 'CX-3'], ['CXL-3']], 'chief-transformation-officer': [['CX-4', 'CX-5'], ['CXL-5']] };
    for (const ln in where) {
      await go(page, '#lane-' + ln, '.secrow');
      const rows = async sec => (await page.locator('#' + ln + '-' + sec + ' a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')))).join();
      ok(await rows('cases') === where[ln][0].map(id => '#packet-' + id.toLowerCase()).join(), ln + ' lists its Craft packets ' + await rows('cases'));
      ok(await rows('role-plays') === where[ln][1].map(id => '#rp-' + id.toLowerCase()).join(), ln + ' lists its role-plays ' + await rows('role-plays'));
    }
    for (const p of BANK.craft) { await page.goto(URL + '#packet-' + p.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(p.title) !== -1 && !BARE(await page.locator('main').textContent()), 'packet route opens ' + p.id + ', no bare acronym'); }
    for (const r of BANK.roleplays) { await page.goto(URL + '#rp-' + r.id.toLowerCase()); await page.waitForTimeout(250); ok((await page.locator('main').textContent()).indexOf(r.title) !== -1 && !BARE(await page.locator('main').textContent()), 'role-play route opens ' + r.id + ', no bare acronym'); }
    await go(page, '#lane-chief-strategy-officer', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-strategy-officer'), 'Chief Strategy Officer sections and ids: ' + (secIds('chief-strategy-officer') || 'none until the deck is placed'));
    ok(BANK.decks.length === 0 || secIds('chief-strategy-officer') === ['strategy-process','markets','scenarios','portfolio','execution','chair','cases','role-plays'].map(x => 'chief-strategy-officer-' + x).join(), 'with the decks placed, the Chief Strategy Officer lane holds stp1 and the five Phase 3a decks in order');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the Chief Strategy Officer lane');
    await go(page, '#lane-chief-transformation-officer', '.secrow');
    ok((await page.locator('.secrow[id]').evaluateAll(r => r.map(x => x.id))).join() === secIds('chief-transformation-officer'), 'Chief Transformation Officer sections and ids: ' + secIds('chief-transformation-officer'));
    ok(secIds('chief-transformation-officer') === ['office','value','value-sim','cost','turnaround','chair','cases','role-plays'].map(x => 'chief-transformation-officer-' + x).join(), 'the Chief Transformation Officer lane holds the five Phase 3b decks and CXN-2 in order');
    ok(!BARE(await page.locator('main').textContent()), 'no bare colliding acronyms on the Chief Transformation Officer lane');
    ok(BANK.kitVersion === 'v0.2.3', 'study-kit pinned to v0.2.3');
    ok(BANK.prefix.craft === 'CX' && BANK.prefix.run === 'CXN' && BANK.prefix.rp === 'CXL', 'id prefixes CX, CXN, CXL');
    await page.goto(URL + '#sims'); await page.waitForTimeout(150);
    ok(/Simulations/.test(await page.locator('.playtop .ttl').textContent()), '#sims opens the Simulations list');
    await page.goto(URL + '#craft'); await page.waitForTimeout(150);
    ok(await page.locator('.playtop .ttl').count() === 1, '#craft opens the Craft list');
    await ctx.close();
  }

  // ---- 2b. decks: shapes, keyed answers, why-nots, cards, level filter (whatever decks the bank holds)
  {
    const { ctx, page } = await newPage();
    ok(BANK.decks.every(d => OUTLINE[d.id]), 'every deck in the bank has an approved outline');
    for (const d of BANK.decks) { const n = OUTLINE[d.id]; ok(d.lessons.length === n[0] && d.questions.length === n[1] && d.cards.length === n[2], 'deck ' + d.id + ' has the approved shape ' + n.join('/')); }
    let right = 0, total = 0;
    for (const d of BANK.decks) for (const l of d.lessons) {
      await go(page, '#lesson-' + l.id, '.prose');
      const txt = await page.locator('main').textContent();
      ok(!BARE(txt), 'no bare colliding acronym on lesson ' + l.id);
      ok(await page.locator('.src li').count() >= l.sources.length + l.links.length, 'lesson ' + l.id + ' lists its sources and links');
      for (const q of d.questions.filter(q => q.lesson === l.id)) {
        total++;
        await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click();
        if (/Right/.test(await page.locator('#q-' + q.id.toLowerCase() + ' .verdict').textContent())) right++;
      }
    }
    const nq = BANK.decks.reduce((a, d) => a + d.questions.length, 0);
    ok(total === nq && right === nq, 'every keyed answer is marked Right (' + right + ' of ' + total + ')');
    for (const d of BANK.decks) {
      const q1 = d.questions[0], wrong = (q1.answer + 1) % 4;
      await go(page, '#lesson-' + q1.lesson, '.opt'); await page.reload(); await page.waitForSelector('.opt');
      await page.locator('[data-act="pick"][data-id="' + q1.id + '"][data-j="' + wrong + '"]').click();
      ok((await page.locator('#q-' + q1.id.toLowerCase()).textContent()).indexOf(q1.whyNot[wrong]) !== -1, d.id + ': a wrong pick shows its why-not');
      await go(page, '#deck-' + d.id, '.itemrow');
      ok(/right \(last try\)/.test(await page.locator('.stat').textContent()), d.id + ': the deck screen shows progress');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      const shown = await page.locator('a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')));
      ok(JSON.stringify(shown) === JSON.stringify(d.lessons.filter(l => l.levels.indexOf('c-level') !== -1).map(l => '#lesson-' + l.id)), d.id + ': C-level only shows only C-level lessons');
      await act(page, 'level', 'director'); await act(page, 'level', 'vp');
      await go(page, '#cards-' + d.id, '.flash'); await act(page, 'card-flip');
      ok((await page.locator('.flash .back').textContent()) === d.cards[0].back, d.id + ': the first card flips to its back');
      await act(page, 'card-mark', 'got');
      ok(await page.evaluate(id => (window.__cx.decks.get(id) || {}).mark, d.cards[0].id) === 'got', d.id + ': Got it is saved');
      await go(page, '#practice-' + d.id, '.opt');
      for (let i = 0; i < Math.min(10, d.questions.length); i++) { await page.locator('.opt').first().click(); await act(page, 'pnext'); }
      ok(/of \d+ right/.test(await page.locator('main h2').first().textContent()), d.id + ': practice ends with a result');
    }
    await ctx.close();
  }

  // ---- 2c. the capital sim (CXN-1): reference plans through the page equal the engine; live figures; the debt limit;
  // reload; start over; best so far
  {
    const { ctx, page } = await newPage();
    ok(CXB.compared === CE.COUNT && CE.COUNT === 629856 && CXB.n === CE.COUNT, 'capital: the build compared every plan (' + CXB.compared + ')');
    const B0 = CE.play(CXD, REF('best').plan);
    ok(Math.abs(B0.value - CXB.vb) < 1e-9 && REF('best').score === 100, 'capital: the bank\'s best plan is the engine\'s best');
    ok(CXB.ref.every(x => { const r = CE.play(CXD, x.plan); return r.ok === x.ok && Math.abs(r.value - x.value) < 1e-9; }), 'capital: every reference plan replays in the engine');
    await go(page, '#run-cxn-1', '.wq');
    const brief = await page.locator('main').textContent();
    ok(CXB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'capital: briefing shown, no bare acronym');
    ok(await page.locator('.cxyears .wq').count() === 3, 'capital: three year columns');
    // the starting plan (do nothing): live figures equal the engine
    const r0 = CE.play(CXD, new Array(13).fill(0));
    ok((await page.locator('#cx-live .v').nth(0).textContent()) === m1(r0.value), 'capital: live value equals the engine (' + r0.value + ')');
    ok((await page.locator('#cy-1 .cx-cash').textContent()) === m1(r0.rows[0].cash), 'capital: year 1 cash equals the engine');
    ok((await page.locator('#cy-3 .cx-debt').textContent()) === m1(r0.rows[2].debt), 'capital: year 3 net debt equals the engine');
    ok(/Within the limit/.test(await page.locator('#cy-2 .cx-check').textContent()), 'capital: the debt-limit check shows within');
    // buying in year 1 adds the price to year 1's debt
    await page.locator('[data-act="cx-acq"][data-v="1"]').click();
    const r1 = CE.play(CXD, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]);
    ok((await page.locator('#cy-1 .cx-debt').textContent()) === m1(r1.rows[0].debt) && r1.rows[0].debt > r0.rows[0].debt + CXD.acquisition.price - 1, 'capital: the year 1 purchase adds its price to year 1 debt');
    // a plan over the limit: the live screen says so
    await setPlan(page, REF('growAll').plan);
    ok((await page.locator('#cx-live .v').nth(1).textContent()) === 'Breaks in year ' + REF('growAll').broke, 'capital: live totals name the year the limit breaks');
    ok(await page.locator('#cy-' + REF('growAll').broke + ' .meter.over').count() === 1 && /Over the limit/.test(await page.locator('#cy-' + REF('growAll').broke + ' .cx-check').textContent()), 'capital: the broken year is marked over the limit');
    // start over
    await act(page, 'cx-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('.wq');
    ok((await page.evaluate(() => (window.__cx.cx.get('draft') || {}).plan || [])).join('') === '0000000000000', 'capital: start over resets the plan');
    // the reference plans, played through the page
    for (const k of ['peanut', 'acq1', 'allBuy', 'best']) {
      const s = await playPlan(page, REF(k).plan, k === 'peanut' ? { reload: true } : null), r = CE.play(CXD, REF(k).plan), want = CE.score(r, CXB.v0, CXB.vb).toFixed(1);
      ok(s === want && want === REF(k).score.toFixed(1), 'capital: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok((await page.locator('#cx-score .v').first().textContent()).trim() === '100.0' && /You found the best plan/.test(await page.locator('#cx-verdict').textContent()), 'capital: the best plan scores 100.0');
    ok((await page.locator('#cx-score .v').nth(1).textContent()) === m1(B0.value), 'capital: the value equals the engine');
    ok((await page.locator('#cx-years tbody tr').count()) === 3, 'capital: the year table has three years');
    ok((await page.locator('#cx-compare tbody tr').count()) === CXB.ref.length + 1, 'capital: the comparison lists every reference plan and yours');
    const dTxt = await page.locator('main').textContent();
    ok(CXB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'capital: the debrief shows every lesson paragraph, no bare acronym');
    ok(/Breaks year/.test(await page.locator('#cx-compare').textContent()), 'capital: the comparison marks plans that break the limit');
    // plans that break the limit get no score and say why; best so far keeps the higher score
    for (const k of ['growAll', 'best1']) {
      const s = await playPlan(page, REF(k).plan), r = CE.play(CXD, REF(k).plan);
      ok(s === 'No score' && !r.ok, 'capital: the ' + k + ' plan breaks the limit and gets no score');
      const v = await page.locator('#cx-verdict').textContent();
      ok(/breaks the debt limit/.test(v) && v.indexOf('year ' + r.broke + ' at ' + CE.levText(r.rows[r.broke - 1].leverage, CXD.limit) + '×') !== -1, 'capital: the ' + k + ' debrief says which year and how far: ' + v);
    }
    ok((await page.locator('#cx-score .v').nth(3).textContent()).trim() === '100.0', 'capital: a broken plan leaves best so far alone');
    await act(page, 'cx-again'); await playPlan(page, REF('peanut').plan);
    ok((await page.locator('#cx-score .v').nth(3).textContent()).trim() === '100.0', 'capital: best so far keeps the higher score');
    await page.reload(); await page.waitForSelector('#cx-score, .wq');
    await go(page, '#run-cxn-1', '[data-act="cx-debrief"]');
    ok(await page.evaluate(() => (window.__cx.cx.get('last') || {}).plan.join('')) === REF('peanut').plan.join(''), 'capital: the last plan survives a reload');
    await ctx.close();
  }

  // ---- 2d. the transformation sim (CXN-2): reports equal the engine; the quarter-4 report hides stopped initiatives and
  // follows each first decision; reference plans through the page equal the engine; a plan over a cap gets no score and
  // says why; reload; start over; best so far; the lane and the route
  {
    const { ctx, page } = await newPage();
    const I = TXD.initiatives, ix = id => I.findIndex(x => x.id === id), P = k => TE.PATHS.indexOf(k);
    ok(TXB.compared === TE.COUNT && TE.COUNT === 117649 && TXB.n === TE.COUNT, 'transformation: the build compared every plan (' + TXB.compared + ')');
    const B0 = TE.play(TXD, TREF('best').plan);
    ok(Math.abs(B0.value - TXB.vb) < 1e-9 && TREF('best').score === 100, 'transformation: the bank\'s best plan is the engine\'s best');
    ok(TXB.ref.every(x => { const r = TE.play(TXD, x.plan); return r.ok === x.ok && Math.abs(r.value - x.value) < 1e-9; }), 'transformation: every reference plan replays in the engine');
    await go(page, '#lane-chief-transformation-officer', '.secrow');
    ok(await page.locator('a.itemrow[href="#run-cxn-2"]').count() === 1 && await page.locator('#chief-transformation-officer-value-sim').count() === 1, 'transformation: the Chief Transformation Officer lane lists the sim in its section');
    await page.locator('a.itemrow[href="#run-cxn-2"]').click(); await page.waitForSelector('#tx2-h');
    ok(/#run-cxn-2$/.test(page.url()), 'transformation: the lane link opens #run-cxn-2');
    const brief = await page.locator('main').textContent();
    ok(TXB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'transformation: briefing shown, no bare acronym');
    ok(await page.locator('.txcase').count() === 6, 'transformation: six business cases');
    ok((await page.locator('#tx-r2-procurement td:first-child').allTextContents()).join('|') === 'Planned|Booked|Realized|One-off' && await page.locator('table.tx tr').evaluateAll(r => r.every(x => !/leak/i.test(x.textContent))), 'transformation: the reports show planned, booked and realized, and no leakage line');
    // the quarter-2 report equals the engine for every initiative and field
    let good = 0;
    for (let i = 0; i < I.length; i++) { const R = TE.rows(TXD, i, 1, 2);
      for (const f of ['planned', 'booked', 'realized', 'cost']) { const cells = await page.locator('#tx-r2-' + I[i].id + ' tr[data-row="' + f + '"] td').allTextContents();
        if (cells.slice(1).join('|') === R.map(r => n2(r[f])).join('|')) good++; } }
    ok(good === 24, 'transformation: every quarter-2 report figure equals the engine (' + good + ' of 24 rows)');
    // the starting plan continues everything: over both caps, live
    ok((await page.locator('#tx-y1 .tx-spent').textContent()) === m1(TE.play(TXD, new Array(6).fill(1)).y1) && await page.locator('#tx-y1 .meter.over').count() === 1 && /Over the cap/.test(await page.locator('#tx-y2 .tx-check').textContent()), 'transformation: live one-off totals show continuing everything over both caps');
    // stopping hides the initiative from the quarter-4 report; rescoping switches its report and its second choices
    await page.locator('[data-act="tx-a"][data-i="' + ix('shared') + '"][data-v="0"]').click();
    ok(await page.locator('#tx-q4-shared').count() === 0 && /Shared services/.test(await page.locator('#tx-stopped').textContent()) && await page.locator('#tx-q4-procurement').count() === 1, 'transformation: the quarter-4 report hides a stopped initiative');
    ok(await page.locator('#tx-q2-shared').count() === 1, 'transformation: the quarter-2 report still shows it');
    await page.locator('[data-act="tx-a"][data-i="' + ix('pricing') + '"][data-v="2"]').click();
    const rr = TE.rows(TXD, ix('pricing'), P('RR'), 4);
    ok((await page.locator('#tx-r4-pricing tr[data-row="realized"] td').allTextContents()).slice(1).join('|') === rr.map(r => n2(r.realized)).join('|'), 'transformation: the quarter-4 report follows the rescope');
    ok((await page.locator('#tx-q4-pricing [data-act="tx-b"]').allTextContents()).join('|') === 'Keep rescoped|Restore|Stop', 'transformation: a rescoped initiative offers keep, restore or stop');
    ok((await page.locator('#tx-q4-procurement [data-act="tx-b"]').allTextContents()).join('|') === 'Continue|Rescope|Stop', 'transformation: a continued initiative offers continue, rescope or stop');
    const now = TE.play(TXD, [1, 1, 4, 1, 0, 1]);
    ok((await page.locator('#tx-y1 .tx-spent').textContent()) === m1(now.y1) && /Within the cap/.test(await page.locator('#tx-y1 .tx-check').textContent()), 'transformation: live year-1 total follows the decisions (' + now.y1 + ')');
    // start over
    await act(page, 'tx-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#tx2-h');
    ok((await page.evaluate(() => (window.__cx.tx.get('draft') || {}).plan || [])).join('') === '111111', 'transformation: start over continues everything');
    // the reference plans, played through the page
    for (const k of ['booked', 'noRescope', 'keepShared', 'best']) {
      const s = await playTx(page, TREF(k).plan, k === 'booked' ? { reload: true } : null), r = TE.play(TXD, TREF(k).plan), want = TE.score(r, TXB.v0, TXB.vb).toFixed(1);
      ok(s === want && want === TREF(k).score.toFixed(1), 'transformation: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok(/You found the best plan/.test(await page.locator('#tx-verdict').textContent()) && (await page.locator('#tx-score .v').nth(1).textContent()) === '$' + n2(B0.value) + 'M', 'transformation: the best plan scores 100.0 and its value equals the engine');
    ok(await page.locator('#tx-inits tbody tr').count() === 6 && await page.locator('#tx-compare tbody tr').count() === TXB.ref.length + 1, 'transformation: the debrief lists every initiative and every reference plan');
    const dTxt = await page.locator('main').textContent();
    ok(TXB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt) && /Leakage/.test(dTxt), 'transformation: the debrief shows every lesson paragraph and the leakage, no bare acronym');
    // plans over a cap: no score, and the debrief says which year and by how much
    for (const k of ['all', 'late']) {
      const s = await playTx(page, TREF(k).plan), r = TE.play(TXD, TREF(k).plan);
      ok(s === 'No score' && !r.ok, 'transformation: the ' + k + ' plan goes over a cap and gets no score');
      const v = await page.locator('#tx-verdict').textContent();
      ok(v.indexOf('spends ' + m1(r.broke === 1 ? r.y1 : r.y2) + ' one-off in year ' + r.broke + ', over the cap of $' + TXD.limits[r.broke - 1] + 'M') !== -1, 'transformation: the ' + k + ' debrief says why: ' + v);
    }
    ok((await page.locator('#tx-score .v').nth(3).textContent()).trim() === '100.0', 'transformation: a plan over a cap leaves best so far alone');
    await act(page, 'tx-again'); await playTx(page, TREF('noRescope').plan);
    ok((await page.locator('#tx-score .v').nth(3).textContent()).trim() === '100.0', 'transformation: best so far keeps the higher score');
    await page.reload(); await page.waitForSelector('#tx-score, #tx2-h');
    ok(await page.evaluate(() => (window.__cx.tx.get('last') || {}).plan.join('')) === TREF('noRescope').plan.join(''), 'transformation: the last plan survives a reload');
    await ctx.close();
  }

  // ---- 2f. the boardroom capstone (CXN-3): the build compared every budget plan and every reporting sequence of the
  // reference plans; reference runs through the page equal the engine; the budget cut fires and says why; back one step;
  // a run resumes after a reload; start over; best so far; the lane link and the route
  {
    const { ctx, page } = await newPage();
    const CAND = new Array(8).fill(0);
    ok(CPB.compared === PE.COUNT && PE.COUNT === 14641 && CPB.seqCompared === CPB.ref.length * 65536, 'capstone: the build compared every budget plan (' + CPB.compared + ') and every reporting sequence of ' + CPB.ref.length + ' plans (' + CPB.seqCompared + ')');
    const B0 = PE.play(CPD, CPREF('best').plan, CAND);
    ok(Math.abs(B0.value - CPB.vb) < 1e-9 && Math.abs(CPREF('best').score - 100) < 1e-9 && !B0.cut, 'capstone: the bank\'s best plan is the engine\'s best and scores 100 with candid reporting');
    ok(CPB.ref.every(x => { const r = PE.play(CPD, x.plan, CAND), s = PE.score(CPD, r, CPB.v0, CPB.vb); return Math.abs(r.value - x.value) < 1e-9 && Math.abs(s.total - x.score) < 1e-9; }), 'capstone: every reference budget plan replays in the engine');
    ok(CPB.reports.every(x => { const r = PE.play(CPD, CPREF('best').plan, x.seq); return Math.abs(r.value - x.value) < 1e-9 && r.points === x.points && r.cuts.join() === x.cuts.join(); }), 'capstone: every reference reporting sequence replays in the engine');
    await go(page, '#lane-boardroom', '.secrow');
    ok(await page.locator('#boardroom-capstone-sim a.itemrow[href="#run-cxn-3"]').count() === 1, 'capstone: the Boardroom lane lists the sim in its section');
    await page.locator('a.itemrow[href="#run-cxn-3"]').click(); await page.waitForSelector('#cp-budget');
    ok(/#run-cxn-3$/.test(page.url()), 'capstone: the lane link opens #run-cxn-3');
    const brief = await page.locator('main').textContent();
    ok(CPB.briefing.every(p => brief.indexOf(p) !== -1) && !BARE(brief), 'capstone: briefing shown, no bare acronym');
    ok(await page.locator('[data-act="cp-opt"]').count() === 11 && (await page.locator('[data-act="cp-opt"] b').allTextContents()).join('|') === CPB.options.map(o => o.name).join('|'), 'capstone: eleven budget options, each with what it funds');
    ok(await page.locator('[data-act="cp-back"]').count() === 0 && await page.locator('#cp-event').count() === 0, 'capstone: no event is shown before the first budget choice');
    // quarter 1: the event card and results equal the engine; back one step returns to the budget
    await page.locator('[data-act="cp-opt"][data-o="1"]').click(); await page.waitForSelector('#cp-report');
    const r1 = PE.play(CPD, [1], [], 1).rows[0];
    ok((await page.locator('#cp-event h2').textContent()) === CPB.events[0].title && (await page.locator('#cp-hit').textContent()) === m1(r1.hit) && (await page.locator('#cp-stats .v').nth(1).textContent()) === m1(r1.ebitda), 'capstone: quarter 1 shows its event, the hit and EBITDA as the engine computes them');
    ok((await page.locator('[data-act="cp-rep"]').allTextContents()).join('|') === CPB.framings[r1.miss ? 'miss' : 'hit'].map((t, i) => 'ABCD'[i] + t).join('|'), 'capstone: the four framings match the quarter\'s result');
    ok(/Revenue/.test(await page.locator('#cp-event .lvchip').textContent()) && await page.locator('#cp-event a[href*="lesson-rn1-1"]').count() === 1, 'capstone: the event card names its function and links Run Rate rn1-1');
    await act(page, 'cp-back'); await page.waitForSelector('#cp-budget');
    ok((await page.evaluate(() => window.__cx.cap.get('draft').plan.length)) === 0, 'capstone: back one step undoes the budget choice');
    // start over asks first, in the page
    await page.locator('[data-act="cp-opt"][data-o="4"]').click(); await page.waitForSelector('#cp-report');
    await act(page, 'cp-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="cancel"]').click();
    ok((await page.evaluate(() => window.__cx.cap.get('draft').plan.join(''))) === '4', 'capstone: cancelling start over keeps the run');
    await act(page, 'cp-reset'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#cp-budget');
    ok((await page.evaluate(() => window.__cx.cap.get('draft').plan.length)) === 0, 'capstone: start over clears the run');
    // reference budget plans, reported candidly, through the page (the first reloads mid-run and resumes)
    for (const k of ['even', 'growth', 'lateRisk', 'best']) {
      const s = await playCp(page, CPREF(k).plan, CAND, k === 'even' ? { reloadAt: 5 } : null), want = PE.score(CPD, PE.play(CPD, CPREF(k).plan, CAND), CPB.v0, CPB.vb).total.toFixed(1);
      ok(s === want && want === CPREF(k).score.toFixed(1), 'capstone: the ' + k + ' plan scores ' + s + ' through the page (engine ' + want + ')');
    }
    ok((await page.locator('#cp-value .v').first().textContent()) === m1(B0.value) && /You found the best plan/.test(await page.locator('#cp-dverdict').textContent()), 'capstone: the best plan\'s value equals the engine');
    ok(await page.locator('#cp-events tbody tr').count() === 8 && await page.locator('#cp-funcs tbody tr').count() === 5 && await page.locator('#cp-reports .txcase').count() === 8, 'capstone: the debrief shows every event, every function and every quarter\'s report');
    ok(await page.locator('#cp-compare tbody tr').count() === CPB.ref.length + 1 && await page.locator('#cp-reprefs tbody tr').count() === CPB.reports.length, 'capstone: the debrief lists every reference plan and reporting sequence');
    const dTxt = await page.locator('main').textContent();
    ok(CPB.lesson.every(p => dTxt.indexOf(p) !== -1) && !BARE(dTxt), 'capstone: the debrief shows every lesson paragraph, no bare acronym');
    ok(CPB.rules.miss.concat(CPB.rules.hit).every(t => /\((Read|Relayed|Inferred|Computed)[^()]*\)$/.test(t)), 'capstone: every reporting rule ends with its tier tag');
    // the spin sequence: the cut fires after quarter 6, says why, and the run's value equals the engine
    const spin = PE.play(CPD, CPREF('best').plan, CPREP('spin').seq);
    let sawCut = false;
    const s2 = await playCp(page, CPREF('best').plan, CPREP('spin').seq, { check: async (pg, q) => { if (q === 7) sawCut = /cut half-year 4/.test(await pg.locator('#cp-results .hint').textContent() + await pg.locator('#cp-hist').textContent()) || /budget cut/.test(await pg.locator('#cp-results .hint').textContent()); } });
    ok(spin.cuts.join() === 'false,false,false,true' && s2 === PE.score(CPD, spin, CPB.v0, CPB.vb).total.toFixed(1) && s2 === CPREP('spin').score.toFixed(1), 'capstone: the spin sequence scores ' + s2 + ' through the page, with the cut on half-year 4');
    ok(sawCut, 'capstone: quarter 7 shows the budget was cut');
    const v = await page.locator('#cp-dverdict').textContent();
    ok(v.indexOf('The board cut half-year 4\'s budget to $' + CPD.cutBudget + 'M a quarter: confidence was ' + spin.conf[5] + ' at the end of quarter 6, below ' + CPD.confidence.threshold + '.') !== -1 && v.indexOf(m1(PE.valueOf(CPD, CPREF('best').plan))) !== -1, 'capstone: the debrief says why the cut fired and what the plan is worth without it: ' + v);
    ok(await page.locator('#cp-reports .txcase').evaluateAll(r => r.filter(x => /promise broken/.test(x.textContent)).length) === 2, 'capstone: the debrief marks both broken promises');
    ok((await page.locator('#cp-score .v').nth(3).textContent()).trim() === '100.0', 'capstone: best so far keeps the higher score');
    // the cut screen itself: the half-year 4 budget step says why
    await go(page, '#run-cxn-3', '#cp-budget');
    for (let q = 1; q <= 6; q++) { if (q % 2) await page.locator('[data-act="cp-opt"][data-o="' + CPREF('best').plan[(q - 1) / 2] + '"]').click(); await page.waitForSelector('#cp-report'); await page.locator('[data-act="cp-rep"][data-f="' + CPREP('spin').seq[q - 1] + '"]').click(); }
    await page.waitForSelector('#cp-cut');
    ok((await page.locator('#cp-cut').textContent()).indexOf('confidence was ' + spin.conf[5] + ' at the end of quarter 6') !== -1 && /\$4\.0M each/.test(await page.locator('#cp-budget').textContent()), 'capstone: the half-year 4 budget step shows the cut, why, and the cut amounts');
    await page.reload(); await page.waitForSelector('#cp-cut');
    ok(true, 'capstone: the cut screen survives a reload');
    await page.goto(URL + '#lane-boardroom'); await page.waitForSelector('.secrow');
    ok(/run in progress, quarter 7/.test(await page.locator('#boardroom-capstone-sim').textContent()), 'capstone: the lane shows the run in progress');
    await page.reload(); await page.waitForSelector('.secrow');
    ok(await page.evaluate(() => (window.__cx.cap.get('last') || {}).reports.join('')) === CPREP('spin').seq.join(''), 'capstone: the last run survives a reload');
    await ctx.close();
  }

  // ---- 2e. director cases: the build's shape and placement; practice through every step; the timed run (flags, review,
  // submit with a blank, results by competency group, time-out, reload); level filter; no bare acronyms
  {
    const { ctx, page } = await newPage();
    ok(DC.minutes === 94 && DC.route === '#cases-boardroom' && BANK.prefix.case === 'CXB', 'director cases: 94 minutes (150 ÷ 16 × 10, rounded up), route #cases-boardroom, prefix CXB');
    ok(DC.groups.map(g => g.id).join() === 'role,committees,ceo,oversight,emerging', 'director cases: five competency groups in NACD\'s order');
    ok(DC.scoring === 'No pass mark is set for this practice.', 'director cases: the only scoring statement is that no pass mark is set');
    if (!DC.placed) {
      await go(page, '#cases-boardroom', '.playtop');
      ok(/being written/.test(await page.locator('main').textContent()), 'director cases: the page says the cases are being written until the five files land');
    } else {
      ok(DC.cases.map(c => c.id).join() === 'CXB-1,CXB-2,CXB-3,CXB-4,CXB-5,CXB-6,CXB-7,CXB-8,CXB-9,CXB-10', 'director cases: CXB-1..10 in order');
      ok(DC.cases.every((c, i) => c.domain === DC.groups[Math.floor(i / 2)].id && c.steps.length >= 3 && c.steps.length <= 4 && c.steps.every((st, k) => st.id === c.id + '.' + (k + 1) && st.options.length === 4 && st.answer >= 0 && st.answer < 4)), 'director cases: two per group, three or four steps each, step ids CXB-n.k, four options');
      const deckStems = new Set([].concat(...BANK.decks.map(d => d.questions.map(q => q.stem.trim().toLowerCase()))));
      ok(DSTEPS.every(st => !deckStems.has(st.stem.trim().toLowerCase())) && !BARE(JSON.stringify(DC.cases)), 'director cases: no step repeats a deck stem; no bare colliding acronym');
      for (const g of DC.groups) { const st = [].concat(...DC.cases.filter(c => c.domain === g.id).map(c => c.steps)), pos = [0, 0, 0, 0]; st.forEach(x => pos[x.answer]++);
        ok(pos.every(x => x >= Math.floor(0.2 * st.length) && x <= Math.ceil(0.3 * st.length)), 'director cases ' + g.id + ': keys spread over A–D (' + pos.join('/') + ')'); }
      // the section page
      await go(page, '#cases-boardroom', '#dc-intro');
      const txt = await page.locator('main').textContent();
      ok(!BARE(txt) && /94 minutes/.test(await page.locator('#dc-pace').textContent()) && (await page.locator('#dc-scoring').textContent()) === 'No pass mark is set for this practice.', 'director cases: intro, pace and the no-pass-mark line');
      ok(DC.groups.every(g => txt.indexOf(g.title) !== -1), 'director cases: the page lists every competency group');
      for (const g of DC.groups) ok((await page.locator('#dc-group-' + g.id + ' a.itemrow').evaluateAll(a => a.map(x => x.getAttribute('href')))).join() === DC.cases.filter(c => c.domain === g.id).map(c => '#case-' + c.id.toLowerCase()).join(), 'director cases: group ' + g.id + ' lists its two cases with Practice links');
      // practice: CXB-1 through every step, right answers; CXB-2 all wrong; feedback and the case score
      const c1 = DC.cases[0];
      await page.locator('a.itemrow[href="#case-cxb-1"]').click(); await page.waitForSelector('#dc-situation');
      ok(/#case-cxb-1$/.test(page.url()) && (await page.locator('#dc-situation').textContent()).indexOf(c1.situation) !== -1, 'practice: #case-cxb-1 opens with the situation');
      ok(await page.locator('#dstep-2').count() === 0, 'practice: one step at a time');
      for (let k = 0; k < c1.steps.length; k++) {
        const st = c1.steps[k];
        await page.locator('#dstep-' + (k + 1) + ' [data-act="dc-ppick"][data-j="' + st.answer + '"]').click();
        const card = await page.locator('#dstep-' + (k + 1)).textContent();
        ok(/Right/.test(await page.locator('#dstep-' + (k + 1) + ' .verdict').textContent()) && card.indexOf(st.why) !== -1, 'practice: step ' + st.id + ' marks the key Right and shows the why');
        if (k + 1 < c1.steps.length) { ok(await page.locator('#dc-case-score').count() === 0, 'practice: no case score before the last step'); await act(page, 'dc-pnext'); }
      }
      await page.waitForSelector('#dc-case-score');
      ok((await page.locator('#dc-case-score h2').textContent()) === c1.steps.length + ' of ' + c1.steps.length + ' right', 'practice: the case score after the last step');
      ok((await page.evaluate(() => window.__cx.dcs.get('CXB-1'))).right === c1.steps.length, 'practice: the case result is saved');
      const c2 = DC.cases[1];
      await go(page, '#case-cxb-2', '#dc-situation');
      for (let k = 0; k < c2.steps.length; k++) { const st = c2.steps[k], w = (st.answer + 1) % 4;
        await page.locator('#dstep-' + (k + 1) + ' [data-act="dc-ppick"][data-j="' + w + '"]').click();
        ok((await page.locator('#dstep-' + (k + 1)).textContent()).indexOf(st.whyNot[w]) !== -1, 'practice: a wrong pick on ' + st.id + ' shows its why-not');
        if (k === 0) { await act(page, 'dc-restart'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="cancel"]').click(); ok(await page.locator('#dstep-1 .verdict').count() === 1, 'practice: Start over asks first, and Cancel keeps the answers'); }
        if (k + 1 < c2.steps.length) await act(page, 'dc-pnext'); }
      ok((await page.locator('#dc-case-score h2').textContent()) === '0 of ' + c2.steps.length + ' right', 'practice: all wrong scores 0');
      await page.reload(); await go(page, '#cases-boardroom', '#dc-intro');
      ok(/last practice: 4 of 4|last practice: \d of \d/.test(await page.locator('a.itemrow[href="#case-cxb-1"]').textContent()) && /last practice: 0 of/.test(await page.locator('a.itemrow[href="#case-cxb-2"]').textContent()), 'practice: results survive a reload and show on the list');
      // level filter: hide C-level; cases tagged only C-level are hidden
      await act(page, 'level', 'c-level');
      const lv = DC.cases.filter(c => c.levels.some(x => x !== 'c-level')).length;
      ok(await page.locator('a.itemrow[href^="#case-"]').count() === lv, 'director cases: the level filter hides cases at other levels (' + lv + ' shown)');
      await act(page, 'level', 'c-level');
      // clear practice results asks first
      await act(page, 'dc-clear'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForTimeout(50);
      ok(/not practiced/.test(await page.locator('a.itemrow[href="#case-cxb-1"]').textContent()) && await page.locator('[data-act="dc-clear"]').count() === 0, 'practice: Clear practice results (confirmed) clears them');
      // the timed run
      await act(page, 'dc-start'); await page.waitForSelector('#dq');
      const run0 = await page.evaluate(() => window.__cx.dcs.get('run'));
      ok(run0.ids.join() === DSTEPS.map(s => s.id).join(), 'timed run: every step of every case, in order (' + run0.ids.length + ')');
      ok(/^1:3[34]:\d\d$/.test((await page.locator('#dc-clock').textContent()).trim()), 'timed run: the clock starts at 1:34:00');
      ok((await page.locator('#dc-situation').textContent()).indexOf(DC.cases[0].situation) !== -1, 'timed run: the step shows its case\'s situation');
      await page.locator('[data-act="dc-pick"][data-j="' + DSTEPS[0].answer + '"]').click();
      ok((await page.evaluate(() => window.__cx.dcs.get('run').picks[window.__cx.dcs.get('run').ids[0]])) === DSTEPS[0].answer, 'timed run: a pick is saved');
      ok(await page.locator('#dq .opt.is-picked').count() === 1, 'timed run: the picked option is marked');
      await act(page, 'dc-flag'); ok((await page.evaluate(() => window.__cx.dcs.get('run').flags[window.__cx.dcs.get('run').ids[0]])) === 1, 'timed run: a flag is saved');
      await act(page, 'dc-go', '1'); await page.waitForSelector('#dc-earlier');
      ok((await page.locator('#dc-earlier').textContent()).indexOf(DSTEPS[0].stem) !== -1, 'timed run: a later step lists the earlier steps of its case');
      await act(page, 'dc-review'); await page.waitForSelector('.mgrid');
      ok(await page.locator('.mgrid button').count() === DSTEPS.length && await page.locator('.mgrid button.flg').count() === 1 && await page.locator('.mcase').count() === 10, 'timed run: review lists every step by case, one flagged');
      ok((await page.locator('.mcase .k').allTextContents()).join('|') === DC.cases.map((c, i) => 'Case ' + (i + 1) + ': ' + c.title).join('|'), 'timed run: review labels each case by number and title');
      await act(page, 'dc-flagged'); ok(await page.locator('.mgrid button').count() === 1, 'timed run: only flagged filter');
      // answer every step but three: two wrong and one blank
      const picks = {}; DSTEPS.forEach((st, i) => { if (i === 2) return; picks[st.id] = i === 0 || i === 5 ? (st.answer + 1) % 4 : st.answer; });
      await page.evaluate(p => { const m = window.__cx.dcs, r = m.get('run'); m.put('run', Object.assign({}, r, { picks: p })); }, picks);
      await go(page, '#cases-boardroom', '#dq'); await act(page, 'dc-review'); await page.waitForSelector('.mgrid'); await act(page, 'dc-submit'); await page.waitForSelector('.cfm');
      ok(/1 step is not answered/.test(await page.locator('.cfm').textContent()), 'timed run: submit warns about the unanswered step');
      await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#dc-score');
      const want = DSTEPS.length - 3;
      ok((await page.locator('#dc-score .v').first().textContent()).trim() === want + '/' + DSTEPS.length, 'timed run: the score counts two wrong and one blank (' + want + '/' + DSTEPS.length + ')');
      ok(await page.locator('#dc-misses details').count() === 3 && await page.locator('#dc-by tbody tr').count() === 5 && await page.locator('#dc-bycase tbody tr').count() === 10, 'timed run: three misses; five group rows and ten case rows');
      ok((await page.locator('#dc-scoring').textContent()) === 'No pass mark is set for this practice.' && !/pass mark (is|of) \d|passing|you passed|you failed/i.test(await page.locator('main').textContent()), 'timed run: says only that no pass mark is set');
      const last = await page.evaluate(() => window.__cx.dcs.get('last'));
      const byWant = {}; DC.cases.forEach(c => c.steps.forEach(st => { const b = byWant[c.domain] = byWant[c.domain] || [0, 0]; b[1]++; if (picks[st.id] === st.answer) b[0]++; }));
      ok(JSON.stringify(DC.groups.map(g => last.by[g.id])) === JSON.stringify(DC.groups.map(g => byWant[g.id])) && Object.values(last.by).reduce((a, b) => a + b[0], 0) === want, 'timed run: results by group equal the picks (' + JSON.stringify(last.by) + ')');
      ok(!BARE(await page.locator('main').textContent()) && !/undefined|NaN/.test(await page.locator('main').textContent()), 'timed run: no bare colliding acronyms or unfilled values in the results');
      ok((await page.locator('#dc-bycase tbody td:first-child').allTextContents()).join('|') === DC.cases.map((c, i) => (i + 1) + '. ' + c.title).join('|'), 'timed run: results list each case by number and title');
      await page.reload(); await go(page, '#cases-boardroom', '#dc-intro');
      ok(await page.locator('[data-act="dc-last"]').count() === 1, 'timed run: the last result survives a reload');
      await act(page, 'dc-last'); await page.waitForSelector('#dc-score'); ok((await page.locator('#dc-score .v').first().textContent()).trim() === want + '/' + DSTEPS.length, 'timed run: Last result shows it');
      // a run in progress survives a reload; abandoning asks first; time-out submits
      await act(page, 'dc-start'); await page.waitForSelector('#dq'); await page.locator('[data-act="dc-pick"][data-j="0"]').click();
      await page.reload(); await page.waitForSelector('#dq');
      ok(await page.locator('#dq .opt.is-picked[data-j="0"]').count() === 1, 'timed run: a run in progress survives a reload');
      await go(page, '#lane-boardroom', '.secrow'); ok(/Timed run in progress/.test(await page.locator('#boardroom-director-cases').textContent()), 'the lane shows the run in progress');
      await go(page, '#cases-boardroom', '#dq'); await act(page, 'dc-review'); await page.waitForSelector('.mgrid');
      await act(page, 'dc-quit'); await page.waitForSelector('.cfm'); await page.locator('[data-cfm="ok"]').click(); await page.waitForSelector('#dc-intro');
      ok(!(await page.evaluate(() => { const r = window.__cx.dcs.get('run'); return r && !r.done; })), 'timed run: Abandon (confirmed) ends the run without scoring');
      await act(page, 'dc-start'); await page.waitForSelector('#dq');
      await page.evaluate(() => { const m = window.__cx.dcs, r = m.get('run'); m.put('run', Object.assign({}, r, { start: Date.now() - 94 * 60000 - 1000 })); });
      await go(page, '#cases-boardroom', '#dc-score');
      ok(/Time ran out/.test(await page.locator('main').textContent()), 'timed run: when the clock reaches zero the run is scored');
      // pausing (optional) stops the clock and hides the case
      await act(page, 'dc-list'); await page.waitForSelector('#dc-intro'); await act(page, 'dc-pause-opt'); await act(page, 'dc-start'); await page.waitForSelector('#dq');
      await act(page, 'dc-pause'); ok(await page.locator('#dc-situation').count() === 0 && /Paused/.test(await page.locator('main').textContent()), 'timed run: pause hides the case');
      await act(page, 'dc-resume'); await page.waitForSelector('#dq'); ok(true, 'timed run: resume');
    }
    await ctx.close();
  }

  // ---- 3. idle-write check (study-kit's method): a database that returns keys sorted; no writes once idle
  {
    const STORE = {};
    const { ctx, page } = await newPage({ __bindings: { __dbGet: () => JSON.stringify(STORE), __dbPut: (src, p, d) => { STORE[p] = d; } } }, () => {
      const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.keys(v).sort().reduce((o, k) => { o[k] = sortKeys(v[k]); return o; }, {}) : v;
      const docs = {}, ready = window.__dbGet().then(j => Object.assign(docs, JSON.parse(j))), sets = {}; window.__docs = docs; window.__sets = sets;
      const mkRef = p => { const ls = []; const snap = () => ({ exists: !!docs[p], data: () => docs[p] ? JSON.parse(JSON.stringify(docs[p])) : undefined });
        return { set: async d => { sets[p] = (sets[p] || 0) + 1; docs[p] = sortKeys(JSON.parse(JSON.stringify(d))); window.__dbPut(p, docs[p]); setTimeout(() => ls.forEach(f => f(snap())), 5); }, onSnapshot: next => { ls.push(next); ready.then(() => setTimeout(() => next(snap()), 30)); return () => {}; } }; };
      const refs = {}, db = { doc: p => refs[p] || (refs[p] = mkRef(p)) };
      window.claude = { use: async n => n === 'db' ? db : n === 'user' ? { id: async () => 'u_loop' } : null };
    });
    await page.goto(URL); await page.waitForSelector('.lanebtn');
    await page.waitForTimeout(800);
    ok(/Saved to your account/.test(await page.locator('#prefs-saved').textContent()), 'save line shows the account once db attaches');
    await act(page, 'lane', 'chief-executive-officer'); await page.waitForSelector('.secrow');
    await act(page, 'level', 'director');
    const D0 = BANK.decks[0];
    if (D0) { await go(page, '#lesson-' + D0.lessons[0].id, '.opt'); const q = D0.questions[0]; await page.locator('[data-act="pick"][data-id="' + q.id + '"][data-j="' + q.answer + '"]').click(); }
    await go(page, '#run-cxn-1', '.wq');
    await page.locator('[data-act="cx-lvl"][data-y="0"][data-u="0"][data-v="2"]').click(); await page.locator('[data-act="cx-acq"][data-v="2"]').click();
    await go(page, '#run-cxn-3', '#cp-budget'); await page.locator('[data-act="cp-opt"][data-o="1"]').click(); await page.waitForSelector('#cp-report'); await page.locator('[data-act="cp-rep"][data-f="0"]').click(); await page.waitForSelector('#cp-report');
    if (DC.placed) { const c1 = DC.cases[0]; await go(page, '#case-cxb-1', '#dc-situation');
      for (let k = 0; k < c1.steps.length; k++) { await page.locator('#dstep-' + (k + 1) + ' [data-act="dc-ppick"][data-j="' + c1.steps[k].answer + '"]').click(); if (k + 1 < c1.steps.length) await act(page, 'dc-pnext'); } }
    await page.waitForTimeout(5000);
    const n = await page.evaluate(() => Object.assign({}, window.__sets));
    await page.waitForTimeout(3000);
    const n2 = await page.evaluate(() => Object.assign({}, window.__sets));
    for (const doc of ['prefs', 'cx', 'cap'].concat(D0 ? ['decks'] : [])) ok((n['data/users/u_loop/' + doc] || 0) >= 1, 'idle-write: ' + doc + ' document written (' + JSON.stringify(n) + ')');
    ok(D0 || !n['data/users/u_loop/decks'], 'idle-write: no decks document while there are no decks');
    ok(JSON.stringify(n2) === JSON.stringify(n), 'idle-write: no further writes once idle (' + JSON.stringify(n) + ' then ' + JSON.stringify(n2) + ')');
    ok(!n['data/users/u_loop/craft'] && !n['data/users/u_loop/sims'], 'idle-write: empty Craft and Simulations documents are never written');
    if (DC.placed) { const cd = await page.evaluate(() => window.__docs['data/users/u_loop/cases']); ok(cd && cd.cases['CXB-1'] && cd.cases['CXB-1'].right === DC.cases[0].steps.length, 'idle-write: the case practice result is saved to the account'); }
    else ok(!n['data/users/u_loop/cases'], 'idle-write: no cases document while the cases are not placed');
    const d = await page.evaluate(() => window.__docs['data/users/u_loop/prefs']);
    ok(d && d.prefs && d.prefs.lane && d.prefs.lane.v === 'chief-executive-officer', 'idle-write: prefs hold the lane ' + JSON.stringify(d && d.prefs));
    ok(d && d.prefs && d.prefs.levels && d.prefs.levels.v.join() === 'vp,c-level', 'idle-write: prefs hold the level filter');
    const cxDoc = await page.evaluate(() => window.__docs['data/users/u_loop/cx']);
    ok(cxDoc && cxDoc.cx.draft.plan.join('') === '2000000000002', 'idle-write: the plan in progress is saved ' + JSON.stringify(cxDoc && cxDoc.cx.draft));
    const capDoc = await page.evaluate(() => window.__docs['data/users/u_loop/cap']);
    ok(capDoc && capDoc.cap.draft.plan.join('') === '1' && capDoc.cap.draft.reports.join('') === '0', 'idle-write: the capstone run in progress is saved ' + JSON.stringify(capDoc && capDoc.cap.draft));
    if (D0) { const dd = await page.evaluate(() => window.__docs['data/users/u_loop/decks']); ok(dd && dd.decks[D0.questions[0].id].last === 1, 'idle-write: deck progress saved'); }
    // a second device: the stored copy loads, and loading it writes nothing
    await page.evaluate(() => localStorage.clear()); await page.goto(URL); await page.reload(); await page.waitForSelector('.lanebtn'); await page.waitForTimeout(3000);
    ok(/last visited/.test(await page.locator('.lanebtn[data-id="chief-executive-officer"]').textContent()), 'second device: last lane comes from the account');
    const n3 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n3) === '{}', 'second device: loading writes nothing (' + JSON.stringify(n3) + ')');
    await page.goto(URL + '#lane-chief-executive-officer'); await page.waitForSelector('.secrow'); await page.waitForTimeout(1500);
    ok(await page.locator('.tog[data-act="level"][data-id="director"]').getAttribute('aria-pressed') === 'false', 'second device: level filter comes from the account');
    const n4 = await page.evaluate(() => Object.assign({}, window.__sets));
    ok(JSON.stringify(n4) === '{}', 'second device: opening a lane by its route writes nothing (' + JSON.stringify(n4) + ')');
    await go(page, '#run-cxn-1', '.wq'); await page.waitForTimeout(1500);
    ok(await pressedPlan(page) === '2000000000002', 'second device: the plan in progress comes from the account');
    ok(JSON.stringify(await page.evaluate(() => Object.assign({}, window.__sets))) === '{}', 'second device: opening the sim writes nothing');
    await go(page, '#run-cxn-3', '#cp-report'); await page.waitForTimeout(1000);
    ok((await page.locator('#cp-event .qid').textContent()) === 'Quarter 2' && JSON.stringify(await page.evaluate(() => Object.assign({}, window.__sets))) === '{}', 'second device: the capstone run resumes at quarter 2 from the account, and opening it writes nothing');
    await ctx.close();
  }

  await browser.close();
  ok(!errs.length, 'page errors: ' + errs.join(' | '));
  console.log(pass + ' passed, ' + fails.length + ' failed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
