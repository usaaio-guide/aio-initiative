(function () {
  const resources = [
    {
      title: "NumPy Learn",
      type: "Docs",
      summary: "Start here for arrays, broadcasting, and dtypes. The absolute-basics page covers most of what Round 1 needs.",
      href: "https://numpy.org/learn/",
    },
    {
      title: "scikit-learn User Guide",
      type: "Docs",
      summary: "The reference for every classical model, and the place to check what a preprocessing step actually does before you use it.",
      href: "https://scikit-learn.org/stable/user_guide.html",
    },
    {
      title: "PyTorch Tutorials",
      type: "Docs",
      summary: "Official tutorials. The 60-minute blitz is enough to start; come back for the autograd mechanics when something breaks.",
      href: "https://docs.pytorch.org/tutorials/",
    },
    {
      title: "Google ML Crash Course",
      type: "Course",
      summary: "Short interactive lessons on loss, generalization, and validation. Useful if a module moved faster than you wanted.",
      href: "https://developers.google.com/machine-learning/crash-course",
    },
  ];

  const seasonPhases = [
    {
      date: "Jun 2026-Jan 2027",
      title: "Build foundations",
      body: "Python and NumPy, then the linear algebra and probability. Do not rush this part; everything later assumes it.",
    },
    {
      date: "Dec-Jan",
      title: "Round 1 sprint",
      body: "Sit whole papers under time. Most lost marks here are shape bugs and unexplained answers, not missing knowledge.",
    },
    {
      date: "Feb 19, 2027",
      title: "Round 1",
      body: "Proctored and onsite. Budget time for the written reasoning — a correct answer with no working scores badly.",
    },
    {
      date: "Mar-Apr 2027",
      title: "Round 2",
      body: "The full syllabus is fair game, and problems combine topics. GPU work may appear.",
    },
    {
      date: "Jun 2027",
      title: "AIO camp",
      body: "Selection camp. You get asked to explain unfamiliar ideas on the spot, so derivations need to be reproducible without notes.",
    },
  ];

  const checklistItems = [
    "Check registration, eligibility, and proctoring on usaaio.org — those change year to year.",
    "Get a Colab workflow you trust: markdown maths that renders, and cells that run top to bottom after a restart.",
    "Sit at least one full Round 1 under time, in one go, without looking anything up.",
    "Write yourself a one-page list of the shape bugs you keep hitting in NumPy and PyTorch.",
    "Go back over past problems and check whether your written explanation would convince a grader.",
  ];

  window.AIO_SITE_DATA = {
    resources,
    seasonPhases,
    checklistItems,
  };
})();
