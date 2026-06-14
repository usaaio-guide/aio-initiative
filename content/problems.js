(function () {
  const problems = [
    {
        "id": "official-round1-archive",
        "moduleId": "past-problems",
        "title": "Official Round 1 Archive Review",
        "source": "USAAIO",
        "difficulty": "Mixed",
        "url": "https://www.usaaio.org/past-problems",
        "tags": [
            "Official",
            "Notebook",
            "Review"
        ],
        "prompt": "Choose one official Round 1 problem and write a two-pass solution: first under time, then after review.",
        "answer": "Your review should identify the model concept, implementation risk, and final explanation gap."
    },
    {
        "id": "orientation-concept-check",
        "moduleId": "orientation",
        "title": "USAAIO Orientation Concept Check",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Start",
            "Concept"
        ],
        "prompt": "Create a tiny example for USAAIO Orientation, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to USAAIO Orientation."
    },
    {
        "id": "orientation-implementation-task",
        "moduleId": "orientation",
        "title": "USAAIO Orientation Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for USAAIO Orientation on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common USAAIO Orientation pitfall."
    },
    {
        "id": "notebooks-markdown-concept-check",
        "moduleId": "notebooks-markdown",
        "title": "Colab, Markdown, and Explanations Concept Check",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Start",
            "Concept"
        ],
        "prompt": "Create a tiny example for Colab, Markdown, and Explanations, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Colab, Markdown, and Explanations."
    },
    {
        "id": "notebooks-markdown-implementation-task",
        "moduleId": "notebooks-markdown",
        "title": "Colab, Markdown, and Explanations Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Colab, Markdown, and Explanations on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Colab, Markdown, and Explanations pitfall."
    },
    {
        "id": "python-core-concept-check",
        "moduleId": "python-core",
        "title": "Python for Modeling Concept Check",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Start",
            "Concept"
        ],
        "prompt": "Create a tiny example for Python for Modeling, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Python for Modeling."
    },
    {
        "id": "python-core-implementation-task",
        "moduleId": "python-core",
        "title": "Python for Modeling Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Python for Modeling on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Python for Modeling pitfall."
    },
    {
        "id": "vectors-matrices-concept-check",
        "moduleId": "vectors-matrices",
        "title": "Shape and Distance Drill",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Given two vectors and a small matrix, compute a dot product, a Euclidean distance, and one matrix-vector product by hand.",
        "answer": "The answer should show the scalar dot product, the distance formula, and the resulting vector with dimensions labeled."
    },
    {
        "id": "vectors-matrices-implementation-task",
        "moduleId": "vectors-matrices",
        "title": "Vectors and Matrix Operations Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Vectors and Matrix Operations on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Vectors and Matrix Operations pitfall."
    },
    {
        "id": "linear-transformations-eigen-concept-check",
        "moduleId": "linear-transformations-eigen",
        "title": "Eigen Direction Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Construct a 2 by 2 diagonal matrix and identify both eigenvectors and eigenvalues geometrically.",
        "answer": "Each coordinate axis is an eigenvector direction, and the diagonal entries are the stretch factors."
    },
    {
        "id": "linear-transformations-eigen-implementation-task",
        "moduleId": "linear-transformations-eigen",
        "title": "Linear Transformations and Eigenvectors Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Linear Transformations and Eigenvectors on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Linear Transformations and Eigenvectors pitfall."
    },
    {
        "id": "linear-algebra-concept-check",
        "moduleId": "linear-algebra",
        "title": "Linear Algebra for AI Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Linear Algebra for AI Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Linear Algebra for AI Review."
    },
    {
        "id": "linear-algebra-implementation-task",
        "moduleId": "linear-algebra",
        "title": "Linear Algebra for AI Review Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Linear Algebra for AI Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Linear Algebra for AI Review pitfall."
    },
    {
        "id": "matrix-calculus-concept-check",
        "moduleId": "matrix-calculus",
        "title": "Jacobian Shape Trace",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "For f(x)=Wx+b followed by ReLU, write the shape of the Jacobian of f with respect to x.",
        "answer": "If W is m by d, the Jacobian with respect to x is m by d, with rows masked by the ReLU derivative."
    },
    {
        "id": "matrix-calculus-implementation-task",
        "moduleId": "matrix-calculus",
        "title": "Matrix Calculus and Backprop Derivation Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Matrix Calculus and Backprop Derivation on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Matrix Calculus and Backprop Derivation pitfall."
    },
    {
        "id": "probability-statistics-concept-check",
        "moduleId": "probability-statistics",
        "title": "Bayes Classifier Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "A positive test has sensitivity 0.9, false positive rate 0.1, and prevalence 0.2. Compute P(condition | positive).",
        "answer": "0.9 * 0.2 / (0.9 * 0.2 + 0.1 * 0.8) = 9/13."
    },
    {
        "id": "probability-statistics-implementation-task",
        "moduleId": "probability-statistics",
        "title": "Probability and Statistics Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Probability and Statistics on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Probability and Statistics pitfall."
    },
    {
        "id": "calculus-foundations-concept-check",
        "moduleId": "calculus-foundations",
        "title": "Calculus for Learning Algorithms Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Calculus for Learning Algorithms, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Calculus for Learning Algorithms."
    },
    {
        "id": "calculus-foundations-implementation-task",
        "moduleId": "calculus-foundations",
        "title": "Calculus for Learning Algorithms Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Calculus for Learning Algorithms on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Calculus for Learning Algorithms pitfall."
    },
    {
        "id": "data-processing-concept-check",
        "moduleId": "data-processing",
        "title": "Data Processing and Features Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Data Processing and Features, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Data Processing and Features."
    },
    {
        "id": "data-processing-implementation-task",
        "moduleId": "data-processing",
        "title": "Data Processing and Features Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Data Processing and Features on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Data Processing and Features pitfall."
    },
    {
        "id": "numpy-pandas-concept-check",
        "moduleId": "numpy-pandas",
        "title": "NumPy, pandas, and Plotting Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for NumPy, pandas, and Plotting, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to NumPy, pandas, and Plotting."
    },
    {
        "id": "numpy-pandas-implementation-task",
        "moduleId": "numpy-pandas",
        "title": "NumPy, pandas, and Plotting Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for NumPy, pandas, and Plotting on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common NumPy, pandas, and Plotting pitfall."
    },
    {
        "id": "classical-ml-overview-concept-check",
        "moduleId": "classical-ml-overview",
        "title": "Classical Machine Learning Overview Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Classical Machine Learning Overview, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Classical Machine Learning Overview."
    },
    {
        "id": "classical-ml-overview-implementation-task",
        "moduleId": "classical-ml-overview",
        "title": "Classical Machine Learning Overview Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Classical Machine Learning Overview on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Classical Machine Learning Overview pitfall."
    },
    {
        "id": "linear-regression-concept-check",
        "moduleId": "linear-regression",
        "title": "Least Squares Gradient",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "For L(w)=||Xw-y||^2, derive the gradient with respect to w.",
        "answer": "The gradient is 2 X^T (Xw-y)."
    },
    {
        "id": "linear-regression-implementation-task",
        "moduleId": "linear-regression",
        "title": "Linear Regression Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Linear Regression on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Linear Regression pitfall."
    },
    {
        "id": "logistic-regression-concept-check",
        "moduleId": "logistic-regression",
        "title": "Threshold Tradeoff",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "A classifier outputs probabilities. Explain how lowering the threshold affects precision and recall.",
        "answer": "Lowering the threshold usually increases recall and may reduce precision because more examples are predicted positive."
    },
    {
        "id": "logistic-regression-implementation-task",
        "moduleId": "logistic-regression",
        "title": "Logistic Regression Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Logistic Regression on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Logistic Regression pitfall."
    },
    {
        "id": "knn-concept-check",
        "moduleId": "knn",
        "title": "Scaled Distance Vote",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Two features have ranges 0-1 and 0-1000. Explain what happens to kNN without scaling.",
        "answer": "The large-range feature dominates Euclidean distance, so neighbors may be chosen for the wrong reason."
    },
    {
        "id": "knn-implementation-task",
        "moduleId": "knn",
        "title": "k-Nearest Neighbors Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for k-Nearest Neighbors on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common k-Nearest Neighbors pitfall."
    },
    {
        "id": "decision-trees-concept-check",
        "moduleId": "decision-trees",
        "title": "Best Split by Impurity",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "For a tiny binary-label table, compare two candidate splits and choose the lower impurity split.",
        "answer": "The chosen split should reduce mixed labels more than the alternative; show the weighted impurity calculation."
    },
    {
        "id": "decision-trees-implementation-task",
        "moduleId": "decision-trees",
        "title": "Decision Trees Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Decision Trees on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Decision Trees pitfall."
    },
    {
        "id": "random-forests-concept-check",
        "moduleId": "random-forests",
        "title": "Random Forests Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Random Forests, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Random Forests."
    },
    {
        "id": "random-forests-implementation-task",
        "moduleId": "random-forests",
        "title": "Random Forests Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Random Forests on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Random Forests pitfall."
    },
    {
        "id": "gradient-boosting-concept-check",
        "moduleId": "gradient-boosting",
        "title": "Gradient Boosting Intuition Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Gradient Boosting Intuition, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Gradient Boosting Intuition."
    },
    {
        "id": "gradient-boosting-implementation-task",
        "moduleId": "gradient-boosting",
        "title": "Gradient Boosting Intuition Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Gradient Boosting Intuition on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Gradient Boosting Intuition pitfall."
    },
    {
        "id": "neural-networks-concept-check",
        "moduleId": "neural-networks",
        "title": "Neural Networks Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Neural Networks, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Neural Networks."
    },
    {
        "id": "neural-networks-implementation-task",
        "moduleId": "neural-networks",
        "title": "Neural Networks Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Neural Networks on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Neural Networks pitfall."
    },
    {
        "id": "model-training-concept-check",
        "moduleId": "model-training",
        "title": "Model Training and Generalization Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Model Training and Generalization, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Model Training and Generalization."
    },
    {
        "id": "model-training-implementation-task",
        "moduleId": "model-training",
        "title": "Model Training and Generalization Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Model Training and Generalization on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Model Training and Generalization pitfall."
    },
    {
        "id": "past-problems-concept-check",
        "moduleId": "past-problems",
        "title": "Past Problem Lab Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 1",
            "Practice",
            "Concept"
        ],
        "prompt": "Create a tiny example for Past Problem Lab, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Past Problem Lab."
    },
    {
        "id": "past-problems-implementation-task",
        "moduleId": "past-problems",
        "title": "Past Problem Lab Implementation Task",
        "source": "Custom",
        "difficulty": "Easy",
        "url": "",
        "tags": [
            "Round 1",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Past Problem Lab on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Past Problem Lab pitfall."
    },
    {
        "id": "calculus-optimization-concept-check",
        "moduleId": "calculus-optimization",
        "title": "Derivatives and Optimization Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Derivatives and Optimization Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Derivatives and Optimization Review."
    },
    {
        "id": "calculus-optimization-implementation-task",
        "moduleId": "calculus-optimization",
        "title": "Derivatives and Optimization Review Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Derivatives and Optimization Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Derivatives and Optimization Review pitfall."
    },
    {
        "id": "attention-mechanisms-concept-check",
        "moduleId": "attention-mechanisms",
        "title": "Attention Shape Map",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "If Q, K, and V have shapes n by d, write the shapes of QK^T, attention weights, and the output.",
        "answer": "QK^T and the weights are n by n; the output is n by d."
    },
    {
        "id": "attention-mechanisms-implementation-task",
        "moduleId": "attention-mechanisms",
        "title": "Attention Mechanisms Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Attention Mechanisms on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Attention Mechanisms pitfall."
    },
    {
        "id": "mha-gqa-concept-check",
        "moduleId": "mha-gqa",
        "title": "MHA and GQA Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for MHA and GQA, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to MHA and GQA."
    },
    {
        "id": "mha-gqa-implementation-task",
        "moduleId": "mha-gqa",
        "title": "MHA and GQA Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for MHA and GQA on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common MHA and GQA pitfall."
    },
    {
        "id": "mla-concept-check",
        "moduleId": "mla",
        "title": "Multi-Head Latent Attention Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Multi-Head Latent Attention, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Multi-Head Latent Attention."
    },
    {
        "id": "mla-implementation-task",
        "moduleId": "mla",
        "title": "Multi-Head Latent Attention Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Multi-Head Latent Attention on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Multi-Head Latent Attention pitfall."
    },
    {
        "id": "linear-attention-round2-concept-check",
        "moduleId": "linear-attention-round2",
        "title": "Linear Attention Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Linear Attention, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Linear Attention."
    },
    {
        "id": "linear-attention-round2-implementation-task",
        "moduleId": "linear-attention-round2",
        "title": "Linear Attention Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Linear Attention on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Linear Attention pitfall."
    },
    {
        "id": "advanced-linear-algebra-concept-check",
        "moduleId": "advanced-linear-algebra",
        "title": "Advanced Linear Algebra Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Advanced Linear Algebra, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Advanced Linear Algebra."
    },
    {
        "id": "advanced-linear-algebra-implementation-task",
        "moduleId": "advanced-linear-algebra",
        "title": "Advanced Linear Algebra Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Advanced Linear Algebra on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Advanced Linear Algebra pitfall."
    },
    {
        "id": "advanced-optimization-concept-check",
        "moduleId": "advanced-optimization",
        "title": "Optimization Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Optimization, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Optimization."
    },
    {
        "id": "advanced-optimization-implementation-task",
        "moduleId": "advanced-optimization",
        "title": "Optimization Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Optimization on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Optimization pitfall."
    },
    {
        "id": "dimensionality-reduction-concept-check",
        "moduleId": "dimensionality-reduction",
        "title": "Dimensionality Reduction Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Dimensionality Reduction, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Dimensionality Reduction."
    },
    {
        "id": "dimensionality-reduction-implementation-task",
        "moduleId": "dimensionality-reduction",
        "title": "Dimensionality Reduction Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Dimensionality Reduction on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Dimensionality Reduction pitfall."
    },
    {
        "id": "clustering-concept-check",
        "moduleId": "clustering",
        "title": "Clustering Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Clustering, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Clustering."
    },
    {
        "id": "clustering-implementation-task",
        "moduleId": "clustering",
        "title": "Clustering Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Clustering on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Clustering pitfall."
    },
    {
        "id": "unsupervised-concept-check",
        "moduleId": "unsupervised",
        "title": "Clustering and PCA Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Clustering and PCA Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Clustering and PCA Review."
    },
    {
        "id": "unsupervised-implementation-task",
        "moduleId": "unsupervised",
        "title": "Clustering and PCA Review Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Clustering and PCA Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Clustering and PCA Review pitfall."
    },
    {
        "id": "convolutional-neural-networks-concept-check",
        "moduleId": "convolutional-neural-networks",
        "title": "Convolution Output Shape",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "For a 32 by 32 image, kernel 3, stride 1, padding 1, what is the output spatial size?",
        "answer": "The output spatial size is 32 by 32."
    },
    {
        "id": "convolutional-neural-networks-implementation-task",
        "moduleId": "convolutional-neural-networks",
        "title": "Convolutional Neural Networks Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Convolutional Neural Networks on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Convolutional Neural Networks pitfall."
    },
    {
        "id": "computer-vision-round2-concept-check",
        "moduleId": "computer-vision-round2",
        "title": "Computer Vision Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Computer Vision, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Computer Vision."
    },
    {
        "id": "computer-vision-round2-implementation-task",
        "moduleId": "computer-vision-round2",
        "title": "Computer Vision Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Computer Vision on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Computer Vision pitfall."
    },
    {
        "id": "transformer-fundamentals-concept-check",
        "moduleId": "transformer-fundamentals",
        "title": "Transformer Fundamentals Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Transformer Fundamentals, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Transformer Fundamentals."
    },
    {
        "id": "transformer-fundamentals-implementation-task",
        "moduleId": "transformer-fundamentals",
        "title": "Transformer Fundamentals Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Transformer Fundamentals on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Transformer Fundamentals pitfall."
    },
    {
        "id": "model-evaluation-concept-check",
        "moduleId": "model-evaluation",
        "title": "Model Evaluation Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Model Evaluation, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Model Evaluation."
    },
    {
        "id": "model-evaluation-implementation-task",
        "moduleId": "model-evaluation",
        "title": "Model Evaluation Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Model Evaluation on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Model Evaluation pitfall."
    },
    {
        "id": "autoencoders-representation-concept-check",
        "moduleId": "autoencoders-representation",
        "title": "Autoencoders and Representation Learning Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Autoencoders and Representation Learning, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Autoencoders and Representation Learning."
    },
    {
        "id": "autoencoders-representation-implementation-task",
        "moduleId": "autoencoders-representation",
        "title": "Autoencoders and Representation Learning Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Autoencoders and Representation Learning on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Autoencoders and Representation Learning pitfall."
    },
    {
        "id": "classic-models-concept-check",
        "moduleId": "classic-models",
        "title": "Classic ML Models Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for Classic ML Models Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Classic ML Models Review."
    },
    {
        "id": "classic-models-implementation-task",
        "moduleId": "classic-models",
        "title": "Classic ML Models Review Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Classic ML Models Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Classic ML Models Review pitfall."
    },
    {
        "id": "sklearn-workflow-concept-check",
        "moduleId": "sklearn-workflow",
        "title": "scikit-learn Workflow Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Core",
            "Concept"
        ],
        "prompt": "Create a tiny example for scikit-learn Workflow, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to scikit-learn Workflow."
    },
    {
        "id": "sklearn-workflow-implementation-task",
        "moduleId": "sklearn-workflow",
        "title": "scikit-learn Workflow Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for scikit-learn Workflow on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common scikit-learn Workflow pitfall."
    },
    {
        "id": "pytorch-basics-concept-check",
        "moduleId": "pytorch-basics",
        "title": "PyTorch Basics Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for PyTorch Basics, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to PyTorch Basics."
    },
    {
        "id": "pytorch-basics-implementation-task",
        "moduleId": "pytorch-basics",
        "title": "PyTorch Basics Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for PyTorch Basics on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common PyTorch Basics pitfall."
    },
    {
        "id": "contest-strategy-concept-check",
        "moduleId": "contest-strategy",
        "title": "Contest Strategy and Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Practice",
            "Concept"
        ],
        "prompt": "Create a tiny example for Contest Strategy and Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Contest Strategy and Review."
    },
    {
        "id": "contest-strategy-implementation-task",
        "moduleId": "contest-strategy",
        "title": "Contest Strategy and Review Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Round 2",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Contest Strategy and Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Contest Strategy and Review pitfall."
    },
    {
        "id": "backprop-mlp-concept-check",
        "moduleId": "backprop-mlp",
        "title": "MLPs and Backpropagation Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for MLPs and Backpropagation, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to MLPs and Backpropagation."
    },
    {
        "id": "backprop-mlp-implementation-task",
        "moduleId": "backprop-mlp",
        "title": "MLPs and Backpropagation Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for MLPs and Backpropagation on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common MLPs and Backpropagation pitfall."
    },
    {
        "id": "nlp-foundations-concept-check",
        "moduleId": "nlp-foundations",
        "title": "Natural Language Processing Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Natural Language Processing, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Natural Language Processing."
    },
    {
        "id": "nlp-foundations-implementation-task",
        "moduleId": "nlp-foundations",
        "title": "Natural Language Processing Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Natural Language Processing on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Natural Language Processing pitfall."
    },
    {
        "id": "information-theory-concept-check",
        "moduleId": "information-theory",
        "title": "Entropy Compare",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Compare the entropy of a fair coin and a coin that lands heads with probability 0.9.",
        "answer": "The fair coin has higher entropy because its outcome is less predictable."
    },
    {
        "id": "information-theory-implementation-task",
        "moduleId": "information-theory",
        "title": "Information Theory Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Information Theory on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Information Theory pitfall."
    },
    {
        "id": "contrastive-learning-concept-check",
        "moduleId": "contrastive-learning",
        "title": "Contrastive Learning Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Contrastive Learning, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Contrastive Learning."
    },
    {
        "id": "contrastive-learning-implementation-task",
        "moduleId": "contrastive-learning",
        "title": "Contrastive Learning Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Contrastive Learning on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Contrastive Learning pitfall."
    },
    {
        "id": "modern-cnn-architectures-concept-check",
        "moduleId": "modern-cnn-architectures",
        "title": "Modern CNN Architectures Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Modern CNN Architectures, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Modern CNN Architectures."
    },
    {
        "id": "modern-cnn-architectures-implementation-task",
        "moduleId": "modern-cnn-architectures",
        "title": "Modern CNN Architectures Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Modern CNN Architectures on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Modern CNN Architectures pitfall."
    },
    {
        "id": "cnn-vision-concept-check",
        "moduleId": "cnn-vision",
        "title": "CNNs and Vision Foundations Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for CNNs and Vision Foundations Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to CNNs and Vision Foundations Review."
    },
    {
        "id": "cnn-vision-implementation-task",
        "moduleId": "cnn-vision",
        "title": "CNNs and Vision Foundations Review Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for CNNs and Vision Foundations Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common CNNs and Vision Foundations Review pitfall."
    },
    {
        "id": "transformer-architectures-concept-check",
        "moduleId": "transformer-architectures",
        "title": "Transformer Architectures Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Transformer Architectures, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Transformer Architectures."
    },
    {
        "id": "transformer-architectures-implementation-task",
        "moduleId": "transformer-architectures",
        "title": "Transformer Architectures Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Transformer Architectures on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Transformer Architectures pitfall."
    },
    {
        "id": "transformers-concept-check",
        "moduleId": "transformers",
        "title": "Attention and Transformers Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Attention and Transformers Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Attention and Transformers Review."
    },
    {
        "id": "transformers-implementation-task",
        "moduleId": "transformers",
        "title": "Attention and Transformers Review Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Attention and Transformers Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Attention and Transformers Review pitfall."
    },
    {
        "id": "advanced-computer-vision-concept-check",
        "moduleId": "advanced-computer-vision",
        "title": "Advanced Computer Vision Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Advanced Computer Vision, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Advanced Computer Vision."
    },
    {
        "id": "advanced-computer-vision-implementation-task",
        "moduleId": "advanced-computer-vision",
        "title": "Advanced Computer Vision Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Advanced Computer Vision on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Advanced Computer Vision pitfall."
    },
    {
        "id": "generative-modeling-concept-check",
        "moduleId": "generative-modeling",
        "title": "Generative Modeling Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Generative Modeling, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Generative Modeling."
    },
    {
        "id": "generative-modeling-implementation-task",
        "moduleId": "generative-modeling",
        "title": "Generative Modeling Implementation Task",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Camp",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Generative Modeling on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Generative Modeling pitfall."
    },
    {
        "id": "nlp-generative-concept-check",
        "moduleId": "nlp-generative",
        "title": "NLP and Generative AI Review Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Advanced",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for NLP and Generative AI Review, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to NLP and Generative AI Review."
    },
    {
        "id": "nlp-generative-implementation-task",
        "moduleId": "nlp-generative",
        "title": "NLP and Generative AI Review Implementation Task",
        "source": "Custom",
        "difficulty": "Hard",
        "url": "",
        "tags": [
            "Advanced",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for NLP and Generative AI Review on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common NLP and Generative AI Review pitfall."
    },
    {
        "id": "statistical-learning-concept-check",
        "moduleId": "statistical-learning",
        "title": "Statistical Learning Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Advanced",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Statistical Learning, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Statistical Learning."
    },
    {
        "id": "statistical-learning-implementation-task",
        "moduleId": "statistical-learning",
        "title": "Statistical Learning Implementation Task",
        "source": "Custom",
        "difficulty": "Hard",
        "url": "",
        "tags": [
            "Advanced",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Statistical Learning on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Statistical Learning pitfall."
    },
    {
        "id": "efficient-attention-concept-check",
        "moduleId": "efficient-attention",
        "title": "Efficient Attention Mechanisms Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Advanced",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Efficient Attention Mechanisms, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Efficient Attention Mechanisms."
    },
    {
        "id": "efficient-attention-implementation-task",
        "moduleId": "efficient-attention",
        "title": "Efficient Attention Mechanisms Implementation Task",
        "source": "Custom",
        "difficulty": "Hard",
        "url": "",
        "tags": [
            "Advanced",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Efficient Attention Mechanisms on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Efficient Attention Mechanisms pitfall."
    },
    {
        "id": "reinforcement-learning-concept-check",
        "moduleId": "reinforcement-learning",
        "title": "One Bellman Update",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Advanced",
            "Advanced",
            "Concept"
        ],
        "prompt": "Given reward 2, gamma 0.9, and next-state max value 5, compute the Q-learning target.",
        "answer": "The target is 2 + 0.9 * 5 = 6.5."
    },
    {
        "id": "reinforcement-learning-implementation-task",
        "moduleId": "reinforcement-learning",
        "title": "Reinforcement Learning Fundamentals Implementation Task",
        "source": "Custom",
        "difficulty": "Hard",
        "url": "",
        "tags": [
            "Advanced",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Reinforcement Learning Fundamentals on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Reinforcement Learning Fundamentals pitfall."
    },
    {
        "id": "multimodal-learning-concept-check",
        "moduleId": "multimodal-learning",
        "title": "Multimodal Learning Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Advanced",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Multimodal Learning, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Multimodal Learning."
    },
    {
        "id": "multimodal-learning-implementation-task",
        "moduleId": "multimodal-learning",
        "title": "Multimodal Learning Implementation Task",
        "source": "Custom",
        "difficulty": "Hard",
        "url": "",
        "tags": [
            "Advanced",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Multimodal Learning on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Multimodal Learning pitfall."
    },
    {
        "id": "graph-neural-networks-concept-check",
        "moduleId": "graph-neural-networks",
        "title": "Graph Neural Networks Concept Check",
        "source": "Custom",
        "difficulty": "Normal",
        "url": "",
        "tags": [
            "Advanced",
            "Advanced",
            "Concept"
        ],
        "prompt": "Create a tiny example for Graph Neural Networks, solve it by hand, and explain which assumption or shape check matters most.",
        "answer": "A complete answer includes a toy input, the computed result, and one sentence connecting the result to Graph Neural Networks."
    },
    {
        "id": "graph-neural-networks-implementation-task",
        "moduleId": "graph-neural-networks",
        "title": "Graph Neural Networks Implementation Task",
        "source": "Custom",
        "difficulty": "Hard",
        "url": "",
        "tags": [
            "Advanced",
            "Implementation",
            "Notebook"
        ],
        "prompt": "Write a compact notebook cell or pseudocode block that demonstrates the core computation for Graph Neural Networks on a toy input.",
        "answer": "The implementation should run on a tiny input, print or state the expected shape/result, and include one comment about a common Graph Neural Networks pitfall."
    }
];

  const contests = [
    {
        "id": "round-1-foundations-sprint",
        "title": "Round 1 Foundations Sprint",
        "durationMinutes": 55,
        "description": "A short set covering math foundations, data processing, and first ML models.",
        "problemIds": [
            "vectors-matrices-concept-check",
            "probability-statistics-concept-check",
            "linear-regression-concept-check",
            "model-training-implementation-task"
        ]
    },
    {
        "id": "round-2-modeling-check",
        "title": "Round 2 Modeling Check",
        "durationMinutes": 60,
        "description": "Attention, evaluation, dimensionality reduction, and implementation discipline.",
        "problemIds": [
            "attention-mechanisms-concept-check",
            "model-evaluation-concept-check",
            "dimensionality-reduction-implementation-task",
            "pytorch-basics-implementation-task"
        ]
    },
    {
        "id": "camp-architecture-mix",
        "title": "Camp Architecture Mix",
        "durationMinutes": 70,
        "description": "Modern neural architectures, information theory, contrastive learning, and generative modeling.",
        "problemIds": [
            "information-theory-concept-check",
            "contrastive-learning-implementation-task",
            "transformer-architectures-concept-check",
            "generative-modeling-concept-check"
        ]
    },
    {
        "id": "advanced-frontier-set",
        "title": "Advanced Frontier Set",
        "durationMinutes": 75,
        "description": "Efficient attention, reinforcement learning, multimodal learning, and graph neural networks.",
        "problemIds": [
            "efficient-attention-concept-check",
            "reinforcement-learning-concept-check",
            "multimodal-learning-implementation-task",
            "graph-neural-networks-concept-check"
        ]
    }
];

  window.USAAIO_PROBLEMS = { problems, contests };
})();
