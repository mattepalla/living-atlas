# Living Atlas / Nido — versions, all tied, all current

**State: the best version to date — good, latest, all tied.** Best overall (16 Dec): know b65 + the atlas-ground hover, show `68723a4` (seven-beat deck, eval-1.1, the two marks at the gate). Working branch: **`nido/show/`** — vertical deck 1 arrive → 2 what this is → 3 breath + miracle → 4 reason → 5 action → 6 result → 7 the gate. 16 December 2026.
Everything points at this build of everything else; nothing points at a retired copy. Deploy of `site/` to iamnido.love (Vercel + KV) is the one thing still open.

| what | where | version | notes |
|---|---|---|---|
| **the map / Living Atlas** | `Atlas_Map.html` | **6.300** | newest. `window.__v`, `<title>`, corner badge `atlas 6.300 · the kit`. Kit, one door `reindex()`, per-rule undo, zoom speed, breath 0.10. Reads `?at=<title>` and `#<node id>`. The ten outer-ring instrument-page links are sibling paths (`Five_Element_Wheel.html`, not `../../…`) and open in the same tab |
| the map's note | `INSTRUMENTS.md` | for 6.300 | what the kit does, what is derived, the frame rules |
| **instrument pages** | `Living_Atlas.html` (also `Living_Atlas_Deck.html`, `Living_Atlas_Home.html`) | deck **v1** | ten pages in one sliding deck, commit `e23c8b8`. Built from `living-atlas/pages/*.html` + `assets/living-atlas.css` by `perl build.pl && python3 deck.py`. Note: `DECK.md` |
| **the landing** | `nido/index.html` | current (`89a4060`) | both doors at the end of the scroll: `#know-text` (*i Know What i'M lookiNg foR* → `./know/`) and `#show-text` (*sHow Me ArouNd FiRsT* → `./show/`). Both must exist or the film's script early-returns. The film holds its last frame on a door click, zooms into the crown of her head (alpha-mask of the frame, aim 15% down the head band → ~50.9% × 60.6%), a black veil carries it into the next page's black, jump at 490 ms. Known Brave-only artifact: Chromium can bleed the film's first frame for a moment before the jump. Safari is clean. This is the finished animation build: every Brave workaround tried after it (img still, display:none, full-screen iframe, destroying the films) was worse and is reverted. Do NOT destroy the video elements (that killed the film for the whole session) |
| **the i-know door** | `nido/know/index.html` | **b65** (`9a77bf5`) | *Perfect.* types → *Welcome traveller.* → line hinges over → four chips (Living Atlas, Nido de Dragón, Instruments, Contact) → vertical place mark + contact sheet. Page count and `b65` marker removed. `WALK_ON = false`: page 1 stands alone, pages 2–6 stay in the file. Four chips: Living Atlas, Nido de Dragón, Instruments, Contact. The full stop after *Perfect* is Burgundia's dot, 20% smaller, 6px off the t; the r–f gap is `.068em + 3px`; vertical Nido 10px down and address 10px lower, both 18px right with the rest of the block under *Welcome traveller.* (which sits 9px right; the block 18px right; options arrive 1120ms after the swing starts). Living Atlas → 6.300 map, Instruments → the deck · **best overall**: a fixed `#atlasbg` holds the Living Atlas ground (`#080c11` radials + five blurred screen washes + grain, `scale(1.24)`, `opacity:0`, `transition:opacity .65s ease`); pointing at **The Living Atlas** or **Instruments** dissolves the void into it and away brings the void back (also on keyboard focus) |
| **the show door** | `nido/show/index.html` | **best to date** — `68723a4` (seven-beat deck) | **the vertical deck**: 7 `.page`s in one column (`#deck > .page` ×7, one `.root` each), `beat(n)` translates 100vh per beat, sky at half speed, `#bg .atlas` opacity `(n-1)/6`. 1 *Perfect.* (centred, pushed down) · 2 *The Living Atlas* + Nido/Atlas chips, hover opens the centred zoom circle (Panamá / atlas nodes) · 3 breath (click) + miracle line right-aligned · 4 reason · 5 action · 6 result (stories in a 440 px column, question block bottom-anchored, fields empty every arrival — no placeholder, no auto-focus) · 7 the gate: three columns (came for / going about it / trusting in) with the eval-1.1 readout (`by`), then the two marks as the forks — **Atlas meridian** → `../../Atlas_Map.html`, **Instruments square** → `../../Living_Atlas.html` (96 px each, gap 44, centred). `?move=1` hand-typography tool still in the file. |
| **the answer pool** | `api/pool.js` + `nido/eval.js` + `nido/POOL.md` | eval **1.1** | `POST /api/pool` → KV (`KV_REST_API_URL`/`KV_REST_API_TOKEN`), `GET /api/pool` behind `POOL_TOKEN`. Without KV: `ok:true, stored:false`. One shared deterministic ruleset (39 groups / 114 techniques) browser + server; `nido.uid` uuid. Not yet attached to a live KV store. |
| **the answers** | `nido/answers/answers.json` + `index.html` | 163 answers | four packs (NLP Practitioner 57 · EP&SK 38 · Hypnosis 28 · NLP Master Prac 40) indexed to nodes; 134 mapped by rule, 29 `pack-default`; viewer links to `Atlas_Map.html?at=<node>`. Corpus in `Atlas_Map.html` `G.corpus` (158 entries / 41 nodes). |
| **the old atlas address** | `nido/atlas/index.html` | forwarder | six lines: `location.replace("../../Atlas_Map.html" + search + hash)`, so `?at=` and `#` survive. The 5.828 copy is retired |
| stylesheet | `nido/door.css` | `?v=74` | doors, chips, place marks, contact sheet, and the 3D hinge. The landing's Astro css is `index.D4ZxLSDX.css?v=51` (Signatie, plain black) |
| the swing | `.flip.go` → `@keyframes hinge` | 3.6 s, `ease-in-out`, .25 s delay, origin bottom center | `rotateX`: 0% 0deg · 30% **200** · 46% **160** · 62% **190** · 78% **170** · 100% **180** (overshoots past the flip and rocks to rest) |
| handoff note | `nido/HANDOFF.md` | current | which version is where, the two doors, rebuild order, cache rules |

## The one-line map of the links

```
nido/ (landing)
  ├─ i Know What i'M lookiNg foR ─▶ nido/know/  ──┬─▶ Atlas_Map.html          (6.300, ?at= deep links)
  │                                              ├─▶ Living_Atlas.html       (deck v1, ten pages)
  │                                              ├─▶ ../show/                (the tour)
  │                                              └─▶ contact sheet (web3forms)
  └─ sHow Me ArouNd FiRsT ────────▶ nido/show/   ──┬─▶ Atlas_Map.html          (6.300)
                                                  ├─▶ Living_Atlas.html       (deck v1)
                                                  └─▶ starter instrument pages
nido/atlas/ ──▶ forwards to Atlas_Map.html (search + hash kept)
```

## Rules that keep it good

- never edit `Living_Atlas.html` by hand: `perl build.pl && python3 deck.py`, then copy into `site/`
- never edit the map's generated pages by hand: the map is one file, 6.300 is its number, bump the
  `<title>`, `window.__v` and the badge together
- the landing needs `#know-text` and `#show-text` in the markup
- verify live with `?q=$RANDOM`, then ⌘⇧R (Pages caches HTML ~10 min)
- the landing's door handover hides the films, never removes them: destroying them breaks the film animation for the rest of the session
- the door zoom / veil / still is one IIFE at the end of `nido/index.html`; the still is an `<img>` made from a canvas so Chromium can't redraw it from a video surface

## Best overall — 15 December 2026, second lock

Locked at `c9b8c0c` (show) + `8edc508` (know). Only what changed since the previous lock (`a0bd6bf`) is listed here.

**`nido/show/index.html`** — the atlas ground now *dissolves in by the scroll*, the same layer the know door dissolves in on hover:

- the `.lp` panel baked into the bottom of `#bg .sky` is gone; `#bg .atlas` is a fixed full-window copy of that ground (`#080c11`, the dark radials, the five blurred screen washes, grain, `scale(1.24)`), `opacity:0`, `transition:opacity .62s ease`
- `beat(n)` sets its opacity to `(n-1)/4` → page 1 **0**, p2 **.25**, p3 **.50**, p4 **.75**, p5 **1**, p6 **1** — starts after page 1, done before page 6
- the sky ramp is unchanged and still travels at half the pages' speed
- the wheel handler is the plain one from that version (no `spent`, no reversal or decay rules — those came after and are reverted)

**Not changed since the last lock:** `nido/know/`, the map, the library pages, the landing.

## Best overall — 15 December 2026, third lock

Locked at `25b1701` (`nido/show/index.html`). Only what changed since the second lock (`25737fb`):

- **page-1 fades belong to their run** — `fade()` now checks `alive() && step === 1` inside its timer. Before, a previous run's pending timers fired on the freshly re-rendered arrival after scrolling away and back, fading the words at random moments ("scrambled"). The worded order and gaps are unchanged: ripple +5.89s, invite +7.17, welcome +7.49, perfect +7.81, page number +8.06.
- **`html{overflow:hidden;height:100%}`** — Safari does not propagate `body{overflow:hidden}` to the viewport, so the document itself stayed scrollable (4560px) and Safari's native scroll tangled with the deck's own travel. Now `document.scrollHeight` is 760 and only the deck moves.
- **layer hints** — `#bg`, `#bg .atlas`, `#bg .lp-g` (`translateZ(0) scale(1.24)`), the five blurred washes get their own layers; `#deck` and `.page` get `backface-visibility:hidden`. Safari was repainting the ground each frame; no visual change.

**Not changed since the second lock:** the wheel handler (still the plain `c9b8c0c` one), the atlas dissolve ramp, `nido/know/`, the map, the library pages, the landing.

## Best overall — 15 December 2026, fourth lock

Locked at `d91feb1` + the ease-out commit after it (`nido/show/index.html`, `nido/show/panama.png`,
`nido/show/atlas-nodes.png`). Only what changed since the third lock (`25737fb`):

**`nido/show/index.html` — page 2's two doors now open the same round window**

- **one circle, two pictures**: `#panama` + `#panamaRim` and `#atlasPeek` + `#atlasRim` share `.peek` / `.peek-rim` (fixed, `z-index:0`, under `#deck`, over `#bg`, `pointer-events:none`, `#7B506F` rim as its own unblended ring)
- size and place: under the two pills (`left = row.left`, `top = row.bottom + 14`), `max(130, min(31vw, 31vh, 260, room below))` — 202 px at 1200×760
- **fades 1 s in / 1 s out** (`opacity 1s ease`), rim fades with its picture; the fade-out timer sits at **8000 ms**, i.e. the last second of the 9 s zoom
- **both travel the same 4.225× in the same 9 s**:
  - Nido (map zooms **in**): `scale(1.42) translate(-21%,-21%)` → `scale(6) translate(-100%,-186.76%)`, `9s linear` — on Bocas del Toro
  - Atlas (graph pulls **out**): `scale(6.8288) translate(-291.44%,-291.44%)` → `scale(1.6162) translate(-30.81%,-30.81%)`, `9s ease-out` (fast start, slow settle, like the Nido zoom). The end value is exact: the atlas graph's outer ring (`mod.nsd`, r 595) lands on the circle's rim, so the two circles become one
- the Atlas picture is `atlas-nodes.png` — the live map canvas re-drawn at `cam = 0,0,0.840336` with `fillText`/`strokeText` suppressed (no labels), 1600×1000 RGBA, sea transparent, ring centre (800, 500) r 495

**`nido/show/panama.png`**

- a **small green ring, `#9fb8a0`** (the atlas graph's modality green), r 5 px, stroke ~1.6 px, full ink — around **Cerro Brujo**, at image (230, 258) on the 920×690 map (one diameter below the zoom point, so it slides in just off-centre)

**Not changed since the third lock:** the deck, the sky ramp, the atlas dissolve (`(n-1)/4`), the wheel handler, page 1's choreography, `nido/know/`, the map, the library pages, the landing.

## Best in business — 15 December 2026, fifth lock

Locked at `0d7abdd` (`nido/show/index.html`, `nido/show/panama.png`, `nido/show/atlas-nodes.png`).
Only what changed since the fourth lock (`d91feb1` + the ease-out commit `01ad6f2`):

**page 2 — the two doors**

- the circles are back to their own size rule (`130 … min(31vw,31vh,260, room below)`), the **buttons are 2/3** of what they were: `font-size:clamp(14.67px,2vw,16.67px); padding:6.67px 17.33px` → 74×36 and 78×36
- the pair straddles the circle's axis: half the old spread (gap 67.4 → 40.7 px), `balance(size)` sets both margins so nido left = circle left, atlas right = circle right (pair mid = circle mid)
- both zooms travel the same 4.225× in 9 s and **both use the atlas' `ease-out`**, but the zoom *in* is fitted to the atlas' relative zoom rate: `#panama.on img` runs `9s cubic-bezier(.60,.12,.80,1)` (measured: same log-scale distance at +4.5 s), the atlas keeps `9s ease-out` (its outer ring lands on the rim)
- `circleSize()` measures the door row inside its own page, so it no longer depends on the deck's translation

**page 3 — the breath**

- no step line, no buttons, no placeholder hint. Heading: **"Before the map, *light the lantern.*"** (`margin-top:10px`). Copy: "Four in, hold four, out four, hold four. / Three rounds."
- the breath is **click activated**: arriving (or coming back) the circle sits at its smallest with a **gentle pulse `.9 ⇄ .915`** (2.5 s cycle) and the word *click* in it
- **on click**: *click* leaves; the running pulse is **not restarted** — the breath waits for the next trough (`nextTrough()` from the animation's `currentTime`), then: 5 s of pulse with *ready* fading in and out over the last 2 s (peaks at +3.75 s on the crest), then **straight into** the 4-4-4-4 rounds ×3 (in 4 s / hold 4 s / out 4 s / hold 4 s) with words cross-fading in sequence (*out* .66 s, 720 ms gap, *in* .66 s), then back to the same pulse with *click*
- no pause between pulse and inhale and none at the end; the inhale **settles the base `.9` before applying `in`** so the 4 s growth really runs (before the fix it snapped to 1.16)
- timers belong to the page: leaving kills the breath, returning resets everything (pulse + *click*, cleared answer field, restored question/line)

**page 3 — the miracle line**

- question: **"What miracles have you experienced today?"** and both the question and its field sit further down (`#askWrap{margin-top:clamp(28px,7vh,72px)}`)
- **Enter** sends the answer to the same web3forms endpoint and key as the contact sheet (subject `nido — a miracle today`, mailto fallback), pulls the underline in from both sides (`scaleX(1)→0`, .7 s) and fades it, fades the typed answer, and fades the question away leaving only **miracle**; the old localStorage "carry" is gone

**Not changed since the fourth lock:** page 1 and its choreography, the deck, the sky ramp, the atlas dissolve (`(n-1)/4`), the wheel handler, the panamá map/green ring/zoom, `nido/know/`, the map, the library pages, the landing.

## The best build yet — 16 December 2026, sixth lock

Locked at `99db691` (`nido/show/index.html`), with `nido/eval.js` (eval-1.1), `api/pool.js`, `nido/POOL.md`, `nido/answers/` and the answers corpus in `Atlas_Map.html`. Only what changed since the fifth lock (`0d7abdd`):

**the show branch is a seven-page deck**

- **pages 4–6 ask three questions**: 4 *Why are you here?* (`reason`) · 5 *How are you going about it?* (`action`) · 6 *What are you set out to achieve?* (`result`); step lines `one — reasons` / `two — actions` / `three — results`; inputs `#qIn` saved as `nido.reason|action|result`, Enter → confirmation (*That's right.* / *Beautiful.* / *Wonderful.*) → advance after 1.7 s; submitted to web3forms and to `/api/pool`
- **his story cut into three passages**, story first, then step, question, tagline, answer field. Three paragraphs centred in a **440 px column**; 4→5 and 5→6 paragraph moves baked in; **question block anchored to the bottom**, identical on all three pages (760 high: step 497, question 511, tagline 553, input 620–700); step/question/tagline/input text all centred; question→tagline gap halfway back to the original (10 px at 760)
- **fonts**: `#qIn` / `#carry` back to Burgundia (no numbers typed there); the generated readout (`.gate`) in Open Sans because Burgundia has no digits
- **mirrors**: p4 only *Don't think it.* flipped horizontally (`scaleX(-1)`); p5 *You do you.* flipped both vertically and horizontally (`scale(-1,-1)`)
- **page 7 — the gate**: *… Welcome home. / You Shining Wonders, You!*; **three columns**, one per question — **came for** / **going about it** / **trusting in** (bold label, answer in italic), each with its suggested modality, technique link and do-this line; the three pooled picks (≤3) are assigned to columns by which answer fed them (`by`); **Atlas** and **Instruments** chips centred beneath. The five doors and cards are gone

**the algorithm + the pool**

- `nido/eval.js` **eval-1.1**: deterministic keyword lexicon (39 groups, 114 techniques), no AI. Reads `reason + action + result` as **one pool**; ≤3 picks, unique titles, ≤2 per modality; no invented fallback; every pick carries `by` (0 reason · 1 action · 2 result). Same file runs in the browser and on the server
- **visitor id** `nido.uid` (uuid, localStorage); every answer / readout / door choice / miracle line is tied to it
- `api/pool.js`: `POST /api/pool` → Vercel KV list + counters (`KV_REST_API_URL`, `KV_REST_API_TOKEN`); `GET /api/pool` behind `POOL_TOKEN` → counts, per-technique, doors, last 50; without KV the site works and stores nothing
- `nido/POOL.md`: schema, protocol, research-only, rule growth; `nido/answers/answers.json` + `index.html` (163 assessment answers from the five papers indexed to nodes); `Atlas_Map.html` corpus holds them

**Not changed since the fifth lock:** page 1 and its choreography, page 2 (both peeks), page 3 (breath + miracle line), the deck, the sky ramp, the atlas dissolve (`(n-1)/6`), the wheel handler, `nido/know/`, `nido/index.html` (landing frozen at `89a4060`), the map's nodes/kit, the library pages.

**Still open at the sixth lock:** entry-point font choice, Vercel + KV.

## The best build yet — 16 December 2026, seventh lock

Locked at `68723a4` (`nido/show/index.html`, `nido/eval.js`, `api/pool.js`, `nido/POOL.md`, `nido/answers/`, `nido/fonts/`, `nido/index.html`, `Atlas_Map.html`). Only what changed since the sixth lock (`99db691`):

**the entry font — Signatie**

- `nido/fonts/Signatie.woff2` + `.ttf` added; `@font-face` in the landing; `.font-heading` → Signatie for the two door labels only; plain black, weight 400, stroke 0 (the `mix-blend-difference` override made `normal !important` + `#000`); words spelled normally (*I Know What / I'm Looking For*, *Show Me / Around First*); landing stylesheet versioned `index.D4ZxLSDX.css?v=51`

**show — pages 1–3**

- page 1 centred and pushed down (`166–422` at 760), ripple down to mid 585; page 2 pushed down (`166–576`), Nido/Atlas chips centred; the zoom circle (both peeks) now opens **in the middle of the page** — `left = (innerWidth − size) / 2`
- page 3 miracle question right-aligned

**show — pages 4–6**

- story paragraphs moved 4→5 and 5→6; passages centred in a **440 px column**; question block bottom-anchored (step 497 / head 511 / tag 553 / input 620–700 at 760); mirrors: p4 *Don't think it.* flipped horizontally, p5 *You do you.* flipped both; gate/input fonts: `#qIn` Burgundia, readout Open Sans
- **the answer fields start empty on every arrival** — `inp.value = ""`, stored `nido.reason|action|result` cleared with it; **no placeholder hints**; **no auto-focus** (no blinking cursor until clicked)
- the s-rotation: *soul's desire* rebuilt with empty `.slot` boxes and a rotated `i` (`width:.62em`, `font-style:normal`, `top:calc(50% + .2em)`, `rotate(90deg)`, `.dsp` letter-spacing `.07em`) — Burgundia's italic s has a ~24° natural slant, so the word is spelled without its s's

**show — page 7, the gate**

- three columns, pooled readout from `eval-1.1` with `by` (0/1/2), arrow between answer and practice; modality, technique link, do-line; collision spills handled
- chips: four doors/cards → two (Atlas + Instruments), then icon experiments → **the two marks**: **Atlas — the meridian** (circle + equator + meridian) and **Instruments — the square on its corner** (plumb line, gold hand), 96 px each, gap 44 px, centred, bottom-anchored. The Atlas map picture (`atlas-nodes.png`) was on the gate for a few commits and is gone from it (the file stays)
- gate spacing: no compression needed any more; welcome top 151 at 760

**the answers**

- 163 assessment answers parsed from the five papers (`parse_std`/`parse_hyp`), indexed to nodes, published at `nido/answers/answers.json` + viewer `nido/answers/index.html` (search, links `../../Atlas_Map.html?at=<node>`); report `DeepSeek/outputs/ANSWERS_WHERE.md` (136 KB)
- `Atlas_Map.html` `G.corpus`: 158 entries across 41 nodes (133 nodes / 586 entries total)

**the pool**

- `nido/eval.js` eval-1.1 shared browser + server; visitor uuid `nido.uid`; every answer / readout / choice / miracle line posted via `sendBeacon` — verified locally: uuid created, picks by `by`, bad uid → 400, no token → 401, no-store → 200 `ok:true, stored:false`
- **not yet proven against a live KV store** — that's the Vercel deploy

**Not changed since the sixth lock:** page 1's typing choreography, the breath timing, the sky ramp, the atlas dissolve `(n-1)/6`, the wheel handler, `nido/know/` (b65), `Atlas_Map.html` v6.300 (only corpus), the library deck.

**tarot + pendulum (16 December, `7b8a3d5`)**
- `Tarot_Major_Arcana.html`: built from `living-atlas/pages/tarot.html`. Card knowledge base (`TAROT_KB`): Deckaura CC BY 4.0 data for all 78 (element, planet/zodiac, upright; reversed for majors), the book key words for the 22 majors, condensed paraphrases from *The Way of Tarot*, and the named relations — 10 duets of the two decimal series, 7 principal couples (forward/reversed), 11 pairs summing to 21, 9 symbol echoes, ~29 extra named pairs (forward/reversed) — plus structural rules for any two cards (succession, even/odd, major+minor, suits/degrees/elements, courts). Library shows general info per card; Draw tab renders the situation card-by-card and a relation matrix + pair readings; new **Two cards** tab with search fields (datalist) for card or pair. Pendulum charts (Workbench) became a catalogue grid (12 thumbnails) with a detail view.

**Deployed 16 December:** iamnido.love live on Vercel (project `iamnido`, Git = `mattepalla/living-atlas` main, auto-deploy on push), Upstash Redis `nido-pool` connected (KV_REST_API_URL / KV_REST_API_TOKEN), `POOL_TOKEN` set (saved locally at `~/.config/nido/pool-token`, not in repo). Verified: POST → `{ok:true,stored:true}`, GET with token → record, GET without → 401. **Still open:** the "In the material" corpus block in `Atlas_Map.html`'s node panel is not rendering; 29 `pack-default` answers need rules/hand review; page-3 copy *"It never left your device."* needs rewording once the pool is public; decide whether `?move=1` ships.

**Domain root (16 December, `dd041ca`):** `vercel.json` redirects `/` → `/nido/` so iamnido.love lands on the Nido film, not the atlas instruments hub; old `/show` → `/nido/show/` and `/know` → `/nido/know/`. GitHub Pages root stays the atlas hub.

**Locks cleared + Nido at the domain root (16 December, site commit on top of `63643a0`)**
- **All passphrase gates removed from the tool pages** (passphrase was `369` everywhere): `NSD_Numerology_Tool.html` (`#lock` / `extendedHtml()`, full notes per number), `Five_Element_Wheel.html` (`#as-lockBox` → `#as-dossier` coaching dossier in `assets/assessment.js`; `#lockBox` deep element dossier in `assets/wheel.js`), `Sidereal_Birth_Chart.html` (`#chartLock` / `#chartGated` in `assets/chart.js`), `VAKAd_Representational_Test.html` (`#vk-lockBox` / `#vk-gated` in `pages/vakad.html`). Sources edited in `living-atlas/`, rebuilt with `build.pl`, copied to `site/`. Where they were is noted in `living-atlas/LOCKS.md` (+ this entry); restore from `git show 63643a0:<file>`.
- **Kept:** the dev tool lock on the Atlas (`Atlas_Map.html` manual bar, five-digit code `61320`) — untouched.
- **Nido moved to the site root** (`nido/*` → root): `index.html` is now the Nido landing; `/show/`, `/know/`, `/answers/`, `/atlas/`, `/fonts/`, `/spark/`, `/door.css`, `/eval.js` sit at the root. The old root `index.html` (standalone Atlas hub) removed — the hub is `Living_Atlas.html` (linked by all atlas pages). `api/pool.js` now requires `../eval.js`. `vercel.json` redirects old `/nido/…` paths to the root equivalents. iamnido.love now lands on the Nido film at the bare URL.

**Mobile fixes (16 December, after the Nido root move)**
- **Landing (`index.html`)**: the invisible door overlays (`#know-text`, `#show-text`) carried `pointer-events:auto` from load, so a tap anywhere near the middle at the top of the page opened `/know/`. They now start with `pointer-events:none` and only turn clickable once their fade-in begins (and back off at the top). The films are no longer paused before an iOS `play()` has actually started: `watchStart` waits for `playing` before pausing for scrubbing (pausing a pending play on iPhone aborts it and leaves the film frozen on frame 0), and `white-video` gets a muted play() kick when it is fetched at 20% so its decoder wakes on iOS too.
- **Show (`show/index.html`)**: the seven-beat deck only had `wheel` + arrow keys — no touch navigation at all. Added touch swipe: swipe up = next beat, swipe down = previous, 46px threshold, 700ms lock (same as wheel), ignored on form fields, buttons, links and the placement HUD.

**Atlas map on touch (16 December)**
- **Cause of the "touch sensor off" taps:** `Atlas_Map.html` had no viewport meta, so a phone laid the page out at 980 px and scaled it down; touch `clientX/clientY` arrived in the visual viewport (390-wide) while the canvas and `toScreen()` worked in 980-wide layout px. A tap at a circle's visible position was tested against a point ~2.5x further right and down — it hit another node or nothing. Added `<meta name="viewport" width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover>`, `touch-action:none` on the canvas, and a `canvasPos()` helper that maps pointer coordinates through the canvas' real `getBoundingClientRect()`.
- **Gestures:** the map relied on desktop pointer drag + wheel only. Now pointers are tracked by id: one finger pans (with a 10 px tap threshold so a tap is not a drag), two fingers pinch-zoom around the midpoint and pan with it, touch taps get a 26 px hit radius (18 px for mouse), `pointercancel` is handled, and drag releases a camera tween.
- **Phone layout:** panel/search/results widths are capped to the viewport (`min(400px, 100vw)` / `min(300px, calc(100vw - 32px))`), the badge/brand-info hiders and crumb/hint edges are fixed for narrow screens, the panel no longer scoots the camera by 200px when it fills the whole screen (that jump also made every tap after closing land elsewhere), and the page-kind panel re-attaches its hide (`➤`) button.

**Show deck on Safari (16 December)**
- The seven pages were `100vh` tall and the deck moved by `100vh` steps. On iPhone Safari `100vh` is the large viewport (toolbars hidden), so the bottom of each page — the questions on 4–6, the miracle line on 3, the doors on 7 — sat behind Safari's bottom bar. Brave/Chrome use the visible viewport, so it looked fine there.
- Pages now use `100svh` (small viewport: with Safari's toolbars showing) with `100vh` as the fallback, and an older-Safari fallback sets the height from `innerHeight`. The deck (and the sky) now translate in **measured page pixels** instead of `vh`, and re-measure on resize/orientation change. Page padding is tightened slightly with `svh`.

**Show questions on short Safari screens (16 December)**
- `.qpage .step` had `margin:auto 0 0`, which pushed the heading/tag/input to the very bottom of the page; on Safari (toolbars, small phone viewports) the question inputs were cut off or under the bar, so answers could never be entered (the pool showed readout/choice records with no answers). On narrow screens the auto margin is gone; a `short-page` class (page height < 640px) compacts paddings, story text and gate spacing, and inputs now sit well above the bottom at 375×553 and 390×664.
- The answer inputs (pages 4–6) and the miracle input (page 3) are now real `<form>`s with a visible `→` submit button and `enterkeyhint="done"`, so iOS Safari's Go/Return key and a plain tap both submit (previously only a `keydown` Enter listener). Submitting is guarded against double-send, and the Web3Forms email request is raced with a 1.5s timeout so it can never block advancing to the next page.

**Instrument masthead tags off (16 December)**
- Removed the `.tag` pill rows under the headlines in the instrument pages (chart, flows, tarot, VAKAd, Life Wheel, Element Wheel, Workbench; the Workbench keeps its "twelve pendulum charts" button). Rebuilt from `living-atlas/pages/*` with `perl build.pl && python3 deck.py`; copied into `site/`.

**Private link-only answers report (16 December)**
- `GET /api/report?k=<POOL_TOKEN>` returns a standalone HTML report of the whole pool, grouped by unique visitor, question type (reason/action/result/miracle), readouts, technique served, door choice, day (UTC), and diagnostics. No link from the site, 404 on wrong/missing key, `noindex`, `no-store`, `no-referrer`, CSP locked down; the key and data are not in the repo. Not linked anywhere; keep the URL private.
- `api/pool.js`: miracle records now store their text in `answer` (previously dropped for non-`answer` kinds).
- `POOL.md`: documents the report endpoint and the miracle field.

**Atlas search on top, click-through blocked, manual pages hosted (16 December)**
- `#search` z-index 10001, `#results` 10000, plus a `#searchShield` backdrop (9998) while results are open: events on the box don't reach the map, and any click outside closes the dropdown without selecting a node underneath. The arrange handler ignores the search box/results/shield too.
- Every search hit is a real link: technique/modality hits select the node (`#id`), `page` hits go straight to that page (`Tarot_Major_Arcana.html`, …), and "in the manual" doc hits open the hosted PDF at `#page=N`.
- All cited PDF manuals (66 files) are copied into `site/manuals/` with slug names and a `MANUAL_FILES` map in `Atlas_Map.html`; every `file://` citation (node panel, citations, corpus refs, library list, assessments, search doc hits) now uses `manualUrl()` and works on the website.

**Manual resources gated + corpus hit fix (16 December)**
- Atlas search corpus fix: the “Human Recalibration Method” quote was a `G.corpus` snippet from `NSD_Master_Coach_Study_Guidev2.pdf` wrongly attached to the Models page node; moved it to the NSD node and moved the NLP “Role Models” snippet to NLP. Models node corpus is now empty. Page-node panels and full node pages now render their “In the material” corpus block (previously only non-`NODE_PAGE` nodes did), so quotes found by search are visible at the node.
- Manual PDF links in `Atlas_Map.html` are now opaque ids (`/api/manual?d=<id>&p=<page>`), no `/manuals/...` paths in page source.
- `middleware.js` protects `/manuals/*` with an HMAC session cookie; `api/manual.js` shows a code page once per browser session, stores `nido_manual` (HttpOnly, Secure, SameSite=Lax, session cookie), then redirects to the PDF page. Code is env `MANUAL_CODE` (not in repo); wrong/missing code 401, direct manual URL without cookie redirects to the code page.


**Models page, corpus-wide audit, search ripple, contact dropdown, visual report (16 December)**
- Models page (`Huna_TCM_Hermetic.html`, built from `living-atlas/pages/traditions.html`, `assets/traditions-data.js`, `assets/traditions.js`): tabs now Huna · TCM · Hermetic · Values levels · NSD Models · NLP · TLT · Hypnosis · Energy Psychology · Coaching & PP · Meta-Genetics · Overview. NSD Models tab has 16 sub-tabs (R3 Protocol, Human Recalibration Method, Neuro-Somatic Evolution Pathway, Trauma Cycle, 10 Principles, Two Paths of Becoming, Neuro-Somatic Matrix, Three Dimensions of Being, Three Selves/Four Bodies, 5-Element Somatic Map, 5 Elements of Neuro-Somatic Coaching, Breathwork Pathway, Soma-Talk Protocol, NSD Communication Model, Descension→Ascension Pathway, Polarity Therapy — marked referenced/not present as a standalone protocol). Every tab and NSD sub-model shows a Creator / origin line (e.g. Values Levels — Clare W. Graves; NSD — Arthur Bablis / Conscious Mastery Academy; traditional systems — traditional / no single creator; named NLP/coaching/energy models credited to their creators). Fixed `#values` and all tab hashes; copy in masthead/meta/hub card updated.
- Atlas corpus-wide audit: 569 snippets now (after moving/removing false keyword matches): Tai Chi→Huna naming, 4-7-8→EFT, Business/Tell Your Story/SUCCESS false positives moved out, CHOICES Tarot Lovers→Tarot, Universal Pattern Script Jung quotes→Past Life Regression Script, Hermetic Pain/Pleasure→EP, 10 Principles false positives→EP/QE, Creating Your Future false positives→Swish/PP/PLR, Breathwork false positives removed, VIA Water-off-a-duck→Hypnosis, empty paths removed, page 0 normalized, Wheel/VAKAd/Birth chart/Five Element Wheel page snippets deduped. Added visible “From the material” source quotes to the four standalone pages. All corpus render paths now mark `.corpus-quote`.
- Atlas search: indexes node-page (`NODE_PAGE`) tab text as well as node title/text/alias/corpus; clicking a node hit opens the sidepanel, auto-switches to the matched tab if it isn’t the default, scrolls the exact matching block into view, and plays a ripple/pulse highlight (`search-ripple`); `jumpSearchMatch`/`focusSearchMatch`. Same ripple added to the Workbench panel when opened from its search.
- Contact dropdown: extra non-navigating `Contact` nav item after Models on all 10 instrument pages and the deck nav; hover style only (no active/highlight; current page’s `.here` untouched); dropdown shows `mattepalla@gmail.com` and `+36307471136`; clicking either entry copies both entries (`email
number`), shows “Copied email + number”; closes after 10s, outside click or Esc. Source `assets/contact.js`, styles in `living-atlas.css`; build.pl inlines contact.js; deck.py adds nav + script.
- Dedicated private report: `/report/?k=<POOL_TOKEN>` visual dashboard (human-readable cards, donut, day bars, searchable visitor answers, word cloud/ranked words, topic map, all inputs, techniques/doors/days/diagnostics); `/api/report?format=json&k=…` returns JSON; old `/api/report?k=…` browser links redirect there; word/topic analytics reads all written inputs (answers, miracles, door picks) with stopwords removed; private headers added in `vercel.json`.


**Comments dropdown + single-line Models tabs (16 December)**
- Added a **Comments** nav item after Contact on all 10 instrument pages and the deck nav (same hover-only, no-active-tab, no-navigation pattern). Dropdown textarea placeholder “Ideas, improvements, fixes, or any other written…” clears when typing; bubble stays open through typing/outside/Esc and disappears only on Send. Send posts `{kind:"comment", answer}` to `/api/pool` using the shared `nido.uid`; missing text shows “Write something first”; success clears the field and closes.
- `api/pool.js` accepts `comment` kind and stores its text in `answer`; `api/report.js` includes comments in visitor records, day counts, analytics word/topic inputs, latest entries and JSON; `/report/` displays comments in cards, visitor fields, search, inputs and days.
- Models page tab rows now stay on one line: main 12 tabs fit on a single line on desktop (shrink + no wrap) with horizontal scroll fallback; NSD sub-tabs also single-line scrollable. Rebuilt all source pages + deck and copied into `site/`.


**Models tabs visibility + NSD colouring, Contact copy popup/pull-up, dropdown viewport fit (16 December)**
- Models main tabs now wrap/compact so all 12 are visible at every width (one line at 1280, wrapped rather than clipped/scrolled when narrower); NSD sub-tabs also wrap and all 16 are visible. NSD sub-tab colours restyled to the dark site palette (gold/teal glass, warm hover, active gold gradient).
- Contact copy: each row copies itself; a fixed confirmation popup toast (“Copied email” / “Copied number”) appears, the dropdown waits 1 second then pulls up with a slide/fade close animation (`.contact-toast`, `.contact-drop.closing`).
- Contact and Comments dropdowns are reparented to `body` and positioned fixed inside the viewport: they flip above/clamp when near the bottom, and scroll internally if taller than the window, so all fields stay visible.

## Mobile + Android pass, device/OS setup and per-visitor device telemetry (local, undeployed)
- `mobile.css` phone/tablet-only layer (desktop untouched): clips background-wash overflow (fixes Android layout viewport widening 412→544px), single-row scrollable top nav, 40–44px tap targets, 16px inputs, safe-area/server fixes, deck clipping wrapper + `100dvh`, atlas edge controls, VAKAd/Life Wheel/Tarot touch sizes, answers page collapses to 44px `<details>` rows on phones.
- `scripts/device-setup.js`: UA + high-entropy Android model/OS/browser detection; sets `html[data-setup]` (`ios-phone`, `ios-tablet`, `android-phone`, `android-tablet`, `mobile-other`, `desktop`) and writes one `kind:"diag", tag:"device"` record per visitor/device/day to `/api/pool` with uid shared with comments/answers.
- `api/report.js`: parses device diag records per visitor (`device` in JSON/HTML); `report/index.html` shows Device & OS on each visitor card and includes it in search.
- Built pages + deck rebuilt via `perl build.pl && python3 deck.py`; `api/manual.js` gate input/button mobile rule.

## Words & topics pools: search/question/comment/contact + 5-latest/dropdown (local, undeployed)
- Pool kinds extended with `search` (public site search queries: Atlas, Workbench, Answers) and `contact` (Know/Show booking-sheet messages) in `api/pool.js`; answer stored for both.
- `scripts/device-setup.js`: debounced search capture (1.1s idle, Enter/blur/change, >=2 chars, deduped per page, skips `/report` and `/api`) and `window.NidoPool.contact()` hooked into Show/Know contact sheet send.
- `api/report.js`: collects search/contact per visitor/day; analytics now returns `pools` = all + question (answer/miracle/choice), search, comment, contact, each with own word/topic metrics; texts include category; JSON/HTML visitor data includes searches/contacts.
- `report/index.html` Words & topics: pool tabs (All together · Question fields · Search inputs · Comments · Contact messages) with counts and separate cloud/ranked/topics; All comments & input shows 5 latest by default, search filters every input across all categories, Browse-all dropdown scrolls all inputs in a max 15-row-height list with detail panel. People cards show Search inputs and Contact messages too.

## Reference password gate: per-open enforcement + Atlas search category break
- Reference links (`/api/manual?d=...`) now always show the code page when opened; removed the auto-redirect that skipped the prompt when an old session cookie existed.
- Unlock cookie renamed to `nido_manual_v2`, token bound to the single PDF path (`HMAC(code, "nido-manual-session-v2:" + path)`), and cookie **Path scoped to** `/manuals/<slug>.pdf` so each different reference file asks for the code again; old `nido_manual` cookies are ignored.
- `middleware.js` validates the path-scoped v2 cookie; `/api/manual` POST rejects missing target before setting a cookie (404). Gate copy now says every reference file asks again.
- Atlas search results (node hits and manual/doc hits): `.snip` is now block with a small top gap, so snippets break onto a new line after the category label.
- Note: the static GitHub Pages mirror (`mattepalla.github.io/living-atlas/manuals/...`) cannot run middleware and still serves direct PDF URLs unprotected unless Pages is disabled or manuals are moved out of its branch.

## Full update pass — mobile/desktop fixes, saved tests, switch + nav alignment (18 December)
- **Welcome film**: throttled scroll-seeking to one seek in flight per video, capped seek rate (~24fps desktop / ~18fps mobile), exponential wheel/delta normalization, mobile rim sync, desktop wheel/key unlock — fixes decoder overload/freezing on scroll.
- **Show**: page 2 Nido/Atlas hover/tap no longer navigates; desktop hover plays the peek zoom, mobile tap plays it for both and shifts the view so the circle fits; page 7 Atlas icon explicitly opens Atlas; page 7 icons tested desktop/mobile.
- **Show/tarot/mobile CSS**: mobile show page compact fixes; `mobile.css` bumped to `v=4` (bottom sheet for Atlas panel; Atlas top controls respaced; view switch mobile sizing).
- **Atlas**: mobile node panel is a bottom sheet (~34dvh), wheel/click zoom anchored to cursor, Safari gesture/pinch handling + page-zoom prevention; selected-node crumb no longer overlaps motion/zoom pills; view switch beside the brand.
- **Tarot**: mobile taps flip only (no sticky hover zoom); reading/library card images rounded 10px on desktop and mobile; finished spreads saved per visitor.
- **Instrument deck**: horizontal swipe between pages on touch, constellation map + horizontal scrollers override deck swipe; new view switch right of the brand on instrument pages and Atlas (both navigate like the logo; prefetch/fetch/prerender warm-up + instant progress bar).
- **Nav alignment**: Contact/Comments grouped in `.navtail` on row two aligned to the page edge; primary links fit row one with the switch; mobile keeps the single scrollable row.
- **Birth chart**: custom tap-friendly city suggestion list (draft-fill bug fixed); all 13 zodiac glyphs drawn from uniform vector paths (Ophiuchus matches); completed charts saved per visitor.
- **Five Element / Wheel of Life / VAKAd / Numerology / Tarot / Diamond Mining** finished tests now saved to the pool as `kind:"test"` records per visitor (`api/pool.js`, `scripts/device-setup.js`), with a runnable Diamond Mining ranking test in Workbench.
- **Diagnostics**: `/api/report` + `/report/` + Nido Report Mac app now include a **Tests** tab, per-visitor finished tests, counts/JSON fields, legacy HTML section and search; `device-setup.js` bumped to `v=4`.
- **Hermetic Models tab**: added Trivium and Quadrivium sections; Models page rebuilt + synced.
