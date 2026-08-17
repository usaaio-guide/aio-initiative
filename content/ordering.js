(function () {
  const SECTION_ORDERING = {
    "round1": {
      "label": "Round 1",
      "seoTitle": "Round 1 for USA AI Olympiad",
      "description": "Foundational Python, math, probability, classical ML, deep learning, and CNN tools for Round 1.",
      "path": "content/1_Round_1",
      "route": "round1/",
      "chapters": [
        {
          "name": "Python",
          "description": "Python modules in this stage of the guide.",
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
          "description": "Math modules in this stage of the guide.",
          "items": [
            "linear-algebra-i-vectors-matrices-systems-transformations",
            "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
            "calculus-gradients"
          ]
        },
        {
          "name": "Probability and Statistics",
          "description": "Probability and Statistics modules in this stage of the guide.",
          "items": [
            "probability-foundations",
            "expectations-multivariate-distributions",
            "statistics-hypothesis-testing"
          ]
        },
        {
          "name": "Classical ML",
          "description": "Classical ML modules in this stage of the guide.",
          "items": [
            "data-processing-features",
            "supervised-learning-foundations",
            "kernel-methods-svms",
            "tree-based-models-ensembles",
            "clustering"
          ]
        },
        {
          "name": "Deep Learning",
          "description": "Deep Learning modules in this stage of the guide.",
          "items": [
            "neural-networks-perceptrons-mlps-activations",
            "neural-network-regularization-dropout-batchnorm",
            "model-training",
            "optimization-adam-sgd"
          ]
        },
        {
          "name": "Computer Vision",
          "description": "Computer Vision modules in this stage of the guide.",
          "items": [
            "convolutional-neural-networks"
          ]
        }
      ]
    },
    "round2": {
      "label": "Round 2",
      "seoTitle": "Round 2 for USAAIO",
      "description": "Backpropagation, advanced linear algebra, evaluation, vision, transformers, and representation learning for Round 2.",
      "path": "content/2_Round_2",
      "route": "round2/",
      "chapters": [
        {
          "name": "Math",
          "description": "Math modules in this stage of the guide.",
          "items": [
            "backpropagation-mechanics",
            "advanced-linear-algebra-projections-svd-low-rank"
          ]
        },
        {
          "name": "Classical ML",
          "description": "Classical ML modules in this stage of the guide.",
          "items": [
            "model-evaluation",
            "dimensionality-reduction"
          ]
        },
        {
          "name": "Deep Learning",
          "description": "Deep Learning modules in this stage of the guide.",
          "items": [
            "advanced-optimization"
          ]
        },
        {
          "name": "Computer Vision",
          "description": "Computer Vision modules in this stage of the guide.",
          "items": [
            "computer-vision-classification-augmentation",
            "semantic-segmentation-unet-masks",
            "modern-vision-architectures-resnet-efficientnet-transfer"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "Transformers and Attention modules in this stage of the guide.",
          "items": [
            "transformer-fundamentals",
            "transformer-architectures-bert-mlm",
            "transformer-architectures-gpt-autoregressive",
            "transformer-architectures-t5-encoder-decoder"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "Representation Learning modules in this stage of the guide.",
          "items": [
            "contrastive-learning"
          ]
        }
      ]
    },
    "camp": {
      "label": "Camp",
      "seoTitle": "USAAIO Camp Preparation",
      "description": "Information theory, modern vision, NLP, attention variants, representation learning, generative models, and extra topics.",
      "path": "content/3_Camp",
      "route": "camp/",
      "chapters": [
        {
          "name": "Probability and Statistics",
          "description": "Probability and Statistics modules in this stage of the guide.",
          "items": [
            "information-theory-core"
          ]
        },
        {
          "name": "Computer Vision",
          "description": "Computer Vision modules in this stage of the guide.",
          "items": [
            "object-detection-fpn-yolo",
            "vision-transformers-vit-attention"
          ]
        },
        {
          "name": "NLP",
          "description": "NLP modules in this stage of the guide.",
          "items": [
            "natural-language-processing-tokenization-embeddings",
            "sequence-models-transfer-learning"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "Transformers and Attention modules in this stage of the guide.",
          "items": [
            "rag-retrieval-embeddings",
            "relative-position-rope-positional-methods",
            "cross-attention-multimodal-attention"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "Representation Learning modules in this stage of the guide.",
          "items": [
            "representation-learning-autoencoders-vaes-latent-spaces",
            "vae-encoder-decoder-generation",
            "autoregressive-generative-models"
          ]
        },
        {
          "name": "Generative Models",
          "description": "Generative Models modules in this stage of the guide.",
          "items": [
            "generative-adversarial-networks",
            "diffusion-models"
          ]
        },
        {
          "name": "Extra",
          "description": "Extra modules in this stage of the guide.",
          "items": [
            "physics-informed-neural-networks"
          ]
        }
      ]
    },
    "advanced": {
      "label": "Advanced",
      "seoTitle": "Advanced USAAIO Topics",
      "description": "Extension topics including applied information theory, efficient attention, multimodal learning, RL, and graphs.",
      "path": "content/4_Advanced",
      "route": "advanced/",
      "chapters": [
        {
          "name": "Probability and Statistics",
          "description": "Probability and Statistics modules in this stage of the guide.",
          "items": [
            "applied-information-theory"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "Transformers and Attention modules in this stage of the guide.",
          "items": [
            "gqa-mla-attention-complexity",
            "efficient-attention-long-context"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "Representation Learning modules in this stage of the guide.",
          "items": [
            "multimodal-learning"
          ]
        },
        {
          "name": "Reinforcement Learning",
          "description": "Reinforcement Learning modules in this stage of the guide.",
          "items": [
            "reinforcement-learning"
          ]
        },
        {
          "name": "Extra",
          "description": "Extra modules in this stage of the guide.",
          "items": [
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
