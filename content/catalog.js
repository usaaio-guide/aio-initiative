(function () {
  const modules = [
    {
        "id": "orientation",
        "title": "USAAIO Orientation",
        "section": "round1",
        "level": "Start",
        "time": "1-2 days",
        "summary": "Understand the rounds, official syllabus, notebook workflow, and what a strong AI olympiad answer looks like.",
        "outcomes": [
            "Map each round to skills",
            "Set up a study notebook",
            "Read official rules before registering"
        ],
        "prerequisites": [],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/orientation.mdx"
    },
    {
        "id": "notebooks-markdown",
        "title": "Colab, Markdown, and Explanations",
        "section": "round1",
        "level": "Start",
        "time": "2-3 days",
        "summary": "Practice writing math, prose, and code in the same notebook so solutions are clear under time pressure.",
        "outcomes": [
            "Use equations in markdown",
            "Explain assumptions",
            "Keep outputs reproducible"
        ],
        "prerequisites": [
            "orientation"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/notebooks-markdown.mdx"
    },
    {
        "id": "python-core",
        "title": "Python for Modeling",
        "section": "round1",
        "level": "Start",
        "time": "1 week",
        "summary": "Write clean loops, functions, data loaders, and checks before moving into heavy libraries.",
        "outcomes": [
            "Debug with small inputs",
            "Use list and dict patterns",
            "Write testable functions"
        ],
        "prerequisites": [
            "orientation"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/python-core.mdx"
    },
    {
        "id": "vectors-matrices",
        "title": "Vectors and Matrix Operations",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Study vectors, scalar multiplication, dot products, norms, distances, matrix multiplication, identity matrices, and matrix-vector products.",
        "outcomes": [
            "Compute vector and matrix expressions",
            "Track shapes before multiplying",
            "Use norms and distances as model ingredients"
        ],
        "prerequisites": [
            "python-core"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/vectors-matrices.mdx"
    },
    {
        "id": "linear-transformations-eigen",
        "title": "Linear Transformations and Eigenvectors",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Build geometric intuition for matrix transformations, eigenvalues, eigenvectors, and why stable directions matter in AI.",
        "outcomes": [
            "Explain a matrix as a transformation",
            "Recognize eigenvector equations",
            "Connect eigenvectors to variance and dynamics"
        ],
        "prerequisites": [
            "vectors-matrices"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/linear-transformations-eigen.mdx"
    },
    {
        "id": "linear-algebra",
        "title": "Linear Algebra for AI Review",
        "section": "round1",
        "level": "Core",
        "time": "2-3 days",
        "summary": "Pull vectors, matrices, transformations, eigenvectors, projections, and model shapes into one Round 1 review module.",
        "outcomes": [
            "Create a shape checklist",
            "Explain PCA geometry at a high level",
            "Debug common matrix mistakes"
        ],
        "prerequisites": [
            "vectors-matrices",
            "linear-transformations-eigen"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/linear-algebra.mdx"
    },
    {
        "id": "matrix-calculus",
        "title": "Matrix Calculus and Backprop Derivation",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Learn Jacobians, Hessians, matrix derivatives, vectorized gradients, and the first derivation of backpropagation.",
        "outcomes": [
            "Identify Jacobian and Hessian shapes",
            "Differentiate vectorized losses",
            "Trace backpropagation through a computation graph"
        ],
        "prerequisites": [
            "linear-algebra"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/matrix-calculus.mdx"
    },
    {
        "id": "probability-statistics",
        "title": "Probability and Statistics",
        "section": "round1",
        "level": "Core",
        "time": "2 weeks",
        "summary": "Learn probability axioms, conditional probability, Bayes theorem, random variables, expectation, variance, covariance, correlation, sampling, and basic hypothesis testing.",
        "outcomes": [
            "Compute expectations and variances",
            "Use Bayes theorem",
            "Connect sampling to model evaluation"
        ],
        "prerequisites": [
            "python-core"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/probability-statistics.mdx"
    },
    {
        "id": "calculus-foundations",
        "title": "Calculus for Learning Algorithms",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Study derivatives, partial derivatives, chain rule, gradients, directional derivatives, and the intuition behind optimization.",
        "outcomes": [
            "Differentiate scalar and multivariable functions",
            "Use the chain rule in model losses",
            "Explain gradient direction"
        ],
        "prerequisites": [
            "python-core"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/calculus-foundations.mdx"
    },
    {
        "id": "data-processing",
        "title": "Data Processing and Features",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Work with tabular datasets, missing values, categorical features, one-hot encoding, standardization, normalization, splitting, and feature engineering basics.",
        "outcomes": [
            "Clean tabular features",
            "Choose encoding and scaling steps",
            "Split data without leakage"
        ],
        "prerequisites": [
            "python-core"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/data-processing.mdx"
    },
    {
        "id": "numpy-pandas",
        "title": "NumPy, pandas, and Plotting",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Manipulate arrays and tables, visualize distributions, and avoid common notebook mistakes.",
        "outcomes": [
            "Vectorize operations",
            "Clean tabular data",
            "Plot residuals and confusion matrices"
        ],
        "prerequisites": [
            "python-core",
            "data-processing"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/numpy-pandas.mdx"
    },
    {
        "id": "classical-ml-overview",
        "title": "Classical Machine Learning Overview",
        "section": "round1",
        "level": "Core",
        "time": "3-4 days",
        "summary": "Understand supervised learning, regression, classification, baselines, losses, metrics, and how classical models fit into the USAAIO path.",
        "outcomes": [
            "Separate regression from classification",
            "Choose a baseline model",
            "Describe train and validation loops"
        ],
        "prerequisites": [
            "probability-statistics",
            "data-processing"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/classical-ml-overview.mdx"
    },
    {
        "id": "linear-regression",
        "title": "Linear Regression",
        "section": "round1",
        "level": "Core",
        "time": "4-5 days",
        "summary": "Derive least squares, implement gradient descent, interpret coefficients, and understand residuals.",
        "outcomes": [
            "Derive the least-squares gradient",
            "Implement a linear baseline",
            "Interpret coefficients and residual plots"
        ],
        "prerequisites": [
            "classical-ml-overview",
            "linear-algebra",
            "calculus-foundations"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/linear-regression.mdx"
    },
    {
        "id": "logistic-regression",
        "title": "Logistic Regression",
        "section": "round1",
        "level": "Core",
        "time": "4-5 days",
        "summary": "Use sigmoid and softmax models for classification, connect logits to probabilities, and train with cross entropy.",
        "outcomes": [
            "Explain logits and probabilities",
            "Compute binary cross entropy",
            "Choose a classification threshold"
        ],
        "prerequisites": [
            "linear-regression"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/logistic-regression.mdx"
    },
    {
        "id": "knn",
        "title": "k-Nearest Neighbors",
        "section": "round1",
        "level": "Core",
        "time": "2-3 days",
        "summary": "Classify and regress with distance-based voting while understanding scaling, distance metrics, and the curse of dimensionality.",
        "outcomes": [
            "Implement kNN prediction",
            "Explain why scaling matters",
            "Choose k with validation"
        ],
        "prerequisites": [
            "data-processing",
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/knn.mdx"
    },
    {
        "id": "decision-trees",
        "title": "Decision Trees",
        "section": "round1",
        "level": "Core",
        "time": "4-5 days",
        "summary": "Learn splits, impurity, information gain, pruning intuition, and why trees are strong tabular baselines.",
        "outcomes": [
            "Compute a simple split score",
            "Trace a prediction path",
            "Explain overfitting in deep trees"
        ],
        "prerequisites": [
            "classical-ml-overview"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/decision-trees.mdx"
    },
    {
        "id": "random-forests",
        "title": "Random Forests",
        "section": "round1",
        "level": "Core",
        "time": "3-4 days",
        "summary": "Combine many decorrelated decision trees with bootstrapping and feature randomness to reduce variance.",
        "outcomes": [
            "Explain bagging",
            "Compare a tree to a forest",
            "Use feature importance carefully"
        ],
        "prerequisites": [
            "decision-trees"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/random-forests.mdx"
    },
    {
        "id": "gradient-boosting",
        "title": "Gradient Boosting Intuition",
        "section": "round1",
        "level": "Core",
        "time": "3-4 days",
        "summary": "Build intuition for additive models that fit residuals or gradients one weak learner at a time.",
        "outcomes": [
            "Describe boosting as sequential correction",
            "Explain learning rate and depth tradeoffs",
            "Compare boosting with random forests"
        ],
        "prerequisites": [
            "decision-trees",
            "calculus-foundations"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/gradient-boosting.mdx"
    },
    {
        "id": "neural-networks",
        "title": "Neural Networks",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Study perceptrons, feedforward networks, hidden layers, ReLU, sigmoid, tanh, softmax, loss functions, and backpropagation intuition.",
        "outcomes": [
            "Draw a feedforward network",
            "Choose output activations by task",
            "Explain backpropagation intuition"
        ],
        "prerequisites": [
            "matrix-calculus",
            "logistic-regression"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/neural-networks.mdx"
    },
    {
        "id": "model-training",
        "title": "Model Training and Generalization",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Understand SGD, mini-batches, Adam, learning rate, epochs, batch size, overfitting, underfitting, and validation sets.",
        "outcomes": [
            "Write a training loop sketch",
            "Diagnose overfitting and underfitting",
            "Tune learning rate and batch size"
        ],
        "prerequisites": [
            "neural-networks"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/model-training.mdx"
    },
    {
        "id": "past-problems",
        "title": "Past Problem Lab",
        "section": "round1",
        "level": "Practice",
        "time": "Ongoing",
        "summary": "Turn official past problems into a repeatable notebook routine: solve, review, rewrite, and generalize.",
        "outcomes": [
            "Run timed sets",
            "Write postmortems",
            "Extract reusable patterns"
        ],
        "prerequisites": [
            "orientation",
            "model-training"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/past-problems.mdx"
    },
    {
        "id": "calculus-optimization",
        "title": "Derivatives and Optimization Review",
        "section": "round2",
        "level": "Core",
        "time": "3-4 days",
        "summary": "Review gradients, losses, regularization, and descent updates before moving into Round 2 optimization.",
        "outcomes": [
            "Differentiate vector losses",
            "Explain descent steps",
            "Spot unstable updates"
        ],
        "prerequisites": [
            "calculus-foundations",
            "matrix-calculus"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/calculus-optimization.mdx"
    },
    {
        "id": "attention-mechanisms",
        "title": "Attention Mechanisms",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study multi-head attention, relative positional embeddings, rotary embeddings, cross attention, attention visualization, and attention complexity.",
        "outcomes": [
            "Compute attention shapes",
            "Explain positional information",
            "Visualize and critique attention maps"
        ],
        "prerequisites": [
            "model-training",
            "linear-algebra"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/attention-mechanisms.mdx"
    },
    {
        "id": "mha-gqa",
        "title": "MHA and GQA",
        "section": "round2",
        "level": "Advanced",
        "time": "3-4 days",
        "summary": "Compare multi-head attention with grouped-query attention and understand why key-value sharing saves memory.",
        "outcomes": [
            "Separate query heads from key-value heads",
            "Estimate KV cache savings",
            "Explain tradeoffs in language models"
        ],
        "prerequisites": [
            "attention-mechanisms"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/mha-gqa.mdx"
    },
    {
        "id": "mla",
        "title": "Multi-Head Latent Attention",
        "section": "round2",
        "level": "Advanced",
        "time": "3-4 days",
        "summary": "Learn the intuition behind compressing key-value state through latent representations for efficient attention.",
        "outcomes": [
            "Describe latent key-value compression",
            "Compare MLA with GQA",
            "Reason about memory and reconstruction tradeoffs"
        ],
        "prerequisites": [
            "mha-gqa"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/mla.mdx"
    },
    {
        "id": "linear-attention-round2",
        "title": "Linear Attention",
        "section": "round2",
        "level": "Advanced",
        "time": "4-5 days",
        "summary": "Study kernel feature maps and recurrence-style rearrangements that reduce attention cost from quadratic to near-linear.",
        "outcomes": [
            "Explain why softmax attention is quadratic",
            "Sketch a kernelized attention update",
            "Name accuracy and stability tradeoffs"
        ],
        "prerequisites": [
            "attention-mechanisms"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/linear-attention-round2.mdx"
    },
    {
        "id": "advanced-linear-algebra",
        "title": "Advanced Linear Algebra",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study spectral decomposition, singular value decomposition, orthogonal projections, rank, null spaces, and low-rank approximation.",
        "outcomes": [
            "Compute projection intuition",
            "Explain SVD factors",
            "Use rank to reason about compression"
        ],
        "prerequisites": [
            "linear-algebra"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/advanced-linear-algebra.mdx"
    },
    {
        "id": "advanced-optimization",
        "title": "Optimization",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Study convex functions, convex optimization, momentum, AdamW, learning-rate schedules, cosine annealing, regularization, and weight decay.",
        "outcomes": [
            "Recognize convex objectives",
            "Compare SGD, momentum, Adam, and AdamW",
            "Explain regularization and schedules"
        ],
        "prerequisites": [
            "calculus-optimization"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/advanced-optimization.mdx"
    },
    {
        "id": "dimensionality-reduction",
        "title": "Dimensionality Reduction",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Study PCA, kernel PCA intuition, manifold learning intuition, variance explained, and feature extraction.",
        "outcomes": [
            "Choose components by variance explained",
            "Explain kernel PCA at a high level",
            "Use reduced features responsibly"
        ],
        "prerequisites": [
            "advanced-linear-algebra"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/dimensionality-reduction.mdx"
    },
    {
        "id": "clustering",
        "title": "Clustering",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Learn k-means, hierarchical clustering, spectral clustering, distance metrics, and cluster evaluation.",
        "outcomes": [
            "Run k-means updates",
            "Compare clustering families",
            "Evaluate clusters without overclaiming"
        ],
        "prerequisites": [
            "probability-statistics",
            "advanced-linear-algebra"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/clustering.mdx"
    },
    {
        "id": "unsupervised",
        "title": "Clustering and PCA Review",
        "section": "round2",
        "level": "Core",
        "time": "2-3 days",
        "summary": "Review unsupervised learning by connecting clustering, PCA, reconstruction, and interpretation.",
        "outcomes": [
            "Implement k-means",
            "Explain PCA objective",
            "Inspect clusters responsibly"
        ],
        "prerequisites": [
            "clustering",
            "dimensionality-reduction"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/unsupervised.mdx"
    },
    {
        "id": "convolutional-neural-networks",
        "title": "Convolutional Neural Networks",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study convolution operators, padding, stride, pooling, receptive fields, CNN feature hierarchies, and transfer learning.",
        "outcomes": [
            "Compute convolution output shapes",
            "Explain receptive fields",
            "Use transfer learning for image baselines"
        ],
        "prerequisites": [
            "neural-networks",
            "model-training"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/convolutional-neural-networks.mdx"
    },
    {
        "id": "computer-vision-round2",
        "title": "Computer Vision",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study image classification, object detection, semantic segmentation, data augmentation, and transfer-learning pipelines.",
        "outcomes": [
            "Choose a vision task formulation",
            "Design image augmentations",
            "Explain detection vs segmentation"
        ],
        "prerequisites": [
            "convolutional-neural-networks"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/computer-vision-round2.mdx"
    },
    {
        "id": "transformer-fundamentals",
        "title": "Transformer Fundamentals",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Learn self-attention, the query-key-value formulation, positional encoding, multi-head attention, encoder architecture, and decoder architecture.",
        "outcomes": [
            "Trace Q, K, and V tensors",
            "Explain encoder and decoder roles",
            "Compute attention complexity"
        ],
        "prerequisites": [
            "attention-mechanisms"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/transformer-fundamentals.mdx"
    },
    {
        "id": "model-evaluation",
        "title": "Model Evaluation",
        "section": "round2",
        "level": "Core",
        "time": "4-5 days",
        "summary": "Study precision, recall, F1 score, ROC curves, AUC, calibration, and confusion matrices.",
        "outcomes": [
            "Choose metrics for imbalanced data",
            "Interpret ROC and AUC",
            "Explain calibration"
        ],
        "prerequisites": [
            "classical-ml-overview"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/model-evaluation.mdx"
    },
    {
        "id": "autoencoders-representation",
        "title": "Autoencoders and Representation Learning",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study autoencoders, denoising autoencoders, variational autoencoders, latent spaces, embedding learning, and feature extraction.",
        "outcomes": [
            "Build an encoder-decoder sketch",
            "Explain denoising objectives",
            "Reason about latent spaces"
        ],
        "prerequisites": [
            "neural-networks",
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/autoencoders-representation.mdx"
    },
    {
        "id": "classic-models",
        "title": "Classic ML Models Review",
        "section": "round2",
        "level": "Core",
        "time": "3-4 days",
        "summary": "Review kNN, trees, ensembles, SVM-style margins, bias-variance tradeoff, cross-validation, and metrics.",
        "outcomes": [
            "Choose baselines",
            "Tune validation splits",
            "Compare model families fairly"
        ],
        "prerequisites": [
            "linear-regression",
            "decision-trees",
            "model-evaluation"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/classic-models.mdx"
    },
    {
        "id": "sklearn-workflow",
        "title": "scikit-learn Workflow",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Use pipelines, preprocessing, cross-validation, and metrics while still understanding the math underneath.",
        "outcomes": [
            "Prevent data leakage",
            "Use pipelines",
            "Report meaningful metrics"
        ],
        "prerequisites": [
            "classic-models",
            "data-processing"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/sklearn-workflow.mdx"
    },
    {
        "id": "pytorch-basics",
        "title": "PyTorch Basics",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Learn tensors, autograd, modules, optimizers, datasets, dataloaders, and CPU/GPU device habits.",
        "outcomes": [
            "Write training loops",
            "Debug tensor shapes",
            "Use autograd intentionally"
        ],
        "prerequisites": [
            "model-training"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/pytorch-basics.mdx"
    },
    {
        "id": "contest-strategy",
        "title": "Contest Strategy and Review",
        "section": "round2",
        "level": "Practice",
        "time": "Ongoing",
        "summary": "Practice proctored timing, CPU-only constraints, GPU awareness, notebook organization, and answer triage.",
        "outcomes": [
            "Prioritize tasks",
            "Document reasoning",
            "Leave a clean final notebook"
        ],
        "prerequisites": [
            "past-problems",
            "model-evaluation"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/contest-strategy.mdx"
    },
    {
        "id": "backprop-mlp",
        "title": "MLPs and Backpropagation",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Compute forward and backward passes by hand, then build fully connected networks from scratch.",
        "outcomes": [
            "Derive gradients",
            "Explain hidden layers",
            "Train stable MLPs"
        ],
        "prerequisites": [
            "pytorch-basics",
            "matrix-calculus"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/backprop-mlp.mdx"
    },
    {
        "id": "nlp-foundations",
        "title": "Natural Language Processing",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study tokenization, bag-of-words, TF-IDF, Word2Vec, GloVe, and embedding spaces.",
        "outcomes": [
            "Tokenize text",
            "Compare sparse and dense text features",
            "Explain embedding geometry"
        ],
        "prerequisites": [
            "probability-statistics",
            "linear-algebra"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/nlp-foundations.mdx"
    },
    {
        "id": "information-theory",
        "title": "Information Theory",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Learn entropy, cross entropy, KL divergence, Jensen-Shannon divergence, mutual information, and information bottleneck intuition.",
        "outcomes": [
            "Compute entropy for simple distributions",
            "Interpret KL divergence",
            "Connect cross entropy to classification"
        ],
        "prerequisites": [
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/information-theory.mdx"
    },
    {
        "id": "contrastive-learning",
        "title": "Contrastive Learning",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study contrastive objectives, InfoNCE, SimCLR, positive and negative pairs, and temperature scaling.",
        "outcomes": [
            "Define positive and negative pairs",
            "Explain InfoNCE intuition",
            "Tune temperature conceptually"
        ],
        "prerequisites": [
            "information-theory",
            "autoencoders-representation"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/contrastive-learning.mdx"
    },
    {
        "id": "modern-cnn-architectures",
        "title": "Modern CNN Architectures",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study ResNet, DenseNet, EfficientNet, feature pyramids, residual connections, and skip connections.",
        "outcomes": [
            "Explain residual connections",
            "Compare CNN architecture families",
            "Use feature pyramids conceptually"
        ],
        "prerequisites": [
            "convolutional-neural-networks"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/modern-cnn-architectures.mdx"
    },
    {
        "id": "cnn-vision",
        "title": "CNNs and Vision Foundations Review",
        "section": "camp",
        "level": "Advanced",
        "time": "3-4 days",
        "summary": "Review convolution, pooling, object detection basics, autoencoders, UNet, and image task evaluation.",
        "outcomes": [
            "Compute convolution shapes",
            "Build a small CNN",
            "Explain encoder-decoder models"
        ],
        "prerequisites": [
            "modern-cnn-architectures"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/cnn-vision.mdx"
    },
    {
        "id": "transformer-architectures",
        "title": "Transformer Architectures",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study BERT, GPT, T5, encoder-only models, decoder-only models, encoder-decoder models, masked language modeling, and autoregressive training.",
        "outcomes": [
            "Compare encoder-only and decoder-only models",
            "Explain MLM and autoregressive objectives",
            "Pick an architecture for a task"
        ],
        "prerequisites": [
            "transformer-fundamentals",
            "nlp-foundations"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/transformer-architectures.mdx"
    },
    {
        "id": "transformers",
        "title": "Attention and Transformers Review",
        "section": "camp",
        "level": "Advanced",
        "time": "3-4 days",
        "summary": "Review attention, embeddings, transformer blocks, and modern applications before advanced topics.",
        "outcomes": [
            "Derive scaled dot-product attention",
            "Trace token shapes",
            "Explain fine-tuning choices"
        ],
        "prerequisites": [
            "transformer-architectures"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/transformers.mdx"
    },
    {
        "id": "advanced-computer-vision",
        "title": "Advanced Computer Vision",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study Faster R-CNN, YOLO, DETR, UNet, Vision Transformers, and CLIP.",
        "outcomes": [
            "Compare detection model families",
            "Explain segmentation with UNet",
            "Connect vision and language with CLIP"
        ],
        "prerequisites": [
            "computer-vision-round2",
            "transformer-fundamentals"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/advanced-computer-vision.mdx"
    },
    {
        "id": "generative-modeling",
        "title": "Generative Modeling",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study GANs, autoregressive models, VAEs, diffusion model intuition, and latent variable models.",
        "outcomes": [
            "Compare generative model families",
            "Explain latent variables",
            "Describe diffusion at a high level"
        ],
        "prerequisites": [
            "autoencoders-representation",
            "information-theory"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/generative-modeling.mdx"
    },
    {
        "id": "nlp-generative",
        "title": "NLP and Generative AI Review",
        "section": "advanced",
        "level": "Advanced",
        "time": "3-4 days",
        "summary": "Connect tokenization, embeddings, pretraining, diffusion, GANs, VAEs, and responsible evaluation.",
        "outcomes": [
            "Tokenize text",
            "Compare generative models",
            "Discuss limitations clearly"
        ],
        "prerequisites": [
            "transformers",
            "generative-modeling"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/nlp-generative.mdx"
    },
    {
        "id": "statistical-learning",
        "title": "Statistical Learning",
        "section": "advanced",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study maximum likelihood estimation, MAP estimation, bias-variance decomposition, concentration inequalities, bootstrap methods, and related tools.",
        "outcomes": [
            "Derive MLE for simple models",
            "Explain bias-variance tradeoffs",
            "Use bootstrap reasoning"
        ],
        "prerequisites": [
            "probability-statistics",
            "model-evaluation"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/statistical-learning.mdx"
    },
    {
        "id": "efficient-attention",
        "title": "Efficient Attention Mechanisms",
        "section": "advanced",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study FlashAttention, sparse attention, linear attention, kernelized attention, memory-efficient attention, and long-context architectures.",
        "outcomes": [
            "Explain memory bottlenecks",
            "Compare sparse and linear attention",
            "Reason about long-context tradeoffs"
        ],
        "prerequisites": [
            "linear-attention-round2",
            "transformer-architectures"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/efficient-attention.mdx"
    },
    {
        "id": "reinforcement-learning",
        "title": "Reinforcement Learning Fundamentals",
        "section": "advanced",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study Markov Decision Processes, Bellman equations, dynamic programming, value iteration, policy iteration, Q-learning, and exploration versus exploitation.",
        "outcomes": [
            "Define states, actions, rewards, and policies",
            "Use Bellman updates",
            "Explain exploration tradeoffs"
        ],
        "prerequisites": [
            "probability-statistics",
            "advanced-optimization"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/reinforcement-learning.mdx"
    },
    {
        "id": "multimodal-learning",
        "title": "Multimodal Learning",
        "section": "advanced",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study CLIP, Flamingo, LLaVA, vision-language pretraining, contrastive multimodal objectives, and cross-modal alignment.",
        "outcomes": [
            "Explain cross-modal alignment",
            "Compare contrastive and generative multimodal objectives",
            "Evaluate multimodal failure modes"
        ],
        "prerequisites": [
            "advanced-computer-vision",
            "transformer-architectures"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/multimodal-learning.mdx"
    },
    {
        "id": "graph-neural-networks",
        "title": "Graph Neural Networks",
        "section": "advanced",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Study message passing, graph convolutions, graph attention networks, spectral graph methods, and node embeddings.",
        "outcomes": [
            "Write a message-passing update",
            "Compare spatial and spectral graph methods",
            "Choose graph tasks and metrics"
        ],
        "prerequisites": [
            "linear-algebra",
            "neural-networks"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/graph-neural-networks.mdx"
    }
];

  window.USAAIO_CONTENT = { modules };
})();
