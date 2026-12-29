import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto';

const DAYS = 7;
let cache;
export const password = () => process.env.ADMIN_PASSWORD || '';
const key = () => { // changing the password signs everyone out
  const p = password();
  if (cache?.p !== p) cache = { p, k: scryptSync(p, 'portfolio-admin', 32) };
  return cache.k;
};
const sign = v => createHmac('sha256', key()).update(v).digest('hex');
const same = (a, b) => { const x = createHmac('sha256', 'cmp').update(a).digest(), y = createHmac('sha256', 'cmp').update(b).digest(); return timingSafeEqual(x, y); };

export const matches = p => typeof p === 'string' && password().length > 0 && same(p, password());
export const cookie = () => { const end = String(Date.now() + DAYS * 864e5); return `admin=${end}.${sign(end)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Strict`; };
export const signedIn = req => {
  if (!password()) return false;
  const m = /(?:^|;\s*)admin=(\d+)\.([0-9a-f]{64})(?:;|$)/.exec(req.headers.get('cookie') || '');
  return !!m && Number(m[1]) > Date.now() && same(m[2], sign(m[1]));
};
// Browsers send Origin on every POST; refuse posts that come from another site.
export const ownPage = req => { try { return new URL(req.headers.get('origin')).host === req.headers.get('host'); } catch { return false; } };
export const json = (body, status = 200, headers = {}) => Response.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });
