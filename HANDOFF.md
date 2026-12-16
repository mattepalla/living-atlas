# Nido / Living Atlas — state after 2026-12-16

> **16 Dec:** the `nido/` folder moved to the site root. `index.html` is the Nido landing, doors are at `/show/` and `/know/`, answers at `/answers/`, atlas forwarder at `/atlas/`, `eval.js` at root. Paths written `nido/...` below are pre-move (see VERSIONS.md). All tool passphrase locks (`369`) were removed; only the Atlas dev tool lock (`61320`) remains.


## Live (GitHub Pages, repo `mattepalla/living-atlas`, branch `main`, folder `DeepSeek/outputs/site`)

- landing ................ https://mattepalla.github.io/living-atlas/nido/      (`89a4060` + Signatie door labels)
- door A, i know ......... /nido/know/      b65 arrival
- door B, show me ........ /nido/show/      the seven-beat deck (`68723a4`)
- atlas .................. /nido/atlas/     forwarder → ../../Atlas_Map.html (keeps ?at= and #hash)
- the Living Atlas ....... /Atlas_Map.html  **6.300**, the map and node pages (+ G.corpus answers)
- instrument pages ....... /Living_Atlas.html  the ten-page deck (v1, `e23c8b8`)
- answers ................ /nido/answers/   163 answers, searchable viewer
- resources hub .......... /living-atlas/   (light watercolour set — untouched)

Deploy = `git add … && git commit && git push`. Pages rebuilds in ~20–30 s, HTML+CSS cached ~10 min;
verify live with `?q=$RANDOM` + ⌘⇧R, CSS URLs must be versioned. Cloudroom hosting is paid-only.

**Live on own domain (16 Dec):** https://www.iamnido.love — Vercel project `iamnido`, connected to `mattepalla/living-atlas` main (auto-deploy on push). Upstash Redis `nido-pool` connected to the project (KV_REST_API_URL / KV_REST_API_TOKEN); `POOL_TOKEN` in Production env (value kept at `~/.config/nido/pool-token`, not in repo). `/api/pool` verified: POST stored:true, GET with token returns record, no token → 401. Pushing `main` redeploys.

## The two doors

| door | page | what it is |
|---|---|---|
| i Know What i'M lookiNg foR | `nido/know/index.html` | **b65** (`9a77bf5`): *Perfect.* types itself, *Welcome traveller.*, the line hinges over (`scaleY(-1)`, `.flip.go` in `door.css`), chips, vertical **Nido de Dragón** + address, contact sheet + web3forms |
| sHow Me ArouNd FiRsT | `nido/show/index.html` | **`68723a4`**: seven-beat vertical deck — 1 arrive (*Perfect.*) · 2 *The Living Atlas* (Nido/Atlas chips, hover = centred zoom circle) · 3 breath + miracle line · 4 reason · 5 action · 6 result · 7 the gate (three columns + eval-1.1 readout, then the two marks: Atlas meridian → `../../Atlas_Map.html`, Instruments square → `../../Living_Atlas.html`) |

Both doors live in the landing markup (`#know-text`, `#show-text`); the film needs **both** or its
`DOMContentLoaded` handler returns early and the landing is dead. The landing is frozen at `89a4060`
apart from the Signatie labels (`nido/fonts/`, `index.D4ZxLSDX.css?v=51`).

## Everything the doors point at is the newest build

- **Living Atlas** → `../../Atlas_Map.html` — **6.300** (`window.__v`, badge `atlas 6.300 · the kit`),
  reads `?at=<node title>` and `#<node id>`. `G.corpus` holds 158 assessment answers across 41 nodes.
  Known bug: the "In the material" block does not render in the node panel (`renderSide` wrap).
- **Instruments / the pages** → `../../Living_Atlas.html` — deck of the ten instrument pages; source
  `living-atlas/pages/*.html` + `assets/living-atlas.css`, built by `perl build.pl && python3 deck.py`.
  Never edit the built HTML by hand.
- **/nido/atlas/** — six-line forwarder to `../../Atlas_Map.html` (`?at=` and hash kept).
- **Answers** — `nido/answers/answers.json` + `index.html` (163 answers, 134 rule-mapped, 29 `pack-default`).

## The pool + evaluator

- `nido/eval.js` **eval-1.1** — deterministic keyword lexicon (39 groups / 114 techniques), shared by
  browser and server; reads reason+action+result as one pool, ≤3 picks, unique titles, ≤2 per modality,
  `by` = 0/1/2; no invented fallback.
- `api/pool.js` — `POST /api/pool` → KV list `nido:pool` + counters; `GET /api/pool` needs `POOL_TOKEN`.
  Without `KV_REST_API_URL`/`KV_REST_API_TOKEN`: `{ok:true, stored:false}` (site works, stores nothing).
- `nido/POOL.md` — schema, protocol, checklist. `nido.uid` uuid in localStorage ties all records.

## Fonts

- **Signatie** — the two landing door labels only (plain black, weight 400, `nido/fonts/Signatie.*`).
- **Burgundia** — passages and typed inputs (no digits).
- **Open Sans** — generated readout text (`.gate`), digits, labels.

## Facts block

```js
const NIDO = { book: "", place: "", contact: "" };
```

Empty values degrade to honest copy. Nido de Dragón = the physical space, not built yet,
**Cerro Brujo, Bocas del Toro, Panamá**. The atlas is the work, not the building.

## Open items

- Vercel deploy of `site/` to iamnido.love + KV + `POOL_TOKEN`, then prove `/api/pool` round-trip.
- "In the material" corpus block in the atlas node panel doesn't render.
- 29 `pack-default` answers need rules / hand review; grow LEX from real pool answers (`eval-1.2`).
- Page-3 copy *"It never left your device."* needs rewording once the pool is public.
- Decide whether `?move=1` stays in the shipped show page.
- The `nido/_handoff/*.md` files are historical (14 Dec) — superseded by this note.
