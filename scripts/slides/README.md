# Module slide decks

One 16:9 PDF deck per module, in the CP Initiative template.

```bash
npm run build:slides                 # all 55 modules -> slides/
python3 scripts/slides/build_slides.py clustering   # just one
```

`slides/` is gitignored: the decks are build output and regenerate from
`content/lessons.js`, the same file the site reader uses, so a deck cannot
drift from the module it is made of.

## Requirements

The figure pipeline's virtualenv already covers it:

```bash
python3 -m venv .venv && ./.venv/bin/pip install -r scripts/figures/requirements.txt
./.venv/bin/pip install pymupdf
```

## Where the template came from

Every constant in `template.py` was measured out of the reference deck
(`2. Sorting with Custom Comparators.pdf`) with PyMuPDF rather than estimated:

| | |
| --- | --- |
| Page | 720x405pt (10 x 5.625in, 16:9) |
| Purple | `#5b21b6` — 12.9pt top bar, 554.7x162.2 cover band |
| Blue dots | `#2563eb`, 10pt, 18pt pitch, stepped 4-3-2-1 from (646.5, 23.1) |
| Cover panel | `#dbeafe`, 447.1x405 |
| Cover title | Roboto Bold 33pt white at x=61 |
| Heading | Roboto Bold 28pt `#18181b` at (34.1, 53.7) |
| Body | Roboto Regular 18pt `#374151`, 24.7pt line pitch |
| Code | Roboto Mono 16pt on `#f9fafb`; keywords `#3f51b5`, types `#9c27b0` |
| Logo | 47pt on the cover, 27.4pt on content slides |

The Roboto and Roboto Mono TTFs live in `assets/slide-fonts/` so the type
matches instead of being substituted.

## What ends up on a slide

Modules are long-form prose and a deck is not, so `condense()` keeps the
framing paragraphs of each topic plus one list, one equation, one figure and
one code listing, capped at `SLIDE_BUDGET` slides. Without it a module like
reinforcement-learning runs to 277 slides.

Maths is rendered through matplotlib's mathtext and placed as an image, inline
and display. An earlier attempt converted LaTeX to Unicode and produced
nonsense — `\left` collided with the `\le` rule and rendered as "≤ft" — so that
path survives only as a fallback when mathtext rejects a string.
