(function () {
  const modules = [
    {
      "id": "programming-essentials",
      "title": "Programming Essentials (PY1)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Write correct, vectorized numerical Python.",
      "outcomes": [
        "Predict the shape of any NumPy broadcast, or say precisely why it fails.",
        "Rewrite an explicit Python loop over array elements as a single vectorized expression.",
        "Explain the difference between a *view* and a *copy*, and predict when an operation silently aliases memory.",
        "Compute pairwise distances between two sets of points without a loop, using the $\\lVert a-b \\rVert^2$ expansion.",
        "Reason about the memory cost of an intermediate array, and recognise when a \"clever\" vectorization is worse than a loop.",
        "Use integer, boolean, and fancy indexing deliberately, knowing which produce views and which produce copies.",
        "Choose the right dtype, and explain how floating-point representation causes catastrophic cancellation."
      ],
      "prerequisites": [],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.1-PY1-programming-essentials.md",
      "code": "PY1",
      "number": "1.1"
    },
    {
      "id": "data-handling-visualization",
      "title": "Data Handling and Visualization (PY2)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Work fluently in Colab and the rest of the scientific-Python stack.",
      "outcomes": [
        "Write a Colab notebook whose cells run top-to-bottom on a fresh kernel and whose Markdown carries readable LaTeX.",
        "Distinguish `loc`, `iloc`, and boolean masking, and explain when chained indexing silently fails.",
        "Express a split-apply-combine computation as a single `groupby`, and say what the index looks like afterwards.",
        "Reshape between long and wide form with `melt` / `pivot`, and state when each is the right shape for plotting.",
        "Diagnose a dataset: missingness pattern, cardinality, skew, outliers, and target leakage, before fitting anything.",
        "Produce a labelled, readable matplotlib figure without relying on notebook defaults.",
        "Explain the scikit-learn estimator contract (`fit` / `transform` / `predict`) and why `fit` must never see the test set."
      ],
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.2-PY2-data-handling-visualization.md",
      "code": "PY2",
      "number": "1.2"
    },
    {
      "id": "pytorch-essentials",
      "title": "PyTorch Essentials (PY3)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Tensors, autograd, modules, and the training loop you will write a hundred times.",
      "outcomes": [
        "Manipulate tensors fluently: shapes, dtypes, devices, views versus copies.",
        "Explain how autograd builds a dynamic graph and what `requires_grad`, `.grad`, and `.backward()` each do.",
        "Derive why reverse-mode differentiation is the right choice for scalar losses, and when forward mode wins.",
        "Write a correct training loop and name every step's purpose.",
        "Build models with `nn.Module`, and explain the train/eval distinction for dropout and batch norm.",
        "Use `Dataset` and `DataLoader` correctly, including collation and worker semantics.",
        "Diagnose the standard failure modes: shape errors, device mismatch, missing `zero_grad`, memory leaks from retained graphs."
      ],
      "prerequisites": [
        "programming-essentials",
        "matrix-calculus",
        "neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.16-PY3-pytorch-essentials.md",
      "code": "PY3",
      "number": "1.16"
    },
    {
      "id": "vectors-norms-projection",
      "title": "Vectors, Norms, and Projection (MA1)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Measure length, angle, and similarity between vectors, and decompose one vector along another.",
      "outcomes": [
        "Compute dot products, norms, and distances by hand, and state what each measures geometrically.",
        "Prove the Cauchy–Schwarz inequality and use it to bound cosine similarity.",
        "Derive the orthogonal projection of a vector onto a line and show the residual is perpendicular.",
        "Expand $\\lVert x-y\\rVert^2$ into dot products and use the result to compute all pairwise distances without a loop.",
        "State when two vectors are orthogonal, and use the Pythagorean split $\\lVert x\\rVert^2 = \\lVert \\text{proj}\\rVert^2 + \\lVert \\text{residual}\\rVert^2$."
      ],
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.3-MA1-vectors-norms-projection.md",
      "code": "MA1",
      "number": "1.3"
    },
    {
      "id": "matrices-eigenvalues",
      "title": "Matrices, Determinants, and Eigenvalues (MA2)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Read a matrix as a transformation of space, and find the directions it only stretches.",
      "outcomes": [
        "Explain why matrix multiplication is defined as it is, by deriving it from function composition.",
        "Read a matrix as a linear map, and identify the geometric action of a rotation, scaling, shear, or projection matrix from its entries.",
        "Find eigenvalues via the characteristic polynomial and eigenvectors by solving $(A - \\lambda I)v = 0$.",
        "Diagonalize a symmetric matrix and state the spectral theorem precisely.",
        "Connect $\\det A$ and $\\operatorname{tr} A$ to the eigenvalues, and use both as checks on hand computation.",
        "State what it means for a symmetric matrix to be positive definite, and check it from the eigenvalues."
      ],
      "prerequisites": [
        "vectors-norms-projection",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.4-MA2-matrices-eigenvalues.md",
      "code": "MA2",
      "number": "1.4"
    },
    {
      "id": "calculus-for-learning",
      "title": "Calculus for Learning (MA3)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Differentiate the functions models are built from, and prove why walking against the gradient is the fastest way down.",
      "outcomes": [
        "Differentiate the standard activation functions and express each derivative in terms of the function's own output.",
        "State the multivariable chain rule in both index and matrix form, and apply it through a composition of maps.",
        "Prove that the negative gradient is the steepest-descent direction among all unit directions.",
        "Compute Jacobians and Hessians, and predict their shapes from the shapes of the inputs and outputs.",
        "Classify a stationary point as a minimum, maximum, or saddle from the eigenvalues of the Hessian."
      ],
      "prerequisites": [
        "vectors-norms-projection",
        "matrices-eigenvalues"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.5-MA3-calculus-for-learning.md",
      "code": "MA3",
      "number": "1.5"
    },
    {
      "id": "matrix-calculus",
      "title": "Matrix Calculus (MA4)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Differentiate vector and matrix expressions, and derive backpropagation rather than memorizing it.",
      "outcomes": [
        "Derive $\\nabla_w \\lVert y - Xw\\rVert^2$ and $\\nabla_w \\,\\text{(logistic NLL)}$ from first principles.",
        "Derive the four backpropagation equations for an MLP and explain where each transpose comes from.",
        "Verify any gradient numerically with central differences and know the right step size to use.",
        "Apply the core identities $\\nabla_x(a^\\top x)$, $\\nabla_x(x^\\top A x)$, and $\\nabla_A \\operatorname{tr}(A^\\top B)$ without re-deriving them.",
        "Use shape checking to place every transpose correctly and to catch a wrong gradient before running it."
      ],
      "prerequisites": [
        "calculus-for-learning",
        "matrices-eigenvalues",
        "vectors-norms-projection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.6-MA4-matrix-calculus.md",
      "code": "MA4",
      "number": "1.6"
    },
    {
      "id": "probability",
      "title": "Probability (PS1)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Reason about uncertainty — the language of ML objectives.",
      "outcomes": [
        "State the Kolmogorov axioms and derive inclusion–exclusion and the complement rule from them.",
        "Apply the law of total probability and Bayes' theorem, and explain the base-rate fallacy with a worked population count.",
        "Distinguish independence from conditional independence and give a counterexample in each direction.",
        "Compute expectation and variance, and prove $\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2$ and $\\operatorname{Var}(aX+b) = a^2\\operatorname{Var}(X)$.",
        "Derive $\\operatorname{Var}(\\bar X) = \\sigma^2/n$ and say exactly where independence is used.",
        "Compute covariance and correlation, and give a variable pair with zero correlation but total dependence.",
        "Recognise the Bernoulli, binomial, Gaussian, and categorical distributions and know which loss each induces."
      ],
      "prerequisites": [
        "matrices-eigenvalues"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.7-PS1-probability.md",
      "code": "PS1",
      "number": "1.7"
    },
    {
      "id": "statistics-sampling",
      "title": "Statistics and Sampling (PS2)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Estimate quantities from data and say how confident you are.",
      "outcomes": [
        "Distinguish an estimator from an estimate, and evaluate an estimator by its bias, variance, and mean squared error.",
        "Prove that the sample mean is unbiased and that the maximum-likelihood variance is biased by a factor $(n-1)/n$.",
        "Explain Bessel's correction as a degrees-of-freedom argument, not a fudge factor.",
        "Construct a confidence interval and state precisely what the confidence level does and does not mean.",
        "Run a hypothesis test, compute a $p$-value, and interpret it correctly.",
        "Explain multiple-comparisons inflation and apply a Bonferroni or Benjamini–Hochberg correction.",
        "Use the bootstrap to get an interval for a statistic with no closed-form sampling distribution.",
        "Choose between a paired and an unpaired test when comparing two models."
      ],
      "prerequisites": [
        "probability",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.8-PS2-statistics-sampling.md",
      "code": "PS2",
      "number": "1.8"
    },
    {
      "id": "data-processing-features",
      "title": "Data Processing and Features (ML1)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Turn raw tabular data into model-ready features.",
      "outcomes": [
        "Identify the three missingness mechanisms and choose an imputation strategy that matches each.",
        "Encode categorical variables with one-hot, ordinal, or target encoding, and state the failure mode of each.",
        "Derive why standardization is required for distance- and gradient-based models but irrelevant for trees.",
        "Explain data leakage precisely, and name the four most common ways it enters a pipeline.",
        "Design a train/validation/test split that respects grouping, time order, and class balance.",
        "Apply a monotone transform to a skewed feature and justify it.",
        "Build a scikit-learn `Pipeline` that makes leakage structurally impossible inside cross-validation."
      ],
      "prerequisites": [
        "data-handling-visualization",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.9-ML1-data-processing-features.md",
      "code": "ML1",
      "number": "1.9"
    },
    {
      "id": "linear-logistic-regression",
      "title": "Linear and Logistic Regression (ML2)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "State the supervised learning problem precisely, then derive the two linear models everything else is measured against.",
      "outcomes": [
        "State the supervised learning problem formally: hypothesis class, loss, risk, empirical risk.",
        "Derive the normal equations and prove the hat matrix is an orthogonal projection.",
        "Derive the logistic regression gradient and Hessian, and prove the loss is convex.",
        "Explain why separable data has no maximum-likelihood solution and what regularization does about it.",
        "Interpret a fitted coefficient, and state what $R^2$ does and does not tell you about a fit."
      ],
      "prerequisites": [
        "matrix-calculus",
        "vectors-norms-projection",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.10-ML2-linear-logistic-regression.md",
      "code": "ML2",
      "number": "1.10"
    },
    {
      "id": "knn-and-the-bias-variance-trade-off",
      "title": "kNN and the Bias–Variance Trade-off (ML3)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Predict from neighbours instead of parameters, and use the bias–variance decomposition to choose how complex a model should be.",
      "outcomes": [
        "Implement kNN efficiently and explain how $k$ trades bias against variance.",
        "Derive the bias–variance decomposition of expected squared prediction error.",
        "Design a cross-validation scheme and explain why LOOCV is not automatically the best choice.",
        "Explain the curse of dimensionality and why it hurts distance-based methods specifically.",
        "Say why every preprocessing step must be fitted inside the cross-validation loop rather than before it."
      ],
      "prerequisites": [
        "linear-logistic-regression",
        "vectors-norms-projection",
        "probability",
        "statistics-sampling"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.11-ML3-knn-and-the-bias-variance-trade-off.md",
      "code": "ML3",
      "number": "1.11"
    },
    {
      "id": "support-vector-machines",
      "title": "Support Vector Machines (ML4)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Find the widest separating margin, then reach nonlinearity through kernels without ever leaving the original space.",
      "outcomes": [
        "Derive the hard-margin SVM from the geometric margin, and explain why maximizing the margin is minimizing $\\lVert w\\rVert$.",
        "State the dual problem, identify the support vectors from the KKT conditions, and explain why the dual enables kernels.",
        "Define a valid (positive semidefinite) kernel and verify Mercer's condition for the polynomial and RBF kernels.",
        "Explain the soft-margin formulation, say what $C$ trades off, and identify which points can be support vectors.",
        "Explain why an SVM requires feature scaling when a decision tree does not."
      ],
      "prerequisites": [
        "linear-logistic-regression",
        "vectors-norms-projection",
        "matrices-eigenvalues",
        "matrix-calculus"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.12-ML4-support-vector-machines.md",
      "code": "ML4",
      "number": "1.12"
    },
    {
      "id": "trees-and-ensembles",
      "title": "Trees and Ensembles (ML5)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Split the feature space into boxes, then average or stack many trees into the models that still win tabular competitions.",
      "outcomes": [
        "Compute entropy, Gini impurity, and information gain for a split by hand.",
        "Explain why a single deep tree overfits and how bagging reduces variance, with the correlation formula.",
        "Derive one round of gradient boosting as a functional gradient step.",
        "Choose between random forests and boosting for a given problem and justify the choice.",
        "Explain the high-cardinality trap in information gain and how gain ratio corrects it."
      ],
      "prerequisites": [
        "knn-and-the-bias-variance-trade-off",
        "probability",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.13-ML5-trees-and-ensembles.md",
      "code": "ML5",
      "number": "1.13"
    },
    {
      "id": "clustering",
      "title": "Clustering (ML6)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Find structure without labels, and know when you have actually found any.",
      "outcomes": [
        "State the k-means objective and prove that Lloyd's algorithm decreases it monotonically and terminates.",
        "Explain why k-means finds only local optima, and how k-means++ bounds the damage.",
        "Derive the E and M steps of EM for a Gaussian mixture, and relate the hard limit to k-means.",
        "Prove that EM never decreases the log-likelihood, using the ELBO.",
        "Compare linkage criteria in hierarchical clustering and predict the shape of the clusters each produces.",
        "Explain DBSCAN's core/border/noise classification and when density beats centroids.",
        "Compute a silhouette score by hand and explain why the elbow method is unreliable."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "probability",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.14-ML6-clustering.md",
      "code": "ML6",
      "number": "1.14"
    },
    {
      "id": "neural-networks",
      "title": "Neural Networks (DL1)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Build a multilayer perceptron from first principles, including backpropagation.",
      "outcomes": [
        "Write the forward pass of an MLP in matrix form and state every shape.",
        "Explain why nonlinearity is essential, by proving that stacked linear layers collapse.",
        "Derive the four backpropagation equations from the chain rule.",
        "Compare activation functions and diagnose vanishing gradients and dying ReLU.",
        "Derive He and Xavier initialization from a variance-preservation argument.",
        "Implement forward and backward passes in NumPy and verify them by gradient checking.",
        "State the universal approximation theorem precisely and explain what it does *not* promise."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "matrix-calculus",
        "probability",
        "linear-logistic-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.15-DL1-neural-networks.md",
      "code": "DL1",
      "number": "1.15"
    },
    {
      "id": "optimizers-and-schedules",
      "title": "Optimizers and Learning-Rate Schedules (DL2)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive the update rules that actually train networks — momentum, RMSProp, Adam — and the schedules that decide how far each step goes.",
      "outcomes": [
        "Derive the SGD, momentum, RMSProp, and Adam update rules and say what each term fixes.",
        "Explain Adam's bias correction and prove why it is needed.",
        "Compare batch sizes in terms of gradient noise, and state the linear scaling rule.",
        "Explain warmup and cosine decay, and when each matters.",
        "Explain why dividing by $\\sqrt{\\hat v}$ makes the step size independent of a gradient's scale, and what $\\varepsilon$ protects against."
      ],
      "prerequisites": [
        "neural-networks",
        "matrix-calculus",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.17-DL2-optimizers-and-schedules.md",
      "code": "DL2",
      "number": "1.17"
    },
    {
      "id": "regularization-and-normalization",
      "title": "Regularization and Normalization (DL3)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Stop a network memorizing its training set, keep its activations in a workable range, and read a loss curve for what went wrong.",
      "outcomes": [
        "Prove that $\\ell_2$ regularization shrinks parameters geometrically, and distinguish it from decoupled weight decay.",
        "Derive the inverted-dropout scaling and state what dropout does at test time.",
        "Write the batch-norm forward pass and explain the train/eval asymmetry.",
        "Read a loss curve and name the failure it shows.",
        "Choose between batch norm and layer norm for a given architecture and justify the choice from how each computes its statistics."
      ],
      "prerequisites": [
        "optimizers-and-schedules",
        "knn-and-the-bias-variance-trade-off",
        "neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.18-DL3-regularization-and-normalization.md",
      "code": "DL3",
      "number": "1.18"
    },
    {
      "id": "convolutional-neural-networks",
      "title": "Convolutional Neural Networks (CV1)",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "The architecture that made deep learning work on images, derived from its assumptions.",
      "outcomes": [
        "Compute output spatial size, parameter count, and FLOPs for any conv layer.",
        "Explain weight sharing and locality as inductive biases, and quantify the parameter saving over a dense layer.",
        "Derive the receptive-field recurrence and compute it for a given stack.",
        "Prove translation equivariance of convolution, and explain why pooling gives approximate invariance.",
        "Derive the backward pass of a convolution and recognize it as another convolution.",
        "Explain the residual connection's effect on gradient flow, with the derivative.",
        "Design an augmentation pipeline that respects the task's invariances."
      ],
      "prerequisites": [
        "neural-networks",
        "optimizers-and-schedules",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.19-CV1-convolutional-neural-networks.md",
      "code": "CV1",
      "number": "1.19"
    },
    {
      "id": "advanced-linear-algebra",
      "title": "Advanced Linear Algebra (MA5)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "The SVD, matrix norms, and conditioning — the machinery behind PCA, low-rank methods, and numerical stability.",
      "outcomes": [
        "State the SVD, prove it exists, and relate it to the eigendecompositions of $A^\\top A$ and $AA^\\top$.",
        "Prove the Eckart–Young theorem: truncated SVD is the optimal low-rank approximation.",
        "Compute and interpret the four fundamental subspaces from an SVD.",
        "Define the Moore–Penrose pseudoinverse and use it to solve least squares in the rank-deficient case.",
        "Compute matrix norms (Frobenius, spectral, nuclear) and relate them to singular values.",
        "Define the condition number and predict how error amplifies in a linear solve.",
        "Explain the QR decomposition and why it beats the normal equations numerically."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "linear-logistic-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.1-MA5-advanced-linear-algebra.md",
      "code": "MA5",
      "number": "2.1"
    },
    {
      "id": "optimization",
      "title": "Optimization (DL4)",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "The theory behind the update rules — why they converge, how fast, and when they do not.",
      "outcomes": [
        "Define convexity three equivalent ways and check it for a given function.",
        "State $L$-smoothness and $\\mu$-strong convexity, and derive the descent lemma from the first.",
        "Prove that gradient descent converges at rate $O(1/T)$ for convex $L$-smooth functions and linearly for strongly convex ones.",
        "Derive the optimal step size $\\eta = 1/L$ and the stability threshold $\\eta < 2/L$.",
        "Explain why condition number $\\kappa = L/\\mu$ controls the convergence rate, and how momentum improves it to $\\sqrt\\kappa$.",
        "Derive Newton's method and explain its affine invariance and its cost.",
        "Explain why saddle points, not local minima, dominate high-dimensional non-convex landscapes.",
        "Analyze SGD's noise and derive the noise floor at a constant step size."
      ],
      "prerequisites": [
        "matrix-calculus",
        "optimizers-and-schedules",
        "advanced-linear-algebra"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.2-DL4-optimization.md",
      "code": "DL4",
      "number": "2.2"
    },
    {
      "id": "principal-component-analysis",
      "title": "Principal Component Analysis (ML7)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Find the directions a dataset actually varies along, by two derivations that turn out to be the same one.",
      "outcomes": [
        "Derive PCA as variance maximization and prove the solution is the top eigenvector of the covariance.",
        "Derive PCA equivalently as reconstruction-error minimization, and show the two agree.",
        "Compute PCA via the SVD of the centred data matrix and explain why that is numerically preferred.",
        "Explain why centring is mandatory and scaling is a modelling choice.",
        "Read an explained-variance curve and choose the number of components to keep, with a stated criterion."
      ],
      "prerequisites": [
        "advanced-linear-algebra",
        "matrices-eigenvalues",
        "vectors-norms-projection",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.3-ML7-principal-component-analysis.md",
      "code": "ML7",
      "number": "2.3"
    },
    {
      "id": "nonlinear-dimensionality-reduction",
      "title": "Nonlinear Dimensionality Reduction (ML8)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Reduce dimension when the structure is curved — kernel PCA, manifold learning, t-SNE — and know which of the resulting pictures you may believe.",
      "outcomes": [
        "Derive kernel PCA and state why the kernel matrix must be double-centred.",
        "Explain t-SNE's objective, its asymmetric KL, and exactly which of its visual features are trustworthy.",
        "State the Johnson–Lindenstrauss lemma and compute the dimension needed for a given distortion.",
        "Explain what a manifold-learning method assumes about the data, and give a dataset where the assumption fails.",
        "Choose between PCA, kernel PCA, t-SNE/UMAP, and a random projection for a stated goal, and justify the choice."
      ],
      "prerequisites": [
        "principal-component-analysis",
        "support-vector-machines",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.4-ML8-nonlinear-dimensionality-reduction.md",
      "code": "ML8",
      "number": "2.4"
    },
    {
      "id": "model-evaluation",
      "title": "Model Evaluation (ML9)",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Choose the right metric, read it correctly, and know when the number is lying.",
      "outcomes": [
        "Build a confusion matrix and derive every standard metric from it.",
        "Explain why accuracy fails under class imbalance, with a worked case.",
        "Derive the F-score as a weighted harmonic mean and explain the choice of $\\beta$.",
        "Construct an ROC curve, interpret AUC probabilistically, and prove that interpretation.",
        "Explain when PR-AUC is the right curve and ROC-AUC is misleading.",
        "Define calibration, compute expected calibration error, and describe Platt scaling and isotonic regression.",
        "Choose a decision threshold from a cost matrix rather than by default.",
        "Design an evaluation protocol that resists leakage, distribution shift, and multiple comparisons."
      ],
      "prerequisites": [
        "statistics-sampling",
        "linear-logistic-regression",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.5-ML9-model-evaluation.md",
      "code": "ML9",
      "number": "2.5"
    },
    {
      "id": "object-detection",
      "title": "Object Detection (CV2)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Find every object in an image and grade the result honestly, from IoU and NMS up to mean average precision.",
      "outcomes": [
        "Distinguish classification, localization, detection, and semantic/instance/panoptic segmentation by their output types.",
        "Compute IoU by hand and implement non-maximum suppression.",
        "Explain anchor boxes, the box parameterization, and why offsets are regressed rather than coordinates.",
        "Compute average precision from a ranked detection list and explain the interpolation convention.",
        "Derive focal loss and explain the class-imbalance problem it solves.",
        "Explain what changes when the IoU threshold moves, and why COCO averages over a range of them."
      ],
      "prerequisites": [
        "convolutional-neural-networks",
        "model-evaluation",
        "regularization-and-normalization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.6-CV2-object-detection.md",
      "code": "CV2",
      "number": "2.6"
    },
    {
      "id": "segmentation-and-keypoints",
      "title": "Segmentation and Keypoints (CV3)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Label every pixel rather than every object, and choose a loss that survives the class imbalance that comes with it.",
      "outcomes": [
        "Explain the U-Net's skip connections and why segmentation needs them.",
        "Compare Dice loss and cross-entropy, and say when each is right.",
        "Explain transposed convolution and its checkerboard artefact.",
        "Compute the Dice coefficient and relate it algebraically to IoU.",
        "Explain why keypoints are predicted as heatmaps rather than regressed as coordinates."
      ],
      "prerequisites": [
        "object-detection",
        "convolutional-neural-networks",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.7-CV3-segmentation-and-keypoints.md",
      "code": "CV3",
      "number": "2.7"
    },
    {
      "id": "transformer-fundamentals",
      "title": "Transformer Fundamentals (TF1)",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Derive scaled dot-product attention, multi-head attention, and the transformer block.",
      "outcomes": [
        "Write the attention formula and state every shape in it.",
        "Derive the $\\sqrt{d_k}$ scaling from a variance argument, and explain what breaks without it.",
        "Explain the query/key/value decomposition and why three projections are used rather than one.",
        "Explain why multiple heads help, and account for the parameter count being unchanged.",
        "Implement a causal mask correctly and explain why $-\\infty$ is used rather than zeroing.",
        "Compare sinusoidal, learned, and rotary positional encodings.",
        "Assemble a transformer block and justify pre-norm over post-norm.",
        "Compute the FLOPs and memory of attention and identify the quadratic bottleneck."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "matrix-calculus",
        "probability",
        "neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.8-TF1-transformer-fundamentals.md",
      "code": "TF1",
      "number": "2.8"
    },
    {
      "id": "autoencoders-and-vaes",
      "title": "Autoencoders and Variational Autoencoders (RP1)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Learn a compressed code by forcing a network to rebuild its own input, then make that code a distribution you can sample from.",
      "outcomes": [
        "Say what makes a representation good, in terms that can be measured.",
        "Prove that a linear autoencoder with squared loss recovers the PCA subspace.",
        "Explain why an undercomplete bottleneck is not the only way to force useful structure, and derive the denoising and sparse alternatives.",
        "Derive the VAE's ELBO and explain the reparameterization trick.",
        "Explain posterior collapse, recognise it from the loss terms, and describe two fixes."
      ],
      "prerequisites": [
        "principal-component-analysis",
        "neural-networks",
        "probability",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.9-RP1-autoencoders-and-vaes.md",
      "code": "RP1",
      "number": "2.9"
    },
    {
      "id": "transfer-and-self-supervised-learning",
      "title": "Transfer and Self-Supervised Learning (RP2)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Reuse a model trained on someone else's data, and manufacture labels from unlabelled data when you have none of your own.",
      "outcomes": [
        "Explain the word2vec objective, negative sampling, and why the resulting space has linear analogy structure.",
        "Design a transfer-learning protocol: what to freeze, what learning rate, and when fine-tuning beats linear probing.",
        "Evaluate a representation with linear probes and explain what a probe does and does not prove.",
        "Explain what a pretext task is, and say what makes a good one rather than a shortcut-prone one.",
        "Count the trainable parameters a LoRA adapter adds and explain why it is a small fraction of the base model."
      ],
      "prerequisites": [
        "autoencoders-and-vaes",
        "convolutional-neural-networks",
        "regularization-and-normalization",
        "linear-logistic-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.10-RP2-transfer-and-self-supervised-learning.md",
      "code": "RP2",
      "number": "2.10"
    },
    {
      "id": "contrastive-learning",
      "title": "Contrastive Learning (RP3)",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Learn by comparison — InfoNCE, SimCLR, MoCo, BYOL, CLIP, and why they do not collapse.",
      "outcomes": [
        "State the contrastive objective and explain what positives and negatives are.",
        "Derive InfoNCE and prove it lower-bounds the mutual information between views.",
        "Explain the role of temperature and derive its effect on the gradient.",
        "Explain representation collapse and enumerate the mechanisms that prevent it.",
        "Compare SimCLR, MoCo, BYOL, SimSiam, and VICReg by how each avoids collapse.",
        "Explain why augmentation choice determines what invariances the representation has.",
        "Describe CLIP's symmetric objective and its zero-shot classification procedure.",
        "Explain the alignment–uniformity decomposition of the contrastive loss."
      ],
      "prerequisites": [
        "autoencoders-and-vaes",
        "probability",
        "convolutional-neural-networks",
        "optimizers-and-schedules"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.11-RP3-contrastive-learning.md",
      "code": "RP3",
      "number": "2.11"
    },
    {
      "id": "nlp",
      "title": "Natural Language Processing (NL1)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Turn text into tensors — tokenization, language modelling, decoding, and evaluation.",
      "outcomes": [
        "Explain the tokenization problem and derive the BPE merge algorithm.",
        "Compare word, character, and subword tokenization by vocabulary size and out-of-vocabulary behaviour.",
        "Define a language model, derive perplexity, and relate it to cross-entropy.",
        "Explain why $n$-gram models need smoothing and derive add-$k$ and backoff.",
        "Compare greedy, beam, top-$k$, top-$p$, and temperature decoding, and say when each is right.",
        "Explain the classic NLP tasks and their evaluation metrics, including BLEU and ROUGE.",
        "Diagnose the standard failure modes: repetition loops, the beam-search curse, and metric mismatch."
      ],
      "prerequisites": [
        "probability",
        "transformer-fundamentals",
        "autoencoders-and-vaes",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.1-NL1-nlp.md",
      "code": "NL1",
      "number": "3.1"
    },
    {
      "id": "recurrent-sequence-models",
      "title": "Recurrent Sequence Models (NL2)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Process a sequence one step at a time, understand exactly why the naive version fails, and see the two fixes that made it work.",
      "outcomes": [
        "Write the RNN recurrence and derive backpropagation through time.",
        "Prove why vanilla RNN gradients vanish or explode, in terms of the recurrent weight's spectral radius.",
        "Write the LSTM equations and explain how the cell state creates a gradient highway.",
        "Compare LSTM and GRU by gate count and parameter count.",
        "Derive Bahdanau attention and explain the bottleneck it removed.",
        "Explain why gradient clipping is essential for RNNs specifically, and what it does not fix."
      ],
      "prerequisites": [
        "nlp",
        "neural-networks",
        "matrices-eigenvalues",
        "regularization-and-normalization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.2-NL2-recurrent-sequence-models.md",
      "code": "NL2",
      "number": "3.2"
    },
    {
      "id": "pretraining-and-transfer-learning",
      "title": "Pretraining and Transfer Learning (NL3)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Understand what a pretraining objective makes a model become, and how to get a task out of it afterwards.",
      "outcomes": [
        "Compare the masked-LM, causal-LM, and span-corruption pretraining objectives, and say which architecture each suits.",
        "Explain in-context learning and choose between prompting, fine-tuning, and parameter-efficient adaptation.",
        "State the Chinchilla result and compute the compute-optimal model and dataset size for a given budget.",
        "Explain what a power-law loss curve does and does not let you extrapolate.",
        "Describe the evidence that in-context learning is task selection rather than learning, including the label-scrambling result."
      ],
      "prerequisites": [
        "recurrent-sequence-models",
        "nlp",
        "transfer-and-self-supervised-learning",
        "transformer-architectures"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.3-NL3-pretraining-and-transfer-learning.md",
      "code": "NL3",
      "number": "3.3"
    },
    {
      "id": "transformer-architectures",
      "title": "Transformer Architectures (TF2)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "How the block is actually assembled at scale — norms, activations, MoE, and the modern LLM stack.",
      "outcomes": [
        "Compare encoder-only, decoder-only, and encoder–decoder designs by objective, capability, and use case.",
        "Explain pre-norm versus post-norm in terms of gradient flow, and derive why post-norm needs warmup.",
        "Derive RMSNorm and account for its cost saving.",
        "Explain gated activations (GLU, SwiGLU) and why $d_{\\text{ff}}$ is scaled by $2/3$.",
        "Compute a transformer's parameter count and FLOPs from its configuration, and apply the $6ND$ rule.",
        "Explain mixture-of-experts routing, the load-balancing loss, and the parameter/FLOP decoupling.",
        "Explain weight tying and where a model's parameters actually live.",
        "Assemble a modern LLM block and justify each choice."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "advanced-attention",
        "recurrent-sequence-models",
        "optimizers-and-schedules"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.4-TF2-transformer-architectures.md",
      "code": "TF2",
      "number": "3.4"
    },
    {
      "id": "advanced-attention",
      "title": "Advanced Attention Mechanisms (TF3)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "The variants that make attention fast, cheap to serve, and long-context — without approximating it.",
      "outcomes": [
        "Compute KV-cache size and identify it as the binding constraint on serving.",
        "Derive multi-query and grouped-query attention and quantify the cache saving.",
        "Explain the online-softmax recurrence and how FlashAttention uses it to avoid materializing the attention matrix.",
        "Distinguish memory-bound from compute-bound kernels using arithmetic intensity.",
        "Compare sliding-window, dilated, and global-token attention patterns by receptive field and cost.",
        "Explain attention sinks and why the first token receives disproportionate attention.",
        "Describe induction heads and what they explain about in-context learning.",
        "Explain relative position biases and how context-length extrapolation is achieved."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "recurrent-sequence-models",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.5-TF3-advanced-attention.md",
      "code": "TF3",
      "number": "3.5"
    },
    {
      "id": "information-theory",
      "title": "Information Theory (PS3)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Entropy, KL, and mutual information — the quantities every loss function is secretly made of.",
      "outcomes": [
        "Define entropy, prove it is maximized by the uniform distribution, and compute it by hand.",
        "Define cross-entropy and KL divergence, prove KL $\\ge0$ by Gibbs' inequality, and explain why KL is not a metric.",
        "Explain why cross-entropy is the natural classification loss, in terms of coding length.",
        "Derive the forward/reverse KL asymmetry and predict mode-covering versus mode-seeking behaviour.",
        "Define mutual information three equivalent ways and compute it from a joint table.",
        "State the data-processing inequality and use it to bound what a layer can preserve.",
        "Relate the source-coding theorem to compression and to model evaluation in bits per byte.",
        "Explain the information bottleneck view of representation learning."
      ],
      "prerequisites": [
        "probability",
        "matrix-calculus",
        "linear-logistic-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.6-PS3-information-theory.md",
      "code": "PS3",
      "number": "3.6"
    },
    {
      "id": "generative-modeling",
      "title": "Generative Modeling (GM1)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "The four families — autoregressive, VAE, GAN, flow — and the trilemma they cannot all escape.",
      "outcomes": [
        "State the generative modelling problem and distinguish explicit from implicit density models.",
        "Compare the four families on likelihood, sample quality, and sampling speed — the generative trilemma.",
        "Derive the autoregressive factorization and explain why it gives exact likelihoods.",
        "Derive the GAN objective, prove the optimal discriminator, and show the generator minimizes JSD.",
        "Explain mode collapse and the mechanisms that address it.",
        "Derive the change-of-variables formula for normalizing flows and explain the architectural constraint it imposes.",
        "Explain why FID is used, how it is computed, and what it fails to capture.",
        "Choose a family given requirements on quality, speed, likelihood, and control."
      ],
      "prerequisites": [
        "probability",
        "information-theory",
        "autoencoders-and-vaes",
        "nlp"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.8-GM1-generative-modeling.md",
      "code": "GM1",
      "number": "3.8"
    },
    {
      "id": "diffusion-models",
      "title": "Diffusion Models (GM2)",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Derive the forward and reverse processes, the simplified loss, and classifier-free guidance.",
      "outcomes": [
        "Define the forward diffusion process and derive the closed form for $q(x_t\\mid x_0)$.",
        "Derive the reverse-process posterior $q(x_{t-1}\\mid x_t, x_0)$ and its mean and variance.",
        "Derive the variational bound and show how it simplifies to the $\\varepsilon$-prediction objective.",
        "Explain the connection to score matching and Tweedie's formula.",
        "Derive DDIM and explain why it permits sampling in far fewer steps.",
        "Explain classifier-free guidance and derive its extrapolation formula.",
        "Compare noise schedules and explain why cosine beats linear.",
        "Explain latent diffusion and compute its cost saving."
      ],
      "prerequisites": [
        "probability",
        "information-theory",
        "generative-modeling",
        "autoencoders-and-vaes",
        "object-detection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.9-GM2-diffusion-models.md",
      "code": "GM2",
      "number": "3.9"
    },
    {
      "id": "modern-vision-architectures",
      "title": "Modern Vision Architectures (CV4)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Vision Transformers, hierarchical variants, ConvNeXt, and self-supervised vision.",
      "outcomes": [
        "Derive the ViT patch embedding and compute the sequence length and parameter count for any configuration.",
        "Explain why ViTs need more data than CNNs, in terms of inductive bias.",
        "Compare the receptive field and cost of ViT, Swin, and a CNN at the same resolution.",
        "Explain Swin's shifted-window mechanism and why the shift is necessary.",
        "Explain why ConvNeXt matters — that the transformer's advantage was mostly the training recipe.",
        "Compare MAE and DINO as self-supervised vision objectives.",
        "Apply compound scaling and explain why depth, width, and resolution must scale together.",
        "Choose an architecture given a dataset size, resolution, and task."
      ],
      "prerequisites": [
        "convolutional-neural-networks",
        "transformer-fundamentals",
        "object-detection",
        "autoencoders-and-vaes"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.7-CV4-modern-vision-architectures.md",
      "code": "CV4",
      "number": "3.7"
    },
    {
      "id": "physics-informed-neural-networks",
      "title": "Physics-Informed Neural Networks (XT1)",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Put a differential equation in the loss function and let autograd enforce it.",
      "outcomes": [
        "Write a PDE as a residual and turn it into a loss term.",
        "Explain why automatic differentiation makes PINNs possible, and how it differs from finite differences on a mesh.",
        "Assemble the composite loss (PDE, boundary, initial, data) and explain why weighting it is the central difficulty.",
        "Derive the gradient-pathology failure mode and describe the standard fixes.",
        "Explain spectral bias and why PINNs struggle with high-frequency solutions.",
        "Compare PINNs with classical solvers and say honestly when each is appropriate.",
        "Explain inverse problems and why PINNs are genuinely strong there.",
        "Describe neural operators and how they differ from PINNs."
      ],
      "prerequisites": [
        "matrix-calculus",
        "pytorch-essentials",
        "optimizers-and-schedules",
        "optimization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.10-XT1-physics-informed-neural-networks.md",
      "code": "XT1",
      "number": "3.10"
    },
    {
      "id": "statistical-learning-theory",
      "title": "Statistical Learning Theory (PS4)",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Why learning works at all — concentration, VC dimension, Rademacher complexity, and where the classical theory breaks.",
      "outcomes": [
        "State the PAC learning framework and interpret a generalization bound.",
        "Derive Hoeffding's bound and apply the union bound to a finite hypothesis class.",
        "Define VC dimension, compute it for standard classes, and state the VC generalization bound.",
        "Define Rademacher complexity and explain why it is data-dependent and often tighter.",
        "Prove the no-free-lunch theorem and say what it does and does not rule out.",
        "State the bias–variance–complexity picture and explain double descent.",
        "Explain why classical bounds are vacuous for deep networks, and describe the modern alternatives.",
        "Derive a margin bound and explain why margins matter more than parameter counts."
      ],
      "prerequisites": [
        "probability",
        "statistics-sampling",
        "linear-logistic-regression",
        "support-vector-machines"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.1-PS4-statistical-learning-theory.md",
      "code": "PS4",
      "number": "4.1"
    },
    {
      "id": "reinforcement-learning-foundations",
      "title": "Reinforcement Learning Foundations (RF1)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Formalize decision-making as an MDP, then learn values from experience alone with temporal-difference methods.",
      "outcomes": [
        "Define an MDP and state what the Markov property buys you.",
        "Derive the Bellman expectation and optimality equations and prove the Bellman operator is a contraction.",
        "Derive temporal-difference learning and explain the bias–variance trade against Monte Carlo.",
        "Distinguish on-policy from off-policy and explain why Q-learning is off-policy and SARSA is not.",
        "Explain maximization bias in Q-learning and how double Q-learning removes it."
      ],
      "prerequisites": [
        "probability",
        "knn-and-the-bias-variance-trade-off",
        "optimization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.3-RF1-reinforcement-learning-foundations.md",
      "code": "RF1",
      "number": "4.3"
    },
    {
      "id": "deep-reinforcement-learning",
      "title": "Deep Reinforcement Learning and Policy Optimization (RF2)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Scale RL with function approximation, optimize a policy directly, and align a language model from human preferences.",
      "outcomes": [
        "Derive the policy gradient theorem and explain why a baseline reduces variance without adding bias.",
        "Derive the PPO clipped objective and explain what the clip prevents.",
        "Explain the exploration–exploitation trade and compare $\\varepsilon$-greedy, UCB, and entropy bonuses.",
        "Describe the RLHF pipeline and derive DPO's reformulation.",
        "Explain why DQN needs a replay buffer and a target network, and what fails without each."
      ],
      "prerequisites": [
        "reinforcement-learning-foundations",
        "optimizers-and-schedules",
        "information-theory",
        "pretraining-and-transfer-learning"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.4-RF2-deep-reinforcement-learning.md",
      "code": "RF2",
      "number": "4.4"
    },
    {
      "id": "efficient-attention",
      "title": "Efficient Attention Mechanisms (TF4)",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "The approximations that break the quadratic barrier — linear attention, low-rank, sparse, and state-space models.",
      "outcomes": [
        "Derive linear attention from the associativity of matrix multiplication, and state exactly what is given up.",
        "Prove that softmax attention has no finite-dimensional feature map, so exact linearization is impossible.",
        "Explain the Performer's random-feature approximation and why the exponential kernel needs positive features.",
        "Derive Linformer's low-rank projection and state its incompatibility with causal masking.",
        "Explain the Nyström approximation applied to the attention matrix.",
        "Write the state-space recurrence, explain the dual convolutional view, and derive Mamba's selectivity.",
        "Explain why most efficient-attention methods failed in practice, using the Long Range Arena and arithmetic-intensity arguments.",
        "Choose between exact and approximate methods for a given sequence length and task."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "advanced-attention",
        "support-vector-machines",
        "advanced-linear-algebra"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.2-TF4-efficient-attention.md",
      "code": "TF4",
      "number": "4.2"
    },
    {
      "id": "multimodal-learning",
      "title": "Multimodal Learning (RP4)",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Join vision, language, and audio in one representation — alignment, fusion, and vision–language models.",
      "outcomes": [
        "Distinguish alignment, fusion, and translation as multimodal problems, and say which architecture each needs.",
        "Compare early, late, and intermediate fusion by parameter cost and cross-modal expressiveness.",
        "Explain dual-encoder versus cross-encoder retrieval and the quality/scalability trade.",
        "Derive CLIP's symmetric contrastive objective and its zero-shot procedure.",
        "Explain how a frozen vision encoder is connected to a frozen language model, and compare linear, Q-Former, and cross-attention connectors.",
        "Explain image tokenization for autoregressive and diffusion-based generation.",
        "Diagnose the standard failure modes: modality collapse, the binding problem, and object hallucination.",
        "Choose an architecture given a task, a data budget, and a latency constraint."
      ],
      "prerequisites": [
        "contrastive-learning",
        "modern-vision-architectures",
        "recurrent-sequence-models",
        "diffusion-models"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.5-RP4-multimodal-learning.md",
      "code": "RP4",
      "number": "4.5"
    },
    {
      "id": "graph-neural-networks",
      "title": "Graph Neural Networks (XT2)",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Message passing, spectral foundations, expressive power, and the limits nobody mentions.",
      "outcomes": [
        "Write the message-passing framework and express GCN, GraphSAGE, and GAT as instances of it.",
        "Derive the GCN layer from spectral graph convolution and explain the symmetric normalization.",
        "Prove that message-passing GNNs are at most as expressive as the 1-WL test, and construct graphs they cannot distinguish.",
        "Explain over-smoothing, prove why it happens, and describe the fixes.",
        "Explain over-squashing and relate it to graph curvature and the bottleneck at long range.",
        "Distinguish transductive from inductive learning and design a valid evaluation split.",
        "Choose pooling for graph-level tasks and explain why sum-pooling is more expressive than mean.",
        "Choose an architecture given the graph size, task level, and homophily."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "convolutional-neural-networks",
        "transformer-fundamentals",
        "optimizers-and-schedules"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.6-XT2-graph-neural-networks.md",
      "code": "XT2",
      "number": "4.6"
    }
  ];

  window.USAAIO_CONTENT = { modules };
})();
