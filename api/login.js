import { cookie, json, matches, ownPage, password, signedIn } from '../lib/auth.js';

export const GET = req => json({ ok: signedIn(req), setup: !password() });
export async function POST(req) {
  if (!ownPage(req)) return json({ error: 'Please sign in from the website itself.' }, 403);
  const { password: p } = await req.json().catch(() => ({}));
  if (password().length < 10) return json({ error: 'The admin password must have at least 10 characters. Change ADMIN_PASSWORD in the Vercel settings, then redeploy.' }, 503);
  if (!matches(p)) {
    await new Promise(r => setTimeout(r, 1200));
    return json({ error: 'That password is not right.' }, 401);
  }
  return json({ ok: true }, 200, { 'set-cookie': cookie() });
}
