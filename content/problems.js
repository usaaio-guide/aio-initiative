(function () {
  const problems = [
      {
          "id": "orientation-implementation-task",
          "moduleId": "probability-statistics",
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
          "prompt": "Notebook problem (pandas data cleaning + summary statistics). Every USAAIO notebook problem starts the same way: before you model anything, you check that the data actually says what you think it says. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell checks all three answers (floats are checked with a small tolerance). All three must be correct to pass."
      },
      {
          "id": "notebooks-markdown-implementation-task",
          "moduleId": "probability-statistics",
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
          "prompt": "Notebook problem (exploratory data analysis with pandas (correlation, group comparison)). USAAIO graders reward notebooks that *explain* their findings, not just print them. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the ground truth and checks all three answers (floats with tolerance)."
      },
      {
          "id": "python-core-implementation-task",
          "moduleId": "vectors-matrices",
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
          "prompt": "Notebook problem (core Python: dicts, loops, comprehensions (no pandas)). Fast, correct plain-Python data wrangling is the skill that keeps you moving when a contest dataset arrives as raw records instead of a tidy table. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the ground truth independently and checks all three answers."
      },
      {
          "id": "vectors-matrices-implementation-task",
          "moduleId": "vectors-matrices",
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
          "prompt": "Notebook problem (NumPy vector arithmetic: means, norms, broadcasting (no sklearn)). Dot products, norms, and broadcasting are the atoms of every model you will ever build. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "linear-transformations-eigen-implementation-task",
          "moduleId": "linear-transformations-eigen",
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
          "prompt": "Notebook problem (power iteration (repeated matrix-vector products + normalization)). The dominant eigenvector of a matrix is the direction the transformation stretches the most — it is the idea behind PCA, PageRank, and spectral clustering. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Eigenvalue must be within 0.1% of the truth and your eigenvector must satisfy |cosine similarity| > 0.999 with the true one."
      },
      {
          "id": "linear-algebra-implementation-task",
          "moduleId": "linear-transformations-eigen",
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
          "prompt": "Notebook problem (normal equations / `np.linalg.solve` (no sklearn estimators)). Before gradient descent, there was a closed form: the least-squares weights solve the normal equations (XᵀX)w = Xᵀy. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
          "prompt": "Notebook problem (chain rule on matrices; verify against finite differences). Backpropagation is just the chain rule organized so every quantity keeps a sensible shape. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell runs a central-difference gradient check on every parameter. Maximum relative error must be below 1e-4."
      },
      {
          "id": "probability-statistics-implementation-task",
          "moduleId": "probability-statistics",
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
          "prompt": "Notebook problem (Bayes' rule with Gaussian likelihoods and log-probabilities). Naive Bayes is Bayes' rule turned into a classifier: model each feature as an independent Gaussian per class, then pick the class with the highest posterior. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "calculus-foundations-implementation-task",
          "moduleId": "calculus-foundations",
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
          "prompt": "Notebook problem (batch gradient descent on MSE (no closed form, no sklearn)). Gradient descent is calculus in motion: compute the derivative of the loss with respect to each parameter, then step downhill. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "data-processing-implementation-task",
          "moduleId": "probability-statistics",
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
          "prompt": "Notebook problem (missing-value handling, type coercion, categorical encoding, scaling). Contest datasets are rarely clean: sentinel values, numbers stored as strings, inconsistent category labels. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "numpy-pandas-implementation-task",
          "moduleId": "vectors-matrices",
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
          "prompt": "Notebook problem (pandas groupby / value_counts / boolean masks (no Python loops over rows)). A 150,000-row event log is tiny for pandas and enormous for a Python for-loop. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell recomputes the truth and checks all four answers."
      },
      {
          "id": "classical-ml-overview-implementation-task",
          "moduleId": "knn",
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
          "prompt": "Notebook problem (any classical scikit-learn model + a validation split). The core contest loop: establish a dumb baseline, then pick a sensible model family and beat that baseline convincingly. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
          "prompt": "Notebook problem (ridge (L2-regularized) linear regression). With 120 training rows and 60 correlated features, plain least squares memorizes noise and falls apart on the test set. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
          "prompt": "Notebook problem (sigmoid + binary cross-entropy + your own gradient descent loop). Logistic regression is the \"hello world\" of learned classifiers, and deriving its gradient is a rite of passage: for binary cross-entropy the gradient is simply `Xᵀ(σ(Xw) − y) / n` — the same form as linear regression with the sigmoid slipped in. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "knn-implementation-task",
          "moduleId": "knn",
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
          "prompt": "Notebook problem (k-nearest neighbors with feature standardization (no sklearn)). k-NN has no training phase — the data *is* the model — which makes it brutally honest about your distance metric. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
          "prompt": "Notebook problem (decision tree with depth tuning (sklearn allowed)). A checkerboard label pattern (with unevenly sized cells) is impossible for a linear model (accuracy ≈ 50%) but natural for a decision tree, which can carve the plane into axis-aligned cells. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "random-forests-implementation-task",
          "moduleId": "decision-trees",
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
          "prompt": "Notebook problem (random forest (bagging + feature subsampling)). The label here depends on *interactions* — products and XOR-style combinations of a few features — buried among dozens of decoys, with some labels flipped. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "gradient-boosting-implementation-task",
          "moduleId": "decision-trees",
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
          "prompt": "Notebook problem (gradient-boosted trees for regression). Gradient boosting fits trees to the *residuals* of everything fitted so far — each tree corrects the last one's mistakes. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
          "prompt": "Notebook problem (a small multilayer perceptron (sklearn MLP or PyTorch)). Two interleaved spirals are the classic proof that you need *hidden layers*: no linear boundary, and no single-feature threshold, can separate them. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "model-training-implementation-task",
          "moduleId": "calculus-optimization",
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
          "prompt": "Notebook problem (train/validation discipline + model-complexity selection). You get a *small* training set, a proper validation set, and a menu of model complexities that runs from underfit to badly overfit. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "past-problems-implementation-task",
          "moduleId": "neural-networks",
          "title": "End-to-End Tabular Contest Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=past-problems",
          "tags": [
              "Coding",
              "Round 1",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (full contest workflow: clean → validate → model → predict). This is a dress rehearsal in the style of an official Round 1 task: a moderately messy tabular dataset, a binary target, and nothing telling you which model to use. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "calculus-optimization-implementation-task",
          "moduleId": "calculus-optimization",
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
          "prompt": "Notebook problem (momentum / Adam optimizer implemented from scratch). Vanilla gradient descent crawls through narrow curved valleys — the gradient points across the valley, not along it. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
          "prompt": "Notebook problem (softmax attention with a causal mask, implemented in NumPy). Attention is three matrix multiplies and a softmax: scores = QKᵀ/√d, mask out the future, softmax over keys, then weight V. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "mha-gqa-implementation-task",
          "moduleId": "attention-mechanisms",
          "title": "Grouped-Query Attention Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=mha-gqa",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (multi-head reshaping + KV-head sharing (GQA) in NumPy). Multi-head attention runs several attentions in parallel by reshaping the model dimension into heads. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "mla-implementation-task",
          "moduleId": "attention-mechanisms",
          "title": "Multi-Head Latent Attention Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=mla",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (low-rank latent compression of keys/values (DeepSeek-style MLA) in NumPy). MLA (used by DeepSeek) attacks the KV-cache problem differently from GQA: instead of sharing heads, it stores one small **latent vector per token** and re-expands it into full keys and values on the fly. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "linear-attention-round2-implementation-task",
          "moduleId": "attention-mechanisms",
          "title": "Linear Attention Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=linear-attention-round2",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (kernel feature maps (elu+1) and associativity of matrix products). Softmax attention costs O(n²) because it materializes an n×n weight matrix. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference (computed the slow O(n²) way, which is mathematically identical) must be below 1e-8."
      },
      {
          "id": "advanced-linear-algebra-implementation-task",
          "moduleId": "dimensionality-reduction",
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
          "prompt": "Notebook problem (iterative truncated-SVD imputation (soft-impute style)). Recommender systems guess missing ratings by assuming the ratings matrix is approximately low-rank. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. RMSE over the missing entries must be below 0.5 — mean-filling scores roughly 3, so the low-rank structure has to do the work."
      },
      {
          "id": "advanced-optimization-implementation-task",
          "moduleId": "calculus-optimization",
          "title": "Ill-Conditioned Optimization Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=advanced-optimization",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (feature normalization / momentum / Adam for badly scaled problems). This regression problem has a condition number in the tens of thousands: some feature directions are 100× steeper than others, so a learning rate small enough to be stable is far too slow for the flat directions. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "dimensionality-reduction-implementation-task",
          "moduleId": "dimensionality-reduction",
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
          "prompt": "Notebook problem (PCA via eigendecomposition of the covariance matrix (no sklearn PCA)). The data lives in 100 dimensions, but its structure lives in about 10 — the rest is isotropic noise. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "clustering-implementation-task",
          "moduleId": "clustering",
          "title": "k-Means From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=clustering",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (Lloyd's algorithm + k-means++-style restarts (no sklearn KMeans)). Lloyd's algorithm is two alternating steps: assign each point to its nearest centroid, then move each centroid to the mean of its points. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Adjusted Rand Index vs the hidden truth must be ≥ 0.75."
      },
      {
          "id": "unsupervised-implementation-task",
          "moduleId": "clustering",
          "title": "Unsupervised Anomaly Detection Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=unsupervised",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (unsupervised anomaly detection (PCA reconstruction / IsolationForest / distances)). You operate a sensor network and 3% of the readings are faulty — but nobody labeled which ones. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (implementing convolution, ReLU, and max-pooling with NumPy). Before you trust `nn.Conv2d`, build it once: slide each kernel over the image, take the dot product at every location, apply ReLU, then downsample with 2×2 max-pooling. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (data augmentation (random shifts) for distribution shift). A model that only ever saw centered objects falls apart when the camera drifts. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "transformer-fundamentals-implementation-task",
          "moduleId": "transformer-fundamentals",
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
          "prompt": "Notebook problem (implementing the sin/cos positional-encoding formula from the paper). Attention is permutation-invariant — without positional information a transformer cannot tell \"dog bites man\" from \"man bites dog\". Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference matrix must be below 1e-9."
      },
      {
          "id": "model-evaluation-implementation-task",
          "moduleId": "model-evaluation",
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
          "prompt": "Notebook problem (class imbalance handling + decision-threshold tuning for F1). With 5% positives, predicting \"all negative\" scores 95% accuracy and catches zero fraud — which is why this problem grades you on **F1 score** instead. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell reports precision, recall, and F1 on the test set; F1 must reach the target. Accuracy is shown only to make a point."
      },
      {
          "id": "autoencoders-representation-implementation-task",
          "moduleId": "autoencoders-representation",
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
          "prompt": "Notebook problem (an autoencoder (PyTorch) or linear bottleneck; score = reconstruction error). An autoencoder squeezed through a narrow bottleneck can only reconstruct what it has learned to represent — feed it something unlike its training data and the reconstruction error spikes. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. ROC-AUC of your scores against the hidden flags must be ≥ 0.85."
      },
      {
          "id": "classic-models-implementation-task",
          "moduleId": "model-evaluation",
          "title": "Perceptron From Scratch",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=classic-models",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (the perceptron learning rule, implemented from scratch). The perceptron is the ancestor of every neural network: predict with `sign(w·x + b)`, and whenever you misclassify, nudge the weights toward the mistake: `w += y·x`. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "sklearn-workflow-implementation-task",
          "moduleId": "model-evaluation",
          "title": "Scikit-Learn Pipeline Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=sklearn-workflow",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (Pipeline + ColumnTransformer (imputation, encoding, scaling in one object)). Real sklearn craft is packaging every preprocessing step into a single `Pipeline` so that imputation and encoding are fit on training folds only — no leakage, no train/test mismatch bugs. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "pytorch-basics-implementation-task",
          "moduleId": "pytorch-basics",
          "title": "PyTorch Training Loop Practice",
          "source": "Custom",
          "difficulty": "Medium",
          "url": "/editor/?nb=pytorch-basics",
          "tags": [
              "Coding",
              "Round 2",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (torch tensors, `nn.Sequential`, an optimizer, and a training loop). The PyTorch training loop — forward, loss, `backward()`, `step()`, `zero_grad()` — is the heartbeat of modern ML. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "contest-strategy-implementation-task",
          "moduleId": "model-evaluation",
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
          "prompt": "Notebook problem (time-boxed workflow: majority baseline → simple model → one upgrade). Contest scoring rewards a working submission over a brilliant idea that never runs. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "backprop-mlp-implementation-task",
          "moduleId": "backprop-mlp",
          "title": "Backpropagation From Scratch",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=backprop-mlp",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (a NumPy MLP with hand-written forward and backward passes). Round 2 expects you to *write* backpropagation, not just call it. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "nlp-foundations-implementation-task",
          "moduleId": "nlp-foundations",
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
          "prompt": "Notebook problem (TF-IDF / bag-of-n-grams + linear classifier). Bag-of-words sentiment works until someone writes \"not good\". Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
          "prompt": "Notebook problem (entropy & mutual information estimation via histogram binning). Correlation only sees straight lines. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "contrastive-learning-implementation-task",
          "moduleId": "autoencoders-representation",
          "title": "Contrastive Embedding Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=contrastive-learning",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (metric/contrastive embedding + nearest-neighbor classification). Contrastive learning doesn't predict labels directly — it learns an *embedding* where same-class points sit close together and different-class points are pushed apart. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "modern-cnn-architectures-implementation-task",
          "moduleId": "convolutional-neural-networks",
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
          "prompt": "Notebook problem (a small ResNet-style CNN (residual blocks) in PyTorch). Residual connections let gradients skip through deep stacks, which is why every modern CNN is built from residual blocks. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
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
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (a small CNN (PyTorch) — or a well-tuned MLP — on synthetic images). Your model must recognize three shapes — filled squares, hollow diamonds, and plus-signs — drawn at random positions in noisy 16×16 images. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "transformer-architectures-implementation-task",
          "moduleId": "transformer-fundamentals",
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
          "prompt": "Notebook problem (causal language modeling on synthetic sequences (PyTorch), or careful context analysis). This synthetic language has a twist: the next token is determined (85% of the time) by the token **three positions back**, not the most recent one. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell (~0.86 is optimal)."
      },
      {
          "id": "transformers-implementation-task",
          "moduleId": "transformer-fundamentals",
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
          "prompt": "Notebook problem (a small sequence model (transformer encoder / embedding pooling) in PyTorch). A transformer classifier has to aggregate evidence scattered across a sequence — here, literally counting: a sequence is positive exactly when the token `7` appears **three or more times** among its 20 tokens. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "advanced-computer-vision-implementation-task",
          "moduleId": "convolutional-neural-networks",
          "title": "Object Localization Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=advanced-computer-vision",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (coordinate regression / detection on images). Detection is regression: instead of naming what is in the image, output *where* it is. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Mean Euclidean error over the test set must be below 1.5 pixels."
      },
      {
          "id": "generative-modeling-implementation-task",
          "moduleId": "generative-modeling",
          "title": "Gaussian Mixture EM Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=generative-modeling",
          "tags": [
              "Coding",
              "Camp",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (the Expectation-Maximization algorithm with full covariances (NumPy)). A generative model asks: what process could have *produced* this data? Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Adjusted Rand Index vs the hidden truth must be ≥ 0.70."
      },
      {
          "id": "nlp-generative-implementation-task",
          "moduleId": "nlp-generative",
          "title": "Character-Level Language Model Practice",
          "source": "Custom",
          "difficulty": "Hard",
          "url": "/editor/?nb=nlp-generative",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (n-gram counts with backoff (or a tiny neural LM) at character level). Every generative language model — GPT included — is at heart a next-token predictor. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Next-character accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "statistical-learning-implementation-task",
          "moduleId": "model-evaluation",
          "title": "Bias-Variance and Cross-Validation Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=statistical-learning",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (cross-validation over model complexity (degree × regularization grid)). Bias–variance is not a slogan, it's a curve you can plot: as complexity grows, training error falls forever while cross-validation error falls, bottoms out, and climbs. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test R² must reach the target shown in the evaluation cell."
      },
      {
          "id": "efficient-attention-implementation-task",
          "moduleId": "attention-mechanisms",
          "title": "Sliding-Window Attention Practice",
          "source": "Custom",
          "difficulty": "Very Hard",
          "url": "/editor/?nb=efficient-attention",
          "tags": [
              "Coding",
              "Advanced",
              "Implementation",
              "Notebook"
          ],
          "prompt": "Notebook problem (local (windowed) causal attention masks in NumPy). Mistral, Gemma, and most long-context models restrict attention to a sliding window: each token attends to itself and the previous W−1 tokens only, cutting cost from O(n²) to O(n·W). Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Max absolute difference from the reference must be below 1e-6."
      },
      {
          "id": "reinforcement-learning-implementation-task",
          "moduleId": "neural-networks",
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
          "prompt": "Notebook problem (tabular Q-learning with epsilon-greedy exploration). Q-learning learns action values purely from experience: act, observe reward and next state, and pull `Q[s, a]` toward `r + γ·max Q[s', ·]`. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. The evaluation cell runs your greedy policy for 300 fresh episodes and requires an average return ≥ 5.0 (the optimal policy scores ≈ 8; random scores ≈ −15)."
      },
      {
          "id": "multimodal-learning-implementation-task",
          "moduleId": "generative-modeling",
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
          "prompt": "Notebook problem (feature fusion: combine image and tabular inputs in one model). Each sample is a product listing with a photo *and* a spec sheet, and the label needs **both**: it encodes the shape in the image and whether the specs pass a quality rule. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "graph-neural-networks-implementation-task",
          "moduleId": "neural-networks",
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
          "prompt": "Notebook problem (neighborhood feature propagation (the core GNN operation) + a classifier). The core GNN idea fits in one line: replace each node's features with an average over its neighborhood, and repeat. Open it to edit and run the notebook right in your browser (or download the .ipynb for Colab), write your solution in the marked cell, and run the evaluation cell to grade yourself.",
          "answer": "Auto-graded inside the notebook. Test accuracy must reach the target shown in the evaluation cell."
      },
      {
          "id": "theory-vectors-norms-projections",
          "moduleId": "vectors-matrices",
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
          "prompt": "Theory problem in the official USAAIO format: 9 parts worth 45 points total, each with its own grading instruction. Almost every model in the syllabus reduces, somewhere inside, to projecting a data vector onto a direction and asking how much is left over. PCA, linear regression, and cosine similarity between embeddings are all the same two lines of algebra applied to different objects. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-matrix-linear-maps",
          "moduleId": "linear-transformations-eigen",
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
          "prompt": "Theory problem in the official USAAIO format: 8 parts worth 45 points total, each with its own grading instruction. A matrix is not a grid of numbers you memorize — it is a recipe for a linear map, and you can read the recipe off the map. This problem starts from a map described in words, recovers the matrix, and then takes it apart into the smallest possible pile of rank-one pieces. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-eigen-spectral",
          "moduleId": "linear-transformations-eigen",
          "title": "Eigenvalues, Eigenvectors, and the Spectral Theorem",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-eigen-spectral",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part"
          ],
          "prompt": "Theory problem in the official USAAIO format: 8 parts worth 45 points total, each with its own grading instruction. Symmetric matrices are everywhere in machine learning: covariance matrices, Gram matrices of embeddings, Hessians of losses, and the similarity matrix $S = WW^\\top$ from the 2026 Round 1 paper are all symmetric. The spectral theorem says every one of them is secretly a diagonal matrix wearing a rotation. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-svd-lowrank",
          "moduleId": "dimensionality-reduction",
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
          "prompt": "Theory problem in the official USAAIO format: 8 parts worth 50 points total, each with its own grading instruction. The 2026 Round 1 paper spent fifteen parts on one idea: a token-similarity matrix $S = WW^\\top$ that looks like it needs $N^2$ numbers can be reconstructed almost exactly from $rN$ numbers, and the SVD tells you which $r$ directions to keep. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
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
          "prompt": "Theory problem in the official USAAIO format: 8 parts worth 45 points total, each with its own grading instruction. Every training loop is one gradient formula repeated a few million times. The 2026 Round 1 paper tested this directly: derive $\\frac{d}{dx}\\tanh x$ by hand, then implement the gradient of the mean squared error with no loops, no autograd, and no linear-algebra helpers. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-chain-rule-activations",
          "moduleId": "calculus-foundations",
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
          "prompt": "Theory problem in the official USAAIO format: 7 parts worth 45 points total, each with its own grading instruction. Softmax followed by cross-entropy is the last two layers of nearly every classifier in the syllabus, and the gradient of the pair collapses to something startlingly simple: $\\hat{p} - y$. That collapse is not a coincidence, and deriving it is a standard olympiad request. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-probability-bayes",
          "moduleId": "probability-statistics",
          "title": "Bayes' Rule, Conditional Independence, and Naive Bayes",
          "source": "USAAIO-style",
          "difficulty": "Easy",
          "url": "/theory/?id=theory-probability-bayes",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part"
          ],
          "prompt": "Theory problem in the official USAAIO format: 8 parts worth 40 points total, each with its own grading instruction. Bayes' rule is named explicitly in the USAAIO syllabus, and it is the one piece of probability that most reliably produces answers people find counterintuitive. A test that is right 99% of the time can still be wrong most of the time it fires. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-expectation-mle",
          "moduleId": "probability-statistics",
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
          "prompt": "Theory problem in the official USAAIO format: 8 parts worth 45 points total, each with its own grading instruction. Maximum likelihood is the bridge between probability and the loss functions you actually minimize. Once you can write down a likelihood, the loss is not a design choice — it is forced on you. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-hoeffding-generalization",
          "moduleId": "probability-statistics",
          "title": "Hoeffding's Inequality and Generalization",
          "source": "USAAIO-style",
          "difficulty": "Hard",
          "url": "/theory/?id=theory-hoeffding-generalization",
          "tags": [
              "Theory",
              "Round 1",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Theory problem in the official USAAIO format: 7 parts worth 40 points total, each with its own grading instruction. Hoeffding's inequality is named explicitly in the USAAIO syllabus, and it is the tool that turns \"my model scored 92% on the test set\" into a defensible claim about future data. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-convexity-gradient-descent",
          "moduleId": "calculus-optimization",
          "title": "Convexity, Gradient Descent, and Step Sizes",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-convexity-gradient-descent",
          "tags": [
              "Theory",
              "Round 2",
              "Multi-part"
          ],
          "prompt": "Theory problem in the official USAAIO format: 6 parts worth 35 points total, each with its own grading instruction. The syllabus lists convex optimization explicitly, and gradient descent is the one algorithm contestants are expected to reason about quantitatively rather than merely invoke. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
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
          "prompt": "Theory problem in the official USAAIO format: 7 parts worth 35 points total, each with its own grading instruction. Least squares is the first model in the syllabus and the one whose solution you can write in closed form. That closed form is worth deriving carefully, because the same projection geometry underlies PCA, the hat matrix, and the residual analysis every contest write-up needs. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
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
          "prompt": "Theory problem in the official USAAIO format: 7 parts worth 45 points total, each with its own grading instruction. The 2026 Round 1 paper asked contestants to compare $\\ell_1$ and $\\ell_2$ regularized regression and say which produces more zero weights. Answering \"$\\ell_1$\" is worth one mark; being able to prove it is what the rest of the olympiad rewards. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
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
          "prompt": "Theory problem in the official USAAIO format: 6 parts worth 40 points total, each with its own grading instruction. Logistic regression is the simplest model in the syllabus that has no closed-form solution, which makes it the standard vehicle for testing whether you can derive a gradient, check convexity, and reason about what the optimizer will actually do. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-bias-variance-cv",
          "moduleId": "model-evaluation",
          "title": "The Bias-Variance Decomposition and Cross-Validation",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-bias-variance-cv",
          "tags": [
              "Theory",
              "Round 2",
              "Multi-part"
          ],
          "prompt": "Theory problem in the official USAAIO format: 6 parts worth 35 points total, each with its own grading instruction. The bias-variance tradeoff is named in the syllabus and appeared as a multiple-choice question on the 2026 Round 1 paper. It is also the single most useful lens for debugging a model that is not working. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-classification-metrics",
          "moduleId": "model-evaluation",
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
          "prompt": "Theory problem in the official USAAIO format: 7 parts worth 35 points total, each with its own grading instruction. The 2026 Round 1 paper asked when $F_1$ is preferred over accuracy. The answer is short, but the reasoning behind it — and the arithmetic of the confusion matrix — is what lets you diagnose a classifier rather than just score it. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-knn-curse",
          "moduleId": "knn",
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
          "prompt": "Theory problem in the official USAAIO format: 6 parts worth 35 points total, each with its own grading instruction. The 2026 Round 1 paper set an entire $50$-point problem requiring kNN as the classifier, with the explicit hint that you should not apply it to raw data. Understanding why is the difference between a baseline score and a competitive one. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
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
          "prompt": "Theory problem in the official USAAIO format: 7 parts worth 40 points total, each with its own grading instruction. Decision trees and ensemble learning are both named in the syllabus, and the quantity that drives tree construction — entropy — is the same one that reappears in cross-entropy loss and KL divergence. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-kmeans-lloyd",
          "moduleId": "clustering",
          "title": "k-Means, Lloyd's Algorithm, and Why It Converges",
          "source": "USAAIO-style",
          "difficulty": "Medium",
          "url": "/theory/?id=theory-kmeans-lloyd",
          "tags": [
              "Theory",
              "Round 2",
              "Multi-part",
              "Includes code"
          ],
          "prompt": "Theory problem in the official USAAIO format: 6 parts worth 35 points total, each with its own grading instruction. k-means clustering is named in the syllabus, and the 2026 Round 1 paper opened with a multiple-choice question asking contestants to recognize it as unsupervised learning. The interesting content is one level deeper: why the two alternating steps are guaranteed to terminate, and why they still find the wrong answer. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
          "answer": "Worked solutions are given part by part on the problem page — full derivations, not just final values. Attempt each part on paper before revealing it."
      },
      {
          "id": "theory-pca-variance",
          "moduleId": "dimensionality-reduction",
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
          "prompt": "Theory problem in the official USAAIO format: 6 parts worth 40 points total, each with its own grading instruction. PCA appears in the syllabus under unsupervised learning, and the 2026 Round 1 paper used it as the setting for a three-part problem on projections and residuals. It is also the one algorithm that ties together almost every other topic here: it is an eigenvalue problem, an SVD, a projection, and a least-squares fit, all at once. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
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
          "prompt": "Theory problem in the official USAAIO format: 7 parts worth 45 points total, each with its own grading instruction. The 2026 Round 1 paper devoted a $30$-point problem to building a multi-layer perceptron from scratch — counting parameters, deriving the initialization variance, and hand-setting weights so that a threshold network recognizes points inside a triangle. Reveal the worked solution one part at a time, or download the whole problem as an .ipynb.",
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
