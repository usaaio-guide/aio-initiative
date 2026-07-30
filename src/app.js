(function () {
  const content = window.USAAIO_CONTENT || { modules: [] };
  const ordering = window.USAAIO_ORDERING || {
    sections: [],
    sectionOrdering: {},
    curriculumMatrix: { subjects: [] },
  };
  const lessons = window.USAAIO_LESSONS?.lessons || {};
  const problemData = window.USAAIO_PROBLEMS || { problems: [], contests: [] };
  const siteData = window.USAAIO_SITE_DATA || {
    resources: [],
    seasonPhases: [],
    checklistItems: [],
  };
  const renderers = window.USAAIO_RENDERERS;
  const storage = window.USAAIO_PROGRESS;

  const page = document.body.dataset.page || "home";
  const root = document.body.dataset.root || "";
  const sectionId = document.body.dataset.section || "";
  const params = new URLSearchParams(window.location.search);

  const state = {
    filter: sectionId || "all",
    problemFilter: "all",
    problemPage: 1,
    problemSourceFilter: params.get("source") || "all",
    problemStatusFilter: params.get("status") || "all",
    problemModuleFilter: params.get("module") || "all",
    problemSectionFilter: params.get("section") || "all",
    problemStarredFilter: "all",
    problemSort: "relevance",
    problemShuffle: null,
    search: "",
    problemSearch: params.get("q") || "",
    globalSearch: params.get("q") || "",
    searchFilter: params.get("type") || "all",
    selectedModuleId: params.get("id") || "vectors-matrices",
    plannerTab: "module",
    plannerSearch: "",
    selectedContestId: problemData.contests[0]?.id || "",
    appState: storage.loadState(),
    contestInterval: null,
    contestEndsAt: null,
  };

  const moduleLookup = new Map(content.modules.map((module) => [module.id, module]));
  const plannedModuleLookup = new Map(
    (ordering.curriculumMatrix?.subjects || []).flatMap((subject) =>
      subject.modules.map((module) => [
        module.code.toLowerCase(),
        {
          ...module,
          id: module.code.toLowerCase(),
          subjectCode: subject.code,
          subjectLabel: subject.label,
        },
      ]),
    ),
  );
  const problemLookup = new Map(problemData.problems.map((problem) => [problem.id, problem]));

  const els = {
    navToggle: document.querySelector(".nav-toggle"),
    navLinks: document.querySelector("#site-menu"),
    dashboardGrid: document.querySelector("#dashboardGrid"),
    curriculumMap: document.querySelector("#curriculumMap"),
    plannerLibrary: document.querySelector("#plannerLibrary"),
    plannerBoard: document.querySelector("#plannerBoard"),
    plannerSearch: document.querySelector("#plannerSearch"),
    plannerCount: document.querySelector("#plannerCount"),
    clearPlan: document.querySelector("#clearPlan"),
    moduleGrid: document.querySelector("#moduleGrid"),
    emptyState: document.querySelector("#emptyState"),
    moduleSearch: document.querySelector("#moduleSearch"),
    filterRow: document.querySelector("#filterRow"),
    sectionProgressCards: document.querySelector("#sectionProgressCards"),
    sectionRoadmap: document.querySelector("#sectionRoadmap"),
    moduleReader: document.querySelector("#moduleReader"),
    problemSearch: document.querySelector("#problemSearch"),
    problemSourceFilter: document.querySelector("#problemSourceFilter"),
    problemStatusFilter: document.querySelector("#problemStatusFilter"),
    problemDifficultyFilter: document.querySelector("#problemDifficultyFilter"),
    problemModuleFilter: document.querySelector("#problemModuleFilter"),
    problemSectionFilter: document.querySelector("#problemSectionFilter"),
    problemStarredFilter: document.querySelector("#problemStarredFilter"),
    problemSort: document.querySelector("#problemSort"),
    problemTable: document.querySelector("#problemTable"),
    problemPager: document.querySelector("#problemPager"),
    problemPageInfo: document.querySelector("#problemPageInfo"),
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
    const curriculumActive = page === "roadmap" || page === "planner" || page === "section" || page === "module";
    const aboutActive = page === "resources" || page === "contests" || page === "official" || page === "contact" || page === "search";
    els.navLinks.innerHTML = `
      <a class="${curriculumActive ? "active" : ""}" href="${localPath("roadmap/")}">Curriculum</a>
      ${navLink("problems/", "Problems", "problems")}
      ${navLink("dashboard/", "Progress", "dashboard")}
      <details class="nav-menu ${aboutActive ? "active" : ""}">
        <summary>About</summary>
        <div class="nav-menu-panel">
          ${navLink("planner/", "Planner", "planner")}
          ${navLink("resources/", "Resources", "resources")}
          ${navLink("official/", "About the guide", "official")}
          ${navLink("contests/", "Contest arena", "contests")}
          ${navLink("search/", "Search", "search")}
          ${navLink("contact/", "Contact", "contact")}
        </div>
      </details>
      <button class="theme-toggle" type="button" data-theme-toggle>
        <span class="theme-toggle-icon" aria-hidden="true"></span>
      </button>
    `;
  }

  function syncThemeToggle() {
    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;
    const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const nextTheme = theme === "dark" ? "light" : "dark";
    const label = toggle.querySelector("[data-theme-label]");
    if (label) label.textContent = nextTheme;
    toggle.dataset.currentTheme = theme;
    toggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
    toggle.setAttribute("title", `Switch to ${nextTheme} mode`);
  }

  function setTheme(theme, persist = true) {
    const nextTheme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    if (persist) {
      try {
        localStorage.setItem("usaaio:theme:v1", nextTheme);
      } catch {
        // The active page can still change theme when storage is unavailable.
      }
    }
    syncThemeToggle();
  }

  function openModule(moduleId) {
    window.location.href = `${localPath("module/")}?id=${encodeURIComponent(moduleId)}`;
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

  function filteredModules() {
    const query = state.search.trim().toLowerCase();
    return moduleOrder.filter((module) => {
      const matchesFilter = state.filter === "all" || module.section === state.filter;
      const haystack =
        `${module.title} ${module.summary} ${module.outcomes.join(" ")} ${module.level} ${module.id}`.toLowerCase();
      return matchesFilter && (!query || haystack.includes(query));
    });
  }

  const DIFFICULTY_ORDER = ["Easy", "Medium", "Hard", "Very Hard", "Mixed"];

  function filteredProblems() {
    const query = state.problemSearch.trim().toLowerCase();
    const starred = new Set(state.appState.starredProblems || []);
    const visible = problemData.problems.filter((problem) => {
      const module = moduleLookup.get(problem.moduleId);
      const matchesDifficulty = state.problemFilter === "all" || problem.difficulty === state.problemFilter;
      const matchesSource = state.problemSourceFilter === "all" || problem.source === state.problemSourceFilter;
      const matchesModule = state.problemModuleFilter === "all" || problem.moduleId === state.problemModuleFilter;
      const matchesSection =
        state.problemSectionFilter === "all" || (module && module.section === state.problemSectionFilter);
      const isStarred = starred.has(problem.id);
      const matchesStarred =
        state.problemStarredFilter === "all" ||
        (state.problemStarredFilter === "starred" ? isStarred : !isStarred);
      const status = state.appState.problemStatus[problem.id] || "not-started";
      const matchesStatus = state.problemStatusFilter === "all" || status === state.problemStatusFilter;
      const haystack = `${problem.title} ${problem.prompt} ${problem.source} ${problem.difficulty} ${problem.tags.join(" ")} ${
        module ? module.title : ""
      }`.toLowerCase();
      return (
        matchesDifficulty &&
        matchesSource &&
        matchesModule &&
        matchesSection &&
        matchesStarred &&
        matchesStatus &&
        (!query || haystack.includes(query))
      );
    });
    return sortProblems(visible);
  }

  function sortProblems(problems) {
    // A shuffle overrides the sort dropdown until the next filter change.
    if (state.problemShuffle) {
      const order = state.problemShuffle;
      return [...problems].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
    }
    if (state.problemSort === "title") {
      return [...problems].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (state.problemSort === "difficulty") {
      return [...problems].sort(
        (a, b) => DIFFICULTY_ORDER.indexOf(a.difficulty) - DIFFICULTY_ORDER.indexOf(b.difficulty),
      );
    }
    if (state.problemSort === "module") {
      return [...problems].sort((a, b) => {
        const titleA = moduleLookup.get(a.moduleId)?.title || a.moduleId;
        const titleB = moduleLookup.get(b.moduleId)?.title || b.moduleId;
        return titleA.localeCompare(titleB);
      });
    }
    return problems;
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
          meta: `${section.label} - ${module.level}`,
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
    if (els.problemDifficultyFilter) {
      const difficulties = [...new Set(problemData.problems.map((problem) => problem.difficulty))].sort(
        (a, b) => DIFFICULTY_ORDER.indexOf(a) - DIFFICULTY_ORDER.indexOf(b),
      );
      els.problemDifficultyFilter.innerHTML =
        `<option value="all">All difficulties</option>` +
        difficulties.map((item) => optionTag(item, item, state.problemFilter)).join("");
    }
    if (els.problemModuleFilter) {
      const moduleIds = [...new Set(problemData.problems.map((problem) => problem.moduleId))];
      const options = moduleIds
        .map((id) => ({ id, title: moduleLookup.get(id)?.title || id }))
        .sort((a, b) => a.title.localeCompare(b.title));
      els.problemModuleFilter.innerHTML =
        `<option value="all">All modules</option>` +
        options.map((item) => optionTag(item.id, item.title, state.problemModuleFilter)).join("");
    }
    if (els.problemSectionFilter) {
      els.problemSectionFilter.innerHTML =
        `<option value="all">All sections</option>` +
        ordering.sections
          .map((id) => optionTag(id, ordering.sectionOrdering[id].label, state.problemSectionFilter))
          .join("");
    }
    if (els.problemStarredFilter) {
      els.problemStarredFilter.value = state.problemStarredFilter;
    }
    if (els.problemSort) {
      els.problemSort.value = state.problemSort;
    }
  }

  function optionTag(value, label, selected) {
    return `<option value="${renderers.escapeHtml(value)}" ${value === selected ? "selected" : ""}>${renderers.escapeHtml(
      label,
    )}</option>`;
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
        moduleLookup,
        problemLookup,
        moduleOrder,
        ordering,
        root,
      },
    );
  }

  function renderCurriculum() {
    if (!els.curriculumMap) return;
    els.curriculumMap.innerHTML = renderers.renderCurriculumMap(ordering, moduleLookup, state.appState, root);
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

  function plannerContext() {
    return {
      moduleLookup,
      problemLookup,
      moduleOrder,
      ordering,
      problems: problemData.problems,
      root,
    };
  }

  function renderPlannerLibrary() {
    if (!els.plannerLibrary) return;
    els.plannerLibrary.innerHTML = renderers.renderPlannerLibrary(
      state.plannerTab,
      state.plannerSearch,
      state.appState.plan,
      plannerContext(),
    );
  }

  function renderPlanner() {
    if (!els.plannerBoard) return;
    renderPlannerLibrary();
    els.plannerBoard.innerHTML = renderers.renderPlannerBoard(state.appState.plan, plannerContext());
    if (els.plannerCount) {
      const count = state.appState.plan.length;
      els.plannerCount.textContent = count ? `${count} block${count === 1 ? "" : "s"}` : "";
    }
    if (els.clearPlan) els.clearPlan.hidden = state.appState.plan.length === 0;
  }

  const READER_NAV_KEY = "usaaio-reader-nav-collapsed";

  function readerNavStorageKey() {
    return window.matchMedia("(max-width: 760px)").matches ? `${READER_NAV_KEY}-mobile` : `${READER_NAV_KEY}-desktop`;
  }

  function readerNavCollapsed() {
    try {
      const stored = localStorage.getItem(readerNavStorageKey());
      if (stored !== null) return stored === "1";
      return window.matchMedia("(max-width: 760px)").matches;
    } catch (error) {
      return window.matchMedia("(max-width: 760px)").matches;
    }
  }

  function setReaderNavCollapsed(collapsed) {
    if (!els.moduleReader) return;
    els.moduleReader.classList.toggle("nav-collapsed", collapsed);
    try {
      localStorage.setItem(readerNavStorageKey(), collapsed ? "1" : "0");
    } catch (error) {
      /* private browsing */
    }
    syncReaderNavAccessibility();
  }

  function renderReaderMath() {
    if (!window.katex || !els.moduleReader) return;
    els.moduleReader.querySelectorAll(".reader-math-display[data-tex]").forEach((element) => {
      window.katex.render(element.getAttribute("data-tex"), element, {
        displayMode: true,
        throwOnError: false,
      });
    });
  }

  function renderReader() {
    if (!els.moduleReader) return;
    const module = moduleLookup.get(state.selectedModuleId);
    if (!module) {
      const plannedModule = plannedModuleLookup.get(state.selectedModuleId);
      if (plannedModule) {
        els.moduleReader.classList.add("planned-reader");
        els.moduleReader.classList.toggle("nav-collapsed", readerNavCollapsed());
        els.moduleReader.innerHTML = renderers.renderPlannedModule(plannedModule, {
          ordering,
          root,
        });
        syncReaderNavAccessibility();
        document.title = `${plannedModule.title} | USAAIO Guide`;
        return;
      }
    }

    const activeModule = module || moduleOrder[0];
    els.moduleReader.classList.remove("planned-reader");
    state.selectedModuleId = activeModule.id;
    const currentStatus = state.appState.moduleStatus[activeModule.id] || "not-started";
    if (page === "module" && currentStatus === "not-started") {
      state.appState = storage.setModuleStatus(activeModule.id, "in-progress");
    }
    const sectionLabel = ordering.sectionOrdering[activeModule.section].label;
    const lesson = lessons[activeModule.id] || defaultLessonFor(activeModule);
    els.moduleReader.classList.toggle("nav-collapsed", readerNavCollapsed());
    els.moduleReader.innerHTML = renderers.renderModuleReader(activeModule, lesson, {
      sectionLabel,
      appState: state.appState,
      problems: problemData.problems,
      ordering,
      moduleLookup,
      prev: findNeighbors(activeModule.id).prev,
      next: findNeighbors(activeModule.id).next,
      root,
    });
    renderReaderMath();
    syncReaderNavAccessibility();
    initTocSpy();
    document.title = `${activeModule.title} | USAAIO Guide`;
  }

  function syncReaderNavAccessibility() {
    if (!els.moduleReader) return;
    const expanded = !els.moduleReader.classList.contains("nav-collapsed");
    els.moduleReader.querySelectorAll("[data-reader-nav]").forEach((button) => {
      button.setAttribute("aria-expanded", String(expanded));
    });
  }

  const PROBLEM_PAGE_SIZE = 12;

  function renderProblems() {
    if (!els.problemTable) return;
    const visible = filteredProblems();
    const totalPages = Math.max(1, Math.ceil(visible.length / PROBLEM_PAGE_SIZE));
    state.problemPage = Math.min(Math.max(1, state.problemPage), totalPages);
    const start = (state.problemPage - 1) * PROBLEM_PAGE_SIZE;
    const pageItems = visible.slice(start, start + PROBLEM_PAGE_SIZE);
    els.problemTable.innerHTML = renderers.renderProblemCards(pageItems, moduleLookup, state.appState, root);
    if (els.problemPager) {
      els.problemPager.innerHTML = renderers.renderPager(state.problemPage, totalPages);
      els.problemPager.hidden = visible.length === 0;
    }
    if (els.problemPageInfo) {
      els.problemPageInfo.textContent = visible.length
        ? `Showing ${start + 1}–${Math.min(start + PROBLEM_PAGE_SIZE, visible.length)} of ${visible.length} problems`
        : "";
    }
    if (els.problemEmptyState) els.problemEmptyState.hidden = visible.length > 0;
  }

  // Jumps to the page holding a problem and flashes its card (used by "Random"
  // when the pick has no link to open).
  function highlightProblem(problemId, pool) {
    const index = pool.findIndex((problem) => problem.id === problemId);
    if (index < 0) return;
    state.problemPage = Math.floor(index / PROBLEM_PAGE_SIZE) + 1;
    renderProblems();
    const card = els.problemTable?.querySelector(`[data-problem-row="${problemId}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("flash");
    setTimeout(() => card.classList.remove("flash"), 1600);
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

  function renderStatic() {
    if (els.resourceGrid) els.resourceGrid.innerHTML = renderers.renderResources(siteData.resources);
    if (els.seasonTimeline) els.seasonTimeline.innerHTML = renderers.renderSeason(siteData.seasonPhases);
    if (els.checklist) els.checklist.innerHTML = renderers.renderChecklist(siteData.checklistItems);
    if (els.scratchpadInput) els.scratchpadInput.value = state.appState.scratchpad || "";
  }

  let topNavRendered = false;

  function renderAll() {
    if (!topNavRendered) {
      renderTopNav();
      topNavRendered = true;
    }

    switch (page) {
      case "dashboard":
        renderDashboard();
        break;
      case "roadmap":
        renderCurriculum();
        break;
      case "planner":
        renderPlanner();
        break;
      case "module":
        renderReader();
        break;
      case "section":
        renderSectionPage();
        break;
      case "problems":
        renderFilters();
        renderProblems();
        break;
      case "search":
        renderFilters();
        renderSearch();
        break;
      case "contests":
        renderStatic();
        renderContest();
        break;
      case "resources":
        renderStatic();
        break;
      default:
        break;
    }
  }

  function syncAppState(newState) {
    state.appState = newState || storage.loadState();
    renderAll();
  }

  function revealProblem(problemId) {
    const answer = document.querySelector(`#answer-${problemId}`);
    if (!answer) return;
    answer.hidden = !answer.hidden;
    const trigger = document.querySelector(`[data-reveal-problem="${CSS.escape(problemId)}"]`);
    if (trigger) {
      trigger.setAttribute("aria-expanded", String(!answer.hidden));
      trigger.setAttribute(
        "aria-label",
        `${answer.hidden ? "Show" : "Hide"} answer for ${problemLookup.get(problemId)?.title || "problem"}`,
      );
    }
  }

  // Opens the problem itself. Falls back to the filtered problem bank only when a
  // problem has no URL of its own.
  function focusProblem(problemId) {
    const problem = problemLookup.get(problemId);
    if (!problem) return;
    if (!problem.url) {
      window.location.href = `${localPath("problems/")}?q=${encodeURIComponent(problem.title)}`;
      return;
    }
    if (problem.url.startsWith("/editor/")) {
      window.location.href = `${root}${problem.url.slice(1)}`;
      return;
    }
    window.open(problem.url, "_blank", "noopener");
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
    const readerNavToggle = event.target.closest("[data-reader-nav]");
    if (readerNavToggle && els.moduleReader) {
      const collapsed = els.moduleReader.classList.toggle("nav-collapsed");
      try {
        localStorage.setItem(readerNavStorageKey(), collapsed ? "1" : "0");
      } catch (error) {
        /* private browsing */
      }
      syncReaderNavAccessibility();
      return;
    }

    const moduleButton = event.target.closest("[data-open-module]");
    if (moduleButton) {
      event.preventDefault();
      if (window.matchMedia("(max-width: 760px)").matches && moduleButton.closest(".reader-sidenav")) {
        setReaderNavCollapsed(true);
      }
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

    const problemPageButton = event.target.closest("[data-problem-page]");
    if (problemPageButton && !problemPageButton.disabled) {
      state.problemPage = Number(problemPageButton.dataset.problemPage);
      renderProblems();
      if (els.problemTable) {
        els.problemTable.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const starButton = event.target.closest("[data-star-problem]");
    if (starButton) {
      syncAppState(storage.toggleProblemStar(starButton.dataset.starProblem));
      return;
    }

    const statusDot = event.target.closest("[data-cycle-problem-status]");
    if (statusDot) {
      // Problems are either done (green) or not (empty) -- no intermediate states.
      const next = statusDot.dataset.status === "complete" ? "not-started" : "complete";
      syncAppState(storage.setProblemStatus(statusDot.dataset.cycleProblemStatus, next));
      return;
    }

    if (event.target.closest("#problemShuffle")) {
      const order = new Map();
      filteredProblems().forEach((problem) => order.set(problem.id, Math.random()));
      state.problemShuffle = order;
      state.problemPage = 1;
      renderProblems();
      return;
    }

    if (event.target.closest("#problemRandom")) {
      const pool = filteredProblems();
      if (pool.length) {
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const isEditorLink = Boolean(pick.url) && pick.url.startsWith("/editor/");
        if (pick.url) {
          window.open(
            isEditorLink ? `${root}${pick.url.slice(1)}` : pick.url,
            isEditorLink ? "_self" : "_blank",
            isEditorLink ? undefined : "noopener",
          );
        } else {
          highlightProblem(pick.id, pool);
        }
      }
      return;
    }

    const searchFilterButton = event.target.closest("[data-search-filter]");
    if (searchFilterButton) {
      state.searchFilter = searchFilterButton.dataset.searchFilter;
      renderFilters();
      renderSearch();
      return;
    }

    const plannerTabButton = event.target.closest("[data-planner-tab]");
    if (plannerTabButton) {
      state.plannerTab = plannerTabButton.dataset.plannerTab;
      document.querySelectorAll("[data-planner-tab]").forEach((button) => {
        button.classList.toggle("active", button === plannerTabButton);
      });
      renderPlannerLibrary();
      return;
    }

    const planAddButton = event.target.closest("[data-plan-add]");
    if (planAddButton) {
      const block = planAddButton.closest("[data-plan-source]");
      if (block) addPlanItem(block.dataset.planType, block.dataset.planId, state.appState.plan.length);
      return;
    }

    const planRemoveButton = event.target.closest("[data-plan-remove]");
    if (planRemoveButton) {
      const plan = [...state.appState.plan];
      plan.splice(Number(planRemoveButton.dataset.planRemove), 1);
      syncAppState(storage.setPlan(plan));
      return;
    }

    const planMoveButton = event.target.closest("[data-plan-move]");
    if (planMoveButton) {
      const from = Number(planMoveButton.dataset.planTarget);
      const to = planMoveButton.dataset.planMove === "up" ? from - 1 : from + 1;
      const plan = [...state.appState.plan];
      if (to < 0 || to >= plan.length) return;
      const [moved] = plan.splice(from, 1);
      plan.splice(to, 0, moved);
      syncAppState(storage.setPlan(plan));
      return;
    }

    if (event.target.matches("#clearPlan")) {
      syncAppState(storage.setPlan([]));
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

  });

  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-module-status]")) {
      syncAppState(storage.setModuleStatus(event.target.dataset.moduleStatus, event.target.value));
      return;
    }
    if (event.target.matches("[data-problem-status]")) {
      syncAppState(storage.setProblemStatus(event.target.dataset.problemStatus, event.target.value));
      return;
    }
    if (event.target.matches("#problemSourceFilter")) {
      state.problemSourceFilter = event.target.value;
      state.problemPage = 1;
      renderProblems();
      return;
    }
    if (event.target.matches("#problemStatusFilter")) {
      state.problemStatusFilter = event.target.value;
      state.problemPage = 1;
      renderProblems();
      return;
    }
    const problemSelects = {
      "#problemDifficultyFilter": "problemFilter",
      "#problemModuleFilter": "problemModuleFilter",
      "#problemSectionFilter": "problemSectionFilter",
      "#problemStarredFilter": "problemStarredFilter",
      "#problemSort": "problemSort",
    };
    const matched = Object.keys(problemSelects).find((selector) => event.target.matches(selector));
    if (matched) {
      state[problemSelects[matched]] = event.target.value;
      // Any explicit sort or filter change clears a pending shuffle.
      state.problemShuffle = null;
      state.problemPage = 1;
      renderProblems();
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
      state.problemPage = 1;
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
    const closeMobileNav = (restoreFocus = false) => {
      if (!els.navLinks.classList.contains("open")) return;
      els.navLinks.classList.remove("open");
      els.navToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) els.navToggle.focus();
    };

    els.navToggle.addEventListener("click", () => {
      const open = els.navLinks.classList.toggle("open");
      els.navToggle.setAttribute("aria-expanded", String(open));
    });
    els.navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMobileNav();
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".nav-shell")) closeMobileNav();
    });

    const desktopNav = window.matchMedia("(min-width: 761px)");
    desktopNav.addEventListener?.("change", (event) => {
      if (event.matches) closeMobileNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileNav(true);
    });
  }

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-theme-toggle]");
    if (!toggle) return;
    const currentTheme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(currentTheme === "dark" ? "light" : "dark");
  });

  document.addEventListener("click", (event) => {
    document.querySelectorAll(".nav-menu[open], .reader-stage[open]").forEach((menu) => {
      if (!menu.contains(event.target)) menu.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".nav-menu[open], .reader-stage[open]").forEach((menu) => menu.removeAttribute("open"));
    if (els.navLinks && els.navLinks.classList.contains("open")) {
      els.navLinks.classList.remove("open");
      if (els.navToggle) els.navToggle.setAttribute("aria-expanded", "false");
    }
    if (
      els.moduleReader &&
      window.matchMedia("(max-width: 760px)").matches &&
      !els.moduleReader.classList.contains("nav-collapsed")
    ) {
      setReaderNavCollapsed(true);
    }
  });

  if (els.moduleReader) {
    const readerBreakpoint = window.matchMedia("(max-width: 760px)");
    readerBreakpoint.addEventListener?.("change", () => {
      setReaderNavCollapsed(readerNavCollapsed());
    });
  }

  if (els.plannerSearch) {
    els.plannerSearch.addEventListener("input", (event) => {
      state.plannerSearch = event.target.value;
      renderPlannerLibrary();
    });
  }

  function addPlanItem(type, id, index) {
    const exists = state.appState.plan.some((item) => item.type === type && item.id === id);
    if (exists) return;
    const plan = [...state.appState.plan];
    plan.splice(Math.max(0, Math.min(index, plan.length)), 0, { type, id });
    syncAppState(storage.setPlan(plan));
  }

  function planDropIndex(event) {
    const target = event.target.closest("[data-plan-index]");
    if (!target) return state.appState.plan.length;
    const rect = target.getBoundingClientRect();
    const after = event.clientY > rect.top + rect.height / 2;
    return Number(target.dataset.planIndex) + (after ? 1 : 0);
  }

  document.addEventListener("dragstart", (event) => {
    const sourceBlock = event.target.closest("[data-plan-source]");
    if (sourceBlock && els.plannerBoard) {
      event.dataTransfer.effectAllowed = "copy";
      event.dataTransfer.setData(
        "text/plain",
        JSON.stringify({ kind: "add", type: sourceBlock.dataset.planType, id: sourceBlock.dataset.planId }),
      );
      return;
    }
    const boardBlock = event.target.closest("[data-plan-index]");
    if (boardBlock) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", JSON.stringify({ kind: "move", index: Number(boardBlock.dataset.planIndex) }));
      boardBlock.classList.add("dragging");
    }
  });

  document.addEventListener("dragover", (event) => {
    if (!els.plannerBoard) return;
    if (event.target.closest("#plannerBoard")) {
      event.preventDefault();
      els.plannerBoard.classList.add("drag-over");
    }
  });

  document.addEventListener("dragleave", (event) => {
    if (!els.plannerBoard) return;
    if (event.target === els.plannerBoard && !els.plannerBoard.contains(event.relatedTarget)) {
      els.plannerBoard.classList.remove("drag-over");
    }
  });

  document.addEventListener("dragend", () => {
    if (!els.plannerBoard) return;
    els.plannerBoard.classList.remove("drag-over");
    document.querySelectorAll(".plan-block.dragging").forEach((block) => block.classList.remove("dragging"));
  });

  document.addEventListener("drop", (event) => {
    if (!els.plannerBoard || !event.target.closest("#plannerBoard")) return;
    event.preventDefault();
    els.plannerBoard.classList.remove("drag-over");
    let payload;
    try {
      payload = JSON.parse(event.dataTransfer.getData("text/plain"));
    } catch (error) {
      return;
    }
    if (!payload) return;
    const insertIndex = planDropIndex(event);
    if (payload.kind === "add") {
      addPlanItem(payload.type, payload.id, insertIndex);
      return;
    }
    if (payload.kind === "move") {
      const plan = [...state.appState.plan];
      const from = payload.index;
      if (!(from >= 0 && from < plan.length)) return;
      const [moved] = plan.splice(from, 1);
      const to = from < insertIndex ? insertIndex - 1 : insertIndex;
      plan.splice(Math.max(0, Math.min(to, plan.length)), 0, moved);
      syncAppState(storage.setPlan(plan));
    }
  });

  function initHeroCanvas() {
    const canvas = document.querySelector("#heroCanvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    function seed() {
      const count = Math.max(28, Math.min(90, Math.floor((width * height) / 16000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 1.2 + Math.random() * 1.8,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const linkDistance = Math.min(150, width / 7);
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          if (distance < linkDistance) {
            ctx.strokeStyle = `rgba(184, 78, 48, ${(1 - distance / linkDistance) * 0.3})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "rgba(184, 78, 48, 0.5)";
      particles.forEach((particle) => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function step() {
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;
      });
    }

    function frame() {
      step();
      draw();
      rafId = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    if (reduceMotion) return;
    frame();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        frame();
      }
    });
  }

  function initScrollReveal() {
    if (page !== "home" || !("IntersectionObserver" in window)) return;
    if (document.documentElement.dataset.motionIntro !== "true") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(
      ".page-shell .panel, .route-card, .section-link-grid a, .site-footer",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px" },
    );
    targets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${(index % 5) * 70}ms`);
      observer.observe(element);
    });
  }

  let tocSpyObserver = null;

  function initTocSpy() {
    if (page !== "module" || !("IntersectionObserver" in window)) return;
    if (tocSpyObserver) {
      tocSpyObserver.disconnect();
      tocSpyObserver = null;
    }
    const sections = document.querySelectorAll(".reader-section[id]");
    const tocLinks = new Map(
      [...document.querySelectorAll(".article-toc a")].map((link) => [link.getAttribute("href"), link]),
    );
    if (!sections.length || !tocLinks.size) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = tocLinks.get(`#${entry.target.id}`);
          if (!link) return;
          if (entry.isIntersecting) {
            tocLinks.forEach((item) => item.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    tocSpyObserver = observer;
  }

  renderAll();
  syncThemeToggle();
  initHeroCanvas();
  initScrollReveal();
  document.documentElement.dataset.appState = "ready";
})();
