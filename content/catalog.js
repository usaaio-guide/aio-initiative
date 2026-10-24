(function () {
  const modules = [
    {
      "id": "programming-essentials",
      "title": "NumPy Programming",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Write correct, vectorized Python with arrays, broadcasting, indexing, and numerical dtypes.",
      "prerequisites": [],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.1-PY1-programming-essentials.md",
      "code": "PY1",
      "number": "1.1",
      "prerequisiteTitles": []
    },
    {
      "id": "pandas-data-cleaning-storing",
      "title": "Pandas Data Cleaning",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Load, clean, reshape, join, and summarize tabular data with pandas.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.2-PY2-pandas-data-cleaning-storing.md",
      "code": "PY2",
      "number": "1.2",
      "prerequisiteTitles": [
        "NumPy Programming"
      ]
    },
    {
      "id": "plotting-matplotlib-seaborn",
      "title": "Data Visualization",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Turn distributions, relationships, and model diagnostics into clear matplotlib and seaborn figures.",
      "prerequisites": [
        "programming-essentials",
        "pandas-data-cleaning-storing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.3-PY3-plotting-matplotlib-seaborn.md",
      "code": "PY3",
      "number": "1.3",
      "prerequisiteTitles": [
        "NumPy Programming",
        "Pandas Data Cleaning"
      ]
    },
    {
      "id": "colab-markdown-notebooks",
      "title": "Colab Notebooks",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Write clean notebooks with Markdown, LaTeX, reproducible cells, and fresh-runtime execution.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.4-PY4-colab-markdown-notebooks.md",
      "code": "PY4",
      "number": "1.4",
      "prerequisiteTitles": [
        "NumPy Programming"
      ]
    },
    {
      "id": "scikit-learn-api-ml-pipelines",
      "title": "Scikit-Learn Pipelines",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Use estimators, transformers, pipelines, column transforms, and leakage-free validation.",
      "prerequisites": [
        "pandas-data-cleaning-storing",
        "plotting-matplotlib-seaborn"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.5-PY5-scikit-learn-api-ml-pipelines.md",
      "code": "PY5",
      "number": "1.5",
      "prerequisiteTitles": [
        "Pandas Data Cleaning",
        "Data Visualization"
      ]
    },
    {
      "id": "pytorch-essentials",
      "title": "PyTorch Fundamentals",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Work with tensors, autograd, modules, datasets, dataloaders, and training loops.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.6-PY6-pytorch-essentials.md",
      "code": "PY6",
      "number": "1.6",
      "prerequisiteTitles": [
        "NumPy Programming"
      ]
    },
    {
      "id": "linear-algebra-i-vectors-matrices-systems-transformations",
      "title": "Vectors and Matrices",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Use vectors, norms, dot products, projections, systems, and matrix transformations.",
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.7-MA1-linear-algebra-i-vectors-matrices-systems-transformations.md",
      "code": "MA1",
      "number": "1.7",
      "prerequisiteTitles": [
        "NumPy Programming"
      ]
    },
    {
      "id": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
      "title": "Eigenvalues and Spectral Theory",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Analyze eigenvalues, eigenvectors, diagonalization, positive definiteness, and the spectral theorem.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.8-MA2-linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory.md",
      "code": "MA2",
      "number": "1.8",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "NumPy Programming"
      ]
    },
    {
      "id": "calculus-gradients",
      "title": "Calculus and Gradients",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Differentiate multivariable functions with gradients, Jacobians, Hessians, and chain rules.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.9-MA3-calculus-gradients.md",
      "code": "MA3",
      "number": "1.9",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Eigenvalues and Spectral Theory"
      ]
    },
    {
      "id": "probability-foundations",
      "title": "Probability and Bayes",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Reason with events, conditional probability, Bayes' theorem, independence, and random variables.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.10-PS1-probability-foundations.md",
      "code": "PS1",
      "number": "1.10",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "NumPy Programming"
      ]
    },
    {
      "id": "expectations-multivariate-distributions",
      "title": "Expectation and Joint Distributions",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Compute expectation, variance, covariance, marginals, conditionals, and common multivariate quantities.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "probability-foundations",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.11-PS2-expectations-multivariate-distributions.md",
      "code": "PS2",
      "number": "1.11",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "Probability and Bayes",
        "NumPy Programming"
      ]
    },
    {
      "id": "statistics-hypothesis-testing",
      "title": "Statistical Inference",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Estimate from samples using confidence intervals, hypothesis tests, p-values, and sampling distributions.",
      "prerequisites": [
        "probability-foundations",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.12-PS3-statistics-hypothesis-testing.md",
      "code": "PS3",
      "number": "1.12",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "NumPy Programming"
      ]
    },
    {
      "id": "data-processing-features",
      "title": "Feature Engineering",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Prepare model features with splits, encoding, scaling, missing-value handling, and leakage checks.",
      "prerequisites": [
        "pandas-data-cleaning-storing",
        "probability-foundations",
        "statistics-hypothesis-testing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.13-ML1-data-processing-features.md",
      "code": "ML1",
      "number": "1.13",
      "prerequisiteTitles": [
        "Pandas Data Cleaning",
        "Probability and Bayes",
        "Statistical Inference"
      ]
    },
    {
      "id": "supervised-learning-foundations",
      "title": "Supervised Learning Basics",
      "section": "round1",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Train and analyze linear models, logistic models, kNN, losses, and generalization.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "data-processing-features",
        "probability-foundations",
        "statistics-hypothesis-testing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.14-ML2-supervised-learning-foundations.md",
      "code": "ML2",
      "number": "1.14",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Feature Engineering",
        "Probability and Bayes",
        "Statistical Inference"
      ]
    },
    {
      "id": "kernel-methods-svms",
      "title": "SVMs and Kernels",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Understand maximum-margin classifiers, hinge loss, support vectors, duality, and kernel SVMs.",
      "prerequisites": [
        "supervised-learning-foundations",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.15-ML3-kernel-methods-svms.md",
      "code": "ML3",
      "number": "1.15",
      "prerequisiteTitles": [
        "Supervised Learning Basics",
        "Vectors and Matrices",
        "Eigenvalues and Spectral Theory"
      ]
    },
    {
      "id": "tree-based-models-ensembles",
      "title": "Trees and Ensembles",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Build decision trees, random forests, and boosting models while controlling overfit.",
      "prerequisites": [
        "supervised-learning-foundations",
        "probability-foundations",
        "data-processing-features"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.16-ML4-tree-based-models-ensembles.md",
      "code": "ML4",
      "number": "1.16",
      "prerequisiteTitles": [
        "Supervised Learning Basics",
        "Probability and Bayes",
        "Feature Engineering"
      ]
    },
    {
      "id": "clustering",
      "title": "Clustering Methods",
      "section": "round1",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Compare k-means, hierarchical, spectral, and density clustering without labels.",
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "data-processing-features",
        "supervised-learning-foundations",
        "probability-foundations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.17-ML5-clustering.md",
      "code": "ML5",
      "number": "1.17",
      "prerequisiteTitles": [
        "Vectors and Matrices",
        "Feature Engineering",
        "Supervised Learning Basics",
        "Probability and Bayes",
        "Eigenvalues and Spectral Theory"
      ]
    },
    {
      "id": "neural-networks-perceptrons-mlps-activations",
      "title": "MLPs and Activations",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Build perceptrons and multilayer networks with nonlinear activations and basic backpropagation.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "probability-foundations",
        "supervised-learning-foundations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.18-DL1-neural-networks-perceptrons-mlps-activations.md",
      "code": "DL1",
      "number": "1.18",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "Probability and Bayes",
        "Supervised Learning Basics"
      ]
    },
    {
      "id": "neural-network-regularization-dropout-batchnorm",
      "title": "Regularization and BatchNorm",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Control overfitting with dropout, batch normalization, weight decay, and validation curves.",
      "prerequisites": [
        "supervised-learning-foundations",
        "neural-networks-perceptrons-mlps-activations",
        "statistics-hypothesis-testing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.19-DL2-neural-network-regularization-dropout-batchnorm.md",
      "code": "DL2",
      "number": "1.19",
      "prerequisiteTitles": [
        "Supervised Learning Basics",
        "MLPs and Activations",
        "Statistical Inference"
      ]
    },
    {
      "id": "model-training",
      "title": "Training and Generalization",
      "section": "round1",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Reason about train/test splits, cross-validation, overfitting, underfitting, bias, and variance.",
      "prerequisites": [
        "supervised-learning-foundations",
        "probability-foundations",
        "statistics-hypothesis-testing",
        "data-processing-features",
        "neural-networks-perceptrons-mlps-activations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.20-DL3-model-training.md",
      "code": "DL3",
      "number": "1.20",
      "prerequisiteTitles": [
        "Supervised Learning Basics",
        "Probability and Bayes",
        "Statistical Inference",
        "Feature Engineering",
        "MLPs and Activations"
      ]
    },
    {
      "id": "optimization-adam-sgd",
      "title": "Optimization",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive and use SGD, momentum, RMSProp, Adam, learning rates, and update rules.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "probability-foundations",
        "model-training"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.21-DL4-optimization-adam-sgd.md",
      "code": "DL4",
      "number": "1.21",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Probability and Bayes",
        "Training and Generalization"
      ]
    },
    {
      "id": "convolutional-neural-networks",
      "title": "CNN Fundamentals",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Understand convolution, padding, stride, pooling, feature maps, and transfer learning.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "optimization-adam-sgd",
        "programming-essentials",
        "pytorch-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/1_Round_1/1.22-CV1-convolutional-neural-networks.md",
      "code": "CV1",
      "number": "1.22",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Optimization",
        "NumPy Programming",
        "PyTorch Fundamentals"
      ]
    },
    {
      "id": "backpropagation-mechanics",
      "title": "Matrix Backpropagation",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive backpropagation through computational graphs, vector functions, and matrix expressions.",
      "prerequisites": [
        "calculus-gradients",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "probability-foundations",
        "supervised-learning-foundations",
        "optimization-adam-sgd"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.1-MA4-backpropagation-mechanics.md",
      "code": "MA4",
      "number": "2.1",
      "prerequisiteTitles": [
        "Calculus and Gradients",
        "Eigenvalues and Spectral Theory",
        "Vectors and Matrices",
        "Probability and Bayes",
        "Supervised Learning Basics",
        "Optimization"
      ]
    },
    {
      "id": "advanced-linear-algebra-projections-svd-low-rank",
      "title": "Advanced Linear Algebra",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Use projections, orthogonality, singular values, SVD, PCA links, and low-rank approximation.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "supervised-learning-foundations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.2-MA5-advanced-linear-algebra-projections-svd-low-rank.md",
      "code": "MA5",
      "number": "2.2",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "Supervised Learning Basics"
      ]
    },
    {
      "id": "model-evaluation",
      "title": "Model Evaluation",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Evaluate models with honest splits, confusion-matrix metrics, threshold tradeoffs, curves, and calibration.",
      "prerequisites": [
        "supervised-learning-foundations",
        "statistics-hypothesis-testing"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.3-ML6-model-evaluation.md",
      "code": "ML6",
      "number": "2.3",
      "prerequisiteTitles": [
        "Supervised Learning Basics",
        "Statistical Inference"
      ]
    },
    {
      "id": "dimensionality-reduction",
      "title": "Dimensionality Reduction",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Reduce dimension with PCA, kernel PCA, embeddings, manifolds, and reconstruction error.",
      "prerequisites": [
        "kernel-methods-svms",
        "advanced-linear-algebra-projections-svd-low-rank",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "probability-foundations",
        "clustering"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.4-ML7-dimensionality-reduction.md",
      "code": "ML7",
      "number": "2.4",
      "prerequisiteTitles": [
        "SVMs and Kernels",
        "Advanced Linear Algebra",
        "Eigenvalues and Spectral Theory",
        "Vectors and Matrices",
        "Probability and Bayes",
        "Clustering Methods"
      ]
    },
    {
      "id": "advanced-optimization",
      "title": "Advanced Optimization",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Study convexity, conditioning, momentum, AdamW, schedules, weight decay, and convergence rates.",
      "prerequisites": [
        "optimization-adam-sgd",
        "backpropagation-mechanics",
        "advanced-linear-algebra-projections-svd-low-rank",
        "statistics-hypothesis-testing",
        "neural-networks-perceptrons-mlps-activations",
        "probability-foundations",
        "supervised-learning-foundations",
        "kernel-methods-svms",
        "data-processing-features",
        "model-training"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.5-DL5-advanced-optimization.md",
      "code": "DL5",
      "number": "2.5",
      "prerequisiteTitles": [
        "Optimization",
        "Matrix Backpropagation",
        "Advanced Linear Algebra",
        "Statistical Inference",
        "MLPs and Activations",
        "Probability and Bayes",
        "Supervised Learning Basics",
        "SVMs and Kernels",
        "Feature Engineering",
        "Training and Generalization"
      ]
    },
    {
      "id": "computer-vision-classification-augmentation",
      "title": "Vision Classification",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Train image classifiers with augmentation, normalization, transfer learning, and error analysis.",
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "optimization-adam-sgd",
        "programming-essentials",
        "pytorch-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.6-CV2-computer-vision-classification-augmentation.md",
      "code": "CV2",
      "number": "2.6",
      "prerequisiteTitles": [
        "MLPs and Activations",
        "Optimization",
        "NumPy Programming",
        "PyTorch Fundamentals"
      ]
    },
    {
      "id": "semantic-segmentation-unet-masks",
      "title": "U-Net Segmentation",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Label pixels with U-Net-style models, masks, upsampling, Dice/IoU losses, and class imbalance.",
      "prerequisites": [
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.7-CV3-semantic-segmentation-unet-masks.md",
      "code": "CV3",
      "number": "2.7",
      "prerequisiteTitles": [
        "CNN Fundamentals"
      ]
    },
    {
      "id": "modern-vision-architectures-resnet-efficientnet-transfer",
      "title": "ResNets and Transfer Learning",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Understand residual blocks, EfficientNet scaling, pretrained backbones, and fine-tuning.",
      "prerequisites": [
        "convolutional-neural-networks",
        "semantic-segmentation-unet-masks",
        "neural-network-regularization-dropout-batchnorm",
        "model-training",
        "supervised-learning-foundations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.8-CV4-modern-vision-architectures-resnet-efficientnet-transfer.md",
      "code": "CV4",
      "number": "2.8",
      "prerequisiteTitles": [
        "CNN Fundamentals",
        "U-Net Segmentation",
        "Regularization and BatchNorm",
        "Training and Generalization",
        "Supervised Learning Basics"
      ]
    },
    {
      "id": "transformer-fundamentals",
      "title": "Self-Attention Fundamentals",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Derive QKV attention, scaling, masking, multi-head attention, and positional information.",
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "backpropagation-mechanics",
        "probability-foundations",
        "neural-networks-perceptrons-mlps-activations",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.9-TF1-transformer-fundamentals.md",
      "code": "TF1",
      "number": "2.9",
      "prerequisiteTitles": [
        "Eigenvalues and Spectral Theory",
        "Matrix Backpropagation",
        "Probability and Bayes",
        "MLPs and Activations",
        "Regularization and BatchNorm",
        "CNN Fundamentals"
      ]
    },
    {
      "id": "transformer-architectures-bert-mlm",
      "title": "BERT and Masked LM",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Understand encoder-only transformers, masked language modeling, pretraining, and fine-tuning.",
      "prerequisites": [
        "transformer-fundamentals",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.10-TF2-transformer-architectures-bert-mlm.md",
      "code": "TF2",
      "number": "2.10",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "Regularization and BatchNorm",
        "CNN Fundamentals"
      ]
    },
    {
      "id": "transformer-architectures-gpt-autoregressive",
      "title": "GPT and Causal LM",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Understand decoder-only transformers, causal masks, next-token prediction, sampling, and perplexity.",
      "prerequisites": [
        "transformer-fundamentals",
        "probability-foundations",
        "transformer-architectures-bert-mlm",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.11-TF3-transformer-architectures-gpt-autoregressive.md",
      "code": "TF3",
      "number": "2.11",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "Probability and Bayes",
        "BERT and Masked LM",
        "Regularization and BatchNorm",
        "CNN Fundamentals"
      ]
    },
    {
      "id": "transformer-architectures-t5-encoder-decoder",
      "title": "T5 and Seq2Seq Models",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Map input sequences to output sequences with encoder-decoder attention and text-to-text training.",
      "prerequisites": [
        "transformer-fundamentals",
        "transformer-architectures-gpt-autoregressive",
        "transformer-architectures-bert-mlm",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.12-TF4-transformer-architectures-t5-encoder-decoder.md",
      "code": "TF4",
      "number": "2.12",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "GPT and Causal LM",
        "BERT and Masked LM",
        "Regularization and BatchNorm",
        "CNN Fundamentals"
      ]
    },
    {
      "id": "contrastive-learning",
      "title": "Contrastive Learning",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Learn embeddings with positive/negative pairs, InfoNCE, temperature, SimCLR, MoCo, and CLIP.",
      "prerequisites": [
        "supervised-learning-foundations",
        "convolutional-neural-networks",
        "clustering",
        "neural-network-regularization-dropout-batchnorm",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/2_Round_2/2.14-RP2-contrastive-learning.md",
      "code": "RP2",
      "number": "2.14",
      "prerequisiteTitles": [
        "Supervised Learning Basics",
        "CNN Fundamentals",
        "Clustering Methods",
        "Regularization and BatchNorm",
        "ResNets and Transfer Learning",
        "BERT and Masked LM"
      ]
    },
    {
      "id": "information-theory-core",
      "title": "Information Theory",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Connect entropy, cross-entropy, KL divergence, JS divergence, and likelihood objectives.",
      "prerequisites": [
        "probability-foundations",
        "backpropagation-mechanics",
        "supervised-learning-foundations",
        "contrastive-learning"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.1-PS4-information-theory-core.md",
      "code": "PS4",
      "number": "3.1",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Matrix Backpropagation",
        "Supervised Learning Basics",
        "Contrastive Learning"
      ]
    },
    {
      "id": "object-detection-fpn-yolo",
      "title": "Object Detection",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Detect objects with bounding boxes, IoU, NMS, anchors, FPNs, YOLO, and mAP.",
      "prerequisites": [
        "convolutional-neural-networks",
        "model-evaluation",
        "neural-network-regularization-dropout-batchnorm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.2-CV5-object-detection-fpn-yolo.md",
      "code": "CV5",
      "number": "3.2",
      "prerequisiteTitles": [
        "CNN Fundamentals",
        "Model Evaluation",
        "Regularization and BatchNorm"
      ]
    },
    {
      "id": "vision-transformers-vit-attention",
      "title": "Vision Transformers",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Apply transformers to image patches and compare ViTs with convolutional inductive bias.",
      "prerequisites": [
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "transformer-fundamentals",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.3-CV6-vision-transformers-vit-attention.md",
      "code": "CV6",
      "number": "3.3",
      "prerequisiteTitles": [
        "ResNets and Transfer Learning",
        "Self-Attention Fundamentals",
        "CNN Fundamentals"
      ]
    },
    {
      "id": "natural-language-processing-tokenization-embeddings",
      "title": "Tokenization and Embeddings",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Represent text with tokenization, TF-IDF, Word2Vec, GloVe, and embedding geometry.",
      "prerequisites": [
        "probability-foundations",
        "transformer-fundamentals",
        "supervised-learning-foundations",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "information-theory-core",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.4-NL1-natural-language-processing-tokenization-embeddings.md",
      "code": "NL1",
      "number": "3.4",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Self-Attention Fundamentals",
        "Supervised Learning Basics",
        "Vectors and Matrices",
        "Information Theory",
        "BERT and Masked LM"
      ]
    },
    {
      "id": "sequence-models-transfer-learning",
      "title": "RNNs and Transfer Learning",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Study RNNs, LSTMs, GRUs, vanishing gradients, pretraining, and fine-tuning.",
      "prerequisites": [
        "transformer-fundamentals",
        "neural-networks-perceptrons-mlps-activations",
        "neural-network-regularization-dropout-batchnorm",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "convolutional-neural-networks",
        "supervised-learning-foundations",
        "transformer-architectures-gpt-autoregressive",
        "transformer-architectures-bert-mlm",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "contrastive-learning"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.5-NL2-sequence-models-transfer-learning.md",
      "code": "NL2",
      "number": "3.5",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "MLPs and Activations",
        "Regularization and BatchNorm",
        "Eigenvalues and Spectral Theory",
        "CNN Fundamentals",
        "Supervised Learning Basics",
        "GPT and Causal LM",
        "BERT and Masked LM",
        "ResNets and Transfer Learning",
        "Contrastive Learning"
      ]
    },
    {
      "id": "rag-retrieval-embeddings",
      "title": "RAG and Retrieval",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Build retrieval-augmented systems with embeddings, vector search, chunking, and evidence grounding.",
      "prerequisites": [
        "transformer-fundamentals",
        "natural-language-processing-tokenization-embeddings",
        "contrastive-learning",
        "transformer-architectures-gpt-autoregressive"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.6-TF5-rag-retrieval-embeddings.md",
      "code": "TF5",
      "number": "3.6",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "Tokenization and Embeddings",
        "Contrastive Learning",
        "GPT and Causal LM"
      ]
    },
    {
      "id": "relative-position-rope-positional-methods",
      "title": "Positional Encoding",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Encode order with absolute, relative, sinusoidal, rotary/RoPE, and extrapolated position methods.",
      "prerequisites": [
        "transformer-fundamentals",
        "linear-algebra-i-vectors-matrices-systems-transformations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.7-TF6-relative-position-rope-positional-methods.md",
      "code": "TF6",
      "number": "3.7",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "Vectors and Matrices"
      ]
    },
    {
      "id": "cross-attention-multimodal-attention",
      "title": "Cross-Attention",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Connect two streams with cross-attention for encoder-decoder and multimodal models.",
      "prerequisites": [
        "transformer-fundamentals",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "backpropagation-mechanics",
        "probability-foundations",
        "contrastive-learning",
        "vision-transformers-vit-attention",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "sequence-models-transfer-learning"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.8-TF7-cross-attention-multimodal-attention.md",
      "code": "TF7",
      "number": "3.8",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "Eigenvalues and Spectral Theory",
        "Matrix Backpropagation",
        "Probability and Bayes",
        "Contrastive Learning",
        "Vision Transformers",
        "ResNets and Transfer Learning",
        "RNNs and Transfer Learning"
      ]
    },
    {
      "id": "representation-learning-autoencoders-vaes-latent-spaces",
      "title": "Autoencoders and Latent Spaces",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Learn compressed representations with autoencoders, bottlenecks, reconstruction loss, and latent geometry.",
      "prerequisites": [
        "clustering",
        "dimensionality-reduction",
        "advanced-linear-algebra-projections-svd-low-rank",
        "neural-networks-perceptrons-mlps-activations",
        "information-theory-core",
        "computer-vision-classification-augmentation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/2.13-RP1-representation-learning-autoencoders-vaes-latent-spaces.md",
      "code": "RP1",
      "number": "2.13",
      "prerequisiteTitles": [
        "Clustering Methods",
        "Dimensionality Reduction",
        "Advanced Linear Algebra",
        "MLPs and Activations",
        "Information Theory",
        "Vision Classification"
      ]
    },
    {
      "id": "vae-encoder-decoder-generation",
      "title": "Variational Autoencoders",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Derive VAEs with latent distributions, ELBO, KL terms, and the reparameterization trick.",
      "prerequisites": [
        "clustering",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "information-theory-core",
        "transformer-architectures-gpt-autoregressive",
        "probability-foundations",
        "model-evaluation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.10-RP3-vae-encoder-decoder-generation.md",
      "code": "RP3",
      "number": "3.10",
      "prerequisiteTitles": [
        "Clustering Methods",
        "Autoencoders and Latent Spaces",
        "Information Theory",
        "GPT and Causal LM",
        "Probability and Bayes",
        "Model Evaluation"
      ]
    },
    {
      "id": "autoregressive-generative-models",
      "title": "Autoregressive Generation",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Factor sequence or image distributions into conditional predictions and sample from them.",
      "prerequisites": [
        "natural-language-processing-tokenization-embeddings",
        "probability-foundations",
        "information-theory-core",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "transformer-architectures-gpt-autoregressive",
        "contrastive-learning",
        "model-evaluation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.9-RP4-autoregressive-generative-models.md",
      "code": "RP4",
      "number": "3.9",
      "prerequisiteTitles": [
        "Tokenization and Embeddings",
        "Probability and Bayes",
        "Information Theory",
        "Autoencoders and Latent Spaces",
        "GPT and Causal LM",
        "Contrastive Learning",
        "Model Evaluation"
      ]
    },
    {
      "id": "generative-adversarial-networks",
      "title": "GANs",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Train generator-discriminator systems and evaluate adversarial generation quality.",
      "prerequisites": [
        "representation-learning-autoencoders-vaes-latent-spaces",
        "transformer-architectures-gpt-autoregressive",
        "information-theory-core",
        "vae-encoder-decoder-generation",
        "advanced-optimization",
        "probability-foundations",
        "model-evaluation",
        "supervised-learning-foundations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.11-GM1-generative-adversarial-networks.md",
      "code": "GM1",
      "number": "3.11",
      "prerequisiteTitles": [
        "Autoencoders and Latent Spaces",
        "GPT and Causal LM",
        "Information Theory",
        "Variational Autoencoders",
        "Advanced Optimization",
        "Probability and Bayes",
        "Model Evaluation",
        "Supervised Learning Basics"
      ]
    },
    {
      "id": "diffusion-models",
      "title": "Diffusion Models",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Derive forward noise, reverse denoising, score estimation, DDPMs, and latent diffusion.",
      "prerequisites": [
        "vae-encoder-decoder-generation",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "information-theory-core",
        "semantic-segmentation-unet-masks",
        "modern-vision-architectures-resnet-efficientnet-transfer"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.12-GM2-diffusion-models.md",
      "code": "GM2",
      "number": "3.12",
      "prerequisiteTitles": [
        "Variational Autoencoders",
        "Autoencoders and Latent Spaces",
        "Information Theory",
        "U-Net Segmentation",
        "ResNets and Transfer Learning"
      ]
    },
    {
      "id": "physics-informed-neural-networks",
      "title": "Physics-Informed NNs",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Train networks that satisfy differential equations through residual losses and autograd.",
      "prerequisites": [
        "backpropagation-mechanics",
        "pytorch-essentials",
        "optimization-adam-sgd",
        "advanced-optimization",
        "convolutional-neural-networks"
      ],
      "author": "AIO Initiative Team",
      "file": "content/3_Camp/3.13-XT1-physics-informed-neural-networks.md",
      "code": "XT1",
      "number": "3.13",
      "prerequisiteTitles": [
        "Matrix Backpropagation",
        "PyTorch Fundamentals",
        "Optimization",
        "Advanced Optimization",
        "CNN Fundamentals"
      ]
    },
    {
      "id": "applied-information-theory",
      "title": "Applied Information Theory",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Apply mutual information, information bottlenecks, variational bounds, and compression ideas.",
      "prerequisites": [
        "probability-foundations",
        "backpropagation-mechanics",
        "supervised-learning-foundations",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "natural-language-processing-tokenization-embeddings",
        "contrastive-learning",
        "transformer-architectures-bert-mlm"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.1-PS5-applied-information-theory.md",
      "code": "PS5",
      "number": "4.1",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Matrix Backpropagation",
        "Supervised Learning Basics",
        "Autoencoders and Latent Spaces",
        "ResNets and Transfer Learning",
        "Tokenization and Embeddings",
        "Contrastive Learning",
        "BERT and Masked LM"
      ]
    },
    {
      "id": "gqa-mla-attention-complexity",
      "title": "GQA and MLA",
      "section": "advanced",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Reduce attention serving cost with multi-query, grouped-query, and multi-head latent attention.",
      "prerequisites": [
        "transformer-fundamentals",
        "transformer-architectures-gpt-autoregressive",
        "transformer-architectures-bert-mlm",
        "programming-essentials"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.2-TF8-gqa-mla-attention-complexity.md",
      "code": "TF8",
      "number": "4.2",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "GPT and Causal LM",
        "BERT and Masked LM",
        "NumPy Programming"
      ]
    },
    {
      "id": "efficient-attention-long-context",
      "title": "Efficient Attention",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Scale long-context attention with FlashAttention, sparse attention, linear attention, and KV caching.",
      "prerequisites": [
        "transformer-fundamentals",
        "programming-essentials",
        "gqa-mla-attention-complexity",
        "convolutional-neural-networks",
        "kernel-methods-svms",
        "advanced-linear-algebra-projections-svd-low-rank",
        "sequence-models-transfer-learning"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.3-TF9-efficient-attention-long-context.md",
      "code": "TF9",
      "number": "4.3",
      "prerequisiteTitles": [
        "Self-Attention Fundamentals",
        "NumPy Programming",
        "GQA and MLA",
        "CNN Fundamentals",
        "SVMs and Kernels",
        "Advanced Linear Algebra",
        "RNNs and Transfer Learning"
      ]
    },
    {
      "id": "multimodal-learning",
      "title": "Vision-Language Models",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Align images and text with shared embeddings, cross-attention, contrastive pretraining, and multimodal adapters.",
      "prerequisites": [
        "contrastive-learning",
        "vision-transformers-vit-attention",
        "transformer-fundamentals",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "sequence-models-transfer-learning",
        "diffusion-models",
        "vae-encoder-decoder-generation"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.4-RP5-multimodal-learning.md",
      "code": "RP5",
      "number": "4.4",
      "prerequisiteTitles": [
        "Contrastive Learning",
        "Vision Transformers",
        "Self-Attention Fundamentals",
        "ResNets and Transfer Learning",
        "RNNs and Transfer Learning",
        "Diffusion Models",
        "Variational Autoencoders"
      ]
    },
    {
      "id": "reinforcement-learning",
      "title": "Reinforcement Learning",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Solve sequential decision problems with MDPs, Bellman updates, value iteration, policies, and Q-learning.",
      "prerequisites": [
        "probability-foundations",
        "advanced-optimization",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "supervised-learning-foundations",
        "convolutional-neural-networks",
        "neural-network-regularization-dropout-batchnorm",
        "sequence-models-transfer-learning",
        "information-theory-core"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.5-RF1-reinforcement-learning.md",
      "code": "RF1",
      "number": "4.5",
      "prerequisiteTitles": [
        "Probability and Bayes",
        "Advanced Optimization",
        "Eigenvalues and Spectral Theory",
        "Supervised Learning Basics",
        "CNN Fundamentals",
        "Regularization and BatchNorm",
        "RNNs and Transfer Learning",
        "Information Theory"
      ]
    },
    {
      "id": "graph-neural-networks",
      "title": "Graph Neural Networks",
      "section": "advanced",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Learn on graphs with message passing, GCNs, GraphSAGE, GAT, GIN, and neighbor sampling.",
      "prerequisites": [
        "convolutional-neural-networks",
        "transformer-fundamentals",
        "supervised-learning-foundations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "advanced-linear-algebra-projections-svd-low-rank",
        "neural-networks-perceptrons-mlps-activations"
      ],
      "author": "AIO Initiative Team",
      "file": "content/4_Advanced/4.6-XT2-graph-neural-networks.md",
      "code": "XT2",
      "number": "4.6",
      "prerequisiteTitles": [
        "CNN Fundamentals",
        "Self-Attention Fundamentals",
        "Supervised Learning Basics",
        "Eigenvalues and Spectral Theory",
        "Advanced Linear Algebra",
        "MLPs and Activations"
      ]
    }
  ];

  window.AIO_CONTENT = { modules };
})();
