import { next } from '@vercel/functions';
import { createHmac } from 'node:crypto';

const COOKIE = 'nido_manual';

function sessionToken() {
  const code = process.env.MANUAL_CODE || '';
  if (!code) return '';
  return createHmac('sha256', code).update('nido-manual-session-v1').digest('hex');
}

function cookieFrom(header) {
  const m = String(header || '').match(/(?:^|;\s*)nido_manual=([^;]+)/);
  if (!m) return '';
  try { return decodeURIComponent(m[1]); } catch (e) { return ''; }
}

export default function middleware(request) {
  const want = sessionToken();
  if (!want) return new Response('Not found', { status: 404 });
  if (cookieFrom(request.headers.get('cookie')) === want) return next();
  const url = new URL(request.url);
  const gate = new URL('/api/manual', url.origin);
  gate.searchParams.set('next', url.pathname);
  return Response.redirect(gate.toString(), 302);
}

export const config = { matcher: ['/manuals', '/manuals/:path*'] };
