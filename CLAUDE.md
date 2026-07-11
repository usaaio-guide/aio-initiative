# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

USAAIO Guide: a content-first, dependency-free static site for USA AI Olympiad prep, structured like USACO Guide / USAMO Guide. No framework, no bundler, no build step — plain HTML pages loading plain browser-global scripts via `<script src>` tags.

## Commands

```bash
npm run dev       # serve on http://127.0.0.1:4173 via python3 -m http.server (alias: npm run serve)
npm run validate  # run scripts/validate-content.mjs (alias: npm run check)
```

There is no install step, no bundler, and no test suite beyond `validate-content.mjs`. You can also just open `index.html` directly in a browser, but route-relative links work more reliably through the local server.

Always run `npm run validate` after touching anything under `content/` — it is the only automated check in this repo and it catches the most common mistakes (mismatched IDs, missing files, orphaned references).

## Architecture

### Script loading order is load-bearing

Every route page (e.g. `index.html`, `module/index.html`, `round1/index.html`) loads the same fixed sequence of scripts, each an IIFE that attaches its exports to `window`:

```
content/ordering.js   -> window.USAAIO_ORDERING
content/catalog.js    -> window.USAAIO_CONTENT
content/lessons.js    -> window.USAAIO_LESSONS
content/problems.js   -> window.USAAIO_PROBLEMS
src/data/site-data.js -> window.USAAIO_SITE_DATA
src/lib/progress.js   -> window.USAAIO_PROGRESS
src/components/renderers.js -> window.USAAIO_RENDERERS
src/app.js            -> reads all of the above, drives the page
```

There is no module system — later scripts depend on globals set by earlier ones, so this order must be preserved on every page. `src/app.js` is a single large IIFE that queries `document.body.dataset` (`page`, `root`, `section`) to decide what to render and wires up one delegated `click`/`change`/`submit` listener for the whole app rather than per-element handlers.

All `<script>`/`<link>` tags across every HTML page share one cache-busting query string (currently `?v=20260711-design-sys`). When editing any JS/CSS asset, bump this string consistently across **all** HTML files (all files under the route folders plus `index.html`), or browsers/CDNs may serve stale cached versions.

### Route pages, not client-side routing

Each top-level folder (`dashboard/`, `roadmap/`, `round1/`, `round2/`, `camp/`, `advanced/`, `module/`, `problems/`, `contests/`, `resources/`, `search/`, `settings/`, `login/`, `contact/`) is a real folder with its own `index.html`. Pages differentiate behavior purely through `<body data-page="..." data-root="..." data-section="...">`:
- `data-page` selects which `render*` functions in `app.js` are relevant (e.g. `"module"`, `"section"`, `"dashboard"`).
- `data-root` is the relative path back to the repo root (`""` at top level, `"../"` one level down) used to build links.
- `data-section` (on `round1/`, `round2/`, `camp/`, `advanced/`) tells `app.js` which entry in `ordering.sectionOrdering` to render.

When adding a new route, copy the pattern of an existing sibling page (header/nav markup, script tag block, `data-*` attributes) rather than inventing a new structure.

### Content pipeline: ordering -> catalog -> lessons -> problemBank

Four things must stay in sync for a module to work, and `validate-content.mjs` enforces all of them:

1. **`content/ordering.js`** — the source of truth for stage (Round 1/2/Camp/Advanced) -> chapter -> module ID sequence. Determines nav order, prev/next links, and section pages.
2. **`content/catalog.js`** — flat array of module metadata (`id`, `title`, `section`, `level`, `summary`, `outcomes`, `prerequisites`, `file` pointing at the `.mdx` path). Every ID here must appear exactly once in `ordering.js`.
3. **`content/1_Round_1/…`, `2_Round_2/…`, `3_Camp/…`, `4_Advanced/…` `.mdx` files** — human-readable lesson drafts with YAML frontmatter (`id`, `title`, ...). The frontmatter `id` must match the catalog `id`. Note: the live site does **not** compile/render these MDX files at runtime (no MDX compiler is wired up) — they exist as authoring drafts/reference; the reader page actually renders structured data from `content/lessons.js`.
4. **`content/lessons.js`** — structured per-module lesson content (`sections` with `title`/`body`/`keyIdeas`/`steps`/`code`) actually shown by the module reader UI and indexed by global search. Every module ID in the catalog needs a matching entry here.
5. **`content/problemBank/*.problems.json`** — optional structured practice metadata per module (`MODULE_ID` + `practice[]`), validated against `problemBank/problems.schema.json`. Separate from `content/problems.js`, which holds the local practice-problem bank and contest presets used by `problems/` and `contests/`.

To add a new module: write the `.mdx` draft (use `docs/AI_Topic_Template.md`), add an entry to `catalog.js`, add the ID to the right chapter in `ordering.js`, add a lesson entry to `lessons.js`, optionally add a `problemBank/*.problems.json` file, then run `npm run validate`.

### Client-side state (`src/lib/progress.js`)

All user progress (module/problem status, bookmarks, settings, scratchpad, contest run history, activity log) lives in `localStorage`, namespaced per signed-in local profile (`usaaio-guide-state-v2[:username]`). Auth (`usaaio-guide-auth-v1`) is a separate, browser-local, non-server "profile switcher" (plaintext password stored in localStorage) — it is not a real auth system, just a way for multiple students sharing one browser to keep separate progress. Any state mutation goes through `storage.updateState(...)` and returns a fresh normalized state object; `app.js` re-renders via `syncAppState(newState)` after every mutation rather than doing fine-grained DOM patching.

### Rendering (`src/components/renderers.js`)

Pure functions that take data + app state and return HTML strings (no templating engine, no JSX). `app.js` calls these and assigns the result to `element.innerHTML`. Always escape user/content strings with `renderers.escapeHtml(...)` when interpolating into HTML strings here.

## Content principles (from CONTRIBUTING.md)

- Write for middle and high school students; connect math, implementation, and contest explanation.
- Prefer small worked examples students can verify by hand.
- Keep unofficial guidance clearly separate from official USAAIO facts/links (rules, dates, syllabus, past problems should link to usaaio.org).
