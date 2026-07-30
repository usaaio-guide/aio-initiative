import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadBrowserGlobal(filePath, globalName) {
  const source = fs.readFileSync(path.join(repoRoot, filePath), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: filePath });
  return sandbox.window[globalName];
}

function readFrontmatter(filePath) {
  const fullPath = path.join(repoRoot, filePath);
  const source = fs.readFileSync(fullPath, "utf8");
  const match = source.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  return Object.fromEntries(
    match[1]
      .split("\n")
      .map((line) => line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/))
      .filter(Boolean)
      .map((matchLine) => [matchLine[1], matchLine[2].replace(/^"|"$/g, "")]),
  );
}

const content = loadBrowserGlobal("content/catalog.js", "USAAIO_CONTENT");
const ordering = loadBrowserGlobal("content/ordering.js", "USAAIO_ORDERING");
const lessons = loadBrowserGlobal("content/lessons.js", "USAAIO_LESSONS");
const problemData = loadBrowserGlobal("content/problems.js", "USAAIO_PROBLEMS");
const theoryData = loadBrowserGlobal("content/theory.js", "USAAIO_THEORY");

const errors = [];
const moduleIds = new Set();
const expectedPages = [
  "index.html",
  "dashboard/index.html",
  "roadmap/index.html",
  "round1/index.html",
  "round2/index.html",
  "camp/index.html",
  "advanced/index.html",
  "module/index.html",
  "problems/index.html",
  "theory/index.html",
  "contests/index.html",
  "resources/index.html",
  "search/index.html",
  "settings/index.html",
  "login/index.html",
  "contact/index.html",
];

expectedPages.forEach((filePath) => {
  if (!fs.existsSync(path.join(repoRoot, filePath))) {
    errors.push(`Missing route page: ${filePath}`);
  }
});

content.modules.forEach((module) => {
  if (moduleIds.has(module.id)) errors.push(`Duplicate module id: ${module.id}`);
  moduleIds.add(module.id);

  if (!ordering.sectionOrdering[module.section]) {
    errors.push(`Module ${module.id} uses unknown section ${module.section}`);
  }

  const modulePath = path.join(repoRoot, module.file);
  if (!fs.existsSync(modulePath)) {
    errors.push(`Missing module file for ${module.id}: ${module.file}`);
    return;
  }

  const frontmatter = readFrontmatter(module.file);
  if (frontmatter.id !== module.id) {
    errors.push(`Frontmatter id mismatch in ${module.file}: expected ${module.id}, found ${frontmatter.id || "none"}`);
  }
  if (!frontmatter.title) {
    errors.push(`Missing frontmatter title in ${module.file}`);
  }
});

const orderedIds = new Set();
ordering.sections.forEach((sectionId) => {
  const section = ordering.sectionOrdering[sectionId];
  if (!section) {
    errors.push(`Missing section object for ${sectionId}`);
    return;
  }

  section.chapters.forEach((chapter) => {
    chapter.items.forEach((moduleId) => {
      orderedIds.add(moduleId);
      if (!moduleIds.has(moduleId)) {
        errors.push(`Ordering references missing module id: ${moduleId}`);
      }
    });
  });
});

moduleIds.forEach((moduleId) => {
  if (!orderedIds.has(moduleId)) {
    errors.push(`Catalog module is not listed in ordering: ${moduleId}`);
  }
  if (!lessons.lessons[moduleId]) {
    errors.push(`Missing structured lesson data for module: ${moduleId}`);
  }
});

Object.keys(lessons.lessons).forEach((moduleId) => {
  if (!moduleIds.has(moduleId)) {
    errors.push(`Lesson data references unknown module: ${moduleId}`);
  }
});

const problemIds = new Set();
problemData.problems.forEach((problem) => {
  if (problemIds.has(problem.id)) errors.push(`Duplicate problem id: ${problem.id}`);
  problemIds.add(problem.id);
  if (!moduleIds.has(problem.moduleId)) {
    errors.push(`Problem ${problem.id} references unknown module ${problem.moduleId}`);
  }
  ["title", "source", "difficulty", "prompt", "answer"].forEach((field) => {
    if (!problem[field]) errors.push(`Problem ${problem.id} is missing ${field}`);
  });
});

