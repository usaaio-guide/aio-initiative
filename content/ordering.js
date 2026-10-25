(function () {
  const SECTION_ORDERING = {
    "round1": {
      "label": "Round 1",
      "seoTitle": "Round 1 for USA AI Olympiad",
      "description": "Markdown in Colab, the mathematics, Python and its data libraries, classical machine learning, PyTorch, deep-learning foundations and the basics of convolutional networks — the seven syllabus areas Round 1 draws from.",
      "path": "content/1_Round_1",
      "route": "round1/",
      "chapters": [
        {
          "name": "Python",
          "description": "",
          "items": [
            "programming-essentials",
            "pandas-data-cleaning-storing",
            "plotting-matplotlib-seaborn",
            "colab-markdown-notebooks",
            "scikit-learn-api-ml-pipelines",
            "pytorch-essentials"
          ]
        },
        {
          "name": "Math",
          "description": "",
          "items": [
            "linear-algebra-i-vectors-matrices-systems-transformations",
            "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "calculus-gradients",
            "backpropagation-mechanics",
            "singular-value-decomposition",
            "matrix-norms-conditioning",
            "convex-optimization"
          ]
        },
        {
          "name": "Probability and Statistics",
          "description": "",
          "items": [
            "probability-foundations",
            "expectations-multivariate-distributions",
            "statistics-hypothesis-testing",
            "generalization-bounds"
          ]
        },
        {
          "name": "Classical ML",
          "description": "",
          "items": [
            "data-processing-features",
            "linear-regression",
            "logistic-regression",
            "k-nearest-neighbours",
            "bias-variance-model-selection",
            "model-evaluation",
            "kernel-methods-svms",
            "decision-trees",
            "ensembles-bagging-boosting",
            "k-means-clustering",
            "hierarchical-clustering",
            "gaussian-mixture-models",
            "density-based-clustering",
            "principal-component-analysis"
          ]
        },
        {
          "name": "Deep Learning",
          "description": "",
          "items": [
            "neural-networks-perceptrons-mlps-activations",
            "neural-network-regularization",
            "normalization",
            "model-training",
            "optimization-adam-sgd"
          ]
        },
        {
          "name": "Computer Vision",
          "description": "",
          "items": [
            "convolutional-neural-networks"
          ]
        }
      ]
    },
    "round2": {
      "label": "Round 2",
      "seoTitle": "Round 2 for AIO",
      "description": "Everything in Round 1, plus the three areas the full syllabus adds: transformers, natural language processing, and computer vision with generative AI.",
      "path": "content/2_Round_2",
      "route": "round2/",
      "chapters": [
        {
          "name": "Probability and Statistics",
          "description": "",
          "items": [
            "entropy-kl-divergence",
            "mutual-information"
          ]
        },
        {
          "name": "Classical ML",
          "description": "",
          "items": [
            "kernel-pca",
            "manifold-learning-tsne"
          ]
        },
        {
          "name": "Deep Learning",
          "description": "",
          "items": [
            "stochastic-nonconvex-optimization"
          ]
        },
        {
          "name": "Computer Vision",
          "description": "",
          "items": [
            "computer-vision-classification-augmentation",
            "hierarchical-vision-architectures",
            "transfer-learning",
            "semantic-segmentation-unet-masks",
            "object-detection-fpn-yolo"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "",
          "items": [
            "transformer-fundamentals",
            "transformer-block",
            "transformer-architectures-bert-mlm",
            "pretraining-objectives",
            "transformer-architectures-gpt-autoregressive",
            "transformer-architectures-t5-encoder-decoder",
            "positional-encoding-rope",
            "linear-attention",
            "vision-transformers-vit-attention"
          ]
        },
        {
          "name": "Natural Language Processing",
          "description": "",
          "items": [
            "tokenization",
            "word-embeddings",
            "recurrent-neural-networks",
            "lstm-gru",
            "fine-tuning-adaptation"
          ]
        },
        {
          "name": "Generative Models",
          "description": "",
          "items": [
            "representation-learning-autoencoders-vaes-latent-spaces",
            "generative-model-families",
            "vae-encoder-decoder-generation",
            "generative-adversarial-networks",
            "diffusion-models",
            "diffusion-sampling-guidance"
          ]
        }
      ]
    },
    "camp": {
      "label": "Camp",
      "seoTitle": "AIO Camp Preparation",
      "description": "Depth past the published syllabus: self-supervised and contrastive representation learning, retrieval, multimodal models, and scientific machine learning.",
      "path": "content/3_Camp",
      "route": "camp/",
      "chapters": [
        {
          "name": "Representation Learning",
          "description": "",
          "items": [
            "contrastive-learning",
            "non-contrastive-methods",
            "self-supervised-learning",
            "self-supervised-vision"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "",
          "items": [
            "rag-retrieval-embeddings"
          ]
        },
        {
          "name": "Multimodal",
          "description": "",
          "items": [
            "cross-attention-multimodal-attention",
            "vision-language-models"
          ]
        },
        {
          "name": "Extra Topics",
          "description": "",
          "items": [
            "physics-informed-neural-networks",
            "neural-operators"
          ]
        }
      ]
    },
    "advanced": {
      "label": "Advanced",
      "seoTitle": "Advanced AIO Topics",
      "description": "Research-level material the syllabus never names — efficient and long-context attention, reinforcement learning, and graph networks.",
      "path": "content/4_Advanced",
      "route": "advanced/",
      "chapters": [
        {
          "name": "Transformers and Attention",
          "description": "",
          "items": [
            "gqa-mla-attention-complexity",
            "flash-attention",
            "sparse-long-context-attention",
            "low-rank-hashing-attention",
            "state-space-models"
          ]
        },
        {
          "name": "Reinforcement Learning",
          "description": "",
          "items": [
            "markov-decision-processes",
            "temporal-difference-learning",
            "deep-q-networks",
            "policy-gradient-methods",
            "rlhf-preference-optimization"
          ]
        },
        {
          "name": "Extra Topics",
          "description": "",
          "items": [
            "graph-neural-networks",
            "spectral-graph-networks"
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

  window.AIO_ORDERING = {
    sections: sectionIds,
    sectionOrdering: SECTION_ORDERING,
    moduleIdToSectionMap,
    moduleIdToURLMap,
  };
})();
