import { get, put } from '@vercel/blob';

// Works with a public or a private Blob store: try one, then the other.
const either = async f => { try { return await f('public'); } catch { return f('private'); } };
export const read = (name, fresh) => either(async access => {
  const r = await get(name, { access, useCache: !fresh });
  if (!r) throw new Error('missing');
  return r;
}).catch(() => null);
export const write = (name, body, contentType) =>
  either(access => put(name, body, { access, contentType, addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 }));
