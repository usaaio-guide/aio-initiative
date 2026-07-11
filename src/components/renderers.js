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

  function renderOfficialFacts(facts) {
    return facts
      .map(
        (fact) => `
          <article>
            <strong>${escapeHtml(fact.title)}</strong>
            <span>${escapeHtml(fact.body)}</span>
          </article>
        `,
      )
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

  function renderGuideMap(ordering, moduleLookup, appState, root = "") {
    return ordering.sections
      .map((sectionId) => {
        const section = ordering.sectionOrdering[sectionId];
        const chapters = section.chapters
          .map(
            (chapter) => `
              <div class="map-chapter">
                <h4>${escapeHtml(chapter.name)}</h4>
                <p>${escapeHtml(chapter.description || "")}</p>
                <ol>
                  ${chapter.items
                    .map((moduleId) => {
                      const module = moduleLookup.get(moduleId);
                      const status = appState.moduleStatus[moduleId] || "not-started";
                      const moduleHref = `${root}module/?id=${encodeURIComponent(moduleId)}`;
                      return `
                        <li>
                          <a href="${escapeHtml(moduleHref)}" data-open-module="${escapeHtml(moduleId)}">${escapeHtml(module ? module.title : moduleId)}</a>
                          <span class="mini-status status-${escapeHtml(status)}">${escapeHtml(STATUS_LABELS[status])}</span>
                        </li>
                      `;
                    })
                    .join("")}
                </ol>
              </div>
            `,
          )
          .join("");

        return `
          <article class="map-section">
            <span class="card-kicker">${escapeHtml(section.label)}</span>
            <h3>${escapeHtml(section.seoTitle)}</h3>
            <p>${escapeHtml(section.description)}</p>
            ${chapters}
          </article>
        `;
      })
      .join("");
  }

  function renderTrack(track) {
    return `
      <h3>${escapeHtml(track.title)}</h3>
      <div class="track-meta">
        ${track.meta.map((item) => `<span class="badge">${escapeHtml(item)}</span>`).join("")}
      </div>
      <p>${escapeHtml(track.description)}</p>
      <ul class="track-steps">
        ${track.steps
          .map(
            ([time, title, body]) => `
              <li>
                <span>${escapeHtml(time)}</span>
                <strong>${escapeHtml(title)}</strong>
                <p>${escapeHtml(body)}</p>
              </li>
            `,
          )
          .join("")}
      </ul>
    `;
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

  function renderStatusProgressCard(title, counts) {
    const completedPercent = counts.total ? Math.round((counts.complete / counts.total) * 100) : 0;
    const cells = [
      ["complete", "Completed"],
      ["in-progress", "In Progress"],
      ["skipped", "Skipped"],
      ["not-started", "Not Started"],
    ]
      .map(
        ([status, label]) => `
          <div class="division-stat status-${escapeHtml(status)}">
            <strong>${escapeHtml(counts[status] || 0)}</strong>
            <span>${escapeHtml(label)}</span>
          </div>
        `,
      )
      .join("");

    return `
      <article class="division-progress-card">
        <h2>${escapeHtml(title)}</h2>
        <div class="division-stat-grid">${cells}</div>
        <div class="division-progress-track" aria-hidden="true">
          <span style="width: ${escapeHtml(completedPercent)}%"></span>
        </div>
        <p>${escapeHtml(counts.total)} total</p>
      </article>
    `;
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
      ${renderStatusProgressCard("Modules Progress", countStatuses(moduleIds, appState.moduleStatus))}
      ${renderStatusProgressCard("Problems Progress", countStatuses(problemIds, appState.problemStatus))}
    `;
  }

  function renderSectionTimeline(sectionId, ordering, moduleLookup, appState, root = "") {
    const section = ordering.sectionOrdering[sectionId];
    if (!section) return "";

    return section.chapters
      .map((chapter) => {
        const completeCount = chapter.items.filter((moduleId) => appState.moduleStatus[moduleId] === "complete").length;
        const chapterPercent = chapter.items.length ? Math.round((completeCount / chapter.items.length) * 100) : 0;
        const topics = chapter.items
          .map((moduleId) => {
            const module = moduleLookup.get(moduleId);
            const status = appState.moduleStatus[moduleId] || "not-started";
            const title = module ? module.title : moduleId;
            const summary = module ? module.summary : "";
            const meta = module ? `${module.level} - ${module.time}` : "";
            const href = `${root}module/?id=${encodeURIComponent(moduleId)}`;
            return `
              <a class="division-topic" href="${escapeHtml(href)}" data-open-module="${escapeHtml(moduleId)}">
                <span class="topic-dot" aria-hidden="true"></span>
                <span class="topic-copy">
                  <strong>${escapeHtml(title)}</strong>
                  <small>${escapeHtml(meta)}</small>
                  <em>${escapeHtml(summary)}</em>
                </span>
                <span class="mini-status status-${escapeHtml(status)}">${escapeHtml(STATUS_LABELS[status])}</span>
              </a>
            `;
          })
          .join("");

        return `
          <article class="division-chapter-row">
            <div class="division-chapter-meta">
              <h2>${escapeHtml(chapter.name)}</h2>
              <div class="chapter-meter" aria-label="${escapeHtml(completeCount)} of ${escapeHtml(chapter.items.length)} modules complete">
                <span><i style="width: ${escapeHtml(chapterPercent)}%"></i></span>
                <b>${escapeHtml(completeCount)}/${escapeHtml(chapter.items.length)}</b>
              </div>
            </div>
            <div class="division-spine" aria-hidden="true"><span></span></div>
            <div class="division-topic-list">${topics}</div>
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

  function renderActivityCard(appState, context) {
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

    const recent = activityLog.slice(0, 5);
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
      : `<li><span>Complete a module or practice task to start filling the activity grid.</span></li>`;

    let streak = 0;
    const cursor = new Date(today);
    while (activityByDay[dateKey(cursor)]) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return `
      <section class="dashboard-section" aria-labelledby="activity-title">
        <h2 id="activity-title">Activity</h2>
        <article class="dashboard-card activity-card">
          <div>
            <div class="activity-months"><span>${monthLabels}</span></div>
            <div class="activity-heatmap" aria-label="Recent activity by day">${squares}</div>
            <p>Practice checkmarks, module status changes, and contest submissions update this activity grid.</p>
          </div>
          <div class="activity-details">
            <strong>${escapeHtml(streak)} Day Streak</strong>
            <span>Complete any practice task or module today to keep it moving.</span>
            <ul>${recentList}</ul>
          </div>
        </article>
      </section>
    `;
  }

  function renderDashboard(stats, nextModules, bookmarkedModules, recentRuns, appState, context) {
    const auth = context.auth || { isSignedIn: false, activeUser: null };
    const lastModule = context.moduleLookup.get(appState.lastModuleId);
    const continueModule = lastModule || nextModules[0] || context.moduleOrder[0];
    const signedInLine = auth.isSignedIn
      ? `Signed in as <em>${escapeHtml(auth.activeUser.displayName || auth.activeUser.username)}</em>.`
      : `Using a guest profile. <a href="${escapeHtml(context.root || "")}login/">Sign in</a> to keep separate local progress.`;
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
      : `<p class="muted-copy">Bookmark modules from the reader to build a review queue.</p>`;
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
      <p class="dashboard-auth-line">${signedInLine}</p>
      <section class="dashboard-welcome dashboard-card">
        <div>
          <h1>Welcome Back!</h1>
          <p>Pick up where you left off. Your last opened module is "${escapeHtml(continueModule.title)}."</p>
        </div>
        <button class="dashboard-continue" type="button" data-open-module="${escapeHtml(continueModule.id)}">
          Continue: ${escapeHtml(continueModule.title)}
        </button>
      </section>
      ${renderActivityCard(appState, context)}
      <section class="dashboard-section" aria-labelledby="statistics-title">
        <h2 id="statistics-title">Statistics</h2>
        <div class="dashboard-stat-grid">
          ${renderStatusProgressCard("Modules Progress - Guide", stats.modules)}
          ${renderStatusProgressCard("Practice Tasks Progress - Guide", stats.problems)}
        </div>
      </section>
      <section class="dashboard-list-grid">
        <article class="dashboard-card">
          <h2>Bookmarks</h2>
          <div class="queue-list">${bookmarkList}</div>
        </article>
        <article class="dashboard-card">
          <h2>Recent Contest Runs</h2>
          <ul class="run-list">${runList}</ul>
        </article>
      </section>
    `;
  }

  function renderStatusSummary(stats) {
    return Object.entries(STATUS_LABELS)
      .map(([status, label]) => {
        const value = stats.modules[status.replace("-", "")] || stats.modules[status] || 0;
        return `
          <div class="status-pill status-${status}">
            <strong>${escapeHtml(value)}</strong>
            <span>${escapeHtml(label)}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderSectionBody(body) {
    const paragraphs = Array.isArray(body) ? body : [body];
    return paragraphs
      .filter((paragraph) => paragraph)
      .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
      .join("");
  }

  function renderSectionList(items, className, ordered = false) {
    if (!Array.isArray(items) || !items.length) return "";
    const tag = ordered ? "ol" : "ul";
    return `
      <${tag} class="${className}">
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </${tag}>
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
          .map(
            (line, index) => `
              <span>
                <b>${escapeHtml(index + 1)}</b>
                <code>${escapeHtml(line || " ")}</code>
              </span>
            `,
          )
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
        <span>
          <strong>${escapeHtml(problem.title)}</strong>
          <small>${escapeHtml(problem.source)} - ${escapeHtml(problem.difficulty)}</small>
          <em>${escapeHtml(problem.prompt)}</em>
        </span>
        <i aria-hidden="true"></i>
      </button>
    `;
  }

  function renderLessonSection(section, problemLookup) {
    return `
      <section class="reader-section" id="lesson-${escapeHtml(section.id)}">
        <h2>${escapeHtml(section.title)}</h2>
        ${renderSectionBody(section.body)}
        ${renderSectionList(section.keyIdeas, "reader-key-list")}
        ${renderSectionList(section.steps, "reader-steps", true)}
        ${section.note ? `<div class="reader-callout">${escapeHtml(section.note)}</div>` : ""}
        ${renderCodeBlock(section.code)}
        ${renderFocusProblem(section.focusProblem, problemLookup)}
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
      .map((section) => renderLessonSection(section, problemLookup))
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
      ? `<a class="reader-step-link" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.prev.id)}`)}" data-open-module="${escapeHtml(context.prev.id)}">Prev</a>`
      : `<span></span>`;
    const nextButton = context.next
      ? `<a class="reader-step-link" href="${escapeHtml(`${context.root || ""}module/?id=${encodeURIComponent(context.next.id)}`)}" data-open-module="${escapeHtml(context.next.id)}">Next</a>`
      : `<span></span>`;

    return `
      <aside class="reader-left-nav">
        <a class="reader-logo" href="${escapeHtml(context.root || "../")}index.html">
          <img class="brand-mark" src="${escapeHtml(context.root || "../")}public/assets/logo.svg" alt="" aria-hidden="true" width="36" height="36" />
          <strong>USAAIO Guide</strong>
        </a>
        <div class="reader-stage-select">${escapeHtml(section.label)}</div>
        <nav class="reader-stage-nav" aria-label="${escapeHtml(section.label)} modules">${sidebarChapters}</nav>
        <div class="reader-left-footer">
          <a href="${escapeHtml(`${context.root || ""}settings/`)}">Settings</a>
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
        <header class="reader-title-block">
          <div>
            <p class="reader-frequency"><span aria-hidden="true"></span>${escapeHtml(module.level)}</p>
            <h1>${escapeHtml(module.title)}</h1>
            <p><strong>Author:</strong> ${escapeHtml(module.author)}</p>
            <p class="reader-summary">${escapeHtml(module.summary)}</p>
          </div>
          <div class="reader-module-progress">
            <div class="chapter-meter">
              <span><i style="width: ${escapeHtml(stageProgress)}%"></i></span>
              <b>${escapeHtml(moduleIndex + 1)}/${escapeHtml(stageModules.length)}</b>
            </div>
            <select class="status-select full" data-module-status="${escapeHtml(module.id)}">${statusOptions(status)}</select>
            <button class="bookmark-button ${bookmarked ? "active" : ""}" type="button" data-bookmark-module="${escapeHtml(module.id)}">
              ${bookmarked ? "Bookmarked" : "Bookmark"}
            </button>
          </div>
        </header>
        <div class="reader-tool-strip">
          <span>Language: ${escapeHtml(context.appState.settings.language)}</span>
          <a href="${escapeHtml(`${context.root || ""}${module.file}`)}">Edit This Page</a>
        </div>
        <section class="reader-resource-box">
          <h2>Resources</h2>
          <div>
            <span aria-hidden="true"></span>
            <a href="${escapeHtml(`${context.root || ""}${module.file}`)}">${escapeHtml(module.file)}</a>
            <p>This module belongs to ${escapeHtml(section.label)} and supports the outcomes listed below.</p>
          </div>
        </section>
        <section class="reader-section" id="lesson-outcomes">
          <h2>Learning Outcomes</h2>
          <ul>${outcomes}</ul>
        </section>
        ${sections}
        <section class="reader-section" id="lesson-practice-problems">
          <h2>Practice Problems</h2>
          <div class="reader-problem-list">${problemCards}</div>
        </section>
      </article>
      <aside class="reader-toc-panel">
        <nav class="article-toc" aria-label="Lesson table of contents">
          <h2>Table of Contents</h2>
          <a href="#lesson-outcomes">Learning Outcomes</a>
          ${toc}
          <a href="#lesson-practice-problems">Practice Problems</a>
        </nav>
      </aside>
    `;
  }

  function renderProblemRows(problems, moduleLookup, appState) {
    return problems
      .map((problem) => {
        const module = moduleLookup.get(problem.moduleId);
        const status = appState.problemStatus[problem.id] || "not-started";
        const isEditorLink = Boolean(problem.url) && problem.url.startsWith("/editor/");
        const url = problem.url
          ? isEditorLink
            ? `<a class="problem-open-link" href="${escapeHtml(problem.url)}">Open in notebook editor →</a>`
            : `<a href="${escapeHtml(problem.url)}" target="_blank" rel="noreferrer">Open source</a>`
          : `<button class="link-button" type="button" data-reveal-problem="${escapeHtml(problem.id)}">Show answer</button>`;
        const title = problem.url
          ? `<a class="problem-title-link" href="${escapeHtml(problem.url)}"${isEditorLink ? "" : ' target="_blank" rel="noreferrer"'}><strong>${escapeHtml(problem.title)}</strong></a>`
          : `<strong>${escapeHtml(problem.title)}</strong>`;
        return `
          <tr data-problem-row="${escapeHtml(problem.id)}">
            <td>
              ${title}
              <p>${escapeHtml(problem.prompt)}</p>
              <div class="tag-row">${problem.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
              <div class="problem-answer" id="answer-${escapeHtml(problem.id)}" hidden>${escapeHtml(problem.answer)}</div>
              ${url}
            </td>
            <td>${escapeHtml(module ? module.title : problem.moduleId)}</td>
            <td>${escapeHtml(problem.source)}</td>
            <td>${escapeHtml(problem.difficulty)}</td>
            <td>
              <select class="status-select full" data-problem-status="${escapeHtml(problem.id)}">
                ${statusOptions(status)}
              </select>
            </td>
          </tr>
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

  function renderSettings(settings, exportText) {
    return `
      <label class="field-label">
        Theme
        <select class="status-select full" id="themeSetting">
          <option value="light" ${settings.theme === "light" ? "selected" : ""}>Light</option>
          <option value="dark" ${settings.theme === "dark" ? "selected" : ""}>Dark</option>
        </select>
      </label>
      <label class="field-label">
        Preferred Language
        <select class="status-select full" id="languageSetting">
          <option value="python" ${settings.language === "python" ? "selected" : ""}>Python</option>
          <option value="pseudocode" ${settings.language === "pseudocode" ? "selected" : ""}>Pseudocode</option>
          <option value="math-first" ${settings.language === "math-first" ? "selected" : ""}>Math-first</option>
        </select>
      </label>
      <label class="check-setting">
        <input type="checkbox" id="compactSetting" ${settings.compactMode ? "checked" : ""} />
        Compact mode
      </label>
      <label class="check-setting">
        <input type="checkbox" id="hideHeroSetting" ${settings.hideHero ? "checked" : ""} />
        Hide hero on reload
      </label>
      <div class="settings-actions">
        <button class="complete-button" type="button" id="exportProgress">Export Progress</button>
        <button class="complete-button" type="button" id="importProgress">Import Progress</button>
        <button class="complete-button danger" type="button" id="resetProgress">Reset Local Data</button>
      </div>
      <textarea class="export-box" id="progressExport" rows="7" placeholder="Exported progress JSON appears here. Paste JSON here before importing.">${escapeHtml(exportText || "")}</textarea>
      <p class="helper-text">Settings and progress are saved only in this browser.</p>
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
    renderOfficialFacts,
    renderFilterChips,
    renderProblemFilters,
    renderSearchFilters,
    renderGuideMap,
    renderTrack,
    renderSectionProgress,
    renderSectionTimeline,
    renderModuleCard,
    renderDashboard,
    renderStatusSummary,
    renderModuleReader,
    renderProblemRows,
    renderSearchResults,
    renderContestArena,
    renderSettings,
    renderResources,
    renderSeason,
    renderChecklist,
  };
})();
