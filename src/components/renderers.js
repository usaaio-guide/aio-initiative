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

  function renderProblemFilters(difficulties, activeFilter) {
    const allChip = `<button class="filter-chip ${activeFilter === "all" ? "active" : ""}" type="button" data-problem-filter="all">All</button>`;
    return (
      allChip +
      difficulties
        .map((difficulty) => {
          const active = activeFilter === difficulty ? "active" : "";
          return `<button class="filter-chip ${active}" type="button" data-problem-filter="${escapeHtml(difficulty)}">${escapeHtml(difficulty)}</button>`;
        })
        .join("")
    );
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
        <div class="meter-track"><span class="meter-fill" style="width: ${escapeHtml(percent)}%"></span></div>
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
            const status = appState.moduleStatus[moduleId] || "not-started";
            const title = module ? module.title : moduleId;
            const summary = module ? module.summary : "";
            const meta = module ? `${module.level} - ${module.time}` : "";
            const href = `${root}module/?id=${encodeURIComponent(moduleId)}`;
            return `
              <li>
                <a class="topic-row" href="${escapeHtml(href)}" data-open-module="${escapeHtml(moduleId)}">
                  <span class="topic-index ${status === "complete" ? "done" : ""}">${topicIndex + 1}</span>
                  <span class="topic-copy">
                    <strong>${escapeHtml(title)}</strong>
                    <small>${escapeHtml(meta)}</small>
                    <em>${escapeHtml(summary)}</em>
                  </span>
                  <span class="mini-status status-${escapeHtml(status)}">${escapeHtml(STATUS_LABELS[status])}</span>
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
    const status = appState.moduleStatus[module.id] || "not-started";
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
          <select class="status-select" data-module-status="${escapeHtml(module.id)}" aria-label="Module status for ${escapeHtml(module.title)}">
            ${statusOptions(status)}
          </select>
          <span class="time-pill">${escapeHtml(module.time)}</span>
        </div>
      </article>
    `;
  }

  function dateKey(date) {
    return date.toISOString().slice(0, 10);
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
      if (!entry.at) return;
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
        return `<span class="activity-square level-${level}" title="${escapeHtml(key)}: ${escapeHtml(count)} activities"></span>`;
      })
      .join("");

    const recent = activityLog.slice(0, 4);
    const recentList = recent.length
      ? recent
          .map((entry) => {
            const status = STATUS_LABELS[entry.status] || entry.status || "Updated";
            const type = entry.type === "problem" ? "Practice" : entry.type === "module" ? "Module" : "Contest";
            const date = entry.at ? new Date(entry.at).toLocaleDateString() : "";
            return `
              <li>
                <strong>${escapeHtml(type)}: ${escapeHtml(entryTitle(entry, context))}</strong>
                <span>${escapeHtml(status)}${date ? ` - ${escapeHtml(date)}` : ""}</span>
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
    const continueModule = lastModule || nextModules[0] || context.moduleOrder[0];
    const activity = buildActivity(appState, context);
    const modulePercent = stats.modules.total ? Math.round((stats.modules.complete / stats.modules.total) * 100) : 0;
    const problemPercent = stats.problems.total ? Math.round((stats.problems.complete / stats.problems.total) * 100) : 0;

    const upNext = nextModules.length
      ? nextModules
          .map(
            (module) => `
              <button class="queue-item" type="button" data-open-module="${escapeHtml(module.id)}">
                <strong>${escapeHtml(module.title)}</strong>
                <span>${escapeHtml(module.level)} - ${escapeHtml(module.time)}</span>
              </button>
            `,
          )
          .join("")
      : `<p class="muted-copy">All modules complete.</p>`;

    const bookmarkList = bookmarkedModules.length
      ? bookmarkedModules
          .slice(0, 4)
          .map(
            (module) => `
              <button class="queue-item compact" type="button" data-open-module="${escapeHtml(module.id)}">
                <strong>${escapeHtml(module.title)}</strong>
              </button>
            `,
          )
          .join("")
      : `<p class="muted-copy">No bookmarks yet.</p>`;

    const runList = recentRuns.length
      ? recentRuns
          .slice(0, 4)
          .map(
            (run) => `
              <li>
                <strong>${escapeHtml(run.title)}</strong>
                <span>${escapeHtml(run.score)} checked - ${escapeHtml(new Date(run.completedAt).toLocaleDateString())}</span>
              </li>
            `,
          )
          .join("")
      : `<li><span>No contest attempts yet.</span></li>`;

    return `
      <section class="dash-hero">
        <div>
          <h1>Welcome back</h1>
          <p>Your last opened module is "${escapeHtml(continueModule.title)}".</p>
        </div>
        <button class="dashboard-continue" type="button" data-open-module="${escapeHtml(continueModule.id)}">
          Continue learning
        </button>
      </section>
      <div class="kpi-grid">
        ${kpiTile("Modules completed", stats.modules.complete, stats.modules.total, modulePercent)}
        ${kpiTile("Problems completed", stats.problems.complete, stats.problems.total, problemPercent)}
        ${kpiTile("Day streak", activity.streak, "", null)}
        ${kpiTile("Bookmarks", bookmarkedModules.length, "", null)}
      </div>
      <article class="dashboard-card activity-card">
        <div class="activity-head">
          <h2>Activity</h2>
          <div class="activity-legend" aria-hidden="true">
            <span>Less</span>
            <i class="activity-square level-0"></i>
            <i class="activity-square level-1"></i>
            <i class="activity-square level-2"></i>
            <i class="activity-square level-3"></i>
            <i class="activity-square level-4"></i>
            <span>More</span>
          </div>
        </div>
        <div class="activity-scroll">
          <div class="activity-months"><span>${activity.monthLabels}</span></div>
          <div class="activity-heatmap" aria-label="Recent activity by day">${activity.squares}</div>
        </div>
      </article>
      <div class="dashboard-list-grid">
        <article class="dashboard-card dash-next">
          <h2>Up next</h2>
          <div class="queue-list">${upNext}</div>
        </article>
        <article class="dashboard-card activity-details">
          <h2>Recent activity</h2>
          <ul>${activity.recentList}</ul>
        </article>
        <article class="dashboard-card">
          <h2>Bookmarks</h2>
          <div class="queue-list">${bookmarkList}</div>
        </article>
        <article class="dashboard-card">
          <h2>Recent contest runs</h2>
          <ul class="run-list">${runList}</ul>
        </article>
      </div>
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
        <div class="reader-code-title">
          <span>${escapeHtml(language)}</span>
          <strong>Implementation</strong>
        </div>
        <pre>${rawLines
          .map((line, index) => `<span><b>${escapeHtml(index + 1)}</b><code>${escapeHtml(line || " ")}</code></span>`)
          .join("")}</pre>
      </div>
    `;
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

  function renderLessonSection(section, problemLookup, root) {
    return `
      <section class="reader-section" id="lesson-${escapeHtml(section.id)}">
        <h2>${escapeHtml(section.title)}</h2>
        ${renderSectionBody(section.body)}
        ${renderSectionList(section.keyIdeas, "reader-key-list", false, "Key ideas")}
        ${renderSectionList(section.steps, "reader-steps", true, "Steps")}
        ${section.note ? `<div class="reader-callout">${escapeHtml(section.note)}</div>` : ""}
        ${renderSectionLinks(section.links, root)}
        ${renderCodeBlock(section.code)}
        ${renderFocusProblem(section.focusProblem, problemLookup)}
        ${renderSimilarProblems(section.problems, problemLookup, root)}
      </section>
    `;
  }

  function renderModuleReader(module, lesson, context) {
    const status = context.appState.moduleStatus[module.id] || "not-started";
    const bookmarked = context.appState.bookmarks.includes(module.id);
    const relatedProblems = context.problems.filter((problem) => problem.moduleId === module.id);
    const problemLookup = new Map(context.problems.map((problem) => [problem.id, problem]));
    const section = context.ordering.sectionOrdering[module.section];
    const stageModules = section.chapters.flatMap((chapter) => chapter.items);
    const moduleIndex = stageModules.indexOf(module.id);
    const completeInStage = stageModules.filter((moduleId) => context.appState.moduleStatus[moduleId] === "complete").length;
    const stageProgress = stageModules.length ? Math.round((completeInStage / stageModules.length) * 100) : 0;
    const toc = lesson.sections
      .map((section) => `<a href="#lesson-${escapeHtml(section.id)}">${escapeHtml(section.title)}</a>`)
      .join("");
    const sections = lesson.sections
      .map((section) => renderLessonSection(section, problemLookup, context.root))
      .join("");
    const sidebarChapters = section.chapters
      .map(
        (chapter) => `
          <section class="reader-nav-chapter">
            <h3>${escapeHtml(chapter.name)}</h3>
            <ol>
              ${chapter.items
                .map((moduleId) => {
                  const item = context.moduleLookup.get(moduleId);
                  const itemStatus = context.appState.moduleStatus[moduleId] || "not-started";
                  const active = moduleId === module.id ? "active" : "";
                  return `
                    <li>
                      <a class="${active}" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(moduleId)}`)}" data-open-module="${escapeHtml(moduleId)}">
                        <span class="reader-nav-dot status-${escapeHtml(itemStatus)}" aria-hidden="true"></span>
                        <span>${escapeHtml(item ? item.title : moduleId)}</span>
                      </a>
                    </li>
                  `;
                })
                .join("")}
            </ol>
          </section>
        `,
      )
      .join("");
    const outcomes = module.outcomes
      .map((outcome) => `<li>${escapeHtml(outcome)}</li>`)
      .join("");
    const problemCards = relatedProblems.length
      ? relatedProblems
          .map(
            (problem) => {
              const problemStatus = context.appState.problemStatus[problem.id] || "not-started";
              const checked = problemStatus === "complete" ? "checked" : "";
              return `
              <div class="reader-practice-task ${checked ? "complete" : ""}">
                <label>
                  <input type="checkbox" data-practice-task="${escapeHtml(problem.id)}" ${checked} />
                  <span>
                    <b></b>
                    <span>
                      <strong>${escapeHtml(problem.title)}</strong>
                      <small>${escapeHtml(problem.difficulty)} - ${escapeHtml(problem.source)}</small>
                      <em>${escapeHtml(problem.prompt)}</em>
                    </span>
                  </span>
                </label>
                <button type="button" data-focus-problem="${escapeHtml(problem.id)}">Open</button>
              </div>
            `;
            },
          )
          .join("")
      : `<p class="muted-copy">No linked practice yet. Add problems in content/problems.js or content/problemBank.</p>`;

    const prevButton = context.prev
      ? `<a class="reader-step-link" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.prev.id)}`)}" data-open-module="${escapeHtml(context.prev.id)}">← Prev</a>`
      : `<span></span>`;
    const nextButton = context.next
      ? `<a class="reader-step-link" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.next.id)}`)}" data-open-module="${escapeHtml(context.next.id)}">Next →</a>`
      : `<span></span>`;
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
      <aside class="reader-left-nav">
        <a class="reader-logo" href="${escapeHtml(context.root || "../")}index.html">
          <img class="brand-mark" src="${escapeHtml(context.root || "../")}public/assets/logo.svg" alt="" aria-hidden="true" width="36" height="36" />
          <strong>USAAIO Guide</strong>
        </a>
        <div class="reader-stage-select">${escapeHtml(section.label)}</div>
        <nav class="reader-stage-nav" aria-label="${escapeHtml(section.label)} modules">${sidebarChapters}</nav>
        <div class="reader-left-footer">
          <a href="${escapeHtml(`${context.root || ""}problems/`)}">Problems</a>
          <a href="${escapeHtml(`${context.root || ""}contact/`)}">Contact Us</a>
        </div>
      </aside>
      <article class="reader-article">
        <div class="reader-topbar">
          ${prevButton}
          <nav class="reader-breadcrumb" aria-label="Breadcrumb">
            <a href="${escapeHtml(`${context.root || ""}index.html`)}">Home</a>
            <span>&rsaquo;</span>
            <a href="${escapeHtml(`${context.root || ""}${section.route}`)}">${escapeHtml(section.label)}</a>
            <span>&rsaquo;</span>
            <span>${escapeHtml(module.title)}</span>
          </nav>
          ${nextButton}
        </div>
        <header class="reader-head">
          <div class="reader-head-main">
            <h1>${escapeHtml(module.title)}</h1>
            <p class="reader-lede">${escapeHtml(module.summary)}</p>
            <div class="reader-meta">
              <span class="reader-chip accent">${escapeHtml(module.level)}</span>
              <span class="reader-chip">${escapeHtml(module.time)}</span>
              <span class="reader-chip">Module ${escapeHtml(moduleIndex + 1)} of ${escapeHtml(stageModules.length)} · ${escapeHtml(section.label)}</span>
            </div>
          </div>
          <div class="reader-head-side">
            <select class="status-select full" data-module-status="${escapeHtml(module.id)}">${statusOptions(status)}</select>
            <button class="bookmark-button ${bookmarked ? "active" : ""}" type="button" data-bookmark-module="${escapeHtml(module.id)}">
              ${bookmarked ? "★ Bookmarked" : "☆ Bookmark"}
            </button>
          </div>
        </header>
        <div class="reader-stage-progress" aria-label="${escapeHtml(section.label)} progress">
          <div class="meter-track"><span class="meter-fill" style="width: ${escapeHtml(stageProgress)}%"></span></div>
          <b>${escapeHtml(completeInStage)}/${escapeHtml(stageModules.length)} ${escapeHtml(section.label)} modules complete</b>
        </div>
        <section class="reader-section" id="lesson-outcomes">
          <h2>Learning Outcomes</h2>
          <ul>${outcomes}</ul>
        </section>
        ${sections}
        <section class="reader-section" id="lesson-practice-problems">
          <h2>Practice Problems</h2>
          <div class="reader-problem-list">${problemCards}</div>
        </section>
        ${pageNav}
      </article>
      <aside class="reader-toc-panel">
        <nav class="article-toc" aria-label="Lesson table of contents">
          <h2>On this page</h2>
          <a href="#lesson-outcomes">Learning Outcomes</a>
          ${toc}
          <a href="#lesson-practice-problems">Practice Problems</a>
        </nav>
      </aside>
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
        meta: `${section ? section.label : module.section} · ${module.time}`,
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

  function renderProblemRows(problems, moduleLookup, appState, root = "") {
    return problems
      .map((problem) => {
        const module = moduleLookup.get(problem.moduleId);
        const status = appState.problemStatus[problem.id] || "not-started";
        const isEditorLink = Boolean(problem.url) && problem.url.startsWith("/editor/");
        const href = isEditorLink ? `${root}${problem.url.slice(1)}` : problem.url;
        const difficultyClass = `difficulty-${escapeHtml(String(problem.difficulty).toLowerCase().replace(/\s+/g, "-"))}`;
        const meta = [module ? module.title : problem.moduleId, problem.source]
          .map((item) => `<span>${escapeHtml(item)}</span>`)
          .join('<i aria-hidden="true"></i>');
        const body = `
          <div class="problem-card-head">
            <h3>${escapeHtml(problem.title)}</h3>
            <span class="problem-chip ${difficultyClass}">${escapeHtml(problem.difficulty)}</span>
          </div>
          <p class="problem-card-prompt">${escapeHtml(problem.prompt)}</p>
          <div class="problem-card-meta">
            ${meta}
            <div class="tag-row">${problem.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          </div>
        `;
        const clickableBody = problem.url
          ? `<a class="problem-card-body" href="${escapeHtml(href)}"${isEditorLink ? "" : ' target="_blank" rel="noreferrer"'}>${body}</a>`
          : `<div class="problem-card-body">${body}</div>`;
        return `
          <article class="problem-card" data-problem-row="${escapeHtml(problem.id)}">
            ${clickableBody}
            <div class="problem-card-side">
              <select class="status-select full" data-problem-status="${escapeHtml(problem.id)}" aria-label="Status for ${escapeHtml(problem.title)}">
                ${statusOptions(status)}
              </select>
              ${problem.url ? "" : `<button class="link-button" type="button" data-reveal-problem="${escapeHtml(problem.id)}">Show answer</button>`}
              <div class="problem-answer" id="answer-${escapeHtml(problem.id)}" hidden>${escapeHtml(problem.answer)}</div>
            </div>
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
    renderProblemFilters,
    renderSearchFilters,
    renderSectionProgress,
    renderSectionTimeline,
    renderModuleCard,
    renderDashboard,
    renderModuleReader,
    renderPlannerLibrary,
    renderPlannerBoard,
    renderPager,
    renderProblemRows,
    renderSearchResults,
    renderContestArena,
    renderResources,
    renderSeason,
    renderChecklist,
  };
})();
