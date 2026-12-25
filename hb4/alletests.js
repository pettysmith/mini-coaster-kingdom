// Alle Tests, je drei gleichzeitig: node alletests.js [voll]   ("voll" nimmt den langen Tipp-Test dazu)
// Rot, wenn ein Test mit Fehler endet, FAIL meldet oder JavaScript-Fehler im Browser aufgetreten sind.
const { spawn } = require('child_process'), os = require('os');
const n = JSON.parse(require('fs').readFileSync('levels.json')).length, teil = (k, m) => Array.from({ length: n }, (_, i) => i).filter(i => i % m === k).map(String);
const jobs = ['phystest.js', 'test2.js', 'stalltest.js', 'teiletest.js', 'hilfetest.js', 'rundetest.js', 'reaktiontest.js', 'kreuztest.js', 'abzeichentest.js', 'randtest.js', 'parktest.js', 'offlinetest.js', 'soundtest.js', 'musiktest.js'].map(f => [f]);
for (let k = 0; k < 4; k++) jobs.push(['test3.js', ...teil(k, 4)]);
if (process.argv[2] === 'voll') for (let k = 0; k < 4; k++) jobs.push(['tipptest.js', ...teil(k, 4)]);
const bad = o => /\bFAIL\b/.test(o) || /errors (?!none|\s*$)\S/.test(o) || /Fehler: (?!keine)\S/.test(o);
let rot = 0; const t0 = Date.now(), lauf = async () => { while (jobs.length) { const j = jobs.shift(), t = Date.now();
  await new Promise(res => { const p = spawn('node', j); let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); const uhr = setTimeout(() => { o += '\nFAIL Zeit abgelaufen'; p.kill('SIGKILL'); }, 600000);
    p.on('close', c => { clearTimeout(uhr); const ok = c === 0 && !bad(o); if (!ok) rot++; console.log((ok ? 'ok   ' : 'ROT  ') + j[0] + (j.length > 1 ? ' [' + j.slice(1).join(' ') + ']' : '') + '  ' + Math.round((Date.now() - t) / 1000) + ' s' + (ok ? '' : '\n' + o.trim().split('\n').slice(-15).join('\n'))); res(); }); }); } };
// Testbrowser vorab einmal entpacken, sonst starten die ersten Tests ihn, während er noch geschrieben wird
const chromium = require('@sparticuz/chromium').default || require('@sparticuz/chromium');
chromium.executablePath().then(() => Promise.all(Array.from({ length: Math.min(3, os.cpus().length) }, lauf))).then(() => { console.log(rot ? rot + ' rot' : 'Alles grün', Math.round((Date.now() - t0) / 1000) + ' s'); process.exit(rot ? 1 : 0); });
