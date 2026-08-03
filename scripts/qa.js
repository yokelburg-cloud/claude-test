// The quality gate. Non zero exit means nothing ships.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const OUT = path.join(__dirname, '..', 'out');
const fail = [], warn = [];

const text = (f) => {
  try { return cp.execSync(`pandoc -t plain "${f}"`, { encoding: 'utf8', maxBuffer: 1e8 }); }
  catch { fail.push(`Could not read ${path.basename(f)}`); return ''; }
};

const docs = fs.readdirSync(OUT).filter(f => f.endsWith('.docx')).map(f => path.join(OUT, f));
if (!docs.length) { console.error('No documents in out/. Run npm run build first.'); process.exit(1); }

// Client intake, for checking nothing was invented
let intake = { intake: [] };
let intakeLoaded = false;
try {
  intake = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'intake.json'), 'utf8'));
  intakeLoaded = true;
} catch {}
const allowedFCA = new Set();
intake.intake.forEach(r => Object.values(r).forEach(v =>
  String(v || '').match(/\b\d{6}\b/g)?.forEach(n => allowedFCA.add(n))));

const report = ['# QA report', '', `Generated ${new Date().toISOString()}`, '', `Documents checked: ${docs.length}`, ''];

// A green run must not look stronger than it is. Without the intake there is
// nothing to check invented FCA references against, so say so in the report.
if (!intakeLoaded) {
  report.push(
    '> **The FCA verification check did not really run.** `data/intake.json` was not',
    '> present, so the list of FCA references a client actually gave us is empty and',
    '> every six digit number below is reported as unverified by default. Run',
    '> `npm run intake` and re-run QA before treating this report as a pass.',
    ''
  );
}

docs.forEach(f => {
  const t = text(f), base = path.basename(f);
  if (t.includes('\u2014')) fail.push(`Em dash in ${base}`);
  if (/\b(organize|customize|analyze|color|favorite|realize|center)\b/i.test(t)) fail.push(`American spelling in ${base}`);
  if (/\[(EVIDENCE|INFERENCE|UNAVAILABLE)\]/i.test(t)) fail.push(`Machine log tag in ${base}`);
  (t.match(/\b\d{6}\b/g) || []).forEach(n => {
    if (!allowedFCA.has(n)) warn.push(`Unverified six digit number ${n} in ${base}. Confirm it is not an FCA reference.`);
  });
  if (base.startsWith('07 ')) {
    if (!t.includes('How to actually do these things')) fail.push(`Missing how-to appendix in ${base}`);
    if (!t.includes('websites@thewealthyadvisersclub.com')) fail.push(`Missing websites@ line in ${base}`);
    if (!t.includes('Setup checks still open')) fail.push(`Missing setup checks in ${base}`);
  }
  if (base.startsWith('05 ')) {
    const hasWording = /APPROVED REGULATORY WORDING TO BE INSERTED|REGULATORY STATUS UNCONFIRMED|FCA FIRM REFERENCE TO BE INSERTED|Financial Conduct Authority/.test(t);
    if (!hasWording) fail.push(`No regulatory wording or placeholder in ${base}`);
  }
});

report.push('## Failures', '', ...(fail.length ? fail.map(x => `- ${x}`) : ['None']), '');
report.push('## Warnings to check by hand', '', ...(warn.length ? warn.map(x => `- ${x}`) : ['None']), '');
fs.writeFileSync(path.join(OUT, 'QA-REPORT.md'), report.join('\n'));

console.log(report.join('\n'));
if (fail.length) { console.error(`\nQA FAILED with ${fail.length} problem(s). Nothing ships.`); process.exit(1); }
console.log('\nQA passed.');
