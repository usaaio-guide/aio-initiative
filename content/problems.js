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
      },
      {
          "id": "py1-sensor-gaps",
          "moduleId": "programming-essentials",
          "title": "The Greenhouse With Flaky Sensors",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=py1-sensor-gaps",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Clean a sensor matrix with scattered NaNs: NaN-aware column statistics, mean imputation, then standardization using the pre-imputation statistics. NumPy only, no row loops.",
          "answer": "Auto-graded inside the notebook. Column means, standard deviations, and the cleaned matrix must match the reference to 1e-6."
      },
      {
          "id": "py1-drawdown",
          "moduleId": "programming-essentials",
          "title": "Worst Week on the Leaderboard",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=py1-drawdown",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Rank 200 training curves by their worst peak-to-trough regression using np.maximum.accumulate, with no Python loop over steps.",
          "answer": "Auto-graded inside the notebook. The length-200 drawdown array must match the reference to 1e-9."
      },
      {
          "id": "py2-merge-audit",
          "moduleId": "data-handling-visualization",
          "title": "The Join That Lost Half the Orders",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=py2-merge-audit",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook",
              "pandas"
          ],
          "prompt": "Rebuild a revenue report after a bad inner join dropped orders: left-join a partial price catalogue, count unpriced orders, and total revenue by region without turning missing prices into zeros.",
          "answer": "Auto-graded inside the notebook. Order counts must match exactly and per-region revenue to 1e-6."
      },
      {
          "id": "py2-session-buckets",
          "moduleId": "data-handling-visualization",
          "title": "Sessionizing a Ragged Event Log",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=py2-session-buckets",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook",
              "pandas"
          ],
          "prompt": "Sessionize an unsorted clickstream: split each user's events wherever the gap exceeds 30 minutes, using a cumulative sum over a boolean rather than a Python loop.",
          "answer": "Auto-graded inside the notebook. Session count and largest session must match exactly, mean duration to 1e-6."
      },
      {
          "id": "py3-batched-forward",
          "moduleId": "pytorch-essentials",
          "title": "Shapes, Broadcasting, and One Off-By-One Axis",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=py3-batched-forward",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Write one batched forward pass by hand \u2014 linear layer, numerically stable softmax, cross-entropy, and the softmax+CE gradient \u2014 on logits large enough that the naive exp overflows.",
          "answer": "Auto-graded inside the notebook. Probabilities, loss, and dZ must match the reference to 1e-6 with no NaNs."
      },
      {
          "id": "ma1-rank-deficient-projection",
          "moduleId": "vectors-norms-projection",
          "title": "Projecting Onto a Basis That Isn't One",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ma1-rank-deficient-projection",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Project a signal onto the span of five reference signals when one is an exact combination of two others, so the normal equations are singular. Use the pseudo-inverse or an orthonormal basis.",
          "answer": "Auto-graded inside the notebook. The projection must match to 1e-6, the rank exactly, and the residual must be orthogonal to every column."
      },
      {
          "id": "ma1-cosine-dedup",
          "moduleId": "vectors-norms-projection",
          "title": "Near-Duplicate Hunting With Cosine Similarity",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=ma1-cosine-dedup",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Find near-duplicate documents by cosine similarity when lengths vary 100x and five documents are all-zero, so the obvious normalization divides by zero.",
          "answer": "Auto-graded inside the notebook. Zero-row and duplicate-pair counts must match exactly, the maximum similarity to 1e-6, with no NaNs."
      },
      {
          "id": "ma2-pagerank-dangling",
          "moduleId": "matrices-eigenvalues",
          "title": "Power Iteration and the Pages That Link Nowhere",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ma2-pagerank-dangling",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute PageRank by power iteration on a crawl with 30 dead-end pages, patching the all-zero columns to uniform so probability mass stops leaking.",
          "answer": "Auto-graded inside the notebook. The rank vector must match to 1e-8 and sum to 1; the top-5 indices must match exactly."
      },
      {
          "id": "ma2-spectral-reconstruct",
          "moduleId": "matrices-eigenvalues",
          "title": "A Covariance Matrix With a Negative Eigenvalue",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ma2-spectral-reconstruct",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Repair a covariance matrix whose rounding left negative eigenvalues: use eigh, clip to the nearest PSD matrix, and build the rank-10 truncation.",
          "answer": "Auto-graded inside the notebook. Matrices must match to 1e-8, the negative count exactly, and the repaired matrix must have no negative eigenvalues."
      },
      {
          "id": "ma3-step-size-sweet-spot",
          "moduleId": "calculus-for-learning",
          "title": "The Finite Difference That Gets Worse As h Shrinks",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ma3-step-size-sweet-spot",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Sweep 40 step sizes to find where finite-difference error stops improving and roundoff takes over, and confirm the central difference's extra order of accuracy.",
          "answer": "Auto-graded inside the notebook. Error curves must match to 1e-6 and the central difference must beat the forward one at its optimum."
      },
      {
          "id": "ma3-safeguarded-newton",
          "moduleId": "calculus-for-learning",
          "title": "Newton's Method Runs Away",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ma3-safeguarded-newton",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Plain Newton diverges from this starting point because the function flattens out. Implement safeguarded Newton \u2014 Newton step inside the bracket, bisection when it escapes \u2014 and show the difference.",
          "answer": "Auto-graded inside the notebook. The root must match to 1e-8 with |g(root)| under 1e-10, and plain Newton must be shown to diverge."
      },
      {
          "id": "ma4-two-layer-grads",
          "moduleId": "matrix-calculus",
          "title": "Backprop by Hand, Checked Against Finite Differences",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ma4-two-layer-grads",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Derive and implement every gradient of a two-layer tanh network with softmax cross-entropy, then have the notebook check each one against central differences.",
          "answer": "Auto-graded inside the notebook. All four gradients must agree with a numerical estimate to 1e-5."
      },
      {
          "id": "ma4-jacobian-tricks",
          "moduleId": "matrix-calculus",
          "title": "Three Jacobians You Should Never Build",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ma4-jacobian-tricks",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement Jacobian-vector products for tanh, a linear map, and softmax at width 2000 without ever forming the 4-million-entry Jacobian.",
          "answer": "Auto-graded inside the notebook. Each JVP must match a central-difference directional derivative to 1e-5."
      },
      {
          "id": "ps1-two-tests",
          "moduleId": "probability",
          "title": "Two Tests, One Rare Disease",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=ps1-two-tests",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Work the base-rate fallacy in odds form: posterior after one positive screening test, after a second conditionally independent one, and the false-to-true positive ratio.",
          "answer": "Auto-graded inside the notebook. All three quantities must match to a relative tolerance of 1e-6."
      },
      {
          "id": "ps1-monte-carlo-ci",
          "moduleId": "probability",
          "title": "How Many Samples Before You Believe It",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ps1-monte-carlo-ci",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Estimate a tail probability for a sum of 20 Gamma latencies by simulation, then report its standard error, 95% interval, and the sample size needed to halve the width.",
          "answer": "Auto-graded inside the notebook. The estimate must land within Monte Carlo tolerance of truth and the derived quantities must be internally consistent."
      },
      {
          "id": "ps2-bootstrap-median",
          "moduleId": "statistics-sampling",
          "title": "A Confidence Interval With No Formula",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ps2-bootstrap-median",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Build a 95% bootstrap percentile interval for a median latency, and show why the interval is not symmetric around the sample median.",
          "answer": "Auto-graded inside the notebook. The median, interval endpoints, bootstrap standard error, and asymmetry must match the reference to 1e-6."
      },
      {
          "id": "ps2-peeking",
          "moduleId": "statistics-sampling",
          "title": "The A/B Test You Checked Too Often",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ps2-peeking",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Simulate 4,000 A/B tests with zero true effect, peek 20 times each, and measure how far repeated significance testing inflates the false-positive rate above the nominal 5%.",
          "answer": "Auto-graded inside the notebook. Both rates and their ratio must match the reference, and the peeking rate must land well above 0.05."
      },
      {
          "id": "ml1-leaky-scaler",
          "moduleId": "data-processing-features",
          "title": "The Scaler That Saw the Test Set",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml1-leaky-scaler",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Measure preprocessing leakage directly: standardize before the split versus inside each fold, on a wide noisy dataset where the difference is large.",
          "answer": "Auto-graded inside the notebook. Both cross-validated accuracies must match the reference to 1e-6 and the leaky estimate must be the optimistic one."
      },
      {
          "id": "ml1-unseen-categories",
          "moduleId": "data-processing-features",
          "title": "The Category That Only Exists in Production",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml1-unseen-categories",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Build a frequency encoder that survives production: fold rare training levels and never-before-seen test levels into one bucket instead of raising KeyError.",
          "answer": "Auto-graded inside the notebook. Level and row counts must match exactly and the encoded test vector to 1e-9."
      },
      {
          "id": "ml2-ridge-path",
          "moduleId": "linear-regression",
          "title": "Do Not Penalize the Intercept",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml2-ridge-path",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Fit a ridge path in closed form with an unpenalized intercept, select lambda on validation, and verify the model is invariant to shifting the target by a constant.",
          "answer": "Auto-graded inside the notebook. The validation curve, chosen lambda, and test RMSE must match to 1e-6, and the shift-invariance check must pass."
      },
      {
          "id": "ml2-huber-irls",
          "moduleId": "linear-regression",
          "title": "Five Bad Rows Ruin Least Squares",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml2-huber-irls",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Five rows corrupted by 1000x wreck least squares. Fit Huber regression by iteratively reweighted least squares and measure how much closer it lands to the true coefficients.",
          "answer": "Auto-graded inside the notebook. Both coefficient vectors must match to 1e-5 and the Huber fit must be at least 10x closer to truth."
      },
      {
          "id": "ml3-newton-separable",
          "moduleId": "logistic-regression",
          "title": "Logistic Regression Refuses to Converge",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml3-newton-separable",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "On separable data the unpenalized logistic MLE does not exist. Run Newton's method both ways and show the ridge term is what restores a finite optimum.",
          "answer": "Auto-graded inside the notebook. The penalized fit must match the reference to 1e-5, and the unpenalized norm must be shown to diverge."
      },
      {
          "id": "ml3-threshold-tuning",
          "moduleId": "logistic-regression",
          "title": "Accuracy Says 99%, and the Model Is Useless",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml3-threshold-tuning",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "At a 1.2% base rate the default 0.5 threshold catches almost nothing. Keep the logistic model, sweep the threshold for F1, and watch accuracy fall as the model becomes useful.",
          "answer": "Auto-graded inside the notebook. All five quantities must match to 1e-6, with tuned F1 above the default and accuracy below it."
      },
      {
          "id": "ml4-weighted-knn-ties",
          "moduleId": "k-nearest-neighbours",
          "title": "Even k, Two Classes, and a Coin Flip",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml4-weighted-knn-ties",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "With even k and two classes, 4-4 votes are decided by an arbitrary tiebreak. Count the ties, then replace the vote with inverse-distance weighting.",
          "answer": "Auto-graded inside the notebook. Tie count and both accuracies must match the reference, and ties must actually occur."
      },
      {
          "id": "ml4-knn-regression-k",
          "moduleId": "k-nearest-neighbours",
          "title": "Choosing k Without Fooling Yourself",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml4-knn-regression-k",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Sweep k for k-NN regression and compare training error against 5-fold cross-validated error, showing why zero training error at k=1 measures nothing.",
          "answer": "Auto-graded inside the notebook. Both error curves and the selected k must match the reference to 1e-6."
      },
      {
          "id": "ml5-nested-cv",
          "moduleId": "bias-variance-and-model-selection",
          "title": "The Score You Get From Tuning on Your Test Set",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml5-nested-cv",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "With labels that are pure noise, compare flat cross-validation over 40 hyperparameters against nested cross-validation, and measure the selection optimism.",
          "answer": "Auto-graded inside the notebook. Both estimates must match to 1e-6, with the flat estimate optimistic and the nested one near chance."
      },
      {
          "id": "ml6-hinge-subgradient",
          "moduleId": "support-vector-machines",
          "title": "A Loss With a Corner In It",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml6-hinge-subgradient",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Train a linear SVM by subgradient descent on the hinge loss, handling the non-differentiable corner at the margin, and check the result against sklearn's solver.",
          "answer": "Auto-graded inside the notebook. Weights, bias, objective, and accuracy must match to 1e-5 and land within 3 points of LinearSVC."
      },
      {
          "id": "ml6-support-vectors",
          "moduleId": "support-vector-machines",
          "title": "Throw Away 96% of the Data, Keep the Same Model",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml6-support-vectors",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Fit a linear SVM, keep only the support vectors, refit, and verify the decision function is unchanged \u2014 the solution depends on a small fraction of the data.",
          "answer": "Auto-graded inside the notebook. Support counts must match exactly and the two decision functions must agree to within solver tolerance."
      },
      {
          "id": "ml7-kernel-ridge-median",
          "moduleId": "kernel-methods",
          "title": "Picking the RBF Bandwidth Without a Grid Search",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml7-kernel-ridge-median",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement kernel ridge regression from the normal equations and set the RBF bandwidth with the median heuristic, checking it against a full grid search.",
          "answer": "Auto-graded inside the notebook. The bandwidth and all RMSEs must match to 1e-6 and the heuristic must land within a factor of two of the best grid value."
      },
      {
          "id": "ml7-random-features",
          "moduleId": "kernel-methods",
          "title": "Faking a Kernel With 400 Random Numbers",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml7-random-features",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Approximate an RBF kernel with 400 random Fourier features and measure the Gram-matrix error, getting the sqrt(2/D) normalization right.",
          "answer": "Auto-graded inside the notebook. Errors and the diagonal mean must match the reference to 1e-6, with mean error below 0.05."
      },
      {
          "id": "ml8-id-column-split",
          "moduleId": "decision-trees",
          "title": "The Feature That Splits Everything Perfectly",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml8-id-column-split",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement multi-way information gain and watch a unique customer-ID column score the maximum possible gain, then find out which of gain ratio and a minimum branch size actually defeats it.",
          "answer": "Auto-graded inside the notebook. Gains and gain ratios must match to 1e-9, with raw gain picking the ID, gain ratio cutting its lead 10x without dethroning it, and the minimum branch size rejecting it."
      },
      {
          "id": "ml9-bagging-variance",
          "moduleId": "ensemble-methods",
          "title": "Bagging Cuts Variance, Not Bias",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml9-bagging-variance",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Estimate bias and variance separately over 60 training sets for a single deep tree and for a 25-tree bag, and show which term bagging actually reduces.",
          "answer": "Auto-graded inside the notebook. All four components must match to 1e-6, with variance down at least 40% and squared bias negligible throughout."
      },
      {
          "id": "ml9-boosting-shrinkage",
          "moduleId": "ensemble-methods",
          "title": "Boosting Without the Brakes",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml9-boosting-shrinkage",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Build gradient boosting from stumps at learning rates 1.0 and 0.1, and show shrinkage reaches a lower test minimum while needing far more rounds.",
          "answer": "Auto-graded inside the notebook. Both test curves and their minima must match to 1e-6, with shrinkage winning and converging more slowly."
      },
      {
          "id": "ml10-kmeans-init",
          "moduleId": "k-means-clustering",
          "title": "Same Algorithm, Twenty Different Answers",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml10-kmeans-init",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Run Lloyd's algorithm 40 times from random starts and 40 times from k-means++ starts, and compare the spread of final inertias.",
          "answer": "Auto-graded inside the notebook. Both inertia arrays and their summaries must match to 1e-6, with k-means++ the more stable initialization."
      },
      {
          "id": "ml11-elliptical-clusters",
          "moduleId": "gaussian-mixture-models",
          "title": "Clusters That Are Not Round",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml11-elliptical-clusters",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "On two elongated diagonal clusters, compare k-means, a full-covariance Gaussian mixture, and a spherical one by adjusted Rand index to isolate what actually fails.",
          "answer": "Auto-graded inside the notebook. All three scores must match to 1e-6, with the full-covariance mixture well ahead of both spherical methods."
      },
      {
          "id": "ml12-linkage-chaining",
          "moduleId": "hierarchical-clustering",
          "title": "One Bridge Ruins Single Linkage",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml12-linkage-chaining",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Two blobs joined by a 12-point bridge: measure how single linkage chains them into one cluster while complete linkage keeps them apart.",
          "answer": "Auto-graded inside the notebook. Both Rand indices and cluster sizes must match to 1e-6, with complete linkage recovering the blobs and single linkage failing."
      },
      {
          "id": "ml12-dendrogram-cut",
          "moduleId": "hierarchical-clustering",
          "title": "Build the Merge Tree Yourself",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml12-dendrogram-cut",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement average-linkage agglomerative clustering from scratch, record every merge height, and cut your own dendrogram at four clusters.",
          "answer": "Auto-graded inside the notebook. Merge heights and the cut labelling must match to 1e-9 and the cut must recover the four planted groups exactly."
      },
      {
          "id": "ml13-dbscan-knee",
          "moduleId": "density-based-clustering",
          "title": "Choosing eps From the k-Distance Curve",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml13-dbscan-knee",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Pick DBSCAN's eps from the knee of the sorted k-distance curve using the chord method, then recover two crescents and separate the noise.",
          "answer": "Auto-graded inside the notebook. eps, cluster and noise counts, and the Rand index must match to 1e-6, with exactly two clusters found."
      },
      {
          "id": "dl1-xor-hidden-layer",
          "moduleId": "neural-networks",
          "title": "One Layer Cannot Do XOR, and Two Can",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl1-xor-hidden-layer",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Train a linear logistic model and a 2-4-1 tanh network from scratch on XOR-structured data, and measure exactly how much the hidden layer buys.",
          "answer": "Auto-graded inside the notebook. Both accuracies and the final loss must match to 1e-5, with the linear model near chance and the MLP above 0.9."
      },
      {
          "id": "dl1-dead-relu",
          "moduleId": "neural-networks",
          "title": "Half Your Network Is Already Dead",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl1-dead-relu",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Count dead ReLU units under three initializations before training starts, and see how a negative bias or tiny weights can delete an entire layer.",
          "answer": "Auto-graded inside the notebook. Dead-unit counts and zero fractions must match exactly, with He leaving none dead and the tiny-weight scheme killing all 512."
      },
      {
          "id": "dl2-adam-bias-correction",
          "moduleId": "optimizers",
          "title": "Adam's First Step Is Three Times Too Big",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl2-adam-bias-correction",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement SGD and Adam with and without bias correction, and measure how much larger the uncorrected first steps are and how fast that inflation decays.",
          "answer": "Auto-graded inside the notebook. All three loss curves and the step-size ratio must match to 1e-6, with the first step 3.2x too large and the inflation largely gone by step 200."
      },
      {
          "id": "dl3-warmup-cosine",
          "moduleId": "learning-rate-schedules",
          "title": "Build the Schedule Everyone Uses",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=dl3-warmup-cosine",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement linear warmup into cosine decay and verify the properties that matter: continuity at the handoff, a peak at the right step, and a monotone tail.",
          "answer": "Auto-graded inside the notebook. The full schedule and its summary values must match to 1e-9, rising through warmup and falling monotonically after."
      },
      {
          "id": "dl3-lr-range-test",
          "moduleId": "learning-rate-schedules",
          "title": "Find the Largest Learning Rate That Does Not Explode",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl3-lr-range-test",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Sweep 60 learning rates on a quadratic to find the empirical stability limit, and check it against the theoretical 2/L bound from the largest Hessian eigenvalue.",
          "answer": "Auto-graded inside the notebook. The loss sweep and both learning rates must match to 1e-6, with the empirical limit sitting below 2/L."
      },
      {
          "id": "dl4-inverted-dropout",
          "moduleId": "regularization",
          "title": "The Dropout Bug That Only Shows Up at Test Time",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl4-inverted-dropout",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement vanilla and inverted dropout, and measure the train/test activation mismatch that appears when the 1/(1-p) rescaling is left out.",
          "answer": "Auto-graded inside the notebook. All four statistics must match to 1e-6, with inverted dropout matching its test-time mean and drift near 1/(1-p)."
      },
      {
          "id": "dl4-early-stopping",
          "moduleId": "regularization",
          "title": "Stop Before It Memorizes",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl4-early-stopping",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Train an overfitting network and implement early stopping with patience and best-weight restoration, then measure what restoration is worth on test.",
          "answer": "Auto-graded inside the notebook. The validation curve, best epoch, and both test errors must match to 1e-6, with restoration beating the final weights."
      },
      {
          "id": "dl5-batchnorm-modes",
          "moduleId": "normalization",
          "title": "Batch Norm Behaves Differently When You Are Watching",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=dl5-batchnorm-modes",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement batch norm's training path, its inference path, and the running-statistics update, then measure how far the two modes drift apart on non-stationary data.",
          "answer": "Auto-graded inside the notebook. Running statistics and both output modes must match to 1e-6, with training standardized and eval lagging the drift."
      },
      {
          "id": "dl5-layernorm-batch-one",
          "moduleId": "normalization",
          "title": "Batch Size One Breaks Batch Norm",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl5-layernorm-batch-one",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement batch norm and layer norm, apply both to a batch of one, and show why only one of them survives \u2014 and why layer norm is batch-independent.",
          "answer": "Auto-graded inside the notebook. All five quantities must match to 1e-6, with batch norm collapsing to zero and layer norm unchanged by batch size."
      },
      {
          "id": "cv1-conv-vs-correlation",
          "moduleId": "convolutional-neural-networks",
          "title": "Every Framework Calls It Convolution and Computes Correlation",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=cv1-conv-vs-correlation",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement 2D convolution with stride and padding both ways \u2014 kernel flipped and not \u2014 and show why frameworks can call cross-correlation convolution without consequence.",
          "answer": "Auto-graded inside the notebook. Output shape and all sums must match to 1e-9, differing on an asymmetric kernel and agreeing on a symmetric one."
      },
      {
          "id": "ma5-rank-storage",
          "moduleId": "singular-value-decomposition",
          "title": "When Compression Stops Paying",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ma5-rank-storage",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Find the rank capturing 95% of a matrix's energy and the rank where truncated-SVD storage stops beating the original, then verify Eckart-Young predicts the error without building the approximation.",
          "answer": "Auto-graded inside the notebook. The energy curve, both ranks, and the error must match to 1e-8, and the Eckart-Young identity must hold."
      },
      {
          "id": "ma5-procrustes-reflection",
          "moduleId": "singular-value-decomposition",
          "title": "The Rotation That Turned Out To Be a Mirror",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ma5-procrustes-reflection",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Align two point clouds with the SVD Procrustes recipe, detect when it returns a reflection instead of a rotation, and constrain it to the proper-rotation component.",
          "answer": "Auto-graded inside the notebook. All four alignment errors and the determinant must match to 1e-6, with the unconstrained mirror fit having determinant -1."
      },
      {
          "id": "ma6-condition-number",
          "moduleId": "matrix-norms-and-conditioning",
          "title": "A Tiny Residual and a Useless Answer",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ma6-condition-number",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Solve an ill-conditioned Hilbert system and show the residual can sit at machine precision while every digit of the answer is wrong, bounded exactly by the condition number.",
          "answer": "Auto-graded inside the notebook. Residual, forward error, condition number, and amplification must match to 1e-6, with the bound holding."
      },
      {
          "id": "ma6-gram-schmidt",
          "moduleId": "matrix-norms-and-conditioning",
          "title": "Classical Gram-Schmidt Loses Orthogonality",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ma6-gram-schmidt",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement classical and modified Gram-Schmidt on a nearly-dependent basis and measure how much orthogonality each one loses.",
          "answer": "Auto-graded inside the notebook. All three orthogonality losses and the condition number must match to 1e-6, with modified at least 100x better."
      },
      {
          "id": "dl6-convexity-certificate",
          "moduleId": "convex-optimization",
          "title": "Convex Here, Not Convex There",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl6-convexity-certificate",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Test three functions for convexity with the chord inequality and numerical Hessian eigenvalues, and locate the region where the quartic stops being convex.",
          "answer": "Auto-graded inside the notebook. All violation counts and the minimum eigenvalue must match to 1e-6, with the quartic failing at every near-origin point."
      },
      {
          "id": "dl7-gradient-noise-scale",
          "moduleId": "stochastic-and-nonconvex-optimization",
          "title": "Four Times the Batch, Half the Noise",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=dl7-gradient-noise-scale",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Measure how minibatch gradient noise scales with batch size across three orders of magnitude, and recover the -1/2 exponent by a log-log fit.",
          "answer": "Auto-graded inside the notebook. The noise curve, fitted slope, and bias check must match to 1e-6, with the slope near -0.5."
      },
      {
          "id": "ml14-whitening-blowup",
          "moduleId": "principal-component-analysis",
          "title": "Whitening Makes the Noise as Loud as the Signal",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml14-whitening-blowup",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Whiten a rank-deficient dataset three ways and measure how much of the total variance naive whitening hands to directions made of pure rounding error.",
          "answer": "Auto-graded inside the notebook. Eigenvalues and all three variance fractions must match to 1e-6, with naive whitening giving the noise most of the variance."
      },
      {
          "id": "ml15-kernel-pca-circles",
          "moduleId": "kernel-pca",
          "title": "Two Rings PCA Cannot Separate",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml15-kernel-pca-circles",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "On two concentric rings, compare a linear classifier on raw coordinates, on PCA components, and on RBF kernel PCA components.",
          "answer": "Auto-graded inside the notebook. All three accuracies and the component gap must match to 1e-6, with kernel PCA above 0.95 and linear PCA near chance."
      },
      {
          "id": "ml15-kernel-centering",
          "moduleId": "kernel-pca",
          "title": "You Cannot Subtract a Mean You Cannot See",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml15-kernel-centering",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Centre a kernel matrix in feature space using the double-centering identity, and verify it against an explicit polynomial feature map where the mean is visible.",
          "answer": "Auto-graded inside the notebook. The agreement, row means, and traces must match to 1e-8, with the two centering routes identical."
      },
      {
          "id": "ml16-perplexity-search",
          "moduleId": "manifold-learning-and-t-sne",
          "title": "Every Point Gets Its Own Bandwidth",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=ml16-perplexity-search",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement t-SNE's per-point bandwidth search: binary search each sigma so the neighbour distribution hits a target perplexity, on data with two very different densities.",
          "answer": "Auto-graded inside the notebook. Sigmas and achieved perplexities must match to 1e-5, hitting the target and adapting to local density."
      },
      {
          "id": "ml16-trustworthiness",
          "moduleId": "manifold-learning-and-t-sne",
          "title": "Scoring an Embedding Without Looking at It",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml16-trustworthiness",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement the trustworthiness metric and use it to score PCA, t-SNE, and a random embedding of a Swiss roll without looking at a single plot.",
          "answer": "Auto-graded inside the notebook. All three scores must match to 1e-6, lie in [0,1], and rank t-SNE above PCA above random."
      },
      {
          "id": "ml17-roc-vs-pr",
          "moduleId": "classification-metrics",
          "title": "ROC-AUC Says 0.93 and the Model Is Unusable",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml17-roc-vs-pr",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute ROC-AUC and average precision from scratch at a 0.5% base rate, and quantify how many false alarms hide behind a good-looking ROC curve.",
          "answer": "Auto-graded inside the notebook. Both areas and the operating-point statistics must match to 1e-6 and agree with sklearn."
      },
      {
          "id": "ml18-calibration-ece",
          "moduleId": "calibration-and-regression-metrics",
          "title": "Confident and Wrong",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ml18-calibration-ece",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Measure expected calibration error on overconfident scores, fix it with Platt scaling, and confirm AUC does not move because calibration is what ranking metrics discard.",
          "answer": "Auto-graded inside the notebook. Both ECEs and both AUCs must match to 1e-6, with calibration at least 2x better and AUC unchanged."
      },
      {
          "id": "ml18-mape-trap",
          "moduleId": "calibration-and-regression-metrics",
          "title": "The Metric That Divides by Almost Zero",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=ml18-mape-trap",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Score two demand models with MAE, RMSE, MAPE, and sMAPE on data containing near-zero days, and find out which metric changes the ranking and why.",
          "answer": "Auto-graded inside the notebook. All eight metric values must match to 1e-6, and the metrics must not all agree on the winner."
      },
      {
          "id": "cv2-nms",
          "moduleId": "object-detection",
          "title": "Six Boxes, One Object",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=cv2-nms",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement IoU with the intersection clamp and greedy non-maximum suppression, then collapse 120 detections down to one box per object.",
          "answer": "Auto-graded inside the notebook. Kept counts, scores, and the maximum surviving IoU must match to 1e-9, with no kept pair above the threshold."
      },
      {
          "id": "cv3-dice-empty-mask",
          "moduleId": "semantic-segmentation",
          "title": "A Perfect Score on an Empty Mask",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=cv3-dice-empty-mask",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute Dice and IoU over slices where most ground-truth masks are empty, and measure how much the empty-empty convention moves the headline number.",
          "answer": "Auto-graded inside the notebook. All three Dice conventions, IoU, and the counts must match to 1e-9 and differ by more than 0.2."
      },
      {
          "id": "cv3-boundary-iou",
          "moduleId": "semantic-segmentation",
          "title": "IoU Cannot See the Edges",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=cv3-boundary-iou",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement binary erosion and boundary IoU, and show how a blob prediction with the right area hides from plain IoU but not from the boundary metric.",
          "answer": "Auto-graded inside the notebook. Both IoUs, both boundary IoUs, and their gaps must match to 1e-9, with the boundary gap at least twice as large."
      },
      {
          "id": "cv4-pck-normalization",
          "moduleId": "keypoint-estimation",
          "title": "A Keypoint Metric That Does Not Care How Big You Are",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=cv4-pck-normalization",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Score two pose models with raw-pixel PCK and torso-normalized PCK on a dataset with mixed subject scales, and find the ranking reverses.",
          "answer": "Auto-graded inside the notebook. All four PCK values must match to 1e-9 and the two metrics must disagree about the better model."
      },
      {
          "id": "tf1-masked-softmax-nan",
          "moduleId": "attention-mechanisms",
          "title": "The Attention Row That Masks Everything",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=tf1-masked-softmax-nan",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement causal plus padding masked attention, find the query rows where every key is masked, and fix the 0/0 that turns the loss into NaN.",
          "answer": "Auto-graded inside the notebook. Dead-row and non-finite counts must match exactly, with the naive version producing NaN and the safe one clean."
      },
      {
          "id": "tf2-prenorm-postnorm",
          "moduleId": "transformer-block",
          "title": "Why Every Transformer Moved the LayerNorm",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=tf2-prenorm-postnorm",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Backpropagate through 48 pre-norm and 48 post-norm residual blocks and measure how much gradient each design delivers to the first layer.",
          "answer": "Auto-graded inside the notebook. Both gradient-norm curves and their ratios must match to 1e-5, with pre-norm delivering at least 3x more gradient to block 1."
      },
      {
          "id": "rp1-linear-ae-subspace",
          "moduleId": "autoencoders",
          "title": "A Linear Autoencoder Finds PCA's Subspace, Not Its Axes",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=rp1-linear-ae-subspace",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Train a linear autoencoder, compare its weights to PCA's eigenvectors, and then compare the subspaces via projectors and principal angles instead.",
          "answer": "Auto-graded inside the notebook. Errors, weight distance, subspace distance, and principal angles must match to 1e-4, with matching subspaces and mismatched bases."
      },
      {
          "id": "rp2-reparam-variance",
          "moduleId": "variational-autoencoders",
          "title": "Two Gradient Estimators, One Is 100x Noisier",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=rp2-reparam-variance",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement the score-function and reparameterization gradient estimators for a Gaussian expectation, confirm both are unbiased, and measure the variance gap.",
          "answer": "Auto-graded inside the notebook. Both means and standard deviations must match to 1e-6, both estimators must be unbiased within three standard errors, and the reparameterized one must have at least 20x lower variance."
      },
      {
          "id": "rp3-analogy-exclusion",
          "moduleId": "word-embeddings",
          "title": "The Analogy Task Everyone Accidentally Cheats At",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=rp3-analogy-exclusion",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Run vector-arithmetic word analogies with and without excluding the three query words, and measure how much of the reported accuracy depends on that one detail.",
          "answer": "Auto-graded inside the notebook. Both accuracies, the input-return fraction, and the mean rank must match to 1e-9, with exclusion worth over 30 points."
      },
      {
          "id": "rp4-probe-vs-finetune",
          "moduleId": "transfer-learning",
          "title": "Sixteen Thousand Parameters That Buy Nothing",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=rp4-probe-vs-finetune",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compare a frozen linear probe against the same head with a 128x128 linear adapter beneath it, and show that 25x the parameters buys no accuracy at any training-set size.",
          "answer": "Auto-graded inside the notebook. Both accuracy curves must match to 1e-6 and stay within 3 points of each other despite a 25x parameter difference."
      },
      {
          "id": "rp5-pretext-shortcut",
          "moduleId": "self-supervised-learning",
          "title": "Your Pretext Task Has a Shortcut",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=rp5-pretext-shortcut",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Show that a rotation-prediction pretext task can be solved from four border pixels alone, and confirm the centre crop carries no rotation signal at all.",
          "answer": "Auto-graded inside the notebook. All three accuracies must match to 1e-6, with the border features far above chance and the centre crop at chance."
      },
      {
          "id": "rp7-collapse-rank",
          "moduleId": "non-contrastive-methods",
          "title": "Detecting Collapse Before It Ruins the Run",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=rp7-collapse-rank",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute effective rank and normalized per-dimension spread for four checkpoints, and identify three different ways a non-contrastive encoder can collapse.",
          "answer": "Auto-graded inside the notebook. Effective ranks and spread values must match to 1e-6, correctly flagging the collapsed runs."
      },
      {
          "id": "nl1-bpe-merges",
          "moduleId": "tokenization",
          "title": "Train a Tokenizer in Forty Lines",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=nl1-bpe-merges",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement byte-pair encoding end to end \u2014 count pairs, merge the most frequent, repeat \u2014 then encode held-out words and measure what an unfamiliar spelling costs.",
          "answer": "Auto-graded inside the notebook. Merge count, vocabulary size, and per-word token counts must match to 1e-9, with the rare word costing more than twice the common ones."
      },
      {
          "id": "nl2-top-p-sampling",
          "moduleId": "language-modelling-and-decoding",
          "title": "Top-k Is the Wrong Shape",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=nl2-top-p-sampling",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement temperature, top-k, and nucleus sampling and measure how each responds to the model's own uncertainty across six distributions.",
          "answer": "Auto-graded inside the notebook. Entropies, kept masses, and nucleus sizes must match to 1e-6, with nucleus size tracking entropy and temperature."
      },
      {
          "id": "nl3-vanishing-bptt",
          "moduleId": "recurrent-neural-networks",
          "title": "How Far Back Can a Vanilla RNN See?",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=nl3-vanishing-bptt",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Backpropagate through 80 steps of a tanh RNN at three spectral radii and measure how far back a usable gradient survives once saturation is accounted for.",
          "answer": "Auto-graded inside the notebook. Gradient-norm curves and effective memory must match to 1e-6, with all three radii decaying and memory growing with radius."
      },
      {
          "id": "nl4-gate-gradient-highway",
          "moduleId": "lstm-and-gru",
          "title": "The Cell State Is a Gradient Highway",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=nl4-gate-gradient-highway",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compare gradient flow through 100 steps of a vanilla RNN against an LSTM's cell path, and see what the positive forget-gate bias is worth.",
          "answer": "Auto-graded inside the notebook. Both norm curves, the mean forget gate, and both ratios must match to 1e-6, with the LSTM retaining a million times more gradient."
      },
      {
          "id": "nl5-attention-alignment",
          "moduleId": "sequence-to-sequence-attention",
          "title": "Attention Learns the Alignment You Never Labelled",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=nl5-attention-alignment",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Train additive attention on a copy-with-offset task and check that the alignment it learns matches the true one it was never shown directly.",
          "answer": "Auto-graded inside the notebook. Loss, alignment accuracy, and attention entropy must match to 1e-5, with at least 90% of positions aligned correctly."
      },
      {
          "id": "nl6-mlm-vs-clm-signal",
          "moduleId": "pretraining-objectives",
          "title": "Counting the Gradient Signal per Token",
          "source": "Custom",
          "difficulty": "Easy",
          "url": "/editor/?nb=nl6-mlm-vs-clm-signal",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Count the prediction targets per sequence under causal and masked language modelling, including the 80/10/10 corruption rule, and quantify the signal-density gap.",
          "answer": "Auto-graded inside the notebook. All counts and fractions must match to 1e-6, reproducing the 80/10/10 split and a signal ratio near 7."
      },
      {
          "id": "nl7-lora-rank",
          "moduleId": "fine-tuning-and-adaptation",
          "title": "How Much Can You Say With Rank 8?",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=nl7-lora-rank",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Measure how much of a full-rank fine-tuning update survives a rank-r approximation, and convert that into LoRA's parameter saving.",
          "answer": "Auto-graded inside the notebook. The capture curve, parameter counts, and the 95% rank must match to 1e-8, with at least a 5x saving."
      },
      {
          "id": "nl8-scaling-law-fit",
          "moduleId": "scaling-laws",
          "title": "Fit the Power Law, Then Spend the Budget",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=nl8-scaling-law-fit",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Fit a two-term scaling law to 40 training runs by grid-searching the exponents with a closed-form inner solve, then use it to allocate three compute budgets.",
          "answer": "Auto-graded inside the notebook. Exponents, constants, and the optimal allocations must match to 1e-5, recovering the true exponents and a near-constant tokens-per-parameter ratio."
      },
      {
          "id": "tf4-moe-load-balance",
          "moduleId": "mixture-of-experts",
          "title": "One Expert Gets All the Traffic",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=tf4-moe-load-balance",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Simulate the router feedback loop that makes mixture-of-experts collapse onto a few experts, then add the auxiliary load-balancing gradient and measure what it recovers.",
          "answer": "Auto-graded inside the notebook. All six routing statistics must match to 1e-6, with the plain run collapsing to two live experts and the balanced run keeping all sixteen."
      },
      {
          "id": "tf5-kv-cache-budget",
          "moduleId": "kv-cache-and-attention-variants",
          "title": "The Cache Is Bigger Than the Model",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=tf5-kv-cache-budget",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute the KV cache footprint of MHA, MQA, GQA, and MLA across three context lengths and convert each into the largest batch that fits on one card.",
          "answer": "Auto-graded inside the notebook. Per-token bytes, cache sizes, and maximum batches must match to 1e-9, ordered MHA > GQA > MQA with MLA smallest."
      },
      {
          "id": "tf6-online-softmax",
          "moduleId": "flash-attention",
          "title": "Softmax Without Ever Storing the Row",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=tf6-online-softmax",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement the streaming softmax behind FlashAttention with running max and sum rescaling, and show it matches the two-pass version to machine precision.",
          "answer": "Auto-graded inside the notebook. The difference, running statistics, and overflow flag must match to 1e-9, with the online result exact to 1e-12."
      },
      {
          "id": "tf7-rope-relative",
          "moduleId": "rotary-and-positional-extrapolation",
          "title": "RoPE's One Property, and Where It Stops Holding",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=tf7-rope-relative",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement rotary embeddings, verify the dot product depends only on relative position to machine precision, and locate why extrapolation past the training length fails.",
          "answer": "Auto-graded inside the notebook. The relative-position error, wavelength, and coverage fraction must match to 1e-9, with the property exact and the slowest frequency under-trained."
      },
      {
          "id": "tf8-window-receptive-field",
          "moduleId": "sparse-and-long-context-attention",
          "title": "A 4096-Token Window and a 100,000-Token Document",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=tf8-window-receptive-field",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute the receptive field of stacked sliding-window attention, verify it by propagating a reachability mask, and find how many layers each document length needs.",
          "answer": "Auto-graded inside the notebook. The reach, empirical propagation, and layer requirements must match to 1e-9, with the empirical result confirming the formula."
      },
      {
          "id": "ps3-kl-asymmetry",
          "moduleId": "information-theory",
          "title": "Which Way Round Does Your KL Go?",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ps3-kl-asymmetry",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Fit a single Gaussian to a bimodal target under forward and reverse KL, and see mass-covering and mode-seeking behaviour fall out of the direction alone.",
          "answer": "Auto-graded inside the notebook. Both fits and the cross-entropy identity must match to 1e-6, with the forward fit at least twice as wide."
      },
      {
          "id": "gm3-flow-change-of-variables",
          "moduleId": "normalizing-flows",
          "title": "The Jacobian Determinant Is the Whole Trick",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=gm3-flow-change-of-variables",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement an affine coupling layer with its closed-form log-determinant, verify it against a numerically-built Jacobian, and confirm the inverse is exact.",
          "answer": "Auto-graded inside the notebook. The log-determinant, its gap against the numeric Jacobian, and the inverse error must match to 1e-5."
      },
      {
          "id": "gm4-forward-process",
          "moduleId": "diffusion-models",
          "title": "Jump to Any Timestep in One Line",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=gm4-forward-process",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Derive and verify the closed-form diffusion forward process against a 100-step simulation, and read the signal-to-noise curve off the schedule.",
          "answer": "Auto-graded inside the notebook. Alpha-bar values, SNR, and the simulation gaps must match to 1e-5, with SNR falling monotonically."
      },
      {
          "id": "gm5-cfg-scale",
          "moduleId": "diffusion-sampling-and-guidance",
          "title": "Turning Up the Guidance Until It Breaks",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=gm5-cfg-scale",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Work classifier-free guidance out in closed form on a Gaussian toy, and measure how prompt adherence and sample diversity trade off as the scale rises.",
          "answer": "Auto-graded inside the notebook. Guided means, standard deviations, and adherence fractions must match to 1e-5, with diversity falling as guidance rises."
      },
      {
          "id": "ps4-vc-bound-slack",
          "moduleId": "pac-learning-and-vc-dimension",
          "title": "The Bound Is True and Useless",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ps4-vc-bound-slack",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Measure the true generalization gap of a threshold classifier across sample sizes and compare it against the VC bound it is supposed to satisfy.",
          "answer": "Auto-graded inside the notebook. Empirical gaps and bound values must match to 1e-6, with the bound holding everywhere and loose by at least 3x."
      },
      {
          "id": "ps5-random-labels",
          "moduleId": "rademacher-complexity-and-generalization",
          "title": "It Fits Random Labels Perfectly",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=ps5-random-labels",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Fit random labels at six model widths, measure where memorization becomes perfect, and track empirical Rademacher complexity alongside real-label test accuracy.",
          "answer": "Auto-graded inside the notebook. All four curves must match to 1e-6, with the widest model fitting noise perfectly while real-label test accuracy holds up."
      },
      {
          "id": "rf1-discount-horizon",
          "moduleId": "markov-decision-processes",
          "title": "What Gamma Actually Buys You",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=rf1-discount-horizon",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Solve a 40-state corridor MDP by value iteration at six discount factors and find where the effective horizon becomes too short to see the distant reward.",
          "answer": "Auto-graded inside the notebook. Policies, start values, and horizons must match to 1e-8, with short discounts chasing the distractor."
      },
      {
          "id": "rf3-target-network",
          "moduleId": "deep-q-networks",
          "title": "Seven States That Break Q-Learning",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=rf3-target-network",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Run Baird's counterexample to watch off-policy semi-gradient TD diverge on a problem whose exact answer is zero, then measure how much a frozen target network slows it.",
          "answer": "Auto-graded inside the notebook. Both weight-norm curves must match to 1e-6, with the plain run growing more than 10x and the frozen target at least halving the final norm."
      },
      {
          "id": "rf4-baseline-variance",
          "moduleId": "policy-gradient-methods",
          "title": "Subtracting a Constant That Changes Everything",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=rf4-baseline-variance",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Estimate a policy gradient with three baselines, confirm all are unbiased, and measure how much variance the mean-reward and variance-optimal baselines remove.",
          "answer": "Auto-graded inside the notebook. The exact gradient, biases, and variances must match to 1e-5, with all estimators unbiased and variance cut at least 20x."
      },
      {
          "id": "rf5-bradley-terry",
          "moduleId": "rlhf-and-preference-optimization",
          "title": "Turning Comparisons Into a Reward Model",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=rf5-bradley-terry",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Fit a Bradley-Terry reward model to 3,000 pairwise preferences, measure how well it recovers the latent rewards, and confirm the likelihood cannot identify the absolute level.",
          "answer": "Auto-graded inside the notebook. Likelihood, correlation, and rank agreement must match to 1e-5, with the likelihood exactly invariant to shifting every reward."
      },
      {
          "id": "tf10-attention-rank-floor",
          "moduleId": "low-rank-attention",
          "title": "The Error No Low-Rank Method Can Beat",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=tf10-attention-rank-floor",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute the Eckart-Young error floor for four attention patterns at five ranks, and predict which heads a low-rank method will destroy before implementing one.",
          "answer": "Auto-graded inside the notebook. Floors, energy fractions, and required ranks must match to 1e-8, with retrieval heads showing an unavoidable rank-64 error above 0.8."
      },
      {
          "id": "xt3-ssm-duality",
          "moduleId": "state-space-models",
          "title": "The Same Model, Twice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=xt3-ssm-duality",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Implement a state-space model as both a recurrence and an FFT convolution, verify they agree to machine precision, and show a nonlinearity destroys the equivalence.",
          "answer": "Auto-graded inside the notebook. Outputs and kernel statistics must match to 1e-8, with the two linear forms agreeing to 1e-9 and the nonlinear one diverging."
      },
      {
          "id": "xt5-laplacian-spectrum",
          "moduleId": "spectral-graph-networks",
          "title": "Reading a Graph Off Its Spectrum",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=xt5-laplacian-spectrum",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Compute a graph's normalized Laplacian spectrum, read the component count off the zero eigenvalues, and partition the graph with the Fiedler vector and spectral clustering.",
          "answer": "Auto-graded inside the notebook. Component count, Fiedler value, and both Rand indices must match to 1e-6, with three-way spectral clustering above 0.9."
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
