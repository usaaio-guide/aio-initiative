# USAAIO Guide Topic Template

Use this template when adding a module under `content/`.

Create two files when the module has practice material:

- An `.mdx` lesson in the correct section folder.
- A matching `.problems.json` file in `content/problemBank/` if the module needs structured practice metadata.

## MDX Module Template

```mdx
---
id: module-id-here
title: Topic Title Here
author: Your Name
description: One sentence summary for SEO and previews.
prerequisites: ["optional-prereq-id"]
---

## Why This Module Matters

Start with a concrete contest or modeling reason the topic matters.

## Core Definitions

Introduce only the notation students need for the examples.

## Worked Example

Use a small example that can be checked by hand before using a library.

## Implementation Pattern

Show the notebook or Python pattern students should reuse.

## Practice Problems

Add official links or custom drills in a matching problem-bank JSON file.
```

## Problem Bank Template

```json
{
  "MODULE_ID": "module-id-here",
  "practice": [
    {
      "uniqueId": "source-topic-number",
      "name": "Problem Name",
      "url": "https://example.com",
      "source": "USAAIO",
      "difficulty": "Normal",
      "isStarred": false,
      "tags": ["Topic", "Skill"],
      "solutionMetadata": {
        "kind": "external"
      }
    }
  ]
}
```

## Style Rules

- Keep module IDs lowercase and hyphenated.
- The MDX frontmatter `id` must match the catalog ID.
- Add the module ID to `content/ordering.js`.
- Add metadata to `content/catalog.js`.
- Run `npm run validate` before submitting changes.
