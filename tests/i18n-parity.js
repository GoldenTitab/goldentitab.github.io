'use strict';
const fs = require('fs');

// content.js is the single i18n source: window.T = { en: {...}, fa: {...} }
global.window = {};
require('../content.js');
const T = global.window.T;

let failures = 0;
const enKeys = Object.keys(T.en);
const faKeys = Object.keys(T.fa);
const onlyEn = enKeys.filter(k => !(k in T.fa));
const onlyFa = faKeys.filter(k => !(k in T.en));
if (onlyEn.length) { failures++; console.log('MISSING in fa:'); onlyEn.forEach(k => console.log('  - ' + k)); }
if (onlyFa.length) { failures++; console.log('MISSING in en:'); onlyFa.forEach(k => console.log('  - ' + k)); }

// Keys referenced as T.<key> / T["<key>"] in the app scripts must exist in both languages.
// (Dynamic families — pageTitle*, project<N>*, journey<N>*, aboutP<N>, scope*, skillGroup<N> —
// are covered by the parity check above.)
const js = ['app.js', 'pages.js', 'fun.js', 'extra.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n');
const referenced = new Set();
for (const m of js.matchAll(/\bT\.([A-Za-z]\w*)/g)) referenced.add(m[1]);
for (const m of js.matchAll(/\bT\["([A-Za-z]\w*)"\]/g)) referenced.add(m[1]);
const missing = [...referenced].filter(k => !(k in T.en) || !(k in T.fa));
if (missing.length) { failures++; console.log('Referenced in JS but missing from a language:'); missing.forEach(k => console.log('  - ' + k)); }

console.log('\nen keys: ' + enKeys.length + ', fa keys: ' + faKeys.length + ', referenced in JS: ' + referenced.size);
if (failures) { console.log('\nRESULT: FAIL (' + failures + ' issue group(s))'); process.exit(1); }
console.log('RESULT: PASS — i18n key parity OK');
