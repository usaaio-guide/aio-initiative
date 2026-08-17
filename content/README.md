# Content Structure

This folder mirrors the content-first structure used by guide projects like USACO Guide and USAMO Guide.

- `1_Round_1`, `2_Round_2`, `3_Camp`, and `4_Advanced` hold the 55 module documents in Markdown. **These are the source of truth.**
- `ordering.js`, `catalog.js`, and `lessons.js` are **generated** from those Markdown files by `npm run build:content`. Do not edit them by hand.
- `problems.js` and `theory.js` are hand-maintained: the practice bank and the written-problem bank.
- `problemBank` stores structured practice problem metadata.

## Writing a module

Each file is named `<stage>.<n>-<CODE>-<slug>.md`, where `<CODE>` is the syllabus subject code (`PY1`, `MA3`, `TF2`, ...). The slug becomes the module id on the site, so `2.8-RP2-contrastive-learning.md` is served at `/module/?id=contrastive-learning`.

Every module opens with:

```markdown
# 2.8 · RP2 — Contrastive Learning

> **Goal:** learn by comparison — InfoNCE, SimCLR, MoCo, BYOL, CLIP, and why they do not collapse.
> **Stage:** Round 2
```

The `Goal` line becomes the module summary shown on stage pages and in search.

Then exactly these ten `##` sections, in this order:

| Section | Where it ends up |
| --- | --- |
| Learning Outcomes | the catalog `outcomes` array, rendered above the lesson |
| Overview | reader section 1 |
| Prerequisites | reader section 2; its Markdown links become the catalog `prerequisites` |
| Theory | reader section 3 |
| Intuition | reader section 4 |
| From-Scratch Implementation | reader section 5 |
| Library Usage | reader section 6 |
| Worked Example | reader section 7 |
| Further Practice | reader section 8 |
| Practice Problems | reader section 9 |

Inside a section you can use paragraphs, `###`/`####` sub-headings, bullet and numbered lists, tables, blockquotes, fenced code, `$inline$` and `$$display$$` math, and `<details><summary>Answer</summary>...</details>` for hidden solutions. Each becomes one block in `lessons.js`; the reader renders blocks in order and typesets the math with KaTeX.

Links to other modules are written as ordinary relative Markdown links (`[2.7 RP1](2.7-RP1-representation-learning.md)`) and are rewritten to site routes at build time.

## Grouping

`scripts/build-content.mjs` also owns the stage -> chapter -> module grouping (`Math Foundations`, `Classical Machine Learning`, ...). Adding a module means adding its id to a chapter in that file; the build fails if a module is in no chapter, in two chapters, or in a chapter belonging to another stage.

## Workflow

```bash
npm run build:content   # Markdown -> ordering.js + catalog.js + lessons.js
npm run validate        # cross-checks catalog/ordering/lessons/problems/theory
```

The site loads content through classic browser scripts rather than a build-time MDX compiler, so `index.html` can still be opened directly. `lessons.js` is large and is only loaded by `/module` and `/search`, the two pages that read it.
