# The instrument index — map v6.300

## What 6.300 adds over 6.211

- **size, one true scale** — `r = 30 · (w / wmax)^0.62`; no shrinking for room,
  overlap allowed, nothing moved; initials only once a circle is 8.5 px on screen
- **paths light up** — `emphasis(n)` reaches the instrument pages a topic leads
  to through its tools; the three index pages stay out of the ripple
- **ties are policy, not code** — every instrument answers its own tool and not
  the Esoteric Sciences shelf; cut and pair, editable, re-derived on load
- **one door** — `persist()` → `reindex()`; add, remove, rename, connect, cut,
  reparent, rename-a-page, all translate with nothing hand-maintained
- **the kit** — thirteen sections: size rule, ties, hierarchy, colour & light,
  fields/links/tabs, place & pin, make a node, other names, depth, zoom speed,
  arrangements + export diff, animation, plus per-rule **↶ / ↷**
- **pictures from a file** — shrunk to 224 px, kept as a data URL
- **breath** — the pulse of the circles deepened from 7 % to 10 % (`const BREATH`)
- **zoom speed** — one number for how hard the wheel bites (`0.0022` was the
  old feel), applied live and saved with the layout
- **the frame** — five-digit dev code `61320`; locking shuts the bar and its
  panels; the documents pill clears the bar; motion sits above zoom
- **one fixed corner stack** — bottom-left, always: the hint line, then the
  version badge `atlas 6.300 · the kit`, then the code field, then the bar, then
  whatever floats above the bar. The code field stays open or shut; each piece
  is placed from the one below it in `fitDev()`, so nothing can land on anything

`Atlas_Map.html`, version `6.300`. Commits `f7c4075` (the side tabs),
`3830d97` (pages stop ringing their neighbours), `afdc7b9` (no self edges,
the libraries reach every modality), `01f7b78` (the chart and tarot bridge),
`779ecd6` (the tree).

`https://mattepalla.github.io/living-atlas/Atlas_Map.html`

## What this version is

The ten library pages stopped being somewhere you leave to. They are now part
of the map: each one has a side tab of its own, and the map shows what a page
serves and what points at it.

Ten `kind:'page'` nodes, one per library page:

```
page.Wheel_Of_Life_Assessment      page.NSD_Tool_Flows
page.VAKAd_Representational_Test   page.Living_Atlas_Workbench
page.Five_Element_Wheel            page.Huna_TCM_Hermetic
page.Sidereal_Birth_Chart          page.Living_Atlas
page.NSD_Numerology_Tool           page.Tarot_Major_Arcana
```

## The rules that make it read

**A page selects, it does not navigate.** `pick()` used to open the page and
throw the map away. Now it just selects: the way in is a button in the tab,
`open the page ↗`. Hovering a page node says *Instrument Page*, not the page's
own title, so the label never pretends to be a destination.

**A page is not a topic.** Red ripples mean *this topic answers to that page*.
Ringing for both directions of one tie made two neighbours look like one click,
so the ripple loop is skipped when the selected node is itself a page. A page's
ties are written in its tab instead.

**Nothing connects to itself.** Two self edges survived an earlier pass —
`page.NSD_Numerology_Tool` and `page.Tarot_Major_Arcana` each pointed at
themselves, which is why numerology rang its own node. There are no self edges
now, and the data should never grow one.

## Size, one true scale

`r = RMAX · (w / WMAX)^0.62`, with `w = 1 + descendants + ties` and `RMAX = 30`.
The heaviest node (NLP, w 50) takes the largest circle there is room for; NSD
26.9, Quantum Energetics 21.4, Atlas home 20, Hypnosis and Positive Psychology
19, Psychophysics 18, flows and workbench 16.5, the other modalities ~15, the
145 tools 4–6. Nothing is shrunk to make room: overlap is allowed and no node
has been moved. Initials arrive on screen at 8.5 px radius, so the wide view
stays quiet and the lettering comes in with the zoom. `EXP`, `RMAX` and
`MAXZ = ZFIT * 8` are the three numbers that tune it.
## One door: every edit is translated

`reindex()` is the only place derived state is built, and `persist()` calls it —
and every edit already calls `persist()`. So there is nothing manual about
keeping the map consistent: change `G` and the rest follows.

| input | what follows by itself |
|---|---|
| add a node | `byId`, `kids`, its default position, its text record, `pageKey`, its radius, and its derived ties |
| remove a node | edges to it are swept, multi-selection cleared, focus cleared, every radius recomputed |
| rename | the title everywhere, plus the node's own written page (it is keyed by `pageKey`, not by the name) |
| connect / cut | weights, radii, the tree, the panel's "it serves / pointing here", the ripple |
| move a subtree | positions, `ORIG`, the reset |

Cutting a tie that `autoLink()` derives sticks, because `reindex()` hands
`autoLink()` the `dirty.__edges.minus` list when it re-derives.

The two id maps are kept in step deliberately: `byIdGlobal` is the Map the
panels read, and the arrange block keeps a plain copy — both are rebuilt in
`reindex()`. Sizing is `sizeNodes()`, callable on its own.

Verified in the browser: adding a modality wired three ties and gave it r 6.27;
one more tie took it to 7.20; a child made the parent grow; removing it all left
237 edges, no dangling ties, and the radii back where they started.


## The tab, in order

For a `kind:'page'` node, the early-return branch at the top of `renderSide()`
— above the `NODE_PAGE` shortcut — draws:

