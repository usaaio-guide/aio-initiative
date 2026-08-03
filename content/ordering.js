(function () {
  const SECTION_ORDERING = {
    "round1": {
      "label": "Round 1",
      "seoTitle": "Round 1 for USA AI Olympiad",
      "description": "Python and the maths behind it, then the classical models Round 1 keeps coming back to.",
      "path": "content/1_Round_1",
      "route": "round1/",
      "chapters": [
        {
          "name": "Programming and Tooling",
          "description": "Vectorized Python, the data stack, and enough PyTorch to build on.",
          "items": [
            "programming-essentials",
            "data-handling-visualization",
            "pytorch-essentials"
          ]
        },
        {
          "name": "Linear Algebra",
          "description": "Vectors and the geometry of a matrix, up to eigenvalues and the spectral theorem.",
          "items": [
            "vectors-norms-projection",
            "matrices-eigenvalues"
          ]
        },
        {
          "name": "Calculus",
          "description": "Derivatives, the chain rule, and differentiating the matrix expressions a loss is written in.",
          "items": [
            "calculus-for-learning",
            "matrix-calculus"
          ]
        },
        {
          "name": "Probability and Statistics",
          "description": "Random variables and expectation, then estimating a quantity and saying how sure you are.",
          "items": [
            "probability",
            "statistics-sampling"
          ]
        },
        {
          "name": "Classical Machine Learning",
          "description": "Features, the models you derive by hand, and how to tell whether one is any good.",
          "items": [
            "data-processing-features",
            "linear-logistic-regression",
            "knn-and-the-bias-variance-trade-off",
            "support-vector-machines",
            "trees-and-ensembles",
            "clustering"
          ]
        },
        {
          "name": "Neural Networks",
          "description": "From one perceptron to a trained convolutional network, with the training machinery between.",
          "items": [
            "neural-networks",
            "optimizers-and-schedules",
            "regularization-and-normalization",
            "convolutional-neural-networks"
          ]
        }
      ]
    },
    "round2": {
      "label": "Round 2",
      "seoTitle": "Round 2 for USAAIO",
      "description": "Decompositions and optimization, honest evaluation, and the first attention and representation-learning machinery.",
      "path": "content/2_Round_2",
      "route": "round2/",
      "chapters": [
        {
          "name": "Mathematics and Optimization",
          "description": "Matrix decompositions, and how gradient descent actually converges.",
          "items": [
            "advanced-linear-algebra",
            "optimization"
          ]
        },
        {
          "name": "Dimensionality Reduction and Evaluation",
          "description": "Compressing features linearly and nonlinearly, then proving a result is real.",
          "items": [
            "principal-component-analysis",
            "nonlinear-dimensionality-reduction",
            "model-evaluation"
          ]
        },
        {
          "name": "Computer Vision Tasks",
          "description": "Finding objects and labelling pixels, with the metrics that grade both.",
          "items": [
            "object-detection",
            "segmentation-and-keypoints"
          ]
        },
        {
          "name": "Attention",
          "description": "Scaled dot-product attention and the transformer block assembled around it.",
          "items": [
            "transformer-fundamentals"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "Learning useful features without labels — by reconstruction, by transfer, and by comparison.",
          "items": [
            "autoencoders-and-vaes",
            "transfer-and-self-supervised-learning",
            "contrastive-learning"
          ]
        }
      ]
    },
    "camp": {
      "label": "Camp",
      "seoTitle": "USAAIO Camp Preparation",
      "description": "Language models, full transformer architectures, information theory, and the generative families built on top of them.",
      "path": "content/3_Camp",
      "route": "camp/",
      "chapters": [
        {
          "name": "Language Models",
          "description": "Turning text into numbers, modelling it with recurrence, then pretraining and adapting at scale.",
          "items": [
            "nlp",
            "recurrent-sequence-models",
            "pretraining-and-transfer-learning"
          ]
        },
        {
          "name": "Transformer Architectures",
          "description": "The full encoder/decoder stack, and the attention variants layered onto it.",
          "items": [
            "transformer-architectures",
            "advanced-attention"
          ]
        },
        {
          "name": "Information Theory and Generative Models",
          "description": "Entropy and KL divergence, and the generative families built on them.",
          "items": [
            "information-theory",
            "generative-modeling",
            "diffusion-models"
          ]
        },
        {
          "name": "Modern and Scientific Architectures",
          "description": "Current vision backbones, and networks constrained by physics.",
          "items": [
            "modern-vision-architectures",
            "physics-informed-neural-networks"
          ]
        }
      ]
    },
    "advanced": {
      "label": "Advanced",
      "seoTitle": "Advanced USAAIO Topics",
      "description": "Why learning generalizes at all, plus the frontier architectures: efficient attention, multimodal models, graphs, and RL.",
      "path": "content/4_Advanced",
      "route": "advanced/",
      "chapters": [
        {
          "name": "Statistical Learning Theory",
          "description": "Bounds on generalization, and why overparameterized models still work.",
          "items": [
            "statistical-learning-theory"
          ]
        },
        {
          "name": "Reinforcement Learning",
          "description": "Learning from reward instead of labels, from MDPs up to preference optimization.",
          "items": [
            "reinforcement-learning-foundations",
            "deep-reinforcement-learning"
          ]
        },
        {
          "name": "Frontier Architectures",
          "description": "Sub-quadratic attention, cross-modal models, and learning on graphs.",
          "items": [
            "efficient-attention",
            "multimodal-learning",
            "graph-neural-networks"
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
