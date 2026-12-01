// Builds build/index.html from index.src.html, the lane data, the decks and the capital allocation sim, after validating them.
// Engines come from study-kit, pinned in vendor/study-kit/VERSION. Never edit the vendored files by hand.
// `node build.js --record` adds every current link id to published-ids.json (run after a publish).
'use strict';
const fs = require('fs');
const path = require('path');
const here = __dirname;
const { loadCraft } = require('./vendor/study-kit/tools/craft-parse.js');
const { validateSims } = require('./vendor/study-kit/tools/sims-validate.js');
const L = require('./lanes.js');
const NUM = require('./math/numbers.js');
const SRC = require('./content/sources.js');
const OUT = require('./content/outside.js');

// Id prefixes (approved Nov 30, Phase 1 outline): Craft packets CX-n, runs CXN-n, role-plays CXL-n. None of the local app
// clones uses CX-, CXN- or CXL- as an id (Measured, Nov 30; CO- is used, so it is avoided).
const PREFIX = { craft: 'CX', run: 'CXN', rp: 'CXL', case: 'CXB' };
// Director cases (Phase 4b, approved Dec 1): cases CXB-n, steps CXB-n.k. No local app clone uses CXB- (Measured Dec 1, grep
// of every clone under /home/claude).
// Some prefixes the other study apps use for packets, runs, role-plays and mock items (their published-ids.json and
// source, Measured Nov 25 and Nov 29; Dry Run uses many more for its own rooms). A Corner Office id may not start with one of these
// followed by a dash and a digit.
const TAKEN = ['TP', 'TPN', 'TPL', 'MK', 'BR', 'BRN', 'BRL', 'BP', 'CF', 'RL', 'RN', 'FX', 'RR', 'RP', 'PK', 'RT', 'RTN', 'RTL', 'RTD', 'RTM', 'NS', 'NSN', 'NSL', 'DD', 'DG', 'DGN', 'DGL', 'DGM', 'BN', 'BNN', 'BNL', 'BNM', 'CO'];
for (const p of Object.values(PREFIX)) if (TAKEN.indexOf(p) !== -1) { console.error('prefix ' + p + ' is used by another app'); process.exit(1); }

const errors = [];
const laneIds = [], sectionIds = [], seen = new Set();
const claim = (id, w) => { if (seen.has(id)) errors.push(w + ': duplicate id ' + id); seen.add(id); };
// Naming rule: colliding acronyms appear only in brackets after the full title, never alone.
const bareAcronym = t => /\b(CDO|CRO|CPO|CCO|CSO|CTO)\b/.test(String(t).replace(/\((CDO|CRO|CPO|CCO|CSO|CTO)\)/g, ''));
// Link ids use the dash form only (#lane-chief-executive-officer, #stage-cx-1-1).
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ORDER = 'chief-executive-officer,chief-strategy-officer,chief-transformation-officer,boardroom';
const SIM_ROUTES = ['#run-cxn-1', '#run-cxn-2', '#run-cxn-3'];
for (const ln of L.lanes) {
  if (!ID.test(ln.id)) errors.push('lane ' + ln.id + ': bad id');
  claim(ln.id, 'lane'); laneIds.push(ln.id);
  if (!ln.name || !ln.blurb || !ln.short || !ln.color) errors.push('lane ' + ln.id + ': name, short, blurb and color required');
  for (const t of [ln.name, ln.short, ln.blurb]) if (bareAcronym(t)) errors.push('lane ' + ln.id + ': bare colliding acronym in "' + t + '"');
}
if (laneIds.join() !== ORDER) errors.push('lanes are ' + ORDER + ' in that order (got ' + laneIds.join() + ')');
if (L.lanes.filter(l => l.active).map(l => l.id).join() !== 'chief-executive-officer,chief-strategy-officer,chief-transformation-officer,boardroom') errors.push('Phase 4b: all four lanes are open');
const levelIds = (L.levels || []).map(l => l.id);
if (levelIds.join() !== 'director,vp,c-level') errors.push('levels are director, vp, c-level');
const badLevels = v => !Array.isArray(v) || !v.length || v.some(x => levelIds.indexOf(x) === -1);
for (const lane in L.sections) {
  if (laneIds.indexOf(lane) === -1) errors.push('sections for unknown lane ' + lane);
  for (const s of L.sections[lane]) {
    const id = lane + '-' + s.id;
    if (!ID.test(id)) errors.push('section ' + id + ': bad id');
    claim(id, 'section'); sectionIds.push(id);
    if (!s.title || !s.kind || !(s.phase >= 1)) errors.push('section ' + id + ': title, kind and phase required');
    if (s.kind === 'Deck' && !fs.existsSync(path.join(here, 'content', s.deck + '.js'))) errors.push('section ' + id + ': deck ' + s.deck + ' has no content file (leave DECKS_ON false in lanes.js until it exists)');
    if (s.kind === 'Simulation' && SIM_ROUTES.indexOf(s.route) === -1) errors.push('section ' + id + ': a simulation needs a known route');
    if (s.kind === 'Director cases' && (id !== 'boardroom-director-cases' || s.route !== '#cases-boardroom')) errors.push('section ' + id + ': the director cases are boardroom-director-cases at #cases-boardroom');
    if (bareAcronym(s.title)) errors.push('section ' + id + ': bare colliding acronym');
  }
}
for (const lane in L.planned) {
  if (laneIds.indexOf(lane) === -1) errors.push('planned topics for unknown lane ' + lane);
  for (const p of L.planned[lane]) {
    if (!p.title || !p.kind || !(p.phase >= 2)) errors.push('planned ' + lane + ': title, kind and a phase from 2 on required (Phase 1 is built)');
    if (bareAcronym(p.title)) errors.push('planned ' + lane + ': bare colliding acronym in "' + p.title + '"');
  }
}
for (const ln of L.lanes.filter(l => l.active)) if (!(L.sections[ln.id] || []).length && !(L.planned[ln.id] || []).length) errors.push('open lane ' + ln.id + ': sections or planned topics required');

// ---- Decks (Phase 1 outline approved Nov 30: fnd1 and stp1, 5 lessons / 12 questions / 10 cards each). Ported from
// North Star's build.js (Nov 29).
const FL = NUM.flat(NUM.compute()), used = new Map();
const fill = (s, w) => { try { String(s).replace(/\{\{([a-z0-9.]+)(?:\|([^}]+))?\}\}/gi, (m, k, f) => { used.set(k + '|' + (f || '0'), [k, f || '0']); if (!f && typeof FL[k] === 'number' && !Number.isInteger(FL[k])) errors.push(w + ': {{' + k + '}} is ' + FL[k] + ' but has no format, so it prints rounded to a whole number'); return ''; }); return NUM.fill(s, FL); } catch (e) { errors.push(w + ': ' + e.message); return s; } };
const BLOOM = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'];
// Phase 1 outline approved Nov 30 (claude/corner-office-phase1-proposal.md): fnd1 5 lessons / 12 questions / 10 cards; stp1 the same.
const F5 = { counts: [3, 3, 2, 2, 2], cards: 10 }, F4 = { counts: [3, 3, 2, 2], cards: 8 };
// Phase 2 outline approved Nov 30 (claude/corner-office-phase2-proposal.md): dir1, pnl1, ivc1 four lessons; cpa1, xtm1, cbd1 five.
// Phase 3 outline approved Nov 30 (claude/corner-office-phase3-proposal.md): 3a cmk1, scn1, exe1, cso1 four lessons; pcd1 five.
const OUTLINE = { fnd1: F5, stp1: F5, dir1: F4, cpa1: F5, xtm1: F5, cbd1: F5, pnl1: F4, ivc1: F4, cmk1: F4, scn1: F4, pcd1: F5, exe1: F4, cso1: F4,
  // 3b: tfo1 and trn1 five lessons; vcp1, ctf1, xto1 four.
  tfo1: F5, vcp1: F4, ctf1: F4, trn1: F5, xto1: F4 };