1. `instrument page` kicker, then the title
2. the first sentence of the page, cut at 150 characters
3. `open the page ↗`
4. the tree: what it leads to, what feeds it
5. `the ten instruments`, the other nine, always all nine

## The tree

One function, `treeConnections(n)`, used by both the node page and the
instrument tab. It renders:

- the parent, then the whole subtree as `├─` / `└─` / `│` guides, down to the
  leaves (depth capped at five, cycle-safe)
- `leads to →` and `fed by ←`, one per line, every tie

No caps, no counters. An earlier version cut every list at twelve and printed
`+N more`; that is gone, and it should not come back. The tree is the point.

## Who connects to what — derived, not typed

Ten pages, sixteen modalities, 145 tools, one container. 237 edges, none of
them self edges. The library ties are **not stored**: `autoLink()` runs on every
load, right after `const G`, so a node added tomorrow arrives connected.

```
page.Living_Atlas            → every other page + every modality
page.NSD_Tool_Flows          → every modality + Workbench
page.Living_Atlas_Workbench  → every modality
page.Sidereal_Birth_Chart    ⇄ page.Tarot_Major_Arcana, and the home page
```

`autoLink()` also strips, every load: any edge pointing at itself, and the
direct tie between the **Esoteric Sciences shelf** and each of its three
instruments — Tarot, Birth chart, Numerology.

Instead, every instrument answers **its own tool**:

```
page.Tarot_Major_Arcana    ↔ mod.esoteric.tool.0   (Tarot)
page.Sidereal_Birth_Chart  ↔ mod.esoteric.tool.2   (Sidereal Astrology)
page.NSD_Numerology_Tool   ↔ mod.esoteric.tool.1   (Numerology)
page.Sidereal_Birth_Chart  ⇄ page.Tarot_Major_Arcana
```

Those are the `cut` and `pair` lists of `window.__tieRules`, and they are
editable from the dev bar (`⇄ ties`), so the map's policy is data, not code.

Sizes are derived the same way, at load, from the live `G` — nothing to
recalculate when the map grows.

## Paths light up, not just neighbours

`emphasis(n)` drives both the dimming and the red ripple. It takes the node,
everything it touches, and then every **instrument page** those neighbours lead
to. That is why clicking Esoteric Sciences lights all three instruments: the
shelf only touches their tools, but the path runs through. Paths stop at an
instrument — they do not run on — and the three index pages (home, flows,
workbench) are never lit, because they answer everything and would say nothing.

## The toolkit — `⚒ kit`

One foldable panel in the dev bar. Every section collapses, any section can be
starred (`★`) to sit at the top, and both states are saved with the layout.

| section | what it does |
|---|---|
| size rule | `r = rm · (w / wmax)^e` — one number, the whole map |
| ties | the cut and pair lists, removable, two pickers |
| hierarchy | up a level · take the one before as a child · earlier / later among siblings |
| colour & light | colour and luminosity for one node, a multi-selection, or every node of its kind |
| fields, links, tabs | link, picture (a URL **or a file from the machine**, shrunk to 224 px and kept as a data URL), tab text |
| place & pin | exact x / y, and a pin so dragging cannot move a node |
| make a node | name, kind, made inside the selection |
| other names | extra search words that are not in the name |
| depth | show N levels below the selection, 0 for all |
| arrangements | save the whole layout under a name, load it, delete it; export only the diff |
| animation | every change rings the node it touched |

Each section carries its own **↶ / ↷**. A rule remembers only its own moves, so
undoing a colour leaves the move where it is, and undoing a move leaves the
colour alone; hierarchy and node creation are remembered whole, including the
order of the tree. Twelve steps per rule, in memory.

Everything is derived and saved: `__look` `__links` `__imgs` `__alias` `__lock`
`__depth` `__size` `__ties` `__tabs` `__kit` `__dups` `__edges`.

Still missing, honestly:

- pictures are a URL — there is no upload
- multi-selection is made by ⌘-clicking in pair mode, and applies to ties and colour
- per-rule undo covers the kit's own actions, not the hand drags (those keep the
  one-step global undo)
- a tab's text is undone with the whole fields section, not on its own

## The bridge
## The bridge
## The bridge

Written on both pages, in prose, cross-linked:

- `Sidereal_Birth_Chart.html` — *The chart and the cards*: twenty-two trumps is
  not a coincidence of history, ten planets and twelve signs are exactly
  twenty-two, and the Golden Dawn wrote that correspondence in deliberately.
  The chart holds the planetary half still; a draw answers the moment.
- `Tarot_Major_Arcana.html` — *The cards and the chart*: a reading has no floor
  of its own. The same twenty-two symbols, fixed at birth instead of dealt
  across a table. Read the figure first and the draw has somewhere to land.

The tarot page carries both decks: Rider–Waite 1909 (Pamela Colman Smith) and
Tarot de Marseille 1760 (Ben-Dov's restoration).

## Working on it

`Atlas_Map.html` is hand-edited and huge — never read it whole, use `grep -n`
and `sed -n`. `const G` is one JSON line at the top; parse it, edit the object,
write it back with `json.dumps(…, ensure_ascii=True, separators=(',',':'))`,
then check the whole script parses with `jsc` before committing.

The ten pages are generated: `pages/*.html` + `assets/living-atlas.css` →
`perl build.pl` → `python3 deck.py`. Never edit the built page HTML. Copy the
built files to `site/`, then commit.

Pages cache ~10 minutes on Pages. Verify with `?q=$RANDOM` and reload with ⌘⇧R.
