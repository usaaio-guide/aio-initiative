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
