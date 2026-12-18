/* password gate for resource PDFs — every reference open asks for the code.
   Links in the atlas use opaque ?d=<id>; direct /manuals/* is blocked by middleware.js.
   The unlock cookie is scoped to the single PDF path, so another reference asks again. */
const crypto = require("crypto");
const MAP = require("./manuals-map.json");

const COOKIE = "nido_manual_v2";
const CODE = process.env.MANUAL_CODE || "";
const SLUGS = new Map(Object.entries(MAP).map(([id, r]) => [r.slug.replace(/^\/+/, ""), { id, ...r }]));

function sessionToken(path) {
  if (!CODE) return "";
  return crypto.createHmac("sha256", CODE).update("nido-manual-session-v2:" + path).digest("hex");
}

function same(a, b) {
  const ha = crypto.createHash("sha256").update(String(a || "")).digest();
  const hb = crypto.createHash("sha256").update(String(b || "")).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function targetOf(params) {
  let rec = null, page = params.get("p") || "";
  const id = params.get("d");
  if (id && MAP[id]) rec = { id, ...MAP[id] };
  const nx = params.get("next");
  if (!rec && nx) {
    const clean = String(nx).split(/[?#]/)[0].replace(/^\/+/, "");
    if (SLUGS.has(clean)) rec = SLUGS.get(clean);
  }
  if (!rec) return null;
  if (!/^\d{1,5}$/.test(page)) page = "";
  return { rec, page, d: params.get("d") || rec.id, next: params.get("next") || "" };
}

async function readForm(req) {
  let raw = req.body;
  if (raw && typeof raw === "object" && !Buffer.isBuffer(raw)) return Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, String(v)]));
  if (Buffer.isBuffer(raw)) raw = raw.toString("utf8");
  if (raw == null) {
    const chunks = [];
    for await (const c of req) chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c));
    raw = Buffer.concat(chunks).toString("utf8");
  }
  if (typeof raw !== "string") raw = "";
  if (raw.trim().startsWith("{")) {
    try { const o = JSON.parse(raw); return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, String(v)])); } catch (e) {}
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

const esc = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function gateHtml(t, wrong) {
  const hidden = t
    ? (t.d ? `<input type="hidden" name="d" value="${esc(t.d)}">` : "") +
      (t.next ? `<input type="hidden" name="next" value="${esc(t.next)}">` : "") +
      (t.page ? `<input type="hidden" name="p" value="${esc(t.page)}">` : "")
    : "";
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="referrer" content="no-referrer">
<title>Manual pages — code</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c131b;color:#e7ecf2;
font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
main{width:min(420px,calc(100vw - 32px));padding:28px 26px;border:1px solid #22303f;border-radius:12px;background:#101822;
box-shadow:0 24px 70px rgba(0,0,0,.5)}
small{display:block;font:10px/1.4 ui-monospace,Menlo,monospace;letter-spacing:.16em;text-transform:uppercase;color:#86d3c6;margin-bottom:10px}
h1{font:400 28px/1.15 Georgia,serif;margin:0 0 10px}p{margin:0 0 18px;color:#9fb0c0;font-size:13px}
form{display:flex;gap:8px}input[type=password]{flex:1;min-width:0;padding:11px 12px;border-radius:8px;border:1px solid #2a3a4b;
background:#0b121a;color:#e7ecf2;font:inherit;letter-spacing:.18em;outline:none}input[type=password]:focus{border-color:#86d3c6}
button{padding:11px 16px;border-radius:8px;border:1px solid #e7c86a;background:#e7c86a1a;color:#e7c86a;font:600 12px/1 ui-monospace,Menlo,monospace;
letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.err{color:#ff9aa5;font-size:12.5px;margin:12px 0 0}
@media (max-width:767.98px){input[type=password]{font-size:16px}button{min-height:44px}}
</style></head><body><main><small>Living Atlas · resources</small><h1>Manual pages</h1>
<p>Enter the code to open this reference file. Every reference file asks again.</p>
<form method="post" action="/api/manual">${hidden}
<input type="password" name="code" autocomplete="current-password" autofocus required aria-label="Code">
<button type="submit">Open</button></form>
${wrong ? '<p class="err">That code is not right.</p>' : ''}
</main></body></html>`;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  if (!CODE) return res.status(404).send("Not found");

  const url = new URL(req.url || "/", "https://x");
  let params = url.searchParams;

  if (req.method === "POST") {
    const b = await readForm(req);
    params = new URLSearchParams();
    for (const k of ["d", "p", "next"]) if (b[k]) params.set(k, String(b[k]));
    const t = targetOf(params);
    if (!t) return res.status(404).send("Not found");
    if (!same(b.code, CODE)) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      return res.status(401).send(gateHtml(t, true));
    }
    const slug = "/" + t.rec.slug.replace(/^\/+/, "");
    res.setHeader("Set-Cookie", `${COOKIE}=${sessionToken(slug)}; Path=${slug}; HttpOnly; Secure; SameSite=Lax`);
    const loc = slug + (t.page ? "?p=" + t.page + "#page=" + t.page : "");
    // Hand off from HTML rather than a 302 so the #page fragment survives on
    // every browser (Safari/iOS and tablet PDF viewers included).
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(200).send(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta http-equiv="refresh" content="0;url=${esc(loc)}">
<title>Opening manual…</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0c131b;color:#e7ecf2;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}a{color:#e7c86a}</style>
</head><body><p>Opening <a id="go" href="${esc(loc)}">${esc(t.rec.name || "the manual")}${t.page ? " · p." + esc(t.page) : ""}</a>…</p>
<script>location.replace(${JSON.stringify(loc)});</script></body></html>`);
  }

  if (req.method !== "GET" && req.method !== "HEAD") return res.status(405).send("Not found");
  const t = targetOf(params);
  if (!t) {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(404).send("Not found");
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  return res.status(200).send(gateHtml(t, false));
};
