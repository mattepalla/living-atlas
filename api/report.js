/* link-only answers report — requires POOL_TOKEN as ?k=.
   Wrong/missing key → 404. No links from the site, no data or key in the repo. */
const crypto = require("crypto");
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const ADMIN = process.env.POOL_TOKEN || "";
const LIST = "nido:pool";

const esc = v => String(v == null ? "" : v)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function same(a, b) {
  const ha = crypto.createHash("sha256").update(String(a || "")).digest();
  const hb = crypto.createHash("sha256").update(String(b || "")).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function when(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  if (isNaN(d)) return esc(ts);
  return d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

async function fetchRecords() {
  const r = await fetch(KV_URL + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + KV_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify([["LRANGE", LIST, "0", "-1"]])
  });
  if (!r.ok) throw new Error("kv " + r.status);
  const j = await r.json();
  const rows = (j && j[0] && j[0].result) || [];
  return rows.map(s => { try { return JSON.parse(s); } catch (e) { return null; } })
    .filter(Boolean).reverse();
}

const STEPS = ["reason", "action", "result"];
const QUESTIONS = {
  reason: "One — reasons · Why are you here?",
  action: "Two — actions · How are you going about it?",
  result: "Three — results · What are you set out to achieve?"
};

function deviceFromDiag(r) {
  let p = null;
  try { p = JSON.parse(r.diag || ""); } catch (e) {}
  if (!p || typeof p !== "object") return null;
  const ua = String(p.ua || "");
  let os = p.os || "", osName = p.osName || "", osVersion = p.osVersion || "";
  let kind = p.deviceType || p.kind || "", brand = p.brand || "", model = p.model || "";
  let browser = p.browser || "", browserVersion = p.browserVersion || "", setup = p.setup || "";
  if (!os) {
    const m = ua.match(/Android\s*([\d.]+)?/);
    if (m) { os = "android"; osName = "Android"; osVersion = (m[1] || "").replace(/_/g, "."); }
    else if (/iPhone|iPod/.test(ua)) { os = "ios"; osName = "iOS"; model = model || "iPhone"; }
    else if (/iPad/.test(ua)) { os = "ios"; osName = "iPadOS"; model = model || "iPad"; }
    else if (/Macintosh/.test(ua)) { os = "macos"; osName = "macOS"; }
    else if (/Windows/.test(ua)) { os = "windows"; osName = "Windows"; }
  }
  if (!browser) {
    if (/SamsungBrowser\//.test(ua)) browser = "Samsung Internet";
    else if (/Chrome\//.test(ua)) browser = "Chrome";
    else if (/Firefox\//.test(ua)) browser = "Firefox";
    else if (/Safari\//.test(ua)) browser = "Safari";
  }
  if (!os && !kind && !model && !browser && !setup) return null;
  return { os, osName, osVersion, kind, deviceType: kind, brand, model, browser, browserVersion, setup,
    screen: Array.isArray(p.screen) ? p.screen : null, viewport: Array.isArray(p.viewport) ? p.viewport : null };
}

function parseTestData(r) {
  try {
    const d = JSON.parse(r.data || "");
    return d && typeof d === "object" ? d : (r.data || null);
  } catch (e) { return r.data || null; }
}

function build(records) {
  const vis = new Map();
  const days = new Map();
  for (const r of records) {
    const uid = String(r.uid || "?");
    if (!vis.has(uid)) vis.set(uid, {
      uid, first: r.ts, last: r.ts, records: [],
      answers: { reason: [], action: [], result: [] },
      miracles: [], comments: [], searches: [], contacts: [], readouts: [], choices: [], diags: [], tests: []
    });
    const v = vis.get(uid);
    v.records.push(r);
    if (r.ts && r.ts < v.first) v.first = r.ts;
    if (r.ts && r.ts > v.last) v.last = r.ts;
    if (r.kind === "answer" && STEPS.includes(r.step) && r.answer != null) v.answers[r.step].push(r);
    else if (r.kind === "miracle") v.miracles.push(r);
    else if (r.kind === "comment") v.comments.push(r);
    else if (r.kind === "search") v.searches.push(r);
    else if (r.kind === "contact") v.contacts.push(r);
    else if (r.kind === "readout") v.readouts.push(r);
    else if (r.kind === "choice") v.choices.push(r);
    else if (r.kind === "diag") v.diags.push(r);
    else if (r.kind === "test") v.tests.push(r);

    const day = (r.ts || "").slice(0, 10) || "unknown";
    if (!days.has(day)) days.set(day, { day, n: 0, uids: new Set(), answers: 0, miracles: 0, comments: 0, searches: 0, contacts: 0, readouts: 0, choices: 0, diags: 0, tests: 0 });
    const d = days.get(day);
    d.n++; d.uids.add(uid);
    if (r.kind === "answer") d.answers++;
    else if (r.kind === "miracle") d.miracles++;
    else if (r.kind === "comment") d.comments++;
    else if (r.kind === "search") d.searches++;
    else if (r.kind === "contact") d.contacts++;
    else if (r.kind === "readout") d.readouts++;
    else if (r.kind === "choice") d.choices++;
    else if (r.kind === "diag") d.diags++;
    else if (r.kind === "test") d.tests++;
  }
  const visitors = [...vis.values()].sort((a, b) => String(b.last).localeCompare(String(a.last)));
  visitors.forEach((v, i) => { v.id = "v" + (i + 1); v.n = i + 1; });
  for (const v of visitors) {
    let chosen = null;
    for (const r of v.diags) {
      const d = deviceFromDiag(r);
      if (!d) continue;
      let tag = "";
      try { tag = JSON.parse(r.diag || "").tag || ""; } catch (e) {}
      if (tag === "device" || !chosen) chosen = d;
    }
    v.device = chosen;
  }
  const index = new Map(visitors.map(v => [v.uid, v]));

  const kinds = { answer: 0, miracle: 0, comment: 0, search: 0, contact: 0, readout: 0, choice: 0, diag: 0, test: 0 };
  const testCounts = {};
  const stepCounts = { reason: 0, action: 0, result: 0 };
  const choiceCounts = {};
  const tech = new Map();
  let readouts = 0, matchedReadouts = 0, unansweredReadouts = 0;
  const readoutVisitors = new Set();
  for (const r of records) {
    if (kinds[r.kind] != null) kinds[r.kind]++;
    if (r.kind === "answer" && STEPS.includes(r.step)) stepCounts[r.step]++;
    if (r.kind === "choice" && r.choice) choiceCounts[r.choice] = (choiceCounts[r.choice] || 0) + 1;
    if (r.kind === "test") {
      const key = r.test || r.title || "test";
      testCounts[key] = (testCounts[key] || 0) + 1;
    }
  }
  for (const v of visitors) {
    if (v.readouts.length) readoutVisitors.add(v.uid);
    const last = v.readouts[v.readouts.length - 1];
    if (!last) continue;
    readouts++;
    const picks = (last.eval && last.eval.length ? last.eval : [])
      .concat((Array.isArray(last.shown) ? last.shown : []).filter(t => !(last.eval || []).some(e => e.title === t)).map(t => ({ title: t, modality: "" })));
    if (!picks.length) { unansweredReadouts++; continue; }
    matchedReadouts++;
    const seen = new Set();
    for (const p of picks) {
      if (!p || !p.title || seen.has(p.title)) continue;
      seen.add(p.title);
      if (!tech.has(p.title)) tech.set(p.title, { title: p.title, modality: p.modality || "", n: 0 });
      tech.get(p.title).n++;
    }
  }
  const complete = visitors.filter(v => STEPS.every(s => v.answers[s].length)).length;
  return { records, visitors, index, kinds, stepCounts, choiceCounts, tech, days, readouts, matchedReadouts, unansweredReadouts, readoutVisitors, complete, testCounts };
}

const CSS = `
*{box-sizing:border-box}
body{margin:0;background:#f4f1ea;color:#1d1b17;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
main{max-width:1120px;margin:0 auto;padding:28px 20px 80px}
h1{font:600 30px/1.15 Georgia,serif;margin:0 0 4px}
h2{font:600 21px/1.2 Georgia,serif;margin:42px 0 10px;padding-bottom:6px;border-bottom:1px solid #d8d1c2}
h3{font:600 16px/1.3 Georgia,serif;margin:24px 0 8px}
h4{font:600 13px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;margin:16px 0 4px;text-transform:uppercase;letter-spacing:.08em;color:#6b6355}
.meta{color:#6b6355;font-size:12.5px;margin-bottom:16px}
.banner{background:#2b2823;color:#f4f1ea;padding:12px 16px;border-radius:8px;font-size:12.5px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin:18px 0}
.card{background:#fffdf8;border:1px solid #e2dbcc;border-radius:8px;padding:12px 14px}
.card b{display:block;font:600 26px/1.1 Georgia,serif}
.card span{font-size:11.5px;text-transform:uppercase;letter-spacing:.07em;color:#6b6355}
table{width:100%;border-collapse:collapse;font-size:13.5px;background:#fffdf8;border:1px solid #e2dbcc;border-radius:8px;overflow:hidden;margin:8px 0 14px}
th,td{text-align:left;vertical-align:top;padding:8px 10px;border-bottom:1px solid #eee8da}
th{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:#6b6355;background:#f8f4eb}
tr:last-child td{border-bottom:0}
td.t{white-space:nowrap;color:#6b6355;font-size:12px;width:140px}
td.u{white-space:nowrap;width:90px}
td.u a{color:#7a5b1a}
.txt{white-space:pre-wrap;word-break:break-word}
.visitor{background:#fffdf8;border:1px solid #e2dbcc;border-radius:10px;margin:12px 0;padding:14px 16px}
.vhead{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline}
.vhead .uid{font:12px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;word-break:break-all}
.vid{font:600 18px/1 Georgia,serif;margin-right:6px}
.badges{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 2px}
.badge{font-size:11px;padding:2px 8px;border-radius:999px;background:#ece6d8;color:#4f483b}
.badge.ok{background:#e3eedb;color:#2c5220}
.badge.door{background:#e5e8f2;color:#2f3f6b}
.kv{display:grid;grid-template-columns:110px 1fr;gap:6px 12px;font-size:13.5px;margin-top:8px}
.kv dt{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:#6b6355;padding-top:2px}
.kv dd{margin:0;white-space:pre-wrap;word-break:break-word}
.entry{margin:0 0 5px}.entry time{display:block;font-size:11px;color:#8a8271}
.chips{display:inline-flex;gap:5px;flex-wrap:wrap}
.chip{font-size:11.5px;padding:2px 7px;border:1px solid #ddd5c3;border-radius:5px;background:#faf7f0}
.chip em{font-style:normal;color:#8a8271;margin-left:4px}
details{margin-top:6px}summary{cursor:pointer;font-size:12px;color:#6b6355}
pre{background:#f4f0e6;padding:8px;border-radius:6px;font:11px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;overflow:auto;white-space:pre-wrap;word-break:break-word;max-height:260px}
.note{font-size:12.5px;color:#6b6355}
.toc{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin:14px 0 6px}
.toc a{color:#5c4a22}
footer{margin-top:48px;padding-top:12px;border-top:1px solid #d8d1c2;color:#8a8271;font-size:11.5px}
@media print{body{background:#fff}main{max-width:none;padding:0}.banner{background:#eee;color:#000}.visitor,table{break-inside:avoid}details{display:block}}
`;

function headerHtml(d, records) {
  const rules = [...new Set(records.map(r => r.rule).filter(Boolean))].join(", ") || "—";
  const doors = Object.entries(d.choiceCounts).map(([k, v]) => esc(k) + " " + v).join(" · ") || "—";
  return `<header>
<div class="banner"><b>PRIVATE — link-only report</b><span>Do not share this URL. No links from the site; noindex.</span></div>
<h1>Nido — answers report</h1>
<p class="meta">Generated ${when(new Date().toISOString())} · ${records.length} records · ${d.visitors.length} unique visitors · rules: ${esc(rules)}</p>
<div class="cards">
  <div class="card"><b>${records.length}</b><span>records</span></div>
  <div class="card"><b>${d.visitors.length}</b><span>unique visitors</span></div>
  <div class="card"><b>${d.complete}</b><span>answered all 3</span></div>
  <div class="card"><b>${d.stepCounts.reason + d.stepCounts.action + d.stepCounts.result}</b><span>answers</span></div>
  <div class="card"><b>${d.kinds.miracle}</b><span>miracles</span></div>
  <div class="card"><b>${d.kinds.comment}</b><span>comments</span></div>
  <div class="card"><b>${d.kinds.readout}</b><span>readouts</span></div>
  <div class="card"><b>${d.kinds.choice}</b><span>door picks</span></div>
  <div class="card"><b>${d.kinds.diag}</b><span>diagnostics</span></div>
  <div class="card"><b>${d.kinds.test || 0}</b><span>finished tests</span></div>
</div>
<table>
<tr><th>Question type</th><th>Records</th></tr>
<tr><td>One — reasons</td><td>${d.stepCounts.reason}</td></tr>
<tr><td>Two — actions</td><td>${d.stepCounts.action}</td></tr>
<tr><td>Three — results</td><td>${d.stepCounts.result}</td></tr>
<tr><td>Miracle</td><td>${d.kinds.miracle}</td></tr>
<tr><td>Readout</td><td>${d.kinds.readout} (${d.matchedReadouts} visitors matched, ${d.unansweredReadouts} unmatched)</td></tr>
<tr><td>Door choice</td><td>${doors}</td></tr>
<tr><td>Diagnostics</td><td>${d.kinds.diag}</td></tr>
<tr><td>Finished tests</td><td>${d.kinds.test || 0}</td></tr>
</table>
<nav class="toc">
  <a href="#visitors">By visitor</a><a href="#types">By question type</a>
  <a href="#techniques">By technique</a><a href="#doors">By door</a>
  <a href="#tests">Finished tests</a><a href="#days">By day</a><a href="#diag">Diagnostics</a>
</nav>
</header>`;
}

function entries(list, empty) {
  if (!list.length) return `<span class="note">${empty || "—"}</span>`;
  return list.map(r => `<div class="entry"><time>${when(r.ts)}</time>${esc(r.answer == null || r.answer === "" ? "— (text not stored)" : r.answer)}</div>`).join("");
}

function pickChips(r) {
  const out = [];
  const used = new Set();
  for (const p of (r.eval || [])) {
    if (!p || !p.title || used.has(p.title)) continue;
    used.add(p.title);
    out.push(`<span class="chip">${esc(p.title)}${p.modality ? `<em>${esc(p.modality)}</em>` : ""}</span>`);
  }
  for (const t of (Array.isArray(r.shown) ? r.shown : [])) {
    if (used.has(t)) continue;
    used.add(t);
    out.push(`<span class="chip">${esc(t)}</span>`);
  }
  return out.length ? `<span class="chips">${out.join("")}</span>` : `<span class="note">no match — nothing served</span>`;
}

function deviceLabel(d) {
  if (!d) return "";
  const os = [d.osName || d.os, d.osVersion].filter(Boolean).join(" ");
  return [d.model || d.kind || d.deviceType || "", os, d.browser].filter(Boolean).join(" · ");
}

function visitorHtml(d) {
  const cards = d.visitors.map(v => {
    const complete = STEPS.every(s => v.answers[s].length);
    const door = v.choices.length ? v.choices[v.choices.length - 1].choice : "";
    const badges = [];
    if (complete) badges.push(`<span class="badge ok">all 3 answered</span>`);
    else if (v.answers.reason.length || v.answers.action.length || v.answers.result.length) badges.push(`<span class="badge">partial answers</span>`);
    else badges.push(`<span class="badge">no answers</span>`);
    if (door) badges.push(`<span class="badge door">door: ${esc(door)}</span>`);
    if (v.miracles.length) badges.push(`<span class="badge">miracle × ${v.miracles.length}</span>`);
    if (v.readouts.length) badges.push(`<span class="badge">readout × ${v.readouts.length}</span>`);
    if (v.tests && v.tests.length) badges.push(`<span class="badge">tests × ${v.tests.length}</span>`);
    if (v.diags.length) badges.push(`<span class="badge">diag × ${v.diags.length}</span>`);
    if (v.device) badges.push(`<span class="badge">${esc(deviceLabel(v.device))}</span>`);

    const ro = v.readouts[v.readouts.length - 1];
    const readout = ro ? `${pickChips(ro)}<br><span class="note">${when(ro.ts)}${v.readouts.length > 1 ? " · " + v.readouts.length + " readout records" : ""}</span>` : `<span class="note">—</span>`;
    const doorLine = v.choices.length
      ? v.choices.map(c => `<div class="entry"><time>${when(c.ts)}</time>${esc(c.choice)}</div>`).join("")
      : `<span class="note">—</span>`;
    const tests = v.tests && v.tests.length ? v.tests.map(r => {
      const data = parseTestData(r);
      const dataHtml = data ? `<details><summary>data</summary><pre>${esc(typeof data === "string" ? data : JSON.stringify(data, null, 2))}</pre></details>` : "";
      return `<div class="entry"><time>${when(r.ts)}</time><b>${esc(r.title || r.test || "Test")}</b> — ${esc(r.summary || "")}${dataHtml}</div>`;
    }).join("") : `<span class="note">—</span>`;
    const diags = v.diags.length ? v.diags.map(r => {
      let parsed = null;
      try { parsed = JSON.parse(r.diag || ""); } catch (e) {}
      const tag = parsed && parsed.tag ? parsed.tag : "diag";
      const dev = parsed ? `${parsed.kind || "?"} · ${parsed.iw || "?"}×${parsed.ih || "?"}` : "";
      const raw = parsed ? JSON.stringify(parsed, null, 2) : String(r.diag || "");
      return `<details><summary>${esc(tag)} · ${when(r.ts)} ${esc(dev)}</summary><pre>${esc(raw)}</pre></details>`;
    }).join("") : `<span class="note">—</span>`;

    return `<article class="visitor" id="${v.id}">
<div class="vhead"><div><span class="vid">#${v.n}</span><span class="uid">${esc(v.uid)}</span></div>
<span class="note">first ${when(v.first)} · last ${when(v.last)} · ${v.records.length} records</span></div>
<div class="badges">${badges.join("")}</div>
<dl class="kv">
  <dt>Reason</dt><dd>${entries(v.answers.reason)}</dd>
  <dt>Action</dt><dd>${entries(v.answers.action)}</dd>
  <dt>Result</dt><dd>${entries(v.answers.result)}</dd>
  <dt>Miracle</dt><dd>${entries(v.miracles)}</dd>
  <dt>Comments</dt><dd>${entries(v.comments)}</dd>
  <dt>Search inputs</dt><dd>${entries(v.searches)}</dd>
  <dt>Contact messages</dt><dd>${entries(v.contacts)}</dd>
  <dt>Readout</dt><dd>${readout}</dd>
  <dt>Door</dt><dd>${doorLine}</dd>
  <dt>Device & OS</dt><dd>${v.device ? esc(deviceLabel(v.device)) + (v.device.setup ? ` · <span class="note">${esc(v.device.setup)}</span>` : "") : `<span class="note">—</span>`}</dd>
  <dt>Finished tests</dt><dd>${tests}</dd>
  <dt>Diagnostics</dt><dd>${diags}</dd>
</dl>
</article>`;
  }).join("");
  return `<section id="visitors"><h2>By unique visitor</h2>
<p class="note">${d.visitors.length} visitors, newest activity first. Every field, readout, door and diagnostic tied to each id.</p>
${cards || `<p class="note">No records yet.</p>`}</section>`;
}

function vlink(d, uid) {
  const v = d.index.get(uid);
  return v ? `<a href="#${v.id}">#${v.n}</a>` : esc(uid);
}

function rowsFor(records, d, filter, textFn) {
  const list = records.filter(filter).slice().reverse();
  if (!list.length) return `<p class="note">None yet.</p>`;
  return `<table><tr><th>When</th><th>Visitor</th><th>Answer</th></tr>${
    list.map(r => `<tr><td class="t">${when(r.ts)}</td><td class="u">${vlink(d, r.uid)}</td><td class="txt">${textFn(r)}</td></tr>`).join("")
  }</table>`;
}

function typesHtml(records, d) {
  const qRows = STEPS.map(step => `<h3>${esc(QUESTIONS[step])} <span class="note">· ${d.stepCounts[step]}</span></h3>` +
    rowsFor(records, d, r => r.kind === "answer" && r.step === step, r => esc(r.answer || ""))).join("");
  const miracleRows = rowsFor(records, d, r => r.kind === "miracle", r => esc(r.answer == null ? "— (text not stored)" : r.answer));
  const readouts = records.filter(r => r.kind === "readout").slice().reverse();
  const roTable = readouts.length ? `<table><tr><th>When</th><th>Visitor</th><th>Shown to them</th></tr>${
    readouts.map(r => `<tr><td class="t">${when(r.ts)}</td><td class="u">${vlink(d, r.uid)}</td><td>${pickChips(r)}</td></tr>`).join("")
  }</table>` : `<p class="note">None yet.</p>`;
  return `<section id="types"><h2>By question type</h2>
${qRows}
<h3>Miracle <span class="note">· ${d.kinds.miracle}</span></h3>${miracleRows}
<h3>Readouts served <span class="note">· ${d.kinds.readout} records</span></h3>${roTable}
</section>`;
}

function testsHtml(records, d) {
  const list = records.filter(r => r.kind === "test").slice().reverse();
  if (!list.length) return `<section id="tests"><h2>Finished tests</h2><p class="note">None yet.</p></section>`;
  const counts = {};
  list.forEach(r => { const k = r.title || r.test || "Test"; counts[k] = (counts[k] || 0) + 1; });
  const summary = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${esc(k)}: ${v}`).join(" · ");
  const rows = list.map(r => {
    const data = parseTestData(r);
    const dataHtml = data ? `<details><summary>data</summary><pre>${esc(typeof data === "string" ? data : JSON.stringify(data, null, 2))}</pre></details>` : "";
    return `<tr><td class="t">${when(r.ts)}</td><td class="u">${vlink(d, r.uid)}</td><td>${esc(r.title || r.test || "Test")}</td><td class="txt">${esc(r.summary || "")}${dataHtml}</td></tr>`;
  }).join("");
  return `<section id="tests"><h2>Finished tests <span class="note">· ${list.length} records</span></h2>
<p class="note">${summary}</p>
<table><tr><th>When</th><th>Visitor</th><th>Test</th><th>Result</th></tr>${rows}</table></section>`;
}

function diagHtml(records) {
  const list = records.filter(r => r.kind === "diag").slice().reverse();
  if (!list.length) return `<section id="diag"><h2>Diagnostics</h2><p class="note">None yet.</p></section>`;
  const rows = list.map(r => {
    let p = null; try { p = JSON.parse(r.diag || ""); } catch (e) {}
    const tag = p && p.tag ? p.tag : "diag";
    const dev = p && p.tag === "download"
      ? `download · ${p.file || p.label || ""}${p.page ? " · " + p.page : ""}`
      : p ? `${p.kind || "?"} · ${p.iw || "?"}×${p.ih || "?"} · dpr ${p.dpr || "?"}` : "";
    const vid = String(r.uid || "").slice(0, 18);
    return `<div class="visitor"><div class="vhead"><b>${esc(tag)}</b><span class="note">${when(r.ts)} · ${esc(vid)} ${esc(dev)}</span></div>
<details><summary>raw</summary><pre>${esc(p ? JSON.stringify(p, null, 2) : r.diag || "")}</pre></details></div>`;
  }).join("");
  return `<section id="diag"><h2>Diagnostics (${list.length})</h2>${rows}</section>`;
}

function techHtml(d) {
  const total = d.readoutVisitors.size || 0;
  const list = [...d.tech.values()].sort((a, b) => b.n - a.n || a.title.localeCompare(b.title));
  const mods = {};
  for (const t of list) if (t.modality) mods[t.modality] = (mods[t.modality] || 0) + t.n;
  const modRows = Object.entries(mods).sort((a, b) => b[1] - a[1])
    .map(([m, n]) => `<tr><td>${esc(m)}</td><td>${n}</td></tr>`).join("");
  const techRows = list.map(t => `<tr><td>${esc(t.title)}</td><td>${esc(t.modality || "—")}</td><td>${t.n}</td><td>${total ? Math.round(100 * t.n / total) + "%" : "—"}</td></tr>`).join("");
  return `<section id="techniques"><h2>By technique served</h2>
<p class="note">Counted once per visitor from their latest readout (${total} visitors read; ${d.matchedReadouts} matched, ${d.unansweredReadouts} unmatched).</p>
${list.length ? `<table><tr><th>Technique</th><th>Modality</th><th>Visitors</th><th>Share</th></tr>${techRows}</table>
<h3>By modality</h3><table><tr><th>Modality</th><th>Visitors served</th></tr>${modRows}</table>` : `<p class="note">No matched readouts yet.</p>`}
</section>`;
}

function doorsHtml(records, d) {
  const counts = Object.entries(d.choiceCounts).sort((a, b) => b[1] - a[1]);
  const rows = records.filter(r => r.kind === "choice").slice().reverse()
    .map(r => `<tr><td class="t">${when(r.ts)}</td><td class="u">${vlink(d, r.uid)}</td><td>${esc(r.choice || "—")}</td></tr>`).join("");
  return `<section id="doors"><h2>By door</h2>
${counts.length ? `<table><tr><th>Door</th><th>Picks</th></tr>${counts.map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join("")}</table>` : `<p class="note">No door picks yet.</p>`}
${rows ? `<table><tr><th>When</th><th>Visitor</th><th>Choice</th></tr>${rows}</table>` : ""}
</section>`;
}

function daysHtml(d) {
  const list = [...d.days.values()].sort((a, b) => b.day.localeCompare(a.day));
  const rows = list.map(x => `<tr><td>${esc(x.day)}</td><td>${x.uids.size}</td><td>${x.n}</td><td>${x.answers}</td><td>${x.miracles}</td><td>${x.readouts}</td><td>${x.choices}</td><td>${x.diags}</td></tr>`).join("");
  return `<section id="days"><h2>By day (UTC)</h2>
<table><tr><th>Day</th><th>Visitors</th><th>Records</th><th>Answers</th><th>Miracles</th><th>Readouts</th><th>Doors</th><th>Diag</th></tr>${rows}</table>
</section>`;
}


/* ── word frequency + topic analysis over all written input ─────────────── */
const STOP = new Set(("a an and are as at be been being but by can could did do does doing for from had has have having he her here hers herself him himself his how i if in into is it its itself just me more most my myself no nor not now of off on once only or other our ours ourselves out over own same she should so some such than that the their theirs them themselves then there these they this those through to too under until up very was we were what when where which while who whom why will with would you your yours yourself yourselves " +
  "hogy nem egy van az es a is de meg csak mar meg mint vagy ha ez azt ezt en te o mi ti ok vagyok nincs volt lesz nagyon sok minden sem itt ott ugy igy amit aki ami mert pedig utan elott kozott alatt felett nal nel ban ben ba be bol bol rol rol tol tol hoz hez hoz val vel nek nak " +
  "about above across again against along among around because before behind below beside between both during each few further inside outside since through toward upon within without even still yet ever never always often").split(/\s+/));
const TOPIC_LEX = [
  ["Money & Security", ["money","financ","income","salary","debt","bill","rent","afford","wealth","abund","pénz","pénzügy","fizetés","tartoz","számla","anyagi"]],
  ["Anxiety & Fear", ["anxi","fear","afraid","scared","panic","worry","worri","nervous","stress","overwhelm","freez","szorong","félelem","fél","pánik","aggód","stressz","fagy","retteg"]],
  ["Relationships & Family", ["relationship","partner","marri","husband","wife","boyfriend","girlfriend","family","mother","father","parent","child","children","friend","kapcsolat","pár","férj","feleség","család","anya","apa","gyerek","barát"]],
  ["Work & Career", ["work","job","career","business","boss","team","colleague","presentation","performance","product","client","customer","company","office","munka","karrier","üzlet","főnök","csapat","előadás","ügyfél","cég"]],
  ["Health & Body", ["health","body","pain","sick","illness","doctor","sleep","energy","tired","exhaust","breath","chest","heart","stomach","physical","test","egészség","fáj","beteg","orvos","alvás","energia","fáradt","légzés","mellkas","szív","gyomor"]],
  ["Purpose & Identity", ["purpose","identity","meaning","who","future","vision","mission","direction","identit","cél","értelem","jövő","élet","irány"]],
  ["Confidence & Self-Worth", ["confidence","confident","worth","enough","value","capable","strength","weak","failure","fail","success","shame","guilt","önbizalom","érték","elég","képes","erő","gyenge","kudarc","siker","szégyen","bűntudat"]],
  ["Calm & Regulation", ["calm","clear","peace","relax","ground","safe","safety","stable","balance","settle","presence","nyugodt","tiszt","béke","laz","biztons","egyensúly","jelen"]],
  ["Avoidance & Action", ["avoid","procrastin","delay","stuck","hide","run","start","action","move","change","elkerül","halaszt","beragad","menekül","cselek","mozd","változ"]],
  ["Emotions & Inner Conflict", ["angry","anger","sad","sadness","grief","loss","hurt","shame","guilt","resent","conflict","fight","cry","emotion","feel","düh","harag","szomorú","bánat","veszteség","fáj","szégyen","konfliktus","harc","sír","érzelem","érzés"]],
  ["Change & Growth", ["change","growth","learn","practice","develop","evolve","transform","recalibr","heal","változás","növekedés","tanul","gyakorlat","fejlőd","átalakul","gyógyul"]]
];
function tokensOf(text) {
  return String(text || "").toLowerCase().split(/[^\p{L}\p{N}']+/u)
    .map(w => w.replace(/^'+|'+$/g, "")).filter(Boolean);
}
function analyzeTexts(texts) {
  const words = new Map();
  for (const item of texts) {
    for (const w of tokensOf(item.text)) {
      if (w.length < 3 || /^[0-9]+$/.test(w) || STOP.has(w)) continue;
      words.set(w, (words.get(w) || 0) + 1);
    }
  }
  const topWords = [...words.entries()].map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word)).slice(0, 80);
  const topics = TOPIC_LEX.map(([name, stems]) => {
    const hitTexts = new Set(), hitUids = new Set(), found = new Map();
    for (const item of texts) {
      const toks = tokensOf(item.text);
      let matched = false;
      for (const t of toks) {
        for (const stem of stems) {
          if (t === stem || t.startsWith(stem) || (stem.length >= 4 && t.includes(stem))) {
            matched = true;
            found.set(stem, (found.get(stem) || 0) + 1);
          }
        }
      }
      if (matched) { hitTexts.add(item); hitUids.add(item.uid); }
    }
    return {
      name,
      mentions: hitTexts.size,
      visitors: hitUids.size,
      words: [...found.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([w, c]) => ({ word: w, count: c })),
      examples: [...hitTexts].slice(0, 3).map(x => ({ uid: x.uid, kind: x.kind, text: x.text.slice(0, 160) }))
    };
  }).filter(t => t.mentions > 0).sort((a, b) => b.mentions - a.mentions || b.visitors - a.visitors || a.name.localeCompare(b.name));
  return {
    textCount: texts.length,
    visitorCount: new Set(texts.map(t => t.uid)).size,
    wordCount: [...words.values()].reduce((a, b) => a + b, 0),
    uniqueWords: words.size,
    topWords,
    topics
  };
}

function analytics(records) {
  const texts = [];
  for (const r of records) {
    const kind = r.kind;
    if ((kind === "answer" || kind === "miracle" || kind === "comment" || kind === "search" || kind === "contact") && r.answer && String(r.answer).trim()) {
      texts.push({
        uid: r.uid || "?", kind, step: r.step || null, ts: r.ts || "", text: String(r.answer).trim(),
        category: kind === "search" ? "search" : kind === "comment" ? "comment" : kind === "contact" ? "contact" : "question"
      });
    } else if (kind === "choice" && r.choice) {
      texts.push({ uid: r.uid || "?", kind: "choice", step: null, ts: r.ts || "", text: String(r.choice).trim(), category: "question" });
    }
  }
  const all = analyzeTexts(texts);
  const pools = { all };
  for (const key of ["question", "search", "comment", "contact"]) {
    pools[key] = analyzeTexts(texts.filter(t => t.category === key));
  }
  return Object.assign({}, all, {
    pools,
    texts: texts.map(t => ({ uid: t.uid, kind: t.kind, step: t.step, ts: t.ts, text: t.text, category: t.category }))
  });
}

function pickTitles(r) {
  const out = [], used = new Set();
  for (const p of (r.eval || [])) {
    if (!p || !p.title || used.has(p.title)) continue;
    used.add(p.title); out.push({ title: p.title, modality: p.modality || "" });
  }
  for (const t of (Array.isArray(r.shown) ? r.shown : [])) {
    if (used.has(t)) continue;
    used.add(t); out.push({ title: t, modality: "" });
  }
  return out;
}

function jsonReport(d, records) {
  const visitors = d.visitors.map(v => {
    const ro = v.readouts[v.readouts.length - 1] || null;
    return {
      id: v.id, n: v.n, uid: v.uid, first: v.first, last: v.last, records: v.records.length,
      complete: STEPS.every(s => v.answers[s].length),
      answers: {
        reason: v.answers.reason.map(r => ({ ts: r.ts, text: r.answer })),
        action: v.answers.action.map(r => ({ ts: r.ts, text: r.answer })),
        result: v.answers.result.map(r => ({ ts: r.ts, text: r.answer }))
      },
      miracles: v.miracles.map(r => ({ ts: r.ts, text: r.answer })),
      comments: v.comments.map(r => ({ ts: r.ts, text: r.answer })),
      searches: v.searches.map(r => ({ ts: r.ts, text: r.answer })),
      contacts: v.contacts.map(r => ({ ts: r.ts, text: r.answer })),
      choices: v.choices.map(r => ({ ts: r.ts, choice: r.choice })),
      readouts: v.readouts.length,
      latestReadout: ro ? { ts: ro.ts, picks: pickTitles(ro), raw: ro } : null,
      device: v.device || null,
      tests: (v.tests || []).map(r => {
        const data = parseTestData(r);
        return { ts: r.ts, test: r.test || "", title: r.title || "", summary: r.summary || "", data: data, raw: r.data || "" };
      }),
      diags: v.diags.map(r => {
        let parsed = null; try { parsed = JSON.parse(r.diag || ""); } catch (e) {}
        return { ts: r.ts, tag: parsed && parsed.tag ? parsed.tag : "diag", parsed, raw: r.diag || "" };
      })
    };
  });
  const days = [...d.days.values()].map(x => ({
    day: x.day, visitors: x.uids.size, records: x.n, answers: x.answers,
    miracles: x.miracles, comments: x.comments || 0, searches: x.searches || 0, contacts: x.contacts || 0, readouts: x.readouts, choices: x.choices, diags: x.diags, tests: x.tests || 0
  })).sort((a, b) => b.day.localeCompare(a.day));
  const diag = records.filter(r => r.kind === "diag").slice().reverse().map(r => {
    let parsed = null; try { parsed = JSON.parse(r.diag || ""); } catch (e) {}
    return { ts: r.ts, uid: r.uid, tag: parsed && parsed.tag ? parsed.tag : "diag", parsed, raw: r.diag || "" };
  });
  const pickCounts = Object.entries(d.choiceCounts).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count }));
  const wins = records.map(r => {
    const list = [];
    if (r.kind === "answer" && r.answer) list.push({ step: r.step, text: r.answer });
    if (r.kind === "miracle" && r.answer) list.push({ step: "miracle", text: r.answer });
    if (r.kind === "comment" && r.answer) list.push({ step: "comment", text: r.answer });
    if (r.kind === "choice" && r.choice) list.push({ step: "door", text: r.choice });
    return list.map(x => Object.assign({ ts: r.ts, uid: r.uid }, x));
  }).flat();
  return {
    generated: new Date().toISOString(),
    records: records.length,
    visitors: visitors.length,
    complete: visitors.filter(v => v.complete).length,
    kinds: d.kinds,
    stepCounts: d.stepCounts,
    choiceCounts: d.choiceCounts,
    doors: pickCounts,
    readouts: d.readouts,
    matchedReadouts: d.matchedReadouts,
    unansweredReadouts: d.unansweredReadouts,
    techniques: [...d.tech.values()].sort((a, b) => b.n - a.n || a.title.localeCompare(b.title)),
    visitorData: visitors,
    days,
    tests: records.filter(r => r.kind === "test").slice().reverse().map(r => {
      const data = parseTestData(r);
      return { ts: r.ts, uid: r.uid, test: r.test || "", title: r.title || "", summary: r.summary || "", data: data };
    }),
    testCounts: Object.entries(d.testCounts || {}).sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ test: name, count: count })),
    diagnostics: diag,
    entries: wins.reverse(),
    analytics: analytics(records)
  };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");

  if (req.method !== "GET" && req.method !== "HEAD") return res.status(405).send("Not found");
  let key = "", fmt = "", params = null;
  try { params = new URL(req.url || "/", "https://x").searchParams; key = params.get("k") || ""; fmt = params.get("format") || ""; } catch (e) {}
  if (!ADMIN || !KV_URL || !KV_TOKEN || !same(key, ADMIN)) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.status(404).send("Not found");
  }
  const wantsJson = fmt === "json" || (req.headers && String(req.headers.accept || "").indexOf("application/json") === 0);
  if (!wantsJson && req.headers && String(req.headers.accept || "").includes("text/html") && fmt !== "html") {
    res.setHeader("Location", "/report/?k=" + encodeURIComponent(key));
    return res.status(302).end();
  }
  try {
    const records = await fetchRecords();
    const d = build(records);
    if (wantsJson) {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      return res.status(200).send(JSON.stringify(jsonReport(d, records)));
    }
    const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive,nosnippet">
<meta name="referrer" content="no-referrer">
<title>Nido — answers report</title>
<style>${CSS}</style></head>
<body><main>
${headerHtml(d, records)}
${visitorHtml(d)}
${typesHtml(records, d)}
${techHtml(d)}
${doorsHtml(records, d)}
${testsHtml(records, d)}
${daysHtml(d)}
${diagHtml(records)}
<footer>Private link-only report · ${records.length} records · generated ${esc(new Date().toISOString())}</footer>
</main></body></html>`;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(200).send(html);
  } catch (e) {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.status(500).send("report error");
  }
};
