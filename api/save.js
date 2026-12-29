import start from '../lib/data.js';
import { json, ownPage, signedIn } from '../lib/auth.js';
import { write } from '../lib/store.js';

const clean = (o, model) => Object.fromEntries(Object.keys(model).map(k => [k, String(o?.[k] ?? '').slice(0, 5000)]));
const file = v => v === '' || /^(img|video)\/[\w./-]+$/.test(v) || /^\/media\/[\w.-]+$/.test(v) || /^https:\/\//.test(v);

export async function POST(req) {
  if (!ownPage(req) || !signedIn(req)) return json({ error: 'You are signed out. Open /admin in a new tab, sign in, then save again here.' }, 401);
  const d = await req.json().catch(() => null);
  if (!d) return json({ error: 'The changes could not be read. Please try again.' }, 400);
  const out = {};
  for (const k in start) { // keep only the fields the website knows
    if (!Array.isArray(start[k])) { out[k] = clean(d[k], start[k]); continue; }
    if (!Array.isArray(d[k]) || d[k].length > 100) return json({ error: 'The changes could not be read. Please try again.' }, 400);
    out[k] = d[k].map(o => clean(o, start[k][0]));
    if (out[k].some(o => ['img', 'full', 'src'].some(f => f in o && !file(o[f])))) return json({ error: 'A picture or video link is not valid. Links must start with https://' }, 400);
  }
  if (!out.profile.name) return json({ error: 'Please fill in your name.' }, 400);
  try {
    const body = JSON.stringify(out);
    await write('content.json', body, 'application/json');
    await write(`backup/${new Date().toISOString().slice(0, 10)}.json`, body, 'application/json').catch(() => {});
  } catch (e) {
    console.error(e);
    return json({ error: 'Storage is not connected yet. In Vercel open Storage, create a Blob store and connect it to this project.' }, 503);
  }
  return json({ ok: true });
}
