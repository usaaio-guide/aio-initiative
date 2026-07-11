(function () {
  const content = window.USAAIO_CONTENT;
  const ordering = window.USAAIO_ORDERING;
  const lessons = window.USAAIO_LESSONS.lessons;
  const problemData = window.USAAIO_PROBLEMS;
  const siteData = window.USAAIO_SITE_DATA;
  const renderers = window.USAAIO_RENDERERS;
  const storage = window.USAAIO_PROGRESS;

  const page = document.body.dataset.page || "home";
  const root = document.body.dataset.root || "";
  const sectionId = document.body.dataset.section || "";
  const params = new URLSearchParams(window.location.search);

  const state = {
    filter: sectionId || "all",
    problemFilter: "all",
    problemSourceFilter: params.get("source") || "all",
    problemStatusFilter: params.get("status") || "all",
    search: "",
    problemSearch: params.get("q") || "",
    globalSearch: params.get("q") || "",
    searchFilter: params.get("type") || "all",
    selectedModuleId: params.get("id") || "orientation",
    selectedContestId: problemData.contests[0].id,
    appState: storage.loadState(),
    contestInterval: null,
    contestEndsAt: null,
  };

  const moduleLookup = new Map(content.modules.map((module) => [module.id, module]));
  const problemLookup = new Map(problemData.problems.map((problem) => [problem.id, problem]));

  const els = {
    navToggle: document.querySelector(".nav-toggle"),
    navLinks: document.querySelector("#site-menu"),
    accountStatus: document.querySelector("#accountStatus"),
    noticeGrid: document.querySelector("#noticeGrid"),
    progressLabel: document.querySelector("#progressLabel"),
    progressFill: document.querySelector("#progressFill"),
    dashboardGrid: document.querySelector("#dashboardGrid"),
    statusSummary: document.querySelector("#statusSummary"),
    guideMap: document.querySelector("#guideMap"),
    trackCard: document.querySelector("#trackCard"),
    moduleGrid: document.querySelector("#moduleGrid"),
    emptyState: document.querySelector("#emptyState"),
    moduleSearch: document.querySelector("#moduleSearch"),
    filterRow: document.querySelector("#filterRow"),
    sectionProgressCards: document.querySelector("#sectionProgressCards"),
    sectionRoadmap: document.querySelector("#sectionRoadmap"),
    moduleReader: document.querySelector("#moduleReader"),
    problemSearch: document.querySelector("#problemSearch"),
    problemFilterRow: document.querySelector("#problemFilterRow"),
    problemSourceFilter: document.querySelector("#problemSourceFilter"),
    problemStatusFilter: document.querySelector("#problemStatusFilter"),
    problemTable: document.querySelector("#problemTable"),
    problemEmptyState: document.querySelector("#problemEmptyState"),
    globalSearch: document.querySelector("#globalSearch"),
    searchFilterRow: document.querySelector("#searchFilterRow"),
    searchResults: document.querySelector("#searchResults"),
    searchEmptyState: document.querySelector("#searchEmptyState"),
    contestArena: document.querySelector("#contestArena"),
    resourceGrid: document.querySelector("#resourceGrid"),
    seasonTimeline: document.querySelector("#seasonTimeline"),
    checklist: document.querySelector("#contestChecklist"),
    scratchpadInput: document.querySelector("#scratchpadInput"),
    scratchpadSaved: document.querySelector("#scratchpadSaved"),
    settingsPanel: document.querySelector("#settingsPanel"),
    loginPanel: document.querySelector("#loginPanel"),
    sectionTitle: document.querySelector("#sectionTitle"),
    sectionDescription: document.querySelector("#sectionDescription"),
  };

  function orderedModules() {
    const ids = [];
    ordering.sections.forEach((id) => {
      ordering.sectionOrdering[id].chapters.forEach((chapter) => {
        chapter.items.forEach((moduleId) => ids.push(moduleId));
      });
    });
    return ids.map((id) => moduleLookup.get(id)).filter(Boolean);
  }

  const moduleOrder = orderedModules();

  function localPath(path) {
    return `${root}${path}`;
  }

  function navLink(path, label, pageId) {
    const active = page === pageId ? "active" : "";
    return `<a class="${active}" href="${localPath(path)}">${label}</a>`;
  }

  function renderTopNav() {
    if (!els.navLinks) return;
    const guideActive = page === "dashboard" || page === "roadmap" || page === "section";
    const resourcesActive = page === "resources" || page === "contests";
    els.navLinks.innerHTML = `
      <details class="nav-menu ${guideActive ? "active" : ""}">
        <summary>Guide</summary>
        <div class="nav-menu-panel">
          ${navLink("dashboard/", "Dashboard", "dashboard")}
          ${navLink("roadmap/", "Roadmap", "roadmap")}
          ${navLink("round1/", "Round 1", sectionId === "round1" ? "section" : "round1")}
          ${navLink("round2/", "Round 2", sectionId === "round2" ? "section" : "round2")}
          ${navLink("camp/", "Camp", sectionId === "camp" ? "section" : "camp")}
          ${navLink("advanced/", "Advanced", sectionId === "advanced" ? "section" : "advanced")}
        </div>
      </details>
      ${navLink("problems/", "Problems", "problems")}
      <details class="nav-menu ${resourcesActive ? "active" : ""}">
        <summary>Resources</summary>
        <div class="nav-menu-panel">
          ${navLink("resources/", "Resource Shelf", "resources")}
          ${navLink("contests/", "Contest Arena", "contests")}
          <a href="https://www.usaaio.org/syllabus" target="_blank" rel="noreferrer">Official Syllabus</a>
          <a href="https://www.usaaio.org/past-problems" target="_blank" rel="noreferrer">Past Problems</a>
          <a href="https://www.usaaio.org/2027-usa-na-aio" target="_blank" rel="noreferrer">2027 Info</a>
        </div>
      </details>
      ${navLink("contact/", "Contact Us", "contact")}
      ${navLink("search/", "Search", "search")}
      ${navLink("settings/", "Settings", "settings")}
      <span id="accountStatus"></span>
    `;
  }

  function openModule(moduleId) {
    window.location.href = `${localPath("module/")}?id=${encodeURIComponent(moduleId)}`;
  }

  function applySettings() {
    document.body.dataset.theme = state.appState.settings.theme;
    document.body.classList.toggle("compact-mode", Boolean(state.appState.settings.compactMode));
    document.body.classList.toggle("hide-hero", Boolean(state.appState.settings.hideHero));
  }

  function getStats() {
    const modules = {
      total: content.modules.length,
      complete: 0,
      "in-progress": 0,
      skipped: 0,
      "not-started": 0,
    };
    content.modules.forEach((module) => {
      const status = state.appState.moduleStatus[module.id] || "not-started";
      modules[status] += 1;
    });

    const problems = {
      total: problemData.problems.length,
      complete: 0,
      "in-progress": 0,
      skipped: 0,
      "not-started": 0,
    };
    problemData.problems.forEach((problem) => {
      const status = state.appState.problemStatus[problem.id] || "not-started";
      problems[status] += 1;
    });

    return {
      modules: { ...modules, inProgress: modules["in-progress"] },
      problems,
    };
  }

  function updateProgress() {
    if (!els.progressLabel || !els.progressFill) return;
    const stats = getStats();
    const percentage = Math.round((stats.modules.complete / stats.modules.total) * 100);
    els.progressLabel.textContent = `${stats.modules.complete} of ${stats.modules.total} modules complete`;
    els.progressFill.style.width = `${percentage}%`;
  }

  function renderAuthStatus() {
    const accountStatus = document.querySelector("#accountStatus");
    if (!accountStatus) return;
    const auth = storage.authSummary();
    accountStatus.innerHTML = auth.isSignedIn
      ? `<a class="account-pill" href="${localPath("dashboard/")}">Signed in as ${renderers.escapeHtml(auth.activeUser.displayName)}</a>`
      : `<a class="account-pill" href="${localPath("login/")}">Sign In</a>`;
  }

  function filteredModules() {
    const query = state.search.trim().toLowerCase();
    return moduleOrder.filter((module) => {
      const matchesFilter = state.filter === "all" || module.section === state.filter;
      const haystack =
        `${module.title} ${module.summary} ${module.outcomes.join(" ")} ${module.level} ${module.id}`.toLowerCase();
      return matchesFilter && (!query || haystack.includes(query));
    });
  }

  function filteredProblems() {
    const query = state.problemSearch.trim().toLowerCase();
    return problemData.problems.filter((problem) => {
      const module = moduleLookup.get(problem.moduleId);
      const matchesDifficulty = state.problemFilter === "all" || problem.difficulty === state.problemFilter;
      const matchesSource = state.problemSourceFilter === "all" || problem.source === state.problemSourceFilter;
      const status = state.appState.problemStatus[problem.id] || "not-started";
      const matchesStatus = state.problemStatusFilter === "all" || status === state.problemStatusFilter;
      const haystack = `${problem.title} ${problem.prompt} ${problem.source} ${problem.difficulty} ${problem.tags.join(" ")} ${
        module ? module.title : ""
      }`.toLowerCase();
      return matchesDifficulty && matchesSource && matchesStatus && (!query || haystack.includes(query));
    });
  }

  function scoreSearchResult(query, title, body) {
    if (!query) return 1;
    const normalizedTitle = title.toLowerCase();
    const normalizedBody = body.toLowerCase();
    if (normalizedTitle === query) return 100;
    if (normalizedTitle.includes(query)) return 60;
    if (normalizedBody.includes(query)) return 25;
    return 0;
  }

  function buildSearchResults() {
    const query = state.globalSearch.trim().toLowerCase();
    const results = [];

    moduleOrder.forEach((module) => {
      const section = ordering.sectionOrdering[module.section];
      const body = `${module.summary} ${module.outcomes.join(" ")} ${module.level} ${module.prerequisites.join(" ")}`;
      const score = scoreSearchResult(query, module.title, body);
      if (score) {
        results.push({
          type: "module",
          title: module.title,
          meta: `${section.label} - ${module.level} - ${module.time}`,
          body: module.summary,
          href: `${localPath("module/")}?id=${encodeURIComponent(module.id)}`,
          score,
        });
      }
    });

    Object.entries(lessons).forEach(([moduleId, lesson]) => {
      const module = moduleLookup.get(moduleId);
      if (!module) return;
      lesson.sections.forEach((section) => {
        const sectionBody = Array.isArray(section.body) ? section.body.join(" ") : section.body || "";
        const keyIdeas = Array.isArray(section.keyIdeas) ? section.keyIdeas.join(" ") : "";
        const steps = Array.isArray(section.steps) ? section.steps.join(" ") : "";
        const codeLines = section.code && Array.isArray(section.code.lines) ? section.code.lines.join(" ") : "";
        const body = `${section.title} ${sectionBody} ${keyIdeas} ${steps} ${codeLines} ${section.note || ""} ${module.title}`;
        const score = scoreSearchResult(query, `${module.title}: ${section.title}`, body);
        if (score) {
          results.push({
            type: "lesson",
            title: section.title,
            meta: module.title,
            body: sectionBody,
            href: `${localPath("module/")}?id=${encodeURIComponent(module.id)}#lesson-${encodeURIComponent(section.id)}`,
            score: Math.max(1, score - 5),
          });
        }
      });
    });

    problemData.problems.forEach((problem) => {
      const module = moduleLookup.get(problem.moduleId);
      const body = `${problem.prompt} ${problem.answer} ${problem.source} ${problem.difficulty} ${problem.tags.join(" ")} ${
        module ? module.title : ""
      }`;
      const score = scoreSearchResult(query, problem.title, body);
      if (score) {
        results.push({
          type: "problem",
          title: problem.title,
          meta: `${problem.difficulty} - ${problem.source}`,
          body: problem.prompt,
          href: `${localPath("problems/")}?q=${encodeURIComponent(problem.title)}`,
          score,
        });
      }
    });

    siteData.resources.forEach((resource) => {
      const body = `${resource.summary} ${resource.type} ${resource.href}`;
      const score = scoreSearchResult(query, resource.title, body);
      if (score) {
        results.push({
          type: "resource",
          title: resource.title,
          meta: resource.type,
          body: resource.summary,
          href: resource.href,
          external: true,
          score: Math.max(1, score - 10),
        });
      }
    });

    return results
      .filter((result) => state.searchFilter === "all" || result.type === state.searchFilter)
      .sort((left, right) => right.score - left.score || left.title.localeCompare(right.title))
      .slice(0, 40);
  }

  function findNeighbors(moduleId) {
    const index = moduleOrder.findIndex((module) => module.id === moduleId);
    return {
      prev: index > 0 ? moduleOrder[index - 1] : null,
      next: index >= 0 && index < moduleOrder.length - 1 ? moduleOrder[index + 1] : null,
    };
  }

  function defaultLessonFor(module) {
    return {
      sections: [
        { id: "overview", title: "Overview", body: module.summary },
        { id: "outcomes", title: "Learning Outcomes", body: module.outcomes.join(" ") },
      ],
    };
  }

  function renderFilters() {
    if (els.filterRow) {
      els.filterRow.innerHTML = renderers.renderFilterChips(ordering, state.filter);
    }
    if (els.problemFilterRow) {
      const difficulties = [...new Set(problemData.problems.map((problem) => problem.difficulty))];
      els.problemFilterRow.innerHTML = renderers.renderProblemFilters(difficulties, state.problemFilter);
    }
    if (els.searchFilterRow) {
      els.searchFilterRow.innerHTML = renderers.renderSearchFilters(state.searchFilter);
    }
    if (els.problemSourceFilter) {
      const sources = [...new Set(problemData.problems.map((problem) => problem.source))].sort();
      els.problemSourceFilter.innerHTML =
        `<option value="all">All sources</option>` +
        sources
          .map(
            (source) =>
              `<option value="${renderers.escapeHtml(source)}" ${
                source === state.problemSourceFilter ? "selected" : ""
              }>${renderers.escapeHtml(source)}</option>`,
          )
          .join("");
    }
    if (els.problemStatusFilter) {
      els.problemStatusFilter.value = state.problemStatusFilter;
    }
  }

  function renderDashboard() {
    if (!els.dashboardGrid) return;
    const stats = getStats();
    const nextModules = moduleOrder
      .filter((module) => (state.appState.moduleStatus[module.id] || "not-started") !== "complete")
      .slice(0, 3);
    const bookmarkedModules = state.appState.bookmarks.map((id) => moduleLookup.get(id)).filter(Boolean);
    els.dashboardGrid.innerHTML = renderers.renderDashboard(
      stats,
      nextModules,
      bookmarkedModules,
      state.appState.contestRuns,
      state.appState,
      {
        auth: storage.authSummary(),
        moduleLookup,
        problemLookup,
        moduleOrder,
        root,
      },
    );
    if (els.statusSummary) els.statusSummary.innerHTML = renderers.renderStatusSummary(stats);
  }

  function renderModules() {
    if (!els.moduleGrid) return;
    const visible = filteredModules();
    els.moduleGrid.innerHTML = visible
      .map((module) => {
        const sectionLabel = ordering.sectionOrdering[module.section].label;
        return renderers.renderModuleCard(module, sectionLabel, state.appState);
      })
      .join("");
    if (els.emptyState) els.emptyState.hidden = visible.length > 0;
    updateProgress();
  }

  function renderSectionPage() {
    if (!sectionId || !ordering.sectionOrdering[sectionId]) return;
    const section = ordering.sectionOrdering[sectionId];
    if (els.sectionTitle) els.sectionTitle.textContent = section.label;
    if (els.sectionDescription) els.sectionDescription.textContent = section.description;
    if (els.sectionProgressCards) {
      els.sectionProgressCards.innerHTML = renderers.renderSectionProgress(
        sectionId,
        ordering,
        moduleLookup,
        problemData.problems,
        state.appState,
      );
    }
    if (els.sectionRoadmap) {
      els.sectionRoadmap.innerHTML = renderers.renderSectionTimeline(sectionId, ordering, moduleLookup, state.appState, root);
    }
    renderModules();
  }

  function renderGuideMap() {
    if (els.guideMap) {
      els.guideMap.innerHTML = renderers.renderGuideMap(ordering, moduleLookup, state.appState, root);
    }
  }

  function renderTrack(trackId) {
    if (els.trackCard) {
      els.trackCard.innerHTML = renderers.renderTrack(siteData.tracks[trackId]);
    }
  }

  function renderReader() {
    if (!els.moduleReader) return;
    const module = moduleLookup.get(state.selectedModuleId) || moduleOrder[0];
    state.selectedModuleId = module.id;
    const currentStatus = state.appState.moduleStatus[module.id] || "not-started";
    if (page === "module" && currentStatus === "not-started") {
      state.appState = storage.setModuleStatus(module.id, "in-progress");
    }
    const sectionLabel = ordering.sectionOrdering[module.section].label;
    const lesson = lessons[module.id] || defaultLessonFor(module);
    els.moduleReader.innerHTML = renderers.renderModuleReader(module, lesson, {
      sectionLabel,
      appState: state.appState,
      problems: problemData.problems,
      ordering,
      moduleLookup,
      prev: findNeighbors(module.id).prev,
      next: findNeighbors(module.id).next,
      root,
    });
    document.title = `${module.title} | USAAIO Guide`;
  }

  function renderProblems() {
    if (!els.problemTable) return;
    const visible = filteredProblems();
    els.problemTable.innerHTML = renderers.renderProblemRows(visible, moduleLookup, state.appState);
    if (els.problemEmptyState) els.problemEmptyState.hidden = visible.length > 0;
  }

  function renderSearch() {
    if (!els.searchResults) return;
    const results = buildSearchResults();
    els.searchResults.innerHTML = renderers.renderSearchResults(results);
    if (els.searchEmptyState) els.searchEmptyState.hidden = results.length > 0;
  }

  function renderContest() {
    if (!els.contestArena) return;
    const contest = problemData.contests.find((item) => item.id === state.selectedContestId) || problemData.contests[0];
    els.contestArena.innerHTML = renderers.renderContestArena(problemData.contests, contest, problemData.problems, state.appState);
  }

  function renderSettings(exportText = "") {
    if (els.settingsPanel) {
      els.settingsPanel.innerHTML = renderers.renderSettings(state.appState.settings, exportText);
    }
  }

  function renderLogin() {
    if (!els.loginPanel) return;
    const auth = storage.authSummary();
    els.loginPanel.innerHTML = `
      <div class="login-grid">
        <form class="auth-card" id="signinForm">
          <h3>Sign In</h3>
          <label class="field-label">Username <input class="text-input" name="username" autocomplete="username" required /></label>
          <label class="field-label">Password <input class="text-input" name="password" type="password" autocomplete="current-password" required /></label>
          <button class="complete-button" type="submit">Sign In</button>
        </form>
        <form class="auth-card" id="signupForm">
          <h3>Create Local Profile</h3>
          <label class="field-label">Display Name <input class="text-input" name="displayName" required /></label>
          <label class="field-label">Username <input class="text-input" name="username" autocomplete="username" required /></label>
          <label class="field-label">Password <input class="text-input" name="password" type="password" autocomplete="new-password" required /></label>
          <button class="complete-button" type="submit">Create Profile</button>
        </form>
      </div>
      <div class="auth-status-box">
        <h3>${auth.isSignedIn ? `Signed in as ${renderers.escapeHtml(auth.activeUser.displayName)}` : "Guest profile"}</h3>
        <p class="helper-text">Login is local to this browser. It separates practice and tracking data by profile, but it is not a server account.</p>
        ${auth.isSignedIn ? `<button class="complete-button danger" type="button" id="signOutButton">Sign Out</button>` : ""}
        <p class="helper-text" id="authMessage"></p>
      </div>
    `;
  }

  function renderStatic() {
    if (els.noticeGrid) els.noticeGrid.innerHTML = renderers.renderOfficialFacts(siteData.officialFacts);
    if (els.resourceGrid) els.resourceGrid.innerHTML = renderers.renderResources(siteData.resources);
    if (els.seasonTimeline) els.seasonTimeline.innerHTML = renderers.renderSeason(siteData.seasonPhases);
    if (els.checklist) els.checklist.innerHTML = renderers.renderChecklist(siteData.checklistItems);
    if (els.scratchpadInput) els.scratchpadInput.value = state.appState.scratchpad || "";
  }

  function renderAll() {
    applySettings();
    renderTopNav();
    renderAuthStatus();
    renderStatic();
    renderFilters();
    renderDashboard();
    renderGuideMap();
    renderTrack("middle");
    renderReader();
    renderSectionPage();
    renderModules();
    renderProblems();
    renderSearch();
    renderContest();
    renderSettings();
    renderLogin();
    updateProgress();
  }

  function syncAppState(newState) {
    state.appState = newState || storage.loadState();
    renderAll();
  }

  function revealProblem(problemId) {
    const answer = document.querySelector(`#answer-${problemId}`);
    if (answer) answer.hidden = !answer.hidden;
  }

  function focusProblem(problemId) {
    const problem = problemLookup.get(problemId);
    if (!problem) return;
    window.location.href = `${localPath("problems/")}?q=${encodeURIComponent(problem.title)}`;
  }

  function startContest(contestId) {
    const contest = problemData.contests.find((item) => item.id === contestId);
    if (!contest) return;
    state.selectedContestId = contest.id;
    state.contestEndsAt = Date.now() + contest.durationMinutes * 60 * 1000;
    clearInterval(state.contestInterval);
    state.contestInterval = setInterval(updateContestTimer, 250);
    renderContest();
    updateContestTimer();
  }

  function updateContestTimer() {
    const timer = document.querySelector("#contestTimer");
    if (!timer || !state.contestEndsAt) return;
    const remaining = Math.max(0, state.contestEndsAt - Date.now());
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    if (remaining === 0) clearInterval(state.contestInterval);
  }

  function scoreContest(contestId) {
    const contest = problemData.contests.find((item) => item.id === contestId);
    if (!contest) return;
    const checked = [...document.querySelectorAll("[data-contest-check]:checked")].map((input) => input.dataset.contestCheck);
    let nextState = storage.loadState();
    checked.forEach((problemId) => {
      nextState = storage.setProblemStatus(problemId, "complete");
    });
    nextState = storage.addContestRun({
      contestId: contest.id,
      title: contest.title,
      score: `${checked.length}/${contest.problemIds.length}`,
    });
    clearInterval(state.contestInterval);
    state.contestEndsAt = null;
    syncAppState(nextState);
  }

  document.addEventListener("click", (event) => {
    const moduleButton = event.target.closest("[data-open-module]");
    if (moduleButton) {
      event.preventDefault();
      openModule(moduleButton.dataset.openModule);
      return;
    }

    const bookmarkButton = event.target.closest("[data-bookmark-module]");
    if (bookmarkButton) {
      syncAppState(storage.toggleBookmark(bookmarkButton.dataset.bookmarkModule));
      return;
    }

    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
      state.filter = filterButton.dataset.filter;
      renderFilters();
      renderModules();
      return;
    }

    const problemFilterButton = event.target.closest("[data-problem-filter]");
    if (problemFilterButton) {
      state.problemFilter = problemFilterButton.dataset.problemFilter;
      renderFilters();
      renderProblems();
      return;
    }

    const searchFilterButton = event.target.closest("[data-search-filter]");
    if (searchFilterButton) {
      state.searchFilter = searchFilterButton.dataset.searchFilter;
      renderFilters();
      renderSearch();
      return;
    }

    const trackButton = event.target.closest("[data-track]");
    if (trackButton) {
      document.querySelectorAll("[data-track]").forEach((button) => {
        const active = button === trackButton;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
      });
      renderTrack(trackButton.dataset.track);
      return;
    }

    const revealButton = event.target.closest("[data-reveal-problem]");
    if (revealButton) {
      revealProblem(revealButton.dataset.revealProblem);
      return;
    }

    const focusProblemButton = event.target.closest("[data-focus-problem]");
    if (focusProblemButton) {
      focusProblem(focusProblemButton.dataset.focusProblem);
      return;
    }

    const contestSelect = event.target.closest("[data-select-contest]");
    if (contestSelect) {
      state.selectedContestId = contestSelect.dataset.selectContest;
      renderContest();
      return;
    }

    const contestStart = event.target.closest("[data-start-contest]");
    if (contestStart) {
      startContest(contestStart.dataset.startContest);
      return;
    }

    const contestScore = event.target.closest("[data-score-contest]");
    if (contestScore) {
      scoreContest(contestScore.dataset.scoreContest);
      return;
    }

    if (event.target.matches("#exportProgress")) {
      renderSettings(storage.exportState());
      return;
    }

    if (event.target.matches("#importProgress")) {
      const box = document.querySelector("#progressExport");
      try {
        syncAppState(storage.importState(box.value));
      } catch (error) {
        box.value = "Import failed. Paste a valid USAAIO Guide progress JSON export.";
      }
      return;
    }

    if (event.target.matches("#resetProgress")) {
      syncAppState(storage.resetProgress());
      return;
    }

    if (event.target.matches("#signOutButton")) {
      storage.signOut();
      syncAppState(storage.loadState());
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-module-status]")) {
      syncAppState(storage.setModuleStatus(event.target.dataset.moduleStatus, event.target.value));
      return;
    }
    if (event.target.matches("[data-practice-task]")) {
      const status = event.target.checked ? "complete" : "not-started";
      syncAppState(storage.setProblemStatus(event.target.dataset.practiceTask, status));
      return;
    }
    if (event.target.matches("[data-problem-status]")) {
      syncAppState(storage.setProblemStatus(event.target.dataset.problemStatus, event.target.value));
      return;
    }
    if (event.target.matches("#themeSetting")) {
      syncAppState(storage.updateSettings({ theme: event.target.value }));
      return;
    }
    if (event.target.matches("#languageSetting")) {
      syncAppState(storage.updateSettings({ language: event.target.value }));
      return;
    }
    if (event.target.matches("#compactSetting")) {
      syncAppState(storage.updateSettings({ compactMode: event.target.checked }));
      return;
    }
    if (event.target.matches("#hideHeroSetting")) {
      syncAppState(storage.updateSettings({ hideHero: event.target.checked }));
      return;
    }
    if (event.target.matches("#problemSourceFilter")) {
      state.problemSourceFilter = event.target.value;
      renderProblems();
      return;
    }
    if (event.target.matches("#problemStatusFilter")) {
      state.problemStatusFilter = event.target.value;
      renderProblems();
    }
  });

  document.addEventListener("submit", (event) => {
    if (!event.target.matches("#signinForm, #signupForm")) return;
    event.preventDefault();
    const form = new FormData(event.target);
    const message = document.querySelector("#authMessage");
    try {
      if (event.target.matches("#signinForm")) {
        storage.signIn(form.get("username"), form.get("password"));
      } else {
        storage.signUp(form.get("username"), form.get("password"), form.get("displayName"));
      }
      syncAppState(storage.loadState());
      const freshMessage = document.querySelector("#authMessage");
      if (freshMessage) freshMessage.textContent = "Profile loaded.";
    } catch (error) {
      if (message) message.textContent = error.message;
    }
  });

  if (els.moduleSearch) {
    els.moduleSearch.addEventListener("input", (event) => {
      state.search = event.target.value;
      renderModules();
    });
  }

  if (els.problemSearch) {
    els.problemSearch.value = state.problemSearch;
    els.problemSearch.addEventListener("input", (event) => {
      state.problemSearch = event.target.value;
      renderProblems();
    });
  }

  if (els.globalSearch) {
    els.globalSearch.value = state.globalSearch;
    els.globalSearch.addEventListener("input", (event) => {
      state.globalSearch = event.target.value;
      renderSearch();
      const nextParams = new URLSearchParams(window.location.search);
      if (state.globalSearch.trim()) {
        nextParams.set("q", state.globalSearch.trim());
      } else {
        nextParams.delete("q");
      }
      if (state.searchFilter !== "all") {
        nextParams.set("type", state.searchFilter);
      } else {
        nextParams.delete("type");
      }
      const queryString = nextParams.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${queryString ? `?${queryString}` : ""}`);
    });
  }

  if (els.scratchpadInput) {
    els.scratchpadInput.addEventListener("input", (event) => {
      storage.saveScratchpad(event.target.value);
      if (els.scratchpadSaved) els.scratchpadSaved.textContent = "Saved locally in this browser.";
    });
  }

  if (els.navToggle && els.navLinks) {
    els.navToggle.addEventListener("click", () => {
      const open = els.navLinks.classList.toggle("open");
      els.navToggle.setAttribute("aria-expanded", String(open));
    });
    els.navLinks.addEventListener("click", (event) => {
      if (event.target.matches("a")) {
        els.navLinks.classList.remove("open");
        els.navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("click", (event) => {
    document.querySelectorAll(".nav-menu[open]").forEach((menu) => {
      if (!menu.contains(event.target)) menu.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".nav-menu[open]").forEach((menu) => menu.removeAttribute("open"));
    if (els.navLinks && els.navLinks.classList.contains("open")) {
      els.navLinks.classList.remove("open");
      if (els.navToggle) els.navToggle.setAttribute("aria-expanded", "false");
    }
  });

  renderAll();
})();
