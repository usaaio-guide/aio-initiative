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
  `Content validation passed for ${content.modules.length} modules, ${problemData.problems.length} problems, and ${problemData.contests.length} contests.`,
);
