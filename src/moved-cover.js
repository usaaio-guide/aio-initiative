/*
 * TEMPORARY: full-screen "we've moved" cover.
 *
 * Loaded from the <head> of every route page (look for the
 * "moved-cover" comment). To remove the cover, delete those <script>
 * tags and this file. Nothing else depends on it.
 */
(function () {
  "use strict";

  var NEW_ORIGIN = "https://usaaio.guide";
  var NEW_LABEL = "usaaio.guide";

  // Resolve the site root from this script's own URL so the logo path
  // works from any folder depth.
  var self = document.currentScript;
  var root = self ? self.src.replace(/src\/moved-cover\.js.*$/, "") : "/";
  var logo = root + "public/assets/logo.svg?v=20260905-about-leads";

  // Same path on the new domain, so deep links still land in the right place.
  var target = NEW_ORIGIN + location.pathname + location.search + location.hash;

  // Hide the page under the cover right away, before the body paints.
  document.documentElement.classList.add("aio-moved");

  var css = [
    "html.aio-moved, html.aio-moved body { overflow: hidden !important; }",
    ".aio-moved-cover {",
    "  position: fixed; inset: 0; z-index: 2147483000;",
    "  display: flex; align-items: center; justify-content: center;",
    "  padding: 2rem 1.5rem; overflow-y: auto;",
    "  background: rgba(255, 255, 255, 0.86);",
    "  -webkit-backdrop-filter: blur(10px) saturate(1.1);",
    "  backdrop-filter: blur(10px) saturate(1.1);",
    "  color: #111111;",
    "  font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;",
    "}",
    "@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {",
    "  .aio-moved-cover { background: #ffffff; }",
    "}",
    ".aio-moved-inner {",
    "  display: grid; justify-items: center; text-align: center; gap: 1.3rem;",
    "  width: min(40rem, 100%);",
    "  animation: aio-moved-rise 0.7s cubic-bezier(.2,.7,.2,1) both;",
    "}",
    ".aio-moved-logo { width: 92px; height: 92px; border-radius: 50%;",
    "  box-shadow: 0 1px 2px rgba(24,24,27,.04), 0 12px 28px -12px rgba(24,24,27,.14); }",
    ".aio-moved-title { margin: 0; color: #b84e30;",
    "  font-family: Outfit, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;",
    "  font-size: clamp(2.3rem, 9vw, 5rem); font-weight: 700; letter-spacing: .06em; line-height: 1.05; }",
    ".aio-moved-kicker { margin: 0; padding: .35rem .9rem; border-radius: 999px;",
    "  background: rgba(184,78,48,.09); color: #a8442a;",
    "  font-family: Outfit, ui-sans-serif, system-ui, sans-serif;",
    "  font-size: .78rem; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; }",
    ".aio-moved-copy { margin: 0; max-width: 32rem; color: #5c5c5c;",
    "  font-size: clamp(1rem, 2.4vw, 1.18rem); line-height: 1.65; }",
    ".aio-moved-copy strong { color: #111111; font-weight: 600; }",
    ".aio-moved-button { display: inline-flex; align-items: center; gap: .7rem; margin-top: .4rem;",
    "  padding: 1.05rem 2.6rem; border-radius: 999px; background: #b84e30; color: #ffffff;",
    "  font-family: Outfit, ui-sans-serif, system-ui, sans-serif; font-size: 1.02rem; font-weight: 700;",
    "  letter-spacing: .14em; text-decoration: none; text-transform: uppercase;",
    "  box-shadow: 0 10px 24px -10px rgba(184,78,48,.5);",
    "  transition: transform .25s ease, box-shadow .25s ease; }",
    ".aio-moved-button:hover, .aio-moved-button:focus-visible { transform: translateY(-2px);",
    "  box-shadow: 0 16px 34px -10px rgba(184,78,48,.62); }",
    ".aio-moved-button:focus-visible { outline: 3px solid rgba(184,78,48,.35); outline-offset: 3px; }",
    ".aio-moved-button svg { width: 1.15rem; height: 1.15rem; fill: none; stroke: currentColor;",
    "  stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s ease; }",
    ".aio-moved-button:hover svg, .aio-moved-button:focus-visible svg { transform: translateX(4px); }",
    ".aio-moved-note { margin: 0; color: #5c5c5c; font-size: .86rem; line-height: 1.7; }",
    ".aio-moved-note a { color: #b84e30; text-decoration: none; }",
    ".aio-moved-note a:hover { text-decoration: underline; }",
    "@keyframes aio-moved-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }",
    "@media (prefers-reduced-motion: reduce) { .aio-moved-inner { animation: none; }",
    "  .aio-moved-button, .aio-moved-button svg { transition: none; } }"
  ].join("\n");

  var style = document.createElement("style");
  style.id = "aio-moved-style";
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function mount() {
    if (document.getElementById("aio-moved-cover")) return;

    // Take the old page out of the tab order / accessibility tree.
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el.tagName !== "SCRIPT" && el.tagName !== "STYLE") {
        el.setAttribute("inert", "");
        el.setAttribute("aria-hidden", "true");
      }
    });

    var cover = document.createElement("div");
    cover.id = "aio-moved-cover";
    cover.className = "aio-moved-cover";
    cover.setAttribute("role", "dialog");
    cover.setAttribute("aria-modal", "true");
    cover.setAttribute("aria-labelledby", "aio-moved-title");
    cover.innerHTML =
      '<div class="aio-moved-inner">' +
        '<img class="aio-moved-logo" src="' + esc(logo) + '" alt="" width="92" height="92" />' +
        '<p class="aio-moved-kicker">We’ve moved</p>' +
        '<h1 id="aio-moved-title" class="aio-moved-title">AIO GUIDE</h1>' +
        '<p class="aio-moved-copy">The AIO Initiative guide now lives at <strong>' + esc(NEW_LABEL) +
          '</strong>. Same lessons, problems, and contests — just a new address. Please update your bookmarks.</p>' +
        '<a class="aio-moved-button" href="' + esc(target) + '">Go to ' + esc(NEW_LABEL) +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>' +
        '<p class="aio-moved-note">Progress is saved in your browser, so it won’t carry over automatically.<br />' +
          '<a href="https://www.usaaio.org/" target="_blank" rel="noreferrer">USAAIO competition website</a></p>' +
      "</div>";
    document.body.appendChild(cover);
  }

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