// Every problem must declare exactly one type tag, since the problems page
// filter and the card badge both assume it.
problemData.problems.forEach((problem) => {
  const types = ["Coding", "Theory"].filter((tag) => problem.tags.includes(tag));
  if (types.length !== 1) {
    errors.push(`Problem ${problem.id} must carry exactly one of the Coding/Theory tags (found ${types.length})`);
  }
});

// Theory problems: structure, and a registered problem-bank entry pointing at them.
const theoryIds = new Set();
theoryData.problems.forEach((problem) => {
  if (theoryIds.has(problem.id)) errors.push(`Duplicate theory problem id: ${problem.id}`);
  theoryIds.add(problem.id);

  if (!moduleIds.has(problem.moduleId)) {
    errors.push(`Theory problem ${problem.id} references unknown module ${problem.moduleId}`);
  }
  ["title", "difficulty"].forEach((field) => {
    if (!problem[field]) errors.push(`Theory problem ${problem.id} is missing ${field}`);
  });
  if (!Array.isArray(problem.overview) || !problem.overview.length) {
    errors.push(`Theory problem ${problem.id} is missing an overview`);
  }

  if (!Array.isArray(problem.parts) || problem.parts.length < 4) {
    errors.push(`Theory problem ${problem.id} needs at least 4 parts`);
    return;
  }
  if (problem.parts.length > 15) {
    errors.push(`Theory problem ${problem.id} has more than 15 parts`);
  }

  const partIds = new Set();
  problem.parts.forEach((part) => {
    const where = `Theory problem ${problem.id} part ${part.id}`;
    if (!part.id) errors.push(`${where}: missing id`);
    if (partIds.has(part.id)) errors.push(`${where}: duplicate part id`);
    partIds.add(part.id);
    if (!Number.isInteger(part.points) || part.points <= 0) errors.push(`${where}: points must be a positive integer`);
    if (!part.requirement) errors.push(`${where}: missing grading instruction`);
    ["prompt", "answer"].forEach((field) => {
      if (!Array.isArray(part[field]) || !part[field].length) errors.push(`${where}: missing ${field} blocks`);
    });
    // An mcq part is only answerable if it actually lists choices.
    if (part.kind === "mcq" && !part.prompt.some((block) => Array.isArray(block.choices))) {
      errors.push(`${where}: kind is "mcq" but no choices block is present`);
    }
  });

  const registered = problemData.problems.find((entry) => entry.id === problem.id);
  if (!registered) {
    errors.push(`Theory problem ${problem.id} has no entry in content/problems.js`);
  } else if (registered.url !== `/theory/?id=${problem.id}`) {
    errors.push(`Theory problem ${problem.id} is registered with the wrong url: ${registered.url}`);
  }
});

problemData.problems
  .filter((problem) => problem.tags.includes("Theory"))
  .forEach((problem) => {
    if (!theoryIds.has(problem.id)) {
      errors.push(`Problem ${problem.id} is tagged Theory but has no data in content/theory.js`);
    }
  });

problemData.contests.forEach((contest) => {
  if (!contest.problemIds || !contest.problemIds.length) {
    errors.push(`Contest ${contest.id} has no problems`);
  }
  contest.problemIds.forEach((problemId) => {
    if (!problemIds.has(problemId)) {
      errors.push(`Contest ${contest.id} references unknown problem ${problemId}`);
    }
  });
});

const problemBankDir = path.join(repoRoot, "content/problemBank");
fs.readdirSync(problemBankDir)
  .filter((file) => file.endsWith(".problems.json"))
  .forEach((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(problemBankDir, file), "utf8"));
    if (!moduleIds.has(data.MODULE_ID)) {
      errors.push(`Problem bank ${file} references unknown MODULE_ID ${data.MODULE_ID}`);
    }
    if (!Array.isArray(data.practice)) {
      errors.push(`Problem bank ${file} is missing practice array`);
    }
  });

if (errors.length) {
  console.error("Content validation failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(
  `Content validation passed for ${content.modules.length} modules, ${problemData.problems.length} problems (${theoryData.problems.length} theory, ${theoryData.problems.reduce((sum, p) => sum + p.parts.length, 0)} parts), and ${problemData.contests.length} contests.`,
);
