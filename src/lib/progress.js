(function () {
  const STORAGE_KEY = "usaaio-guide-state-v2";
  const AUTH_KEY = "usaaio-guide-auth-v1";

  const DEFAULT_STATE = {
    moduleStatus: {},
    problemStatus: {},
    bookmarks: [],
    settings: {
      theme: "light",
      language: "python",
      compactMode: false,
      hideHero: false,
    },
    scratchpad: "",
    contestRuns: [],
    activityLog: [],
    lastModuleId: null,
  };

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadAuth() {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEY) || '{"users":{},"activeUser":null}');
    } catch (error) {
      return { users: {}, activeUser: null };
    }
  }

  function saveAuth(auth) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  }

  function normalizeUsername(username) {
    return String(username || "").trim().toLowerCase();
  }

  function stateKey() {
    const auth = loadAuth();
    return auth.activeUser ? `${STORAGE_KEY}:${auth.activeUser}` : STORAGE_KEY;
  }

  function activeUser() {
    const auth = loadAuth();
    return auth.activeUser ? auth.users[auth.activeUser] || null : null;
  }

  function normalizeState(rawState) {
    const state = { ...cloneDefaultState(), ...(rawState || {}) };
    state.moduleStatus = state.moduleStatus || {};
    state.problemStatus = state.problemStatus || {};
    state.bookmarks = Array.isArray(state.bookmarks) ? state.bookmarks : [];
    state.settings = { ...cloneDefaultState().settings, ...(state.settings || {}) };
    state.contestRuns = Array.isArray(state.contestRuns) ? state.contestRuns : [];
    state.activityLog = Array.isArray(state.activityLog) ? state.activityLog : [];
    state.lastModuleId = state.lastModuleId || null;
    return state;
  }

  function loadState() {
    try {
      return normalizeState(JSON.parse(localStorage.getItem(stateKey()) || "{}"));
    } catch (error) {
      return cloneDefaultState();
    }
  }

  function saveState(state) {
    localStorage.setItem(stateKey(), JSON.stringify(normalizeState(state)));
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

  function updateSettings(settings) {
    return updateState((state) => {
      state.settings = { ...state.settings, ...settings };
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

  function resetProgress() {
    saveState(cloneDefaultState());
    return loadState();
  }

  function signUp(username, password, displayName) {
    const normalized = normalizeUsername(username);
    if (!normalized) throw new Error("Username is required.");
    if (!password) throw new Error("Password is required.");
    const auth = loadAuth();
    if (auth.users[normalized]) throw new Error("That username already exists in this browser.");
    auth.users[normalized] = {
      username: normalized,
      displayName: String(displayName || username).trim() || normalized,
      password,
      createdAt: new Date().toISOString(),
    };
    auth.activeUser = normalized;
    saveAuth(auth);
    if (!localStorage.getItem(stateKey())) {
      saveState(cloneDefaultState());
    }
    return activeUser();
  }

  function signIn(username, password) {
    const normalized = normalizeUsername(username);
    const auth = loadAuth();
    const user = auth.users[normalized];
    if (!user || user.password !== password) throw new Error("Invalid local username or password.");
    auth.activeUser = normalized;
    saveAuth(auth);
    if (!localStorage.getItem(stateKey())) {
      saveState(cloneDefaultState());
    }
    return activeUser();
  }

  function signOut() {
    const auth = loadAuth();
    auth.activeUser = null;
    saveAuth(auth);
    return null;
  }

  function authSummary() {
    const auth = loadAuth();
    const user = activeUser();
    return {
      activeUser: user,
      userCount: Object.keys(auth.users || {}).length,
      isSignedIn: Boolean(user),
    };
  }

  function exportState() {
    return JSON.stringify(loadState(), null, 2);
  }

  function importState(json) {
    const parsed = normalizeState(JSON.parse(json));
    saveState(parsed);
    return parsed;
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
    updateSettings,
    saveScratchpad,
    addContestRun,
    resetProgress,
    exportState,
    importState,
    loadAuth,
    activeUser,
    authSummary,
    signUp,
    signIn,
    signOut,
  };
})();
