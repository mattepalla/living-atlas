import { next } from '@vercel/functions';

const COOKIE = 'nido_manual_v2';
const enc = new TextEncoder();

async function sessionToken(path) {
  const code = process.env.MANUAL_CODE || '';
  if (!code) return '';
  const key = await crypto.subtle.importKey('raw', enc.encode(code), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode('nido-manual-session-v2:' + path));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function hasUnlockCookie(header, want) {
  for (const part of String(header || '').split(/;\s*/)) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    try {
      const name = decodeURIComponent(part.slice(0, eq).trim());
      const value = decodeURIComponent(part.slice(eq + 1).trim());
      if (name === COOKIE && value === want) return true;
    } catch (e) {}
  }
  return false;
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const want = await sessionToken(url.pathname);
  if (!want) return new Response('Not found', { status: 404 });
  if (hasUnlockCookie(request.headers.get('cookie'), want)) return next();
  const gate = new URL('/api/manual', url.origin);
  gate.searchParams.set('next', url.pathname);
  const page = url.searchParams.get('p') || '';
  if (/^\d{1,5}$/.test(page)) gate.searchParams.set('p', page);
  return Response.redirect(gate.toString(), 302);
}

export const config = { matcher: ['/manuals', '/manuals/:path*'] };
