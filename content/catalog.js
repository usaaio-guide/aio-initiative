(function () {
  const modules = [
    {
      "id": "programming-essentials",
      "title": "Programming Essentials — Python, NumPy, broadcasting, vectorization",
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
      "id": "pandas-data-cleaning-storing",
      "title": "Pandas — Data Cleaning and Storing",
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
      "file": "content/1_Round_1/1.2-PY2-pandas-data-cleaning-storing.md",
      "code": "PY2",
      "number": "1.2"
    },
    {
      "id": "plotting-matplotlib-seaborn",
      "title": "Plotting — Matplotlib and Seaborn",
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
      "file": "content/1_Round_1/1.3-PY3-plotting-matplotlib-seaborn.md",
      "code": "PY3",
      "number": "1.3"
    },
    {
      "id": "colab-markdown-notebooks",
      "title": "Colab, Markdown, and Notebooks",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Work fluently in Colab and the rest of the scientific-Python stack.",
      "outcomes": [
        "Write a Colab notebook whose cells run top-to-bottom on a fresh kernel and whose Markdown carries readable LaTeX.",
        "Distinguish `loc`, `iloc`, and boolean masking, and explain when chained indexing silently fails.",
        "Express a split-apply-combine computation as a single `groupby`, and say what the index looks like afterwards.",
        "Reshape between long and wide form with `melt` / `pivot`, and state when each is the right shape for plotting.",
        "Diagnose a dataset: missingness pattern, cardinality, skew, outliers, and target leakage, before fitting anything.",
        "Produce a labelled, readable matplotlib figure without relying on notebook defaults.",
        "Explain the scikit-learn estimator contract (`fit` / `transform` / `predict`) and why `fit` must never see the test set.",
        "Predict the shape of any NumPy broadcast, or say precisely why it fails.",
        "Rewrite an explicit Python loop over array elements as a single vectorized expression.",
        "Explain the difference between a *view* and a *copy*, and predict when an operation silently aliases memory."
      ],
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.4-PY4-colab-markdown-notebooks.md",
      "code": "PY4",
      "number": "1.4"
    },
    {
      "id": "scikit-learn-api-ml-pipelines",
      "title": "Scikit-Learn API and ML Pipelines",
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
        "pandas-data-cleaning-storing"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.5-PY5-scikit-learn-api-ml-pipelines.md",
      "code": "PY5",
      "number": "1.5"
    },
    {
      "id": "pytorch-essentials",
      "title": "PyTorch Essentials — Tensors, Autograd, Custom Modules, and Training Loops",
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
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.6-PY6-pytorch-essentials.md",
      "code": "PY6",
      "number": "1.6"
    },
    {
      "id": "linear-algebra-i-vectors-matrices-systems-transformations",
      "title": "Linear Algebra I — Vectors, Matrices, Systems, and Transformations",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Measure length, angle, and similarity between vectors, and decompose one vector along another.",
      "outcomes": [
        "Compute dot products, norms, and distances by hand, and state what each measures geometrically.",
        "Prove the Cauchy–Schwarz inequality and use it to bound cosine similarity.",
        "Derive the orthogonal projection of a vector onto a line and show the residual is perpendicular.",
        "Expand $\\lVert x-y\\rVert^2$ into dot products and use the result to compute all pairwise distances without a loop.",
        "State when two vectors are orthogonal, and use the Pythagorean split $\\lVert x\\rVert^2 = \\lVert \\text{proj}\\rVert^2 + \\lVert \\text{residual}\\rVert^2$.",
        "Explain why matrix multiplication is defined as it is, by deriving it from function composition.",
        "Read a matrix as a linear map, and identify the geometric action of a rotation, scaling, shear, or projection matrix from its entries.",
        "Find eigenvalues via the characteristic polynomial and eigenvectors by solving $(A - \\lambda I)v = 0$.",
        "Diagonalize a symmetric matrix and state the spectral theorem precisely.",
        "Connect $\\det A$ and $\\operatorname{tr} A$ to the eigenvalues, and use both as checks on hand computation."
      ],
      "prerequisites": [
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.7-MA1-linear-algebra-i-vectors-matrices-systems-transformations.md",
      "code": "MA1",
      "number": "1.7"
    },
    {
      "id": "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
      "title": "Linear Algebra II — Eigenvalues, Eigenvectors, and Spectral Theory",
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
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.8-MA2-linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory.md",
      "code": "MA2",
      "number": "1.8"
    },
    {
      "id": "calculus-gradients",
      "title": "Calculus and Gradients — Multivariable Calculus, Gradients, and Jacobians",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
      "summary": "Differentiate the functions models are built from, and prove why walking against the gradient is the fastest way down.",
      "outcomes": [
        "Differentiate the standard activation functions and express each derivative in terms of the function's own output.",
        "State the multivariable chain rule in both index and matrix form, and apply it through a composition of maps.",
        "Prove that the negative gradient is the steepest-descent direction among all unit directions.",
        "Compute Jacobians and Hessians, and predict their shapes from the shapes of the inputs and outputs.",
        "Classify a stationary point as a minimum, maximum, or saddle from the eigenvalues of the Hessian.",
        "Derive $\\nabla_w \\lVert y - Xw\\rVert^2$ and $\\nabla_w \\,\\text{(logistic NLL)}$ from first principles.",
        "Derive the four backpropagation equations for an MLP and explain where each transpose comes from.",
        "Verify any gradient numerically with central differences and know the right step size to use.",
        "Apply the core identities $\\nabla_x(a^\\top x)$, $\\nabla_x(x^\\top A x)$, and $\\nabla_A \\operatorname{tr}(A^\\top B)$ without re-deriving them.",
        "Use shape checking to place every transpose correctly and to catch a wrong gradient before running it."
      ],
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.9-MA3-calculus-gradients.md",
      "code": "MA3",
      "number": "1.9"
    },
    {
      "id": "probability-foundations",
      "title": "Probability Foundations — Axioms, Bayes' Theorem, and Random Variables",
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
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.10-PS1-probability-foundations.md",
      "code": "PS1",
      "number": "1.10"
    },
    {
      "id": "expectations-multivariate-distributions",
      "title": "Expectations and Multivariate Distributions — Covariance, Joint, and Marginal Distributions",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Reason about uncertainty — the language of ML objectives.",
      "outcomes": [
        "State the Kolmogorov axioms and derive inclusion–exclusion and the complement rule from them.",
        "Apply the law of total probability and Bayes' theorem, and explain the base-rate fallacy with a worked population count.",
        "Distinguish independence from conditional independence and give a counterexample in each direction.",
        "Compute expectation and variance, and prove $\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2$ and $\\operatorname{Var}(aX+b) = a^2\\operatorname{Var}(X)$.",
        "Derive $\\operatorname{Var}(\\bar X) = \\sigma^2/n$ and say exactly where independence is used.",
        "Compute covariance and correlation, and give a variable pair with zero correlation but total dependence.",
        "Recognise the Bernoulli, binomial, Gaussian, and categorical distributions and know which loss each induces.",
        "Distinguish an estimator from an estimate, and evaluate an estimator by its bias, variance, and mean squared error.",
        "Prove that the sample mean is unbiased and that the maximum-likelihood variance is biased by a factor $(n-1)/n$.",
        "Explain Bessel's correction as a degrees-of-freedom argument, not a fudge factor."
      ],
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "probability-foundations",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.11-PS2-expectations-multivariate-distributions.md",
      "code": "PS2",
      "number": "1.11"
    },
    {
      "id": "statistics-hypothesis-testing",
      "title": "Statistics and Hypothesis Testing — Sampling Distributions, Estimators, Confidence Intervals, and Tests",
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
        "probability-foundations",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.12-PS3-statistics-hypothesis-testing.md",
      "code": "PS3",
      "number": "1.12"
    },
    {
      "id": "data-processing-features",
      "title": "Data Processing and Features — Encoding, Scaling, Splits, and Feature Engineering",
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
        "pandas-data-cleaning-storing",
        "probability-foundations",
        "statistics-hypothesis-testing"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.13-ML1-data-processing-features.md",
      "code": "ML1",
      "number": "1.13"
    },
    {
      "id": "supervised-learning-foundations",
      "title": "Supervised Learning Foundations — Linear Models, Logistic Models, kNN, and Generalization",
      "section": "round1",
      "level": "Core",
      "time": "2 weeks",
      "summary": "State the supervised learning problem precisely, then solve it in closed form for the model everything else is measured against.",
      "outcomes": [
        "State the supervised learning problem formally: hypothesis class, loss, risk, empirical risk.",
        "Derive the normal equations and prove the hat matrix is an orthogonal projection.",
        "Say exactly when the solution is unique, and describe the solution set when it is not.",
        "Derive $\\operatorname{Cov}(\\hat w) = \\sigma^2(X^\\top X)^{-1}$ and explain what collinearity does to it.",
        "Interpret a fitted coefficient, and state what $R^2$ does and does not tell you about a fit.",
        "Show that logistic regression makes the log-odds linear, and interpret a coefficient as an odds ratio.",
        "Derive the logistic gradient and Hessian, and prove the loss is convex.",
        "Explain why separable data has no maximum-likelihood solution and what regularization does about it.",
        "Implement the loss and the sigmoid in a numerically stable way.",
        "Extend the model to $C$ classes with softmax and state the resulting gradient."
      ],
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "data-processing-features",
        "probability-foundations",
        "statistics-hypothesis-testing"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.14-ML2-supervised-learning-foundations.md",
      "code": "ML2",
      "number": "1.14"
    },
    {
      "id": "kernel-methods-svms",
      "title": "Kernel Methods and SVMs",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Find the widest separating margin, and read the dual that says only a handful of points define it.",
      "outcomes": [
        "Derive the hard-margin SVM from the geometric margin, and explain why maximizing the margin is minimizing $\\lVert w\\rVert$.",
        "State the dual problem and identify the support vectors from the KKT conditions.",
        "Explain the soft-margin formulation, say what $C$ trades off, and identify which points can be support vectors.",
        "Show that the soft-margin SVM is $\\ell_2$-regularized hinge loss, and compare it with regularized logistic regression.",
        "Explain why an SVM requires feature scaling when a decision tree does not.",
        "State the kernel trick and explain why it needs the algorithm to touch the data only through inner products.",
        "Exhibit the explicit feature map of the polynomial kernel and explain why the RBF kernel has no finite one.",
        "Define a valid (positive semidefinite) kernel and verify Mercer's condition, including via the closure properties.",
        "Explain what $\\gamma$ controls in the RBF kernel and how it interacts with $C$.",
        "Say when a kernel method is the right choice and when its $O(n^2)$ cost rules it out."
      ],
      "prerequisites": [
        "supervised-learning-foundations",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.15-ML3-kernel-methods-svms.md",
      "code": "ML3",
      "number": "1.15"
    },
    {
      "id": "tree-based-models-ensembles",
      "title": "Tree-Based Models and Ensembles",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Split the feature space into boxes by greedily reducing impurity, and understand exactly how a single tree overfits.",
      "outcomes": [
        "Compute entropy, Gini impurity, and information gain for a split by hand.",
        "Prove that information gain is never negative, and say when it is zero.",
        "Explain the high-cardinality trap in information gain and how gain ratio corrects it.",
        "Explain why an unpruned tree has zero training error, and describe pre- and post-pruning.",
        "Say why trees need no feature scaling and why impurity-based feature importances are biased.",
        "Derive the variance of an average of $B$ correlated predictors and explain why decorrelation beats adding trees.",
        "Explain what random forests do beyond bagging, and where out-of-bag error comes from.",
        "Derive one round of gradient boosting as a functional gradient step, and specialize it to squared and log loss.",
        "State the XGBoost second-order leaf value and gain formulas and say why they make split search fast.",
        "Choose between a random forest and gradient boosting for a given problem and justify the choice."
      ],
      "prerequisites": [
        "supervised-learning-foundations",
        "probability-foundations",
        "data-processing-features"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.16-ML4-tree-based-models-ensembles.md",
      "code": "ML4",
      "number": "1.16"
    },
    {
      "id": "clustering",
      "title": "Clustering — k-Means, Hierarchical, Spectral, and Evaluation",
      "section": "round1",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Minimize within-cluster squared distance by alternating assignment and averaging, and judge the result without labels.",
      "outcomes": [
        "State the k-means objective and prove that Lloyd's algorithm decreases it monotonically and terminates.",
        "Explain why k-means finds only local optima, and how k-means++ bounds the damage.",
        "Compute a silhouette score by hand and explain why the elbow method is unreliable.",
        "Name the shape assumption k-means encodes and predict the data on which it fails.",
        "Evaluate a clustering against known labels with a permutation-invariant index.",
        "Describe agglomerative clustering and read a dendrogram, including what merge heights mean.",
        "Compare single, complete, average, and Ward linkage and predict the shape of the clusters each produces.",
        "Derive Ward's closed-form merge cost and explain the size prefactor.",
        "Explain single-linkage chaining, both as a failure and as a feature.",
        "State the time and memory cost, and say at what data size the method stops being practical."
      ],
      "prerequisites": [
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "data-processing-features",
        "supervised-learning-foundations",
        "probability-foundations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.17-ML5-clustering.md",
      "code": "ML5",
      "number": "1.17"
    },
    {
      "id": "neural-networks-perceptrons-mlps-activations",
      "title": "Neural Networks — Perceptrons, MLPs, and Activations",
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
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "probability-foundations",
        "supervised-learning-foundations"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.18-DL1-neural-networks-perceptrons-mlps-activations.md",
      "code": "DL1",
      "number": "1.18"
    },
    {
      "id": "neural-network-regularization-dropout-batchnorm",
      "title": "Neural Networks — Regularization, Dropout, and Batchnorm",
      "section": "round1",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Stop a network from memorizing its training set, and recognize overfitting from the curves before it costs you a run.",
      "outcomes": [
        "Prove that $\\ell_2$ regularization shrinks parameters geometrically, and distinguish it from decoupled weight decay.",
        "Explain why $\\ell_1$ produces sparse solutions and $\\ell_2$ does not.",
        "Derive the inverted-dropout scaling and state what dropout does at test time.",
        "Use early stopping correctly, and explain in what sense it is a regularizer.",
        "Read a train/validation curve, identify overfitting, and rank the available fixes.",
        "Write the batch-norm forward pass and explain the train/eval asymmetry.",
        "Derive the batch-norm backward pass, including why two correction terms appear.",
        "Choose between batch, layer, group, and RMS normalization for a given architecture and justify it from how each computes its statistics.",
        "Explain gradient clipping and why the norm must be global rather than per-tensor.",
        "Read a training curve for instability and name the cause."
      ],
      "prerequisites": [
        "supervised-learning-foundations",
        "neural-networks-perceptrons-mlps-activations",
        "statistics-hypothesis-testing"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.19-DL2-neural-network-regularization-dropout-batchnorm.md",
      "code": "DL2",
      "number": "1.19"
    },
    {
      "id": "model-training",
      "title": "Model Training — Train/Test Splits, Cross Validation, Overfitting, and Underfitting",
      "section": "round1",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Decompose expected prediction error into bias, variance, and noise, then use cross-validation to choose a model honestly.",
      "outcomes": [
        "Derive the bias–variance decomposition of expected squared prediction error, including why the cross terms vanish.",
        "Diagnose whether a model is bias-limited or variance-limited from its training and validation curves.",
        "Design a $K$-fold cross-validation scheme and explain why LOOCV is not automatically the best choice.",
        "Explain why every preprocessing step must be fitted inside the cross-validation loop rather than before it.",
        "Use nested cross-validation when you both tune hyperparameters and report a performance estimate.",
        "Explain why the learning rate should not be constant, in terms of early progress versus final settling.",
        "Write down step decay, cosine annealing, and one-cycle, and say when each is appropriate.",
        "Give the two reasons warmup is necessary and predict when it can be skipped.",
        "Run an LR range test and read a usable learning rate off the loss curve.",
        "State the linear scaling rule, explain the argument behind it, and say where it breaks down."
      ],
      "prerequisites": [
        "supervised-learning-foundations",
        "probability-foundations",
        "statistics-hypothesis-testing",
        "data-processing-features",
        "neural-networks-perceptrons-mlps-activations"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.20-DL3-model-training.md",
      "code": "DL3",
      "number": "1.20"
    },
    {
      "id": "optimization-adam-sgd",
      "title": "Optimization — Adam and SGD",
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
        "neural-networks-perceptrons-mlps-activations",
        "probability-foundations",
        "model-training"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.21-DL4-optimization-adam-sgd.md",
      "code": "DL4",
      "number": "1.21"
    },
    {
      "id": "convolutional-neural-networks",
      "title": "Convolutional Neural Networks — Convolution, Padding/Stride, Pooling, and Transfer",
      "section": "round1",
      "level": "Core",
      "time": "1 week",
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
        "neural-networks-perceptrons-mlps-activations",
        "optimization-adam-sgd",
        "programming-essentials",
        "pytorch-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/1_Round_1/1.22-CV1-convolutional-neural-networks.md",
      "code": "CV1",
      "number": "1.22"
    },
    {
      "id": "backpropagation-mechanics",
      "title": "Backpropagation Mechanics — Computational Graphs and Manual Backprop Derivations",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Differentiate vector and matrix expressions, and derive backpropagation rather than memorizing it.",
      "outcomes": [
        "Derive $\\nabla_w \\lVert y - Xw\\rVert^2$ and $\\nabla_w \\,\\text{(logistic NLL)}$ from first principles.",
        "Derive the four backpropagation equations for an MLP and explain where each transpose comes from.",
        "Verify any gradient numerically with central differences and know the right step size to use.",
        "Apply the core identities $\\nabla_x(a^\\top x)$, $\\nabla_x(x^\\top A x)$, and $\\nabla_A \\operatorname{tr}(A^\\top B)$ without re-deriving them.",
        "Use shape checking to place every transpose correctly and to catch a wrong gradient before running it.",
        "Write the forward pass of an MLP in matrix form and state every shape.",
        "Explain why nonlinearity is essential, by proving that stacked linear layers collapse.",
        "Derive the four backpropagation equations from the chain rule.",
        "Compare activation functions and diagnose vanishing gradients and dying ReLU.",
        "Derive He and Xavier initialization from a variance-preservation argument."
      ],
      "prerequisites": [
        "calculus-gradients",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "probability-foundations",
        "supervised-learning-foundations",
        "optimization-adam-sgd"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.1-MA4-backpropagation-mechanics.md",
      "code": "MA4",
      "number": "2.1"
    },
    {
      "id": "advanced-linear-algebra-projections-svd-low-rank",
      "title": "Advanced Linear Algebra — Projections, SVD, and Low-Rank Approximations",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Factor any matrix into rotation, stretch, rotation — and prove that truncating it is the best low-rank approximation there is.",
      "outcomes": [
        "State the SVD, prove it exists, and relate it to the eigendecompositions of $A^\\top A$ and $AA^\\top$.",
        "Compute and interpret the four fundamental subspaces from an SVD.",
        "Prove the Eckart–Young theorem: truncated SVD is the optimal low-rank approximation.",
        "Define the Moore–Penrose pseudoinverse and use it to solve least squares in the rank-deficient case.",
        "Explain how randomized SVD reaches a rank-$k$ approximation in $O(mnk)$.",
        "Compute matrix norms (Frobenius, spectral, nuclear) and relate them to singular values.",
        "Define the condition number and prove the error-amplification bound for a linear solve.",
        "Explain why forming $A^\\top A$ squares the conditioning, and what that costs in digits.",
        "Explain the QR decomposition and use it to solve least squares stably.",
        "Choose between normal equations, QR, and SVD for a given least-squares problem."
      ],
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "supervised-learning-foundations"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.2-MA5-advanced-linear-algebra-projections-svd-low-rank.md",
      "code": "MA5",
      "number": "2.2"
    },
    {
      "id": "model-evaluation",
      "title": "Model Evaluation — Precision/Recall, F1, ROC-AUC, and Calibration",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Read a confusion matrix correctly, and know which summary lies under imbalance.",
      "outcomes": [
        "Compute every rate derived from a confusion matrix and say which denominator each uses.",
        "Explain why accuracy fails under imbalance, and what balanced accuracy and MCC fix.",
        "Explain why $F_\\beta$ uses a harmonic-style mean, and choose $\\beta$ from a cost ratio.",
        "Prove that AUC is the probability a random positive outranks a random negative, and compute it from ranks.",
        "Choose between ROC and precision–recall curves for a given class balance, and justify it with the denominators.",
        "Define calibration, draw a reliability diagram, and compute expected calibration error.",
        "Explain which model families are over-confident and why, and fix them with temperature or isotonic scaling.",
        "Derive the cost-optimal threshold $p^\\ast = C_{FP}/(C_{FP}+C_{FN})$ and say what it requires of the model.",
        "Choose between MSE, MAE, MAPE, and $R^2$, and state which statistic each targets.",
        "Design an evaluation protocol: the right split unit, the right number of test-set uses, and the right uncertainty estimate."
      ],
      "prerequisites": [
        "supervised-learning-foundations",
        "statistics-hypothesis-testing"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.3-ML6-model-evaluation.md",
      "code": "ML6",
      "number": "2.3"
    },
    {
      "id": "dimensionality-reduction",
      "title": "Dimensionality Reduction — PCA, Kernel PCA, and Manifolds",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Find the directions a dataset actually varies along, by two derivations that turn out to be the same one.",
      "outcomes": [
        "Derive PCA as variance maximization and prove the solution is the top eigenvector of the covariance.",
        "Derive PCA equivalently as reconstruction-error minimization, and show the two agree.",
        "Compute PCA via the SVD of the centred data matrix and explain why that is numerically preferred.",
        "Explain why centring is mandatory and scaling is a modelling choice.",
        "Read an explained-variance curve and choose the number of components to keep, with a stated criterion.",
        "Derive kernel PCA and state why the kernel matrix must be double-centred.",
        "Compute the kernel-PCA projections from the eigendecomposition of the centred Gram matrix.",
        "Explain why there are no interpretable loadings and why projecting a new point costs $O(n)$ kernel evaluations.",
        "State the pre-image problem and why it has no exact solution.",
        "Say when kernel PCA is the right tool and what to use when $n$ is large."
      ],
      "prerequisites": [
        "kernel-methods-svms",
        "advanced-linear-algebra-projections-svd-low-rank",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "probability-foundations",
        "clustering"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.4-ML7-dimensionality-reduction.md",
      "code": "ML7",
      "number": "2.4"
    },
    {
      "id": "advanced-optimization",
      "title": "Optimization — Convexity, Momentum, AdamW, LR Schedules, and Weight Decay",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "The theory behind the update rules — why $1/L$ is the right step, why $\\kappa$ appears in every rate, and why acceleration is optimal.",
      "outcomes": [
        "Define convexity three equivalent ways and check it for a given function.",
        "State $L$-smoothness and $\\mu$-strong convexity, and derive the descent lemma from the first.",
        "Prove that gradient descent converges at rate $O(1/T)$ for convex $L$-smooth functions and linearly for strongly convex ones.",
        "Derive the optimal step size $\\eta = 1/L$ and the stability threshold $\\eta < 2/L$.",
        "Explain why the condition number $\\kappa = L/\\mu$ controls the rate, and how momentum improves it to $\\sqrt\\kappa$ but no further.",
        "Derive Newton's method and explain its affine invariance and its cost.",
        "State the KKT conditions and connect complementary slackness to support vectors.",
        "Analyze SGD's noise and derive the noise floor at a constant step size.",
        "State the Robbins–Monro conditions and say which schedules satisfy them.",
        "Explain why saddle points, not local minima, dominate high-dimensional non-convex landscapes."
      ],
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
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.5-DL5-advanced-optimization.md",
      "code": "DL5",
      "number": "2.5"
    },
    {
      "id": "computer-vision-classification-augmentation",
      "title": "Computer Vision Tasks — Classification and Augmentation",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "The architecture that made deep learning work on images, derived from its assumptions.",
      "outcomes": [
        "Compute output spatial size, parameter count, and FLOPs for any conv layer.",
        "Explain weight sharing and locality as inductive biases, and quantify the parameter saving over a dense layer.",
        "Derive the receptive-field recurrence and compute it for a given stack.",
        "Prove translation equivariance of convolution, and explain why pooling gives approximate invariance.",
        "Derive the backward pass of a convolution and recognize it as another convolution.",
        "Explain the residual connection's effect on gradient flow, with the derivative.",
        "Design an augmentation pipeline that respects the task's invariances.",
        "Describe MAE and explain each of its three design choices.",
        "Explain why images need a 75% mask ratio where text needs 15%.",
        "Describe DINO's self-distillation and its two anti-collapse mechanisms."
      ],
      "prerequisites": [
        "neural-networks-perceptrons-mlps-activations",
        "optimization-adam-sgd",
        "programming-essentials",
        "pytorch-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.6-CV2-computer-vision-classification-augmentation.md",
      "code": "CV2",
      "number": "2.6"
    },
    {
      "id": "semantic-segmentation-unet-masks",
      "title": "Computer Vision Tasks — U-Net, Semantic Segmentation, and Masks",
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
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.7-CV3-semantic-segmentation-unet-masks.md",
      "code": "CV3",
      "number": "2.7"
    },
    {
      "id": "modern-vision-architectures-resnet-efficientnet-transfer",
      "title": "Modern Vision Architectures — ResNet, EfficientNet, and Transfer Learning",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Put the convolutional prior back into a transformer — windows, shifts, and a resolution pyramid — and learn what ConvNeXt proved about the comparison.",
      "outcomes": [
        "Derive window attention's cost and compute the saving against global attention.",
        "Explain why windows must be shifted, and how cyclic shifting keeps the computation regular.",
        "Explain patch merging and why detection and segmentation need multi-scale features.",
        "State what ConvNeXt changed and what its result means for architecture comparisons.",
        "Derive EfficientNet's compound-scaling constraint and explain why balance matters.",
        "Explain why early layers transfer and late layers do not.",
        "Choose between linear probing, partial fine-tuning, full fine-tuning, and adapters for a given data budget.",
        "Explain discriminative learning rates and catastrophic forgetting, and name mitigations for each.",
        "Compute LoRA's parameter saving and state the assumption it rests on.",
        "Say when transfer fails and what to do instead."
      ],
      "prerequisites": [
        "convolutional-neural-networks",
        "semantic-segmentation-unet-masks",
        "neural-network-regularization-dropout-batchnorm",
        "model-training",
        "supervised-learning-foundations"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.8-CV4-modern-vision-architectures-resnet-efficientnet-transfer.md",
      "code": "CV4",
      "number": "2.8"
    },
    {
      "id": "transformer-fundamentals",
      "title": "Transformer Fundamentals — Self-Attention, QKV, Positional Encoding, MHA, and Encoder/Decoder",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Derive scaled dot-product attention and multi-head attention, and understand every term in the formula.",
      "outcomes": [
        "Write the attention formula and state every shape in it.",
        "Explain the query/key/value decomposition and why three projections are used rather than one.",
        "Derive the $\\sqrt{d_k}$ scaling from a variance argument, and explain what breaks without it.",
        "Explain why multiple heads help, and account for the parameter count being unchanged.",
        "Implement a causal mask correctly and explain why $-\\infty$ is used rather than zeroing.",
        "Explain why positional information must be injected, and compare sinusoidal, learned, and rotary encodings.",
        "Assemble a transformer block and justify pre-norm over post-norm from gradient flow.",
        "Say what attention and the feed-forward layer each contribute, and what fails if you remove either.",
        "Explain why LayerNorm rather than BatchNorm, and what RMSNorm drops.",
        "Compute the FLOPs and memory of a block and identify where the quadratic term takes over."
      ],
      "prerequisites": [
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "backpropagation-mechanics",
        "probability-foundations",
        "neural-networks-perceptrons-mlps-activations",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.9-TF1-transformer-fundamentals.md",
      "code": "TF1",
      "number": "2.9"
    },
    {
      "id": "transformer-architectures-bert-mlm",
      "title": "Transformer Architectures — BERT and MLM",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "How the block is actually assembled at scale — encoder or decoder, pre-norm, RMSNorm, gated activations, and where the parameters go.",
      "outcomes": [
        "Compare encoder-only, decoder-only, and encoder–decoder models and explain why decoder-only won.",
        "Give the gradient argument for pre-norm and explain why post-norm needs warmup.",
        "Explain what RMSNorm drops and why it costs nothing.",
        "Derive the $2/3$ rule for gated feed-forward widths.",
        "Count a transformer's parameters and derive the $6ND$ training-FLOP rule.",
        "Compare causal LM, masked LM, span corruption, and prefix LM by architecture, context, and capability.",
        "Explain BERT's 80/10/10 masking split, giving the reason for each fraction.",
        "Compute the signal density of each objective and explain the compute consequence.",
        "Explain span corruption and how the text-to-text framing unifies tasks.",
        "Choose an objective for a stated purpose and justify it."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.10-TF2-transformer-architectures-bert-mlm.md",
      "code": "TF2",
      "number": "2.10"
    },
    {
      "id": "transformer-architectures-gpt-autoregressive",
      "title": "Transformer Architectures — GPT and Autoregressive Models",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Define a distribution over sequences, measure it with perplexity, and turn it back into text.",
      "outcomes": [
        "Define a language model, derive perplexity, and relate it to cross-entropy.",
        "Explain why $n$-gram models need smoothing and derive add-$k$, backoff, and Kneser–Ney's insight.",
        "Compare greedy, beam, top-$k$, top-$p$, and temperature decoding, and say when each is right.",
        "Explain the beam-search curse and why the most probable text is not the best text.",
        "Compute BLEU and ROUGE by hand and state what each fails to measure.",
        "Compare encoder-only, decoder-only, and encoder–decoder models and explain why decoder-only won.",
        "Give the gradient argument for pre-norm and explain why post-norm needs warmup.",
        "Explain what RMSNorm drops and why it costs nothing.",
        "Derive the $2/3$ rule for gated feed-forward widths.",
        "Count a transformer's parameters and derive the $6ND$ training-FLOP rule."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "probability-foundations",
        "transformer-architectures-bert-mlm",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.11-TF3-transformer-architectures-gpt-autoregressive.md",
      "code": "TF3",
      "number": "2.11"
    },
    {
      "id": "transformer-architectures-t5-encoder-decoder",
      "title": "Transformer Architectures — T5 and Encoder-Decoder Models",
      "section": "round2",
      "level": "Core",
      "time": "1-2 weeks",
      "summary": "Map one sequence to another, find the bottleneck that limits it, and watch attention remove it.",
      "outcomes": [
        "Describe the encoder–decoder architecture and identify its fixed-vector bottleneck.",
        "Write Bahdanau attention and compute a context vector by hand.",
        "Compare additive and dot-product scoring and say why transformers use the latter.",
        "Explain teacher forcing and exposure bias.",
        "Read an attention alignment plot, and state what it does and does not show.",
        "Compare encoder-only, decoder-only, and encoder–decoder models and explain why decoder-only won.",
        "Give the gradient argument for pre-norm and explain why post-norm needs warmup.",
        "Explain what RMSNorm drops and why it costs nothing.",
        "Derive the $2/3$ rule for gated feed-forward widths.",
        "Count a transformer's parameters and derive the $6ND$ training-FLOP rule."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "transformer-architectures-gpt-autoregressive",
        "transformer-architectures-bert-mlm",
        "neural-network-regularization-dropout-batchnorm",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.12-TF4-transformer-architectures-t5-encoder-decoder.md",
      "code": "TF4",
      "number": "2.12"
    },
    {
      "id": "contrastive-learning",
      "title": "Contrastive Learning — InfoNCE, SimCLR, Temperature, and CLIP",
      "section": "round2",
      "level": "Core",
      "time": "2 weeks",
      "summary": "Learn by comparison — InfoNCE, temperature, SimCLR, MoCo, and CLIP — and see why the augmentations are the real specification.",
      "outcomes": [
        "Write the InfoNCE objective and recognize it as cross-entropy over $K+1$ classes.",
        "State the mutual-information bound, and explain why the argument for more negatives is weaker than it appears.",
        "Explain what temperature controls, and derive why small $\\tau$ performs automatic hard-negative mining.",
        "Compare SimCLR and MoCo, and explain why MoCo's momentum encoder is the load-bearing part.",
        "Explain why crop-plus-colour-jitter is the critical augmentation pair, and how CLIP extends the objective across modalities.",
        "State why an agreement-only objective collapses, and identify the collapse solution.",
        "Describe BYOL and SimSiam and identify which components are load-bearing.",
        "Explain Barlow Twins' and VICReg's explicit anti-collapse terms.",
        "Describe SwAV's equipartition constraint and what Sinkhorn normalization enforces.",
        "Diagnose collapse from embedding statistics rather than from the loss."
      ],
      "prerequisites": [
        "supervised-learning-foundations",
        "convolutional-neural-networks",
        "clustering",
        "neural-network-regularization-dropout-batchnorm",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "transformer-architectures-bert-mlm"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/2_Round_2/2.14-RP2-contrastive-learning.md",
      "code": "RP2",
      "number": "2.14"
    },
    {
      "id": "information-theory-core",
      "title": "Information Theory Core — Entropy, Cross-Entropy, KL Divergence, and JS Divergence",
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
        "probability-foundations",
        "backpropagation-mechanics",
        "supervised-learning-foundations",
        "contrastive-learning"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.1-PS4-information-theory-core.md",
      "code": "PS4",
      "number": "3.1"
    },
    {
      "id": "object-detection-fpn-yolo",
      "title": "Modern Vision Architectures — FPN, YOLO, and Object Detection",
      "section": "camp",
      "level": "Advanced",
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
        "neural-network-regularization-dropout-batchnorm"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.2-CV5-object-detection-fpn-yolo.md",
      "code": "CV5",
      "number": "3.2"
    },
    {
      "id": "vision-transformers-vit-attention",
      "title": "Modern Vision Architectures — ViT and ViT Attention",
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
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "transformer-fundamentals",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.3-CV6-vision-transformers-vit-attention.md",
      "code": "CV6",
      "number": "3.3"
    },
    {
      "id": "natural-language-processing-tokenization-embeddings",
      "title": "Natural Language Processing — Tokenization, TF-IDF, Word2Vec, and GloVe",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Cut text into units a model can embed, and understand what that choice costs downstream.",
      "outcomes": [
        "Compare word, character, and subword tokenization by vocabulary size and out-of-vocabulary behaviour.",
        "Derive the BPE merge algorithm and run it by hand on a small corpus.",
        "Distinguish BPE, WordPiece, SentencePiece, and byte-level BPE by their merge criterion and input assumptions.",
        "Explain why tokenization makes non-English text more expensive and arithmetic harder.",
        "Diagnose model failures that trace to the tokenizer rather than to the model.",
        "State the distributional hypothesis and write the skip-gram objective.",
        "Explain negative sampling, compute its speedup, and say why the noise distribution is raised to the power $3/4$.",
        "Explain why skip-gram implicitly factorizes a shifted PMI matrix, and use that to derive linear analogy structure.",
        "Compare word2vec, GloVe, and fastText, and say what each adds.",
        "State the limits of one-vector-per-type embeddings and what replaced them."
      ],
      "prerequisites": [
        "probability-foundations",
        "transformer-fundamentals",
        "supervised-learning-foundations",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "information-theory-core",
        "transformer-architectures-bert-mlm"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.4-NL1-natural-language-processing-tokenization-embeddings.md",
      "code": "NL1",
      "number": "3.4"
    },
    {
      "id": "sequence-models-transfer-learning",
      "title": "Sequence Models and Transfer Learning — RNN/LSTM/GRU, Pretrain, and Fine-Tune",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Process a sequence one step at a time, and prove exactly why the naive version cannot learn long-range structure.",
      "outcomes": [
        "Write the RNN recurrence and explain what weight sharing across time buys.",
        "Derive backpropagation through time and the product form of $\\partial h_t/\\partial h_k$.",
        "Prove the vanishing/exploding gradient result and compute the decay for a given spectral radius.",
        "Explain why exploding gradients are fixable and vanishing ones are not.",
        "Describe truncated BPTT, bidirectional, and stacked variants and their costs.",
        "Write the LSTM equations and say what each of the three gates controls.",
        "Derive $\\partial c_t/\\partial c_{t-1} = f_t$ and explain why that is the whole point.",
        "Explain why the forget-gate bias is initialized to 1 and what happens at 0.",
        "Write the GRU equations and state the expressiveness difference from the LSTM.",
        "Count the parameters of an RNN, GRU, and LSTM at the same width."
      ],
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
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.5-NL2-sequence-models-transfer-learning.md",
      "code": "NL2",
      "number": "3.5"
    },
    {
      "id": "rag-retrieval-embeddings",
      "title": "Transformer Architectures — RAG, Retrieval, and Embeddings",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Turn the distributional hypothesis into a vector space, and understand why analogies come out linear.",
      "outcomes": [
        "State the distributional hypothesis and write the skip-gram objective.",
        "Explain negative sampling, compute its speedup, and say why the noise distribution is raised to the power $3/4$.",
        "Explain why skip-gram implicitly factorizes a shifted PMI matrix, and use that to derive linear analogy structure.",
        "Compare word2vec, GloVe, and fastText, and say what each adds.",
        "State the limits of one-vector-per-type embeddings and what replaced them.",
        "Explain why early layers transfer and late layers do not.",
        "Choose between linear probing, partial fine-tuning, full fine-tuning, and adapters for a given data budget.",
        "Explain discriminative learning rates and catastrophic forgetting, and name mitigations for each.",
        "Compute LoRA's parameter saving and state the assumption it rests on.",
        "Say when transfer fails and what to do instead."
      ],
      "prerequisites": [
        "supervised-learning-foundations",
        "linear-algebra-i-vectors-matrices-systems-transformations",
        "information-theory-core",
        "neural-network-regularization-dropout-batchnorm",
        "model-training",
        "transformer-architectures-bert-mlm",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "transformer-architectures-gpt-autoregressive"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.6-TF5-rag-retrieval-embeddings.md",
      "code": "TF5",
      "number": "3.6"
    },
    {
      "id": "relative-position-rope-positional-methods",
      "title": "Advanced Attention — Relative Position Embeddings, RoPE, and Positional Methods",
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
        "transformer-fundamentals",
        "linear-algebra-i-vectors-matrices-systems-transformations"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.7-TF6-relative-position-rope-positional-methods.md",
      "code": "TF6",
      "number": "3.7"
    },
    {
      "id": "cross-attention-multimodal-attention",
      "title": "Advanced Attention — Cross-Attention and Multimodal Attention",
      "section": "camp",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Derive scaled dot-product attention and multi-head attention, and understand every term in the formula.",
      "outcomes": [
        "Write the attention formula and state every shape in it.",
        "Explain the query/key/value decomposition and why three projections are used rather than one.",
        "Derive the $\\sqrt{d_k}$ scaling from a variance argument, and explain what breaks without it.",
        "Explain why multiple heads help, and account for the parameter count being unchanged.",
        "Implement a causal mask correctly and explain why $-\\infty$ is used rather than zeroing.",
        "Distinguish alignment, fusion, and translation, and say which architecture each needs.",
        "Compare early, late, and cross-attention fusion by cost and expressiveness.",
        "Explain the dual-encoder / cross-encoder trade and design a retrieval cascade.",
        "Derive CLIP's symmetric objective and explain SigLIP's change.",
        "Explain the binding problem and trace CLIP's Winoground failure to its objective."
      ],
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
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.8-TF7-cross-attention-multimodal-attention.md",
      "code": "TF7",
      "number": "3.8"
    },
    {
      "id": "representation-learning-autoencoders-vaes-latent-spaces",
      "title": "Representation Learning — Autoencoders, VAEs, and Latent Spaces",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Learn a compressed code by forcing a network to rebuild its own input, and know why reconstruction alone is not enough.",
      "outcomes": [
        "State what makes a representation useful and how each property is measured.",
        "Prove that a linear autoencoder with squared loss recovers the PCA subspace, and say in what sense its solution is not unique.",
        "Explain why an unregularized autoencoder can learn nothing useful, and what each regularizer fixes.",
        "Explain why a denoising autoencoder is implicitly estimating the score $\\nabla_x\\log p(x)$.",
        "Choose between undercomplete, denoising, sparse, and contractive variants for a stated goal.",
        "Derive the ELBO for a latent-variable model and identify its reconstruction and regularizer terms.",
        "Compute the closed-form KL between a diagonal Gaussian posterior and a standard normal prior.",
        "Explain the reparameterization trick and why the score-function estimator is a poor substitute.",
        "Explain posterior collapse, diagnose it, and name three fixes.",
        "Say what $\\beta$ trades off, and how a VAE compares with the other generative families."
      ],
      "prerequisites": [
        "clustering",
        "dimensionality-reduction",
        "advanced-linear-algebra-projections-svd-low-rank",
        "neural-networks-perceptrons-mlps-activations",
        "information-theory-core",
        "computer-vision-classification-augmentation"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/2.13-RP1-representation-learning-autoencoders-vaes-latent-spaces.md",
      "code": "RP1",
      "number": "2.13"
    },
    {
      "id": "vae-encoder-decoder-generation",
      "title": "Generative Modeling — VAEs and Encoder-Decoder Generation",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Turn the bottleneck into a distribution you can sample from, and derive the ELBO and the reparameterization trick that make it trainable.",
      "outcomes": [
        "Derive the ELBO for a latent-variable model and identify its reconstruction and regularizer terms.",
        "Compute the closed-form KL between a diagonal Gaussian posterior and a standard normal prior.",
        "Explain the reparameterization trick and why the score-function estimator is a poor substitute.",
        "Explain posterior collapse, diagnose it, and name three fixes.",
        "Say what $\\beta$ trades off, and how a VAE compares with the other generative families.",
        "State the three things a generative model might offer — sampling, density, latents — and say which families provide each.",
        "Explain autoregressive factorization, its exactness, and why sampling cost is fundamental.",
        "Explain why VAE samples are blurry, separating three distinct causes.",
        "Compute FID and state four of its known problems.",
        "State the generative trilemma and place each family in it."
      ],
      "prerequisites": [
        "clustering",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "information-theory-core",
        "transformer-architectures-gpt-autoregressive",
        "probability-foundations",
        "model-evaluation"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.10-RP3-vae-encoder-decoder-generation.md",
      "code": "RP3",
      "number": "3.10"
    },
    {
      "id": "autoregressive-generative-models",
      "title": "Generative Modeling — Autoregressive Models and Sequence/Image Generation",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Define a distribution over sequences, measure it with perplexity, and turn it back into text.",
      "outcomes": [
        "Define a language model, derive perplexity, and relate it to cross-entropy.",
        "Explain why $n$-gram models need smoothing and derive add-$k$, backoff, and Kneser–Ney's insight.",
        "Compare greedy, beam, top-$k$, top-$p$, and temperature decoding, and say when each is right.",
        "Explain the beam-search curse and why the most probable text is not the best text.",
        "Compute BLEU and ROUGE by hand and state what each fails to measure.",
        "State the three things a generative model might offer — sampling, density, latents — and say which families provide each.",
        "Explain autoregressive factorization, its exactness, and why sampling cost is fundamental.",
        "Explain why VAE samples are blurry, separating three distinct causes.",
        "Compute FID and state four of its known problems.",
        "State the generative trilemma and place each family in it."
      ],
      "prerequisites": [
        "natural-language-processing-tokenization-embeddings",
        "probability-foundations",
        "information-theory-core",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "transformer-architectures-gpt-autoregressive",
        "contrastive-learning",
        "model-evaluation"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.9-RP4-autoregressive-generative-models.md",
      "code": "RP4",
      "number": "3.9"
    },
    {
      "id": "generative-adversarial-networks",
      "title": "Generative Modeling — GANs, Generator/Discriminator, and Adversarial Training",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Map the space of generative models by what each can do, and learn to evaluate them honestly.",
      "outcomes": [
        "State the three things a generative model might offer — sampling, density, latents — and say which families provide each.",
        "Explain autoregressive factorization, its exactness, and why sampling cost is fundamental.",
        "Explain why VAE samples are blurry, separating three distinct causes.",
        "Compute FID and state four of its known problems.",
        "State the generative trilemma and place each family in it.",
        "Derive the optimal discriminator and show the generator minimizes Jensen–Shannon divergence.",
        "Explain the saturating-gradient problem and the non-saturating fix.",
        "Explain mode collapse from the structure of the objective, and name three mitigations.",
        "Explain why Wasserstein distance gives gradient where JSD does not, and how the Lipschitz constraint is enforced.",
        "Diagnose an unstable GAN run from its loss curves and samples."
      ],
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
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.11-GM1-generative-adversarial-networks.md",
      "code": "GM1",
      "number": "3.11"
    },
    {
      "id": "diffusion-models",
      "title": "Diffusion Models — DDPM and Latent/Stable Diffusion",
      "section": "camp",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Derive the forward and reverse processes, the simplified loss, and the identity between noise prediction and score estimation.",
      "outcomes": [
        "Derive the closed form $q(x_t\\mid x_0)$ and explain why it makes training practical.",
        "Derive the reverse posterior $q(x_{t-1}\\mid x_t, x_0)$ and its noise-parameterized mean.",
        "Derive the simplified loss and explain why dropping the variational weighting improves samples.",
        "State Tweedie's formula and show that noise prediction is score estimation.",
        "Describe the SDE and probability-flow ODE views and what each buys.",
        "Explain DDIM's deterministic reverse step and why it permits skipping timesteps.",
        "Derive classifier-free guidance from Bayes' rule and read the guidance weight.",
        "Explain why the cosine schedule beats the linear one, and what zero-terminal-SNR fixes.",
        "Describe latent diffusion and compute its saving.",
        "Choose a sampler and guidance weight for a stated requirement."
      ],
      "prerequisites": [
        "vae-encoder-decoder-generation",
        "representation-learning-autoencoders-vaes-latent-spaces",
        "information-theory-core",
        "semantic-segmentation-unet-masks",
        "modern-vision-architectures-resnet-efficientnet-transfer"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.12-GM2-diffusion-models.md",
      "code": "GM2",
      "number": "3.12"
    },
    {
      "id": "physics-informed-neural-networks",
      "title": "Miscellaneous — Physics-Informed Neural Networks",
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
        "Say when a single-instance PINN is the wrong tool and an operator is needed.",
        "State what an operator learning problem is and how it differs from a PINN's.",
        "Describe DeepONet's branch–trunk decomposition and the theorem behind it."
      ],
      "prerequisites": [
        "backpropagation-mechanics",
        "pytorch-essentials",
        "optimization-adam-sgd",
        "advanced-optimization",
        "convolutional-neural-networks"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/3_Camp/3.13-XT1-physics-informed-neural-networks.md",
      "code": "XT1",
      "number": "3.13"
    },
    {
      "id": "applied-information-theory",
      "title": "Applied Information Theory — Mutual Information and the Information Bottleneck",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Entropy, KL, and mutual information — the quantities every loss function is secretly made of.",
      "outcomes": [
        "Define entropy, prove it is maximized by the uniform distribution, and compute it by hand.",
        "Define cross-entropy and KL divergence, prove KL $\\ge0$ by Gibbs' inequality, and explain why KL is not a metric.",
        "Explain why cross-entropy is the natural classification loss, in terms of coding length.",
        "Derive the forward/reverse KL asymmetry and predict mode-covering versus mode-seeking behaviour.",
        "Define mutual information three equivalent ways and compute it from a joint table.",
        "State the data-processing inequality and use it to bound what a layer can preserve.",
        "Relate the source-coding theorem to compression and to model evaluation in bits per byte.",
        "Explain the information bottleneck view of representation learning.",
        "Explain what a pretext task is and state the criterion a good one must satisfy.",
        "Give three published pretext tasks and identify the shortcut that limits each."
      ],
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
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.1-PS5-applied-information-theory.md",
      "code": "PS5",
      "number": "4.1"
    },
    {
      "id": "gqa-mla-attention-complexity",
      "title": "Advanced Attention — GQA, MLA, and Attention Complexity",
      "section": "advanced",
      "level": "Advanced",
      "time": "1-2 weeks",
      "summary": "Understand why serving is limited by cache memory rather than FLOPs, and how MQA, GQA, and MLA shrink it.",
      "outcomes": [
        "Derive the KV-cache size formula and compute it for a given model and batch.",
        "Distinguish prefill from decode and say which bottleneck each hits.",
        "Compare MHA, MQA, GQA, and MLA by cache size, quality, and what each shares.",
        "Explain why GQA saves cache but not FLOPs.",
        "Explain how PagedAttention recovers memory lost to fragmentation.",
        "Explain arithmetic intensity and why standard attention is memory-bound.",
        "Derive the online softmax update and prove it is exact.",
        "Describe FlashAttention's tiling and state its memory complexity.",
        "Explain why recomputation in the backward pass is nearly free here.",
        "Distinguish FlashAttention from approximate attention and say why the distinction matters."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "transformer-architectures-gpt-autoregressive",
        "transformer-architectures-bert-mlm",
        "programming-essentials"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.2-TF8-gqa-mla-attention-complexity.md",
      "code": "TF8",
      "number": "4.2"
    },
    {
      "id": "efficient-attention-long-context",
      "title": "Efficient Attention — FlashAttention, Sparse/Linear Attention, and Long Context",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Compute exact attention without ever materializing the $n\\times n$ matrix, by tiling around an online softmax.",
      "outcomes": [
        "Explain arithmetic intensity and why standard attention is memory-bound.",
        "Derive the online softmax update and prove it is exact.",
        "Describe FlashAttention's tiling and state its memory complexity.",
        "Explain why recomputation in the backward pass is nearly free here.",
        "Distinguish FlashAttention from approximate attention and say why the distinction matters.",
        "Compare sliding-window, global-token, and dilated attention patterns by cost and receptive field.",
        "Compute the receptive field of stacked sliding-window layers.",
        "Explain attention sinks — why they exist, and the three consequences that follow.",
        "Describe StreamingLLM and say why naive cache eviction fails.",
        "Explain what induction heads do and why they matter for in-context learning."
      ],
      "prerequisites": [
        "transformer-fundamentals",
        "programming-essentials",
        "gqa-mla-attention-complexity",
        "convolutional-neural-networks",
        "kernel-methods-svms",
        "advanced-linear-algebra-projections-svd-low-rank",
        "sequence-models-transfer-learning"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.3-TF9-efficient-attention-long-context.md",
      "code": "TF9",
      "number": "4.3"
    },
    {
      "id": "multimodal-learning",
      "title": "Multimodal Learning — Flamingo/LLaVA, Vision-Language Pretraining, and Cross-Modal Models",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Put images and text in one embedding space — and understand exactly what a dot product between two summaries can and cannot express.",
      "outcomes": [
        "Distinguish alignment, fusion, and translation, and say which architecture each needs.",
        "Compare early, late, and cross-attention fusion by cost and expressiveness.",
        "Explain the dual-encoder / cross-encoder trade and design a retrieval cascade.",
        "Derive CLIP's symmetric objective and explain SigLIP's change.",
        "Explain the binding problem and trace CLIP's Winoground failure to its objective.",
        "Explain the freeze-both-train-the-connector pattern and why it works.",
        "Compare linear, Q-Former, and gated cross-attention connectors by cost and expressiveness.",
        "Explain Flamingo's zero-initialized gate and the problem it solves.",
        "Explain how high resolution is handled and what it costs in context.",
        "Detect modality collapse with the ablation test and measure object hallucination."
      ],
      "prerequisites": [
        "contrastive-learning",
        "vision-transformers-vit-attention",
        "transformer-fundamentals",
        "modern-vision-architectures-resnet-efficientnet-transfer",
        "sequence-models-transfer-learning",
        "diffusion-models",
        "vae-encoder-decoder-generation"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.4-RP5-multimodal-learning.md",
      "code": "RP5",
      "number": "4.4"
    },
    {
      "id": "reinforcement-learning",
      "title": "Reinforcement Learning — MDPs, Bellman Equations, Value/Policy Iteration, and Q-Learning",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Formalize sequential decision-making, and prove that iterating Bellman's equation converges to the optimal values.",
      "outcomes": [
        "State the components of an MDP and explain what the Markov property buys.",
        "Explain the role of the discount factor and compute the effective horizon.",
        "Write the Bellman expectation and optimality equations for $V$ and $Q$.",
        "Prove that the Bellman optimality operator is a $\\gamma$-contraction and derive the convergence rate.",
        "Compare value iteration and policy iteration and say when each is preferable.",
        "Compare Monte Carlo and TD(0) on bias, variance, and what each requires.",
        "Write the TD error and explain what bootstrapping costs and buys.",
        "Distinguish SARSA from Q-learning and predict their behaviour on the cliff.",
        "Explain why off-policy learning enables replay buffers.",
        "Explain maximization bias, quantify it, and describe double Q-learning's fix."
      ],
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
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.5-RF1-reinforcement-learning.md",
      "code": "RF1",
      "number": "4.5"
    },
    {
      "id": "graph-neural-networks",
      "title": "Graph Neural Networks — Message Passing, Graph Convolution, and Graph Attention",
      "section": "advanced",
      "level": "Advanced",
      "time": "2 weeks",
      "summary": "Learn on graphs by aggregating from neighbours — GCN, GraphSAGE, GAT, GIN — and handle the graphs that are too big to fit.",
      "outcomes": [
        "Write the message-passing framework and express GCN, GraphSAGE, GAT, and GIN as instances of it.",
        "Explain why permutation invariance forces a multiset aggregator.",
        "Distinguish transductive from inductive learning and design a valid evaluation split.",
        "Measure homophily and say when a GNN will lose to an MLP.",
        "Explain the neighbour explosion and choose a sampling strategy.",
        "Define the graph Laplacian and explain why its eigenvectors are a Fourier basis.",
        "Write spectral convolution and state the two problems with computing it exactly.",
        "Derive ChebNet's polynomial approximation and explain why it is $K$-localized.",
        "Derive the GCN layer from ChebNet, justifying every step including the renormalization trick.",
        "Use Laplacian eigenvectors as positional encodings and say what they add."
      ],
      "prerequisites": [
        "convolutional-neural-networks",
        "transformer-fundamentals",
        "supervised-learning-foundations",
        "linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory",
        "advanced-linear-algebra-projections-svd-low-rank",
        "neural-networks-perceptrons-mlps-activations"
      ],
      "author": "USAAIO Guide Team",
      "file": "content/4_Advanced/4.6-XT2-graph-neural-networks.md",
      "code": "XT2",
      "number": "4.6"
    }
  ];

  window.USAAIO_CONTENT = { modules };
})();
