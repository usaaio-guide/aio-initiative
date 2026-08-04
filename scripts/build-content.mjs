/**
 * Builds content/catalog.js, content/ordering.js and content/lessons.js from the
 * Markdown module set under content/{1_Round_1,2_Round_2,3_Camp,4_Advanced}.
 *
 * The Markdown files are the source of truth. Every module follows the same
 * ten-section shape (see content/README.md), so the parser can be strict: it
 * throws rather than guessing when a file does not match.
 *
 * Run with `npm run build:content`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/* ------------------------------- stage setup ------------------------------ */

const STAGES = [
  {
    id: "round1",
    label: "Round 1",
    dir: "content/1_Round_1",
    route: "round1/",
    level: "Core",
    seoTitle: "Round 1 for USA AI Olympiad",
    description:
      "Python and the maths behind it, then the classical models Round 1 keeps coming back to.",
  },
  {
    id: "round2",
    label: "Round 2",
    dir: "content/2_Round_2",
    route: "round2/",
    level: "Core",
    seoTitle: "Round 2 for USAAIO",
    description:
      "Decompositions and optimization, honest evaluation, and the first attention and representation-learning machinery.",
  },
  {
    id: "camp",
    label: "Camp",
    dir: "content/3_Camp",
    route: "camp/",
    level: "Advanced",
    seoTitle: "USAAIO Camp Preparation",
    description:
      "Language models, full transformer architectures, information theory, and the generative families built on top of them.",
  },
  {
    id: "advanced",
    label: "Advanced",
    dir: "content/4_Advanced",
    route: "advanced/",
    level: "Advanced",
    seoTitle: "Advanced USAAIO Topics",
    description:
      "Why learning generalizes at all, plus the frontier architectures: efficient attention, multimodal models, graphs, and RL.",
  },
];

