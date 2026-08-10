/* Light/dark theme runtime.
 *
 * Unlike every other script in this repo, this one is loaded **synchronously in
 * <head>** (no `defer`) on every page. That is deliberate: it sets
 * `<html data-theme>` before the browser paints the first frame, which is what
 * keeps a dark-mode visitor from seeing a flash of the light theme. Everything
 * that touches the DOM waits for DOMContentLoaded.
 *
 * Resolution order: an explicit choice in localStorage, else the OS preference
 * from `prefers-color-scheme`. The choice lives under its own key rather than
 * inside `usaaio-guide-state-v2` (src/lib/progress.js) because it is a
 * per-device display preference, not study progress — it should not travel
 * through the progress export/import.
 *
 * Exposes `window.USAAIO_THEME`. Toggle buttons are wired through one delegated
 * click listener on `[data-theme-toggle]`, matching the delegated-listener
 * style of src/app.js, so buttons injected later by innerHTML work with no
 * extra wiring.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "usaaio-guide-theme";
  var VALID = { light: true, dark: true };
  var TRANSITION_CLASS = "theme-transition";
  var TRANSITION_MS = 220;

  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var subscribers = [];
  var transitionTimer = null;

  function readStored() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return VALID[value] ? value : null;
    } catch (error) {
      // Storage can throw in private mode or with cookies blocked. Falling back
      // to the OS preference keeps the site usable, just without persistence.
      return null;
    }
  }

  function writeStored(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* non-fatal: the theme still applies for this page view */
    }
  }

  function systemTheme() {
    return media && media.matches ? "dark" : "light";
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", VALID[theme] ? theme : "light");
  }

  // --- first paint ----------------------------------------------------------
  // Runs while <head> is parsing, before <body> exists.
  applyTheme(readStored() || systemTheme());

  // --- everything below needs the DOM --------------------------------------

  var SUN_ICON =
    '<svg class="theme-toggle-icon theme-toggle-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/>' +
    '<path d="M12 2.4v2.2M12 19.4v2.2M4.4 12H2.2M21.8 12h-2.2M6.1 6.1 4.5 4.5M19.5 19.5l-1.6-1.6M17.9 6.1l1.6-1.6M4.5 19.5l1.6-1.6" ' +
    'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>' +
    "</svg>";

  var MOON_ICON =
    '<svg class="theme-toggle-icon theme-toggle-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8Z" ' +
    'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</svg>";

  function labelFor(theme) {
    return theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  }

  function buttonHTML() {
    // The visible icon is chosen in CSS off `[data-theme]`, so this markup is
    // theme-independent and safe to cache/duplicate.
    return (
      '<button class="theme-toggle" type="button" data-theme-toggle ' +
      'aria-label="' +
      labelFor(currentTheme()) +
      '" title="' +
      labelFor(currentTheme()) +
      '">' +
      SUN_ICON +
      MOON_ICON +
      "</button>"
    );
  }

  function syncButtons() {
    var label = labelFor(currentTheme());
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].setAttribute("aria-label", label);
      buttons[i].setAttribute("title", label);
    }
  }

  /* Fill every empty `[data-theme-mount]` placeholder with a toggle button.
     Safe to call repeatedly — app.js calls it again after it re-renders the
     top nav and the module reader. */
  function mount(scope) {
    var host = scope && scope.querySelectorAll ? scope : document;
    var slots = host.querySelectorAll("[data-theme-mount]");
    for (var i = 0; i < slots.length; i += 1) {
      if (!slots[i].querySelector("[data-theme-toggle]")) {
        slots[i].innerHTML = buttonHTML();
      }
    }
    syncButtons();
  }

  /* A short, restrained cross-fade, enabled only while the theme is actually
     changing so it never runs on first paint or fights per-component
     transitions. The matching CSS lives under `.theme-transition` in main.css
     and is disabled under prefers-reduced-motion. */
  function runTransition() {
    if (!root.classList) return;
    root.classList.add(TRANSITION_CLASS);
    if (transitionTimer) window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(function () {
      root.classList.remove(TRANSITION_CLASS);
      transitionTimer = null;
    }, TRANSITION_MS);
  }

  function setTheme(theme, options) {
    var next = VALID[theme] ? theme : "light";
    var opts = options || {};
    if (next === currentTheme() && !opts.force) return next;
    if (opts.animate !== false) runTransition();
    applyTheme(next);
    if (opts.persist !== false) writeStored(next);
    syncButtons();
    for (var i = 0; i < subscribers.length; i += 1) {
      try {
        subscribers[i](next);
      } catch (error) {
        /* a broken subscriber must not break the toggle */
      }
    }
    return next;
  }

  function toggle() {
    return setTheme(currentTheme() === "dark" ? "light" : "dark");
  }

  function clearPreference() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      /* nothing to clear */
    }
    return setTheme(systemTheme());
  }

  // One delegated listener for the whole document: any `[data-theme-toggle]`
  // works, including ones rendered into innerHTML after this file ran.
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("[data-theme-toggle]");
    if (!button) return;
    event.preventDefault();
    toggle();
  });

  // Native <button> already handles Enter/Space, so keyboard access needs no
  // extra key handling here.

  // Follow the OS while the visitor has not made an explicit choice.
  if (media) {
    var onSystemChange = function () {
      if (readStored()) return;
      setTheme(systemTheme(), { persist: false });
    };
    if (media.addEventListener) media.addEventListener("change", onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }

  // Keep other tabs (and the Mock Arena's editor iframe) in step.
  window.addEventListener("storage", function (event) {
    if (event.key !== STORAGE_KEY) return;
    setTheme(readStored() || systemTheme(), { persist: false });
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      mount();
    });
  } else {
    mount();
  }

  window.USAAIO_THEME = {
    get: currentTheme,
    set: setTheme,
    toggle: toggle,
    mount: mount,
    buttonHTML: buttonHTML,
    system: systemTheme,
    stored: readStored,
    clearPreference: clearPreference,
    subscribe: function (fn) {
      if (typeof fn === "function") subscribers.push(fn);
      return function () {
        var index = subscribers.indexOf(fn);
        if (index > -1) subscribers.splice(index, 1);
      };
    },
  };
})();
