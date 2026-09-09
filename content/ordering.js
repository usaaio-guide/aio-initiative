(function () {
  const SECTION_ORDERING = {
    "round1": {
      "label": "Round 1",
      "seoTitle": "Round 1 for USA AI Olympiad",
      "description": "Start here. Round 1 rewards fluency with arrays, probability, and the models you should be able to reason through without a library doing the thinking for you.",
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
            "calculus-gradients"
          ]
        },
        {
          "name": "Probability and Statistics",
          "description": "",
          "items": [
            "probability-foundations",
            "expectations-multivariate-distributions",
            "statistics-hypothesis-testing"
          ]
        },
        {
          "name": "Classical ML",
          "description": "",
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
          "description": "",
          "items": [
            "neural-networks-perceptrons-mlps-activations",
            "neural-network-regularization-dropout-batchnorm",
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
      "description": "Round 2 moves past recognition. Expect to derive backpropagation, diagnose a model honestly, and explain what is happening inside a vision model or transformer.",
      "path": "content/2_Round_2",
      "route": "round2/",
      "chapters": [
        {
          "name": "Math",
          "description": "",
          "items": [
            "backpropagation-mechanics",
            "advanced-linear-algebra-projections-svd-low-rank"
          ]
        },
        {
          "name": "Classical ML",
          "description": "",
          "items": [
            "model-evaluation",
            "dimensionality-reduction"
          ]
        },
        {
          "name": "Deep Learning",
          "description": "",
          "items": [
            "advanced-optimization"
          ]
        },
        {
          "name": "Computer Vision",
          "description": "",
          "items": [
            "computer-vision-classification-augmentation",
            "semantic-segmentation-unet-masks",
            "modern-vision-architectures-resnet-efficientnet-transfer"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "",
          "items": [
            "transformer-fundamentals",
            "transformer-architectures-bert-mlm",
            "transformer-architectures-gpt-autoregressive",
            "transformer-architectures-t5-encoder-decoder"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "",
          "items": [
            "contrastive-learning"
          ]
        }
      ]
    },
    "camp": {
      "label": "Camp",
      "seoTitle": "AIO Camp Preparation",
      "description": "Camp material is wider and less forgiving of memorised recipes. Use these notes to practise explaining an unfamiliar model from its objective and architecture.",
      "path": "content/3_Camp",
      "route": "camp/",
      "chapters": [
        {
          "name": "Probability and Statistics",
          "description": "",
          "items": [
            "information-theory-core"
          ]
        },
        {
          "name": "Computer Vision",
          "description": "",
          "items": [
            "object-detection-fpn-yolo",
            "vision-transformers-vit-attention"
          ]
        },
        {
          "name": "NLP",
          "description": "",
          "items": [
            "natural-language-processing-tokenization-embeddings",
            "sequence-models-transfer-learning"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "",
          "items": [
            "rag-retrieval-embeddings",
            "relative-position-rope-positional-methods",
            "cross-attention-multimodal-attention"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "",
          "items": [
            "representation-learning-autoencoders-vaes-latent-spaces",
            "vae-encoder-decoder-generation",
            "autoregressive-generative-models"
          ]
        },
        {
          "name": "Generative Models",
          "description": "",
          "items": [
            "generative-adversarial-networks",
            "diffusion-models"
          ]
        },
        {
          "name": "Extra",
          "description": "",
          "items": [
            "physics-informed-neural-networks"
          ]
        }
      ]
    },
    "advanced": {
      "label": "Advanced",
      "seoTitle": "Advanced AIO Topics",
      "description": "These topics sit beyond the main route. Pick one when the earlier modules feel comfortable and you want to follow an idea further than the syllabus requires.",
      "path": "content/4_Advanced",
      "route": "advanced/",
      "chapters": [
        {
          "name": "Probability and Statistics",
          "description": "",
          "items": [
            "applied-information-theory"
          ]
        },
        {
          "name": "Transformers and Attention",
          "description": "",
          "items": [
            "gqa-mla-attention-complexity",
            "efficient-attention-long-context"
          ]
        },
        {
          "name": "Representation Learning",
          "description": "",
          "items": [
            "multimodal-learning"
          ]
        },
        {
          "name": "Reinforcement Learning",
          "description": "",
          "items": [
            "reinforcement-learning"
          ]
        },
        {
          "name": "Extra",
          "description": "",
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

  window.AIO_ORDERING = {
    sections: sectionIds,
    sectionOrdering: SECTION_ORDERING,
    moduleIdToSectionMap,
    moduleIdToURLMap,
  };
})();