// Chapters group the modules of a stage by topic rather than by file number, so
// a stage page reads as "Math Foundations, Classical Machine Learning, ..."
// instead of a flat list. Every module id must appear in exactly one chapter of
// its own stage (checked below).
const CHAPTERS = {
  round1: [
    {
      name: "Programming and Tooling",
      description: "Vectorized Python, the data stack, and enough PyTorch to build on.",
      items: ["programming-essentials", "data-handling-visualization", "pytorch-essentials"],
    },
    {
      name: "Linear Algebra",
      description: "Vectors and the geometry of a matrix, up to eigenvalues and the spectral theorem.",
      items: ["vectors-norms-projection", "matrices-eigenvalues"],
    },
    {
      name: "Calculus",
      description: "Derivatives, the chain rule, and differentiating the matrix expressions a loss is written in.",
      items: ["calculus-for-learning", "matrix-calculus"],
    },
    {
      name: "Probability and Statistics",
      description: "Random variables and expectation, then estimating a quantity and saying how sure you are.",
      items: ["probability", "statistics-sampling"],
    },
    {
      name: "Supervised Learning",
      description: "Features, and the labelled-data models you can derive by hand — one algorithm at a time.",
      items: [
        "data-processing-features",
        "linear-regression",
        "logistic-regression",
        "k-nearest-neighbours",
        "bias-variance-and-model-selection",
        "support-vector-machines",
        "kernel-methods",
        "decision-trees",
        "ensemble-methods",
      ],
    },
    {
      name: "Unsupervised Learning",
      description: "Four ways to find structure without labels, and how their assumptions differ.",
      items: [
        "k-means-clustering",
        "gaussian-mixture-models",
        "hierarchical-clustering",
        "density-based-clustering",
      ],
    },
    {
      name: "Neural Networks",
      description: "From one perceptron to a trained convolutional network, with the training machinery between.",
      items: [
        "neural-networks",
        "optimizers",
        "learning-rate-schedules",
        "regularization",
        "normalization",
        "convolutional-neural-networks",
      ],
    },
  ],
  round2: [
    {
      name: "Matrix Decompositions",
      description: "The SVD, and what a matrix's norms say about the numerical trouble it will cause.",
      items: ["singular-value-decomposition", "matrix-norms-and-conditioning"],
    },
    {
      name: "Optimization Theory",
      description: "Convergence when the problem is convex, and what changes when it is neither convex nor exact.",
      items: ["convex-optimization", "stochastic-and-nonconvex-optimization"],
    },
    {
      name: "Dimensionality Reduction",
      description: "Compressing features linearly, then in a kernel space, then on a curved manifold.",
      items: ["principal-component-analysis", "kernel-pca", "manifold-learning-and-t-sne"],
    },
    {
      name: "Model Evaluation",
      description: "Grading a classifier, then asking whether its probabilities mean anything.",
      items: ["classification-metrics", "calibration-and-regression-metrics"],
    },
    {
      name: "Computer Vision Tasks",
      description: "Finding objects, labelling pixels, and locating parts — with the metrics that grade each.",
      items: ["object-detection", "semantic-segmentation", "keypoint-estimation"],
    },
    {
      name: "Attention",
      description: "Scaled dot-product attention, and the transformer block assembled around it.",
      items: ["attention-mechanisms", "transformer-block"],
    },
    {
      name: "Representation Learning",
      description: "Learning useful features without labels — by reconstruction, by transfer, and by comparison.",
      items: [
        "autoencoders",
        "variational-autoencoders",
        "word-embeddings",
        "transfer-learning",
        "self-supervised-learning",
        "contrastive-learning",
        "non-contrastive-methods",
      ],
    },
  ],
  camp: [
    {
      name: "Language Modelling",
      description: "Turning text into tokens, then predicting the next one and choosing what to emit.",
      items: ["tokenization", "language-modelling-and-decoding"],
    },
    {
      name: "Recurrent Models",
      description: "The sequential architectures transformers replaced, and the attention that grew out of them.",
      items: ["recurrent-neural-networks", "lstm-and-gru", "sequence-to-sequence-attention"],
    },
    {
      name: "Pretraining and Adaptation",
      description: "What a large model is trained on, how it is adapted, and how performance scales with compute.",
      items: ["pretraining-objectives", "fine-tuning-and-adaptation", "scaling-laws"],
    },
    {
      name: "Transformer Architectures",
      description: "Encoder, decoder, and encoder–decoder stacks, and the sparse routing layered onto them.",
      items: ["transformer-architecture-families", "mixture-of-experts"],
    },
    {
      name: "Attention at Scale",
      description: "The engineering that makes long context affordable — caching, kernels, positions, sparsity.",
      items: [
        "kv-cache-and-attention-variants",
        "flash-attention",
        "rotary-and-positional-extrapolation",
        "sparse-and-long-context-attention",
      ],
    },
    {
      name: "Information Theory",
      description: "Entropy, KL divergence, and the coding view of a loss function.",
      items: ["information-theory"],
    },
    {
      name: "Generative Models",
      description: "The families of generative model, and diffusion in the detail it now deserves.",
      items: [
        "generative-model-families",
        "generative-adversarial-networks",
        "normalizing-flows",
        "diffusion-models",
        "diffusion-sampling-and-guidance",
      ],
    },
    {
      name: "Modern Vision",
      description: "Transformers applied to images, hierarchical backbones, and vision without labels.",
      items: ["vision-transformers", "hierarchical-vision-architectures", "self-supervised-vision"],
    },
    {
      name: "Scientific Machine Learning",
      description: "Networks constrained by physics, and networks that learn an operator rather than a function.",
      items: ["physics-informed-neural-networks", "neural-operators"],
    },
  ],
  advanced: [
    {
      name: "Statistical Learning Theory",
      description: "Bounds on generalization, and why overparameterized models still work.",
      items: ["pac-learning-and-vc-dimension", "rademacher-complexity-and-generalization"],
    },
    {
      name: "Reinforcement Learning",
      description: "Learning from reward instead of labels, from MDPs up to preference optimization.",
      items: [
        "markov-decision-processes",
        "temporal-difference-learning",
        "deep-q-networks",
        "policy-gradient-methods",
        "rlhf-and-preference-optimization",
      ],
    },
    {
      name: "Efficient Attention",
      description: "Sub-quadratic alternatives to attention, and an honest account of which ones survived.",
      items: ["linear-attention", "low-rank-attention", "state-space-models"],
    },
    {
      name: "Multimodal Learning",
      description: "Putting images and text in one space, then assembling a model that reasons over both.",
      items: ["multimodal-alignment", "vision-language-models"],
    },
    {
      name: "Graph Neural Networks",
      description: "Message passing, its spectral derivation, and the theorems that bound what it can do.",
      items: [
        "message-passing-neural-networks",
        "spectral-graph-networks",
        "gnn-expressive-power-and-limits",
      ],
    },
  ],
};

