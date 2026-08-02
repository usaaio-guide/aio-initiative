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
          "name": "Math Foundations",
          "description": "Linear algebra and the calculus you differentiate a loss with.",
          "items": [
            "linear-algebra",
            "calculus-matrix-calculus"
          ]
        },
        {
          "name": "Probability and Statistics",
          "description": "Random variables, estimation, and reading a number off a sample honestly.",
          "items": [
            "probability",
            "statistics-sampling"
          ]
        },
        {
          "name": "Classical Machine Learning",
          "description": "Features, the supervised models you derive by hand, and unsupervised grouping.",
          "items": [
            "data-processing-features",
            "supervised-learning-foundations",
            "kernel-tree-models",
            "clustering"
          ]
        },
        {
          "name": "Neural Networks",
          "description": "From one perceptron to a trained convolutional network.",
          "items": [
            "neural-networks",
            "model-training",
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
          "name": "Math and Optimization",
          "description": "Matrix decompositions, and how gradient descent actually converges.",
          "items": [
            "advanced-linear-algebra",
            "optimization"
          ]
        },
        {
          "name": "Machine Learning Methods",
          "description": "Compressing features, and proving a result is real rather than lucky.",
          "items": [
            "dimensionality-reduction",
            "model-evaluation"
          ]
        },
        {
          "name": "Vision and Attention",
          "description": "Detection and segmentation, then scaled dot-product attention.",
          "items": [
            "computer-vision-tasks",
            "transformer-fundamentals"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "Learning useful features without labels, by reconstruction and by comparison.",
          "items": [
            "representation-learning",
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
          "name": "Language and Sequence Models",
          "description": "Turning text into numbers, then modelling it with recurrence and transfer.",
          "items": [
            "nlp",
            "sequence-models-transfer"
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
          "description": "Entropy and KL divergence, and the three generative families built on them.",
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
          "name": "Frontier Architectures",
          "description": "Sub-quadratic attention, cross-modal models, and learning on graphs.",
          "items": [
            "efficient-attention",
            "multimodal-learning",
            "graph-neural-networks"
          ]
        },
        {
          "name": "Reinforcement Learning",
          "description": "Learning from reward instead of labels.",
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
