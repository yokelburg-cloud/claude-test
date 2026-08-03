// Fetches each client's live site so audits are written from evidence.
// A site we could not reach is recorded as unreachable, never assumed to be fine.
const fs = require('fs');
const path = require('path');
const DATA = path.join(__dirname, '..', 'data');
const INTAKE_FILE = path.join(DATA, 'intake.json');

if (!fs.existsSync(INTAKE_FILE)) {
  console.error('data/intake.json not found. Run npm run intake first.');
  process.exit(1);
}
const intake = JSON.parse(fs.readFileSync(INTAKE_FILE, 'utf8'));

const findUrl = (row) => {
  const k = Object.keys(row).find(k => /^Website/i.test(k));
  const v = (row[k] || '').trim();
  if (!v || /^none$/i.test(v)) return null;
  return v.startsWith('http') ? v : 'https://' + v;
};
const findName = (row) => {
  const k = Object.keys(row).find(k => /trading name|business or firm name/i.test(k));
  return (row[k] || 'unknown').trim();
};

const inspect = async (url) => {
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 25000);
    const r = await fetch(url, { signal: ctl.signal, redirect: 'follow' });
    clearTimeout(t);
    const html = await r.text();
    const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const grab = (re) => { const m = html.match(re); return m ? m[1] : null; };
    return {
      status: r.status,
      reachable: r.status < 400 && text.split(' ').length > 20,
      words: text.split(' ').length,
      title: grab(/<title>([^<]*)<\/title>/i),
      lang: grab(/<html[^>]*lang="([^"]*)"/i),
      analytics: /G-[A-Z0-9]{9,}|GTM-[A-Z0-9]{5,7}/.test(html),
      schemaTypes: [...new Set((html.match(/"@type": ?"([^"]*)"/g) || []).map(s => s.split('"')[3]))],
      fcaMentions: (html.match(/financial conduct authority/gi) || []).length,
      h1: grab(/<h1[^>]*>([^<]*)</i)
    };
  } catch (e) {
    return { status: null, reachable: false, error: e.message };
  }
};

(async () => {
  const out = {};
  for (const row of intake.intake) {
    const name = findName(row), url = findUrl(row);
    if (!name || name === 'unknown') continue;
    out[name] = url ? { url, ...(await inspect(url)) } : { url: null, reachable: false, note: 'No website supplied on intake' };
    console.log(`${name.padEnd(42)} ${out[name].reachable ? 'reachable' : 'UNREACHABLE / none'}`);
  }
  fs.mkdirSync(DATA, { recursive: true });
  fs.writeFileSync(path.join(DATA, 'evidence.json'), JSON.stringify(out, null, 2));
  const reached = Object.values(out).filter(e => e.reachable).length;
  console.log(`\n${reached} of ${Object.keys(out).length} sites reachable. The rest are recorded as unreachable, which is real data.`);
  console.log('written data/evidence.json');
})().catch(e => { console.error(e.message); process.exit(1); });