// Filenames encode "<number>-<subject code>-<slug>". The slug is the module id
// except where a longer name reads better in the sidebar.
const ID_OVERRIDES = {};

/* ------------------------------ lesson shape ------------------------------ */

// The nine reader sections, in order, keyed by their Markdown "## " heading.
const LESSON_SECTIONS = [
  { heading: "Overview", id: "overview", title: "Overview" },
  { heading: "Prerequisites", id: "prerequisites", title: "Prerequisites" },
  { heading: "Theory", id: "theory", title: "Theory" },
  { heading: "Intuition", id: "intuition", title: "Intuition" },
  { heading: "From-Scratch Implementation", id: "from-scratch", title: "From-Scratch Implementation" },
  { heading: "Library Usage", id: "library", title: "Library Usage" },
  { heading: "Worked Example", id: "worked-example", title: "Worked Example" },
  { heading: "Further Practice", id: "further-practice", title: "Further Practice" },
  // "Practice Problems" is still required in the Markdown (the validator checks
  // for it), but it is deliberately not shipped to the reader: the module page
  // ends with the module's slice of content/problems.js instead.
];

/* --------------------------------- parsing -------------------------------- */

function splitByHeading(lines, level) {
  // Fence-aware: a "# comment" inside a Python block is not a heading.
  const marker = `${"#".repeat(level)} `;
  const groups = [];
  let current = null;
  let fenced = false;

  lines.forEach((line) => {
    if (line.startsWith("```")) fenced = !fenced;
    if (!fenced && line.startsWith(marker)) {
      current = { heading: line.slice(marker.length).trim(), lines: [] };
      groups.push(current);
      return;
    }
    if (current) current.lines.push(line);
    else groups.push((current = { heading: null, lines: [line] }));
  });

  return groups;
}

function isTableRow(line) {
  return line.startsWith("|") && line.endsWith("|");
}

function isTableDivider(line) {
  return isTableRow(line) && /^\|[\s:|-]+\|$/.test(line);
}

function splitTableRow(line) {
  return line
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());
}

/**
 * Turns the body of one "## " section into an ordered block list. Blocks are
 * the units the reader renders: paragraph, display math, list, table, code,
 * sub-heading, quote, or a collapsible answer.
 */
