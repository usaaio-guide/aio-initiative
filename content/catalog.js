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
      "file": "content/1_Round_1/1.3-PY3-pytorch-essentials.md",
      "code": "PY3",
      "number": "1.3"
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
      "file": "content/1_Round_1/1.4-MA1-vectors-norms-projection.md",
      "code": "MA1",
      "number": "1.4"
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
      "file": "content/1_Round_1/1.5-MA2-matrices-eigenvalues.md",
      "code": "MA2",
      "number": "1.5"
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
      "file": "content/1_Round_1/1.6-MA3-calculus-for-learning.md",
      "code": "MA3",
      "number": "1.6"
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
      "file": "content/1_Round_1/1.7-MA4-matrix-calculus.md",
      "code": "MA4",
      "number": "1.7"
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
      "file": "content/1_Round_1/1.8-PS1-probability.md",
      "code": "PS1",
      "number": "1.8"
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
      "file": "content/1_Round_1/1.9-PS2-statistics-sampling.md",
      "code": "PS2",
      "number": "1.9"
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
      "file": "content/1_Round_1/1.10-ML1-data-processing-features.md",
      "code": "ML1",
      "number": "1.10"
    },
    {
      "id": "linear-regression",
      "title": "Linear Regression (ML2)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "State the supervised learning problem precisely, then solve it in closed form for the model everything else is measured against.",
      "outcomes": [
        "State the supervised learning problem formally: hypothesis class, loss, risk, empirical risk.",
        "Derive the normal equations and prove the hat matrix is an orthogonal projection.",
        "Say exactly when the solution is unique, and describe the solution set when it is not.",
        "Derive $\\operatorname{Cov}(\\hat w) = \\sigma^2(X^\\top X)^{-1}$ and explain what collinearity does to it.",
        "Interpret a fitted coefficient, and state what $R^2$ does and does not tell you about a fit."
      ],
      "prerequisites": [
        "matrix-calculus",
        "vectors-norms-projection",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.11-ML2-linear-regression.md",
      "code": "ML2",
      "number": "1.11"
    },
    {
      "id": "logistic-regression",
      "title": "Logistic Regression (ML3)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Model a probability with a linear score and a sigmoid, and understand the convex loss that trains it.",
      "outcomes": [
        "Show that logistic regression makes the log-odds linear, and interpret a coefficient as an odds ratio.",
        "Derive the logistic gradient and Hessian, and prove the loss is convex.",
        "Explain why separable data has no maximum-likelihood solution and what regularization does about it.",
        "Implement the loss and the sigmoid in a numerically stable way.",
        "Extend the model to $C$ classes with softmax and state the resulting gradient."
      ],
      "prerequisites": [
        "linear-regression",
        "matrix-calculus",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.12-ML3-logistic-regression.md",
      "code": "ML3",
      "number": "1.12"
    },
    {
      "id": "k-nearest-neighbours",
      "title": "k-Nearest Neighbours (ML4)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Predict from stored neighbours instead of fitted parameters, and know exactly where distance-based prediction stops working.",
      "outcomes": [
        "Implement kNN efficiently using the squared-distance identity and a partial selection.",
        "State the cost profile of kNN and explain why it is inverted relative to parametric models.",
        "Explain how $k$ controls the smoothness of the decision boundary, and why ties make even $k$ a bad idea for two classes.",
        "Quantify the curse of dimensionality with the edge-length formula $e = r^{1/d}$ and say what it does to nearest-neighbour search.",
        "Explain why feature scaling is part of the method rather than an optional tidy-up."
      ],
      "prerequisites": [
        "linear-regression",
        "vectors-norms-projection",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.13-ML4-k-nearest-neighbours.md",
      "code": "ML4",
      "number": "1.13"
    },
    {
      "id": "bias-variance-and-model-selection",
      "title": "Bias, Variance, and Model Selection (ML5)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Decompose expected prediction error into bias, variance, and noise, then use cross-validation to choose a model honestly.",
      "outcomes": [
        "Derive the bias–variance decomposition of expected squared prediction error, including why the cross terms vanish.",
        "Diagnose whether a model is bias-limited or variance-limited from its training and validation curves.",
        "Design a $K$-fold cross-validation scheme and explain why LOOCV is not automatically the best choice.",
        "Explain why every preprocessing step must be fitted inside the cross-validation loop rather than before it.",
        "Use nested cross-validation when you both tune hyperparameters and report a performance estimate."
      ],
      "prerequisites": [
        "k-nearest-neighbours",
        "probability",
        "statistics-sampling",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.14-ML5-bias-variance-and-model-selection.md",
      "code": "ML5",
      "number": "1.14"
    },
    {
      "id": "support-vector-machines",
      "title": "Support Vector Machines (ML6)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Find the widest separating margin, and read the dual that says only a handful of points define it.",
      "outcomes": [
        "Derive the hard-margin SVM from the geometric margin, and explain why maximizing the margin is minimizing $\\lVert w\\rVert$.",
        "State the dual problem and identify the support vectors from the KKT conditions.",
        "Explain the soft-margin formulation, say what $C$ trades off, and identify which points can be support vectors.",
        "Show that the soft-margin SVM is $\\ell_2$-regularized hinge loss, and compare it with regularized logistic regression.",
        "Explain why an SVM requires feature scaling when a decision tree does not."
      ],
      "prerequisites": [
        "logistic-regression",
        "vectors-norms-projection",
        "matrix-calculus"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.15-ML6-support-vector-machines.md",
      "code": "ML6",
      "number": "1.15"
    },
    {
      "id": "kernel-methods",
      "title": "Kernel Methods (ML7)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Reach nonlinearity through inner products alone — the kernel trick, Mercer's condition, and what $\\gamma$ controls.",
      "outcomes": [
        "State the kernel trick and explain why it needs the algorithm to touch the data only through inner products.",
        "Exhibit the explicit feature map of the polynomial kernel and explain why the RBF kernel has no finite one.",
        "Define a valid (positive semidefinite) kernel and verify Mercer's condition, including via the closure properties.",
        "Explain what $\\gamma$ controls in the RBF kernel and how it interacts with $C$.",
        "Say when a kernel method is the right choice and when its $O(n^2)$ cost rules it out."
      ],
      "prerequisites": [
        "support-vector-machines",
        "matrices-eigenvalues",
        "vectors-norms-projection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.16-ML7-kernel-methods.md",
      "code": "ML7",
      "number": "1.16"
    },
    {
      "id": "decision-trees",
      "title": "Decision Trees (ML8)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Split the feature space into boxes by greedily reducing impurity, and understand exactly how a single tree overfits.",
      "outcomes": [
        "Compute entropy, Gini impurity, and information gain for a split by hand.",
        "Prove that information gain is never negative, and say when it is zero.",
        "Explain the high-cardinality trap in information gain and how gain ratio corrects it.",
        "Explain why an unpruned tree has zero training error, and describe pre- and post-pruning.",
        "Say why trees need no feature scaling and why impurity-based feature importances are biased."
      ],
      "prerequisites": [
        "bias-variance-and-model-selection",
        "probability",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.17-ML8-decision-trees.md",
      "code": "ML8",
      "number": "1.17"
    },
    {
      "id": "ensemble-methods",
      "title": "Ensemble Methods (ML9)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Average many trees or stack them in sequence — the two opposite fixes that produce the models still winning tabular competitions.",
      "outcomes": [
        "Derive the variance of an average of $B$ correlated predictors and explain why decorrelation beats adding trees.",
        "Explain what random forests do beyond bagging, and where out-of-bag error comes from.",
        "Derive one round of gradient boosting as a functional gradient step, and specialize it to squared and log loss.",
        "State the XGBoost second-order leaf value and gain formulas and say why they make split search fast.",
        "Choose between a random forest and gradient boosting for a given problem and justify the choice."
      ],
      "prerequisites": [
        "decision-trees",
        "bias-variance-and-model-selection",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.18-ML9-ensemble-methods.md",
      "code": "ML9",
      "number": "1.18"
    },
    {
      "id": "k-means-clustering",
      "title": "k-Means Clustering (ML10)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Minimize within-cluster squared distance by alternating assignment and averaging, and judge the result without labels.",
      "outcomes": [
        "State the k-means objective and prove that Lloyd's algorithm decreases it monotonically and terminates.",
        "Explain why k-means finds only local optima, and how k-means++ bounds the damage.",
        "Compute a silhouette score by hand and explain why the elbow method is unreliable.",
        "Name the shape assumption k-means encodes and predict the data on which it fails.",
        "Evaluate a clustering against known labels with a permutation-invariant index."
      ],
      "prerequisites": [
        "vectors-norms-projection",
        "data-processing-features",
        "k-nearest-neighbours"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.19-ML10-k-means-clustering.md",
      "code": "ML10",
      "number": "1.19"
    },
    {
      "id": "gaussian-mixture-models",
      "title": "Gaussian Mixture Models (ML11)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Model data as a mixture of Gaussians, fit it with EM, and prove the likelihood can never go down.",
      "outcomes": [
        "Write the mixture likelihood and say precisely why it has no closed-form maximum.",
        "Derive the E and M steps of EM for a Gaussian mixture.",
        "Prove that EM never decreases the log-likelihood, using the ELBO decomposition.",
        "Show that k-means is the zero-temperature, spherical limit of EM for a GMM.",
        "Explain the covariance singularity, count the parameters of each covariance type, and choose $K$ with BIC."
      ],
      "prerequisites": [
        "k-means-clustering",
        "probability",
        "matrices-eigenvalues"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.20-ML11-gaussian-mixture-models.md",
      "code": "ML11",
      "number": "1.20"
    },
    {
      "id": "hierarchical-clustering",
      "title": "Hierarchical Clustering (ML12)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Build a tree of merges instead of a flat partition, and know which linkage produces which cluster shape.",
      "outcomes": [
        "Describe agglomerative clustering and read a dendrogram, including what merge heights mean.",
        "Compare single, complete, average, and Ward linkage and predict the shape of the clusters each produces.",
        "Derive Ward's closed-form merge cost and explain the size prefactor.",
        "Explain single-linkage chaining, both as a failure and as a feature.",
        "State the time and memory cost, and say at what data size the method stops being practical."
      ],
      "prerequisites": [
        "k-means-clustering",
        "vectors-norms-projection",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.21-ML12-hierarchical-clustering.md",
      "code": "ML12",
      "number": "1.21"
    },
    {
      "id": "density-based-clustering",
      "title": "Density-Based Clustering (ML13)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Define a cluster as a connected dense region, so shapes can be arbitrary and outliers can stay outliers.",
      "outcomes": [
        "Classify points as core, border, or noise from $\\varepsilon$ and $\\texttt{minPts}$, and trace DBSCAN's expansion by hand.",
        "Explain why density connectivity recovers non-convex clusters that centroid methods cannot.",
        "Choose $\\varepsilon$ from a $k$-distance plot and $\\texttt{minPts}$ from the dimension.",
        "State DBSCAN's failure modes — varying density, high dimension, border ambiguity — and name the methods that address each.",
        "Decide between k-means, a mixture, hierarchical, and density clustering for a given dataset."
      ],
      "prerequisites": [
        "k-means-clustering",
        "k-nearest-neighbours",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.22-ML13-density-based-clustering.md",
      "code": "ML13",
      "number": "1.22"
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
        "linear-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.23-DL1-neural-networks.md",
      "code": "DL1",
      "number": "1.23"
    },
    {
      "id": "optimizers",
      "title": "Optimizers (DL2)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive the update rules that actually train networks — momentum, RMSProp, Adam — and say what each term fixes.",
      "outcomes": [
        "Derive the SGD, momentum, AdaGrad, RMSProp, and Adam update rules and say what each term fixes.",
        "Explain Adam's bias correction and prove why it is needed.",
        "Compare batch sizes in terms of gradient noise and explain why the returns diminish.",
        "Explain why dividing by $\\sqrt{\\hat v}$ makes the step size independent of a gradient's scale, and what $\\varepsilon$ protects against.",
        "Distinguish $\\ell_2$ regularization from decoupled weight decay and say when they differ."
      ],
      "prerequisites": [
        "neural-networks",
        "matrix-calculus",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.24-DL2-optimizers.md",
      "code": "DL2",
      "number": "1.24"
    },
    {
      "id": "learning-rate-schedules",
      "title": "Learning-Rate Schedules (DL3)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Vary the step size over training on purpose — warmup, decay, and the batch-size relationship.",
      "outcomes": [
        "Explain why the learning rate should not be constant, in terms of early progress versus final settling.",
        "Write down step decay, cosine annealing, and one-cycle, and say when each is appropriate.",
        "Give the two reasons warmup is necessary and predict when it can be skipped.",
        "Run an LR range test and read a usable learning rate off the loss curve.",
        "State the linear scaling rule, explain the argument behind it, and say where it breaks down."
      ],
      "prerequisites": [
        "optimizers",
        "neural-networks",
        "bias-variance-and-model-selection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.25-DL3-learning-rate-schedules.md",
      "code": "DL3",
      "number": "1.25"
    },
    {
      "id": "regularization",
      "title": "Regularization (DL4)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Stop a network from memorizing its training set, and recognize overfitting from the curves before it costs you a run.",
      "outcomes": [
        "Prove that $\\ell_2$ regularization shrinks parameters geometrically, and distinguish it from decoupled weight decay.",
        "Explain why $\\ell_1$ produces sparse solutions and $\\ell_2$ does not.",
        "Derive the inverted-dropout scaling and state what dropout does at test time.",
        "Use early stopping correctly, and explain in what sense it is a regularizer.",
        "Read a train/validation curve, identify overfitting, and rank the available fixes."
      ],
      "prerequisites": [
        "bias-variance-and-model-selection",
        "optimizers",
        "neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.26-DL4-regularization.md",
      "code": "DL4",
      "number": "1.26"
    },
    {
      "id": "normalization",
      "title": "Normalization (DL5)",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Keep activations and gradients in a workable range — batch norm, layer norm, RMSNorm, and clipping.",
      "outcomes": [
        "Write the batch-norm forward pass and explain the train/eval asymmetry.",
        "Derive the batch-norm backward pass, including why two correction terms appear.",
        "Choose between batch, layer, group, and RMS normalization for a given architecture and justify it from how each computes its statistics.",
        "Explain gradient clipping and why the norm must be global rather than per-tensor.",
        "Read a training curve for instability and name the cause."
      ],
      "prerequisites": [
        "neural-networks",
        "optimizers",
        "statistics-sampling"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.27-DL5-normalization.md",
      "code": "DL5",
      "number": "1.27"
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
        "optimizers",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.28-CV1-convolutional-neural-networks.md",
      "code": "CV1",
      "number": "1.28"
    },
    {
      "id": "singular-value-decomposition",
      "title": "The Singular Value Decomposition (MA5)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Factor any matrix into rotation, stretch, rotation — and prove that truncating it is the best low-rank approximation there is.",
      "outcomes": [
        "State the SVD, prove it exists, and relate it to the eigendecompositions of $A^\\top A$ and $AA^\\top$.",
        "Compute and interpret the four fundamental subspaces from an SVD.",
        "Prove the Eckart–Young theorem: truncated SVD is the optimal low-rank approximation.",
        "Define the Moore–Penrose pseudoinverse and use it to solve least squares in the rank-deficient case.",
        "Explain how randomized SVD reaches a rank-$k$ approximation in $O(mnk)$."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "linear-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.1-MA5-singular-value-decomposition.md",
      "code": "MA5",
      "number": "2.1"
    },
    {
      "id": "matrix-norms-and-conditioning",
      "title": "Matrix Norms and Conditioning (MA6)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Measure the size of a matrix, predict how it amplifies error, and factor it in a way that does not destroy your digits.",
      "outcomes": [
        "Compute matrix norms (Frobenius, spectral, nuclear) and relate them to singular values.",
        "Define the condition number and prove the error-amplification bound for a linear solve.",
        "Explain why forming $A^\\top A$ squares the conditioning, and what that costs in digits.",
        "Explain the QR decomposition and use it to solve least squares stably.",
        "Choose between normal equations, QR, and SVD for a given least-squares problem."
      ],
      "prerequisites": [
        "singular-value-decomposition",
        "matrices-eigenvalues",
        "linear-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.2-MA6-matrix-norms-and-conditioning.md",
      "code": "MA6",
      "number": "2.2"
    },
    {
      "id": "convex-optimization",
      "title": "Convex Optimization (DL6)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "The theory behind the update rules — why $1/L$ is the right step, why $\\kappa$ appears in every rate, and why acceleration is optimal.",
      "outcomes": [
        "Define convexity three equivalent ways and check it for a given function.",
        "State $L$-smoothness and $\\mu$-strong convexity, and derive the descent lemma from the first.",
        "Prove that gradient descent converges at rate $O(1/T)$ for convex $L$-smooth functions and linearly for strongly convex ones.",
        "Derive the optimal step size $\\eta = 1/L$ and the stability threshold $\\eta < 2/L$.",
        "Explain why the condition number $\\kappa = L/\\mu$ controls the rate, and how momentum improves it to $\\sqrt\\kappa$ but no further.",
        "Derive Newton's method and explain its affine invariance and its cost.",
        "State the KKT conditions and connect complementary slackness to support vectors."
      ],
      "prerequisites": [
        "matrix-calculus",
        "optimizers",
        "matrix-norms-and-conditioning"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.3-DL6-convex-optimization.md",
      "code": "DL6",
      "number": "2.3"
    },
    {
      "id": "stochastic-and-nonconvex-optimization",
      "title": "Stochastic and Non-Convex Optimization (DL7)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "What changes when the gradient is noisy and the landscape is not a bowl — noise floors, saddles, and flat minima.",
      "outcomes": [
        "Analyze SGD's noise and derive the noise floor at a constant step size.",
        "State the Robbins–Monro conditions and say which schedules satisfy them.",
        "Explain why saddle points, not local minima, dominate high-dimensional non-convex landscapes.",
        "Explain the flat-versus-sharp minima argument, including its known weakness.",
        "Describe sharpness-aware minimization and mode connectivity, and say what each implies about the loss surface."
      ],
      "prerequisites": [
        "convex-optimization",
        "optimizers",
        "statistics-sampling"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.4-DL7-stochastic-and-nonconvex-optimization.md",
      "code": "DL7",
      "number": "2.4"
    },
    {
      "id": "principal-component-analysis",
      "title": "Principal Component Analysis (ML14)",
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
        "singular-value-decomposition",
        "matrices-eigenvalues",
        "vectors-norms-projection",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.5-ML14-principal-component-analysis.md",
      "code": "ML14",
      "number": "2.5"
    },
    {
      "id": "kernel-pca",
      "title": "Kernel PCA (ML15)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Run PCA in a feature space you never build, using only a kernel matrix — and know what that costs you.",
      "outcomes": [
        "Derive kernel PCA and state why the kernel matrix must be double-centred.",
        "Compute the kernel-PCA projections from the eigendecomposition of the centred Gram matrix.",
        "Explain why there are no interpretable loadings and why projecting a new point costs $O(n)$ kernel evaluations.",
        "State the pre-image problem and why it has no exact solution.",
        "Say when kernel PCA is the right tool and what to use when $n$ is large."
      ],
      "prerequisites": [
        "principal-component-analysis",
        "kernel-methods",
        "matrices-eigenvalues"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.6-ML15-kernel-pca.md",
      "code": "ML15",
      "number": "2.6"
    },
    {
      "id": "manifold-learning-and-t-sne",
      "title": "Manifold Learning and t-SNE (ML16)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Find coordinates along a curved surface, and know exactly which features of a t-SNE picture you may believe.",
      "outcomes": [
        "State the manifold hypothesis and explain what Isomap and LLE each assume about the data.",
        "Explain t-SNE's objective, its asymmetric KL, and the crowding problem the Student-$t$ tail solves.",
        "List which features of a t-SNE plot are trustworthy and which are artefacts.",
        "State the Johnson–Lindenstrauss lemma and compute the dimension needed for a given distortion.",
        "Choose between PCA, kernel PCA, Isomap, t-SNE/UMAP, and a random projection for a stated goal."
      ],
      "prerequisites": [
        "principal-component-analysis",
        "kernel-pca",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.7-ML16-manifold-learning-and-t-sne.md",
      "code": "ML16",
      "number": "2.7"
    },
    {
      "id": "classification-metrics",
      "title": "Classification Metrics (ML17)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Read a confusion matrix correctly, and know which summary lies under imbalance.",
      "outcomes": [
        "Compute every rate derived from a confusion matrix and say which denominator each uses.",
        "Explain why accuracy fails under imbalance, and what balanced accuracy and MCC fix.",
        "Explain why $F_\\beta$ uses a harmonic-style mean, and choose $\\beta$ from a cost ratio.",
        "Prove that AUC is the probability a random positive outranks a random negative, and compute it from ranks.",
        "Choose between ROC and precision–recall curves for a given class balance, and justify it with the denominators."
      ],
      "prerequisites": [
        "logistic-regression",
        "bias-variance-and-model-selection",
        "statistics-sampling"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.8-ML17-classification-metrics.md",
      "code": "ML17",
      "number": "2.8"
    },
    {
      "id": "calibration-and-regression-metrics",
      "title": "Calibration, Thresholds, and Regression Metrics (ML18)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Make a probability mean what it says, choose the threshold from costs, and measure a continuous prediction honestly.",
      "outcomes": [
        "Define calibration, draw a reliability diagram, and compute expected calibration error.",
        "Explain which model families are over-confident and why, and fix them with temperature or isotonic scaling.",
        "Derive the cost-optimal threshold $p^\\ast = C_{FP}/(C_{FP}+C_{FN})$ and say what it requires of the model.",
        "Choose between MSE, MAE, MAPE, and $R^2$, and state which statistic each targets.",
        "Design an evaluation protocol: the right split unit, the right number of test-set uses, and the right uncertainty estimate."
      ],
      "prerequisites": [
        "classification-metrics",
        "logistic-regression",
        "bias-variance-and-model-selection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.9-ML18-calibration-and-regression-metrics.md",
      "code": "ML18",
      "number": "2.9"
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
        "classification-metrics",
        "regularization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.10-CV2-object-detection.md",
      "code": "CV2",
      "number": "2.10"
    },
    {
      "id": "semantic-segmentation",
      "title": "Semantic Segmentation (CV3)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Label every pixel, recover the resolution that downsampling destroyed, and choose a loss that survives extreme class imbalance.",
      "outcomes": [
        "Explain the U-Net's skip connections and why segmentation needs them.",
        "Explain transposed convolution and its checkerboard artefact, and give two fixes.",
        "Compare Dice loss and cross-entropy, and say when each is right.",
        "Compute the Dice coefficient and relate it algebraically to IoU.",
        "Distinguish semantic, instance, and panoptic segmentation and name the metric for each."
      ],
      "prerequisites": [
        "object-detection",
        "convolutional-neural-networks",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.11-CV3-semantic-segmentation.md",
      "code": "CV3",
      "number": "2.11"
    },
    {
      "id": "keypoint-estimation",
      "title": "Keypoint Estimation (CV4)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Locate landmarks by predicting heatmaps rather than coordinates, and understand why that is not a stylistic choice.",
      "outcomes": [
        "State the keypoint task and its two standard formulations.",
        "Explain why heatmap prediction beats direct coordinate regression on convolutional backbones.",
        "Describe sub-pixel refinement and quantify the quantization error it removes.",
        "Distinguish top-down from bottom-up multi-person pose pipelines and say when each wins.",
        "Compute OKS and explain what it borrows from IoU."
      ],
      "prerequisites": [
        "semantic-segmentation",
        "convolutional-neural-networks",
        "object-detection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.12-CV4-keypoint-estimation.md",
      "code": "CV4",
      "number": "2.12"
    },
    {
      "id": "attention-mechanisms",
      "title": "Attention Mechanisms (TF1)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Derive scaled dot-product attention and multi-head attention, and understand every term in the formula.",
      "outcomes": [
        "Write the attention formula and state every shape in it.",
        "Explain the query/key/value decomposition and why three projections are used rather than one.",
        "Derive the $\\sqrt{d_k}$ scaling from a variance argument, and explain what breaks without it.",
        "Explain why multiple heads help, and account for the parameter count being unchanged.",
        "Implement a causal mask correctly and explain why $-\\infty$ is used rather than zeroing."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "matrix-calculus",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.13-TF1-attention-mechanisms.md",
      "code": "TF1",
      "number": "2.13"
    },
    {
      "id": "transformer-block",
      "title": "The Transformer Block (TF2)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Assemble attention, position, normalization, and a feed-forward layer into the block everything else is built from — and count what it costs.",
      "outcomes": [
        "Explain why positional information must be injected, and compare sinusoidal, learned, and rotary encodings.",
        "Assemble a transformer block and justify pre-norm over post-norm from gradient flow.",
        "Say what attention and the feed-forward layer each contribute, and what fails if you remove either.",
        "Explain why LayerNorm rather than BatchNorm, and what RMSNorm drops.",
        "Compute the FLOPs and memory of a block and identify where the quadratic term takes over."
      ],
      "prerequisites": [
        "attention-mechanisms",
        "neural-networks",
        "normalization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.14-TF2-transformer-block.md",
      "code": "TF2",
      "number": "2.14"
    },
    {
      "id": "autoencoders",
      "title": "Autoencoders (RP1)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Learn a compressed code by forcing a network to rebuild its own input, and know why reconstruction alone is not enough.",
      "outcomes": [
        "State what makes a representation useful and how each property is measured.",
        "Prove that a linear autoencoder with squared loss recovers the PCA subspace, and say in what sense its solution is not unique.",
        "Explain why an unregularized autoencoder can learn nothing useful, and what each regularizer fixes.",
        "Explain why a denoising autoencoder is implicitly estimating the score $\\nabla_x\\log p(x)$.",
        "Choose between undercomplete, denoising, sparse, and contractive variants for a stated goal."
      ],
      "prerequisites": [
        "principal-component-analysis",
        "singular-value-decomposition",
        "neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.15-RP1-autoencoders.md",
      "code": "RP1",
      "number": "2.15"
    },
    {
      "id": "variational-autoencoders",
      "title": "Variational Autoencoders (RP2)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Turn the bottleneck into a distribution you can sample from, and derive the ELBO and the reparameterization trick that make it trainable.",
      "outcomes": [
        "Derive the ELBO for a latent-variable model and identify its reconstruction and regularizer terms.",
        "Compute the closed-form KL between a diagonal Gaussian posterior and a standard normal prior.",
        "Explain the reparameterization trick and why the score-function estimator is a poor substitute.",
        "Explain posterior collapse, diagnose it, and name three fixes.",
        "Say what $\\beta$ trades off, and how a VAE compares with the other generative families."
      ],
      "prerequisites": [
        "autoencoders",
        "gaussian-mixture-models",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.16-RP2-variational-autoencoders.md",
      "code": "RP2",
      "number": "2.16"
    },
    {
      "id": "word-embeddings",
      "title": "Word Embeddings (RP3)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Turn the distributional hypothesis into a vector space, and understand why analogies come out linear.",
      "outcomes": [
        "State the distributional hypothesis and write the skip-gram objective.",
        "Explain negative sampling, compute its speedup, and say why the noise distribution is raised to the power $3/4$.",
        "Explain why skip-gram implicitly factorizes a shifted PMI matrix, and use that to derive linear analogy structure.",
        "Compare word2vec, GloVe, and fastText, and say what each adds.",
        "State the limits of one-vector-per-type embeddings and what replaced them."
      ],
      "prerequisites": [
        "logistic-regression",
        "vectors-norms-projection",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.17-RP3-word-embeddings.md",
      "code": "RP3",
      "number": "2.17"
    },
    {
      "id": "transfer-learning",
      "title": "Transfer Learning (RP4)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Reuse a model trained on someone else's data, and choose how much of it to move.",
      "outcomes": [
        "Explain why early layers transfer and late layers do not.",
        "Choose between linear probing, partial fine-tuning, full fine-tuning, and adapters for a given data budget.",
        "Explain discriminative learning rates and catastrophic forgetting, and name mitigations for each.",
        "Compute LoRA's parameter saving and state the assumption it rests on.",
        "Say when transfer fails and what to do instead."
      ],
      "prerequisites": [
        "autoencoders",
        "regularization",
        "learning-rate-schedules"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.18-RP4-transfer-learning.md",
      "code": "RP4",
      "number": "2.18"
    },
    {
      "id": "self-supervised-learning",
      "title": "Self-Supervised Learning (RP5)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Manufacture labels from the data's own structure, and evaluate the representations that result.",
      "outcomes": [
        "Explain what a pretext task is and state the criterion a good one must satisfy.",
        "Give three published pretext tasks and identify the shortcut that limits each.",
        "Explain why masked prediction became the dominant pretext task in both text and vision.",
        "Run and interpret linear, $k$-NN, and few-shot probes, and say what each does and does not prove.",
        "Diagnose a representation that scores well on one probe and badly on another."
      ],
      "prerequisites": [
        "autoencoders",
        "transfer-learning",
        "word-embeddings"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.19-RP5-self-supervised-learning.md",
      "code": "RP5",
      "number": "2.19"
    },
    {
      "id": "contrastive-learning",
      "title": "Contrastive Learning (RP6)",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Learn by comparison — InfoNCE, temperature, SimCLR, MoCo, and CLIP — and see why the augmentations are the real specification.",
      "outcomes": [
        "Write the InfoNCE objective and recognize it as cross-entropy over $K+1$ classes.",
        "State the mutual-information bound, and explain why the argument for more negatives is weaker than it appears.",
        "Explain what temperature controls, and derive why small $\\tau$ performs automatic hard-negative mining.",
        "Compare SimCLR and MoCo, and explain why MoCo's momentum encoder is the load-bearing part.",
        "Explain why crop-plus-colour-jitter is the critical augmentation pair, and how CLIP extends the objective across modalities."
      ],
      "prerequisites": [
        "self-supervised-learning",
        "logistic-regression",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.20-RP6-contrastive-learning.md",
      "code": "RP6",
      "number": "2.20"
    },
    {
      "id": "non-contrastive-methods",
      "title": "Non-Contrastive Methods (RP7)",
      "section": "round2",
      "level": "Core",
      "time": "1 week",
      "summary": "Learn representations with no negatives at all — BYOL, SimSiam, Barlow Twins, VICReg — and understand what stops them collapsing.",
      "outcomes": [
        "State why an agreement-only objective collapses, and identify the collapse solution.",
        "Describe BYOL and SimSiam and identify which components are load-bearing.",
        "Explain Barlow Twins' and VICReg's explicit anti-collapse terms.",
        "Describe SwAV's equipartition constraint and what Sinkhorn normalization enforces.",
        "Diagnose collapse from embedding statistics rather than from the loss."
      ],
      "prerequisites": [
        "contrastive-learning",
        "gaussian-mixture-models",
        "normalization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.21-RP7-non-contrastive-methods.md",
      "code": "RP7",
      "number": "2.21"
    },
    {
      "id": "tokenization",
      "title": "Tokenization (NL1)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Cut text into units a model can embed, and understand what that choice costs downstream.",
      "outcomes": [
        "Compare word, character, and subword tokenization by vocabulary size and out-of-vocabulary behaviour.",
        "Derive the BPE merge algorithm and run it by hand on a small corpus.",
        "Distinguish BPE, WordPiece, SentencePiece, and byte-level BPE by their merge criterion and input assumptions.",
        "Explain why tokenization makes non-English text more expensive and arithmetic harder.",
        "Diagnose model failures that trace to the tokenizer rather than to the model."
      ],
      "prerequisites": [
        "word-embeddings",
        "probability",
        "transformer-block"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.1-NL1-tokenization.md",
      "code": "NL1",
      "number": "3.1"
    },
    {
      "id": "language-modelling-and-decoding",
      "title": "Language Modelling and Decoding (NL2)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Define a distribution over sequences, measure it with perplexity, and turn it back into text.",
      "outcomes": [
        "Define a language model, derive perplexity, and relate it to cross-entropy.",
        "Explain why $n$-gram models need smoothing and derive add-$k$, backoff, and Kneser–Ney's insight.",
        "Compare greedy, beam, top-$k$, top-$p$, and temperature decoding, and say when each is right.",
        "Explain the beam-search curse and why the most probable text is not the best text.",
        "Compute BLEU and ROUGE by hand and state what each fails to measure."
      ],
      "prerequisites": [
        "tokenization",
        "probability",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.2-NL2-language-modelling-and-decoding.md",
      "code": "NL2",
      "number": "3.2"
    },
    {
      "id": "recurrent-neural-networks",
      "title": "Recurrent Neural Networks (NL3)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Process a sequence one step at a time, and prove exactly why the naive version cannot learn long-range structure.",
      "outcomes": [
        "Write the RNN recurrence and explain what weight sharing across time buys.",
        "Derive backpropagation through time and the product form of $\\partial h_t/\\partial h_k$.",
        "Prove the vanishing/exploding gradient result and compute the decay for a given spectral radius.",
        "Explain why exploding gradients are fixable and vanishing ones are not.",
        "Describe truncated BPTT, bidirectional, and stacked variants and their costs."
      ],
      "prerequisites": [
        "neural-networks",
        "normalization",
        "matrices-eigenvalues"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.3-NL3-recurrent-neural-networks.md",
      "code": "NL3",
      "number": "3.3"
    },
    {
      "id": "lstm-and-gru",
      "title": "LSTM and GRU (NL4)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Replace the multiplicative memory path with an additive, gated one — and see exactly how much gradient that saves.",
      "outcomes": [
        "Write the LSTM equations and say what each of the three gates controls.",
        "Derive $\\partial c_t/\\partial c_{t-1} = f_t$ and explain why that is the whole point.",
        "Explain why the forget-gate bias is initialized to 1 and what happens at 0.",
        "Write the GRU equations and state the expressiveness difference from the LSTM.",
        "Count the parameters of an RNN, GRU, and LSTM at the same width."
      ],
      "prerequisites": [
        "recurrent-neural-networks",
        "convolutional-neural-networks",
        "logistic-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.4-NL4-lstm-and-gru.md",
      "code": "NL4",
      "number": "3.4"
    },
    {
      "id": "sequence-to-sequence-attention",
      "title": "Sequence-to-Sequence and Attention (NL5)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Map one sequence to another, find the bottleneck that limits it, and watch attention remove it.",
      "outcomes": [
        "Describe the encoder–decoder architecture and identify its fixed-vector bottleneck.",
        "Write Bahdanau attention and compute a context vector by hand.",
        "Compare additive and dot-product scoring and say why transformers use the latter.",
        "Explain teacher forcing and exposure bias.",
        "Read an attention alignment plot, and state what it does and does not show."
      ],
      "prerequisites": [
        "lstm-and-gru",
        "attention-mechanisms",
        "language-modelling-and-decoding"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.5-NL5-sequence-to-sequence-attention.md",
      "code": "NL5",
      "number": "3.5"
    },
    {
      "id": "pretraining-objectives",
      "title": "Pretraining Objectives (NL6)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Understand what each pretraining objective makes a model become, and why decoder-only causal LM won.",
      "outcomes": [
        "Compare causal LM, masked LM, span corruption, and prefix LM by architecture, context, and capability.",
        "Explain BERT's 80/10/10 masking split, giving the reason for each fraction.",
        "Compute the signal density of each objective and explain the compute consequence.",
        "Explain span corruption and how the text-to-text framing unifies tasks.",
        "Choose an objective for a stated purpose and justify it."
      ],
      "prerequisites": [
        "language-modelling-and-decoding",
        "self-supervised-learning",
        "transformer-block"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.6-NL6-pretraining-objectives.md",
      "code": "NL6",
      "number": "3.6"
    },
    {
      "id": "fine-tuning-and-adaptation",
      "title": "Fine-Tuning and Adaptation (NL7)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Get a task out of a pretrained language model — by gradient step, by prompt, or by instruction.",
      "outcomes": [
        "Compare fine-tuning, prompting, and parameter-efficient adaptation by data budget and deployment cost.",
        "Explain in-context learning and state the evidence for the task-selection account.",
        "Explain why chain-of-thought prompting helps and why only for large models.",
        "Describe instruction tuning and preference optimization, and say what each adds.",
        "Choose an adaptation method for a stated situation and justify it."
      ],
      "prerequisites": [
        "pretraining-objectives",
        "transfer-learning",
        "language-modelling-and-decoding"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.7-NL7-fine-tuning-and-adaptation.md",
      "code": "NL7",
      "number": "3.7"
    },
    {
      "id": "scaling-laws",
      "title": "Scaling Laws (NL8)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Predict how loss falls with parameters, data, and compute — and allocate a budget accordingly.",
      "outcomes": [
        "State the power-law form of a scaling law and identify its irreducible term.",
        "Derive the Chinchilla compute-optimal allocation from $C \\approx 6ND$ and $D \\approx 20N$.",
        "Explain why deployed models are trained well past the compute-optimal point.",
        "Explain what \"emergent abilities\" means and why the claim is contested.",
        "Estimate the compute, parameters, and tokens for a given budget."
      ],
      "prerequisites": [
        "pretraining-objectives",
        "language-modelling-and-decoding",
        "transformer-block"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.8-NL8-scaling-laws.md",
      "code": "NL8",
      "number": "3.8"
    },
    {
      "id": "transformer-architecture-families",
      "title": "Transformer Architecture Families (TF3)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "How the block is actually assembled at scale — encoder or decoder, pre-norm, RMSNorm, gated activations, and where the parameters go.",
      "outcomes": [
        "Compare encoder-only, decoder-only, and encoder–decoder models and explain why decoder-only won.",
        "Give the gradient argument for pre-norm and explain why post-norm needs warmup.",
        "Explain what RMSNorm drops and why it costs nothing.",
        "Derive the $2/3$ rule for gated feed-forward widths.",
        "Count a transformer's parameters and derive the $6ND$ training-FLOP rule."
      ],
      "prerequisites": [
        "transformer-block",
        "pretraining-objectives",
        "normalization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.9-TF3-transformer-architecture-families.md",
      "code": "TF3",
      "number": "3.9"
    },
    {
      "id": "mixture-of-experts",
      "title": "Mixture of Experts (TF4)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Decouple parameter count from per-token compute by routing each token to a few of many feed-forward experts.",
      "outcomes": [
        "Write the MoE layer and explain how it decouples total parameters from per-token FLOPs.",
        "Explain router collapse and derive why the $f_iP_i$ auxiliary loss fixes it.",
        "Explain the capacity factor and what happens to dropped tokens.",
        "Compute the active and total parameter counts of an MoE model.",
        "Say when MoE is the right trade and when it is not."
      ],
      "prerequisites": [
        "transformer-architecture-families",
        "scaling-laws",
        "logistic-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.10-TF4-mixture-of-experts.md",
      "code": "TF4",
      "number": "3.10"
    },
    {
      "id": "kv-cache-and-attention-variants",
      "title": "KV Cache and Attention Variants (TF5)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Understand why serving is limited by cache memory rather than FLOPs, and how MQA, GQA, and MLA shrink it.",
      "outcomes": [
        "Derive the KV-cache size formula and compute it for a given model and batch.",
        "Distinguish prefill from decode and say which bottleneck each hits.",
        "Compare MHA, MQA, GQA, and MLA by cache size, quality, and what each shares.",
        "Explain why GQA saves cache but not FLOPs.",
        "Explain how PagedAttention recovers memory lost to fragmentation."
      ],
      "prerequisites": [
        "attention-mechanisms",
        "language-modelling-and-decoding",
        "transformer-architecture-families"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.11-TF5-kv-cache-and-attention-variants.md",
      "code": "TF5",
      "number": "3.11"
    },
    {
      "id": "flash-attention",
      "title": "FlashAttention (TF6)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Compute exact attention without ever materializing the $n\\times n$ matrix, by tiling around an online softmax.",
      "outcomes": [
        "Explain arithmetic intensity and why standard attention is memory-bound.",
        "Derive the online softmax update and prove it is exact.",
        "Describe FlashAttention's tiling and state its memory complexity.",
        "Explain why recomputation in the backward pass is nearly free here.",
        "Distinguish FlashAttention from approximate attention and say why the distinction matters."
      ],
      "prerequisites": [
        "attention-mechanisms",
        "programming-essentials",
        "transformer-block"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.12-TF6-flash-attention.md",
      "code": "TF6",
      "number": "3.12"
    },
    {
      "id": "rotary-and-positional-extrapolation",
      "title": "Rotary Embeddings and Positional Extrapolation (TF7)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Encode relative position inside the attention score, and extend a trained context window without retraining from scratch.",
      "outcomes": [
        "Derive RoPE's relative-position property from $R_a^\\top R_b = R_{b-a}$.",
        "Explain why a model trained at 4k fails at 8k, in terms of the position encoding.",
        "Compare relative position bias, ALiBi, and RoPE by extrapolation behaviour and cost.",
        "Derive position interpolation and NTK-aware scaling, and say what each preserves.",
        "Diagnose a long-context failure and choose the right extension method."
      ],
      "prerequisites": [
        "transformer-block",
        "attention-mechanisms",
        "vectors-norms-projection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.13-TF7-rotary-and-positional-extrapolation.md",
      "code": "TF7",
      "number": "3.13"
    },
    {
      "id": "sparse-and-long-context-attention",
      "title": "Sparse and Long-Context Attention (TF8)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Restrict which positions may attend to which, and understand attention sinks and what individual heads do.",
      "outcomes": [
        "Compare sliding-window, global-token, and dilated attention patterns by cost and receptive field.",
        "Compute the receptive field of stacked sliding-window layers.",
        "Explain attention sinks — why they exist, and the three consequences that follow.",
        "Describe StreamingLLM and say why naive cache eviction fails.",
        "Explain what induction heads do and why they matter for in-context learning."
      ],
      "prerequisites": [
        "flash-attention",
        "kv-cache-and-attention-variants",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.14-TF8-sparse-and-long-context-attention.md",
      "code": "TF8",
      "number": "3.14"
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
        "linear-regression"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.15-PS3-information-theory.md",
      "code": "PS3",
      "number": "3.15"
    },
    {
      "id": "generative-model-families",
      "title": "Generative Model Families (GM1)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Map the space of generative models by what each can do, and learn to evaluate them honestly.",
      "outcomes": [
        "State the three things a generative model might offer — sampling, density, latents — and say which families provide each.",
        "Explain autoregressive factorization, its exactness, and why sampling cost is fundamental.",
        "Explain why VAE samples are blurry, separating three distinct causes.",
        "Compute FID and state four of its known problems.",
        "State the generative trilemma and place each family in it."
      ],
      "prerequisites": [
        "variational-autoencoders",
        "language-modelling-and-decoding",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.16-GM1-generative-model-families.md",
      "code": "GM1",
      "number": "3.16"
    },
    {
      "id": "generative-adversarial-networks",
      "title": "Generative Adversarial Networks (GM2)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Train a generator against a discriminator, prove what the game optimizes, and understand why it is hard to stabilize.",
      "outcomes": [
        "Derive the optimal discriminator and show the generator minimizes Jensen–Shannon divergence.",
        "Explain the saturating-gradient problem and the non-saturating fix.",
        "Explain mode collapse from the structure of the objective, and name three mitigations.",
        "Explain why Wasserstein distance gives gradient where JSD does not, and how the Lipschitz constraint is enforced.",
        "Diagnose an unstable GAN run from its loss curves and samples."
      ],
      "prerequisites": [
        "generative-model-families",
        "information-theory",
        "stochastic-and-nonconvex-optimization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.17-GM2-generative-adversarial-networks.md",
      "code": "GM2",
      "number": "3.17"
    },
    {
      "id": "normalizing-flows",
      "title": "Normalizing Flows (GM3)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Build an exact density by pushing a simple distribution through an invertible map, and pay for it with architectural constraints.",
      "outcomes": [
        "State the change-of-variables formula and write the log-density of a composed flow.",
        "Explain why the Jacobian determinant is the binding constraint and what it costs in general.",
        "Derive the coupling layer and show its Jacobian is triangular.",
        "Compare MAF and IAF and explain why their asymmetry is unavoidable.",
        "Say what invertibility costs and why flows lost to diffusion on sample quality."
      ],
      "prerequisites": [
        "generative-model-families",
        "matrix-calculus",
        "probability"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.18-GM3-normalizing-flows.md",
      "code": "GM3",
      "number": "3.18"
    },
    {
      "id": "diffusion-models",
      "title": "Diffusion Models (GM4)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Derive the forward and reverse processes, the simplified loss, and the identity between noise prediction and score estimation.",
      "outcomes": [
        "Derive the closed form $q(x_t\\mid x_0)$ and explain why it makes training practical.",
        "Derive the reverse posterior $q(x_{t-1}\\mid x_t, x_0)$ and its noise-parameterized mean.",
        "Derive the simplified loss and explain why dropping the variational weighting improves samples.",
        "State Tweedie's formula and show that noise prediction is score estimation.",
        "Describe the SDE and probability-flow ODE views and what each buys."
      ],
      "prerequisites": [
        "generative-model-families",
        "autoencoders",
        "variational-autoencoders"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.19-GM4-diffusion-models.md",
      "code": "GM4",
      "number": "3.19"
    },
    {
      "id": "diffusion-sampling-and-guidance",
      "title": "Diffusion Sampling and Guidance (GM5)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Get a good sample in 20 steps instead of 1000, steer it with a prompt, and run the whole process in a latent space.",
      "outcomes": [
        "Explain DDIM's deterministic reverse step and why it permits skipping timesteps.",
        "Derive classifier-free guidance from Bayes' rule and read the guidance weight.",
        "Explain why the cosine schedule beats the linear one, and what zero-terminal-SNR fixes.",
        "Describe latent diffusion and compute its saving.",
        "Choose a sampler and guidance weight for a stated requirement."
      ],
      "prerequisites": [
        "diffusion-models",
        "information-theory",
        "variational-autoencoders"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.20-GM5-diffusion-sampling-and-guidance.md",
      "code": "GM5",
      "number": "3.20"
    },
    {
      "id": "vision-transformers",
      "title": "Vision Transformers (CV5)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Apply a transformer to image patches, and understand exactly what removing the convolutional prior costs.",
      "outcomes": [
        "Describe the ViT pipeline and compute the sequence length and patch-embedding size for a given resolution.",
        "State the two inductive biases a CNN has and a ViT does not.",
        "Explain the data-scale crossover and cite the evidence for it.",
        "Read an attention-distance plot and say what it shows about learned locality.",
        "Compute ViT's cost and explain why it is quartic in resolution."
      ],
      "prerequisites": [
        "attention-mechanisms",
        "transformer-block",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.21-CV5-vision-transformers.md",
      "code": "CV5",
      "number": "3.21"
    },
    {
      "id": "hierarchical-vision-architectures",
      "title": "Hierarchical Vision Architectures (CV6)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Put the convolutional prior back into a transformer — windows, shifts, and a resolution pyramid — and learn what ConvNeXt proved about the comparison.",
      "outcomes": [
        "Derive window attention's cost and compute the saving against global attention.",
        "Explain why windows must be shifted, and how cyclic shifting keeps the computation regular.",
        "Explain patch merging and why detection and segmentation need multi-scale features.",
        "State what ConvNeXt changed and what its result means for architecture comparisons.",
        "Derive EfficientNet's compound-scaling constraint and explain why balance matters."
      ],
      "prerequisites": [
        "vision-transformers",
        "convolutional-neural-networks",
        "semantic-segmentation"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.22-CV6-hierarchical-vision-architectures.md",
      "code": "CV6",
      "number": "3.22"
    },
    {
      "id": "self-supervised-vision",
      "title": "Self-Supervised Vision (CV7)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Pretrain a vision encoder with no labels — masked reconstruction, self-distillation — and know which produces which kind of features.",
      "outcomes": [
        "Describe MAE and explain each of its three design choices.",
        "Explain why images need a 75% mask ratio where text needs 15%.",
        "Describe DINO's self-distillation and its two anti-collapse mechanisms.",
        "Explain why MAE gives strong fine-tuning and DINO strong frozen features.",
        "Choose a self-supervised method for a stated downstream use."
      ],
      "prerequisites": [
        "autoencoders",
        "non-contrastive-methods",
        "vision-transformers"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.23-CV7-self-supervised-vision.md",
      "code": "CV7",
      "number": "3.23"
    },
    {
      "id": "physics-informed-neural-networks",
      "title": "Physics-Informed Neural Networks (XT1)",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Put a differential equation in the loss function and let autograd enforce it.",
      "outcomes": [
        "Write a PDE as a residual and turn it into a loss term.",
        "Explain why automatic differentiation makes PINNs possible, and how it differs from finite differences on a mesh.",
        "Assemble the composite loss (PDE, boundary, initial, data) and explain why weighting it is the central difficulty.",
        "Derive the gradient-pathology failure mode and describe the standard fixes.",
        "Explain spectral bias and why PINNs struggle with high-frequency solutions.",
        "Compare PINNs with classical solvers and say honestly when each is appropriate.",
        "Explain inverse problems and why PINNs are genuinely strong there.",
        "Say when a single-instance PINN is the wrong tool and an operator is needed."
      ],
      "prerequisites": [
        "matrix-calculus",
        "pytorch-essentials",
        "optimizers",
        "convex-optimization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.24-XT1-physics-informed-neural-networks.md",
      "code": "XT1",
      "number": "3.24"
    },
    {
      "id": "neural-operators",
      "title": "Neural Operators (XT2)",
      "section": "camp",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Learn the solution operator of a PDE family rather than one solution, and amortize a solver's cost across many problem instances.",
      "outcomes": [
        "State what an operator learning problem is and how it differs from a PINN's.",
        "Describe DeepONet's branch–trunk decomposition and the theorem behind it.",
        "Describe the Fourier Neural Operator and explain what mode truncation buys.",
        "Explain discretization invariance and why it does not follow for an ordinary network.",
        "Decide when the training-data cost of an operator is repaid."
      ],
      "prerequisites": [
        "physics-informed-neural-networks",
        "matrix-calculus",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.25-XT2-neural-operators.md",
      "code": "XT2",
      "number": "3.25"
    },
    {
      "id": "pac-learning-and-vc-dimension",
      "title": "PAC Learning and VC Dimension (PS4)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "State what a generalization guarantee is, and measure a hypothesis class's capacity by the behaviours it can produce.",
      "outcomes": [
        "State the PAC learning framework and interpret a generalization bound.",
        "Derive Hoeffding's bound and apply the union bound to a finite hypothesis class.",
        "Define VC dimension, compute it for standard classes, and state the VC generalization bound.",
        "State the Sauer–Shelah lemma and explain the polynomial phase transition it describes.",
        "Prove the no-free-lunch theorem and say what it does and does not rule out."
      ],
      "prerequisites": [
        "probability",
        "statistics-sampling",
        "bias-variance-and-model-selection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.1-PS4-pac-learning-and-vc-dimension.md",
      "code": "PS4",
      "number": "4.1"
    },
    {
      "id": "rademacher-complexity-and-generalization",
      "title": "Rademacher Complexity and Modern Generalization (PS5)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Measure capacity on the data you actually have, and understand why every classical bound is vacuous for deep networks.",
      "outcomes": [
        "Define Rademacher complexity and explain why it is data-dependent and often tighter than VC.",
        "Derive a margin bound and explain why margins matter more than parameter counts.",
        "Describe the random-label experiment and state precisely which bounds it invalidates.",
        "Explain double descent in terms of which interpolating solution the optimizer selects.",
        "Describe PAC-Bayes, implicit regularization, and compression bounds, and say what each measures."
      ],
      "prerequisites": [
        "pac-learning-and-vc-dimension",
        "support-vector-machines",
        "stochastic-and-nonconvex-optimization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.2-PS5-rademacher-complexity-and-generalization.md",
      "code": "PS5",
      "number": "4.2"
    },
    {
      "id": "markov-decision-processes",
      "title": "Markov Decision Processes (RF1)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Formalize sequential decision-making, and prove that iterating Bellman's equation converges to the optimal values.",
      "outcomes": [
        "State the components of an MDP and explain what the Markov property buys.",
        "Explain the role of the discount factor and compute the effective horizon.",
        "Write the Bellman expectation and optimality equations for $V$ and $Q$.",
        "Prove that the Bellman optimality operator is a $\\gamma$-contraction and derive the convergence rate.",
        "Compare value iteration and policy iteration and say when each is preferable."
      ],
      "prerequisites": [
        "probability",
        "convex-optimization",
        "matrices-eigenvalues"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.3-RF1-markov-decision-processes.md",
      "code": "RF1",
      "number": "4.3"
    },
    {
      "id": "temporal-difference-learning",
      "title": "Temporal-Difference Learning (RF2)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Estimate values from experience alone, by updating a guess toward a better guess.",
      "outcomes": [
        "Compare Monte Carlo and TD(0) on bias, variance, and what each requires.",
        "Write the TD error and explain what bootstrapping costs and buys.",
        "Distinguish SARSA from Q-learning and predict their behaviour on the cliff.",
        "Explain why off-policy learning enables replay buffers.",
        "Explain maximization bias, quantify it, and describe double Q-learning's fix."
      ],
      "prerequisites": [
        "markov-decision-processes",
        "bias-variance-and-model-selection",
        "stochastic-and-nonconvex-optimization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.4-RF2-temporal-difference-learning.md",
      "code": "RF2",
      "number": "4.4"
    },
    {
      "id": "deep-q-networks",
      "title": "Deep Q-Networks (RF3)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Replace the Q-table with a network, and fix the three things that immediately break.",
      "outcomes": [
        "Name the three problems that arise when Q-learning meets function approximation, and DQN's fix for each.",
        "Explain why a replay buffer requires off-policy learning.",
        "Explain the role of the target network and the effect of its update period.",
        "State the deadly triad and say which pairs are safe.",
        "Describe the Rainbow refinements and what each contributes."
      ],
      "prerequisites": [
        "temporal-difference-learning",
        "convolutional-neural-networks",
        "regularization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.5-RF3-deep-q-networks.md",
      "code": "RF3",
      "number": "4.5"
    },
    {
      "id": "policy-gradient-methods",
      "title": "Policy Gradient Methods (RF4)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Optimize a policy directly, control the variance with a baseline, and constrain the step with a clip.",
      "outcomes": [
        "Prove the policy gradient theorem and explain why the dynamics drop out.",
        "Prove that a state-dependent baseline leaves the gradient unbiased, and quantify its variance reduction.",
        "Describe actor–critic and generalized advantage estimation.",
        "Write PPO's clipped objective and explain what the `min` does that the clip alone does not.",
        "Choose between value-based and policy-gradient methods for a given problem."
      ],
      "prerequisites": [
        "markov-decision-processes",
        "deep-q-networks",
        "stochastic-and-nonconvex-optimization"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.6-RF4-policy-gradient-methods.md",
      "code": "RF4",
      "number": "4.6"
    },
    {
      "id": "rlhf-and-preference-optimization",
      "title": "RLHF and Preference Optimization (RF5)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Align a language model with human preference — by reward modelling and PPO, or by the classification loss that replaces them.",
      "outcomes": [
        "Describe the three-stage RLHF pipeline and say what each stage contributes.",
        "Explain the Bradley–Terry model and why preferences are collected as comparisons.",
        "Explain why the KL penalty is not optional and what reward hacking looks like.",
        "Derive DPO from the KL-constrained objective and show why the partition function cancels.",
        "Choose between RLHF and DPO for a given situation."
      ],
      "prerequisites": [
        "policy-gradient-methods",
        "fine-tuning-and-adaptation",
        "information-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.7-RF5-rlhf-and-preference-optimization.md",
      "code": "RF5",
      "number": "4.7"
    },
    {
      "id": "linear-attention",
      "title": "Linear Attention (TF9)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Reassociate the attention product to make it linear in sequence length, and prove why that must be an approximation.",
      "outcomes": [
        "Derive linear attention by reassociating $\\phi(Q)(\\phi(K)^\\top V)$ and state its cost.",
        "Explain why causal linear attention is a recurrence with a fixed-size state.",
        "Prove that the exponential kernel has no finite-dimensional feature map.",
        "Explain Performer's positive random features and why trigonometric ones fail.",
        "Say what linear attention gives up, and on which tasks that matters."
      ],
      "prerequisites": [
        "attention-mechanisms",
        "kernel-methods",
        "flash-attention"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.8-TF9-linear-attention.md",
      "code": "TF9",
      "number": "4.8"
    },
    {
      "id": "low-rank-attention",
      "title": "Low-Rank and Hashing Attention (TF10)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Approximate the attention matrix by projection, landmarks, or hashing — and understand why the Long Range Arena found most of it did not work.",
      "outcomes": [
        "Describe Linformer's sequence-dimension projection and state its two fatal restrictions.",
        "Describe the Nyström approximation and explain what landmarks buy over a learned projection.",
        "Explain Reformer's LSH bucketing and what it assumes about the softmax.",
        "State the Long Range Arena findings and explain why FlashAttention invalidated most of the field's baselines.",
        "Evaluate a claimed efficient-attention method critically."
      ],
      "prerequisites": [
        "linear-attention",
        "singular-value-decomposition",
        "flash-attention"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.9-TF10-low-rank-attention.md",
      "code": "TF10",
      "number": "4.9"
    },
    {
      "id": "state-space-models",
      "title": "State-Space Models (XT3)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Get an RNN's inference cost and a transformer's training parallelism at once, by writing a linear recurrence as a convolution.",
      "outcomes": [
        "Write a discretized state-space model and derive its convolutional form.",
        "Explain why the dual view resolves the RNN's parallelism problem.",
        "Explain what HiPPO contributes and why a random $A$ fails.",
        "Explain Mamba's selectivity, what it costs, and how the parallel scan recovers it.",
        "Say where SSMs beat transformers and where they do not."
      ],
      "prerequisites": [
        "recurrent-neural-networks",
        "linear-attention",
        "flash-attention"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.10-XT3-state-space-models.md",
      "code": "XT3",
      "number": "4.10"
    },
    {
      "id": "multimodal-alignment",
      "title": "Multimodal Alignment (RP8)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Put images and text in one embedding space — and understand exactly what a dot product between two summaries can and cannot express.",
      "outcomes": [
        "Distinguish alignment, fusion, and translation, and say which architecture each needs.",
        "Compare early, late, and cross-attention fusion by cost and expressiveness.",
        "Explain the dual-encoder / cross-encoder trade and design a retrieval cascade.",
        "Derive CLIP's symmetric objective and explain SigLIP's change.",
        "Explain the binding problem and trace CLIP's Winoground failure to its objective."
      ],
      "prerequisites": [
        "contrastive-learning",
        "vision-transformers",
        "attention-mechanisms"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.11-RP8-multimodal-alignment.md",
      "code": "RP8",
      "number": "4.11"
    },
    {
      "id": "vision-language-models",
      "title": "Vision–Language Models (RP9)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Connect a frozen vision encoder to a frozen language model with a small trained adapter, and diagnose the failures that follow.",
      "outcomes": [
        "Explain the freeze-both-train-the-connector pattern and why it works.",
        "Compare linear, Q-Former, and gated cross-attention connectors by cost and expressiveness.",
        "Explain Flamingo's zero-initialized gate and the problem it solves.",
        "Explain how high resolution is handled and what it costs in context.",
        "Detect modality collapse with the ablation test and measure object hallucination."
      ],
      "prerequisites": [
        "multimodal-alignment",
        "transfer-learning",
        "fine-tuning-and-adaptation",
        "diffusion-models"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.12-RP9-vision-language-models.md",
      "code": "RP9",
      "number": "4.12"
    },
    {
      "id": "message-passing-neural-networks",
      "title": "Message-Passing Neural Networks (XT4)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Learn on graphs by aggregating from neighbours — GCN, GraphSAGE, GAT, GIN — and handle the graphs that are too big to fit.",
      "outcomes": [
        "Write the message-passing framework and express GCN, GraphSAGE, GAT, and GIN as instances of it.",
        "Explain why permutation invariance forces a multiset aggregator.",
        "Distinguish transductive from inductive learning and design a valid evaluation split.",
        "Measure homophily and say when a GNN will lose to an MLP.",
        "Explain the neighbour explosion and choose a sampling strategy."
      ],
      "prerequisites": [
        "convolutional-neural-networks",
        "attention-mechanisms",
        "bias-variance-and-model-selection"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.13-XT4-message-passing-neural-networks.md",
      "code": "XT4",
      "number": "4.13"
    },
    {
      "id": "spectral-graph-networks",
      "title": "Spectral Graph Networks (XT5)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1 week",
      "summary": "Define a Fourier transform on a graph, filter in that basis, and derive the GCN layer as the first-order localized case.",
      "outcomes": [
        "Define the graph Laplacian and explain why its eigenvectors are a Fourier basis.",
        "Write spectral convolution and state the two problems with computing it exactly.",
        "Derive ChebNet's polynomial approximation and explain why it is $K$-localized.",
        "Derive the GCN layer from ChebNet, justifying every step including the renormalization trick.",
        "Use Laplacian eigenvectors as positional encodings and say what they add."
      ],
      "prerequisites": [
        "matrices-eigenvalues",
        "singular-value-decomposition",
        "message-passing-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.14-XT5-spectral-graph-networks.md",
      "code": "XT5",
      "number": "4.14"
    },
    {
      "id": "gnn-expressive-power-and-limits",
      "title": "Expressive Power and the Limits of GNNs (XT6)",
      "section": "advanced",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "The Weisfeiler–Lehman bound, over-smoothing, and over-squashing — three theorems about what message passing cannot do.",
      "outcomes": [
        "Prove that message-passing GNNs are at most as expressive as the 1-WL test.",
        "Construct graphs no MPNN can distinguish and explain why it matters for molecules.",
        "Explain why sum aggregation is more expressive than mean or max, with explicit failure cases.",
        "Prove why over-smoothing happens and describe the fixes.",
        "Explain over-squashing, distinguish it from over-smoothing, and give the remedies."
      ],
      "prerequisites": [
        "message-passing-neural-networks",
        "spectral-graph-networks",
        "neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.15-XT6-gnn-expressive-power-and-limits.md",
      "code": "XT6",
      "number": "4.15"
    }
  ];

  window.USAAIO_CONTENT = { modules };
})();
