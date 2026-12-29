import { randomUUID } from 'node:crypto';
import { json, ownPage, signedIn } from '../lib/auth.js';
import { write } from '../lib/store.js';

export async function POST(req) {
  if (!ownPage(req) || !signedIn(req)) return json({ error: 'You are signed out. Open /admin in a new tab and sign in.' }, 401);
  const b = Buffer.from(await req.arrayBuffer());
  if (b.length > 4e6) return json({ error: 'That picture is too large.' }, 413);
  if (b[0] !== 0xff || b[1] !== 0xd8) return json({ error: 'That is not a picture.' }, 415);
  const name = randomUUID() + '.jpg';
  try { await write('media/' + name, b, 'image/jpeg'); }
  catch (e) { console.error(e); return json({ error: 'Storage is not connected yet. In Vercel open Storage, create a Blob store and connect it to this project.' }, 503); }
  return json({ url: '/media/' + name });
}