function parseBlocks(rawLines, context) {
  const lines = rawLines.map((line) => line.replace(/\s+$/, ""));
  const blocks = [];
  let index = 0;

  const flushParagraph = (buffer) => {
    if (!buffer.length) return;
    blocks.push({ p: rewriteLinks(buffer.join(" ").trim(), context) });
  };

  let paragraph = [];

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    // Blank line closes the running paragraph.
    if (!trimmed) {
      flushParagraph(paragraph);
      paragraph = [];
      index += 1;
      continue;
    }

    // Horizontal rules only separate the "## " sections, so they carry no content.
    if (/^-{3,}$/.test(trimmed)) {
      flushParagraph(paragraph);
      paragraph = [];
      index += 1;
      continue;
    }

    // Sub-headings.
    const headingMatch = trimmed.match(/^(#{3,6})\s+(.*)$/);
    if (headingMatch) {
      flushParagraph(paragraph);
      paragraph = [];
      blocks.push({
        heading: rewriteLinks(headingMatch[2].trim(), context),
        level: Math.min(headingMatch[1].length, 4),
      });
      index += 1;
      continue;
    }

    // Fenced code.
    if (trimmed.startsWith("```")) {
      flushParagraph(paragraph);
      paragraph = [];
      const language = trimmed.slice(3).trim() || "text";
      const body = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        body.push(lines[index]);
        index += 1;
      }
      index += 1; // closing fence
      while (body.length && !body[body.length - 1].trim()) body.pop();
      blocks.push({ code: { language, lines: body } });
      continue;
    }

    // Display math, either "$$ ... $$" on one line or fenced across several.
    if (trimmed.startsWith("$$")) {
      flushParagraph(paragraph);
      paragraph = [];
      if (trimmed.length > 4 && trimmed.endsWith("$$")) {
        blocks.push({ tex: trimmed.slice(2, -2).trim() });
        index += 1;
        continue;
      }
      const body = [trimmed.slice(2)];
      index += 1;
      while (index < lines.length && !lines[index].trim().endsWith("$$")) {
        body.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) {
        body.push(lines[index].trim().replace(/\$\$$/, ""));
        index += 1;
      }
      blocks.push({ tex: body.join("\n").trim() });
      continue;
    }

    // Collapsible answer (Practice Problems use <details><summary>Answer</summary>).
    if (trimmed.startsWith("<details>")) {
      flushParagraph(paragraph);
      paragraph = [];
      const body = [];
      let summary = "Answer";
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("</details>")) {
        const inner = lines[index].trim();
        const summaryMatch = inner.match(/^<summary>(.*)<\/summary>$/);
        if (summaryMatch) summary = summaryMatch[1].trim();
        else body.push(lines[index]);
        index += 1;
      }
      index += 1; // </details>
      blocks.push({ details: { summary, blocks: parseBlocks(body, context) } });
      continue;
    }

    // Tables.
    if (isTableRow(trimmed) && index + 1 < lines.length && isTableDivider(lines[index + 1].trim())) {
      flushParagraph(paragraph);
      paragraph = [];
      const head = splitTableRow(trimmed).map((cell) => rewriteLinks(cell, context));
      index += 2;
      const rows = [];
      while (index < lines.length && isTableRow(lines[index].trim())) {
        rows.push(splitTableRow(lines[index].trim()).map((cell) => rewriteLinks(cell, context)));
        index += 1;
      }
      blocks.push({ table: { head, rows } });
      continue;
    }

    // Blockquote.
    if (trimmed.startsWith(">")) {
      flushParagraph(paragraph);
      paragraph = [];
      const body = [];
      while (index < lines.length && lines[index].trim().startsWith(">")) {
        body.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push({ quote: body.filter(Boolean).map((entry) => rewriteLinks(entry, context)) });
      continue;
    }

    // Lists. Continuation lines are indented or bare, and a blank line inside a
    // list ends it — which matches how the source files are written.
    const bulletMatch = trimmed.match(/^[-*]\s+(.*)$/);
    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (bulletMatch || orderedMatch) {
      flushParagraph(paragraph);
      paragraph = [];
      const ordered = Boolean(orderedMatch);
      const items = [];
      while (index < lines.length) {
        const candidate = lines[index].trim();
        if (!candidate) break;
        const nextBullet = candidate.match(/^[-*]\s+(.*)$/);
        const nextOrdered = candidate.match(/^\d+\.\s+(.*)$/);
        if (nextBullet || nextOrdered) {
          if (Boolean(nextOrdered) !== ordered) break;
          items.push((nextBullet || nextOrdered)[1]);
        } else if (items.length) {
          items[items.length - 1] += ` ${candidate}`;
        } else {
          break;
        }
        index += 1;
      }
      blocks.push({
        [ordered ? "olist" : "list"]: items.map((item) => rewriteLinks(item, context)),
      });
      continue;
    }

    paragraph.push(trimmed);
    index += 1;
  }

  flushParagraph(paragraph);
  return blocks;
}

/**
 * Cross-module Markdown links ("[2.7 RP1](2.7-RP1-representation-learning.md)")
 * become site routes so the reader can follow them. Anything else is left alone.
 */
function rewriteLinks(text, context) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, href) => {
    if (/^(https?:|mailto:|#|\/)/.test(href)) return match;
    const moduleId = context.idByFilename.get(path.basename(href.split("#")[0]));
    if (!moduleId) return label;
    return `[${label}](/module/?id=${moduleId})`;
  });
}

