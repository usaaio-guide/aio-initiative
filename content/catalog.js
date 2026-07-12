(function () {
  const modules = [
    {
        "id": "vectors-matrices",
        "title": "Vectors, Matrices, and Norms",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Dot products, matrix multiplication, norms, and broadcasting — the operations every model in the syllabus is built from.",
        "outcomes": [
            "Compute dot products, norms, and matrix products by hand",
            "Derive why matrix multiplication is composition of linear maps",
            "Vectorize computations with NumPy broadcasting"
        ],
        "prerequisites": [],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/vectors-matrices.mdx"
    },
    {
        "id": "linear-transformations-eigen",
        "title": "Linear Transformations and Eigenvalues",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Matrices as transformations, eigenvalues and eigenvectors, and diagonalization — the geometry behind PCA and power iteration.",
        "outcomes": [
            "Find eigenvalues via the characteristic polynomial",
            "Diagonalize a 2x2 symmetric matrix by hand",
            "Implement power iteration from scratch"
        ],
        "prerequisites": [
            "vectors-matrices"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/linear-transformations-eigen.mdx"
    },
    {
        "id": "matrix-calculus",
        "title": "Matrix Calculus",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Gradients of vector and matrix expressions — the toolkit used to derive OLS, backprop, and every gradient in the syllabus.",
        "outcomes": [
            "Differentiate quadratic forms and linear maps",
            "Use shape-checking to catch gradient errors",
            "Verify analytic gradients numerically"
        ],
        "prerequisites": [
            "vectors-matrices",
            "calculus-foundations"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/matrix-calculus.mdx"
    },
    {
        "id": "calculus-foundations",
        "title": "Calculus for Learning",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Derivatives, the chain rule, partial derivatives, and gradients — why following the negative gradient decreases a loss.",
        "outcomes": [
            "Apply the chain rule to nested functions",
            "Compute partial derivatives of multivariable losses",
            "Prove gradient descent decreases a smooth loss locally"
        ],
        "prerequisites": [
            "vectors-matrices"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/calculus-foundations.mdx"
    },
    {
        "id": "probability-statistics",
        "title": "Probability and Statistics",
        "section": "round1",
        "level": "Core",
        "time": "1-2 weeks",
        "summary": "Random variables, expectation, variance, Bayes' rule, and maximum likelihood — the statistical language of loss functions.",
        "outcomes": [
            "Manipulate expectation and variance algebraically",
            "Apply Bayes' rule to classification problems",
            "Derive an estimator by maximum likelihood"
        ],
        "prerequisites": [
            "calculus-foundations"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/probability-statistics.mdx"
    },
    {
        "id": "linear-regression",
        "title": "Linear Regression",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Least squares from three angles: geometry, calculus, and maximum likelihood — with the closed-form OLS estimator derived in full.",
        "outcomes": [
            "Derive the normal equations and the OLS estimator",
            "Implement OLS with NumPy and gradient descent",
            "Diagnose when least squares fails"
        ],
        "prerequisites": [
            "matrix-calculus",
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/linear-regression.mdx"
    },
    {
        "id": "logistic-regression",
        "title": "Logistic Regression",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Sigmoid, log-odds, cross-entropy loss, and the beautifully simple gradient that results — derived, not asserted.",
        "outcomes": [
            "Derive the cross-entropy gradient by hand",
            "Explain why squared error is the wrong loss here",
            "Train logistic regression from scratch and with sklearn"
        ],
        "prerequisites": [
            "linear-regression",
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/logistic-regression.mdx"
    },
    {
        "id": "knn",
        "title": "k-Nearest Neighbors",
        "section": "round1",
        "level": "Core",
        "time": "3-4 days",
        "summary": "Distance metrics, the effect of k, and the curse of dimensionality — the simplest model that still wins contest points.",
        "outcomes": [
            "Implement vectorized kNN with NumPy",
            "Reason about bias-variance as k changes",
            "Explain why distances concentrate in high dimensions"
        ],
        "prerequisites": [
            "vectors-matrices",
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/knn.mdx"
    },
    {
        "id": "decision-trees",
        "title": "Decision Trees and Ensembles",
        "section": "round1",
        "level": "Core",
        "time": "1 week",
        "summary": "Entropy, information gain, recursive splitting, and why averaging many trees (bagging, random forests, boosting) works.",
        "outcomes": [
            "Compute information gain by hand",
            "Implement a recursive tree builder from scratch",
            "Explain variance reduction in random forests"
        ],
        "prerequisites": [
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/decision-trees.mdx"
    },
    {
        "id": "neural-networks",
        "title": "Neural Network Fundamentals",
        "section": "round1",
        "level": "Core",
        "time": "1-2 weeks",
        "summary": "From perceptron to MLP: activation functions, forward propagation, and why depth plus nonlinearity buys expressive power.",
        "outcomes": [
            "Trace a forward pass by hand with explicit shapes",
            "Explain why nonlinear activations are necessary",
            "Build and train a small MLP in PyTorch"
        ],
        "prerequisites": [
            "matrix-calculus",
            "logistic-regression"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/1_Round_1/neural-networks.mdx"
    },
    {
        "id": "calculus-optimization",
        "title": "Gradient Descent and Optimization",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Gradient descent, learning rates, convexity, SGD, momentum, and Adam — with a convergence proof for the convex quadratic case.",
        "outcomes": [
            "Prove convergence of GD on a quadratic",
            "Choose learning rates from curvature reasoning",
            "Implement SGD, momentum, and Adam from scratch"
        ],
        "prerequisites": [
            "matrix-calculus",
            "linear-regression"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/calculus-optimization.mdx"
    },
    {
        "id": "model-evaluation",
        "title": "Model Evaluation and Validation",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Train/validation/test discipline, cross-validation, precision/recall/F1, ROC-AUC, and the bias-variance decomposition derived in full.",
        "outcomes": [
            "Derive the bias-variance decomposition",
            "Compute precision, recall, F1, and AUC by hand",
            "Design leakage-free validation splits"
        ],
        "prerequisites": [
            "probability-statistics",
            "linear-regression"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/model-evaluation.mdx"
    },
    {
        "id": "dimensionality-reduction",
        "title": "PCA and SVD",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Principal component analysis derived as variance maximization, its exact link to the SVD, and reconstruction error.",
        "outcomes": [
            "Derive PCA as an eigenproblem via Lagrange multipliers",
            "Connect PCA to the SVD of the centered data matrix",
            "Implement PCA from scratch and with sklearn"
        ],
        "prerequisites": [
            "linear-transformations-eigen",
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/dimensionality-reduction.mdx"
    },
    {
        "id": "clustering",
        "title": "k-Means Clustering",
        "section": "round2",
        "level": "Core",
        "time": "3-4 days",
        "summary": "Lloyd's algorithm as coordinate descent on distortion, proof that each step decreases the objective, and how to choose k.",
        "outcomes": [
            "Prove k-means converges to a local optimum",
            "Implement Lloyd's algorithm from scratch",
            "Evaluate clusterings with inertia and silhouette"
        ],
        "prerequisites": [
            "vectors-matrices",
            "knn"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/clustering.mdx"
    },
    {
        "id": "autoencoders-representation",
        "title": "Autoencoders and Representation Learning",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Bottleneck architectures, reconstruction loss, and the proof that a linear autoencoder recovers the PCA subspace.",
        "outcomes": [
            "Relate linear autoencoders to PCA",
            "Train a convolutional autoencoder in PyTorch",
            "Use learned representations for downstream tasks"
        ],
        "prerequisites": [
            "dimensionality-reduction",
            "neural-networks",
            "pytorch-basics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/autoencoders-representation.mdx"
    },
    {
        "id": "attention-mechanisms",
        "title": "Attention Mechanisms",
        "section": "round2",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Queries, keys, values, the softmax, and the 1/sqrt(d) scaling factor — derived from the variance of dot products.",
        "outcomes": [
            "Derive why dot products are scaled by 1/sqrt(d)",
            "Compute a full attention output by hand",
            "Implement single- and multi-head attention in PyTorch"
        ],
        "prerequisites": [
            "matrix-calculus",
            "neural-networks",
            "probability-statistics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/attention-mechanisms.mdx"
    },
    {
        "id": "transformer-fundamentals",
        "title": "Transformer Fundamentals",
        "section": "round2",
        "level": "Advanced",
        "time": "1-2 weeks",
        "summary": "The full transformer block: multi-head attention, positional encodings, residual connections, layer norm, and the MLP — assembled from scratch.",
        "outcomes": [
            "Derive sinusoidal positional encodings' shift property",
            "Explain what residuals and layer norm each fix",
            "Build a working transformer block in PyTorch"
        ],
        "prerequisites": [
            "attention-mechanisms",
            "backprop-mlp"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/transformer-fundamentals.mdx"
    },
    {
        "id": "convolutional-neural-networks",
        "title": "Convolutional Neural Networks",
        "section": "round2",
        "level": "Advanced",
        "time": "1-2 weeks",
        "summary": "Convolution as parameter-shared linear maps, output-size arithmetic, pooling, and receptive fields — plus a CNN trained on real images.",
        "outcomes": [
            "Compute output shapes and receptive fields by hand",
            "Derive convolution as a sparse matrix multiply",
            "Train a CNN classifier in PyTorch"
        ],
        "prerequisites": [
            "neural-networks",
            "pytorch-basics"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/convolutional-neural-networks.mdx"
    },
    {
        "id": "pytorch-basics",
        "title": "PyTorch and Autograd",
        "section": "round2",
        "level": "Core",
        "time": "1 week",
        "summary": "Tensors, computational graphs, and reverse-mode automatic differentiation — why autograd computes exactly the chain rule.",
        "outcomes": [
            "Explain reverse-mode autodiff on a computational graph",
            "Verify autograd against hand-derived gradients",
            "Write the canonical PyTorch training loop"
        ],
        "prerequisites": [
            "matrix-calculus",
            "neural-networks"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/2_Round_2/pytorch-basics.mdx"
    },
    {
        "id": "backprop-mlp",
        "title": "Backpropagation",
        "section": "camp",
        "level": "Advanced",
        "time": "1-2 weeks",
        "summary": "The backpropagation equations derived by hand for an MLP — every delta, every gradient, verified numerically against autograd.",
        "outcomes": [
            "Derive all four backprop equations from the chain rule",
            "Implement an MLP with manual gradients in NumPy",
            "Verify gradients with finite differences"
        ],
        "prerequisites": [
            "matrix-calculus",
            "neural-networks",
            "calculus-optimization"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/backprop-mlp.mdx"
    },
    {
        "id": "information-theory",
        "title": "Information Theory for ML",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Entropy, cross-entropy, and KL divergence — with Gibbs' inequality proved and the link to maximum likelihood made exact.",
        "outcomes": [
            "Prove KL divergence is non-negative",
            "Show minimizing cross-entropy equals maximizing likelihood",
            "Compute entropies and divergences by hand"
        ],
        "prerequisites": [
            "probability-statistics",
            "logistic-regression"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/information-theory.mdx"
    },
    {
        "id": "nlp-foundations",
        "title": "NLP Foundations and Embeddings",
        "section": "camp",
        "level": "Advanced",
        "time": "1 week",
        "summary": "Tokenization, bag-of-words, TF-IDF, and word2vec — with the skip-gram objective and its gradient derived in full.",
        "outcomes": [
            "Derive the skip-gram loss and its gradients",
            "Implement TF-IDF and train tiny embeddings from scratch",
            "Explain what cosine similarity measures in embedding space"
        ],
        "prerequisites": [
            "probability-statistics",
            "neural-networks",
            "information-theory"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/3_Camp/nlp-foundations.mdx"
    },
    {
        "id": "nlp-generative",
        "title": "Language Modeling and Generation",
        "section": "advanced",
        "level": "Advanced",
        "time": "1-2 weeks",
        "summary": "Autoregressive factorization, cross-entropy training, perplexity, and decoding strategies — from n-grams to a tiny transformer LM.",
        "outcomes": [
            "Derive perplexity from average log-loss",
            "Train a character-level language model in PyTorch",
            "Compare greedy, temperature, and top-k sampling"
        ],
        "prerequisites": [
            "transformer-fundamentals",
            "nlp-foundations",
            "information-theory"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/nlp-generative.mdx"
    },
    {
        "id": "generative-modeling",
        "title": "Generative Models: VAEs, GANs, Diffusion",
        "section": "advanced",
        "level": "Advanced",
        "time": "2 weeks",
        "summary": "The ELBO derived for VAEs, the minimax GAN objective and its optimal discriminator, and the intuition behind diffusion models.",
        "outcomes": [
            "Derive the evidence lower bound (ELBO)",
            "Prove the optimal GAN discriminator formula",
            "Train a small VAE and GAN in PyTorch"
        ],
        "prerequisites": [
            "autoencoders-representation",
            "information-theory",
            "convolutional-neural-networks"
        ],
        "author": "USAAIO Guide Team",
        "file": "content/4_Advanced/generative-modeling.mdx"
    }
  ];

  window.USAAIO_CONTENT = { modules };
})();
