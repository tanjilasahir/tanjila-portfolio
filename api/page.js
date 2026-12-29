import { shell } from '../lib/shell.js';
import start from '../lib/data.js';
import { read } from '../lib/store.js';

export async function GET(req) {
  const admin = new URL(req.url).searchParams.get('admin') === '1';
  let data = start;
  const saved = await read('content.json', true);
  if (saved) try { data = await new Response(saved.stream).json(); } catch (e) { console.error('saved content unreadable', e); }
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.get('host');
  return new Response(shell(data, { origin: 'https://' + host, admin }), { headers: {
    'content-type': 'text/html; charset=utf-8',
    'cache-control': admin ? 'no-store' : 'public, max-age=0, s-maxage=30, stale-while-revalidate=60',
  } });
}