/* --------------------------------- module --------------------------------- */

function parseModule(stage, filename, context) {
  const source = fs.readFileSync(path.join(repoRoot, stage.dir, filename), "utf8");
  const lines = source.split("\n");

  const titleLine = lines.find((line) => line.startsWith("# "));
  if (!titleLine) throw new Error(`${filename}: no H1 title`);
  const titleMatch = titleLine.slice(2).match(/^([\d.]+)\s+·\s+([A-Z]{2}\d{1,2})\s+—\s+(.*)$/);
  if (!titleMatch) throw new Error(`${filename}: H1 is not "<n> · <CODE> — <title>"`);
  const [, number, code, title] = titleMatch;

  const goalLine = lines.find((line) => line.startsWith("> **Goal:**"));
  if (!goalLine) throw new Error(`${filename}: no "> **Goal:**" line`);
  const summaryRaw = goalLine.replace("> **Goal:**", "").trim().replace(/\s+/g, " ");
  const summary = summaryRaw.charAt(0).toUpperCase() + summaryRaw.slice(1);

  const groups = splitByHeading(lines, 2);
  const byHeading = new Map(groups.filter((group) => group.heading).map((g) => [g.heading, g.lines]));

  const outcomeLines = byHeading.get("Learning Outcomes");
  if (!outcomeLines) throw new Error(`${filename}: no Learning Outcomes section`);
  const outcomes = parseBlocks(outcomeLines, context)
    .filter((block) => block.olist)
    .flatMap((block) => block.olist);
  if (!outcomes.length) throw new Error(`${filename}: Learning Outcomes has no numbered list`);

  const prerequisites = [];
  (byHeading.get("Prerequisites") || []).forEach((line) => {
    const match = line.trim().match(/^[-*]\s+\[[^\]]+\]\(([^)]+)\)/);
    if (!match) return;
    const moduleId = context.idByFilename.get(path.basename(match[1].split("#")[0]));
    if (moduleId && !prerequisites.includes(moduleId)) prerequisites.push(moduleId);
  });

  const sections = LESSON_SECTIONS.map((section) => {
    const body = byHeading.get(section.heading);
    if (!body) throw new Error(`${filename}: missing "## ${section.heading}" section`);
    // The files close with a "**Previous:** ... **Next:** ..." line for reading
    // them directly on disk. The reader builds its own prev/next cards from the
    // chapter ordering, which is not the file-number ordering, so drop it.
    const blocks = parseBlocks(body, context).filter(
      (block) => !(block.p && /^\*\*(Previous|Next):\*\*/.test(block.p)),
    );
    if (!blocks.length) throw new Error(`${filename}: "## ${section.heading}" is empty`);
    return { id: section.id, title: section.title, blocks };
  });

  const words = source.split(/\s+/).length;
  const time = words > 6500 ? "2 weeks" : words > 4500 ? "1-2 weeks" : "1 week";

  return {
    module: {
      id: context.idByFilename.get(filename),
      title,
      section: stage.id,
      level: stage.level,
      time,
      summary,
      outcomes,
      prerequisites,
      author: "USAAIO Guide Team",
      file: `${stage.dir}/${filename}`,
      code,
      number,
    },
    lesson: { anchors: LESSON_SECTIONS.map((section) => section.id), sections },
  };
}

/* ---------------------------------- build --------------------------------- */

function moduleIdFor(filename) {
  const match = filename.replace(/\.md$/, "").match(/^[\d.]+-[A-Z]{2}\d{1,2}-(.*)$/);
  if (!match) throw new Error(`Cannot derive a module id from ${filename}`);
  return ID_OVERRIDES[match[1]] || match[1];
}

function banner(body) {
  return `(function () {\n${body}\n})();\n`;
}

