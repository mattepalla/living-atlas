# Nido / Living Atlas — state after 2026-12-14

## Live (GitHub Pages, repo `mattepalla/living-atlas`, branch `main`)

- landing ................ https://mattepalla.github.io/living-atlas/nido/
- door A ................. /nido/know/
- door B ................. /nido/show/
- atlas .................. /nido/atlas/   ← the link to send people
- resources hub .......... /living-atlas/  (light watercolour set — untouched)

Deploys are just `git add … && git commit && git push` from
`DeepSeek/outputs/site`. Pages rebuilds in ~20–30s.
Cloudroom hosting (`room-cli deploy`) is unavailable: paid plans only.

## The two doors

`know/index.html` — "I know what I'm looking for": Book a session · Nido de
Dragón — the room · The Living Atlas · Continue (only if `nido.last` exists) ·
None of these. Panels open inline; nothing is a dead end.

`show/index.html` — "Show me around first", six beats:
1. *the void* + `01 / 06` fade in, then **Perfect.** types itself with the typo
   (`Perfetc` → rub back to `Perfe` → `Perfect.`), the r/f gap is applied from
   the first keystroke; then *Welcome traveller.* fades.
2. the invitation hinges down (rotateX 96°, back face hidden) and the four
   options arrive 130ms apart, single label, 11px, hard left.
3. sixty-second 4-4-4-4 ring + optional "what are you carrying" line (local only)
4. three shelves → deep links into the atlas (`?at=<title>`)
5. optional tap: curious / stuck / training
6. convergence to the same four doors. Place name fades in last.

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
