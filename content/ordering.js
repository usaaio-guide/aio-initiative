(function () {
  const SECTION_ORDERING = {
    "round1": {
        "label": "Round 1",
        "seoTitle": "Round 1 for USA AI Olympiad",
        "description": "Orientation, notebook fluency, foundations in math and data, and first machine-learning models.",
        "path": "content/1_Round_1",
        "route": "round1/",
        "chapters": [
            {
                "name": "Getting Started",
                "description": "Official rules, notebook explanations, and Python fluency.",
                "items": [
                    "orientation",
                    "notebooks-markdown",
                    "python-core"
                ]
            },
            {
                "name": "Math Foundations",
                "description": "Linear algebra, matrix calculus, probability, statistics, and calculus for learning.",
                "items": [
                    "vectors-matrices",
                    "linear-transformations-eigen",
                    "linear-algebra",
                    "matrix-calculus",
                    "probability-statistics",
                    "calculus-foundations"
                ]
            },
            {
                "name": "Data and Classical ML",
                "description": "Data processing plus supervised learning models used as contest baselines.",
                "items": [
                    "data-processing",
                    "numpy-pandas",
                    "classical-ml-overview",
                    "linear-regression",
                    "logistic-regression",
                    "knn",
                    "decision-trees",
                    "random-forests",
                    "gradient-boosting"
                ]
            },
            {
                "name": "Neural Nets and Practice",
                "description": "Neural-network basics, training discipline, and official-style review.",
                "items": [
                    "neural-networks",
                    "model-training",
                    "past-problems"
                ]
            }
        ]
    },
    "round2": {
        "label": "Round 2",
        "seoTitle": "Round 2 for USAAIO",
        "description": "Optimization, advanced linear algebra, model evaluation, representation learning, attention, vision, and workflow execution.",
        "path": "content/2_Round_2",
        "route": "round2/",
        "chapters": [
            {
                "name": "Optimization and Evaluation",
                "description": "Descent methods, convexity, schedules, metrics, and validation discipline.",
                "items": [
                    "calculus-optimization",
                    "advanced-optimization",
                    "model-evaluation",
                    "classic-models",
                    "sklearn-workflow"
                ]
            },
            {
                "name": "Unsupervised and Representation Learning",
                "description": "SVD, PCA, clustering, autoencoders, and latent representations.",
                "items": [
                    "advanced-linear-algebra",
                    "dimensionality-reduction",
                    "clustering",
                    "unsupervised",
                    "autoencoders-representation"
                ]
            },
            {
                "name": "Attention and Transformers",
                "description": "Attention families, efficient variants, and transformer building blocks.",
                "items": [
                    "attention-mechanisms",
                    "mha-gqa",
                    "mla",
                    "linear-attention-round2",
                    "transformer-fundamentals"
                ]
            },
            {
                "name": "Vision and Implementation",
                "description": "Convolutional networks, computer vision workflows, PyTorch, and contest execution.",
                "items": [
                    "convolutional-neural-networks",
                    "computer-vision-round2",
                    "pytorch-basics",
                    "contest-strategy"
                ]
            }
        ]
    },
    "camp": {
        "label": "Camp",
        "seoTitle": "USAAIO Camp Preparation",
        "description": "Deep learning theory, NLP, information theory, contrastive learning, modern architectures, advanced vision, and generative modeling.",
        "path": "content/3_Camp",
        "route": "camp/",
        "chapters": [
            {
                "name": "Deep Learning Craft",
                "description": "Backpropagation, MLPs, and modern CNN design patterns.",
                "items": [
                    "backprop-mlp",
                    "modern-cnn-architectures",
                    "cnn-vision"
                ]
            },
            {
                "name": "Language and Information",
                "description": "NLP foundations, information theory, and contrastive objectives.",
                "items": [
                    "nlp-foundations",
                    "information-theory",
                    "contrastive-learning"
                ]
            },
            {
                "name": "Modern Architectures",
                "description": "Transformer architectures, attention review, and advanced vision systems.",
                "items": [
                    "transformer-architectures",
                    "transformers",
                    "advanced-computer-vision"
                ]
            },
            {
                "name": "Generative Systems",
                "description": "Generative modeling families and latent-variable reasoning.",
                "items": [
                    "generative-modeling"
                ]
            }
        ]
    },
    "advanced": {
        "label": "Advanced",
        "seoTitle": "Advanced USAAIO Topics",
        "description": "Statistical learning, efficient attention, reinforcement learning, multimodal systems, graph neural networks, and generative AI review.",
        "path": "content/4_Advanced",
        "route": "advanced/",
        "chapters": [
            {
                "name": "Statistical and Generative Reasoning",
                "description": "Statistical learning plus generative AI review.",
                "items": [
                    "nlp-generative",
                    "statistical-learning"
                ]
            },
            {
                "name": "Frontier Architectures",
                "description": "Efficient attention, multimodal learning, and graph neural networks.",
                "items": [
                    "efficient-attention",
                    "multimodal-learning",
                    "graph-neural-networks"
                ]
            },
            {
                "name": "Sequential Decision Making",
                "description": "Reinforcement learning foundations for advanced modeling problems.",
                "items": [
                    "reinforcement-learning"
                ]
            }
        ]
    }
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
    moduleIdToSectionMap,
    moduleIdToURLMap,
  };
})();
