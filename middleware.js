import { next } from '@vercel/functions';

const COOKIE = 'nido_manual';
const enc = new TextEncoder();

async function sessionToken() {
  const code = process.env.MANUAL_CODE || '';
  if (!code) return '';
  const key = await crypto.subtle.importKey('raw', enc.encode(code), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode('nido-manual-session-v1'));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function cookieFrom(header) {
  const m = String(header || '').match(/(?:^|;\s*)nido_manual=([^;]+)/);
  if (!m) return '';
  try { return decodeURIComponent(m[1]); } catch (e) { return ''; }
}

export default async function middleware(request) {
  const want = await sessionToken();
  if (!want) return new Response('Not found', { status: 404 });
  if (cookieFrom(request.headers.get('cookie')) === want) return next();
  const url = new URL(request.url);
  const gate = new URL('/api/manual', url.origin);
  gate.searchParams.set('next', url.pathname);
  return Response.redirect(gate.toString(), 302);
}

export const config = { matcher: ['/manuals', '/manuals/:path*'] };
