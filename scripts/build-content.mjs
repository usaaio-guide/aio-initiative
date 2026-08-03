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
      name: "Classical Machine Learning",
      description: "Features, the models you derive by hand, and how to tell whether one is any good.",
      items: [
        "data-processing-features",
        "linear-logistic-regression",
        "knn-and-the-bias-variance-trade-off",
        "support-vector-machines",
        "trees-and-ensembles",
        "clustering",
      ],
    },
    {
      name: "Neural Networks",
      description: "From one perceptron to a trained convolutional network, with the training machinery between.",
      items: [
        "neural-networks",
        "optimizers-and-schedules",
        "regularization-and-normalization",
        "convolutional-neural-networks",
      ],
    },
  ],
  round2: [
    {
      name: "Mathematics and Optimization",
      description: "Matrix decompositions, and how gradient descent actually converges.",
      items: ["advanced-linear-algebra", "optimization"],
    },
    {
      name: "Dimensionality Reduction and Evaluation",
      description: "Compressing features linearly and nonlinearly, then proving a result is real.",
      items: ["principal-component-analysis", "nonlinear-dimensionality-reduction", "model-evaluation"],
    },
    {
      name: "Computer Vision Tasks",
      description: "Finding objects and labelling pixels, with the metrics that grade both.",
      items: ["object-detection", "segmentation-and-keypoints"],
    },
    {
      name: "Attention",
      description: "Scaled dot-product attention and the transformer block assembled around it.",
      items: ["transformer-fundamentals"],
    },
    {
      name: "Representation Learning",
      description: "Learning useful features without labels — by reconstruction, by transfer, and by comparison.",
      items: ["autoencoders-and-vaes", "transfer-and-self-supervised-learning", "contrastive-learning"],
    },
  ],
  camp: [
    {
      name: "Language Models",
      description: "Turning text into numbers, modelling it with recurrence, then pretraining and adapting at scale.",
      items: ["nlp", "recurrent-sequence-models", "pretraining-and-transfer-learning"],
    },
    {
      name: "Transformer Architectures",
      description: "The full encoder/decoder stack, and the attention variants layered onto it.",
      items: ["transformer-architectures", "advanced-attention"],
    },
    {
      name: "Information Theory and Generative Models",
      description: "Entropy and KL divergence, and the generative families built on them.",
      items: ["information-theory", "generative-modeling", "diffusion-models"],
    },
    {
      name: "Modern and Scientific Architectures",
      description: "Current vision backbones, and networks constrained by physics.",
      items: ["modern-vision-architectures", "physics-informed-neural-networks"],
    },
  ],
  advanced: [
    {
      name: "Statistical Learning Theory",
      description: "Bounds on generalization, and why overparameterized models still work.",
      items: ["statistical-learning-theory"],
    },
    {
      name: "Reinforcement Learning",
      description: "Learning from reward instead of labels, from MDPs up to preference optimization.",
      items: ["reinforcement-learning-foundations", "deep-reinforcement-learning"],
    },
    {
      name: "Frontier Architectures",
      description: "Sub-quadratic attention, cross-modal models, and learning on graphs.",
      items: ["efficient-attention", "multimodal-learning", "graph-neural-networks"],
    },
  ],
};

// Filenames encode "<number>-<subject code>-<slug>". The slug is the module id
// except where a longer name reads better in the sidebar.
const ID_OVERRIDES = {
  "miscellaneous-pinns": "physics-informed-neural-networks",
  "statistical-learning": "statistical-learning-theory",
};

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
  { heading: "Practice Problems", id: "practice-problems", title: "Practice Problems" },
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
  const titleMatch = titleLine.slice(2).match(/^([\d.]+)\s+·\s+([A-Z]{2}\d)\s+—\s+(.*)$/);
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
      title: `${title} (${code})`,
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
  const match = filename.replace(/\.md$/, "").match(/^[\d.]+-[A-Z]{2}\d-(.*)$/);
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
