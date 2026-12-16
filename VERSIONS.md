# Living Atlas / Nido — versions, all tied, all current

**State: the best version to date — good, latest, all tied.** Best overall (15 Dec): know b65 + the atlas-ground hover, show `742f06a`. 15 December 2026. Working branch for the landing journey: **`nido/show/`** — best to date: vertical deck of six pages, sky lands on the Living Atlas paper. Every page points at the newest
build of everything else; nothing points at a retired copy.

| what | where | version | notes |
|---|---|---|---|
| **the map / Living Atlas** | `Atlas_Map.html` | **6.300** | newest. `window.__v`, `<title>`, corner badge `atlas 6.300 · the kit`. Kit, one door `reindex()`, per-rule undo, zoom speed, breath 0.10. Reads `?at=<title>` and `#<node id>`. The ten outer-ring instrument-page links are sibling paths (`Five_Element_Wheel.html`, not `../../…`) and open in the same tab |
| the map's note | `INSTRUMENTS.md` | for 6.300 | what the kit does, what is derived, the frame rules |
| **instrument pages** | `Living_Atlas.html` (also `Living_Atlas_Deck.html`, `Living_Atlas_Home.html`) | deck **v1** | ten pages in one sliding deck, commit `e23c8b8`. Built from `living-atlas/pages/*.html` + `assets/living-atlas.css` by `perl build.pl && python3 deck.py`. Note: `DECK.md` |
| **the landing** | `nido/index.html` | current (`89a4060`) | both doors at the end of the scroll: `#know-text` (*i Know What i'M lookiNg foR* → `./know/`) and `#show-text` (*sHow Me ArouNd FiRsT* → `./show/`). Both must exist or the film's script early-returns. The film holds its last frame on a door click, zooms into the crown of her head (alpha-mask of the frame, aim 15% down the head band → ~50.9% × 60.6%), a black veil carries it into the next page's black, jump at 490 ms. Known Brave-only artifact: Chromium can bleed the film's first frame for a moment before the jump. Safari is clean. This is the finished animation build: every Brave workaround tried after it (img still, display:none, full-screen iframe, destroying the films) was worse and is reverted. Do NOT destroy the video elements (that killed the film for the whole session) |
| **the i-know door** | `nido/know/index.html` | **b65** (`9a77bf5`) | *Perfect.* types → *Welcome traveller.* → line hinges over → four chips (Living Atlas, Nido de Dragón, Instruments, Contact) → vertical place mark + contact sheet. Page count and `b65` marker removed. `WALK_ON = false`: page 1 stands alone, pages 2–6 stay in the file. Four chips: Living Atlas, Nido de Dragón, Instruments, Contact. The full stop after *Perfect* is Burgundia's dot, 20% smaller, 6px off the t; the r–f gap is `.068em + 3px`; vertical Nido 10px down and address 10px lower, both 18px right with the rest of the block under *Welcome traveller.* (which sits 9px right; the block 18px right; options arrive 1120ms after the swing starts). Living Atlas → 6.300 map, Instruments → the deck · **best overall**: a fixed `#atlasbg` holds the Living Atlas ground (`#080c11` radials + five blurred screen washes + grain, `scale(1.24)`, `opacity:0`, `transition:opacity .65s ease`); pointing at **The Living Atlas** or **Instruments** dissolves the void into it and away brings the void back (also on keyboard focus) |
| **the show door** | `nido/show/index.html` | **best to date** — `742f06a` (vertical deck + sky), working branch | **the vertical deck**: all six pages sit in one column (`#deck > .page` ×6, one `.root` each, rendered once at boot — `render(n)` fills, `beat(n)` moves). `beat(n)` translates the track `translate3d(0,-(n-1)*100vh,0)` over `.62s cubic-bezier(.22,.61,.36,1)`, sets `#stepNo`, `?p=N`, and the fixed `.top`. Triggers: wheel (40px gather, 800ms lock) and ↑ / ↓ (ignored while typing or with the sheet open). **Page 1 is untouched and is the baseline**: geometry measured identical to the pre-deck build — *Perfect.* 212,98 · *Welcome home.* 229,254 · *You've arrived.* 246,324 at 1200×760. *.page* reproduces the old body box: `padding: calc(clamp(20px,5vw,64px) + clamp(24px,5vh,56px)) clamp(20px,5vw,64px) clamp(20px,5vw,64px)`, flex column, `align-items:center`. **Page 1 runs, not the page**: a run token `p1run` — leaving page 1 kills its timers (`alive()` guards every step), returning re-renders page 1 and the arrival starts over. **One ripple only.** The ripple fires only while page 1 is on screen (`step !== 1` → nothing). Fade-out after it: *You've arrived.* (with the ripple's fade, 1300ms) → *Welcome home.* (1600) → *Perfect.* (1900) → page number `.top` (2100), all `.7s ease`. No second ripple. **The sky** (`#bg .sky`, fixed behind, pointer-events none, 350vh): clear behind page 1 (page 1 keeps its own black + glow), then `linear-gradient(180deg, rgba(0,0,0,0) 0vh, rgba(0,0,0,0) 26vh, #000 52vh, #04080b 110vh, #0f1620 196vh, #080c11 250vh, #080c11 350vh)` — **do not flatten this to an even ramp, he reverted that**. It moves at **half the pages' speed**: `translate3d(0,-(n-1)*50vh,0)`. The last viewport is `#bg .lp`: a copy of the Living Atlas `#paper` — `#080c11`, the dark `--paper-bg` radials + `linear-gradient(180deg,#080c11,#0f1620 46%,#080c11)`, `scale(1.24)`, the five blurred `screen` washes (`#0a2b34 #e7c86a #0d3550 #c2a06a #7fb3a3`, opacity .16, blur 90px), grain `.055`. Gone: the *you know the drill* / *scroll on* lines, the second ripple, the `← the void` link, both vertical texts, the chips row. Do not touch `nido/know/` on this branch |
| **the old atlas address** | `nido/atlas/index.html` | forwarder | six lines: `location.replace("../../Atlas_Map.html" + search + hash)`, so `?at=` and `#` survive. The 5.828 copy is retired |
| stylesheet | `nido/door.css` | `?v=73` | doors, chips, place marks, contact sheet, and the 3D hinge |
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

**Still open:** entry-point font choice for the landing, Vercel project + KV attach (`POOL_TOKEN`), deploy of `site/` to iamnido.love.