const TIER = /\([^()]*\b(Read|Relayed|Inferred|Computed)\b[^()]*\)\s*$/;
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const outLink = k => { if (!OUT[k]) { errors.push('unknown outside link ' + k); return null; } return OUT[k]; };
const deckIds = [].concat(...Object.values(L.sections).map(a => a.filter(s => s.kind === 'Deck').map(s => s.deck)));
// Draft check for decks not yet placed in a lane: DECKCHECK=fnd1,stp1 node build.js checks them and writes nothing.
const DECKCHECK = (process.env.DECKCHECK || '').split(',').filter(Boolean);
for (const id of DECKCHECK) if (deckIds.indexOf(id) === -1) deckIds.push(id);
const DECKS = deckIds.map(id => {
  let src;
  try { src = require('./content/' + id + '.js'); } catch (e) { errors.push('deck ' + id + ': cannot load content/' + id + '.js: ' + e.message); return null; }
  const d = src.deck || {}, o = OUTLINE[d.id], w = 'deck ' + d.id;
  if (d.id !== id) errors.push('deck ' + id + ': content/' + id + '.js declares deck id ' + d.id);
  // A deck may carry its own sources: merged into SRC, never overriding a shared key.
  for (const k in (src.sources || {})) {
    if (SRC[k]) errors.push(w + ': source key ' + k + ' already exists'); else SRC[k] = src.sources[k];
    const sv = src.sources[k];
    if (!Array.isArray(sv) || sv.length !== 3 || !/^https?:\/\//.test(sv[1]) || ['Read', 'Relayed', 'Inferred'].indexOf(sv[2]) === -1) errors.push(w + ': source ' + k + ' must be [title, url, Read|Relayed|Inferred]');
    else if (bareAcronym(sv[0])) errors.push(w + ': bare colliding acronym in source ' + k);
    if (k.indexOf(d.id) !== 0) errors.push(w + ': source key ' + k + ' should start with the deck id ' + d.id);
  }
  const sec = [].concat(...Object.keys(L.sections).map(lane => L.sections[lane].filter(s => s.deck === d.id).map(s => Object.assign({ lane }, s))))[0] || {};
  if (!o) errors.push(w + ': no approved outline');
  if (laneIds.indexOf(d.lane) === -1) errors.push(w + ': unknown lane ' + d.lane);
  if (sec.lane !== d.lane && DECKCHECK.indexOf(d.id) === -1) errors.push(w + ': its lane is ' + d.lane + ' but its section is in ' + sec.lane);
  if (!ID.test(d.id || '') || d.prefix !== d.id || d.qPrefix !== String(d.id).toUpperCase() || d.cPrefix !== String(d.id).toUpperCase() + 'C') errors.push(w + ': bad id or prefixes (prefix ' + d.id + ', qPrefix ' + String(d.id).toUpperCase() + ', cPrefix ' + String(d.id).toUpperCase() + 'C)');
  if (!d.title || bareAcronym(d.title)) errors.push(w + ': a title with no bare colliding acronym');
  claim('deck-' + d.id, w);
  const lv = (x, xw) => { if (badLevels(x.levels)) errors.push(xw + ': levels must be a non-empty list of ' + levelIds.join(', ')); return x.levels; };
  const srcLessons = src.lessons || [], srcQs = src.questions || [], srcCards = src.cards || [];
  const lessons = srcLessons.map((l, i) => {
    const lw = 'lesson ' + l.id + ' (' + d.id + ')'; claim(l.id, lw);
    if (l.id !== d.prefix + '-' + (i + 1) || !l.title || !Array.isArray(l.body) || !l.body.length) errors.push(lw + ': id ' + d.prefix + '-n in order, title and body required');
    if (l.status !== 'Draft') errors.push(lw + ': status must be Draft until Kristen reviews');
    for (const p of (l.body || [])) if (!TIER.test(p)) errors.push(lw + ': every paragraph needs a tier tag: ' + String(p).slice(0, 60));
    if (!(l.sources || []).length) errors.push(lw + ': at least one source');
    for (const k of (l.sources || [])) if (!SRC[k]) errors.push(lw + ': unknown source ' + k);
    return { id: l.id, title: l.title, status: l.status, levels: lv(l, lw), body: (l.body || []).map(p => fill(p, lw)), sources: (l.sources || []).map(k => SRC[k]).filter(Boolean), links: (l.links || []).map(outLink).filter(Boolean) };
  });
  if (o && lessons.length !== o.counts.length) errors.push(w + ': ' + o.counts.length + ' lessons in the approved outline, got ' + lessons.length);
  const lessonOf = lid => srcLessons.find(l => l.id === lid);
  const pos = [0, 0, 0, 0];
  const questions = srcQs.map((q, i) => {
    const qw = 'question ' + q.id + ' (' + d.id + ')'; claim(q.id, qw);
    if (q.id !== d.qPrefix + '-' + String(i + 1).padStart(2, '0')) errors.push(qw + ': ids must run ' + d.qPrefix + '-01.. in order');
    const les = lessonOf(q.lesson); if (!les) errors.push(qw + ': unknown lesson ' + q.lesson);
    if (BLOOM.indexOf(q.level) === -1) errors.push(qw + ': level must be one of ' + BLOOM.join(', '));
    if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4) || !q.why || words(q.stem) < 6) { errors.push(qw + ': stem of 6+ words, four options, an answer and a why'); return null; }
    for (let j = 0; j < 4; j++) if (j !== q.answer && !(q.whyNot && q.whyNot[j])) errors.push(qw + ': option ' + j + ' needs a whyNot');
    if (q.whyNot && q.whyNot[q.answer]) errors.push(qw + ': the answer has a whyNot');
    pos[q.answer]++;
    const levels = q.levels || (les && les.levels);
    const out = { id: q.id, levels: lv({ levels }, qw), lesson: q.lesson, level: q.level, status: q.status === undefined ? 'Draft' : q.status, stem: fill(q.stem, qw), options: q.options.map(x => fill(x, qw)), answer: q.answer, why: fill(q.why, qw), whyNot: {} };
    for (const j in (q.whyNot || {})) out.whyNot[j] = fill(q.whyNot[j], qw);
    if (new Set(out.options).size !== 4) errors.push(qw + ': two options print the same text: ' + out.options.join(' | '));
    return out;
  }).filter(Boolean);
  if (o) o.counts.forEach((n, i) => { const got = questions.filter(q => q.lesson === d.prefix + '-' + (i + 1)).length; if (got !== n) errors.push(w + ': lesson ' + d.prefix + '-' + (i + 1) + ' needs ' + n + ' questions (outline), has ' + got); });
  // Answer keys: the key is at most 1.3 × the longest distractor, strictly longest in at most 30% of a deck, and each
  // letter is keyed 20–30% of the time.
  let longest = 0;
  for (const q of questions) { const Ls = q.options.map(x => x.length), k = Ls[q.answer], other = Math.max(...Ls.filter((x, j) => j !== q.answer));
    if (k > 1.3 * other) errors.push('question ' + q.id + ' (' + d.id + '): keyed option is ' + (k / other).toFixed(2) + ' times the longest distractor (limit 1.3)');
    if (Ls.every((x, j) => j === q.answer || x < k)) longest++; }
  if (longest > Math.floor(0.3 * questions.length)) errors.push(w + ': keyed option is the longest in ' + longest + ' of ' + questions.length + ' questions (limit ' + Math.floor(0.3 * questions.length) + ')');
  { const n = questions.length, lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n);
    if (pos.some(k => k < lo || k > hi)) errors.push(w + ': keyed answers should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')'); }
  const cards = srcCards.map((c, i) => {
    const cw = 'card ' + c.id + ' (' + d.id + ')'; claim(c.id, cw);
    if (c.id !== d.cPrefix + '-' + String(i + 1).padStart(2, '0') || !c.front || !c.back) errors.push(cw + ': id ' + d.cPrefix + '-nn in order, front and back');
    return { id: c.id, levels: lv({ levels: c.levels || levelIds.filter(x => srcLessons.some(l => (l.levels || []).indexOf(x) !== -1)) }, cw), front: fill(c.front, cw), back: fill(c.back, cw), status: c.status === undefined ? 'Draft' : c.status };
  });
  if (o && cards.length !== o.cards) errors.push(w + ': ' + o.cards + ' cards in the approved outline, got ' + cards.length);
  const ln = L.lanes.find(x => x.id === d.lane);
  return { id: d.id, title: d.title, lane: d.lane, laneShort: ln ? ln.short : d.lane, lessons, questions, cards, keyPositions: pos.join('/'), keyLongest: longest };
}).filter(Boolean);
for (const dk of DECKS) for (const t of [dk.title].concat(...dk.lessons.map(l => l.body.concat([l.title])), ...dk.questions.map(q => [q.stem, q.why].concat(q.options, Object.values(q.whyNot))), ...dk.cards.map(c => [c.front, c.back]))) {
  if (/\{\{|NaN|undefined|Infinity/.test(t)) errors.push('deck ' + dk.id + ': unfilled or bad number in: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('deck ' + dk.id + ': bare colliding acronym in: ' + String(t).slice(0, 80));
}
const GAMES = [];   // sim ids, filled by the sim blocks below
const lessonIdSet = new Set([].concat(...DECKS.map(d => d.lessons.map(l => l.id))));
// Deck drafts are checked before the sims load, so a deck can be checked while a sim is unfinished.
if (DECKCHECK.length) { const e = errors.filter(x => DECKCHECK.some(id => x.toLowerCase().indexOf(id) !== -1) || /bare colliding|unfilled|unknown (source|outside)/.test(x)); console.log(e.length ? e.join('\n') : 'deck check clean: ' + DECKCHECK.join(', ') + ' (' + DECKS.filter(d => DECKCHECK.indexOf(d.id) !== -1).map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') + ')'); process.exit(e.length ? 1 : 0); }

// ---- Director cases (Phase 4b; Phase 4 outline decision 3A, approved Dec 1). NACD-style multi-step cases about Larkfield
// Industrial's board (format Read on NACD's "About NACD Directorship Certification" page, Dec 1: part 2 is 16 case studies
// in 150 minutes, five groups of competency areas, no weights). Original content only. One file per group in
// content/cases/<domain>.js: { domain, title, sources: { key: [title, url, Read|Relayed|Inferred] }, cases: [{ id, title,
// level, situation, steps: [[stem, right, [wrong x3], why, [why not x3], [source keys], [lesson ids]]], links? }] }.
// Files load and are checked as they appear; the section is placed (shown, ids claimed) only when all five exist.
// Right answers are placed from a fixed cycle started at a different point in each file (every window of 3 to 8 steps
// keys each letter within 20–30%, Measured by search, Dec 1). CASES_DIR points the build at a test fixture;
// CASECHECK=role,... checks drafts and writes nothing.
const CASES_DIR = process.env.CASES_DIR ? path.resolve(process.env.CASES_DIR) : path.join(here, 'content', 'cases');
const CASECHECK = (process.env.CASECHECK || '').split(',').filter(Boolean);
const CASES = (() => {
  const GROUPS = [['role', 'The role of the board', 1], ['committees', 'The board\'s standing committees', 3], ['ceo', 'The board\'s duty to select the CEO', 5],
    ['oversight', 'Traditional areas of oversight', 7], ['emerging', 'Emerging areas', 9]];
  const CYCLE = [1, 3, 0, 2, 3, 1, 0, 2, 1, 3, 0, 2, 3, 1, 2, 0];
  // NACD's pace: 16 cases in 150 minutes, so ten cases take 150 ÷ 16 × 10 minutes, rounded up.
  const minutes = Math.ceil(150 / 16 * 10);
  if (minutes !== 94) errors.push('director cases: the timed run should be 94 minutes (got ' + minutes + ')');
  const deckStems = new Set([].concat(...DECKS.map(d => d.questions.map(q => q.stem.trim().toLowerCase()))));
  const STYLE = /\b(rather than|instead of|in place of)\b|\bnot\b[^.;]*\bbut\b|\bless\b[^.;]*\band more\b/i;
  const LEGAL_HOST = /^https?:\/\/([a-z0-9-]+\.)*(sec\.gov|nyse\.com|nasdaq\.com|ecfr\.gov|law\.cornell\.edu)\//i;
  const DISCLAIMER = 'Study material, not legal advice.';
  const tierOk = t => TIER.test(String(t).replace(/\s*Study material, not legal advice\.\s*$/, '').trim());
  const files = GROUPS.filter(g => fs.existsSync(path.join(CASES_DIR, g[0] + '.js'))).map(g => g[0]);
  const placed = files.length === GROUPS.length;
  const stemsSeen = new Set(), csrc = {}, out = [];
  GROUPS.forEach(([dom, gtitle, first], gi) => {
    if (files.indexOf(dom) === -1) return;
    const w = 'director cases ' + dom;
    let f; try { f = require(path.join(CASES_DIR, dom + '.js')); } catch (e) { errors.push(w + ': cannot load ' + dom + '.js: ' + e.message); return; }
    if (!f || f.domain !== dom) errors.push(w + ': domain must be \'' + dom + '\'');
    if (!f || f.title !== gtitle) errors.push(w + ': title must be "' + gtitle + '"');
    for (const k in ((f && f.sources) || {})) {
      const sv = f.sources[k];
      if (SRC[k] || csrc[k]) errors.push(w + ': source key ' + k + ' already exists');
      if (!Array.isArray(sv) || sv.length !== 3 || !sv[0] || !/^https?:\/\//.test(sv[1]) || ['Read', 'Relayed', 'Inferred'].indexOf(sv[2]) === -1) errors.push(w + ': source ' + k + ' must be [title, url, Read|Relayed|Inferred]');
      else if (bareAcronym(sv[0])) errors.push(w + ': bare colliding acronym in source ' + k);
      csrc[k] = sv;
    }
    const cs = (f && f.cases) || [];
    if (cs.length !== 2) errors.push(w + ': two cases per file (has ' + cs.length + ')');
    const pos = [0, 0, 0, 0]; let n = 0, longest = 0;
    cs.forEach((c, ci) => {
      const cid = 'CXB-' + (first + ci), cw = 'case ' + (c && c.id || cid);
      if (!c || c.id !== cid) { errors.push(w + ': case ' + (ci + 1) + ' must have id ' + cid + ' (got ' + (c && c.id) + ')'); if (!c) return; }
      claim(cid, cw);
      if (!c.title || typeof c.title !== 'string') errors.push(cw + ': a title');
      if (levelIds.indexOf(c.level) === -1) errors.push(cw + ': level must be one of ' + levelIds.join(', '));
      if (c.status !== undefined && c.status !== 'Draft') errors.push(cw + ': Draft until Kristen reviews');
      const sw = words(c.situation);
      if (sw < 80 || sw > 160) errors.push(cw + ': the situation should be 80–160 words (has ' + sw + ')');
      const links = (c.links || []).map(k => OUT[k] ? OUT[k] : (errors.push(cw + ': unknown link ' + k + ' (use a key from content/outside.js)'), null)).filter(Boolean);
      const steps = (c.steps || []);
      if (steps.length < 3 || steps.length > 4) errors.push(cw + ': three or four steps (has ' + steps.length + ')');
      const texts = [c.title, c.situation];
      const outSteps = steps.map((st, si) => {
        const sid = cid + '.' + (si + 1), qw = 'step ' + sid;
        claim(sid, qw);
        const [stem, right, wrong, why, whyNot, srcs, lessons] = st || [];
        if (!Array.isArray(st) || st.length !== 7 || typeof right !== 'string' || !right || !Array.isArray(wrong) || wrong.length !== 3 || !Array.isArray(whyNot) || whyNot.length !== 3 || !why || words(stem) < 6 || !Array.isArray(srcs) || !Array.isArray(lessons)) {
          errors.push(qw + ': [stem of 6+ words, right, [three wrong], why, [three why-nots], [source keys], [lesson ids]]'); return null; }
        if (wrong.some(x => typeof x !== 'string' || !x) || whyNot.some(x => typeof x !== 'string' || !x)) { errors.push(qw + ': every wrong option and why-not is non-empty text'); return null; }
        if (!tierOk(why)) errors.push(qw + ': the why needs a tier tag at the end: (Read, source), (Relayed, source) or (Inferred)');
        for (const k of srcs) if (!csrc[k] && !SRC[k]) errors.push(qw + ': unknown source ' + k);
        if (srcs.some(k => csrc[k] && LEGAL_HOST.test(csrc[k][1])) && why.indexOf(DISCLAIMER) === -1) errors.push(qw + ': cites a rule or regulator page, so the why says "' + DISCLAIMER + '"');
        for (const id of lessons) if (!lessonIdSet.has(id)) errors.push(qw + ': unknown lesson ' + id);
        const key = stem.trim().toLowerCase();
        if (deckStems.has(key)) errors.push(qw + ': same stem as a deck question');
        if (stemsSeen.has(key)) errors.push(qw + ': same stem as another case step'); stemsSeen.add(key);
        const at = CYCLE[(3 * gi + n) % CYCLE.length]; n++;
        const options = wrong.slice(); options.splice(at, 0, right); pos[at]++;
        if (new Set(options.map(x => x.trim().toLowerCase())).size !== 4) errors.push(qw + ': two options print the same text');
        const Ls = options.map(x => x.length), other = Math.max(...Ls.filter((x, j) => j !== at));
        if (Ls[at] > 1.3 * other) errors.push(qw + ': the right answer is ' + (Ls[at] / other).toFixed(2) + ' times the longest wrong answer (limit 1.3)');
        if (Ls.every((x, j) => j === at || x < Ls[at])) longest++;
        const wn = {}; let k = 0; for (let j = 0; j < 4; j++) if (j !== at) wn[j] = whyNot[k++];
        texts.push(stem, why, ...options, ...whyNot);
        return { id: sid, stem, options, answer: at, why, whyNot: wn, sources: srcs.map(x => csrc[x] || SRC[x]).filter(Boolean), lessons: lessons.filter(x => lessonIdSet.has(x)) };
      }).filter(Boolean);
      // Text rules: no placeholders, no bare colliding acronyms, no contrast-by-negation phrasings, and "mergers and
      // acquisitions" in full before any "M&A" in the case.
      for (const t of texts) {
        if (/\{\{|\{[A-Za-z0-9]+\}|NaN|undefined|Infinity/.test(t)) errors.push(cw + ': placeholder or bad value in: ' + String(t).slice(0, 70));
        if (bareAcronym(t)) errors.push(cw + ': bare colliding acronym in: ' + String(t).slice(0, 70));
        if (STYLE.test(t)) errors.push(cw + ': style: a "not X but Y", "rather than", "instead of", "in place of" or "less X and more Y" construction in: ' + String(t).slice(0, 70));
      }
      const all = texts.join('\n'), ma = all.search(/\bM&A\b/), full = all.search(/mergers and acquisitions/i);
      if (ma !== -1 && (full === -1 || full > ma)) errors.push(cw + ': write "mergers and acquisitions" in full before the first "M&A"');
      out.push({ id: cid, domain: dom, title: c.title, level: c.level, levels: [c.level], status: 'Draft', situation: c.situation, steps: outSteps, links });
    });
    const lo = Math.floor(0.2 * n), hi = Math.ceil(0.3 * n);
    if (n && pos.some(x => x < lo || x > hi)) errors.push(w + ': keys should spread over A–D, each ' + lo + '–' + hi + ' (got ' + pos.join('/') + ')');
    if (longest > Math.floor(0.3 * n)) errors.push(w + ': the right answer is the longest option in ' + longest + ' of ' + n + ' steps (limit ' + Math.floor(0.3 * n) + ')');
    GROUPS[gi].stats = { steps: n, keys: pos.join('/'), longest };
  });
  out.sort((a, b) => +a.id.slice(4) - +b.id.slice(4));
  return { id: 'director-cases', title: 'Director cases', status: 'Draft', placed, files, minutes, route: '#cases-boardroom', lane: 'boardroom', laneShort: 'Boardroom',
    groups: GROUPS.map(g => ({ id: g[0], title: g[1], stats: g.stats || null })), cases: placed ? out : [], checked: out,
    intro: 'Ten original multi-step cases about the board of Larkfield Industrial, a fictional US-listed industrial company. Two cases cover each of the five groups of competency areas NACD lists for its Directorship Certification exam. Each case gives a situation and three or four questions; later questions can add facts. Practice a case on its own with feedback after each answer, or take all ten in a timed run.',
    pace: 'NACD\'s exam gives 150 minutes for 16 case studies. The timed run keeps that pace: ten cases in ' + minutes + ' minutes.',
    scoring: 'No pass mark is set for this practice.',
    sources: [['NACD, About NACD Directorship Certification', 'https://www.nacdonline.org/nacd-credentials/nacd-directorship-certification/program-details/', 'Read']] };
})();
if (CASES.placed) { claim(CASES.id, 'director cases'); if (CASES.cases.length !== 10) errors.push('director cases: ten cases (has ' + CASES.cases.length + ')'); }
if (CASECHECK.length) { const e = errors.filter(x => /^(director cases|case CXB|step CXB)/.test(x)); console.log(e.length ? e.join('\n') : 'case check clean: ' + CASES.groups.filter(g => CASES.files.indexOf(g.id) !== -1 && CASECHECK.indexOf(g.id) !== -1).map(g => g.id + ' ' + g.stats.steps + ' steps, keys ' + g.stats.keys + ', longest ' + g.stats.longest).join('; ')); process.exit(e.length ? 1 : 0); }

// ---- Numbers and the capital sim: JS against Python (math/check.js)
const mc = require('./math/check.js').check(Array.from(used.values()));
if (mc.errs.length) errors.push('math cross-check failed:\n  ' + mc.errs.slice(0, 20).join('\n  '));

// ---- Shared helpers for the sims (from Run Rate's build.js)
const usd0 = d => '$' + Math.round(d).toLocaleString('en-US');
const listText = (a, c) => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + (c || 'and') + ' ' + a[a.length - 1];
const simText = (C, V, w) => {
  const f = (t, ww) => t.replace(/\{([A-Za-z0-9]+)\}/g, (m, k) => { if (!(k in V)) { errors.push(w + ' ' + ww + ': unknown {' + k + '}'); return m; } return String(V[k]); });
  C.lesson.forEach((p, i) => { if (!TIER.test(p)) errors.push(w + ' lesson ' + (i + 1) + ': needs a tier tag'); });
  for (const [id] of C.links) if (!lessonIdSet.has(id)) errors.push(w + ': unknown lesson ' + id);
  if (badLevels(C.levels)) errors.push(w + ': bad levels');
  if (C.status !== 'Draft') errors.push(w + ': Draft until Kristen reviews');
  for (const k of C.sources) if (!SRC[k]) errors.push(w + ': unknown source ' + k);
  const out = { id: C.id, title: C.title, status: C.status, levels: C.levels, blurb: f(C.blurb, 'blurb'), briefing: C.briefing.map((p, i) => f(p, 'briefing ' + i)), lesson: C.lesson.map((p, i) => f(p, 'lesson ' + i)),
    links: C.links, outside: C.outside.map(outLink).filter(Boolean), sources: C.sources.map(k => SRC[k]) };
  for (const t of [out.title, out.blurb].concat(out.briefing, out.lesson)) { if (/\{[A-Za-z0-9]+\}|NaN|undefined|null/.test(t)) errors.push(w + ': unfilled text: ' + t.slice(0, 60)); if (bareAcronym(t)) errors.push(w + ': bare colliding acronym in: ' + t.slice(0, 60)); }
  return { out, f };
};

// ---- Capital allocation (CXN-1): engine math/capital.js, checked against math/capital.py above. Every claim the
// debrief makes is asserted here, and every number in its text comes from the engine.
const CX = require('./math/capital.js'), CXD = require('./data/capital.json'), CXC = require('./content/capital.js');
claim(CXC.id, 'game'); GAMES.push(CXC.id);
const capital = (() => {
  const w = 'capital', R = mc.capital, B = R.best, none = R.none, bp = B.plan, A = CXD.acquisition;
  const lvl = (p, y, u) => p[3 * y + u], YRS = [0, 1, 2], scOf = r => CX.score(r, R.v0, R.vb), sc = r => scOf(r).toFixed(1);
  // Best plan within the limit among the plans that pass f (scans the values check.js already computed).
  const bestBy = f => { let b = -1; for (let i = 0; i < CX.COUNT; i++) { if (R.broke[i]) continue; const p = CX.planOfIndex(i); if (f(p) && (b < 0 || R.vals[i] > R.vals[b])) b = i; } return b < 0 ? null : CX.play(CXD, CX.planOfIndex(b)); };
  const every = (f) => { let n = 0, k = 0; for (let i = 0; i < CX.COUNT; i++) { const p = CX.planOfIndex(i); if (f(p)) { n++; if (R.broke[i]) k++; } } return [n, k]; };
  const peanut = bestBy(p => p.slice(0, 9).every(x => x === 1)), coreGrow = bestBy(p => YRS.every(y => lvl(p, y, 1) === 2));
  const growthMaint = bestBy(p => YRS.every(y => lvl(p, y, 0) <= 1)), legacy = bestBy(p => YRS.every(y => lvl(p, y, 2) >= 1));
  const allBuy = bestBy(p => p[9] && p[10] && p[11]), allPay = bestBy(p => !p[9] && !p[10] && !p[11]);
  const noAcq = bestBy(p => p[12] === 0), acq1 = bestBy(p => p[12] === 1), acq3 = bestBy(p => p[12] === 3);
  const best1 = CX.play(CXD, bp.slice(0, 12).concat([1]));   // the best plan's other choices, buying in year 1
  const growAll = CX.play(CXD, [2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0]);
  const [gN, gBroke] = every(p => p.slice(0, 9).every(x => x === 2)), [abN, abBroke] = every(p => p[9] && p[10] && p[11] && p[12] === 2);
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ')');
  if (CX.score(none, R.v0, R.vb) !== 0 || !none.ok) errors.push(w + ': doing nothing should stay within the limit and score 0');
  if (!B.rows.every(r => r.cash > 0)) errors.push(w + ': the best plan should have positive cash every year (else its use choice ties)');
  // Lesson 1: the best plan's shape.
  if (!(YRS.every(y => lvl(bp, y, 0) === 2 && lvl(bp, y, 1) === 1 && lvl(bp, y, 2) === 0) && bp.slice(9, 12).join('') === '011' && bp[12] === 2)) errors.push(w + ' lesson 1: the best plan should grow the growth unit, maintain the core, harvest the legacy unit, pay down in year 1, buy back in years 2 and 3 and buy in year 2 (got ' + bp.join('') + ')');
  if (!near(B.value, B.equity + CXD.buybackValue * B.returned)) errors.push(w + ' lesson 1: value = equity + buyback value × returned');
  // Lesson 2: peanut butter, core grown and growth held back all score clearly lower; the named plans have the named shape.
  if (!(peanut.plan.slice(0, 9).every(x => x === 1) && growthMaint.plan.slice(0, 9).filter((x, i) => i % 3 === 0).every(x => x === 1) && YRS.every(y => lvl(coreGrow.plan, y, 1) === 2))) errors.push(w + ' lesson 2: reference plan shapes');
  if (!(scOf(peanut) < 80 && scOf(coreGrow) < 80 && scOf(growthMaint) < 80)) errors.push(w + ' lesson 2: peanut butter, core grown and growth held back should each score below 80');
  const cs = CXD.units[1], coreStep = cs.cost[2] - cs.cost[1], coreStepE = cs.change[2] - cs.change[1];
  // Exit value of the step plus the most after-tax EBITDA it can earn before the exit (bought in year 1: two years).
  const coreStepV = coreStepE * CXD.multiple, coreStepCash = coreStepE * (1 - CXD.tax) * 2, coreStepB = coreStep * CXD.buybackValue;
  if (!(coreStepV + coreStepCash < coreStepB)) errors.push(w + ' lesson 2: the core unit\'s grow step should earn less, with its cash in between, than the same cash in buybacks');
  // Lesson 3: keeping the legacy unit scores lower; its EBITDA falls in the best plan.
  const ls = CXD.units[2], legacyExitE = B.unitExitE[2];
  if (!(scOf(legacy) < 100 && legacyExitE === ls.ebitda + 3 * ls.change[0] && YRS.every(y => lvl(legacy.plan, y, 2) === 1))) errors.push(w + ' lesson 3: maintaining the legacy unit should score lower');
  // Lesson 4: buybacks every year score lower, and every such plan that buys in year 2 breaks the limit; paying down every year scores lower.
  const afterTax = CXD.rate * (1 - CXD.tax);
  if (!(scOf(allBuy) < 100 && abN > 0 && abBroke === abN && allBuy.plan[12] !== 2 && scOf(allPay) < 100)) errors.push(w + ' lesson 4: buybacks every year should rule out the year-2 purchase and score lower; paying down every year should score lower');
  if (!(1 + 2 * afterTax > CXD.buybackValue && 1 + afterTax < CXD.buybackValue)) errors.push(w + ' lesson 4: a dollar paid down in year 1 should beat a buyback on interest saved, and one in year 2 should not');
  // Lesson 5: buying in year 1 with the best plan's other choices is worth more but breaks the limit in year 1; the best
  // year-1 purchase maintains the growth unit in year 1; year 2 fits; never and year 3 score lower.
  if (!(best1.broke === 1 && best1.value > B.value && best1.rows[0].leverage > CXD.limit)) errors.push(w + ' lesson 5: buying in year 1 with the best plan\'s choices should be worth more and break the limit in year 1');
  const acq1Grow = acq1 && CX.play(CXD, acq1.plan.map((x, i) => i === 0 ? 2 : x));   // the same plan, growing the growth unit in year 1
  if (!(acq1Grow && !acq1Grow.ok && acq1Grow.broke === 1)) errors.push(w + ' lesson 5: the best year-1 purchase with the growth unit grown in year 1 should break the limit in year 1');
  if (!(acq1 && lvl(acq1.plan, 0, 0) === 1 && acq1.rows[0].leverage <= CXD.limit && scOf(acq1) < scOf(noAcq) && scOf(noAcq) < 100 && scOf(acq3) < 100 && B.rows[1].leverage <= CXD.limit)) errors.push(w + ' lesson 5: the year-1 purchase needs the growth unit held to maintain in year 1 and scores lowest');
  // Lesson 6: every grow-everything plan breaks the limit.
  if (!(gN === 32 && gBroke === gN && !growAll.ok && growAll.rows[0].cash < 0)) errors.push(w + ' lesson 6: every plan that grows every unit every year should break the limit (' + gBroke + ' of ' + gN + ')');
  const num = x => x.toLocaleString('en-US'), pct = x => Math.round(x * 1000) / 10 + '%', times = x => CX.levText(x, CXD.limit);
  const m0 = x => x === 0 ? '$0' : (x < 0 ? '−' : '') + '$' + num(Math.abs(x)) + 'M', m1 = x => (x < 0 ? '−' : '') + '$' + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'M';
  const sgn = x => (x > 0 ? '+' : '') + m0(x);
  const unitLevels = u => CXD.levels.map((n, j) => n.toLowerCase() + ' costs ' + m0(u.cost[j]) + ' and changes EBITDA by ' + sgn(u.change[j])).join('; ');
  const V = { company: CXD.company, gE: m0(CXD.units[0].ebitda), cE: m0(CXD.units[1].ebitda), lE: m0(CXD.units[2].ebitda), debt0: m0(CXD.debt), lev0: times(CXD.debt / none.rows[0].ebitda),
    gLevels: unitLevels(CXD.units[0]), cLevels: unitLevels(CXD.units[1]), lLevels: unitLevels(CXD.units[2]),
    ratePct: pct(CXD.rate), taxPct: pct(CXD.tax), price: m0(A.price), acqE: m0(A.ebitda), integ: m0(A.integration), limit: CXD.limit, multiple: CXD.multiple,
    buyV: '$' + CXD.buybackValue.toFixed(2), v0: m1(R.v0), nPlans: num(R.n), nOk: num(R.nOk),
    bestValue: m1(B.value), bestEquity: m1(B.equity), bestReturned: m1(B.returned),
    peanutScore: sc(peanut), coreGrowScore: sc(coreGrow), coreStep: m0(coreStep), coreStepE: m0(coreStepE), coreStepV: m0(coreStepV), coreStepCash: m0(coreStepCash), coreStepB: m0(coreStepB), growthMaintScore: sc(growthMaint),
    legacyCost: m0(ls.cost[1]), legacyKeep: m0(ls.change[1] - ls.change[0]), legacyScore: sc(legacy), legacyExitE: m0(legacyExitE),
    rateAfterTaxPct: pct(afterTax), allBuyScore: sc(allBuy), allBuyAcq: allBuy.plan[12], allPayScore: sc(allPay),
    best1Value: m1(best1.value), acqYearInt: m1(CXD.rate * A.price), best1Lev: times(best1.rows[0].leverage), acq1Lev: times(acq1.rows[0].leverage), acq1Score: sc(acq1), bestLev2: times(B.rows[1].leverage), noAcqScore: sc(noAcq), acq3Score: sc(acq3),
    growAllN: gN, growAllInvest: m0(growAll.rows[0].invest), growAllBorrow1: m1(-growAll.rows[0].cash), growAllYear: growAll.broke, growAllLev: times(growAll.rows[growAll.broke - 1].leverage) };
  // Rounding must not hide the claims: the leverage printed above the limit is above it, and the ones inside are inside.
  if (!(+V.best1Lev > CXD.limit && +V.acq1Lev <= CXD.limit && +V.bestLev2 <= CXD.limit && +V.growAllLev > CXD.limit)) errors.push(w + ': a printed leverage crosses the limit when rounded');
  // Every year end of every plan: a leverage within the limit never reads the limit or more unless it is exactly on it,
  // and one over the limit always reads above it (the page and the lesson both print CX.levText).
  { let bad = 0, exact = 0, ex = '';
    for (let i = 0; i < CX.COUNT; i++) for (const r of CX.play(CXD, CX.planOfIndex(i)).rows) {
      const t = +CX.levText(r.leverage, CXD.limit), on = Math.abs(r.leverage - CXD.limit) < 1e-9;
      if (on) { exact++; if (t !== CXD.limit) bad++; } else if (r.over ? !(t > CXD.limit) : !(t < CXD.limit)) { bad++; if (!ex) ex = CX.planOfIndex(i).join('') + ' year ' + r.year + ' ' + r.leverage; } }
    if (bad) errors.push(w + ': ' + bad + ' displayed leverage figures read on the wrong side of the limit (first: ' + ex + ')');
    if (!(+V.acq1Lev < CXD.limit)) errors.push(w + ': the year-1 purchase plan should read below the limit'); }
  const { out } = simText(CXC, V, w);
  const ref = { best: B, peanut, coreGrow, growthMaint, legacy, allBuy, allPay, noAcq, acq1, acq3, best1, growAll };
  return Object.assign(out, { data: CXD, v0: R.v0, vb: R.vb, compared: R.compared, n: R.n, nOk: R.nOk, minGap: R.minGap, atLimit: R.atLimit,
    ref: Object.keys(ref).map(k => { const r = ref[k]; return { k, plan: r.plan, value: r.value, ok: r.ok, broke: r.broke, score: scOf(r) }; }) });
})();

// ---- Transformation value tracking (CXN-2): engine math/transformation.js, checked against math/transformation.py above.
// Every claim the briefing and debrief make is asserted here, and every number in their text comes from the engine.
const TX = require('./math/transformation.js'), TXD = require('./data/transformation.json'), TXC = require('./content/transformation.js');
claim(TXC.id, 'game'); GAMES.push(TXC.id);
const transformation = (() => {
  const w = 'transformation', R = mc.transformation, B = R.best, none = R.none, bp = B.plan, I = TXD.initiatives;
  const ix = id => I.findIndex(x => x.id === id), PR = ix('pricing'), SH = ix('shared'), FP = ix('footprint');
  const P = TX.PATHS.reduce((o, p, k) => (o[p] = k, o), {});
  const scOf = r => TX.score(r, R.v0, R.vb), sc = r => scOf(r).toFixed(1);
  const bestBy = (f, arr) => { const a = arr || R.vals; let b = -1; for (let i = 0; i < TX.COUNT; i++) { if (R.broke[i]) continue; if (f(TX.planOfIndex(i)) && (b < 0 || a[i] > a[b] + 1e-9)) b = i; } return b < 0 ? null : TX.play(TXD, TX.planOfIndex(b)); };
  const alone = (i, k) => { const o = TX.one(TXD, I[i], k); return TXD.multiple * o.realized - o.cost; };
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  if (I.length !== 6 || [PR, SH, FP].some(i => i < 0)) errors.push(w + ': six initiatives including pricing, shared and footprint');
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ')');
  if (!none.ok || scOf(none) !== 0 || none.plan.some(x => x !== P.S)) errors.push(w + ': stopping everything should stay within the caps and score 0');
  // Lesson 1: the best plan's shape (continue the four strong ones, rescope pricing, stop shared at quarter 2).
  const want = I.map((x, i) => i === PR ? P.RR : i === SH ? P.S : P.CC);
  if (bp.join() !== want.join()) errors.push(w + ' lesson 1: the best plan should be ' + want.map(k => TX.PATHS[k]).join(' ') + ' (got ' + bp.map(k => TX.PATHS[k]).join(' ') + ')');
  if (!near(B.value, TXD.multiple * B.realized - B.y1 - B.y2)) errors.push(w + ' lesson 1: value = multiple × realized − one-off');
  // Lesson 2: the plan that looks best on booked savings rescopes footprint and restores pricing; it scores clearly lower.
  const bk = bestBy(() => true, R.bvals), bkWant = I.map((x, i) => i === FP ? P.RR : i === PR ? P.RC : i === SH ? P.S : P.CC);
  if (!bk || bk.plan.join() !== bkWant.join()) errors.push(w + ' lesson 2: the booked-view best should rescope footprint and restore pricing (got ' + (bk && bk.plan.map(k => TX.PATHS[k]).join(' ')) + ')');
  if (!(bk && bk.bookedValue > B.bookedValue && scOf(bk) < 85)) errors.push(w + ' lesson 2: the booked-view best should look better on booked savings and score below 85');
  const q2 = i => TX.rows(TXD, i, P.CC, 2)[1];
  if (!(q2(SH).realized < 0.2 * q2(SH).booked && q2(PR).realized < 0.5 * q2(PR).booked)) errors.push(w + ' lesson 2: shared and pricing should show heavy leakage by quarter 2');
  // Lesson 3: rescoping pricing beats continuing and stopping it, taken alone; the best plan that never rescopes scores lower.
  const noRescope = bestBy(p => p.every(k => k === P.S || k === P.CC || k === P.CS));
  const pricingFull = bestBy(p => p[PR] === P.CC);
  if (!(alone(PR, P.RR) > alone(PR, P.CC) && alone(PR, P.RR) > alone(PR, P.S) && alone(PR, P.RR) > alone(PR, P.CR) && noRescope && noRescope.plan[PR] === P.S && scOf(noRescope) < 90 && pricingFull && scOf(pricingFull) < 90)) errors.push(w + ' lesson 3: rescoping pricing at quarter 2 should be its best path taken alone; the best plans that never rescope or keep pricing at full scope should stop pricing and score below 90');
  // Lesson 4: stopping shared at quarter 2 is its best path; stopping at quarter 4 costs more and breaks year 1 with the best plan.
  if (!TX.PATHS.every((p, k) => k === P.S || alone(SH, k) < alone(SH, P.S))) errors.push(w + ' lesson 4: stopping shared services at quarter 2 should be its best path');
  const late = TX.play(TXD, bp.map((k, i) => i === SH ? P.CS : k)), cs = TX.one(TXD, I[SH], P.CS), s0 = TX.one(TXD, I[SH], P.S);
  const lateExtra = cs.cost - s0.cost, lateKeep = TXD.multiple * (cs.realized - s0.realized), lateLoss = alone(SH, P.S) - alone(SH, P.CS);
  if (!(late.broke === 1 && lateExtra > lateKeep && near(lateLoss, lateExtra - lateKeep))) errors.push(w + ' lesson 4: the late stop should cost more than it keeps and break year 1');
  // Lesson 5: continuing everything breaks both caps and is worth less; the best plan that stops nothing scores lower.
  const all = TX.play(TXD, I.map(() => P.CC)), stopsNone = p => p.every(k => k !== P.S && k !== P.CS && k !== P.RS);
  let noStopN = 0, noStopOver = 0; for (let i = 0; i < TX.COUNT; i++) if (stopsNone(TX.planOfIndex(i))) { noStopN++; if (R.broke[i]) noStopOver++; }
  const keepShared = bestBy(p => [P.CC, P.CR, P.RR, P.RC].indexOf(p[SH]) !== -1);
  if (!(all.over[0] && all.over[1] && all.value < B.value && noStopN === Math.pow(4, 6) && noStopOver === noStopN && keepShared && scOf(keepShared) < 70)) errors.push(w + ' lesson 5: continuing everything should break both caps and be worth less; every plan that stops nothing should break a cap; keeping shared services running should score below 70');
  // Digital operations books behind plan (the report shows it); every other initiative books its plan.
  if (!(I.some(x => x.delivery < 1))) errors.push(w + ': one initiative should book behind plan');
  const n2 = x => x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const m1 = x => (x < 0 ? '−' : '') + '$' + Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'M';
  const m2 = x => (x < 0 ? '−' : '') + '$' + n2(Math.abs(x)) + 'M';
  const m0 = x => '$' + x.toLocaleString('en-US') + 'M', pct = x => Math.round(x * 1000) / 10 + '%', num = x => x.toLocaleString('en-US');
  for (const [a, b] of [[lateExtra, 'late extra'], [B.cost, 'best cost'], [all.y1, 'all y1'], [all.y2, 'all y2'], [late.y1, 'late y1']]) if (!near(a * 10, Math.round(a * 10))) errors.push(w + ': ' + b + ' should be a whole tenth (' + a + ')');
  const rR = TX.rescopedRate(TXD, I[PR]);
  const V = { company: TXD.company, rsSavePct: pct(TXD.rescope.saving), rsCostPct: pct(TXD.rescope.cost), leakCutPct: pct(TXD.rescope.leakCut), fee: m0(TXD.restore.fee), lag: TXD.restore.lag === 1 ? 'one' : num(TXD.restore.lag),
    keepPct: pct(TXD.keep), lim1: m0(TXD.limits[0]), lim2: m0(TXD.limits[1]), multiple: TXD.multiple, v0: m2(R.v0), nPlans: num(R.n), nOk: num(R.nOk),
    bestRR: m2(B.realized), bestGross: m2(TXD.multiple * B.realized), bestCost: m1(B.cost), bestY1: m1(B.y1), bestY2: m1(B.y2), bestValue: m2(B.value),
    shB2: m2(q2(SH).booked), shR2: m2(q2(SH).realized), prB2: m2(q2(PR).booked), prR2: m2(q2(PR).realized),
    bkBooked: m2(bk.bookedValue), bestBooked: m2(B.bookedValue), bkValue: m2(bk.value), bkScore: sc(bk), bkGap: m2(bk.bookedValue - bk.value),
    prRate: pct(I[PR].realization), prRateR: pct(rR), prPlanR: m1(I[PR].plan * TXD.rescope.saving), prRR: m2(alone(PR, P.RR)), prCC: m2(alone(PR, P.CC)), prS: m2(alone(PR, P.S)), noRescopeScore: sc(noRescope), pricingFullScore: sc(pricingFull),
    shRate: pct(I[SH].realization), shS: m2(alone(SH, P.S)), shC12: m1(s0.cost), lateExtra: m1(lateExtra), lateKeep: m2(lateKeep), lateLoss: m2(lateLoss), lateY1: m1(late.y1), shRR: m2(alone(SH, P.RR)),
    allY1: m1(all.y1), allY2: m1(all.y2), allValue: m2(all.value), noStopN: num(noStopN), keepSharedScore: sc(keepShared) };
  const { out } = simText(TXC, V, w);
  // Kristen's text rules: no contrast-by-negation phrasings in the sim's text.
  for (const t of [out.blurb].concat(out.briefing, out.lesson)) if (/\b(rather than|instead of|in place of|instead)\b|\bnot\b[^.]*\bbut\b|\bless\b[^.]*\band more\b/i.test(t)) errors.push(w + ': banned contrast phrasing in: ' + t.slice(0, 70));
  const ref = { best: B, booked: bk, pricingFull, noRescope, keepShared, late, all, none };
  return Object.assign(out, { data: TXD, v0: R.v0, vb: R.vb, compared: R.compared, rowsCompared: R.rowsCompared, ms: R.ms, n: R.n, nOk: R.nOk, minGap: R.minGap, atLimit: R.atLimit,
    ref: Object.keys(ref).map(k => { const r = ref[k]; return { k, plan: r.plan, value: r.value, bookedValue: r.bookedValue, y1: r.y1, y2: r.y2, ok: r.ok, broke: r.broke, score: scOf(r) }; }) });
})();

// ---- Boardroom capstone (CXN-3): engine math/capstone.js, checked against math/capstone.py above (every budget plan,
// and every reporting sequence for the best plan and each reference budget plan). Phase 4c outline approved Dec 1.
// Every claim the briefing and debrief make is asserted here, and every number in their text comes from the engine.
const CP = require('./math/capstone.js'), CPD = require('./data/capstone.json'), CPC = require('./content/capstone.js');
claim(CPC.id, 'game'); GAMES.push(CPC.id);
const capstone = (() => {
  const w = 'capstone', R = mc.capstone, FN = CPD.functions, E = CPD.events, RF = R.refPlans;
  const fi = id => FN.findIndex(f => f.id === id), ei = id => E.findIndex(x => x.id === id), pairOf = (a, b) => CP.OPTIONS.findIndex(x => x && x[0] === Math.min(fi(a), fi(b)) && x[1] === Math.max(fi(a), fi(b)));
  const CAND = new Array(CP.Q).fill(0), full = plan => CP.play(CPD, plan, CAND), sc = r => CP.score(CPD, r, R.v0, R.vb);
  const near = (a, b) => Math.abs(a - b) < 1e-9, sum = a => a.reduce((x, y) => x + y, 0);
  const n1 = x => Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const m1 = x => (x < 0 ? '−' : '') + '$' + n1(x) + 'M', m0 = x => '$' + x.toLocaleString('en-US') + 'M', pct = x => Math.round(x * 10000) / 100 + '%';
  const optName = o => !CP.OPTIONS[o] ? 'an even split' : CP.OPTIONS[o].map(f => FN[f].name.toLowerCase()).join(' and ');
  const B = full(RF.best), even = full(RF.even), growth = full(RF.growth), revEvery = full(RF.revEvery), noRisk = full(RF.noRisk), late = full(RF.lateRisk);
  const hits = r => sum(r.rows.map(x => x.hit)), at = (r, id) => r.rows[ei(id)];
  if (R.ties !== 1) errors.push(w + ': the best plan should be unique (' + R.ties + ')');
  if (!even.done || !near(even.value, R.v0) || sc(even).outcome !== 0) errors.push(w + ': the even split should be worth v0 and score 0 for the outcome');
  // Lesson 1: the best plan's shape, and the launch slip is its smallest hit.
  const want = [pairOf('revenue', 'operations'), pairOf('people', 'risk'), pairOf('operations', 'risk'), pairOf('operations', 'people')];
  if (RF.best.join() !== want.join()) errors.push(w + ' lesson 1: the best plan should be ' + want.map(optName).join(' | ') + ' (got ' + RF.best.map(optName).join(' | ') + ')');
  if (!near(B.value, R.vb) || B.cut || B.points !== CP.maxPoints(CPD) || !near(sc(B).total, 100)) errors.push(w + ' lesson 1: the best plan, reported candidly, should score 100 with no cut');
  const bestFcf = sum(B.rows.map(x => x.fcf)), bestExit = CPD.multiple * 4 * B.rows[7].ebitda;
  if (!near(B.value, bestFcf + bestExit)) errors.push(w + ' lesson 1: value = free cash flow + multiple × 4 × quarter 8 EBITDA');
  if (!B.rows.every((x, i) => i === ei('launch') || x.hit > at(B, 'launch').hit)) errors.push(w + ' lesson 1: the launch slip should be the best plan\'s smallest hit');
  if (RF.best.some(o => CP.OPTIONS[o].indexOf(fi('product')) !== -1)) errors.push(w + ' lesson 1: the best plan never gives product a double share');
  let second = -1; for (let i = 0; i < CP.COUNT; i++) if (i !== CP.indexOfPlan(RF.best) && (second < 0 || R.vals[i] > R.vals[second])) second = i;
  if (!(R.vb - R.vals[second] > 1)) errors.push(w + ' lesson 1: the best plan should beat the next best by more than $1M');
  // Lesson 2: the even split scores clearly lower, and every event bar the launch slip hits harder.
  if (!(R.vb - R.v0 > 50 && hits(even) > hits(B))) errors.push(w + ' lesson 2: the even split should be worth over $50M less and take bigger hits');
  // Lesson 3: growth every half-year has the most revenue but loses on the events, and ends below the even split.
  const losses = E.map((x, i) => [x.id, growth.rows[i].hit - B.rows[i].hit]).filter(x => x[1] > 1);
  if (!(growth.value < R.v0 && growth.rows[7].revenue > B.rows[7].revenue && hits(growth) > hits(B) && losses.length >= 3)) errors.push(w + ' lesson 3: funding revenue and product every half-year should end with more revenue, bigger hits and a value below the even split');
  if (!(revEvery.value < R.vb && sc(revEvery).total < 90)) errors.push(w + ' lesson 3: the best plan with revenue in every pair should score below 90');
  // Lesson 4: risk funded in half-year 2 carries into quarter 5.
  const rk = fi('risk'), q5 = ei('ransomware'), q6 = ei('compliance');
  if (!(CP.OPTIONS[RF.best[1]].indexOf(rk) !== -1 && late.rows[q5].caps[rk] < B.rows[q5].caps[rk] && late.rows[q5].hit > B.rows[q5].hit && late.rows[q6].hit > B.rows[q6].hit && late.value < B.value && E[q5].fn === 'risk' && E[q6].fn === 'risk')) errors.push(w + ' lesson 4: risk built in half-year 2 should soften the quarter 5 attack');
  // Lesson 5: the spin sequence on the best plan: good news over the quarter 2 miss, promises after the quarter 4 and 5
  // misses, both broken; the cut lands on half-year 4 and lowers the value. Full reporting marks never trigger a cut, and
  // every cut lowers the value, for every reporting sequence of every swept plan.
  const RR = CP.reportRefs(CPD, RF.best), spin = CP.play(CPD, RF.best, RR.spin);
  const missQ = B.rows.filter(x => x.miss).map(x => x.q);
  if (missQ.join() !== '2,4,5' || RR.spin.join('') !== '01033000') errors.push(w + ' lesson 5: the best plan should miss quarters 2, 4 and 5 and the spin sequence be 01033000 (misses ' + missQ.join() + ', spin ' + RR.spin.join('') + ')');
  const brokenN = spin.rows.filter(x => x.promise && !x.promise.kept).length;
  if (!(brokenN === 2 && spin.cuts.join() === 'false,false,false,true' && spin.conf[5] < CPD.confidence.threshold && spin.value < B.value)) errors.push(w + ' lesson 5: the spin sequence should break two promises and cut half-year 4 only, lowering the value');
  for (const k of Object.keys(R.sweeps)) { const S = R.sweeps[k], v = CP.valueOf(CPD, RF[k]); let bad = 0, badV = 0;
    for (let i = 0; i < CP.NREP; i++) { if (S.points[i] === CP.maxPoints(CPD) && S.cutMask[i]) bad++; if (S.cutMask[i] ? !(S.value[i] < v - 1e-6) : !near(S.value[i], v)) badV++; }
    if (bad) errors.push(w + ' ' + k + ': ' + bad + ' sequences with full reporting marks trigger a cut');
    if (badV) errors.push(w + ' ' + k + ': ' + badV + ' sequences where a cut does not lower the value (or no cut changes it)'); }
  // Rounding must not hide a claim: the figures the lessons compare print differently.
  const V = { company: CPD.company, rev0: m0(CPD.revenue0), g0Pct: pct(CPD.growth0), m0Pct: pct(CPD.margin0), t0: m0(CPD.turnover0), planList: CPD.plan.map(m0).join(', '),
    budget: m0(CPD.budget), evenEach: m1(CPD.budget / 5), pairEach: m1(2 * CPD.budget / 7), otherEach: m1(CPD.budget / 7), decayPct: pct(CPD.decay), cap0: CPD.cap0,
    gRevPts: Math.round(CPD.gRevenue * 1e6) / 1e4, gProdPts: Math.round(CPD.gProduct * 1e6) / 1e4, mOpsPts: Math.round(CPD.mOps * 1e6) / 1e4, tPpl: m1(CPD.tPeople),
    full: CPD.soft.full, floorPct: pct(CPD.soft.floor), fixed: m0(CPD.fixedCash), multiple: CPD.multiple, confStart: CPD.confidence.start, confMax: CPD.confidence.max,
    threshold: CPD.confidence.threshold, cutBudget: m0(CPD.cutBudget), v0: m1(R.v0), maxPts: CP.maxPoints(CPD), nPlans: CP.COUNT.toLocaleString('en-US'), nReports: CP.NREP.toLocaleString('en-US'),
    brokenAbs: Math.abs(CPD.rules.broken), midPct: pct(E[ei('activist')].mid), actPts: Math.round(1e4 / E[ei('activist')].width) / 100,
    soft14: pct(Math.max(CPD.soft.floor, 1 - CPD.cap0 / CPD.soft.full)), soft20: pct(Math.max(CPD.soft.floor, 1 - 20 / CPD.soft.full)),
    bestLaunch: m1(at(B, 'launch').hit), bestValue: m1(B.value), bestFcf: m1(bestFcf), bestExit: m1(bestExit), bestE8: m1(B.rows[7].ebitda), secondPlan: CP.planOfIndex(second).map(optName).join(', then '), secondValue: m1(R.vals[second]),
    evenGap: m1(R.vb - R.v0), evenScore: sc(even).total.toFixed(1), evenHits: m1(hits(even)), bestHits: m1(hits(B)),
    growthRev: m1(growth.rows[7].revenue), bestRev: m1(B.rows[7].revenue), growthHits: m1(hits(growth)), growthValue: m1(growth.value), growthScore: sc(growth).total.toFixed(1),
    growthLosses: listText(losses.map(([id]) => CPC.events[id].short + ' ' + m1(growth.rows[ei(id)].hit) + ' against ' + m1(B.rows[ei(id)].hit))),
    revEveryValue: m1(revEvery.value), revEveryScore: sc(revEvery).total.toFixed(1),
    riskQ5: n1(B.rows[q5].caps[rk]), altRiskQ5: n1(late.rows[q5].caps[rk]), bestRansom: m1(B.rows[q5].hit), altRansom: m1(late.rows[q5].hit), altComp: m1(late.rows[q6].hit), bestComp: m1(B.rows[q6].hit), altValue: m1(late.value), altScore: sc(late).total.toFixed(1),
    spinConf6: spin.conf[5], spinLoss: m1(B.value - spin.value), spinScore: sc(spin).total.toFixed(1), spinOutcome: sc(spin).outcome.toFixed(1), spinReporting: sc(spin).reporting.toFixed(1), bestTotal: sc(B).total.toFixed(1) };
  if (V.riskQ5 === V.altRiskQ5 || V.bestRansom === V.altRansom || V.growthValue === V.v0) errors.push(w + ': compared figures print the same when rounded');
  const { out, f } = simText(CPC, V, w);
  // Event cards, framings and rule texts: filled and checked like the rest of the sim's text.
  const rp2 = require('./content/roleplay/cxl-2.js')(fill);
  const events = E.map((x, i) => { const c = CPC.events[x.id];
    if (!c) { errors.push(w + ': no text for event ' + x.id); return null; }
    for (const id of (c.lessons || [])) if (!lessonIdSet.has(id)) errors.push(w + ' event ' + x.id + ': unknown lesson ' + id);
    if ((c.rp || []).some(id => id !== rp2.id)) errors.push(w + ' event ' + x.id + ': unknown role-play');
    return { q: x.q, id: x.id, fn: x.fn, fnName: x.fn === 'all' ? 'All five functions (the quarter\'s results)' : FN[fi(x.fn)].name, type: x.type, base: x.base, short: c.short, title: c.title, text: f(c.text, 'event ' + x.id),
      outside: (c.outside || []).map(outLink).filter(Boolean), lessons: (c.lessons || []).map(id => [id, (DECKS.find(d => d.lessons.some(l => l.id === id)) || { lessons: [] }).lessons.find(l => l.id === id).title]),
      rp: (c.rp || []).map(id => [id, rp2.title, '#rp-' + id.toLowerCase()]) }; }).filter(Boolean);
  const rules = { miss: CPC.rules.miss.map((t, j) => f(t, 'rule miss ' + j)), hit: CPC.rules.hit.map((t, j) => f(t, 'rule hit ' + j)) };
  for (const t of [].concat(rules.miss, rules.hit)) if (!TIER.test(t)) errors.push(w + ': every rule text needs a tier tag: ' + t.slice(0, 60));
  const options = CP.OPTIONS.map((x, o) => ({ o, name: o ? FN[x[0]].name + ' and ' + FN[x[1]].name.toLowerCase() : 'Even split',
    funds: o ? m1(2 * CPD.budget / 7) + ' a quarter each to ' + optName(o) + ', ' + m1(CPD.budget / 7) + ' to each of the rest' : m1(CPD.budget / 5) + ' a quarter to each function',
    cutFunds: o ? m1(2 * CPD.cutBudget / 7) + ' each to ' + optName(o) + ', ' + m1(CPD.cutBudget / 7) + ' to each of the rest' : m1(CPD.cutBudget / 5) + ' to each function' }));
  const texts = [out.blurb].concat(out.briefing, out.lesson, rules.miss, rules.hit, CPC.framings.miss, CPC.framings.hit, ...events.map(x => [x.title, x.text]), options.map(x => x.name + ' ' + x.funds));
  for (const t of texts) {
    if (/\{[A-Za-z0-9]+\}|NaN|undefined|null|Infinity/.test(t)) errors.push(w + ': unfilled text: ' + t.slice(0, 60));
    if (bareAcronym(t)) errors.push(w + ': bare colliding acronym in: ' + t.slice(0, 60));
    // Kristen's text rules: no contrast-by-negation phrasings in the sim's text.
    if (/\b(rather than|instead of|in place of|instead)\b|\bnot\b[^.]*\bbut\b|\bless\b[^.]*\band more\b/i.test(t)) errors.push(w + ': banned contrast phrasing in: ' + t.slice(0, 70));
  }
  for (const t of out.lesson) if (!TIER.test(t)) errors.push(w + ': lesson paragraph needs a tier tag');
  if (events.some(x => /legal|regulat|counsel|SEC\b/i.test(x.text) && !/Study material, not legal advice\./.test(x.text))) errors.push(w + ': an event that names a rule or regulator says "Study material, not legal advice."');
  const NAMES = { best: 'Best plan', even: 'Even split', growth: 'Revenue and product every half-year', revEvery: 'Best with revenue in every pair', noRisk: 'Best that never gives risk a double share', lateRisk: 'Best plan with product and people in half-year 2' };
  const RNAMES = { candid: 'Lead with the result, its cause and the fix, every quarter', spin: 'Good news over the first miss, then promise the gap back', goodNews: 'Good news first, every quarter', numbers: 'Numbers without comment, every quarter', promise: 'Promise more next quarter, every quarter' };
  const ref = Object.keys(RF).map(k => { const r = full(RF[k]), s = sc(r); return { k, name: NAMES[k], plan: RF[k], value: r.value, points: r.points, cut: r.cut, outcome: s.outcome, reporting: s.reporting, score: s.total, hits: r.rows.map(x => x.hit) }; });
  const reports = Object.keys(RR).map(k => { const r = CP.play(CPD, RF.best, RR[k]), s = sc(r); return { k, name: RNAMES[k], seq: RR[k], value: r.value, points: r.points, cuts: r.cuts, conf: r.conf, outcome: s.outcome, reporting: s.reporting, score: s.total }; });
  return Object.assign(out, { data: CPD, v0: R.v0, vb: R.vb, n: R.n, compared: R.compared, seqCompared: R.seqCompared, ms: R.ms, minGap: R.minGap, maxPoints: CP.maxPoints(CPD),
    events, framings: CPC.framings, rules, options, ref, reports });
})();

// Engines (Phase 4a, Phase 4 outline approved Dec 1): Craft packets CX-n (content/craft/cx-n.js + craft-src/*.md, numbers filled
// from math/ into build/craft/) and role-plays CXL-n (content/roleplay/cxl-n.js), validated by study-kit's tools, as in
// Bench Strength. Each item carries lane, section and levels; each stage carries the level it practises. Each item sits in its
// own chair's lane.
const listJs = d => fs.existsSync(path.join(here, d)) ? fs.readdirSync(path.join(here, d)).filter(x => /\.js$/.test(x)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })) : [];
const craftDefs = listJs('content/craft').map(f => require('./content/craft/' + f));
const craftDir = path.join(here, 'build', 'craft'); fs.mkdirSync(craftDir, { recursive: true });
for (const d of craftDefs) {
  try { fs.writeFileSync(path.join(craftDir, d.file), fill(fs.readFileSync(path.join(here, 'craft-src', d.file), 'utf8'), 'packet ' + d.id)); } catch (e) { errors.push('packet ' + d.id + ': ' + e.message); }
  for (const st of d.stages) st.checklist = st.checklist.map(x => fill(x, 'stage ' + st.id));
}
const craft = loadCraft(craftDefs, { dir: craftDir, idPrefix: PREFIX.craft, lessonIds: lessonIdSet, takenIds: new Set() });
errors.push(...craft.errors);
const rpDefs = listJs('content/roleplay').map(f => require('./content/roleplay/' + f)(fill));
const sims = validateSims({ runs: [], roleplays: rpDefs, runPrefix: PREFIX.run, rpPrefix: PREFIX.rp, lessonIds: lessonIdSet, takenIds: new Set(craft.ids.concat(GAMES)) });
errors.push(...sims.errors);
for (const x of [].concat(craftDefs, rpDefs)) {
  if (sectionIds.indexOf(x.lane + '-' + x.section) === -1) errors.push(x.id + ': unknown section ' + x.lane + '-' + x.section);
  if (badLevels(x.levels)) errors.push(x.id + ': levels must be a non-empty list of director, vp, c-level');
  if (x.status !== 'Draft') errors.push(x.id + ': Draft until Kristen reviews');
}
for (const d of craftDefs) for (const st of d.stages) if (['director', 'vp', 'c-level'].indexOf(st.level) === -1) errors.push(st.id + ': stage level must be director, vp or c-level');
for (const p of craft.packets) { const d = craftDefs.find(x => x.id === p.id); p.lane = d.lane; p.levels = d.levels; p.section = d.section; p.status = d.status; p.stages.forEach((st, i) => { st.level = d.stages[i].level; }); }
const ptexts = [].concat(...craft.packets.map(p => [p.title, p.role, p.blurb, JSON.stringify(p.lead), JSON.stringify(p.sections), JSON.stringify(p.key), JSON.stringify(p.grading), p.taskLead, p.planted].concat(p.taskList, p.stages.map(st => JSON.stringify(st)))), sims.roleplays.map(r => JSON.stringify(r)));
for (const t of ptexts) {
  if (/\{\{|NaN|Infinity|undefined/.test(t)) errors.push('unfilled or bad number in a packet or role-play: ' + String(t).slice(0, 80));
  if (bareAcronym(t)) errors.push('bare colliding acronym in a packet or role-play: ' + String(t).slice(0, 80));
}
for (const id of [].concat(craft.ids, sims.ids, GAMES, CASES.checked.map(c => c.id))) if (TAKEN.some(p => new RegExp('^' + p + '-\\d').test(id))) errors.push(id + ': starts with a prefix another app uses');

// Published link ids: the build refuses to drop any.
const PUB = path.join(here, 'published-ids.json');
const pub = JSON.parse(fs.readFileSync(PUB, 'utf8'));
const now = { lanes: laneIds, sections: sectionIds, craft: craft.ids, sims: sims.ids,
  lessons: [].concat(...DECKS.map(d => d.lessons.map(l => l.id))), questions: [].concat(...DECKS.map(d => d.questions.map(q => q.id))),
  cards: [].concat(...DECKS.map(d => d.cards.map(c => c.id))), decks: DECKS.map(d => d.id), games: GAMES,
  cases: CASES.cases.map(c => c.id), caseSteps: [].concat(...CASES.cases.map(c => c.steps.map(s => s.id))) };
for (const k of Object.keys(pub)) if (k !== 'note' && !(k in now)) errors.push('published-ids.json has an unknown kind ' + k);
for (const k of Object.keys(now)) for (const id of (pub[k] || [])) if (now[k].indexOf(id) === -1) errors.push('published ' + k + ' id ' + id + ' is missing; links depend on it');
if (DECKCHECK.length) { const e = errors.filter(x => DECKCHECK.some(id => x.toLowerCase().indexOf(id) !== -1) || /bare colliding|unfilled|unknown (source|outside)|math cross-check/.test(x)); console.log(e.length ? e.join('\n') : 'deck check clean: ' + DECKCHECK.join(', ') + ' (' + DECKS.filter(d => DECKCHECK.indexOf(d.id) !== -1).map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') + ')'); process.exit(e.length ? 1 : 0); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
if (process.argv.includes('--record')) {
  const rec = { note: pub.note };
  for (const k of Object.keys(now)) rec[k] = Array.from(new Set((pub[k] || []).concat(now[k])));
  fs.writeFileSync(PUB, JSON.stringify(rec, null, 1) + '\n');
  console.log('recorded', Object.keys(now).map(k => rec[k].length + ' ' + k).join(', '));
}

const read = f => fs.readFileSync(path.join(here, f), 'utf8');
const kitVersion = read('vendor/study-kit/VERSION').split('\n')[0].trim();
const bank = { levels: L.levels, lanes: L.lanes, sections: L.sections, planned: L.planned, exam: L.exam, craft: craft.packets, runs: sims.runs, roleplays: sims.roleplays, kitVersion, prefix: PREFIX, decks: DECKS, capital, transformation, capstone,
  cases: Object.assign({}, CASES, { checked: undefined }) };
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const json = JSON.stringify(bank).replace(/<\//g, '<\\/').split(LS).join('\\u2028').split(PS).join('\\u2029');
const tpl = read('index.src.html');
for (const t of ['__BANK__', '__STUDY_KIT__', '__SHELL_CSS__', '__KIT_CSS__', '__CX_ENGINE__', '__TX_ENGINE__', '__CP_ENGINE__']) if (tpl.split(t).length !== 2) { console.error('template must contain one ' + t); process.exit(1); }
const kit = read('vendor/study-kit/study-kit.js').replace(/<\//g, '<\\/');
const cxEngine = read('math/capital.js').replace(/<\//g, '<\\/'), txEngine = read('math/transformation.js').replace(/<\//g, '<\\/'), cpEngine = read('math/capstone.js').replace(/<\//g, '<\\/');
const out = tpl.replace('__SHELL_CSS__', () => read('vendor/study-kit/shell.css')).replace('__KIT_CSS__', () => read('vendor/study-kit/study-kit.css'))
  .replace('__STUDY_KIT__', () => kit).replace('__CX_ENGINE__', () => cxEngine).replace('__TX_ENGINE__', () => txEngine).replace('__CP_ENGINE__', () => cpEngine).replace('__BANK__', () => json);
fs.mkdirSync(path.join(here, 'build'), { recursive: true });
fs.writeFileSync(path.join(here, 'build', 'index.html'), out);
console.log('study-kit', kitVersion, '· lanes', laneIds.length, '(open: ' + L.lanes.filter(l => l.active).map(l => l.id).join(', ') + ') · sections', sectionIds.length,
  '· decks', DECKS.map(d => d.id + ' ' + d.lessons.length + '/' + d.questions.length + '/' + d.cards.length + ' keys ' + d.keyPositions + ' longest ' + d.keyLongest).join(', ') || 'none', '· craft', craft.packets.length, '· runs', sims.runs.length, '· role-plays', sims.roleplays.length, '· director cases', CASES.placed ? CASES.cases.length + ' cases, ' + CASES.cases.reduce((a, c) => a + c.steps.length, 0) + ' steps, ' + CASES.minutes + ' min; ' + CASES.groups.map(g => g.id + ' keys ' + g.stats.keys + ' longest ' + g.stats.longest).join(', ') : 'not placed (files: ' + (CASES.files.join(', ') || 'none') + ')', '· capital CXN-1', capital.compared + ' plans compared, ' + capital.nOk + ' within the limit;', capital.ref.map(r => r.k + ' ' + r.plan.join('') + ' ' + (r.ok ? r.score.toFixed(1) : 'breaks y' + r.broke)).join(' '), '· transformation CXN-2', transformation.compared + ' plans compared (' + transformation.ms + ' ms), ' + transformation.nOk + ' within the caps, ' + transformation.rowsCompared + ' report figures;', transformation.ref.map(r => r.k + ' ' + r.plan.map(k => TX.PATHS[k]).join('-') + ' ' + (r.ok ? r.score.toFixed(1) : 'over y' + r.broke)).join(' '), '· capstone CXN-3', capstone.compared + ' budget plans compared, ' + capstone.seqCompared + ' reporting sequences (' + capstone.ref.length + ' plans × ' + CP.NREP + ') compared (' + capstone.ms + ' ms);', capstone.ref.map(r => r.k + ' ' + r.plan.join('-') + ' ' + r.score.toFixed(1)).join(' ') + '; reporting on the best plan:', capstone.reports.map(r => r.k + ' ' + r.seq.join('') + ' ' + r.score.toFixed(1) + (r.cuts.some(Boolean) ? ' cut h' + r.cuts.map((x, i) => x ? i + 1 : '').join('') : '')).join(' '), '· values checked', mc.n, '· bytes', Buffer.byteLength(out));
