import { read } from '../lib/store.js';

export async function GET(req) {
  const name = new URL(req.url).searchParams.get('name') || '';
  const r = /^[0-9a-f-]{36}\.jpg$/.test(name) && await read('media/' + name);
  if (!r) return new Response('Not found', { status: 404 });
  return new Response(r.stream, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' } });
}
