// Pulls completed Typeform responses into data/intake.json.
// Typeform is the source of truth. Nothing else is.
const fs = require('fs');
const path = require('path');
const DATA = path.join(__dirname, '..', 'data');
const TOKEN = process.env.TYPEFORM_TOKEN;
const FORMS = {
  intake:  process.env.TYPEFORM_INTAKE_FORM  || 'fbB8tjHn',
  website: process.env.TYPEFORM_WEBSITE_FORM || 'dCOwYgQx'
};
if (!TOKEN) { console.error('TYPEFORM_TOKEN is not set. See .env.example'); process.exit(1); }

const get = async (url) => {
  const r = await fetch(url, { headers: { Authorization: 'Bearer ' + TOKEN } });
  if (!r.ok) throw new Error(url + ' -> ' + r.status);
  return r.json();
};

const titlesFor = (form) => {
  const t = {};
  const walk = (fields) => (fields || []).forEach(f => { t[f.id] = f.title; walk(f.properties && f.properties.fields); });
  walk(form.fields);
  return t;
};

const flatten = (item, titles) => {
  const row = {};
  (item.answers || []).forEach(a => {
    const label = titles[a.field && a.field.id] || a.field.id;
    if (a.type === 'choice')       row[label] = a.choice.label || a.choice.other;
    else if (a.type === 'choices') row[label] = (a.choices.labels || []).join(', ');
    else                           row[label] = a[a.type];
  });
  row._submitted = item.submitted_at;
  return row;
};

(async () => {
  const out = {};
  for (const [name, id] of Object.entries(FORMS)) {
    const form = await get(`https://api.typeform.com/forms/${id}`);
    const res  = await get(`https://api.typeform.com/forms/${id}/responses?page_size=1000&completed=true`);
    const titles = titlesFor(form);
    out[name] = res.items.map(i => flatten(i, titles));
    console.log(`${name}: ${out[name].length} completed responses`);
  }
  fs.mkdirSync(DATA, { recursive: true });
  fs.writeFileSync(path.join(DATA, 'intake.json'), JSON.stringify(out, null, 2));
  console.log('written data/intake.json');
})().catch(e => { console.error(e.message); process.exit(1); });