function build() {
  const idByFilename = new Map();
  const filesByStage = new Map();

  STAGES.forEach((stage) => {
    const files = fs
      .readdirSync(path.join(repoRoot, stage.dir))
      .filter((file) => file.endsWith(".md"))
      .sort((a, b) => {
        const rank = (name) => parseFloat(name.split("-")[0].split(".")[1]);
        return rank(a) - rank(b);
      });
    filesByStage.set(stage.id, files);
    files.forEach((file) => idByFilename.set(file, moduleIdFor(file)));
  });

  const context = { idByFilename };
  const modules = [];
  const lessons = {};

  STAGES.forEach((stage) => {
    filesByStage.get(stage.id).forEach((file) => {
      const parsed = parseModule(stage, file, context);
      modules.push(parsed.module);
      lessons[parsed.module.id] = parsed.lesson;
    });
  });

  // Every module must be placed in exactly one chapter.
  const placed = new Set();
  STAGES.forEach((stage) => {
    CHAPTERS[stage.id].forEach((chapter) => {
      chapter.items.forEach((id) => {
        if (placed.has(id)) throw new Error(`Module ${id} appears in two chapters`);
        placed.add(id);
      });
    });
  });
  modules.forEach((module) => {
    if (!placed.has(module.id)) throw new Error(`Module ${module.id} is not in any chapter`);
    const stageChapters = CHAPTERS[module.section];
    if (!stageChapters.some((chapter) => chapter.items.includes(module.id))) {
      throw new Error(`Module ${module.id} is filed under the wrong stage's chapters`);
    }
  });
  placed.forEach((id) => {
    if (!modules.some((module) => module.id === id)) {
      throw new Error(`Chapter references a module that does not exist: ${id}`);
    }
  });

  const sectionOrdering = {};
  STAGES.forEach((stage) => {
    sectionOrdering[stage.id] = {
      label: stage.label,
      seoTitle: stage.seoTitle,
      description: stage.description,
      path: stage.dir,
      route: stage.route,
      chapters: CHAPTERS[stage.id],
    };
  });

  fs.writeFileSync(
    path.join(repoRoot, "content/ordering.js"),
    banner(`  const SECTION_ORDERING = ${JSON.stringify(sectionOrdering, null, 2).replace(/^/gm, "  ").trim()};

  const sectionIds = Object.keys(SECTION_ORDERING);
  const moduleIdToSectionMap = {};
  const moduleIdToURLMap = {};

  sectionIds.forEach((sectionId) => {
    SECTION_ORDERING[sectionId].chapters.forEach((chapter) => {
      chapter.items.forEach((moduleId) => {
        moduleIdToSectionMap[moduleId] = sectionId;
        moduleIdToURLMap[moduleId] = \`/module/?id=\${moduleId}\`;
      });
    });
  });

  window.USAAIO_ORDERING = {
    sections: sectionIds,
    sectionOrdering: SECTION_ORDERING,
    moduleIdToSectionMap,
    moduleIdToURLMap,
  };`),
  );

  // Order the catalog the way the stage pages read it: chapter by chapter.
  const moduleById = new Map(modules.map((module) => [module.id, module]));
  const orderedModules = STAGES.flatMap((stage) =>
    CHAPTERS[stage.id].flatMap((chapter) => chapter.items.map((id) => moduleById.get(id))),
  );

  fs.writeFileSync(
    path.join(repoRoot, "content/catalog.js"),
    banner(`  const modules = ${JSON.stringify(orderedModules, null, 2).replace(/^/gm, "  ").trim()};

  window.USAAIO_CONTENT = { modules };`),
  );

  const orderedLessons = {};
  orderedModules.forEach((module) => {
    orderedLessons[module.id] = lessons[module.id];
  });

  fs.writeFileSync(
    path.join(repoRoot, "content/lessons.js"),
    banner(`  const lessons = ${JSON.stringify(orderedLessons, null, 2).replace(/^/gm, "  ").trim()};

  window.USAAIO_LESSONS = { lessons };`),
  );

  const blockCount = Object.values(lessons).reduce(
    (sum, lesson) => sum + lesson.sections.reduce((inner, section) => inner + section.blocks.length, 0),
    0,
  );
  console.log(
    `Built ${modules.length} modules across ${STAGES.length} stages ` +
      `(${Object.values(CHAPTERS).flat().length} chapters, ${blockCount} lesson blocks).`,
  );
}

build();
