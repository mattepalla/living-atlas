/* nido answer pool — one record per submitted field, tied to a visitor id.
   Storage: Vercel KV / Upstash Redis REST (KV_REST_API_URL + KV_REST_API_TOKEN,
   or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN).
   Read: GET /api/pool with header x-pool-token: <POOL_TOKEN> (env).
   Research only. Nothing here is sold, and nothing is required to use the site. */

const EV = require("../eval.js");

const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const ADMIN = process.env.POOL_TOKEN || "";
const LIST = "nido:pool";
const UIDS = "nido:uids";
const STATS = "nido:stats";
const PICKS = "nido:picks";
const CHOICES = "nido:choices";

const clean = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").slice(0, n || 2000);
const UID_RE = /^[A-Za-z0-9-]{6,64}$/;

async function kv(cmd) {
  const r = await fetch(KV_URL + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + KV_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify([cmd])
  });
  if (!r.ok) throw new Error("kv " + r.status);
  const j = await r.json();
  return j && j[0] ? j[0].result : null;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "GET") {
    const token = req.headers["x-pool-token"] || (req.url || "").split(/[?&]/).map(s => s.startsWith("token=") ? decodeURIComponent(s.slice(6)) : "").find(Boolean) || "";
    if (!ADMIN || token !== ADMIN) return res.status(401).json({ ok: false, error: "unauthorized" });
    if (!KV_URL || !KV_TOKEN) return res.status(503).json({ ok: false, error: "no store" });
    try {
      const r = await fetch(KV_URL + "/pipeline", {
        method: "POST",
        headers: { Authorization: "Bearer " + KV_TOKEN, "Content-Type": "application/json" },
        body: JSON.stringify([
          ["LLEN", LIST],
          ["SCARD", UIDS],
          ["HGETALL", STATS],
          ["HGETALL", PICKS],
          ["HGETALL", CHOICES],
          ["LRANGE", LIST, "0", "49"]
        ])
      });
      const j = await r.json();
      const val = k => (j[k] && j[k].result != null ? j[k].result : null);
      const hash = a => { const o = {}; if (!a) return o; for (let i = 0; i < a.length; i += 2) o[a[i]] = Number(a[i + 1]) || 0; return o; };
      const records = (val(5) || []).map(s => { try { return JSON.parse(s); } catch (e) { return null; } }).filter(Boolean);
      return res.status(200).json({
        ok: true,
        version: EV.VERSION,
        records: Number(val(0)) || 0,
        visitors: Number(val(1)) || 0,
        kinds: hash(val(2)),
        picks: hash(val(3)),
        choices: hash(val(4)),
        latest: records
      });
    } catch (e) {
      return res.status(500).json({ ok: false, error: String(e.message || e) });
    }
  }

  if (req.method !== "POST") { res.setHeader("Allow", "GET, POST"); return res.status(405).json({ ok: false }); }

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== "object" || Array.isArray(b)) return res.status(400).json({ ok: false, error: "json" });

  const uid = clean(b.uid, 64);
  if (!UID_RE.test(uid)) return res.status(400).json({ ok: false, error: "uid" });
  const kind = clean(b.kind, 16);
  if (!/^(answer|readout|choice|miracle|comment|search|contact|diag|test)$/.test(kind)) return res.status(400).json({ ok: false, error: "kind" });

  const reason = clean(b.reason), action = clean(b.action), result = clean(b.result);
  const shown = Array.isArray(b.shown) ? b.shown.slice(0, 3).map(x => clean(x, 80)) : [];
  const ev = EV.evaluate({ reason, action, result });

  const rec = {
    uid,
    kind,
    ts: new Date().toISOString(),
    step: clean(b.step, 16) || null,
    answer: (kind === "answer" || kind === "miracle" || kind === "comment" || kind === "search" || kind === "contact") ? clean(b.answer, 4000) : null,
    reason: reason || null,
    action: action || null,
    result: result || null,
    shown: shown.length ? shown : null,
    choice: kind === "choice" ? clean(b.choice, 24) : null,
    diag: kind === "diag" ? clean(typeof b.diag === "string" ? b.diag : JSON.stringify(b.diag || ""), 6000) : null,
    test: kind === "test" ? clean(b.test || "test", 40).replace(/[^a-z0-9-]/gi, "-").toLowerCase() : null,
    title: kind === "test" ? clean(b.title, 120) : null,
    summary: kind === "test" ? clean(b.summary, 1200) : null,
    data: kind === "test" ? clean(typeof b.data === "string" ? b.data : JSON.stringify(b.data || {}), 8000) : null,
    eval: ev.picks.map(p => ({ title: p.title, modality: p.modality, rank: p.rank, weight: p.weight })),
    rule: EV.VERSION
  };

  const okNoStore = { ok: true, stored: false, eval: rec.eval };
  if (!KV_URL || !KV_TOKEN) return res.status(200).json(okNoStore);
  try {
    const cmds = [
      ["LPUSH", LIST, JSON.stringify(rec)],
      ["SADD", UIDS, uid],
      ["HINCRBY", STATS, kind, "1"]
    ];
    for (const p of rec.eval) cmds.push(["HINCRBY", PICKS, p.title, "1"]);
    if (rec.choice) cmds.push(["HINCRBY", CHOICES, rec.choice, "1"]);
    const r = await fetch(KV_URL + "/pipeline", {
      method: "POST",
      headers: { Authorization: "Bearer " + KV_TOKEN, "Content-Type": "application/json" },
      body: JSON.stringify(cmds)
    });
    if (!r.ok) throw new Error("kv " + r.status);
    return res.status(200).json({ ok: true, stored: true, eval: rec.eval });
  } catch (e) {
    return res.status(200).json({ ok: false, stored: false, error: String(e.message || e), eval: rec.eval });
  }
};
