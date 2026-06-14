(function () {
  const officialFacts = [
    {
      title: "Registration",
      body: "2027 Round 1 registration is listed as open through Jan 31, 2027, 11:59pm ET.",
    },
    {
      title: "Round 1",
      body: "Scheduled for Feb 19, 2027, 12pm-3pm ET, onsite and proctored.",
    },
    {
      title: "Rounds",
      body: "Round 1, Round 2, then USAAIO camp for Team USA selection.",
    },
    {
      title: "Always Verify",
      body: "Rules and dates can change. Use the official USAAIO pages before registering.",
    },
  ];

  const tracks = {
    middle: {
      title: "Middle School Starter",
      meta: ["12-16 weeks", "Algebra + curiosity", "Gentle Python ramp"],
      description:
        "For students who are newer to programming or machine learning. The target is a confident Round 1 attempt, not racing through every deep learning topic.",
      steps: [
        ["Weeks 1-3", "Python + notebooks", "Write small programs, markdown explanations, and plots."],
        ["Weeks 4-7", "Math foundations", "Learn vectors, probability, and gradients through tiny examples."],
        ["Weeks 8-11", "First ML models", "Build regressions, classifiers, trees, and validation habits."],
        ["Weeks 12-16", "Round 1 practice", "Solve past tasks slowly, then repeat them under time limits."],
      ],
    },
    core: {
      title: "High School Core",
      meta: ["10-14 weeks", "Python comfortable", "Round 1 to Round 2"],
      description:
        "For students with coding experience who need a complete AI contest track. Keep theory and implementation moving together each week.",
      steps: [
        ["Weeks 1-2", "Syllabus audit", "Fill gaps in Colab, NumPy, probability, and linear algebra."],
        ["Weeks 3-6", "Classical ML", "Derive and implement core models, then use scikit-learn carefully."],
        ["Weeks 7-10", "PyTorch + networks", "Train MLPs and CNNs while writing derivations by hand."],
        ["Weeks 11-14", "Full practice loop", "Alternate timed official problems with correction notebooks."],
      ],
    },
    advanced: {
      title: "Team Selection Track",
      meta: ["Ongoing", "Strong math + coding", "Round 2 and camp focus"],
      description:
        "For students targeting the later rounds. The priority becomes depth: transformers, proofs, efficient experiments, and crisp written reasoning.",
      steps: [
        ["Block 1", "Theory depth", "Prove model facts, optimization claims, and estimator behavior."],
        ["Block 2", "Deep learning craft", "Implement MLPs, CNNs, transformers, and training diagnostics."],
        ["Block 3", "Open-ended tasks", "Design baselines, ablations, and evidence-backed conclusions."],
        ["Block 4", "Camp readiness", "Practice communicating under pressure and reviewing unfamiliar methods."],
      ],
    },
  };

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
    officialFacts,
    tracks,
    resources,
    seasonPhases,
    checklistItems,
  };
})();
