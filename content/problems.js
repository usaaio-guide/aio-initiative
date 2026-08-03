(function () {
  const problems = [
      {
          "id": "orientation-implementation-task",
          "moduleId": "data-handling-visualization",
          "title": "Pandas Data Cleaning and Summary Statistics",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=orientation",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Pandas data cleaning + summary statistics. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell checks all three answers (floats are checked with a small tolerance). All three must be correct to pass."
      },
      {
          "id": "notebooks-markdown-implementation-task",
          "moduleId": "data-handling-visualization",
          "title": "Exploratory Data Analysis Practice",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=notebooks-markdown",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Exploratory data analysis with pandas (correlation, group comparison). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the ground truth and checks all three answers (floats with tolerance)."
      },
      {
          "id": "python-core-implementation-task",
          "moduleId": "programming-essentials",
          "title": "Core Python Data Processing Practice",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=python-core",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Core Python: dicts, loops, comprehensions (no pandas). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the ground truth independently and checks all three answers."
      },
      {
          "id": "vectors-matrices-implementation-task",
          "moduleId": "vectors-norms-projection",
          "title": "Nearest-Centroid Classifier From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=vectors-matrices",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "NumPy vector arithmetic: means, norms, broadcasting (no sklearn). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "linear-transformations-eigen-implementation-task",
          "moduleId": "matrices-eigenvalues",
          "title": "Power Iteration for the Dominant Eigenvector",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=linear-transformations-eigen",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Power iteration (repeated matrix-vector products + normalization). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Eigenvalue must be within 0.1% of the truth and your eigenvector must satisfy |cosine similarity| > 0.999 with the true one."
      },
      {
          "id": "linear-algebra-implementation-task",
          "moduleId": "vectors-norms-projection",
          "title": "Least Squares by the Normal Equations",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=linear-algebra",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Normal equations / `np.linalg.solve` (no sklearn estimators). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "matrix-calculus-implementation-task",
          "moduleId": "matrix-calculus",
          "title": "Gradient Checking with Finite Differences",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=matrix-calculus",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Chain rule on matrices; verify against finite differences. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell runs a central-difference gradient check on every parameter. Maximum relative error must be below 1e-4."
      },
      {
          "id": "probability-statistics-implementation-task",
          "moduleId": "probability",
          "title": "Gaussian Naive Bayes From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=probability-statistics",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Bayes' rule with Gaussian likelihoods and log-probabilities. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "calculus-foundations-implementation-task",
          "moduleId": "calculus-for-learning",
          "title": "Curve Fitting with Gradient Descent",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=calculus-foundations",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Batch gradient descent on MSE (no closed form, no sklearn). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "data-processing-implementation-task",
          "moduleId": "data-processing-features",
          "title": "Data Preprocessing Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=data-processing",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Missing-value handling, type coercion, categorical encoding, scaling. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "numpy-pandas-implementation-task",
          "moduleId": "data-handling-visualization",
          "title": "Pandas GroupBy and Vectorization Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=numpy-pandas",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Pandas groupby / value_counts / boolean masks (no Python loops over rows). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the truth and checks all four answers."
      },
      {
          "id": "classical-ml-overview-implementation-task",
          "moduleId": "linear-regression",
          "title": "Classical ML Baseline Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=classical-ml-overview",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Any classical scikit-learn model + a validation split. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "linear-regression-implementation-task",
          "moduleId": "linear-regression",
          "title": "Ridge Regression Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=linear-regression",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Ridge (L2-regularized) linear regression. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "logistic-regression-implementation-task",
          "moduleId": "logistic-regression",
          "title": "Logistic Regression by Gradient Descent",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=logistic-regression",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Sigmoid + binary cross-entropy + your own gradient descent loop. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "knn-implementation-task",
          "moduleId": "k-nearest-neighbours",
          "title": "k-Nearest Neighbors From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=knn",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "K-nearest neighbors with feature standardization (no sklearn). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "decision-trees-implementation-task",
          "moduleId": "decision-trees",
          "title": "Decision Tree Classification Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=decision-trees",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Decision tree with depth tuning (sklearn allowed). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "random-forests-implementation-task",
          "moduleId": "ensemble-methods",
          "title": "Random Forest Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=random-forests",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Random forest (bagging + feature subsampling). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "gradient-boosting-implementation-task",
          "moduleId": "ensemble-methods",
          "title": "Gradient Boosting Regression Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=gradient-boosting",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Gradient-boosted trees for regression. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "neural-networks-implementation-task",
          "moduleId": "neural-networks",
          "title": "Multilayer Perceptron Classification Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=neural-networks",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "A small multilayer perceptron (sklearn MLP or PyTorch). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "model-training-implementation-task",
          "moduleId": "bias-variance-and-model-selection",
          "title": "Overfitting and Model Selection Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=model-training",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Train/validation discipline + model-complexity selection. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "past-problems-implementation-task",
          "moduleId": "classification-metrics",
          "title": "End-to-End Tabular Contest Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=past-problems",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Full contest workflow: clean → validate → model → predict. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "calculus-optimization-implementation-task",
          "moduleId": "stochastic-and-nonconvex-optimization",
          "title": "Adam Optimizer From Scratch",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=calculus-optimization",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Momentum / Adam optimizer implemented from scratch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell checks that `f(w_opt) < 0.01` (plain GD with a safe learning rate stalls far above this)."
      },
      {
          "id": "attention-mechanisms-implementation-task",
          "moduleId": "attention-mechanisms",
          "title": "Scaled Dot-Product Attention with a Causal Mask",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=attention-mechanisms",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Softmax attention with a causal mask, implemented in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "mha-gqa-implementation-task",
          "moduleId": "kv-cache-and-attention-variants",
          "title": "Grouped-Query Attention Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=mha-gqa",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Multi-head reshaping + KV-head sharing (GQA) in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "mla-implementation-task",
          "moduleId": "kv-cache-and-attention-variants",
          "title": "Multi-Head Latent Attention Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=mla",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Low-rank latent compression of keys/values (DeepSeek-style MLA) in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "linear-attention-round2-implementation-task",
          "moduleId": "linear-attention",
          "title": "Linear Attention Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=linear-attention-round2",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Kernel feature maps (elu+1) and associativity of matrix products. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference (computed the slow O(n²) way, which is mathematically identical) must be below 1e-8."
      },
      {
          "id": "advanced-linear-algebra-implementation-task",
          "moduleId": "singular-value-decomposition",
          "title": "Matrix Completion with Truncated SVD",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=advanced-linear-algebra",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Iterative truncated-SVD imputation (soft-impute style). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. RMSE over the missing entries must be below 0.5 — mean-filling scores roughly 3, so the low-rank structure has to do the work."
      },
      {
          "id": "advanced-optimization-implementation-task",
          "moduleId": "optimizers",
          "title": "Ill-Conditioned Optimization Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=advanced-optimization",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Feature normalization / momentum / Adam for badly scaled problems. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "dimensionality-reduction-implementation-task",
          "moduleId": "principal-component-analysis",
          "title": "PCA From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dimensionality-reduction",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "PCA via eigendecomposition of the covariance matrix (no sklearn PCA). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "clustering-implementation-task",
          "moduleId": "k-means-clustering",
          "title": "k-Means From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=clustering",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Lloyd's algorithm + k-means++-style restarts (no sklearn KMeans). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Adjusted Rand Index vs the hidden truth must be ≥ 0.75."
      },
      {
          "id": "unsupervised-implementation-task",
          "moduleId": "density-based-clustering",
          "title": "Unsupervised Anomaly Detection Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=unsupervised",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Unsupervised anomaly detection (PCA reconstruction / IsolationForest / distances). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. F1 score on the anomaly class must be ≥ 0.6."
      },
      {
          "id": "convolutional-neural-networks-implementation-task",
          "moduleId": "convolutional-neural-networks",
          "title": "Convolution and Pooling From Scratch",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=convolutional-neural-networks",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implementing convolution, ReLU, and max-pooling with NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell computes the exact reference result with an independent implementation and requires agreement to within 1e-6."
      },
      {
          "id": "computer-vision-round2-implementation-task",
          "moduleId": "convolutional-neural-networks",
          "title": "Data Augmentation Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=computer-vision-round2",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Data augmentation (random shifts) for distribution shift. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "transformer-fundamentals-implementation-task",
          "moduleId": "transformer-block",
          "title": "Sinusoidal Positional Encoding Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=transformer-fundamentals",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implementing the sin/cos positional-encoding formula from the paper. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference matrix must be below 1e-9."
      },
      {
          "id": "model-evaluation-implementation-task",
          "moduleId": "classification-metrics",
          "title": "Class Imbalance and F1 Optimization Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=model-evaluation",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Class imbalance handling + decision-threshold tuning for F1. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell reports precision, recall, and F1 on the test set; F1 must reach the target. Accuracy is shown only to make a point."
      },
      {
          "id": "autoencoders-representation-implementation-task",
          "moduleId": "autoencoders",
          "title": "Autoencoder Anomaly Detection Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=autoencoders-representation",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "An autoencoder (PyTorch) or linear bottleneck; score = reconstruction error. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. ROC-AUC of your scores against the hidden flags must be ≥ 0.85."
      },
      {
          "id": "classic-models-implementation-task",
          "moduleId": "neural-networks",
          "title": "Perceptron From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=classic-models",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "The perceptron learning rule, implemented from scratch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "sklearn-workflow-implementation-task",
          "moduleId": "data-processing-features",
          "title": "Scikit-Learn Pipeline Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=sklearn-workflow",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Pipeline + ColumnTransformer (imputation, encoding, scaling in one object). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "pytorch-basics-implementation-task",
          "moduleId": "pytorch-essentials",
          "title": "PyTorch Training Loop Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=pytorch-basics",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Torch tensors, `nn.Sequential`, an optimizer, and a training loop. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "contest-strategy-implementation-task",
          "moduleId": "classification-metrics",
          "title": "Contest Baseline Workflow Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=contest-strategy",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Time-boxed workflow: majority baseline → simple model → one upgrade. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "backprop-mlp-implementation-task",
          "moduleId": "neural-networks",
          "title": "Backpropagation From Scratch",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=backprop-mlp",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "A NumPy MLP with hand-written forward and backward passes. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "nlp-foundations-implementation-task",
          "moduleId": "tokenization",
          "title": "TF-IDF Text Classification Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=nlp-foundations",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "TF-IDF / bag-of-n-grams + linear classifier. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "information-theory-implementation-task",
          "moduleId": "information-theory",
          "title": "Mutual Information Feature Selection Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=information-theory",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Entropy & mutual information estimation via histogram binning. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "contrastive-learning-implementation-task",
          "moduleId": "contrastive-learning",
          "title": "Contrastive Embedding Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=contrastive-learning",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Metric/contrastive embedding + nearest-neighbor classification. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "modern-cnn-architectures-implementation-task",
          "moduleId": "hierarchical-vision-architectures",
          "title": "Residual CNN Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=modern-cnn-architectures",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "A small ResNet-style CNN (residual blocks) in PyTorch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "cnn-vision-implementation-task",
          "moduleId": "convolutional-neural-networks",
          "title": "CNN Image Classification Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=cnn-vision",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "A small CNN (PyTorch), or a well-tuned MLP, on synthetic images. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "transformer-architectures-implementation-task",
          "moduleId": "transformer-architecture-families",
          "title": "Causal Language Modeling Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=transformer-architectures",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Causal language modeling on synthetic sequences (PyTorch), or careful context analysis. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell (~0.86 is optimal)."
      },
      {
          "id": "transformers-implementation-task",
          "moduleId": "transformer-architecture-families",
          "title": "Transformer Sequence Classification Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=transformers",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "A small sequence model (transformer encoder / embedding pooling) in PyTorch. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "advanced-computer-vision-implementation-task",
          "moduleId": "object-detection",
          "title": "Object Localization Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=advanced-computer-vision",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Coordinate regression / detection on images. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Mean Euclidean error over the test set must be below 1.5 pixels."
      },
      {
          "id": "generative-modeling-implementation-task",
          "moduleId": "gaussian-mixture-models",
          "title": "Gaussian Mixture EM Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=generative-modeling",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "The Expectation-Maximization algorithm with full covariances (NumPy). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Adjusted Rand Index vs the hidden truth must be ≥ 0.70."
      },
      {
          "id": "nlp-generative-implementation-task",
          "moduleId": "language-modelling-and-decoding",
          "title": "Character-Level Language Model Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=nlp-generative",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "N-gram counts with backoff (or a tiny neural LM) at character level. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Next-character accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "statistical-learning-implementation-task",
          "moduleId": "bias-variance-and-model-selection",
          "title": "Bias-Variance and Cross-Validation Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=statistical-learning",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Cross-validation over model complexity (degree × regularization grid). Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "efficient-attention-implementation-task",
          "moduleId": "sparse-and-long-context-attention",
          "title": "Sliding-Window Attention Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=efficient-attention",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Local (windowed) causal attention masks in NumPy. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "reinforcement-learning-implementation-task",
          "moduleId": "temporal-difference-learning",
          "title": "Tabular Q-Learning Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=reinforcement-learning",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Tabular Q-learning with epsilon-greedy exploration. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell runs your greedy policy for 300 fresh episodes and requires an average return ≥ 5.0 (the optimal policy scores ≈ 8; random scores ≈ −15)."
      },
      {
          "id": "multimodal-learning-implementation-task",
          "moduleId": "multimodal-alignment",
          "title": "Multimodal Feature Fusion Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=multimodal-learning",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Feature fusion: combine image and tabular inputs in one model. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "graph-neural-networks-implementation-task",
          "moduleId": "message-passing-neural-networks",
          "title": "Graph Message Passing Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=graph-neural-networks",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Neighborhood feature propagation (the core GNN operation) + a classifier. Write your solution in the marked cell, then run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "theory-vectors-norms-projections",
          "moduleId": "vectors-norms-projection",
          "title": "Vectors, Norms, and Orthogonal Projection",
          "source": "USAAIO-style",
          "difficulty": "Easy",
          "url": "/theory/?id=theory-vectors-norms-projections",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Project a vector onto a direction by hand, prove the leftover residual is orthogonal to it, and write the same computation as vectorized NumPy. 9 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-matrix-linear-maps",
          "moduleId": "matrices-eigenvalues",
          "title": "Matrices as Linear Maps, Rank, and Outer-Product Decomposition",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-matrix-linear-maps",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Recover a matrix from the linear map it performs, find its rank and null space, and split it into the fewest possible rank-one pieces. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-eigen-spectral",
          "moduleId": "matrices-eigenvalues",
          "title": "Eigenvalues, Eigenvectors, and the Spectral Theorem",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-eigen-spectral",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part"
          ],
          "prompt": "Diagonalize a small symmetric matrix by hand, prove its eigenvectors are orthogonal, and derive how fast power iteration converges. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-svd-lowrank",
          "moduleId": "singular-value-decomposition",
          "title": "SVD, the Frobenius Norm, and Optimal Low-Rank Approximation",
          "source": "USAAIO-style",
          "difficulty": "Hard",
          "url": "/theory/?id=theory-svd-lowrank",
          "tags": [
              "Theory",
              "Round 2",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Link the SVD of an embedding matrix to the eigenvalues of its similarity matrix, then derive the best low-rank approximation and its exact error. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-matrix-calculus-gradients",
          "moduleId": "matrix-calculus",
          "title": "Matrix Calculus: Derivatives, Gradients, and Hessians",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-matrix-calculus-gradients",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Differentiate tanh and the sigmoid, derive the gradient and Hessian of the mean squared error, then implement that gradient with no loops and no np.linalg. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-chain-rule-activations",
          "moduleId": "calculus-for-learning",
          "title": "The Chain Rule, Softmax, and Cross-Entropy",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-chain-rule-activations",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Derive the softmax Jacobian, show that softmax with cross-entropy collapses to predicted minus actual, and write a softmax that cannot overflow. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-probability-bayes",
          "moduleId": "probability",
          "title": "Bayes' Rule, Conditional Independence, and Naive Bayes",
          "source": "USAAIO-style",
          "difficulty": "Easy",
          "url": "/theory/?id=theory-probability-bayes",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part"
          ],
          "prompt": "Apply Bayes' rule to a screening test, then build a Naive Bayes classifier and count what its independence assumption buys you. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-expectation-mle",
          "moduleId": "statistics-sampling",
          "title": "Expectation, Variance, and Maximum Likelihood",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-expectation-mle",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Derive the maximum likelihood estimators for a Gaussian and a Bernoulli, show the variance estimate is biased, and connect least squares to Gaussian noise. 8 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-hoeffding-generalization",
          "moduleId": "pac-learning-and-vc-dimension",
          "title": "Hoeffding's Inequality and Generalization",
          "source": "USAAIO-style",
          "difficulty": "Hard",
          "url": "/theory/?id=theory-hoeffding-generalization",
          "tags": [
              "Theory",
              "Advanced",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Bound the gap between test error and true error, invert the bound to size a test set, then extend it with a union bound over many candidate models. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-convexity-gradient-descent",
          "moduleId": "convex-optimization",
          "title": "Convexity, Gradient Descent, and Step Sizes",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-convexity-gradient-descent",
          "tags": [
              "Theory",
              "Round 2",
              "Multi-part"
          ],
          "prompt": "Prove a convex function has no bad local minima, derive the exact step sizes that converge on a quadratic, and tie the speed to the condition number. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-linear-regression-ols",
          "moduleId": "linear-regression",
          "title": "Linear Regression: Normal Equations and Geometry",
          "source": "USAAIO-style",
          "difficulty": "Easy",
          "url": "/theory/?id=theory-linear-regression-ols",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Derive the normal equations, prove the hat matrix is an orthogonal projection, and fit a three-point dataset entirely by hand. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-regularization-ridge-lasso",
          "moduleId": "linear-regression",
          "title": "Ridge, Lasso, and Where Sparsity Comes From",
          "source": "USAAIO-style",
          "difficulty": "Hard",
          "url": "/theory/?id=theory-regularization-ridge-lasso",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Derive the ridge solution and read it through the SVD, then derive the soft-thresholding rule that makes Lasso coefficients exactly zero. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-logistic-regression-crossentropy",
          "moduleId": "logistic-regression",
          "title": "Logistic Regression, Log-Odds, and Convexity",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-logistic-regression-crossentropy",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Derive the gradient and Hessian of logistic regression, prove the loss is convex, and show why perfectly separable data has no solution. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-bias-variance-cv",
          "moduleId": "bias-variance-and-model-selection",
          "title": "The Bias-Variance Decomposition and Cross-Validation",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-bias-variance-cv",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part"
          ],
          "prompt": "Derive the bias-variance decomposition, then pick a sound cross-validation scheme and find the leak in a flawed one. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-classification-metrics",
          "moduleId": "classification-metrics",
          "title": "Confusion Matrices, Precision, Recall, and F1",
          "source": "USAAIO-style",
          "difficulty": "Easy",
          "url": "/theory/?id=theory-classification-metrics",
          "tags": [
              "Theory",
              "Round 2",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Compute accuracy, precision, recall, and F1 from one confusion matrix, and show why accuracy is the wrong metric on imbalanced data. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-knn-curse",
          "moduleId": "k-nearest-neighbours",
          "title": "k-Nearest Neighbors and the Curse of Dimensionality",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-knn-curse",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Work out what k-nearest-neighbors costs, how k trades bias against variance, and why distances stop meaning anything in high dimensions. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-decision-trees-entropy",
          "moduleId": "decision-trees",
          "title": "Entropy, Information Gain, and Decision Trees",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-decision-trees-entropy",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Compute entropy and information gain for a candidate split, prove the gain is never negative, and show how an ID column breaks the criterion. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-kmeans-lloyd",
          "moduleId": "k-means-clustering",
          "title": "k-Means, Lloyd's Algorithm, and Why It Converges",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-kmeans-lloyd",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Prove both steps of Lloyd's algorithm decrease the distortion, run one iteration by hand, and explain why it still lands on the wrong clustering. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-pca-variance",
          "moduleId": "principal-component-analysis",
          "title": "PCA from Variance Maximization",
          "source": "USAAIO-style",
          "difficulty": "Hard",
          "url": "/theory/?id=theory-pca-variance",
          "tags": [
              "Theory",
              "Round 2",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Derive the first principal component two ways, by maximizing variance and by minimizing reconstruction error, then prove the two agree. 6 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-mlp-backprop-init",
          "moduleId": "neural-networks",
          "title": "MLPs: Parameter Counting, Backpropagation, and Initialization",
          "source": "USAAIO-style",
          "difficulty": "Hard",
          "url": "/theory/?id=theory-mlp-backprop-init",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Count an MLP's parameters, derive the backpropagation recursions, and derive the weight initialization that keeps signal variance stable with depth. 7 parts, each with its own grading instruction. Solutions revealed part by part.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      }
  ];

  const contests = [
      {
          "id": "round-1-foundations-sprint",
          "title": "Round 1 Foundations Sprint",
          "durationMinutes": 55,
          "description": "A short set covering math foundations, data processing, and first ML models.",
          "problemIds": [
              "vectors-matrices-implementation-task",
              "probability-statistics-implementation-task",
              "linear-regression-implementation-task",
              "model-training-implementation-task"
          ]
      },
      {
          "id": "round-2-modeling-check",
          "title": "Round 2 Modeling Check",
          "durationMinutes": 60,
          "description": "Attention, evaluation, dimensionality reduction, and implementation discipline.",
          "problemIds": [
              "attention-mechanisms-implementation-task",
              "model-evaluation-implementation-task",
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
              "information-theory-implementation-task",
              "contrastive-learning-implementation-task",
              "transformer-architectures-implementation-task",
              "generative-modeling-implementation-task"
          ]
      },
      {
          "id": "advanced-frontier-set",
          "title": "Advanced Frontier Set",
          "durationMinutes": 75,
          "description": "Efficient attention, reinforcement learning, multimodal learning, and graph neural networks.",
          "problemIds": [
              "efficient-attention-implementation-task",
              "reinforcement-learning-implementation-task",
              "multimodal-learning-implementation-task",
              "graph-neural-networks-implementation-task"
          ]
      }
  ];

  window.USAAIO_PROBLEMS = { problems, contests };
})();
