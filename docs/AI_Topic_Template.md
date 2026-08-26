# AIO Initiative Topic Template

Use this template when adding a module under `content/`.

Create two files when the module has practice material:

- A `.md` lesson in the correct stage folder, named `<stage>.<n>-<CODE>-<slug>.md`.
- A matching `.problems.json` file in `content/problemBank/` if the module needs structured practice metadata.

## Module Template

The site parses these headings by name, so use them exactly and in this order.

```markdown
# 2.8 · RP2 — Topic Title Here

> **Goal:** one sentence saying what you will be able to do. Becomes the summary.
> **Stage:** Round 2

---

## Learning Outcomes

After this module you should be able to:

1. State each outcome as a task, not a topic.

---

## Overview

What the topic is, where it sits, and why a contest cares.

## Prerequisites

- [1.5 PS1](../1_Round_1/1.5-PS1-probability.md): what you need from it.

## Theory

Definitions, derivations, proofs. Use `### 1. Sub-topic` headings. Inline math
is `$...$`; display math is a `$$...$$` block.

## Intuition

The picture behind the algebra.

## From-Scratch Implementation

NumPy, no library shortcuts.

## Library Usage

The idiomatic scikit-learn / PyTorch version.

## Worked Example

Small numbers, carried through by hand.

## Further Practice

Extensions worth attempting.

## Practice Problems

**Problem 1 (topic).**
The question.

<details><summary>Answer</summary>

The full solution.
</details>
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

- Keep module IDs lowercase and hyphenated; the id is the slug part of the filename.
- Add the module id to a chapter in the `CHAPTERS` table in `scripts/build-content.mjs`.
- Never hand-edit `content/ordering.js`, `content/catalog.js`, or `content/lessons.js` — they are generated.
- Run `npm run build:content && npm run validate` before submitting changes.
