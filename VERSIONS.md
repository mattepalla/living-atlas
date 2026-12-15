# Living Atlas / Nido — versions, all tied, all current

**State: the best version to date — good, latest, all tied.** 15 December 2026. Every page points at the newest
build of everything else; nothing points at a retired copy.

| what | where | version | notes |
|---|---|---|---|
| **the map / Living Atlas** | `Atlas_Map.html` | **6.300** | newest. `window.__v`, `<title>`, corner badge `atlas 6.300 · the kit`. Kit, one door `reindex()`, per-rule undo, zoom speed, breath 0.10. Reads `?at=<title>` and `#<node id>`. The ten outer-ring instrument-page links are sibling paths (`Five_Element_Wheel.html`, not `../../…`) and open in the same tab |
| the map's note | `INSTRUMENTS.md` | for 6.300 | what the kit does, what is derived, the frame rules |
| **instrument pages** | `Living_Atlas.html` (also `Living_Atlas_Deck.html`, `Living_Atlas_Home.html`) | deck **v1** | ten pages in one sliding deck, commit `e23c8b8`. Built from `living-atlas/pages/*.html` + `assets/living-atlas.css` by `perl build.pl && python3 deck.py`. Note: `DECK.md` |
| **the landing** | `nido/index.html` | current (`89a4060`) | both doors at the end of the scroll: `#know-text` (*i Know What i'M lookiNg foR* → `./know/`) and `#show-text` (*sHow Me ArouNd FiRsT* → `./show/`). Both must exist or the film's script early-returns. The film holds its last frame on a door click, zooms into the crown of her head (alpha-mask of the frame, aim 15% down the head band → ~50.9% × 60.6%), a black veil carries it into the next page's black, jump at 490 ms. Known Brave-only artifact: Chromium can bleed the film's first frame for a moment before the jump. Safari is clean. This is the finished animation build: every Brave workaround tried after it (img still, display:none, full-screen iframe, destroying the films) was worse and is reverted. Do NOT destroy the video elements (that killed the film for the whole session) |
| **the i-know door** | `nido/know/index.html` | **b65** (`9a77bf5`) | *Perfect.* types → *Welcome traveller.* → line hinges over → four chips (Living Atlas, Nido de Dragón, Instruments, Contact) → vertical place mark + contact sheet. Page count and `b65` marker removed. `WALK_ON = false`: page 1 stands alone, pages 2–6 stay in the file. Four chips: Living Atlas, Nido de Dragón, Instruments, Contact. The full stop after *Perfect* is Burgundia's dot, 20% smaller, 6px off the t; the r–f gap is `.068em + 3px`; vertical Nido 10px down and address 10px lower, both 18px right with the rest of the block under *Welcome traveller.* (which sits 9px right; the block 18px right; options arrive 1120ms after the swing starts). Living Atlas → 6.300 map, Instruments → the deck |
| **the show door** | `nido/show/index.html` | **f1587f6** | six panels, one vertical deck. `WALK_ON = false`: panel 1 stands alone, panels 2–6 stay in the file. Chips → 6.300 map, the deck, starter pages |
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
