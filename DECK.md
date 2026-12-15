# The Living Atlas deck — v1

Commit `e23c8b8`, 15 December 2026. This is the version that works: fast, all ten
pages live, original order restored.

`https://mattepalla.github.io/living-atlas/Living_Atlas.html`

## What it is

Ten pages of the atlas, bound into one surface that slides sideways, so a page
change feels like travel over the ground rather than a reload.

```
#paper .ground      the gradient (one layer, never rebuilt)
#paper .wash ×5     the colour blobs: drift 150px sideways per move,
                    and breathe ±80px with the scroll (11% of scrollY)
#decknav            one fixed tab row, shared by the whole deck
#deck > .slide      ten full-width slides, each holding one <iframe>
```

## Why frames

The first version put all ten page bodies in one document. That failed for a
reason worth remembering: the pages share element ids (`#tab-wheel`, `#table`,
`#matrix`) and the same inline scripts, so each page's JS bound itself to
another page's nodes. Widgets built into the wrong document, or not at all.

Each slide is now a real page in its own `<iframe src="FILE?deck=1">`:

- `?deck=1` sets `html.deck`, which hides that page's own `#paper`, its own
  `.topnav`, and stands `motion.js` down — the deck owns all three.
- The framed body is `background: transparent`, so the deck's ground shows
  through and the sheet stays continuous under the moving pages.

## Why it is fast

Only the page you are on and its two neighbours are mounted. Anything further
than one slide away is destroyed (`trim()`), and a frame is created the first
time you visit its slide (`mount()`). Ten live documents is what made it crawl.

The hub is its own file, `Living_Atlas_Home.html`. It must be: the deck replaces
`Living_Atlas.html`, so pointing slide 0 at `Living_Atlas.html` made the deck
frame itself, recursively — that was the home crash.

## The numbers

| | |
|---|---|
| slide travel | 0.62 s, `cubic-bezier(.22,.61,.36,1)` |
| ground drift | 150 px against the travel, settles back over 0.52 s |
| scroll drift | 11% of scrollY, clamped ±80 px |
| deck size | 46 KB (frames load on demand) |

## Rebuilding

Never edit `Living_Atlas.html` — it is generated.

```sh
cd DeepSeek/outputs/living-atlas
perl build.pl          # pages/*.html + assets/ -> ../*.html
python3 deck.py        # ../*.html -> Living_Atlas.html + Living_Atlas_Deck.html
                       # (also saves the built hub as Living_Atlas_Home.html)
```

`deck.py` refuses to run on a file that is already a deck, so `build.pl` must
come first. Then copy the changed pages into `site/` and push; GitHub Pages
takes ~40 s and caches the HTML for ten minutes, so test with `⌘⇧R`.

## Details that are easy to break again

- The sheet markup for `#paper` is one line; `deck.py` takes that whole line and
  asserts the divs balance. A lazy regex here once ate a `</div>` and nested the
  entire deck inside `#paper` — which is `pointer-events:none` and `position:fixed`,
  so nothing scrolled and nothing could be clicked.
- `#paper .wash` may only set `position`. An `id + class` rule that also set
  blend, opacity or blur outranks the theme's `.wash` and turned the colour
  blobs into a darkening filter — that was the "lost gradient".
- `?at=<slug>` deep-links a slide; the slugs are in `ORDER` at the top of `deck.py`.
