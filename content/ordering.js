(function () {
  const SECTION_ORDERING = {
    "round1": {
        "label": "Round 1",
        "seoTitle": "Round 1 for USA AI Olympiad",
        "description": "The math you need, then the classical models Round 1 keeps coming back to.",
        "path": "content/1_Round_1",
        "route": "round1/",
        "chapters": [
            {
                "name": "Math Foundations",
                "description": "Linear algebra, matrix calculus, calculus, and probability.",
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
                "description": "The supervised models you are expected to derive and implement yourself, not just call.",
                "items": [
                    "linear-regression",
                    "logistic-regression",
                    "knn",
                    "decision-trees"
                ]
            },
            {
                "name": "Neural Networks",
                "description": "Working up from a single perceptron to a trained multi-layer network.",
                "items": [
                    "neural-networks"
                ]
            }
        ]
    },
    "round2": {
        "label": "Round 2",
        "seoTitle": "Round 2 for USAAIO",
        "description": "Training and evaluating models properly, then unsupervised methods, attention, and convolutions.",
        "path": "content/2_Round_2",
        "route": "round2/",
        "chapters": [
            {
                "name": "Optimization and Evaluation",
                "description": "How training actually works, and how to show a result is real.",
                "items": [
                    "calculus-optimization",
                    "model-evaluation"
                ]
            },
            {
                "name": "Unsupervised and Representation Learning",
                "description": "Finding structure in data that has no labels: PCA, SVD, clustering, and autoencoders.",
                "items": [
                    "dimensionality-reduction",
                    "clustering",
                    "autoencoders-representation"
                ]
            },
            {
                "name": "Attention and Transformers",
                "description": "Scaled dot-product attention, then the transformer block assembled around it.",
                "items": [
                    "attention-mechanisms",
                    "transformer-fundamentals"
                ]
            },
            {
                "name": "Vision and Implementation",
                "description": "Convolutional networks, and enough PyTorch to build them comfortably.",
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
        "description": "Backpropagation worked out by hand, the information theory behind the losses, and how text becomes numbers.",
        "path": "content/3_Camp",
        "route": "camp/",
        "chapters": [
            {
                "name": "Deep Learning Theory",
                "description": "Backpropagation derived layer by layer, plus the information theory sitting behind the losses.",
                "items": [
                    "backprop-mlp",
                    "information-theory"
                ]
            },
            {
                "name": "Language",
                "description": "Tokenization, embeddings, and treating text as statistics.",
                "items": [
                    "nlp-foundations"
                ]
            }
        ]
    },
    "advanced": {
        "label": "Advanced",
        "seoTitle": "Advanced USAAIO Topics",
        "description": "Language modeling, and the three families of generative model: VAEs, GANs, and diffusion.",
        "path": "content/4_Advanced",
        "route": "advanced/",
        "chapters": [
            {
                "name": "Generative AI",
                "description": "Autoregressive language models, and generative models of images.",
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
