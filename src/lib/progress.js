(function () {
  const STORAGE_KEY = "usaaio-guide-state-v2";

  const DEFAULT_STATE = {
    moduleStatus: {},
    problemStatus: {},
    bookmarks: [],
    starredProblems: [],
    scratchpad: "",
    plan: [],
    contestRuns: [],
    activityLog: [],
    lastModuleId: null,
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function normalizeState(rawState) {
    const state = { ...cloneDefaultState(), ...(rawState || {}) };
    state.moduleStatus = state.moduleStatus || {};
    state.problemStatus = state.problemStatus || {};
    state.bookmarks = Array.isArray(state.bookmarks) ? state.bookmarks : [];
    state.starredProblems = Array.isArray(state.starredProblems) ? state.starredProblems : [];
    state.plan = Array.isArray(state.plan)
      ? state.plan.filter(
          (item) => item && (item.type === "module" || item.type === "problem") && typeof item.id === "string",
        )
      : [];
    state.contestRuns = Array.isArray(state.contestRuns) ? state.contestRuns : [];
    state.activityLog = Array.isArray(state.activityLog) ? state.activityLog : [];
    state.lastModuleId = state.lastModuleId || null;
    return state;
  }

  function loadState() {
    try {
      return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"));
    } catch (error) {
      return cloneDefaultState();
    }
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
  }

  function updateState(updater) {
    const state = loadState();
    updater(state);
    saveState(state);
    return state;
  }

  function recordActivity(state, entry) {
    if (!entry || entry.status === "not-started") return;
    state.activityLog = [
      {
        ...entry,
        at: new Date().toISOString(),
      },
      ...(state.activityLog || []),
    ].slice(0, 500);
  }

  function completedSetFromStatuses(moduleStatus) {
    return new Set(
      Object.entries(moduleStatus)
        .filter(([, status]) => status === "complete")
        .map(([id]) => id),
    );
  }

  function loadCompleted() {
    return completedSetFromStatuses(loadState().moduleStatus);
  }

  function saveCompleted(completed) {
    updateState((state) => {
      Object.keys(state.moduleStatus).forEach((moduleId) => {
        if (state.moduleStatus[moduleId] === "complete" && !completed.has(moduleId)) {
          state.moduleStatus[moduleId] = "not-started";
        }
      });
      completed.forEach((moduleId) => {
        state.moduleStatus[moduleId] = "complete";
      });
    });
  }

  function toggle(completed, id) {
    if (completed.has(id)) {
      completed.delete(id);
    } else {
      completed.add(id);
    }
    saveCompleted(completed);
    return completed;
  }

  function setModuleStatus(moduleId, status) {
    return updateState((state) => {
      const previous = state.moduleStatus[moduleId] || "not-started";
      state.moduleStatus[moduleId] = status;
      state.lastModuleId = moduleId;
      if (previous !== status) {
        recordActivity(state, { type: "module", id: moduleId, status });
      }
    });
  }

  function setProblemStatus(problemId, status) {
    return updateState((state) => {
      const previous = state.problemStatus[problemId] || "not-started";
      state.problemStatus[problemId] = status;
      if (previous !== status) {
        recordActivity(state, { type: "problem", id: problemId, status });
      }
    });
  }

  function toggleBookmark(moduleId) {
    return updateState((state) => {
      state.bookmarks = state.bookmarks.includes(moduleId)
        ? state.bookmarks.filter((id) => id !== moduleId)
        : [...state.bookmarks, moduleId];
    });
  }

  function toggleProblemStar(problemId) {
    return updateState((state) => {
      state.starredProblems = state.starredProblems.includes(problemId)
        ? state.starredProblems.filter((id) => id !== problemId)
        : [...state.starredProblems, problemId];
    });
  }

  function setPlan(plan) {
    return updateState((state) => {
      state.plan = Array.isArray(plan) ? plan : [];
    });
  }

  function saveScratchpad(value) {
    return updateState((state) => {
      state.scratchpad = value;
    });
  }

  function addContestRun(run) {
    return updateState((state) => {
      state.contestRuns = [{ ...run, completedAt: new Date().toISOString() }, ...state.contestRuns].slice(0, 12);
      recordActivity(state, { type: "contest", id: run.contestId, status: "complete" });
    });
  }

  window.USAAIO_PROGRESS = {
    loadState,
    saveState,
    updateState,
    loadCompleted,
    saveCompleted,
    toggle,
    setModuleStatus,
    setProblemStatus,
    toggleBookmark,
    toggleProblemStar,
    setPlan,
    saveScratchpad,
    addContestRun,
  };
})();
