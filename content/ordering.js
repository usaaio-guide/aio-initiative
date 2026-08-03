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
          "name": "Supervised Learning",
          "description": "Features, and the labelled-data models you can derive by hand — one algorithm at a time.",
          "items": [
            "data-processing-features",
            "linear-regression",
            "logistic-regression",
            "k-nearest-neighbours",
            "bias-variance-and-model-selection",
            "support-vector-machines",
            "kernel-methods",
            "decision-trees",
            "ensemble-methods"
          ]
        },
        {
          "name": "Unsupervised Learning",
          "description": "Four ways to find structure without labels, and how their assumptions differ.",
          "items": [
            "k-means-clustering",
            "gaussian-mixture-models",
            "hierarchical-clustering",
            "density-based-clustering"
          ]
        },
        {
          "name": "Neural Networks",
          "description": "From one perceptron to a trained convolutional network, with the training machinery between.",
          "items": [
            "neural-networks",
            "optimizers",
            "learning-rate-schedules",
            "regularization",
            "normalization",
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
          "name": "Matrix Decompositions",
          "description": "The SVD, and what a matrix's norms say about the numerical trouble it will cause.",
          "items": [
            "singular-value-decomposition",
            "matrix-norms-and-conditioning"
          ]
        },
        {
          "name": "Optimization Theory",
          "description": "Convergence when the problem is convex, and what changes when it is neither convex nor exact.",
          "items": [
            "convex-optimization",
            "stochastic-and-nonconvex-optimization"
          ]
        },
        {
          "name": "Dimensionality Reduction",
          "description": "Compressing features linearly, then in a kernel space, then on a curved manifold.",
          "items": [
            "principal-component-analysis",
            "kernel-pca",
            "manifold-learning-and-t-sne"
          ]
        },
        {
          "name": "Model Evaluation",
          "description": "Grading a classifier, then asking whether its probabilities mean anything.",
          "items": [
            "classification-metrics",
            "calibration-and-regression-metrics"
          ]
        },
        {
          "name": "Computer Vision Tasks",
          "description": "Finding objects, labelling pixels, and locating parts — with the metrics that grade each.",
          "items": [
            "object-detection",
            "semantic-segmentation",
            "keypoint-estimation"
          ]
        },
        {
          "name": "Attention",
          "description": "Scaled dot-product attention, and the transformer block assembled around it.",
          "items": [
            "attention-mechanisms",
            "transformer-block"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "Learning useful features without labels — by reconstruction, by transfer, and by comparison.",
          "items": [
            "autoencoders",
            "variational-autoencoders",
            "word-embeddings",
            "transfer-learning",
            "self-supervised-learning",
            "contrastive-learning",
            "non-contrastive-methods"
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
          "name": "Language Modelling",
          "description": "Turning text into tokens, then predicting the next one and choosing what to emit.",
          "items": [
            "tokenization",
            "language-modelling-and-decoding"
          ]
        },
        {
          "name": "Recurrent Models",
          "description": "The sequential architectures transformers replaced, and the attention that grew out of them.",
          "items": [
            "recurrent-neural-networks",
            "lstm-and-gru",
            "sequence-to-sequence-attention"
          ]
        },
        {
          "name": "Pretraining and Adaptation",
          "description": "What a large model is trained on, how it is adapted, and how performance scales with compute.",
          "items": [
            "pretraining-objectives",
            "fine-tuning-and-adaptation",
            "scaling-laws"
          ]
        },
        {
          "name": "Transformer Architectures",
          "description": "Encoder, decoder, and encoder–decoder stacks, and the sparse routing layered onto them.",
          "items": [
            "transformer-architecture-families",
            "mixture-of-experts"
          ]
        },
        {
          "name": "Attention at Scale",
          "description": "The engineering that makes long context affordable — caching, kernels, positions, sparsity.",
          "items": [
            "kv-cache-and-attention-variants",
            "flash-attention",
            "rotary-and-positional-extrapolation",
            "sparse-and-long-context-attention"
          ]
        },
        {
          "name": "Information Theory",
          "description": "Entropy, KL divergence, and the coding view of a loss function.",
          "items": [
            "information-theory"
          ]
        },
        {
          "name": "Generative Models",
          "description": "The families of generative model, and diffusion in the detail it now deserves.",
          "items": [
            "generative-model-families",
            "generative-adversarial-networks",
            "normalizing-flows",
            "diffusion-models",
            "diffusion-sampling-and-guidance"
          ]
        },
        {
          "name": "Modern Vision",
          "description": "Transformers applied to images, hierarchical backbones, and vision without labels.",
          "items": [
            "vision-transformers",
            "hierarchical-vision-architectures",
            "self-supervised-vision"
          ]
        },
        {
          "name": "Scientific Machine Learning",
          "description": "Networks constrained by physics, and networks that learn an operator rather than a function.",
          "items": [
            "physics-informed-neural-networks",
            "neural-operators"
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
            "pac-learning-and-vc-dimension",
            "rademacher-complexity-and-generalization"
          ]
        },
        {
          "name": "Reinforcement Learning",
          "description": "Learning from reward instead of labels, from MDPs up to preference optimization.",
          "items": [
            "markov-decision-processes",
            "temporal-difference-learning",
            "deep-q-networks",
            "policy-gradient-methods",
            "rlhf-and-preference-optimization"
          ]
        },
        {
          "name": "Efficient Attention",
          "description": "Sub-quadratic alternatives to attention, and an honest account of which ones survived.",
          "items": [
            "linear-attention",
            "low-rank-attention",
            "state-space-models"
          ]
        },
        {
          "name": "Multimodal Learning",
          "description": "Putting images and text in one space, then assembling a model that reasons over both.",
          "items": [
            "multimodal-alignment",
            "vision-language-models"
          ]
        },
        {
          "name": "Graph Neural Networks",
          "description": "Message passing, its spectral derivation, and the theorems that bound what it can do.",
          "items": [
            "message-passing-neural-networks",
            "spectral-graph-networks",
            "gnn-expressive-power-and-limits"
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
