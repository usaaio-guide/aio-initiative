(() => {
  const page = document.body.dataset.page || "home";
  const root = document.body.dataset.root || "";
  const version = "20260730-refactor2";

  const sharedData = ["content/ordering.js", "content/catalog.js"];
  const routeAssets = {
    dashboard: [...sharedData, "content/problems.js", "src/components/renderers.js"],
    roadmap: [...sharedData, "src/components/renderers.js"],
    planner: [...sharedData, "content/problems.js", "src/components/renderers.js"],
    module: [
      ...sharedData,
      "content/lessons.js",
      "content/problems.js",
      "src/components/renderers.js",
    ],
    section: [...sharedData, "content/problems.js", "src/components/renderers.js"],
    problems: [...sharedData, "content/problems.js", "src/components/renderers.js"],
    search: [
      ...sharedData,
      "content/lessons.js",
      "content/problems.js",
      "src/data/site-data.js",
      "src/components/renderers.js",
    ],
    contests: [...sharedData, "content/problems.js", "src/components/renderers.js"],
    resources: ["src/data/site-data.js", "src/components/renderers.js"],
    editor: ["content/problems.js"],
  };

  function loadScript(path) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${root}${path}?v=${version}`;
      script.async = true;
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener(
        "error",
        () => reject(new Error(`Unable to load ${path}`)),
        { once: true },
      );
      document.head.append(script);
    });
  }

  async function start() {
    const assets = [
      "src/lib/progress.js",
      ...(routeAssets[page] || []),
    ];

    await Promise.all(assets.map(loadScript));
    await loadScript("src/app.js");

    if (page === "editor") {
      await loadScript("src/editor.js");
    }
  }

  start().catch((error) => {
    console.error("USAAIO Guide failed to initialize.", error);
    document.documentElement.dataset.appState = "error";
  });
})();
