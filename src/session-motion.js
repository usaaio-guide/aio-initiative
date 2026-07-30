(() => {
  const key = "usaaio:intro-shown:v1";
  const introLifetimeMs = 1600;
  let showIntro = false;

  try {
    showIntro = sessionStorage.getItem(key) !== "true";
    if (showIntro) sessionStorage.setItem(key, "true");
  } catch {
    showIntro = true;
  }

  document.documentElement.dataset.motionIntro = showIntro ? "true" : "false";

  // Keep the flag around only long enough for the initial page entrance to
  // finish. Dynamic views are re-rendered in place, so leaving it set would
  // replay their entrance animation after every save, filter, or status change.
  if (showIntro) {
    window.setTimeout(() => {
      document.documentElement.dataset.motionIntro = "false";
    }, introLifetimeMs);
  }
})();
