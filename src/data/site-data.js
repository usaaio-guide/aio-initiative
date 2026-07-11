(function () {
  const resources = [
    {
      title: "USAAIO Syllabus",
      type: "Official",
      summary: "The source of truth for topics across math, coding, ML, deep learning, transformers, NLP, and vision.",
      href: "https://www.usaaio.org/syllabus",
    },
    {
      title: "Official Past Problems",
      type: "Official",
      summary: "Use these for timed practice and post-contest review after each content block.",
      href: "https://www.usaaio.org/past-problems",
    },
    {
      title: "NumPy Learn",
      type: "Docs",
      summary: "A vetted starting point for array programming, notebooks, broadcasting, and numerical computing.",
      href: "https://numpy.org/learn/",
    },
    {
      title: "scikit-learn User Guide",
      type: "Docs",
      summary: "Reference for classical ML models, preprocessing, cross-validation, and evaluation.",
      href: "https://scikit-learn.org/stable/user_guide.html",
    },
    {
      title: "PyTorch Tutorials",
      type: "Docs",
      summary: "Official tutorials for tensors, autograd, modules, training loops, computer vision, and NLP.",
      href: "https://docs.pytorch.org/tutorials/",
    },
    {
      title: "Google ML Crash Course",
      type: "Course",
      summary: "A practical supplement for supervised learning, loss, validation, and model debugging.",
      href: "https://developers.google.com/machine-learning/crash-course",
    },
  ];

  const seasonPhases = [
    {
      date: "Jun 2026-Jan 2027",
      title: "Build foundations",
      body: "Learn Python notebooks, vectors, probability, and the first supervised learning models.",
    },
    {
      date: "Dec-Jan",
      title: "Round 1 sprint",
      body: "Practice timed mixed tasks, Colab markdown explanations, CPU-only workflows, and shape debugging.",
    },
    {
      date: "Feb 19, 2027",
      title: "Round 1",
      body: "Take the proctored contest onsite. Save time for written reasoning, not just final code.",
    },
    {
      date: "Mar-Apr 2027",
      title: "Round 2",
      body: "Expect the full syllabus, potentially including GPU-backed work and deeper model analysis.",
    },
    {
      date: "Jun 2027",
      title: "USAAIO camp",
      body: "Selection camp focuses on stronger theory, implementation speed, and team-level readiness.",
    },
  ];

  const checklistItems = [
    "Confirm registration, eligibility, rules, and proctoring on the official USAAIO site.",
    "Prepare a clean Google Colab workflow with markdown math and reproducible code cells.",
    "Practice at least one full Round 1 under timed, quiet, proctored-like conditions.",
    "Make a one-page shape/debug checklist for NumPy and PyTorch tensor work.",
    "Review every past problem twice: once for correctness, once for explanation quality.",
  ];

  window.USAAIO_SITE_DATA = {
    resources,
    seasonPhases,
    checklistItems,
  };
})();
