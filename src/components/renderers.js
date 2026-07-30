(function () {
  const STATUS_LABELS = {
    "not-started": "Not Started",
    "in-progress": "In Progress",
    complete: "Completed",
    skipped: "Skipped",
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function statusOptions(current) {
    return Object.entries(STATUS_LABELS)
      .map(([value, label]) => `<option value="${value}" ${current === value ? "selected" : ""}>${label}</option>`)
      .join("");
  }

  function renderFilterChips(ordering, activeFilter) {
    const allChip = `<button class="filter-chip ${activeFilter === "all" ? "active" : ""}" type="button" data-filter="all">All</button>`;
    const sectionChips = ordering.sections
      .map((sectionId) => {
        const label = ordering.sectionOrdering[sectionId].label;
        const active = activeFilter === sectionId ? "active" : "";
        return `<button class="filter-chip ${active}" type="button" data-filter="${escapeHtml(sectionId)}">${escapeHtml(label)}</button>`;
      })
      .join("");

    return allChip + sectionChips;
  }

  function renderSearchFilters(activeFilter) {
    const types = [
      ["all", "All"],
      ["module", "Modules"],
      ["lesson", "Lessons"],
      ["problem", "Problems"],
      ["resource", "Resources"],
    ];
    return types
      .map(
        ([value, label]) =>
          `<button class="filter-chip ${activeFilter === value ? "active" : ""}" type="button" data-search-filter="${escapeHtml(
            value,
          )}">${escapeHtml(label)}</button>`,
      )
      .join("");
  }

  function countStatuses(ids, statusMap) {
    const counts = {
      complete: 0,
      "in-progress": 0,
      skipped: 0,
      "not-started": 0,
      total: ids.length,
    };
    ids.forEach((id) => {
      const status = statusMap[id] || "not-started";
      counts[status] = (counts[status] || 0) + 1;
    });
    return counts;
  }

  function renderSectionProgress(sectionId, ordering, moduleLookup, problems, appState) {
    const section = ordering.sectionOrdering[sectionId];
    if (!section) return "";
    const moduleIds = section.chapters.flatMap((chapter) => chapter.items);
    const moduleSet = new Set(moduleIds);
    const problemIds = problems
      .filter((problem) => {
        const module = moduleLookup.get(problem.moduleId);
        return module && moduleSet.has(module.id);
      })
      .map((problem) => problem.id);

    return `
      <div class="stage-progress-card">
        ${renderStageMeter("Modules", countStatuses(moduleIds, appState.moduleStatus))}
        ${renderStageMeter("Practice problems", countStatuses(problemIds, appState.problemStatus))}
      </div>
    `;
  }

  function renderStageMeter(label, counts) {
    const percent = counts.total ? Math.round((counts.complete / counts.total) * 100) : 0;
    const progressTrack = counts.complete
      ? `<div class="meter-track"><span class="meter-fill" style="width: ${escapeHtml(percent)}%"></span></div>`
      : "";
    const detail = [
      ["in-progress", "in progress"],
      ["skipped", "skipped"],
    ]
      .filter(([status]) => counts[status])
      .map(([status, text]) => `<span class="stage-dot ${status}">${escapeHtml(counts[status])} ${text}</span>`)
      .join("");
    return `
      <div class="stage-meter">
        <div class="stage-meter-head">
          <span>${escapeHtml(label)}</span>
          <b>${escapeHtml(counts.complete)} / ${escapeHtml(counts.total)} complete</b>
        </div>
        ${progressTrack}
        ${detail ? `<div class="stage-meter-detail">${detail}</div>` : ""}
      </div>
    `;
  }

  function renderSectionTimeline(sectionId, ordering, moduleLookup, appState, root = "") {
    const section = ordering.sectionOrdering[sectionId];
    if (!section) return "";

    return section.chapters
      .map((chapter, chapterIndex) => {
        const completeCount = chapter.items.filter((moduleId) => appState.moduleStatus[moduleId] === "complete").length;
        const chapterPercent = chapter.items.length ? Math.round((completeCount / chapter.items.length) * 100) : 0;
        const topics = chapter.items
          .map((moduleId, topicIndex) => {
            const module = moduleLookup.get(moduleId);
            const title = module ? module.title : moduleId;
            const summary = module ? module.summary : "";
            const meta = module ? module.level : "";
            const href = `${root}module/?id=${encodeURIComponent(moduleId)}`;
            return `
              <li>
                <a class="topic-row" href="${escapeHtml(href)}" data-open-module="${escapeHtml(moduleId)}">
                  <span class="topic-index">${topicIndex + 1}</span>
                  <span class="topic-copy">
                    <strong>${escapeHtml(title)}</strong>
                    <small>${escapeHtml(meta)}</small>
                    <em>${escapeHtml(summary)}</em>
                  </span>
                </a>
              </li>
            `;
          })
          .join("");

        return `
          <article class="chapter-card">
            <header class="chapter-card-head">
              <div class="chapter-card-title">
                <span class="chapter-kicker">Chapter ${chapterIndex + 1}</span>
                <h2>${escapeHtml(chapter.name)}</h2>
                ${chapter.description ? `<p>${escapeHtml(chapter.description)}</p>` : ""}
              </div>
              <div class="chapter-meter" aria-label="${escapeHtml(completeCount)} of ${escapeHtml(chapter.items.length)} modules complete">
                <span><i style="width: ${escapeHtml(chapterPercent)}%"></i></span>
                <b>${escapeHtml(completeCount)}/${escapeHtml(chapter.items.length)}</b>
              </div>
            </header>
            <ol class="chapter-topics">${topics}</ol>
          </article>
        `;
      })
      .join("");
  }

  function renderModuleCard(module, sectionLabel, appState) {
    const bookmarked = appState.bookmarks.includes(module.id);
    const prerequisites = module.prerequisites.length
      ? `<p class="module-prereq">Prereq: ${module.prerequisites.map(escapeHtml).join(", ")}</p>`
      : `<p class="module-prereq">Prereq: Start here</p>`;

    return `
      <article class="module-card" data-category="${escapeHtml(module.section)}" data-module-id="${escapeHtml(module.id)}">
        <div class="card-topline">
          <span class="card-kicker">${escapeHtml(sectionLabel)} - ${escapeHtml(module.level)}</span>
          <button class="icon-button ${bookmarked ? "active" : ""}" type="button" data-bookmark-module="${escapeHtml(module.id)}" aria-label="Bookmark ${escapeHtml(module.title)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21 12 17 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" /></svg>
          </button>
        </div>
        <h3>${escapeHtml(module.title)}</h3>
        <p>${escapeHtml(module.summary)}</p>
        <ul class="module-list">
          ${module.outcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
        ${prerequisites}
        <div class="module-actions">
          <button class="complete-button" type="button" data-open-module="${escapeHtml(module.id)}">Open Module</button>
        </div>
      </article>
    `;
  }

  function renderCurriculumMap(ordering, moduleLookup, appState, root = "") {
    const matrix = ordering.curriculumMatrix;
    if (!matrix) return "";

    const roundHeaders = matrix.rounds
      .map(
        (round) => `
          <th scope="col">
            <a href="${escapeHtml(`${root}${round.route}`)}">${escapeHtml(round.label)}</a>
          </th>
        `,
      )
      .join("");

    const subjectRows = matrix.subjects
      .map((subject) => {
        const roundCells = matrix.rounds
          .map((round) => {
            const units = subject.modules
              .filter((module) => module.round === round.id)
              .map((module) => {
                const targetId = module.lectureId || module.code.toLowerCase();
                return `
                  <a class="curriculum-unit" href="${escapeHtml(`${root}module/?id=${encodeURIComponent(targetId)}`)}" data-open-module="${escapeHtml(targetId)}">
                    <span class="curriculum-code">${escapeHtml(module.code)}</span>
                    <span class="curriculum-title">${escapeHtml(module.title)}</span>
                  </a>
                `;
              })
              .join("");

            return `<td${units ? "" : ` aria-label="No ${escapeHtml(subject.label)} modules in ${escapeHtml(round.label)}"`}>${units}</td>`;
          })
          .join("");

        return `
          <tr>
            <th scope="row" title="${escapeHtml(subject.label)}">
              <span aria-hidden="true">${escapeHtml(subject.code)}</span>
              <span class="sr-only">${escapeHtml(subject.label)}</span>
            </th>
            ${roundCells}
          </tr>
        `;
      })
      .join("");

    return `
      <div class="curriculum-matrix-scroll" tabindex="0" role="region" aria-label="Curriculum matrix; scroll horizontally on smaller screens">
        <table class="curriculum-matrix">
          <thead>
            <tr>
              <th scope="col"><span class="sr-only">Subject</span></th>
              ${roundHeaders}
            </tr>
          </thead>
          <tbody>${subjectRows}</tbody>
        </table>
      </div>
    `;
  }

  function dateKey(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
  }

  function entryTitle(entry, context) {
    if (entry.type === "module") {
      return context.moduleLookup.get(entry.id)?.title || entry.id;
    }
    if (entry.type === "problem") {
      return context.problemLookup.get(entry.id)?.title || entry.id;
    }
    return entry.id || "Contest run";
  }

  function buildActivity(appState, context) {
    const activityLog = Array.isArray(appState.activityLog) ? appState.activityLog : [];
    const activityByDay = {};
    activityLog.forEach((entry) => {
      if (entry.type !== "problem" || entry.status !== "complete" || !entry.at) return;
      const date = new Date(entry.at);
      if (Number.isNaN(date.getTime())) return;
      const key = dateKey(date);
      activityByDay[key] = (activityByDay[key] || 0) + 1;
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(today.getDate() - 363);
    const days = Array.from({ length: 364 }, (_, index) => {
      const date = new Date(start);
      date.setDate(start.getDate() + index);
      return date;
    });
    const monthLabels = days
      .filter((date, index) => index === 0 || date.getDate() === 1)
      .map((date) => date.toLocaleString("en-US", { month: "short" }))
      .join("</span><span>");
    const squares = days
      .map((date) => {
        const key = dateKey(date);
        const count = activityByDay[key] || 0;
        const level = Math.min(count, 4);
        return `<span class="activity-square level-${level}" title="${escapeHtml(key)}: ${escapeHtml(count)} problem${count === 1 ? "" : "s"} solved"></span>`;
      })
      .join("");

    const recent = activityLog.slice(0, 4);
    const recentList = recent.length
      ? recent
          .map((entry) => {
            const type = entry.type === "problem" ? "Practice" : entry.type === "module" ? "Module" : "Contest";
            const date = entry.at ? new Date(entry.at).toLocaleDateString() : "";
            return `
              <li>
                <strong>${escapeHtml(type)}: ${escapeHtml(entryTitle(entry, context))}</strong>
                <span>${escapeHtml(date)}</span>
              </li>
            `;
          })
          .join("")
      : `<li><span>No activity yet.</span></li>`;

    let streak = 0;
    const cursor = new Date(today);
    while (activityByDay[dateKey(cursor)]) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return { monthLabels, squares, recentList, streak };
  }

  function kpiTile(label, value, total, percent) {
    return `
      <article class="dashboard-card kpi-tile">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}${total ? `<small>/ ${escapeHtml(total)}</small>` : ""}</strong>
        ${percent === null ? "" : `<div class="meter-track"><span class="meter-fill" style="width: ${escapeHtml(percent)}%"></span></div>`}
      </article>
    `;
  }

  function renderDashboard(stats, nextModules, bookmarkedModules, recentRuns, appState, context) {
    const lastModule = context.moduleLookup.get(appState.lastModuleId);
    const lastModuleIncomplete =
      lastModule && (appState.moduleStatus[lastModule.id] || "not-started") !== "complete";
    const continueModule = (lastModuleIncomplete ? lastModule : null) || nextModules[0] || lastModule || context.moduleOrder[0];
    const modulePercent = stats.modules.total ? Math.round((stats.modules.complete / stats.modules.total) * 100) : 0;
    const problemPercent = stats.problems.total ? Math.round((stats.problems.complete / stats.problems.total) * 100) : 0;
    const continueStatus = appState.moduleStatus[continueModule.id] || "not-started";
    const continuePercent = continueStatus === "complete" ? 100 : continueStatus === "in-progress" ? 36 : 0;
    const coverage = context.ordering.sections
      .map((sectionId) => {
        const section = context.ordering.sectionOrdering[sectionId];
        const ids = section.chapters.flatMap((chapter) => chapter.items);
        const counts = countStatuses(ids, appState.moduleStatus);
        const percent = counts.total ? Math.round((counts.complete / counts.total) * 100) : 0;
        return `
          <li>
            <a href="${escapeHtml(`${context.root}${section.route}`)}">
              <span>${escapeHtml(section.label)}</span>
              <span class="progress-line"><i style="width:${escapeHtml(percent)}%"></i></span>
              <b>${escapeHtml(counts.complete)}/${escapeHtml(counts.total)}</b>
            </a>
          </li>
        `;
      })
      .join("");
    const bookmarks = bookmarkedModules.length
      ? bookmarkedModules
          .slice(0, 4)
          .map((module) => `<a href="${escapeHtml(`${context.root}module/?id=${encodeURIComponent(module.id)}`)}" data-open-module="${escapeHtml(module.id)}">${escapeHtml(module.title)}</a>`)
          .join("")
      : `<span>No saved notes.</span>`;

    return `
      <header class="progress-head">
        <p class="page-kicker">Stored in this browser</p>
        <h1>Progress</h1>
      </header>
      <section class="progress-continue">
        <div>
          <small>Continue</small>
          <h2>${escapeHtml(continueModule.title)}</h2>
        </div>
        <div class="progress-continue-meter">
          <span><i style="width:${escapeHtml(continuePercent)}%"></i></span>
          <b>${escapeHtml(continuePercent)}%</b>
        </div>
        <button type="button" data-open-module="${escapeHtml(continueModule.id)}">Open note</button>
      </section>
      <section class="progress-totals" aria-label="Completion totals">
        <article>
          <small>Notes completed</small>
          <strong>${escapeHtml(stats.modules.complete)}<span> / ${escapeHtml(stats.modules.total)}</span></strong>
          <div class="progress-line"><i style="width:${escapeHtml(modulePercent)}%"></i></div>
        </article>
        <article>
          <small>Problems solved</small>
          <strong>${escapeHtml(stats.problems.complete)}<span> / ${escapeHtml(stats.problems.total)}</span></strong>
          <div class="progress-line"><i style="width:${escapeHtml(problemPercent)}%"></i></div>
        </article>
      </section>
      <section class="progress-details">
        <article>
          <h2>Coverage</h2>
          <ul class="coverage-list">${coverage}</ul>
        </article>
        <article>
          <h2>Saved notes</h2>
          <div class="saved-note-list">${bookmarks}</div>
        </article>
      </section>
    `;
  }

  function renderSectionBody(body) {
    const paragraphs = Array.isArray(body) ? body : [body];
    return paragraphs
      .filter((paragraph) => paragraph)
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("");
  }

  function renderSectionList(items, className, ordered = false, label = "") {
    if (!Array.isArray(items) || !items.length) return "";
    const tag = ordered ? "ol" : "ul";
    const list = `
      <${tag} class="${className}">
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </${tag}>
    `;
    if (!label) return list;
    return `
      <div class="reader-subblock">
        <h3>${escapeHtml(label)}</h3>
        ${list}
      </div>
    `;
  }

  function renderCodeBlock(code) {
    if (!code) return "";
    const language = typeof code === "object" ? code.language || "pseudocode" : "pseudocode";
    const rawLines = typeof code === "object" && Array.isArray(code.lines) ? code.lines : String(code.body || code).split("\n");
    return `
      <div class="reader-code-block">
        <div class="reader-code-title"><span>${escapeHtml(language)}</span></div>
        <pre>${rawLines
          .map((line, index) => `<span><b>${escapeHtml(index + 1)}</b><code>${escapeHtml(line || " ")}</code></span>`)
          .join("")}</pre>
      </div>
    `;
  }

  function renderMathBlock(math) {
    if (!Array.isArray(math) || !math.length) return "";
    const blocks = math
      .map((entry) => {
        const note = entry && entry.note ? `<p class="reader-math-note">${escapeHtml(entry.note)}</p>` : "";
        const tex = entry && entry.tex
          ? `<div class="reader-math-display" data-tex="${escapeHtml(entry.tex)}"><code>${escapeHtml(entry.tex)}</code></div>`
          : "";
        return note + tex;
      })
      .join("");
    return `<div class="reader-math">${blocks}</div>`;
  }

  function renderFocusProblem(problemId, problemLookup) {
    if (!problemId) return "";
    const problem = problemLookup.get(problemId);
    if (!problem) return "";
    return `
      <button class="reader-focus-card" type="button" data-focus-problem="${escapeHtml(problem.id)}">
        <span class="reader-focus-copy">
          <small>Focus problem · ${escapeHtml(problem.source)} · ${escapeHtml(problem.difficulty)}</small>
          <strong>${escapeHtml(problem.title)}</strong>
          <em>${escapeHtml(problem.prompt)}</em>
        </span>
        <span class="reader-focus-open" aria-hidden="true">Open →</span>
      </button>
    `;
  }

  function renderSectionLinks(links, root) {
    if (!Array.isArray(links) || !links.length) return "";
    const items = links
      .map((link) => {
        const isModule = Boolean(link.module);
        const href = isModule ? `${root || ""}module/?id=${encodeURIComponent(link.module)}` : link.href;
        const attrs = isModule
          ? `href="${escapeHtml(href)}" data-open-module="${escapeHtml(link.module)}"`
          : `href="${escapeHtml(href)}" target="_blank" rel="noopener"`;
        return `<li><a ${attrs}>${escapeHtml(link.label)}</a>${link.note ? ` <small>${escapeHtml(link.note)}</small>` : ""}</li>`;
      })
      .join("");
    return `<ul class="reader-link-list">${items}</ul>`;
  }

  function renderSimilarProblems(problemIds, problemLookup, root) {
    if (!Array.isArray(problemIds) || !problemIds.length) return "";
    const cards = problemIds
      .map((problemId) => {
        const problem = problemLookup.get(problemId);
        if (!problem) return "";
        const isEditorLink = Boolean(problem.url) && problem.url.startsWith("/editor/");
        const href = isEditorLink ? `${root || ""}${problem.url.slice(1)}` : problem.url || "#";
        const difficultyClass = `difficulty-${escapeHtml(String(problem.difficulty).toLowerCase().replace(/\s+/g, "-"))}`;
        return `
          <a class="reader-focus-card reader-similar-card" href="${escapeHtml(href)}">
            <span class="reader-focus-copy">
              <small>${escapeHtml(problem.source)} · opens in the code editor</small>
              <strong>${escapeHtml(problem.title)}</strong>
            </span>
            <span class="problem-chip ${difficultyClass}">${escapeHtml(problem.difficulty)}</span>
          </a>
        `;
      })
      .join("");
    return `<div class="reader-similar-stack">${cards}</div>`;
  }

  const MODEL_PLATES = {
    "linear-regression": {
      index: "01",
      title: "Linear regression",
      caption: "A straight-line model chooses the coefficients that make the squared vertical residuals as small as possible.",
      profile: [
        ["Task", "Predict a number"],
        ["Learns", "Weights + intercept"],
        ["Geometry", "Line or hyperplane"],
        ["Watch", "Outliers + curvature"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Scatter plot with a fitted regression line and residuals">
          <g class="model-grid">
            <path d="M76 42V274M76 274H674" />
            <path d="M76 216H674M76 158H674M76 100H674M196 42V274M316 42V274M436 42V274M556 42V274" />
          </g>
          <g class="model-residuals">
            <path d="M166 225V240M242 194V177M325 164V183M404 139V120M492 108V126M581 78V63" />
          </g>
          <path class="model-primary-line" d="M104 252L640 50" />
          <g class="model-points">
            <circle cx="124" cy="244" r="6" /><circle cx="166" cy="225" r="6" /><circle cx="205" cy="203" r="6" />
            <circle cx="242" cy="194" r="6" /><circle cx="281" cy="184" r="6" /><circle cx="325" cy="164" r="6" />
            <circle cx="366" cy="146" r="6" /><circle cx="404" cy="139" r="6" /><circle cx="448" cy="114" r="6" />
            <circle cx="492" cy="108" r="6" /><circle cx="538" cy="91" r="6" /><circle cx="581" cy="78" r="6" />
            <circle cx="622" cy="54" r="6" />
          </g>
          <g class="model-labels">
            <text x="76" y="307">INPUT x</text>
            <text x="674" y="307" text-anchor="end">PREDICTION ŷ = wx + b</text>
            <text x="475" y="81">BEST FIT</text>
            <text x="411" y="149">RESIDUAL</text>
          </g>
        </svg>
      `,
    },
    "logistic-regression": {
      index: "02",
      title: "Logistic regression",
      caption: "A linear score passes through a sigmoid, turning distance from the decision boundary into a probability.",
      profile: [
        ["Task", "Classify"],
        ["Learns", "Weights + intercept"],
        ["Geometry", "Linear boundary"],
        ["Watch", "Overconfident extremes"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Sigmoid curve separating two classes around a probability threshold">
          <g class="model-grid">
            <path d="M76 42V274M76 274H674" />
            <path d="M76 158H674M76 100H674M76 216H674M196 42V274M316 42V274M436 42V274M556 42V274" />
          </g>
          <path class="model-threshold" d="M76 158H674" />
          <path class="model-primary-line" d="M94 260C206 258 268 246 316 206C349 179 368 137 400 108C448 65 517 51 656 48" />
          <g class="model-class-zero">
            <circle cx="121" cy="250" r="6" /><circle cx="176" cy="255" r="6" /><circle cx="228" cy="242" r="6" />
            <circle cx="281" cy="250" r="6" /><circle cx="325" cy="222" r="6" />
          </g>
          <g class="model-class-one">
            <circle cx="393" cy="101" r="6" /><circle cx="438" cy="74" r="6" /><circle cx="494" cy="62" r="6" />
            <circle cx="551" cy="70" r="6" /><circle cx="618" cy="50" r="6" />
          </g>
          <path class="model-guide" d="M362 42V274" />
          <g class="model-labels">
            <text x="58" y="51" text-anchor="end">1.0</text>
            <text x="58" y="162" text-anchor="end">0.5</text>
            <text x="58" y="277" text-anchor="end">0.0</text>
            <text x="76" y="307">LINEAR SCORE z</text>
            <text x="674" y="307" text-anchor="end">p(y = 1) = σ(z)</text>
            <text x="370" y="63">BOUNDARY</text>
          </g>
        </svg>
      `,
    },
    knn: {
      index: "03",
      title: "k-nearest neighbors",
      caption: "The query inherits the majority label of the closest stored examples; the neighborhood is the model.",
      profile: [
        ["Task", "Classify or regress"],
        ["Learns", "Nothing at fit time"],
        ["Geometry", "Local neighborhoods"],
        ["Watch", "Feature scale + large k"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Two classes of points and a query surrounded by its five nearest neighbors">
          <g class="model-grid">
            <path d="M76 42V274M76 274H674" />
            <path d="M76 216H674M76 158H674M76 100H674M196 42V274M316 42V274M436 42V274M556 42V274" />
          </g>
          <circle class="model-neighborhood" cx="382" cy="157" r="88" />
          <g class="model-class-zero">
            <circle cx="156" cy="224" r="7" /><circle cx="216" cy="192" r="7" /><circle cx="273" cy="232" r="7" />
            <circle cx="312" cy="178" r="7" /><circle cx="347" cy="205" r="7" /><circle cx="420" cy="211" r="7" />
            <circle cx="257" cy="132" r="7" />
          </g>
          <g class="model-class-one">
            <path d="M451 92l8 14h-16z" /><path d="M503 125l8 14h-16z" /><path d="M546 79l8 14h-16z" />
            <path d="M471 176l8 14h-16z" /><path d="M574 180l8 14h-16z" /><path d="M618 126l8 14h-16z" />
            <path d="M397 110l8 14h-16z" />
          </g>
          <g class="model-query">
            <path d="M382 143l4 10h11l-9 7 4 11-10-7-10 7 4-11-9-7h11z" />
          </g>
          <path class="model-guide" d="M382 157L451 99M382 157L397 117M382 157L471 183M382 157L420 211M382 157L347 205" />
          <g class="model-labels">
            <text x="76" y="307">FEATURE 1</text>
            <text x="674" y="307" text-anchor="end">k = 5 · MAJORITY VOTE</text>
            <text x="382" y="54" text-anchor="middle">LOCAL NEIGHBORHOOD</text>
            <text x="395" y="151">QUERY</text>
          </g>
        </svg>
      `,
    },
    "decision-trees": {
      index: "04",
      title: "Decision tree",
      caption: "A tree repeatedly asks one-feature questions, routing each example to a leaf that stores the prediction.",
      profile: [
        ["Task", "Classify or regress"],
        ["Learns", "Split rules"],
        ["Geometry", "Axis-aligned regions"],
        ["Watch", "Depth + overfitting"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Decision tree with two split levels and four prediction leaves">
          <g class="model-tree-lines">
            <path d="M360 82V105M360 105H206V130M360 105H514V130" />
            <path d="M206 174V197M206 197H126V224M206 197H286V224" />
            <path d="M514 174V197M514 197H434V224M514 197H594V224" />
          </g>
          <g class="model-tree-node">
            <rect x="284" y="42" width="152" height="40" />
            <rect x="139" y="130" width="134" height="44" />
            <rect x="447" y="130" width="134" height="44" />
          </g>
          <g class="model-tree-leaf">
            <rect x="76" y="224" width="100" height="50" />
            <rect x="236" y="224" width="100" height="50" />
            <rect x="384" y="224" width="100" height="50" />
            <rect x="544" y="224" width="100" height="50" />
          </g>
          <g class="model-node-labels">
            <text x="360" y="67" text-anchor="middle">x₁ ≤ 2.4?</text>
            <text x="206" y="157" text-anchor="middle">x₂ ≤ 0.8?</text>
            <text x="514" y="157" text-anchor="middle">x₂ ≤ 1.9?</text>
            <text x="126" y="246" text-anchor="middle">LEAF 01</text><text x="126" y="261" text-anchor="middle">CLASS A</text>
            <text x="286" y="246" text-anchor="middle">LEAF 02</text><text x="286" y="261" text-anchor="middle">CLASS B</text>
            <text x="434" y="246" text-anchor="middle">LEAF 03</text><text x="434" y="261" text-anchor="middle">CLASS B</text>
            <text x="594" y="246" text-anchor="middle">LEAF 04</text><text x="594" y="261" text-anchor="middle">CLASS A</text>
          </g>
          <g class="model-labels">
            <text x="184" y="113">YES</text><text x="522" y="113">NO</text>
            <text x="76" y="307">ROOT → SPLITS → LEAF</text>
            <text x="644" y="307" text-anchor="end">PIECEWISE CONSTANT PREDICTION</text>
          </g>
        </svg>
      `,
    },
    "neural-networks": {
      index: "05",
      title: "Feed-forward neural network",
      caption: "Layers alternate learned linear maps with nonlinear activations, building useful features before the final prediction.",
      profile: [
        ["Task", "General prediction"],
        ["Learns", "Layer weights"],
        ["Geometry", "Composed nonlinear map"],
        ["Watch", "Scale + optimization"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Feed-forward neural network with input, two hidden layers, and output">
          <g class="model-network-lines">
            <path d="M116 91L286 67M116 91L286 125M116 91L286 183M116 91L286 241" />
            <path d="M116 157L286 67M116 157L286 125M116 157L286 183M116 157L286 241" />
            <path d="M116 223L286 67M116 223L286 125M116 223L286 183M116 223L286 241" />
            <path d="M286 67L454 99M286 67L454 157M286 67L454 215M286 125L454 99M286 125L454 157M286 125L454 215" />
            <path d="M286 183L454 99M286 183L454 157M286 183L454 215M286 241L454 99M286 241L454 157M286 241L454 215" />
            <path d="M454 99L614 157M454 157L614 157M454 215L614 157" />
          </g>
          <g class="model-network-nodes">
            <circle cx="116" cy="91" r="13" /><circle cx="116" cy="157" r="13" /><circle cx="116" cy="223" r="13" />
            <circle cx="286" cy="67" r="13" /><circle cx="286" cy="125" r="13" /><circle cx="286" cy="183" r="13" /><circle cx="286" cy="241" r="13" />
            <circle cx="454" cy="99" r="13" /><circle cx="454" cy="157" r="13" /><circle cx="454" cy="215" r="13" />
            <circle class="model-output-node" cx="614" cy="157" r="17" />
          </g>
          <g class="model-labels model-labels-centered">
            <text x="116" y="48">INPUT</text><text x="286" y="298">HIDDEN 01</text>
            <text x="454" y="298">HIDDEN 02</text><text x="614" y="48">OUTPUT</text>
            <text x="116" y="312">x</text><text x="286" y="312">σ(W₁x + b₁)</text>
            <text x="454" y="312">σ(W₂h + b₂)</text><text x="614" y="312">ŷ</text>
          </g>
        </svg>
      `,
    },
    "attention-mechanisms": {
      index: "06",
      title: "Scaled dot-product attention",
      caption: "Each query scores every key; softmax turns those scores into weights used to mix the value vectors.",
      profile: [
        ["Task", "Mix context"],
        ["Learns", "Q, K, V projections"],
        ["Geometry", "Token-to-token weights"],
        ["Watch", "Masking + O(n²) cost"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Query key and value matrices flowing through attention scores and a weighted sum">
          <g class="model-flow-lines">
            <path d="M106 96H215M106 157H215M106 218H215" />
            <path d="M298 96H354V138M298 157H354M298 218H354V176" />
            <path d="M474 157H530" />
          </g>
          <g class="model-flow-node">
            <rect x="76" y="74" width="30" height="44" /><rect x="76" y="135" width="30" height="44" /><rect x="76" y="196" width="30" height="44" />
            <rect x="215" y="74" width="83" height="44" /><rect x="215" y="135" width="83" height="44" /><rect x="215" y="196" width="83" height="44" />
            <rect x="354" y="116" width="120" height="82" /><rect x="530" y="123" width="114" height="68" />
          </g>
          <g class="model-attention-grid">
            <rect x="374" y="132" width="18" height="18" /><rect x="394" y="132" width="18" height="18" /><rect x="414" y="132" width="18" height="18" /><rect x="434" y="132" width="18" height="18" />
            <rect x="374" y="152" width="18" height="18" /><rect x="394" y="152" width="18" height="18" /><rect x="414" y="152" width="18" height="18" /><rect x="434" y="152" width="18" height="18" />
            <rect x="374" y="172" width="18" height="18" /><rect x="394" y="172" width="18" height="18" /><rect x="414" y="172" width="18" height="18" /><rect x="434" y="172" width="18" height="18" />
          </g>
          <g class="model-node-labels">
            <text x="91" y="101" text-anchor="middle">X</text><text x="91" y="162" text-anchor="middle">X</text><text x="91" y="223" text-anchor="middle">X</text>
            <text x="256" y="101" text-anchor="middle">Q = XWq</text><text x="256" y="162" text-anchor="middle">K = XWk</text><text x="256" y="223" text-anchor="middle">V = XWv</text>
            <text x="587" y="152" text-anchor="middle">WEIGHTED</text><text x="587" y="169" text-anchor="middle">CONTEXT</text>
          </g>
          <g class="model-labels">
            <text x="354" y="101">SOFTMAX(QKᵀ / √d)</text>
            <text x="76" y="292">PROJECT</text><text x="256" y="292" text-anchor="middle">COMPARE</text>
            <text x="414" y="292" text-anchor="middle">NORMALIZE</text><text x="644" y="292" text-anchor="end">MIX V</text>
          </g>
        </svg>
      `,
    },
    "transformer-fundamentals": {
      index: "07",
      title: "Transformer block",
      caption: "A transformer block alternates token mixing through attention with feature mixing through an MLP, wrapping both in residual paths.",
      profile: [
        ["Task", "Model sequences"],
        ["Learns", "Attention + MLP weights"],
        ["Geometry", "Global token mixing"],
        ["Watch", "Context length + masking"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Transformer block with attention, residual connections, normalization, and feed-forward layers">
          <g class="model-flow-lines">
            <path d="M91 157H158M280 157H326M434 157H480M602 157H662" />
            <path d="M122 157V76H303V133M450 157V250H625V181" />
          </g>
          <g class="model-flow-node">
            <rect x="158" y="123" width="122" height="68" />
            <rect x="326" y="123" width="108" height="68" />
            <rect x="480" y="123" width="122" height="68" />
          </g>
          <g class="model-node-labels">
            <text x="219" y="151" text-anchor="middle">MULTI-HEAD</text><text x="219" y="169" text-anchor="middle">ATTENTION</text>
            <text x="380" y="151" text-anchor="middle">ADD +</text><text x="380" y="169" text-anchor="middle">NORM</text>
            <text x="541" y="151" text-anchor="middle">FEED-</text><text x="541" y="169" text-anchor="middle">FORWARD</text>
          </g>
          <g class="model-labels">
            <text x="76" y="151">TOKENS</text><text x="76" y="169">n × d</text>
            <text x="674" y="151" text-anchor="end">CONTEXTUAL</text><text x="674" y="169" text-anchor="end">TOKENS</text>
            <text x="201" y="64">RESIDUAL PATH 01</text><text x="505" y="270">RESIDUAL PATH 02</text>
            <text x="76" y="307">MIX TOKENS</text><text x="674" y="307" text-anchor="end">MIX FEATURES</text>
          </g>
        </svg>
      `,
    },
    "convolutional-neural-networks": {
      index: "08",
      title: "Convolutional neural network",
      caption: "Small shared filters scan the image, producing feature maps that grow more abstract before the final prediction.",
      profile: [
        ["Task", "Understand images"],
        ["Learns", "Shared filters"],
        ["Geometry", "Local receptive fields"],
        ["Watch", "Shape + stride"],
      ],
      svg: `
        <svg class="model-plate-svg" viewBox="0 0 720 330" role="img" aria-label="Image flowing through convolutional feature maps, pooling, and a classifier">
          <g class="model-flow-lines">
            <path d="M180 157H238M358 157H416M526 157H580" />
          </g>
          <g class="model-image-grid">
            <rect x="76" y="92" width="104" height="130" />
            <path d="M102 92V222M128 92V222M154 92V222M76 118H180M76 144H180M76 170H180M76 196H180" />
            <rect x="128" y="118" width="26" height="26" /><rect x="102" y="144" width="26" height="26" /><rect x="128" y="144" width="26" height="26" /><rect x="154" y="170" width="26" height="26" />
          </g>
          <g class="model-feature-stack">
            <rect x="238" y="105" width="96" height="116" /><rect x="250" y="97" width="96" height="116" /><rect x="262" y="89" width="96" height="116" />
            <path d="M286 89V205M310 89V205M334 89V205M262 118H358M262 147H358M262 176H358" />
            <rect x="416" y="118" width="86" height="92" /><rect x="428" y="110" width="86" height="92" /><rect x="440" y="102" width="86" height="92" />
            <path d="M461 102V194M483 102V194M504 102V194M440 125H526M440 148H526M440 171H526" />
          </g>
          <g class="model-flow-node">
            <rect x="580" y="122" width="72" height="70" />
          </g>
          <g class="model-node-labels">
            <text x="616" y="151" text-anchor="middle">CLASS</text><text x="616" y="169" text-anchor="middle">SCORES</text>
          </g>
          <g class="model-labels model-labels-centered">
            <text x="128" y="64">IMAGE</text><text x="298" y="64">CONV + RELU</text>
            <text x="471" y="64">POOL / CONV</text><text x="616" y="64">HEAD</text>
            <text x="128" y="272">H × W × C</text><text x="298" y="272">FEATURE MAPS</text>
            <text x="471" y="272">LOCAL PATTERNS</text><text x="616" y="272">ŷ</text>
          </g>
        </svg>
      `,
    },
  };

  function renderModelPlate(moduleId) {
    const plate = MODEL_PLATES[moduleId];
    if (!plate) return "";
    const profile = plate.profile
      .map(
        ([label, value]) => `
          <div class="model-plate-stat">
            <dt>${escapeHtml(label)}</dt>
            <dd>${escapeHtml(value)}</dd>
          </div>
        `,
      )
      .join("");
    return `
      <figure class="model-plate" id="model-plate">
        <header class="model-plate-head">
          <div>
            <span class="model-plate-index">Plate ${escapeHtml(plate.index)}</span>
            <h2>${escapeHtml(plate.title)}</h2>
          </div>
          <span class="model-plate-type">Model at a glance</span>
        </header>
        <div class="model-plate-canvas">${plate.svg}</div>
        <figcaption>${escapeHtml(plate.caption)}</figcaption>
        <dl class="model-plate-profile">${profile}</dl>
      </figure>
    `;
  }

  function renderLessonSection(section, problemLookup, root) {
    return `
      <section class="reader-section" id="lesson-${escapeHtml(section.id)}">
        <h2>${escapeHtml(section.title)}</h2>
        ${renderSectionBody(section.body)}
        ${renderSectionList(section.keyIdeas, "reader-key-list", false, "Key ideas")}
        ${renderSectionList(section.steps, "reader-steps", true, "Steps")}
        ${section.note ? `<div class="reader-callout">${escapeHtml(section.note)}</div>` : ""}
        ${renderSectionLinks(section.links, root)}
        ${renderMathBlock(section.math)}
        ${renderCodeBlock(section.code)}
        ${renderFocusProblem(section.focusProblem, problemLookup)}
        ${renderSimilarProblems(section.problems, problemLookup, root)}
      </section>
    `;
  }

  function renderModuleReader(module, lesson, context) {
    const bookmarked = context.appState.bookmarks.includes(module.id);
    const modelPlate = renderModelPlate(module.id);
    const problemLookup = new Map(context.problems.map((problem) => [problem.id, problem]));
    const section = context.ordering.sectionOrdering[module.section];
    const stageModules = section.chapters.flatMap((chapter) => chapter.items);
    const moduleIndex = stageModules.indexOf(module.id);
    const toc = lesson.sections
      .map((section) => `<a href="#lesson-${escapeHtml(section.id)}">${escapeHtml(section.title)}</a>`)
      .join("");
    const sections = lesson.sections
      .map((section) => renderLessonSection(section, problemLookup, context.root))
      .join("");
    const logoMark = `<img class="reader-logo-mark" src="${escapeHtml(`${context.root || ""}public/assets/logo.svg`)}" alt="" aria-hidden="true" width="32" height="32" />`;
    const sidebarChapters = section.chapters
      .map(
        (chapter) => `
          <details class="reader-chapter ${chapter.items.includes(module.id) ? "active" : ""}" open>
            <summary>${escapeHtml(chapter.name)}</summary>
            <ol>
              ${chapter.items
                .map((moduleId) => {
                  const item = context.moduleLookup.get(moduleId);
                  const active = moduleId === module.id;
                  return `
                    <li class="${active ? "active" : ""}">
                      <a class="${active ? "active" : ""}" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(moduleId)}`)}" data-open-module="${escapeHtml(moduleId)}"${active ? ` aria-current="page"` : ""}>
                        <span class="reader-nav-dot" aria-hidden="true"></span>
                        <span class="reader-nav-title">${escapeHtml(item ? item.title : moduleId)}</span>
                      </a>
                    </li>
                  `;
                })
                .join("")}
            </ol>
          </details>
        `,
      )
      .join("");
    const stageMenu = context.ordering.sections
      .map((stageId) => {
        const stage = context.ordering.sectionOrdering[stageId];
        if (!stage) return "";
        const firstChapter = stage.chapters.find((chapter) => chapter.items.length);
        const firstModule = firstChapter ? firstChapter.items[0] : "";
        const active = stageId === module.section;
        return `
          <a class="${active ? "active" : ""}" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(firstModule)}`)}" data-open-module="${escapeHtml(firstModule)}">
            ${escapeHtml(stage.label)}
          </a>
        `;
      })
      .join("");
    const outcomes = module.outcomes
      .map((outcome) => `<li>${escapeHtml(outcome)}</li>`)
      .join("");

    const pageNav = `
      <nav class="reader-pagenav" aria-label="Module navigation">
        ${
          context.prev
            ? `<a class="reader-pagenav-card" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.prev.id)}`)}" data-open-module="${escapeHtml(context.prev.id)}">
                <small>← Previous</small>
                <strong>${escapeHtml(context.prev.title)}</strong>
              </a>`
            : `<span></span>`
        }
        ${
          context.next
            ? `<a class="reader-pagenav-card next" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.next.id)}`)}" data-open-module="${escapeHtml(context.next.id)}">
                <small>Next →</small>
                <strong>${escapeHtml(context.next.title)}</strong>
              </a>`
            : `<span></span>`
        }
      </nav>
    `;

    return `
      <aside class="reader-sidenav" id="reader-sidenav" aria-label="${escapeHtml(section.label)} modules">
        <div class="reader-nav-top">
          <a class="reader-logo" href="${escapeHtml(`${context.root || "../"}dashboard/`)}">
            ${logoMark}
            <strong>USAAIO Guide</strong>
          </a>
          <button class="reader-nav-toggle" type="button" data-reader-nav aria-controls="reader-sidenav" aria-expanded="true" aria-label="Collapse sidebar" title="Collapse sidebar">
            Close
          </button>
        </div>
        <details class="reader-stage">
          <summary>${escapeHtml(section.label)}</summary>
          <div class="reader-stage-menu">${stageMenu}</div>
        </details>
        <div class="reader-nav-scroll">
          ${sidebarChapters}
        </div>
        <div class="reader-nav-footer">
          <a href="${escapeHtml(`${context.root || ""}problems/`)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            Problems
          </a>
          <a href="${escapeHtml(`${context.root || ""}contact/`)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Contact Us
          </a>
          <button class="reader-theme-toggle theme-toggle" type="button" data-theme-toggle>
            <span class="theme-toggle-icon" aria-hidden="true"></span>
          </button>
        </div>
      </aside>
      <button class="reader-nav-backdrop" type="button" data-reader-nav aria-controls="reader-sidenav" aria-expanded="true" aria-label="Close contents"></button>
      <button class="reader-nav-fab" type="button" data-reader-nav aria-controls="reader-sidenav" aria-expanded="true" aria-label="Open sidebar" title="Open sidebar">
        Contents
      </button>
      <article class="reader-article">
        <header class="reader-head">
          <p class="reader-kicker">${escapeHtml(section.label)} · Module ${escapeHtml(moduleIndex + 1)} of ${escapeHtml(stageModules.length)}</p>
          <h1>${escapeHtml(module.title)}</h1>
          <p class="reader-lede">${escapeHtml(module.summary)}</p>
          <div class="reader-toolbar">
            <span class="reader-chip accent">${escapeHtml(module.level)}</span>
            <span class="reader-toolbar-gap" aria-hidden="true"></span>
            <button class="bookmark-button ${bookmarked ? "active" : ""}" type="button" data-bookmark-module="${escapeHtml(module.id)}" aria-pressed="${bookmarked ? "true" : "false"}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21 12 17 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" fill="${bookmarked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
              ${bookmarked ? "Saved" : "Save"}
            </button>
          </div>
        </header>
        <section class="reader-section" id="lesson-outcomes">
          <h2>Learning Outcomes</h2>
          <ul class="reader-key-list">${outcomes}</ul>
        </section>
        ${modelPlate}
        ${sections}
        ${pageNav}
      </article>
      <aside class="reader-toc-panel">
        <nav class="article-toc" aria-label="Lesson table of contents">
          <h2>On this page</h2>
          <a href="#lesson-outcomes">Learning Outcomes</a>
          ${modelPlate ? `<a href="#model-plate">Model at a glance</a>` : ""}
          ${toc}
        </nav>
      </aside>
    `;
  }

  function renderPlannedModule(module, context) {
    const matrix = context.ordering.curriculumMatrix;
    const round = matrix.rounds.find((item) => item.id === module.round);
    const subject = matrix.subjects.find((item) => item.code === module.subjectCode);
    const stageMenu = matrix.rounds
      .map(
        (item) => `
          <a class="${item.id === module.round ? "active" : ""}" href="${escapeHtml(`${context.root || ""}${item.route}`)}">
            ${escapeHtml(item.label)}
          </a>
        `,
      )
      .join("");
    const subjectModules = subject.modules
      .map((item) => {
        const targetId = item.lectureId || item.code.toLowerCase();
        const active = item.code === module.code;
        return `
          <li class="${active ? "active" : ""}">
            <a class="${active ? "active" : ""}" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(targetId)}`)}" data-open-module="${escapeHtml(targetId)}"${active ? ` aria-current="page"` : ""}>
              <span class="reader-nav-dot" aria-hidden="true"></span>
              <span class="reader-nav-title">${escapeHtml(item.title)}</span>
            </a>
          </li>
        `;
      })
      .join("");
    const logoMark = `<img class="reader-logo-mark" src="${escapeHtml(`${context.root || ""}public/assets/logo.svg`)}" alt="" aria-hidden="true" width="32" height="32" />`;

    return `
      <aside class="reader-sidenav" id="reader-sidenav" aria-label="${escapeHtml(subject.label)} modules">
        <div class="reader-nav-top">
          <a class="reader-logo" href="${escapeHtml(`${context.root || "../"}dashboard/`)}">
            ${logoMark}
            <strong>USAAIO Guide</strong>
          </a>
          <button class="reader-nav-toggle" type="button" data-reader-nav aria-controls="reader-sidenav" aria-expanded="true" aria-label="Collapse sidebar" title="Collapse sidebar">
            Close
          </button>
        </div>
        <details class="reader-stage" open>
          <summary>${escapeHtml(round.label)}</summary>
          <div class="reader-stage-menu">${stageMenu}</div>
        </details>
        <div class="reader-nav-scroll">
          <details class="reader-chapter active" open>
            <summary>${escapeHtml(subject.code)} · ${escapeHtml(subject.label)}</summary>
            <ol>${subjectModules}</ol>
          </details>
        </div>
        <div class="reader-nav-footer">
          <a href="${escapeHtml(`${context.root || ""}roadmap/`)}">Curriculum</a>
          <a href="${escapeHtml(`${context.root || ""}contact/`)}">Contact Us</a>
          <button class="reader-theme-toggle theme-toggle" type="button" data-theme-toggle>
            <span class="theme-toggle-icon" aria-hidden="true"></span>
          </button>
        </div>
      </aside>
      <button class="reader-nav-backdrop" type="button" data-reader-nav aria-controls="reader-sidenav" aria-expanded="true" aria-label="Close contents"></button>
      <button class="reader-nav-fab" type="button" data-reader-nav aria-controls="reader-sidenav" aria-expanded="true" aria-label="Open sidebar" title="Open sidebar">
        Contents
      </button>
      <article class="reader-article">
        <header class="reader-head">
          <p class="reader-kicker">${escapeHtml(round.label)} · ${escapeHtml(module.code)}</p>
          <h1>${escapeHtml(module.title)}</h1>
        </header>
        <section class="reader-section reader-progress-state">
          <h2>In progress</h2>
        </section>
      </article>
    `;
  }


  function plannerKey(item) {
    return `${item.type}:${item.id}`;
  }

  function plannerBlock(item, context) {
    if (item.type === "module") {
      const module = context.moduleLookup.get(item.id);
      if (!module) return null;
      const section = context.ordering.sectionOrdering[module.section];
      return {
        title: module.title,
        meta: `${section ? section.label : module.section} · ${module.level}`,
        href: `${context.root || ""}module/?id=${encodeURIComponent(module.id)}`,
        external: false,
      };
    }
    const problem = context.problemLookup.get(item.id);
    if (!problem) return null;
    const isEditorLink = Boolean(problem.url) && problem.url.startsWith("/editor/");
    return {
      title: problem.title,
      meta: `${problem.difficulty} · ${problem.source}`,
      href: isEditorLink ? `${context.root || ""}${problem.url.slice(1)}` : problem.url,
      external: Boolean(problem.url) && !isEditorLink,
    };
  }

  function renderPlannerLibrary(tab, query, plan, context) {
    const inPlan = new Set(plan.map(plannerKey));
    const normalizedQuery = (query || "").trim().toLowerCase();
    const source =
      tab === "problem"
        ? context.problems.map((problem) => ({ type: "problem", id: problem.id }))
        : context.moduleOrder.map((module) => ({ type: "module", id: module.id }));
    const blocks = source
      .map((item) => ({ item, block: plannerBlock(item, context) }))
      .filter(({ block }) => {
        if (!block) return false;
        if (!normalizedQuery) return true;
        return `${block.title} ${block.meta}`.toLowerCase().includes(normalizedQuery);
      })
      .map(({ item, block }) => {
        const added = inPlan.has(plannerKey(item));
        return `
          <div class="plan-block plan-type-${escapeHtml(item.type)} ${added ? "in-plan" : ""}" draggable="${added ? "false" : "true"}"
            data-plan-source data-plan-type="${escapeHtml(item.type)}" data-plan-id="${escapeHtml(item.id)}">
            <span class="plan-grip" aria-hidden="true"></span>
            <span class="plan-block-copy">
              <strong>${escapeHtml(block.title)}</strong>
              <small>${escapeHtml(block.meta)}</small>
            </span>
            <button class="plan-add" type="button" data-plan-add aria-label="${added ? "Already in plan" : `Add ${escapeHtml(block.title)} to plan`}" ${added ? "disabled" : ""}>${added ? "✓" : "+"}</button>
          </div>
        `;
      })
      .join("");
    return blocks || `<p class="empty-state">No blocks match that search.</p>`;
  }

  function renderPlannerBoard(plan, context) {
    if (!plan.length) {
      return `
        <li class="planner-empty">
          <strong>Your plan is empty.</strong>
          <span>Drag blocks here from the library, or use the + buttons.</span>
        </li>
      `;
    }
    return plan
      .map((item, index) => {
        const block = plannerBlock(item, context);
        if (!block) return "";
        return `
          <li class="plan-block plan-block-board plan-type-${escapeHtml(item.type)}" draggable="true" data-plan-index="${index}">
            <span class="plan-order" aria-hidden="true">${index + 1}</span>
            <span class="plan-block-copy">
              <strong>${escapeHtml(block.title)}</strong>
              <small>${escapeHtml(item.type === "module" ? "Topic" : "Problem")} · ${escapeHtml(block.meta)}</small>
            </span>
            <span class="plan-actions">
              <button class="plan-tool" type="button" data-plan-move="up" data-plan-target="${index}" aria-label="Move up" ${index === 0 ? "disabled" : ""}>↑</button>
              <button class="plan-tool" type="button" data-plan-move="down" data-plan-target="${index}" aria-label="Move down" ${index === plan.length - 1 ? "disabled" : ""}>↓</button>
              <a class="plan-tool plan-open" href="${escapeHtml(block.href)}" ${block.external ? 'target="_blank" rel="noreferrer"' : ""} aria-label="Open ${escapeHtml(block.title)}">Open</a>
              <button class="plan-tool plan-remove" type="button" data-plan-remove="${index}" aria-label="Remove ${escapeHtml(block.title)} from plan">×</button>
            </span>
          </li>
        `;
      })
      .join("");
  }

  function renderPager(currentPage, totalPages) {
    if (totalPages <= 1) return "";
    const windowSize = 2;
    const pages = [];
    for (let page = 1; page <= totalPages; page += 1) {
      if (page === 1 || page === totalPages || Math.abs(page - currentPage) <= windowSize) {
        pages.push(page);
      } else if (pages[pages.length - 1] !== "gap") {
        pages.push("gap");
      }
    }
    const numbers = pages
      .map((page) =>
        page === "gap"
          ? `<span class="pager-gap" aria-hidden="true">…</span>`
          : `<button class="pager-button ${page === currentPage ? "active" : ""}" type="button" data-problem-page="${page}" ${
              page === currentPage ? 'aria-current="page"' : ""
            }>${page}</button>`,
      )
      .join("");
    return `
      <button class="pager-button pager-step" type="button" data-problem-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""} aria-label="Previous page">←</button>
      ${numbers}
      <button class="pager-button pager-step" type="button" data-problem-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""} aria-label="Next page">→</button>
    `;
  }

  function renderProblemCards(problems, moduleLookup, appState, root = "") {
    const starred = new Set(appState.starredProblems || []);
    return problems
      .map((problem) => {
        const module = moduleLookup.get(problem.moduleId);
        const status = appState.problemStatus[problem.id] || "not-started";
        const isEditorLink = Boolean(problem.url) && problem.url.startsWith("/editor/");
        const href = isEditorLink ? `${root}${problem.url.slice(1)}` : problem.url;
        const isStarred = starred.has(problem.id);
        // The whole card is the click target: an overlay anchor covers it, and the
        // status/star buttons and module links sit above it so they still work.
        const cardOverlay = problem.url
          ? `<a
              class="pcard-link"
              href="${escapeHtml(href)}"${isEditorLink ? "" : ' target="_blank" rel="noreferrer"'}
              aria-label="${escapeHtml(problem.title)}"
            ></a>`
          : `<button
              class="pcard-link"
              type="button"
              data-reveal-problem="${escapeHtml(problem.id)}"
              aria-controls="answer-${escapeHtml(problem.id)}"
              aria-expanded="false"
              aria-label="Show answer for ${escapeHtml(problem.title)}"
            ></button>`;
        return `
          <article class="pcard" data-problem-row="${escapeHtml(problem.id)}">
            ${cardOverlay}
            <div class="pcard-title-cell">
              <small>${escapeHtml(problem.source)}</small>
              <h3 class="pcard-title">${escapeHtml(problem.title)}</h3>
            </div>
            <a class="pcard-area" href="${escapeHtml(`${root}module/?id=${encodeURIComponent(problem.moduleId)}`)}" data-open-module="${escapeHtml(problem.moduleId)}">
              ${escapeHtml(module ? module.title : problem.moduleId)}
            </a>
            <span class="pcard-round">${escapeHtml(module ? (module.section === "camp" ? "Round 3" : module.section === "advanced" ? "Advanced" : module.section.replace("round", "Round ")) : "—")}</span>
            <span class="pcard-difficulty">${escapeHtml(problem.difficulty)}</span>
            <div class="pcard-actions">
              <button
                class="pcard-star ${isStarred ? "active" : ""}"
                type="button"
                data-star-problem="${escapeHtml(problem.id)}"
                aria-pressed="${isStarred ? "true" : "false"}"
                aria-label="${isStarred ? "Unstar" : "Star"} ${escapeHtml(problem.title)}"
              >${isStarred ? "Saved" : "Save"}</button>
              <button
                class="pcard-status"
                type="button"
                data-cycle-problem-status="${escapeHtml(problem.id)}"
                data-status="${escapeHtml(status)}"
                title="${status === "complete" ? "Completed — click to clear" : "Click to mark completed"}"
                aria-pressed="${status === "complete" ? "true" : "false"}"
                aria-label="${status === "complete" ? "Clear completed status for" : "Mark"} ${escapeHtml(problem.title)}${status === "complete" ? "" : " completed"}"
              >${status === "complete" ? "Done" : "Mark done"}</button>
            </div>
            <div class="problem-answer" id="answer-${escapeHtml(problem.id)}" hidden>${escapeHtml(problem.answer)}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderSearchResults(results) {
    return results
      .map(
        (result) => `
          <article class="search-result-card" data-search-type="${escapeHtml(result.type)}">
            <div>
              <span class="card-kicker">${escapeHtml(result.type)} - ${escapeHtml(result.meta)}</span>
              <h3>${escapeHtml(result.title)}</h3>
              <p>${escapeHtml(result.body)}</p>
            </div>
            <a class="button-lite" href="${escapeHtml(result.href)}" ${result.external ? 'target="_blank" rel="noreferrer"' : ""}>
              Open
            </a>
          </article>
        `,
      )
      .join("");
  }

  function renderContestArena(contests, activeContest, problems, appState) {
    const contest = activeContest || contests[0];
    const contestTabs = contests
      .map(
        (item) => `
          <button class="tab-button ${item.id === contest.id ? "active" : ""}" type="button" data-select-contest="${escapeHtml(item.id)}">
            ${escapeHtml(item.title)}
          </button>
        `,
      )
      .join("");
    const contestProblems = contest.problemIds.map((id) => problems.find((problem) => problem.id === id)).filter(Boolean);
    const runHistory = appState.contestRuns
      .filter((run) => run.contestId === contest.id)
      .slice(0, 3)
      .map(
        (run) => `
          <li>
            <strong>${escapeHtml(run.score)}</strong>
            <span>${escapeHtml(new Date(run.completedAt).toLocaleString())}</span>
          </li>
        `,
      )
      .join("");

    return `
      <div class="tab-list">${contestTabs}</div>
      <div class="contest-card">
        <div class="contest-head">
          <div>
            <h3>${escapeHtml(contest.title)}</h3>
            <p>${escapeHtml(contest.description)}</p>
          </div>
          <span class="contest-timer" id="contestTimer">${escapeHtml(contest.durationMinutes)}:00</span>
        </div>
        <div class="contest-actions">
          <button class="complete-button" type="button" data-start-contest="${escapeHtml(contest.id)}">Start Timer</button>
          <button class="complete-button" type="button" data-score-contest="${escapeHtml(contest.id)}">Record Checked Problems</button>
        </div>
        <ol class="contest-problems">
          ${contestProblems
            .map((problem) => {
              const checked = appState.problemStatus[problem.id] === "complete" ? "checked" : "";
              return `
                <li>
                  <label>
                    <input type="checkbox" data-contest-check="${escapeHtml(problem.id)}" ${checked} />
                    <span>
                      <strong>${escapeHtml(problem.title)}</strong>
                      ${escapeHtml(problem.difficulty)} - ${escapeHtml(problem.prompt)}
                    </span>
                  </label>
                </li>
              `;
            })
            .join("")}
        </ol>
        <h4>Recent Attempts</h4>
        <ul class="run-list">${runHistory || "<li><span>No attempts for this set yet.</span></li>"}</ul>
      </div>
    `;
  }

  function renderResources(resources) {
    return resources
      .map(
        (resource) => `
          <article class="resource-card">
            <small>${escapeHtml(resource.type)}</small>
            <h3>${escapeHtml(resource.title)}</h3>
            <p>${escapeHtml(resource.summary)}</p>
            <a href="${escapeHtml(resource.href)}" target="_blank" rel="noreferrer">Open resource</a>
          </article>
        `,
      )
      .join("");
  }

  function renderSeason(phases) {
    return phases
      .map(
        (phase) => `
          <article>
            <span>${escapeHtml(phase.date)}</span>
            <h3>${escapeHtml(phase.title)}</h3>
            <p>${escapeHtml(phase.body)}</p>
          </article>
        `,
      )
      .join("");
  }

  function renderChecklist(items) {
    return items
      .map(
        (item, index) => `
          <label class="check-item">
            <input type="checkbox" data-check="${index}" />
            <span>${escapeHtml(item)}</span>
          </label>
        `,
      )
      .join("");
  }

  window.USAAIO_RENDERERS = {
    STATUS_LABELS,
    escapeHtml,
    renderFilterChips,
    renderSearchFilters,
    renderSectionProgress,
    renderSectionTimeline,
    renderModuleCard,
    renderCurriculumMap,
    renderPlannedModule,
    renderDashboard,
    renderModuleReader,
    renderPlannerLibrary,
    renderPlannerBoard,
    renderPager,
    renderProblemCards,
    renderSearchResults,
    renderContestArena,
    renderResources,
    renderSeason,
    renderChecklist,
  };
})();
