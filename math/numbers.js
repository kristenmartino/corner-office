// Numbers printed in the decks. Lessons, questions and cards get numbers only through {{group.key|format}} placeholders,
// filled from compute(). Checked against math/numbers.py on every build (math/check.js). All examples are invented.
// Phase 1 decks carry no computed numbers yet, so compute() returns no groups. Add a group per deck (e.g. pom: {...})
// here and the same values in numbers.py, written separately.
'use strict';
// Phase 4c: each Craft packet or role-play keeps its numbers in its own file, math/num/<group>.js, exporting
// compute() → an object of values. The Python twin reads math/num/<group>.py, written separately (as North Star).
function compute() {
  const fs = require('fs'), path = require('path'), dir = path.join(__dirname, 'num'), out = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(x => /\.js$/.test(x)).sort()) out[f.replace(/\.js$/, '')] = require(path.join(dir, f)).compute();
  return out;
}
function flat(o, pre, out) {
  out = out || {};
  for (const k in o) { const key = pre ? pre + '.' + k : k; if (o[k] && typeof o[k] === 'object') flat(o[k], key, out); else out[key] = o[k]; }
  return out;
}
const group = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// Formats: $ whole dollars, $k thousands, $m millions (one decimal), %n percent with n decimals, xn a multiple, n decimals.
function fmt(v, f) {
  if (typeof v === 'string') return v;
  if (f === '$') return '$' + group(Math.round(v).toString());
  if (f === '$k') return '$' + group(Math.round(v / 1000).toString()) + 'K';
  if (f === '$m') return '$' + (v / 1e6).toFixed(1) + 'M';
  const pct = /^%(\d)$/.exec(f || ''); if (pct) return (v * 100).toFixed(+pct[1]) + '%';
  const x = /^x(\d)$/.exec(f || ''); if (x) return v.toFixed(+x[1]) + 'x';
  const d = /^(\d)$/.exec(f || ''); if (!d) throw new Error('bad format ' + f);
  const s = v.toFixed(+d[1]), parts = s.split('.'); return group(parts[0]) + (parts[1] ? '.' + parts[1] : '');
}
// Replaces {{key|format}}. An unknown key or format is an error, so a typo never reaches the page.
function fill(text, FL) {
  return String(text).replace(/\{\{([a-z0-9.]+)(?:\|([^}]+))?\}\}/gi, (m, k, f) => { if (!(k in FL)) throw new Error('unknown number ' + m); return fmt(FL[k], f || '0'); });
}
module.exports = { compute, flat, fill, fmt };
