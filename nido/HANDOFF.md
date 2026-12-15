# Nido / Living Atlas — state after 2026-12-14

## Live (GitHub Pages, repo `mattepalla/living-atlas`, branch `main`)

- landing ................ https://mattepalla.github.io/living-atlas/nido/
- door A, i know ......... /nido/know/      the b65 arrival
- door B, show me ........ /nido/show/      the six-panel deck
- atlas .................. /nido/atlas/     forwarder → ../../Atlas_Map.html (keeps ?at= and #hash)
- the Living Atlas ....... /Atlas_Map.html  **6.300**, the newest map and node pages
- instrument pages ....... /Living_Atlas.html  the ten-page deck (v1, `e23c8b8`)
- resources hub .......... /living-atlas/   (light watercolour set — untouched)

## Which version is where (tied, 15 Dec 2026)

The two doors open different animals, on purpose:

| door | page | what it is |
|---|---|---|
| i Know What i'M lookiNg foR | `nido/know/index.html` | **b65** (`9a77bf5`): *Perfect.* types itself, *Welcome
traveller.*, the line hinges over on its base (`scaleY(-1)`, `.flip.go` in `door.css`), the chips drop in,
vertical **Nido de Dragón** + address settle last, contact sheet + web3forms underneath |
| sHow Me ArouNd FiRsT | `nido/show/index.html` | **f1587f6**: six panels, one vertical deck — arrival, ripple,
scan, shelves, nodes, the way out |

Both doors live in the landing markup at the end of the scroll (`#know-text`, `#show-text`). The film needs
**both** elements to exist or its `DOMContentLoaded` handler returns early and the landing is dead — that is
exactly what happened when `#show-text` was deleted; it is back.

Everything the doors point at is the newest build:

- **Living Atlas** → `../../Atlas_Map.html` — map **6.300** (kit, one door `reindex()`, per-rule undo, zoom
  speed, breath 0.10, badge `atlas 6.300 · the kit`). It reads `?at=<node title>` and `#<node id>`.
- **Instruments / the pages** → `../../Living_Atlas.html` — the deck of the ten instrument pages, source of
  truth `living-atlas/pages/*.html` + `assets/living-atlas.css`, built by `perl build.pl && python3 deck.py`.
- **/nido/atlas/** — no longer a 5.828 copy. It is a six-line forwarder to `../../Atlas_Map.html`, carrying
  `?at=` and the hash, so old links and the starter cards still land on the right node.
  (`atlas_v5.828.html` is the last of the old atlas; it is not linked any more.)
- The three starter cards on beat 4 still call `at(<title>)` → `Atlas_Map.html?at=<title>`.

Rebuild order: page/CSS edits → `perl build.pl && python3 deck.py`, copy built pages into `site/`, then
`git add && git commit && git push`. Pages serves the new copy in ~30–50 s and caches HTML ~10 min, so
verify with `?q=$RANDOM` and a ⌘⇧R.

Deploys are just `git add … && git commit && git push` from
`DeepSeek/outputs/site`. Pages rebuilds in ~20–30s.
Cloudroom hosting (`room-cli deploy`) is unavailable: paid plans only.

## The two doors

`know/index.html` — **b65**, the arrival page: *Perfect.* → *Welcome traveller.* →
the line hinges over → the chips (Living Atlas, Nido de Dragón, Instruments,
Show me around first, Contact), vertical place mark last, contact sheet under it.

`show/index.html` — the tour as a vertical deck: arrival → atlas intro → breath →
three shelves → which sounds like you → closing, with the four chips repeated at
the end.

## Facts block (fill when real)

At the top of both doors and the show script:

```js
const NIDO = { book: "", place: "", contact: "" };
```

Empty values degrade to honest copy ("the diary is still being wired").
Nido de Dragón = the physical space, not built yet, **Cerro Brujo, Bocas del
Toro, Panamá**. The atlas is the work, not the building.

## Atlas chrome

`nido/atlas/index.html` is atlas 5.828 + a door layer script:
- `nido.last` saved on every page open
- `?at=<Node title>` opens that page on arrival
- two pills top right: `nido` (→ `../`) then `resources ↗` (→ `../../`)

## Two looks, one commit apart

- **current** (`2440594`, and `b4c2038`): dark series — `#0b1016` ground,
  gold `#e7c86a` monospace, cards with gold left border. Modelled on the
  `DeepSeek/outputs/nighShift/*.html` pages.
- **previous** (`2d73e8b`): black ground, Open Sans display word in white,
  Burgundia options, pulsing gradient.

Switch with `git checkout <sha> -- nido/door.css nido/show/index.html nido/know/index.html`
then commit and push.

## Open items

- booking URL, room page, contact — for `NIDO`
- city + one sentence for what Nido is (the copy currently works without it)
- whether the resource hub should also move onto the dark palette
- `atlas_v5.828.html` is the canonical build; `nido/atlas/index.html` is a copy
  with the door layer. Re-copy it after any new atlas build.
