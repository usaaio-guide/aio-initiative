(function () {
  const SECTION_ORDERING = {
    "round1": {
        "label": "Round 1",
        "seoTitle": "Round 1 for USA AI Olympiad",
        "description": "Math foundations and the classical machine-learning models every Round 1 problem builds on.",
        "path": "content/1_Round_1",
        "route": "round1/",
        "chapters": [
            {
                "name": "Math Foundations",
                "description": "Linear algebra, matrix calculus, calculus, and probability — the language every model is written in.",
                "items": [
                    "vectors-matrices",
                    "linear-transformations-eigen",
                    "matrix-calculus",
                    "calculus-foundations",
                    "probability-statistics"
                ]
            },
            {
                "name": "Classical Machine Learning",
                "description": "The supervised models USAAIO expects you to derive, implement from scratch, and use idiomatically.",
                "items": [
                    "linear-regression",
                    "logistic-regression",
                    "knn",
                    "decision-trees"
                ]
            },
            {
                "name": "Neural Networks",
                "description": "From the perceptron to a trained multi-layer network.",
                "items": [
                    "neural-networks"
                ]
            }
        ]
    },
    "round2": {
        "label": "Round 2",
        "seoTitle": "Round 2 for USAAIO",
        "description": "Optimization, evaluation, unsupervised learning, attention, transformers, and convolutional networks.",
        "path": "content/2_Round_2",
        "route": "round2/",
        "chapters": [
            {
                "name": "Optimization and Evaluation",
                "description": "How models are trained and how you prove they work.",
                "items": [
                    "calculus-optimization",
                    "model-evaluation"
                ]
            },
            {
                "name": "Unsupervised and Representation Learning",
                "description": "PCA, SVD, clustering, and autoencoders — structure without labels.",
                "items": [
                    "dimensionality-reduction",
                    "clustering",
                    "autoencoders-representation"
                ]
            },
            {
                "name": "Attention and Transformers",
                "description": "Scaled dot-product attention and the transformer block, derived and built.",
                "items": [
                    "attention-mechanisms",
                    "transformer-fundamentals"
                ]
            },
            {
                "name": "Vision and Implementation",
                "description": "Convolutional networks and fluent PyTorch.",
                "items": [
                    "convolutional-neural-networks",
                    "pytorch-basics"
                ]
            }
        ]
    },
    "camp": {
        "label": "Camp",
        "seoTitle": "USAAIO Camp Preparation",
        "description": "Backpropagation by hand, information theory, and NLP foundations.",
        "path": "content/3_Camp",
        "route": "camp/",
        "chapters": [
            {
                "name": "Deep Learning Theory",
                "description": "Backpropagation derived layer by layer, and the information theory behind every loss function.",
                "items": [
                    "backprop-mlp",
                    "information-theory"
                ]
            },
            {
                "name": "Language",
                "description": "Tokenization, embeddings, and the statistical view of text.",
                "items": [
                    "nlp-foundations"
                ]
            }
        ]
    },
    "advanced": {
        "label": "Advanced",
        "seoTitle": "Advanced USAAIO Topics",
        "description": "Language modeling and generative models — VAEs, GANs, and diffusion.",
        "path": "content/4_Advanced",
        "route": "advanced/",
        "chapters": [
            {
                "name": "Generative AI",
                "description": "Autoregressive language models and deep generative models of images.",
                "items": [
                    "nlp-generative",
                    "generative-modeling"
                ]
            }
        ]
    }
};

  const CURRICULUM_MATRIX = {
    rounds: [
      { id: "round1", label: "Round 1", route: "round1/" },
      { id: "round2", label: "Round 2", route: "round2/" },
      { id: "round3", label: "Round 3", route: "camp/" },
      { id: "advanced", label: "Advanced", route: "advanced/" },
    ],
    subjects: [
      {
        code: "PY",
        label: "Programming",
        modules: [
          { code: "PY1", title: "Programming Essentials", round: "round1" },
          { code: "PY2", title: "Data Handling & Visualization", round: "round1" },
          { code: "PY3", title: "PyTorch Essentials", round: "round1", lectureId: "pytorch-basics" },
        ],
      },
      {
        code: "MA",
        label: "Mathematics",
        modules: [
          { code: "MA1", title: "Linear Algebra", round: "round1", lectureId: "vectors-matrices" },
          { code: "MA2", title: "Calculus & Matrix Calculus", round: "round1", lectureId: "matrix-calculus" },
          { code: "MA3", title: "Advanced Linear Algebra", round: "round2", lectureId: "linear-transformations-eigen" },
        ],
      },
      {
        code: "PS",
        label: "Probability & Statistics",
        modules: [
          { code: "PS1", title: "Probability", round: "round1", lectureId: "probability-statistics" },
          { code: "PS2", title: "Statistics & Sampling", round: "round1" },
          { code: "PS3", title: "Information Theory", round: "round3", lectureId: "information-theory" },
          { code: "PS4", title: "Statistical Learning", round: "advanced" },
        ],
      },
      {
        code: "ML",
        label: "Machine Learning",
        modules: [
          { code: "ML1", title: "Data Processing & Features", round: "round1" },
          { code: "ML2", title: "Supervised Learning Foundations", round: "round1", lectureId: "linear-regression" },
          { code: "ML3", title: "Kernel & Tree-Based Models", round: "round1", lectureId: "decision-trees" },
          { code: "ML4", title: "Clustering", round: "round1", lectureId: "clustering" },
          { code: "ML5", title: "Model Evaluation", round: "round2", lectureId: "model-evaluation" },
          { code: "ML6", title: "Dimensionality Reduction", round: "round2", lectureId: "dimensionality-reduction" },
        ],
      },
      {
        code: "DL",
        label: "Deep Learning",
        modules: [
          { code: "DL1", title: "Neural Networks", round: "round1", lectureId: "neural-networks" },
          { code: "DL2", title: "Model Training", round: "round1" },
          { code: "DL3", title: "Optimization", round: "round2", lectureId: "calculus-optimization" },
        ],
      },
      {
        code: "CV",
        label: "Computer Vision",
        modules: [
          { code: "CV1", title: "Convolutional Neural Networks", round: "round1", lectureId: "convolutional-neural-networks" },
          { code: "CV2", title: "Computer Vision Tasks", round: "round2" },
          { code: "CV3", title: "Modern Vision Architectures", round: "round3" },
        ],
      },
      {
        code: "NL",
        label: "Natural Language",
        modules: [
          { code: "NL1", title: "Natural Language Processing", round: "round3", lectureId: "nlp-foundations" },
          { code: "NL2", title: "Sequence Models & Transfer Learning", round: "round3" },
        ],
      },
      {
        code: "TF",
        label: "Transformers",
        modules: [
          { code: "TF1", title: "Transformer Fundamentals", round: "round2", lectureId: "transformer-fundamentals" },
          { code: "TF2", title: "Transformer Architectures", round: "round3" },
          { code: "TF3", title: "Advanced Attention", round: "round3" },
          { code: "TF4", title: "Efficient Attention", round: "advanced" },
        ],
      },
      {
        code: "RP",
        label: "Representation Learning",
        modules: [
          { code: "RP1", title: "Representation Learning", round: "round2", lectureId: "autoencoders-representation" },
          { code: "RP2", title: "Contrastive Learning", round: "round2" },
          { code: "RP3", title: "Multimodal Learning", round: "advanced" },
        ],
      },
      {
        code: "GM",
        label: "Generative Modeling",
        modules: [
          { code: "GM1", title: "Generative Modeling", round: "round3", lectureId: "generative-modeling" },
          { code: "GM2", title: "Diffusion Models", round: "round3", lectureId: "generative-modeling" },
        ],
      },
      {
        code: "RF",
        label: "Reinforcement Learning",
        modules: [{ code: "RF1", title: "Reinforcement Learning", round: "advanced" }],
      },
      {
        code: "XT",
        label: "Additional Topics",
        modules: [
          { code: "XT1", title: "Miscellaneous", round: "round3" },
          { code: "XT2", title: "Graph Neural Networks", round: "advanced" },
        ],
      },
    ],
  };

  const sectionIds = Object.keys(SECTION_ORDERING);
  const moduleIdToSectionMap = {};
  const moduleIdToURLMap = {};

  sectionIds.forEach((sectionId) => {
    SECTION_ORDERING[sectionId].chapters.forEach((chapter) => {
      chapter.items.forEach((moduleId) => {
        moduleIdToSectionMap[moduleId] = sectionId;
        moduleIdToURLMap[moduleId] = `/module/?id=${moduleId}`;
      });
    });
  });

  window.USAAIO_ORDERING = {
    sections: sectionIds,
    sectionOrdering: SECTION_ORDERING,
    curriculumMatrix: CURRICULUM_MATRIX,
    moduleIdToSectionMap,
    moduleIdToURLMap,
  };
})();
