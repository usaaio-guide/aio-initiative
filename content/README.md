# Content Structure

This folder mirrors the content-first structure used by guide projects like USACO Guide and USAMO Guide.

- `ordering.js` defines Round 1, Round 2, Camp, and Advanced stage -> chapter -> module order.
- `catalog.js` stores module metadata used by the static frontend.
- `1_Round_1`, `2_Round_2`, `3_Camp`, and `4_Advanced` contain MDX-style lesson drafts grouped by the visible competition stages.
- `problemBank` stores structured practice problem metadata.

The current site can be opened directly from `index.html`, so content is loaded through classic browser scripts rather than a build-time MDX compiler. A future Next.js, Gatsby, or Astro migration can use the same folder layout and module IDs.
