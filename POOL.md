# the answer pool + evaluation protocol — day one

Research only. Nothing is sold, nothing is required to use the site, no name or email is asked.

## one visitor, one id

`nido.uid` — a random uuid made in the browser the first time, kept in localStorage, sent with every field.
All answers, the readout shown, and the door picked are tied to that id. Clearing storage makes a new one.
A person who writes their id to us can have their rows deleted.

## what is stored (`nido:pool` in KV, newest first)

| field | meaning |
|---|---|
| `uid` | visitor id |
| `kind` | `answer` · `readout` · `choice` · `miracle` · `comment` · `diag` |
| `ts` | ISO time |
| `step` | `reason` / `action` / `result` (for `answer`) |
| `answer` | that field's text, full (for `answer`, and `miracle` records since 16 Dec) |
| `reason` `action` `result` | the three pooled answers as they stood at that moment |
| `shown` | technique titles the visitor was given |
| `choice` | `atlas` or `instruments` |
| `eval` | the rule output: `{title, modality, rank, weight}` × ≤3 (each pick also knows which answer fed it, `by`: 0 reason · 1 action · 2 result) |
| `rule` | ruleset version that produced `eval` (e.g. `eval-1.1`) |

Counters: `nido:uids` (distinct visitors), `nido:stats` (per kind), `nido:picks` (how often each technique
was served), `nido:choices` (which door was taken).

Free text can contain personal details. It is not stripped; say so in the site copy if the pool is
ever described in public.

## evaluation protocol

The rules live in **`nido/eval.js`** — a plain deterministic keyword lexicon, no AI, no network.
The page and the server run the same file, so the readout a visitor sees is exactly what is stored.

1. **Pool all three answers** — `reason + action + result` are read as one text, never one at a time.
2. Words are lowercased, de-accented, split on non-letters.
3. Each lexicon group = weighted keyword prefixes → up to 3 techniques (title, modality, do-this line).
4. A group scores how many of its prefixes hit the text; groups are ranked by score.
5. Output: max 3 techniques, no duplicate title, at most 2 per modality. `weight` is a group's score.
6. If nothing matches, nothing is shown — no fallback technique is invented.
7. Every record stores its `rule` version. Rules may grow; old records keep the version they were scored with.

Version history lives at the top of `nido/eval.js` (`VERSION`).

## growing the rules (from day one)

- Review `nido:pool` answers with no match (`eval: []`) and answers whose top pick looks wrong.
- Add or move keyword prefixes in `LEX`; one group per concept; advance `VERSION`.
- Re-run the pool against the new version offline (the records keep the raw text, so it can be re-scored).
- Titles in `LEX` must match an atlas node title exactly — `?at=<title>` is the link target.

## endpoints + environment

- `POST /api/pool` — body is the JSON record above (client: `pool()` in `nido/show/index.html`, beacon on page unload-safe fire-and-forget). Returns `{ok, stored, eval}`. Without a store configured it returns `ok:true, stored:false` — the site keeps working.
- `GET /api/pool` — header `x-pool-token: <POOL_TOKEN>` (or `?token=`). Returns record count, distinct visitors, per-kind counters, technique counts, door counts, and the last 50 records.
- `GET /report/?k=<POOL_TOKEN>` — **dedicated private visual report** (bookmarkable). Static shell renders a live dashboard: summary cards, completion donut, by-day activity, latest answers, visitor cards with readable answers/comments/search, **Words & topics** (word cloud + ranked words + topic map from all written answers, miracles, comments and door picks) and techniques/doors/days/diagnostics. `comment` records (from the Comments nav dropdown on instrument pages) store their text in `answer`. No links from the site, noindex/no-store/no-referrer; data is fetched from `/api/report?format=json&k=…`; missing/wrong key shows no data.
- `GET /api/report?k=<POOL_TOKEN>` — older link: browser HTML requests redirect to `/report/?k=<POOL_TOKEN>`; `?format=json` returns the data (including word/topic analytics); `?format=html` still returns the old server-rendered HTML fallback. Not linked from the site; missing/wrong key returns 404. `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store`, `Referrer-Policy: no-referrer`. The report template has no secret or data in the repo; the key is env `POOL_TOKEN` and lives only in the link.
- Env (Vercel project → Settings → Environment Variables):
  - `KV_REST_API_URL`, `KV_REST_API_TOKEN` — attach a KV / Upstash Redis store to the project (Vercel injects these).
  - `POOL_TOKEN` — any long random string, for reading the stats.
- On GitHub Pages there is no `/api`, so records are not stored there; the readout still works.

## day-1 checklist

- [x] deterministic evaluator runs in the browser (`NidoEval.evaluate`) with version stamped
- [x] one uid generated and tied to answer / readout / choice
- [x] `/api/pool` stores to KV when env is present; counters + last-50 readout behind token
- [x] rules file in the repo, no dependencies, no AI
- [ ] attach KV store + `POOL_TOKEN` on the Vercel project (deploy step)
- [ ] first weekly review of unmatched answers → `eval-1.1`
