# AI, one idea at a time

*A beginner’s companion to the AIO Initiative guide*

You do not need to recognize every formula before you start. The purpose of this edition is to make the formulas feel like answers to questions you already understand.

We will keep asking four questions: **What are we trying to do? Why does the obvious approach fall short? What new idea helps? What does its equation actually say?** You will meet small examples you can calculate yourself, followed by a check with an answer. Pause before reading the answer; being able to explain an idea is more useful than recognizing its name.

This companion follows all 55 modules of your guide, retaining their numbers and subject codes. It is a first pass through their central ideas, not a replacement for every proof, implementation, or contest exercise. “Later” means *after the basic explanation makes sense*, not “outside the syllabus.” The full lectures remain your source for depth and practice. Competition stages here describe the repository’s organization, not a new claim about official exam coverage.

Your fourteen handwritten pages inform the sections on learning, errors, norms, linear regression, optimization, likelihood, and scaling. The remaining chapters are adapted from the repository’s lectures. The mathematical conventions are made consistent where the notes switch notation.

## Choose where to begin

The original guide starts with programming tools. That is useful when you are ready to code. If you first want to understand **what machine learning is doing**, start with [Supervised Learning Basics](#m1-14). It develops a complete example from prediction to training, including gradient descent. Then read [Vectors and Matrices](#m1-7), [Calculus and Gradients](#m1-9), and [Feature Engineering](#m1-13) to fill in the tools behind it.

After that, follow the chapters in order. The early programming chapters preview some ideas that the later learning chapters explain fully; you do not need to master optimization to understand what a table or an array is.

- [Round 1: data, mathematical tools, and learning](#round-1)
- [Round 2: deeper models and better evaluation](#round-2)
- [Camp: representations, language, and generation](#camp)
- [Advanced: efficiency, decisions, and relationships](#advanced)
- [A few corrections to keep beside your handwritten notes](#notes)

## A small vocabulary before we start

Imagine predicting a house’s price from its size and number of rooms. One house is an **example**. Its measurements are **features**, collected in an input called $x$. Its recorded price is the **target**, called $y$. A model turns the measurements into a predicted price, called $\hat y$; the hat means “our estimate.”

The model has adjustable numbers called **parameters**, usually written $w$ or $\theta$. **Training** chooses those numbers using examples. **Inference** uses the chosen numbers to predict for a new example. A **loss** measures prediction error. An **optimizer** tells us how to change parameters to reduce that loss.

Throughout this companion, $n$ counts examples and $d$ counts input features. An index $i$ identifies an example; $j$ identifies a feature. $\sum$ means “add the indicated terms.” $\mathbb R$ means the real numbers, and $\mathbb R^d$ means a vector with $d$ real entries. A superscript $T$ turns a column into a row, or swaps a matrix’s rows and columns. Other symbols are introduced where we need them.

<a id="round-1"></a>
# Round 1 — Data, mathematical tools, and learning

<a id="m1-1"></a>
## 1.1 · PY1 — NumPy Programming

[Full lecture: NumPy Programming](../../content/1_Round_1/1.1-PY1-programming-essentials.md)

Suppose you record two scores for each of three students. You could store six separate variables, but then every calculation needs bookkeeping. Instead, arrange the values in a table:

$$
X=\begin{bmatrix}2&4\\4&8\\6&12\end{bmatrix}.
$$

One row is a student; one column is a score type. The **shape** is $(3,2)$: three rows, two columns. An array is a way to store this table so operations can work on many entries together.

Suppose we want each score expressed relative to its column’s average. The averages are $4$ and $8$. Subtract $4$ from every entry in column one and $8$ from every entry in column two. The result is rows $(-2,-4),(0,0),(2,4)$.

```python
import numpy as np
X = np.array([[2., 4.], [4., 8.], [6., 12.]])
means = X.mean(axis=0, keepdims=True)
centered = X - means
```

`axis=0` says to combine values along the row direction, leaving a result for each column. `keepdims=True` preserves shape $(1,2)$. NumPy applies that one row of means to all three rows. This reuse is **broadcasting**. Starting from the right, matching dimensions must be equal or one must be 1.

There are two different multiplications to recognize. `X * X` multiplies corresponding entries. `X @ w` forms weighted sums, using matrix multiplication. A shape check often catches an error before a numerical check does.

**Check.** If `X` has shape $(20,3)$, what shape should a three-feature weight vector have, and how many predictions does `X @ w` produce? **Answer:** shape $(3,)$ produces 20 predictions with shape $(20,)$.

**First pass:** track what each axis represents. **Later:** views versus copies, strides, floating-point error, and efficient distance calculations.

<a id="m1-2"></a>
## 1.2 · PY2 — Pandas Data Cleaning

[Full lecture: Pandas Data Cleaning](../../content/1_Round_1/1.2-PY2-pandas-data-cleaning-storing.md)

An array stores numbers well, but real data arrives with column names, dates, missing entries, and identifiers. Pandas adds those labels through a **DataFrame**. Think of it as a table whose columns can have different types.

Suppose a scores table lists students A then B, while an attendance table lists B then A. Attaching columns by row position would give each student the other student’s attendance. Joining by student ID matches the intended people.

That suggests a useful order: first decide what one row means, then decide what uniquely identifies it, then inspect missing and repeated values. A successful file load does not prove the table means what you think.

`loc` selects using labels; `iloc` selects using positions. A condition such as `df["score"] >= 60` creates a Boolean mask, one true/false decision per row. Filtering with that mask keeps passing students. `groupby("class")["score"].mean()` separates students by class and computes an average inside each group.

Missing also differs from zero. A missing test score might mean “absent,” “not entered,” or “not tested.” Replacing it with zero changes the question your analysis answers. If you fill missing values using an estimated median, learn that median from training rows only.

**Check.** A join changes 100 student rows into 120 rows. Is that automatically fine? **Answer:** no. A repeated join key may have created multiple matches. Check whether each student was supposed to have one record or several.

**First pass:** row meaning, identifiers, filtering, grouping, and missing values. **Later:** reshaping, date parsing, join validation, and storage formats.

<a id="m1-3"></a>
## 1.3 · PY3 — Data Visualization

[Full lecture: Data Visualization](../../content/1_Round_1/1.3-PY3-plotting-matplotlib-seaborn.md)

A model predicts scores $1,2,2,2$ when the actual scores are $1,2,3,4$. One average error hides a pattern: the model increasingly underpredicts larger values.

Draw actual score horizontally and prediction-minus-actual error vertically. The points have heights $0,0,-1,-2$. Now the failure is visible. The plot earned its place because it answered a question.

Different questions need different pictures. A **histogram** asks which values are common. A **scatter plot** asks how two measurements move together. A **line plot** follows an ordered quantity, such as training loss over time. A **bar chart** compares categories. Connecting unrelated categories with a line invents an order that may not exist.

In Matplotlib, a figure is the whole canvas and an axes object is one plotting area. Labels and units tell the reader what the numbers mean. A reference line at zero makes residual errors easier to interpret. When points overlap, transparency or a density display can reveal what a solid blob hides.

Be careful about the conclusion: a trend in residuals against the actual target can partly arise because the target appears in the residual itself. Also inspect errors against predictions and input features before diagnosing the cause.

**Check.** Why plot training and validation loss together? **Answer:** they distinguish improving fit to known examples from improving performance on held-out examples.

**First pass:** choose a question, then a plot. **Later:** bin widths, statistical uncertainty, logarithmic axes, and visualization libraries.

<a id="m1-4"></a>
## 1.4 · PY4 — Colab Notebooks

[Full lecture: Colab Notebooks](../../content/1_Round_1/1.4-PY4-colab-markdown-notebooks.md)

A notebook looks like a document, but it also has memory. Suppose one cell sets `rate = 0.1`. You run it, delete it, and later run a cell that uses `rate`. The later cell may still work because the value remains in memory. Someone opening the saved notebook will not have that value.

So there are two stories: the cells visible on the page and the sequence you actually executed. A reliable notebook makes those stories agree.

Organize a notebook as a reproducible explanation: state the question, load data, inspect it, split it, build the procedure, evaluate it, and explain the result. Put imports and configuration before the cells that use them. Restart the runtime and run every cell from top to bottom before treating the result as reproducible.

Markdown cells should explain why the next computation exists. “This cell plots a graph” says little. “We check whether the largest targets have larger errors” tells the reader what to look for.

Seeds make controlled comparisons easier, but they do not guarantee identical results across every machine and library version. Record the environment and distinguish tiny numerical variation from a changed conclusion.

**Check.** A notebook only works after you run cell 12 before cell 4. What needs fixing? **Answer:** the visible dependency order. Move the definition or setup before its first use.

**First pass:** make the saved document sufficient to reproduce the experiment. **Later:** device management, package versions, checkpoints, and runtime limits.

<a id="m1-5"></a>
## 1.5 · PY5 — Scikit-Learn Pipelines

[Full lecture: Scikit-Learn Pipelines](../../content/1_Round_1/1.5-PY5-scikit-learn-api-ml-pipelines.md)

Suppose prediction requires filling missing values, scaling measurements, and applying a model. A new example needs all three operations, with exactly the rules learned during training. Saving only the final model would lose part of the prediction procedure.

A **pipeline** packages these operations into one sequence. `fit` learns quantities from training data: perhaps a median, a mean, and then model weights. `transform` applies a learned data transformation. `predict` produces the final prediction.

Why is the separation important? Training values $0$ and $2$ have mean $1$. If a held-out value $100$ participates in calculating the mean, the mean becomes $34$. The held-out example has influenced the procedure before evaluation. This is **data leakage**.

A pipeline helps because it can fit each transformation inside the training portion of each evaluation split. It does not repair a bad split: if two rows belong to the same person, putting one in training and one in validation may still leak information about that person.

For a table, inputs usually have shape $(n,d)$ and a single target per example has shape $(n,)$. A single new example still needs a row dimension: shape $(1,d)$.

**Check.** Do you call `fit` on the test set to calculate its own scaling? **Answer:** no. Apply the training transformation unchanged; otherwise you are evaluating a different procedure.

**First pass:** understand `fit`, `transform`, `predict`, and training-only preprocessing. **Later:** column-specific transformations, cross-validation, and parameter search.

<a id="m1-6"></a>
## 1.6 · PY6 — PyTorch Fundamentals

[Full lecture: PyTorch Fundamentals](../../content/1_Round_1/1.6-PY6-pytorch-essentials.md)

Suppose a prediction is $\hat y=3w$ and the correct answer is $5$. We choose squared error, $L=(3w-5)^2$. At $w=1$, the prediction is $3$ and loss is $4$. To improve the model, we need to know how changing $w$ changes the loss.

The derivative is $2(3w-5)\cdot3$, which equals $-12$ at $w=1$. A small increase in $w$ should reduce the loss. PyTorch’s **automatic differentiation** calculates derivatives by following the operations that produced the loss.

A **tensor** stores numbers with a shape, a numeric type, and a device such as CPU or GPU. A trainable tensor can also participate in a recorded computation. `backward()` follows that computation to calculate gradients. The optimizer uses those gradients to change the trainable numbers.

The training cycle is: make predictions, compute a scalar loss, clear old gradients, calculate new gradients, update parameters, repeat. Clearing matters because PyTorch normally accumulates gradients rather than replacing them automatically.

Evaluation has two separate controls. `model.eval()` changes the behavior of layers such as dropout and batch normalization. A no-gradient context avoids recording a training computation. One does not substitute for the other.

**Check.** Does `loss.backward()` itself update the model’s weights? **Answer:** no. It computes gradients; an optimizer step updates weights.

**First pass:** distinguish prediction, loss, gradient, and parameter update. **Later:** datasets, batches, devices, custom modules, and graph lifetime. If derivatives are new, return after 1.9 and 1.14.

<a id="m1-7"></a>
## 1.7 · MA1 — Vectors and Matrices

[Full lecture: Vectors and Matrices](../../content/1_Round_1/1.7-MA1-linear-algebra-i-vectors-matrices-systems-transformations.md)

A house has several measurements. Instead of carrying them separately, write $x=(x_1,x_2)$, perhaps size and room count. This ordered list is a **vector**. A weight vector says how much each measurement contributes.

Take $x=(2,3)$ and weights $w=(4,5)$. The **dot product** is

$$
w^Tx=4\cdot2+5\cdot3=23.
$$

It multiplies matching entries and adds them. A matrix stacks many rows like $x^T$; multiplying it by $w$ computes one weighted sum for every row. That is why $Xw$ can mean “all model predictions at once.”

Vectors also let us measure differences. If the displacement between two points is $(3,4)$, its Euclidean length is $\sqrt{3^2+4^2}=5$. This is the **$L_2$ norm**, written $\|x\|_2$. The **$L_1$ norm** adds absolute entries, giving $|3|+|4|=7$. Squared $L_2$ length is $25$, not $5$; that distinction matters in squared-error losses.

A **projection** keeps the part of a vector along a chosen direction. Projecting $(3,4)$ onto the horizontal axis gives $(3,0)$ and discards $(0,4)$. If $u$ is a unit vector in any direction, the projection is $(x^Tu)u$: measure how much lies along $u$, then put that amount along $u$.

A matrix can also transform vectors: stretch, rotate, or collapse directions. Its **rank** counts how many independent output directions it can produce. Collapsing a direction loses information, so the transformation cannot then be uniquely reversed.

**Check.** Can a matrix that maps every $(a,b)$ to $(a,0)$ have an inverse? **Answer:** no. The output cannot tell you the original $b$.

**First pass:** dot products, shapes, norms, and projection. **Later:** determinants, bases, null spaces, and proofs about rank.

<a id="m1-8"></a>
## 1.8 · MA2 — Eigenvalues and Spectral Theory

[Full lecture: Eigenvalues and Spectral Theory](../../content/1_Round_1/1.8-MA2-linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory.md)

Most vectors change direction when a matrix transforms them. Some special directions stay on the same line. Those are **eigenvector directions**.

Consider

$$
A=\begin{bmatrix}2&1\\1&2\end{bmatrix}.
$$

It sends $(1,1)$ to $(3,3)$: the same direction, stretched by 3. It sends $(1,-1)$ to itself: the same direction, stretched by 1. The rule $Av=\lambda v$ names $v$ an eigenvector and $\lambda$ its eigenvalue. We exclude the zero vector because every matrix maps zero to zero, which would tell us nothing.

Why care? Repeated transformations become easy along these directions. Applying $A$ twice multiplies the first direction by $3^2=9$ and the second by $1^2=1$. Rather than repeatedly multiplying a whole matrix, we can track independent components.

For real symmetric matrices, we can choose a full set of perpendicular unit eigenvectors. Covariance matrices are symmetric; their eigenvectors describe directions of variation. The Hessian of a smooth scalar function is another important symmetric matrix; its eigenvalues describe local curvature.

A symmetric matrix is **positive semidefinite** when $v^TAv\ge0$ for every $v$. Its eigenvalues are then nonnegative. This is the algebra behind a quadratic loss having no downward-curving direction, although it may have flat directions.

**Check.** If an eigenvalue is $1/2$, what happens to that component after three applications? **Answer:** it is multiplied by $1/8$.

**First pass:** directions that only stretch, and why repeated application becomes simple. **Later:** diagonalization proofs, spectral decompositions, and trace identities.

<a id="m1-9"></a>
## 1.9 · MA3 — Calculus and Gradients

[Full lecture: Calculus and Gradients](../../content/1_Round_1/1.9-MA3-calculus-gradients.md)

Imagine turning one model parameter slightly. Does the prediction improve or worsen? A **derivative** answers how quickly an output changes when an input changes near its current value.

For $L(w)=(w-3)^2$, the derivative is $L'(w)=2(w-3)$. At $w=5$, it equals $4$. Increasing $w$ by a tiny amount increases loss at roughly four times that amount. Decreasing $w$ should help locally.

With several parameters, ask the same question one parameter at a time, holding the others fixed. These are **partial derivatives**. Collecting them makes the **gradient**. For $L(a,b)=a^2+2b^2$, the gradient is $(2a,4b)$; at $(1,1)$ it is $(2,4)$.

A small move $(\Delta a,\Delta b)$ changes the loss by approximately $2\Delta a+4\Delta b$. Among moves of the same Euclidean length, the opposite-gradient direction decreases this local approximation fastest. The “small” qualification matters: the slope can change during a large step.

The **chain rule** follows effects through several operations. If $u=3w$ and $L=(u-5)^2$, then

$$
\frac{dL}{dw}=\frac{dL}{du}\frac{du}{dw}=2(u-5)\cdot3.
$$

Read this as “how much the loss responds to $u$, times how much $u$ responds to $w$.” Neural-network training repeatedly applies this rule.

**Check.** If $L'(w)=-2$, which direction initially reduces loss? **Answer:** increasing $w$, because a small positive change produces a negative change in loss.

**First pass:** local change, gradient, and chain rule. **Later:** Jacobians for many outputs, Hessians for curvature, matrix calculus, and numerical gradient checks.

<a id="m1-10"></a>
## 1.10 · PS1 — Probability and Bayes

[Full lecture: Probability and Bayes](../../content/1_Round_1/1.10-PS1-probability-foundations.md)

Suppose 10 of 100 objects are red. A detector flags 8 red objects and 9 non-red objects. A flagged object is red with probability $8/17$. A red object is flagged with probability $8/10$. Same overlap, different question.

**Conditional probability** changes the group we are looking inside. $P(A\mid B)$ means “among outcomes where $B$ happened, how often did $A$ happen?” Its denominator is the probability of $B$:

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

The intersection $A\cap B$ means both happen. Expressing that same intersection in the opposite order gives **Bayes’ rule**:

$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}.
$$

Here $P(A)$ describes how common $A$ was before learning $B$. That prior frequency matters. A detector can catch most red objects while many of its flags still refer to non-red objects.

Two events are **independent** when learning one does not change the probability of the other. Then their joint probability is a product. Do not multiply unrelated-looking numbers unless independence, or the appropriate conditional probability, justifies it.

A **random variable** assigns a number to an outcome: a coin flip might become 0 or 1. A probability distribution describes how its possible values are weighted.

**Check.** Why is $8/10$ not the answer to “is this flagged object red?” **Answer:** its denominator counts red objects, while the question conditions on flagged objects.

**First pass:** identify the reference group before using a formula. **Later:** common distributions, continuous densities, and independence tests.

<a id="m1-11"></a>
## 1.11 · PS2 — Expectation and Joint Distributions

[Full lecture: Expectation and Joint Distributions](../../content/1_Round_1/1.11-PS2-expectations-multivariate-distributions.md)

A fair die does not have a face marked 3.5. Yet its expected value is 3.5. **Expectation** is a probability-weighted average, not a promise that one outcome will equal it.

For possible values $x$ with probabilities $p(x)$,

$$
\mathbb E[X]=\sum_x x\,p(x).
$$

The **variance** measures average squared distance from the mean: $\operatorname{Var}(X)=\mathbb E[(X-\mathbb E[X])^2]$. Its square root, standard deviation, is in the original units.

Now average two sensors’ errors. If one tends to be high exactly when the other is high, their errors will not cancel well. **Covariance** measures this tendency to move together. It appears in

$$
\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y).
$$

Independent errors with variance 1 have an average with variance $(1+1)/4=1/2$. If the two errors are identical, their average still has variance 1. This is why more measurements do not automatically mean proportionally more information.

A **joint distribution** describes variables together. A **marginal** forgets one variable by adding over its possibilities. A **conditional** fixes information about one and describes what remains uncertain about the other.

**Check.** Does $\mathbb E[X+Y]=\mathbb E[X]+\mathbb E[Y]$ require independence? **Answer:** no. Adding variances without a covariance term generally does.

**First pass:** weighted averages, spread, and dependence. **Later:** covariance matrices, multivariate Gaussians, sampling distributions, and laws of large numbers.

<a id="m1-12"></a>
## 1.12 · PS3 — Statistical Inference

[Full lecture: Statistical Inference](../../content/1_Round_1/1.12-PS3-statistics-hypothesis-testing.md)

A model gets 8 of 10 held-out examples right. Is its true accuracy exactly 80%? We observed one small sample. Another sample could produce a different score even if the model stays unchanged.

**Statistical inference** uses samples to reason about a larger population while acknowledging this variation. An **estimator** is a rule that turns data into an estimate, such as the sample average. A **sampling distribution** describes how that estimate would vary across repeated samples.

A confidence interval comes from a procedure designed to cover the fixed population quantity at a stated long-run rate under its assumptions. A 95% procedure does not mean that 95% of individual observations lie inside the interval, nor does it directly assign a 95% probability to the fixed parameter after observing this particular interval.

A hypothesis test starts from a **null model**, such as no improvement. Its **p-value** asks how often that model would produce a test statistic at least as extreme as the observed one. It is not the probability that the null is true. A tiny p-value also does not tell you whether an improvement is large enough to matter.

A **bootstrap** repeatedly resamples the observed examples with replacement to approximate sampling variation. Resample the independent units: if several rows belong to one person, resampling individual rows can exaggerate the amount of independent evidence.

**Check.** You test 100 useless modifications and report the one with the best score. What went wrong? **Answer:** selection can exploit random variation. Use a fresh evaluation and account for multiple comparisons.

**First pass:** an estimate is not exact knowledge. **Later:** standard errors, test assumptions, bootstrap intervals, and multiple-testing corrections.

<a id="m1-13"></a>
## 1.13 · ML1 — Feature Engineering

[Full lecture: Feature Engineering](../../content/1_Round_1/1.13-ML1-data-processing-features.md)

Suppose a nearest-neighbour model compares houses using room count and area. Room counts vary by a few units; areas vary by thousands. Raw Euclidean distance may mostly measure area because its numerical scale is larger.

Scaling changes how the model compares examples. **Min–max scaling** maps the training minimum to 0 and maximum to 1:

$$
x'=\frac{x-\min_{\mathrm{train}}}{\max_{\mathrm{train}}-\min_{\mathrm{train}}}.
$$

With training values 10 and 30, a value of 20 becomes $1/2$. A future value of 40 becomes $1.5$; using the training scale does not guarantee future values stay between 0 and 1. A constant column needs special handling because its denominator is zero.

**Standardization** subtracts the training mean and divides by its standard deviation. It gives comparable scales; it does not turn every distribution into a Gaussian.

Categories need a different decision. Encoding red, green, and blue as 0, 1, 2 invents distances and an order. **One-hot encoding** uses a separate indicator per category. Ordinal data, such as small/medium/large, has a meaningful order, though equal numerical gaps may still be an assumption.

Feature engineering also decides which information will exist when predicting. “Refund issued” cannot help predict whether a customer will later request a refund if that field only becomes available afterward.

**Check.** When should scaling statistics be computed? **Answer:** after splitting, on training data only, and separately within each training fold during cross-validation.

**First pass:** representation affects model behavior. **Later:** imputation strategies, skew transforms, interactions, rare categories, and leakage audits.

<a id="m1-14"></a>
## 1.14 · ML2 — Supervised Learning Basics

[Full lecture: Supervised Learning Basics](../../content/1_Round_1/1.14-ML2-supervised-learning-foundations.md)

### Start with a prediction we understand

You have three observations:

| Input $x$ | Observed target $y$ |
| --- | --- |
| 0 | 1 |
| 1 | 3 |
| 2 | 5 |

You want to predict the target for a new input. These are **supervised** examples because each input comes with a target. Predicting a numerical quantity is regression. Predicting a category, such as cat or dog, is classification. The distinction concerns what the output means: a category encoded as an integer remains a category.

A natural first guess is a straight line:

$$
\hat y=b+wx.
$$

The intercept $b$ is the prediction at $x=0$. The slope $w$ says how much the prediction changes when $x$ increases by one. Changing $b$ moves the line up or down. Changing $w$ tilts it.

The collection of all lines we could choose is a **model family**. A particular pair $(b,w)$ picks one model from that family. Training means choosing that pair from the data. Using the resulting line at a new $x$ is inference.

For these observations, $b=1,w=2$ gives the correct targets. But we need a procedure that still works when the answer is not visible by inspection.

### Turn “better” into a number

Try $b=0,w=1$. Predictions are $0,1,2$. The errors, prediction minus target, are $-1,-2,-3$.

Adding signed errors can allow positive and negative errors to cancel. Squaring makes all contributions nonnegative and penalizes larger misses more strongly. Averaging gives **mean squared error**, or MSE:

$$
L(b,w)=\frac{1}{n}\sum_{i=1}^{n}(b+wx_i-y_i)^2.
$$

Here $i$ selects one example, $n$ counts examples, and the sum adds their squared errors. For our current line,

$$
L(0,1)=\frac{1+4+9}{3}=\frac{14}{3}.
$$

The line $b=1,w=2$ has zero training loss. Real observations often contain noise, so zero loss may be impossible—or may mean an overly flexible model learned accidents of the sample.

Another choice is **mean absolute error**, averaging $|\hat y_i-y_i|$. Here it is $(1+2+3)/3=2$. MSE and MAE express different preferences about large errors; neither is automatically the right choice for every task.

### The graph changes: now we plot models

A graph of $x$ against $\hat y$ shows a model’s predictions. Now imagine a different graph. Its two horizontal coordinates are $b$ and $w$. Its height is the loss for that pair.

Every point on this surface represents one possible line. High points represent lines with large error. Low points represent better-fitting lines. Training means searching this surface for a low point.

For linear regression with squared error, the surface is a convex quadratic: a bowl, possibly with flat directions when parameters are redundant. For our three distinct inputs, the bowl has a unique bottom.

![A candidate line in data space becomes a point on a loss surface; contours show equal MSE.](figures/models-and-loss.svg)

We could try many pairs. But a more useful question is: **from our current position, which way is downhill?**

### A derivative answers a small-change question

$\partial L/\partial b$ asks: if I increase the intercept slightly while keeping the slope fixed, how does loss change? $\partial L/\partial w$ asks the same question about the slope.

Collect these into the gradient:

$$
\nabla L=\begin{bmatrix}\partial L/\partial b\\\partial L/\partial w\end{bmatrix}.
$$

In ordinary Euclidean coordinates, the gradient points toward the fastest local increase. Its negative points downhill. The gradient’s size also affects how large the update will be.

Gradient descent now has a reason to exist:

$$
\theta_{t+1}=\theta_t-\alpha\nabla L(\theta_t),\qquad
\theta=\begin{bmatrix}b\\w\end{bmatrix}.
$$

$\theta_t$ is our current parameter pair. We evaluate the gradient there, reverse its direction with the minus sign, scale it by a positive **learning rate** $\alpha$, and move. Then we measure again at the new position.

### First do one parameter by hand

Use $L(\theta)=(\theta-3)^2$. The minimum is at 3. Starting from 5, the derivative is $2(5-3)=4$. With $\alpha=0.1$,

$$
\theta_1=5-0.1(4)=4.6.
$$

At 4.6, the derivative is now $2(4.6-3)=3.2$, so

$$
\theta_2=4.6-0.1(3.2)=4.28.
$$

![Two downhill steps on the loss curve, from theta 5 to 4.6 to 4.28.](figures/gradient-steps.svg)

Loss fell from 4 to 2.56 to 1.6384. The steps became smaller because the slope became smaller. We have used one explicit loss throughout, so every derivative and update can be checked.

A small learning rate can make progress slow. A large one can overshoot and even diverge. For this particular quadratic, the distance from 3 is multiplied by $1-2\alpha$ each step. It shrinks when $0<\alpha<1$. Other losses have different suitable step sizes.

A nearly zero gradient alone does not prove we found a minimum in an arbitrary function: maxima and saddle points can also have zero gradient. The convex quadratic here makes the interpretation simpler.

### Now update the actual line

Differentiating our average squared error gives

$$
\frac{\partial L}{\partial b}=\frac{2}{n}\sum_i(b+wx_i-y_i),\qquad
\frac{\partial L}{\partial w}=\frac{2}{n}\sum_i x_i(b+wx_i-y_i).
$$

The first adds the errors because moving the intercept changes every prediction equally. The second weights errors by $x_i$ because changing slope affects a prediction in proportion to its input.

At $b=0,w=1$, our errors are $-1,-2,-3$. Therefore the two derivatives are $-4$ and $-16/3$. With $\alpha=0.1$, update both using the old parameter values:

$$
b_{\mathrm{new}}=0.4,\qquad w_{\mathrm{new}}=1+\frac{8}{15}=\frac{23}{15}.
$$

The new predictions are approximately $0.4,1.933,3.467$. MSE falls from about $4.667$ to $1.283$. We have not solved everything in one step. We have found a repeatable way to improve.

### Matrix notation packages the same calculation

Add a column of ones so the intercept participates in the weighted sum:

$$
X=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix},\quad
\theta=\begin{bmatrix}b\\w\end{bmatrix},\quad
y=\begin{bmatrix}1\\3\\5\end{bmatrix}.
$$

Then $X\theta$ is the vector of predictions. The squared $L_2$ norm adds squared entries, so

$$
L(\theta)=\frac1n\|X\theta-y\|_2^2,\qquad
\nabla L(\theta)=\frac2nX^T(X\theta-y).
$$

Read from the inside: make predictions, subtract targets, gather each feature’s contribution to the errors, and average with the factor 2 from differentiating a square.

The vector minimizing loss is written $\arg\min_\theta L(\theta)$. The word **argmin** returns the parameter choice; **min** returns the loss value. These are different objects.

### Why is there also a direct solution?

At a minimum of this differentiable quadratic, the gradient is zero. Canceling the constant factor gives

$$
X^TX\hat\theta=X^Ty.
$$

These are the **normal equations**. If the columns of $X$ are independent, $X^TX$ is invertible and

$$
\hat\theta=(X^TX)^{-1}X^Ty.
$$

Here $X^TX$ has rows $(3,3)$ and $(3,5)$, while $X^Ty=(9,13)^T$. The equations are $3b+3w=9$ and $3b+5w=13$. Subtract them to get $w=2$, then $b=1$.

The inverse formula requires independent columns. If one column duplicates another, different weights can make the same predictions; the inverse is unavailable. In numerical code, a least-squares solver using QR or SVD is generally preferable to explicitly forming an inverse.

So why learn gradient descent? Complicated models usually do not offer a comparable direct formula, while derivatives still tell us how to improve parameters locally. Linear regression lets us understand the iterative idea in a setting where we can check the answer.

### Why squared error also has a probability interpretation

Suppose observed targets follow a linear mean plus independent Gaussian noise, all with the same variance $\sigma^2$. A prediction sets the center of a bell-shaped distribution for the possible observation.

Targets close to that center have higher density. Multiplying the densities of independent observations gives the **likelihood**. Taking logarithms turns the product into a sum. For fixed positive $\sigma^2$, the log likelihood is

$$
\log p(y\mid X,\theta,\sigma^2)
=-\frac n2\log(2\pi\sigma^2)
-\frac{1}{2\sigma^2}\sum_i(y_i-x_i^T\theta)^2.
$$

Here each $x_i$ includes the intercept entry 1. The first term does not change with $\theta$. Maximizing the expression therefore means minimizing the sum of squared errors. This explains the connection between least squares and **maximum likelihood** under these assumptions. You can fit least squares without believing the noise is Gaussian; that assumption is needed for this particular likelihood interpretation.

### If the answer is a category

A line can output any real number. A binary classifier needs a probability between 0 and 1. **Logistic regression** first calculates a score $z=b+w^Tx$, then uses the sigmoid $p=1/(1+e^{-z})$. At $z=0$, $p=0.5$; larger scores produce larger probabilities.

If the true label is 1, the loss is $-\log p$. A confident correct probability of 0.9 gives loss about 0.105; probability 0.1 gives about 2.303. Thus confident wrong predictions cost more. For both binary labels, the formula is $-[y\log p+(1-y)\log(1-p)]$.

A threshold turns a probability into a label. Changing the threshold changes predictions even when model parameters stay fixed. Later we will evaluate that tradeoff using precision and recall.

**Nearest neighbours** provide another approach: find the most similar training inputs and average their targets or vote on their labels. There may be no global line to fit. But the number of neighbours and the distance definition still make important assumptions.

### Fitting well is only the beginning

A flexible curve could pass through every training point and behave badly between them. **Generalization** means useful performance on new examples. Training data fits the model; validation data helps select settings; a held-out test set evaluates the chosen procedure.

**Regularization** discourages some kinds of complexity. Ridge regression adds a penalty proportional to squared weights. It trades a little training fit for a preference toward smaller coefficients, which can help when many explanations fit the observations similarly well.

**Check.** Can zero training MSE prove a model will predict unseen examples correctly? **Answer:** no. It only describes the observed training pairs. Even our line’s perfect fit does not prove that the real relationship remains linear outside those inputs.

**First pass:** explain input → prediction → loss → gradient → update → held-out evaluation. **Later:** projection geometry, coefficient uncertainty, ridge derivations, $R^2$, multiclass softmax, and formal bias–variance analysis.

<a id="m1-15"></a>
## 1.15 · ML3 — SVMs and Kernels

[Full lecture: SVMs and Kernels](../../content/1_Round_1/1.15-ML3-kernel-methods-svms.md)

Suppose many straight boundaries separate two groups of points perfectly. Which should we choose? A **support vector machine**, or SVM, prefers a boundary with a large **margin**: a wide gap to the closest points.

In two dimensions the boundary is a line. With more features it is a hyperplane, written $w^Tx+b=0$. Its sign determines the predicted side. The distance of a point from the boundary is $|w^Tx+b|/\|w\|_2$. Dividing matters: multiplying $w$ and $b$ by 100 leaves the boundary unchanged, so a raw score is not itself a geometric distance.

The closest points constrain how wide the margin can become. They are the support vectors. With noisy or overlapping data, demanding perfect separation can be unreasonable. A **soft margin** permits violations while penalizing them; a parameter balances violations against the preference for a wide margin.

What if the classes form an inner circle and an outer ring? A straight line in the original coordinates cannot separate them. A new feature such as $x_1^2+x_2^2$ exposes the radius, making separation easier.

A **kernel** computes certain feature-space dot products without explicitly constructing all those features. It is a way to change the geometry used by the classifier. Its settings still need validation; a very localized similarity can overfit.

**Check.** Does making all coefficients ten times larger create a larger margin? **Answer:** no. The boundary and normalized distances are unchanged.

**First pass:** choose a separating boundary by its margin, then understand why a new representation helps. **Later:** hinge loss, dual optimization, kernel validity, and RBF tuning.

<a id="m1-16"></a>
## 1.16 · ML4 — Trees and Ensembles

[Full lecture: Trees and Ensembles](../../content/1_Round_1/1.16-ML4-tree-based-models-ensembles.md)

Imagine predicting an outcome by asking questions: “Is area above 100?” then “Does the house have more than three rooms?” A **decision tree** recursively splits the examples into smaller groups. Each leaf gives a prediction, such as the group’s average target or most common class.

Training asks which split makes the resulting groups more internally consistent. For classification, one measure is **Gini impurity**, $1-\sum_c p_c^2$, where $p_c$ is a class fraction. A half-and-half binary group has impurity $0.5$; a pure group has impurity 0. Compare splits using the group-size-weighted impurity afterward.

A deep tree can isolate individual examples and memorize them. Limit depth or require enough examples in each leaf to restrict that behavior.

Now train many trees. **Bagging** trains them on resampled datasets and averages or votes. A **random forest** also varies which features are considered at each split, helping trees make less correlated mistakes. Averaging identical trees would add little.

**Boosting** builds models sequentially. Each new model addresses errors of the current ensemble. For squared-error regression, if a target is 5 and the ensemble predicts 3, a new tree can learn a residual target of 2. A learning rate controls how much of the correction is added. Other losses use corresponding gradient-based corrections.

**Check.** What distinguishes a random forest from boosting? **Answer:** forests combine separately trained trees; boosting chooses successive trees based on the current ensemble’s errors.

**First pass:** splits, leaves, overfitting, averaging, and sequential correction. **Later:** entropy, AdaBoost weights, gradient boosting derivations, and library-specific controls.

<a id="m1-17"></a>
## 1.17 · ML5 — Clustering Methods

[Full lecture: Clustering Methods](../../content/1_Round_1/1.17-ML5-clustering.md)

What if we have measurements but no labels? We can ask whether examples form useful groups. This is **clustering**, an unsupervised task. A discovered group is a consequence of the features and grouping rule; it is not automatically a real-world category.

**k-means** chooses $k$ centers and repeatedly does two things: assign each example to its closest center, then replace each center by the mean of its assigned points. For values $0,2,8,10$ with initial centers 0 and 10, the assignments are $(0,2)$ and $(8,10)$; updated centers are 1 and 9.

The objective adds squared distances to assigned centers. Each assignment or mean-update step cannot increase that objective, but different initial centers can lead to different local solutions. Scaling matters because distance determines the groups.

Other clustering methods change the notion of a group. **Hierarchical clustering** repeatedly merges groups, giving a tree you can cut at different levels. **DBSCAN** connects dense regions and can mark isolated points as noise; its neighborhood scale matters. A **Gaussian mixture** models several bell-shaped components and gives soft membership probabilities, so a point need not belong with complete certainty to one component.

The choice should follow what group structure would be useful: compact clouds, nested groups, or dense irregular regions. An attractive plot alone is not evidence that the chosen grouping is meaningful.

**Check.** Is k-means guaranteed to discover the number of groups? **Answer:** no. You choose $k$; the method optimizes centers for that choice.

**First pass:** grouping depends on a similarity rule. **Later:** initialization, linkage criteria, mixture-model EM, and clustering metrics.

<a id="m1-18"></a>
## 1.18 · DL1 — MLPs and Activations

[Full lecture: MLPs and Activations](../../content/1_Round_1/1.18-DL1-neural-networks-perceptrons-mlps-activations.md)

A linear model forms one weighted sum. What if we build several weighted sums, transform them, and let another layer combine the results? The intermediate values become learned features.

A layer first computes $z=Wx+b$. It then applies an **activation function** entry by entry. For ReLU, $\operatorname{ReLU}(z)=\max(0,z)$: negative entries become zero and positive entries pass through. If $z=(-2,3)$, the output is $(0,3)$.

Why add this step? Without nonlinear activations, stacking linear or affine layers collapses to one affine transformation:

$$
W_2(W_1x+b_1)+b_2=(W_2W_1)x+(W_2b_1+b_2).
$$

Extra layers would not escape the original model family. Nonlinearity allows different responses in different input regions, making curved or piecewise boundaries possible.

A **multilayer perceptron**, or MLP, repeats these transformations. The forward pass produces a prediction; a loss compares it with the target; backpropagation computes gradients; an optimizer updates weights. The underlying training story is the same as linear regression, with a more flexible prediction function.

Flexibility does not guarantee learning. Initialization affects whether signals and gradients remain at useful scales, and more capacity can overfit.

**Check.** Why is “add ten linear layers” not enough to model arbitrary nonlinear relationships? **Answer:** their composition is still one affine map if no nonlinear operation intervenes.

**First pass:** learned intermediate features and the need for nonlinearity. **Later:** activation choices, initialization formulas, parameter counting, and approximation theorems.

<a id="m1-19"></a>
## 1.19 · DL2 — Regularization and BatchNorm

[Full lecture: Regularization and BatchNorm](../../content/1_Round_1/1.19-DL2-neural-network-regularization-dropout-batchnorm.md)

A model learns the training examples better every epoch while validation performance worsens. The optimizer is succeeding at its training objective, but that improvement is not carrying over. We need to influence what kinds of solutions training prefers.

**Weight penalties** make large weights more costly. **Early stopping** keeps a model from an earlier point, selected using validation performance. **Data augmentation** supplies altered examples whose labels should stay valid. These are different ways to influence generalization.

**Dropout** randomly removes selected activations during training. With drop probability $p$, retained activations are commonly divided by $1-p$ so their expected value is unchanged. For $p=0.5$, an activation of 6 becomes either 0 or 12; its expectation remains 6. At inference, this randomness is normally disabled.

**Batch normalization** addresses activation scale. During training, it estimates a mean and variance across a batch for each feature or channel, normalizes, then applies learned scale and shift. During usual inference it uses accumulated training statistics. Therefore the same input can behave differently in training and evaluation modes.

Normalization and regularization overlap in their effects but answer different questions. Normalization controls internal scales; it does not guarantee that the model generalizes. BatchNorm can also become unreliable with tiny or unrepresentative batches. Layer normalization uses a different set of values within each example.

**Check.** Why switch to evaluation mode before reporting predictions from a dropout/BatchNorm model? **Answer:** to use its intended inference behavior rather than training-time randomness and batch statistics.

**First pass:** diagnose overfitting and understand train/evaluation behavior. **Later:** penalty geometry, normalization axes, gradient clipping, and BatchNorm derivatives.

<a id="m1-20"></a>
## 1.20 · DL3 — Training and Generalization

[Full lecture: Training and Generalization](../../content/1_Round_1/1.20-DL3-model-training.md)

You train two models. One has high error on both training and validation data. The other has low training error but high validation error. These patterns suggest different next steps.

The first may be too restricted, poorly optimized, or missing useful features. The second may be fitting details that do not transfer, or it may face a mismatch between the two datasets. The curves suggest hypotheses; they do not prove a single cause.

Keep three roles separate. **Training** fits weights. **Validation** selects settings and checkpoints. **Testing** evaluates the selected procedure. If you repeatedly use the test score to choose changes, that set has become part of selection.

An **epoch** is one pass through the training examples. A **step** is one parameter update. With 1,000 examples in batches of 100, one epoch contains 10 steps if every example is used once.

A learning-rate schedule changes update scale over training. Larger early steps may move quickly; smaller later steps may refine a solution. Warmup begins with smaller steps and increases them initially. No schedule compensates for mislabeled targets or a broken loss.

Start with a small experiment whose behavior you can inspect. Can the implementation fit a tiny dataset? Does a simple baseline work? Do the splits represent the intended use? These checks give subsequent comparisons meaning.

**Check.** Can the epoch with minimum training loss be worse for deployment than an earlier epoch? **Answer:** yes. Validation performance can worsen while training fit improves.

**First pass:** read both curves and protect the evaluation split. **Later:** cross-validation, bias–variance decompositions, scheduling rules, and systematic experiments.

<a id="m1-21"></a>
## 1.21 · DL4 — Optimization

[Full lecture: Optimization](../../content/1_Round_1/1.21-DL4-optimization-adam-sgd.md)

In 1.14, gradient descent used all training examples to calculate each update. For a large dataset, that can mean a long wait before moving once. Could a smaller set provide a useful direction?

A **mini-batch gradient** averages derivatives from a subset. It estimates the full-data gradient and permits more frequent updates. Using one example at a time is the classical stochastic-gradient case. People also use “SGD” broadly for mini-batch training.

The estimate is noisy: one batch may suggest a slightly different direction from another. Training loss need not decrease after every step. A larger batch usually reduces sampling noise, but costs more per update and does not automatically improve the final model.

**Momentum** remembers recent gradients. Imagine descending a narrow valley: directions across the valley alternate, while the useful direction along it persists. An accumulated direction can reduce the alternating motion and preserve progress.

**Adam** also tracks recent squared gradients to adjust update scales per parameter, along with an average gradient direction. Its early averages need bias correction because they start at zero. **AdamW** separates weight decay from this adaptive gradient scaling.

These methods still use the same basic ingredients: parameters, a loss, gradients, and updates. They organize the information from gradients differently; they do not know what a good prediction means independently of the loss and data.

**Check.** Is gradient descent an alternative to a neural network? **Answer:** no. A neural network is a model; gradient descent is a way to train parameters.

**First pass:** full batch versus mini-batch, momentum, and adaptive scaling. **Later:** Adam’s equations, bias correction, decay conventions, and convergence analysis.

<a id="m1-22"></a>
## 1.22 · CV1 — CNN Fundamentals

[Full lecture: CNN Fundamentals](../../content/1_Round_1/1.22-CV1-convolutional-neural-networks.md)

A small edge can appear anywhere in an image. A fully connected layer would need separate weights for each location. A **convolutional layer** reuses the same small detector across locations.

Start in one dimension. Slide a filter $(1,-1)$ over $(1,3,2,0)$. At each position multiply matching entries and add. With no padding and stride 1, the outputs are $-2,1,2$. The same rule detects local changes everywhere.

For an image, a filter covers a small rectangle and combines input channels. Multiple learned filters produce multiple output channels. Training discovers useful patterns rather than requiring us to hand-design every edge detector.

A **stride** controls how far the filter moves. **Padding** adds border values so the filter can operate near edges. For one spatial dimension, output size is

$$
\left\lfloor\frac{H+2P-K}{S}\right\rfloor+1,
$$

for input size $H$, padding $P$, filter size $K$, and stride $S$, with dilation 1. For $H=5,K=3,P=0,S=1$, there are three valid positions.

Stacking layers lets later features depend on larger image regions: their **receptive field** grows. Pooling or strided layers reduce spatial resolution. A final classifier combines features into a class prediction.

**Check.** Does moving a filter to another position introduce another set of learned filter weights? **Answer:** no. Reusing weights is the central idea.

**First pass:** local patterns, shared weights, channels, and output shapes. **Later:** receptive-field calculations, convolution gradients, architectures, and boundary effects.

<a id="round-2"></a>
# Round 2 — Deeper models and better evaluation

<a id="m2-1"></a>
## 2.1 · MA4 — Matrix Backpropagation

[Full lecture: Matrix Backpropagation](../../content/2_Round_2/2.1-MA4-backpropagation-mechanics.md)

A network might have a million parameters, but its final loss is one number. We need to know how every parameter contributed to that number. Recomputing a separate forward experiment for every parameter would be expensive.

**Backpropagation** applies the chain rule backward through the calculation, reusing intermediate derivatives. Start with a tiny network: $h=wx$, prediction $\hat y=vh$, and loss $L=(\hat y-y)^2$. Take $x=2,w=3,v=1,y=5$. The forward pass gives $h=6,\hat y=6,L=1$.

Now move backward. The loss responds to prediction with derivative $2(6-5)=2$. The prediction responds to $v$ with derivative $h=6$, so $\partial L/\partial v=12$. The prediction responds to $h$ with derivative $v=1$, so $\partial L/\partial h=2$. Finally $h$ responds to $w$ with derivative $x=2$, giving $\partial L/\partial w=4$.

Both parameter derivatives reuse the derivative at the prediction. In a large network, this reuse happens throughout the computation graph. If a value affects the loss along multiple paths, add the contributions from those paths.

Matrix notation collects these operations for batches and layers. For $Z=XW$, if $G$ is the derivative of loss with respect to $Z$, then $\nabla_W L=X^TG$ and $\nabla_X L=GW^T$. Shapes explain the transposes: if $X$ is $(n,d)$ and $G$ is $(n,h)$, the weight gradient is $(d,h)$, matching $W$.

**Check.** Is backpropagation itself an optimizer? **Answer:** no. It computes gradients; an optimizer decides how to use them.

**First pass:** trace the scalar example and check shapes. **Later:** activation derivatives, bias reductions, matrix identities, and finite-difference checks.

<a id="m2-2"></a>
## 2.2 · MA5 — Advanced Linear Algebra

[Full lecture: Advanced Linear Algebra](../../content/2_Round_2/2.2-MA5-advanced-linear-algebra-projections-svd-low-rank.md)

A large matrix may contain many entries but only a few important patterns. Imagine two columns that are almost copies of one another. Storing and analyzing both as entirely separate directions exaggerates how much independent information is present.

The **singular value decomposition**, or SVD, writes a matrix as $X=U\Sigma V^T$. Read this as three operations: express the input in directions given by $V$, stretch those directions by the nonnegative singular values in $\Sigma$, and express the result using directions given by $U$.

For the matrix with diagonal entries 3 and 1, the directions are already the coordinate axes. It stretches one direction by 3 and the other by 1. Keeping only the larger stretch gives the matrix with diagonal entries 3 and 0. This **rank-one approximation** discards the weaker direction. Truncated SVD gives an optimal rank-constrained approximation under standard squared-entry error.

Small singular values also explain unstable inversion. If an operation shrinks a direction by $0.001$, reversing it multiplies that direction by 1,000, including any measurement error. This is **ill-conditioning**.

The **pseudoinverse** extends solving to rectangular or rank-deficient matrices, with a minimum-norm least-squares solution. QR and SVD solvers are useful because explicitly forming normal equations can worsen numerical conditioning.

**Check.** Why can nearly redundant features give stable predictions but unstable individual coefficients? **Answer:** very different coefficients can cancel along nearly redundant directions and produce similar outputs.

**First pass:** separate important directions from weak ones and understand unstable reversal. **Later:** the optimal-approximation proof, condition numbers, QR, and numerical rank selection.

<a id="m2-3"></a>
## 2.3 · ML6 — Model Evaluation

[Full lecture: Model Evaluation](../../content/2_Round_2/2.3-ML6-model-evaluation.md)

Suppose only 10 of 100 messages are spam. Predicting “not spam” for everything gives 90% accuracy while catching no spam. A useful metric must reflect the mistakes we care about.

Consider a detector that flags 12 messages. Eight are spam and four are legitimate. Of the ten spam messages, two were missed. Taking spam as the positive class gives 8 **true positives**, 4 **false positives**, 2 **false negatives**, and 86 **true negatives**.

**Precision** asks, “Among the messages we flagged, how many were spam?” It is $8/12=2/3$. **Recall** asks, “Among all spam messages, how many did we catch?” It is $8/10=0.8$. The denominators reveal the distinction.

**F1** combines these as $2PR/(P+R)$, which here is $8/11\approx0.727$. It does not account for true negatives and is not automatically the appropriate tradeoff for every application.

A probability threshold changes the tradeoff. Lowering it usually flags more messages, increasing recall while potentially admitting more false positives. ROC and precision–recall curves examine behavior across thresholds; the positive-class frequency especially matters for interpreting precision.

A separate question is **calibration**. Among examples assigned probability 0.8, do roughly 80% actually belong to the positive class? A model can rank examples well while reporting probabilities that are too confident.

**Check.** Which metric directly answers “How many real spam messages did we miss?” **Answer:** recall, or its complement, the false-negative rate. Precision answers a different question about flagged messages.

**First pass:** build a confusion matrix and interpret denominators. **Later:** ROC-AUC, PR-AUC, calibration curves, Brier scores, and threshold selection on validation data.

<a id="m2-4"></a>
## 2.4 · ML7 — Dimensionality Reduction

[Full lecture: Dimensionality Reduction](../../content/2_Round_2/2.4-ML7-dimensionality-reduction.md)

Suppose height in centimeters and height in inches are two features. They occupy two columns but describe one varying quantity. More generally, many measurements may move together. Could we describe them using fewer coordinates?

**Principal component analysis**, or PCA, first centers the data. It then chooses a unit direction along which projected observations vary as much as possible. The next direction captures as much remaining variance as possible while being perpendicular to the first.

For centered points $(-1,-1),(0,0),(1,1)$, all variation lies along the diagonal. Choose $u=(1,1)/\sqrt2$. The new coordinate is $z=x^Tu$. The three coordinates are $-\sqrt2,0,\sqrt2$. Reconstructing with $zu$ recovers every point exactly: one coordinate suffices for this dataset.

For a more general cloud, reconstruction loses information. PCA chooses the linear subspace minimizing total squared reconstruction error, equivalently maximizing retained variance. It does not promise to preserve every pairwise distance or the information most useful for a label. A low-variance feature can still determine the target.

Scaling affects the answer: a feature measured in large units may dominate variance. Decide whether raw or standardized variation answers your question.

Methods such as t-SNE emphasize neighborhood structure for visualization. Apparent gaps and cluster sizes in their plots are not simple measurements of corresponding high-dimensional distances.

**Check.** If a feature varies very little but perfectly determines the class, can PCA discard it? **Answer:** yes. PCA has no labels and optimizes variance, not predictive usefulness.

**First pass:** projection, compression, and what is lost. **Later:** PCA through SVD, kernel PCA, manifold assumptions, and visualization parameters.

<a id="m2-5"></a>
## 2.5 · DL5 — Advanced Optimization

[Full lecture: Advanced Optimization](../../content/2_Round_2/2.5-DL5-advanced-optimization.md)

Why can one loss train quickly while another sends gradient descent zigzagging? Consider $L(a,b)=a^2+100b^2$. Its contours are long, narrow ellipses. The gradient is $(2a,200b)$: the loss changes much more sharply in the $b$ direction.

At $(1,1)$, a learning rate of 0.1 moves to $(0.8,-19)$, enormously worsening the loss. A much smaller rate controls the steep direction but can make progress along the shallow direction slow. This is an optimization consequence of **conditioning**, the imbalance in curvature across directions.

A **convex** loss has no nonglobal local minima. That simplifies what success means, but it does not make every step size safe. A **Hessian** describes how gradients change; Newton’s method uses curvature to rescale directions. For the quadratic $L(w)=(w-3)^2$, a Newton step subtracts $L'/L''=(2(w-3))/2$ and reaches 3 directly. General nonlinear problems need more care, and full Hessians can be expensive.

Neural-network losses are generally nonconvex. They may have saddle points and many equivalent parameter settings. Mini-batch noise further means that an update follows an estimate of the gradient. With a constant learning rate, noise can keep parameters moving around a promising region instead of settling at an exact stationary point.

**Check.** Does a small gradient certify the best possible neural network? **Answer:** no. It is local information about the chosen loss and current parameters.

**First pass:** curvature, step size, conditioning, and stochastic updates. **Later:** convergence rates, constrained optimization, Newton variants, and sharpness-aware methods.

<a id="m2-6"></a>
## 2.6 · CV2 — Vision Classification

[Full lecture: Vision Classification](../../content/2_Round_2/2.6-CV2-computer-vision-classification-augmentation.md)

An image classifier might learn that every training photo of a bird has a blue background. That shortcut can work on training data and fail when the bird appears in a tree. Good training examples should encourage the distinctions the task actually requires.

**Data augmentation** changes training images while preserving their labels. A crop or brightness change can show that location or illumination is not decisive. But the assumption must be true: rotating a handwritten 6 can change its identity, and an aggressive crop can remove the object entirely.

Build the experiment around the intended prediction. Separate training and evaluation images before fitting transforms or choosing settings. Keep different views of the same original object together when splitting if sharing that object would make evaluation misleading.

A pretrained CNN can provide useful features with fewer labeled examples than training everything from scratch. First test a simple classifier using those features; then decide whether fine-tuning improves held-out performance.

Self-supervised vision goes further by deriving training tasks from images themselves. A masked-image model predicts missing content. A view-matching method learns consistent representations across chosen transformations. The transformation specifies what information should remain stable.

**Check.** Is an augmentation useful merely because the output still looks like a plausible image? **Answer:** no. It must preserve the target and reflect a variation the model should handle.

**First pass:** data quality, label-preserving transformations, and a baseline classifier. **Later:** augmentation policies, masked autoencoders, teacher–student methods, and full training recipes.

<a id="m2-7"></a>
## 2.7 · CV3 — U-Net Segmentation

[Full lecture: U-Net Segmentation](../../content/2_Round_2/2.7-CV3-semantic-segmentation-unet-masks.md)

Classification asks what is in an image. **Semantic segmentation** asks which class belongs to every pixel. For a road scene, the output is a grid labeling road, car, sky, and other classes.

A classifier often shrinks spatial resolution to collect broad context. Segmentation needs that context but also needs precise boundaries. If a small object vanishes during downsampling, a coarse feature map alone may struggle to restore its location.

A **U-Net** combines two paths. The encoder shrinks the image and builds contextual features. The decoder increases spatial resolution to produce a mask. Skip connections bring detailed features from corresponding encoder resolutions into the decoder. These connections help combine “what is here?” with “exactly where is it?”

Pixelwise cross-entropy treats each location as a classification. Overlap metrics assess entire regions. If a predicted foreground region contains 6 pixels, the true region contains 5, and they overlap on 4, then the union has $6+5-4=7$ pixels. **Intersection over union**, or IoU, is $4/7$. **Dice** is twice the intersection divided by the sum of sizes: $8/11$.

A mask of all background can achieve high pixel accuracy when foreground objects are tiny, so accuracy alone may miss the failure.

**Check.** Why are skip connections especially useful here? **Answer:** they preserve spatial detail that the low-resolution bottleneck may not retain.

**First pass:** per-pixel labels, downsampling versus localization, and overlap. **Later:** upsampling artifacts, class imbalance, loss choices, and instance segmentation.

<a id="m2-8"></a>
## 2.8 · CV4 — ResNets and Transfer Learning

[Full lecture: ResNets and Transfer Learning](../../content/2_Round_2/2.8-CV4-modern-vision-architectures-resnet-efficientnet-transfer.md)

Suppose a deep layer only needs to slightly refine an already useful representation. Making it learn the entire desired transformation from scratch can be unnecessary. A **residual block** outputs $x+F(x)$: preserve the input and learn a correction.

If no correction is needed, $F(x)$ can be near zero. The addition also creates a direct path through which derivatives can flow. When dimensions differ, a projection can make the shortcut compatible. Residual connections help optimization; they do not eliminate every training difficulty.

**Transfer learning** uses features already learned on another dataset. For example, a visual encoder may have learned edges, textures, and object parts. A new task can train a classifier on top of these features, then optionally adjust some or all of the encoder.

Freezing the encoder preserves its parameters while the new head learns. Fine-tuning allows the representation to change, usually requiring care with learning rates and limited data. Transfer may fail if the new domain needs information the old representation discarded.

Architectures also trade depth, width, and image resolution. Increasing resolution preserves finer detail but creates more spatial work. Wider networks store more feature channels. There is no universal best allocation for every data and compute budget.

**Check.** If $F(x)=0$ in a same-shape residual block, what is its output? **Answer:** $x$. The block can preserve the representation exactly.

**First pass:** learn corrections, reuse representations, and evaluate transfer. **Later:** compound scaling, hierarchical architectures, feature freezing strategies, and parameter-efficient adaptation.

<a id="m2-9"></a>
## 2.9 · TF1 — Self-Attention Fundamentals

[Full lecture: Self-Attention Fundamentals](../../content/2_Round_2/2.9-TF1-transformer-fundamentals.md)

In “the animal crossed the street because it was tired,” understanding “it” requires connecting separated words. A fixed local filter only sees a nearby region at each layer. **Attention** lets one position gather information from other positions according to their current content.

For each token, build a **query**, a **key**, and a **value** using learned transformations. A query describes what the current position is looking for. A key describes how another position can be matched. A value is the information that position contributes if selected.

Compare a query with each key using dot products. Convert scores into nonnegative weights that sum to 1 using **softmax**, $a_j=e^{s_j}/\sum_k e^{s_k}$. Then form a weighted average of values. If weights are $(0.25,0.75)$ and scalar values are $(2,6)$, the result is $0.25(2)+0.75(6)=5$.

For all positions together, this is

$$
\operatorname{Attention}(Q,K,V)
=\operatorname{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V.
$$

$QK^T$ collects query–key scores. $d_k$ is the number of coordinates in each key; the scaling controls how large scores become as that width grows. Softmax acts separately on each query’s row. The final multiplication mixes values.

**Multi-head attention** performs several such lookups with different learned projections. A transformer block combines attention with a per-token feed-forward network, normalization, and residual connections. Position information is needed because content matching alone does not specify word order. See the original [Transformer paper](https://arxiv.org/abs/1706.03762) for the architecture that introduced this combination.

**Check.** Do attention weights sum to 1 over the values available to one query, or over the whole batch? **Answer:** over the available keys for that query.

**First pass:** score → normalize → weighted mixture. **Later:** projection shapes, head dimensions, masking, normalization placement, and computational cost.

<a id="m2-10"></a>
## 2.10 · TF2 — BERT and Masked LM

[Full lecture: BERT and Masked LM](../../content/2_Round_2/2.10-TF2-transformer-architectures-bert-mlm.md)

A sentence with a missing word creates its own exercise: “She poured tea into the ___.” The surrounding text gives clues, and the original word provides a target without a human labeling each example separately.

**Masked language modeling** trains on that kind of prediction. BERT uses an encoder whose positions can generally attend in both directions in the corrupted input. The representation of a word can therefore incorporate text before and after it.

This differs from ordinary left-to-right generation. If the task is to predict the next word before it exists, future words cannot be available. A mask-and-reconstruct objective instead makes sense when the input is already present and we want useful contextual representations.

After pretraining, a task-specific head can use the representations for classification, tagging, or other tasks. Pretraining and downstream training ask different questions, but the earlier learned features can be reused.

A **token** need not be a whole word; it may be a subword piece. The classifier predicts a distribution over the vocabulary at selected positions, and cross-entropy rewards the original token. The details of how positions are corrupted prevent the model from relying solely on an artificial mask symbol.

**Check.** Is reading words on both sides of a blank cheating? **Answer:** not for masked reconstruction; that is the defined task. It would be leakage for strict next-token prediction.

**First pass:** reconstruct missing content using context on both sides. **Later:** BERT’s corruption proportions, task heads, normalization variants, and alternatives to masked prediction.

<a id="m2-11"></a>
## 2.11 · TF3 — GPT and Causal LM

[Full lecture: GPT and Causal LM](../../content/2_Round_2/2.11-TF3-transformer-architectures-gpt-autoregressive.md)

Now remove the right-hand context. Given “She poured tea into the,” predict what comes next. After selecting a token, append it and predict again. This is **autoregressive** generation: later outputs depend on earlier outputs.

During training, the original sequence supplies the next-token targets. A **causal mask** prevents each position from reading later tokens, so the model cannot peek at its answer. Many positions can still be trained in parallel because the correct earlier tokens are already present in the training sequence.

The probability of a sequence factors into conditional probabilities:

$$
p(x_1,x_2,x_3)=p(x_1)p(x_2\mid x_1)p(x_3\mid x_1,x_2).
$$

If these probabilities are $0.5,0.4,0.25$, the sequence probability is $0.05$. Logarithms turn their product into a sum, making the negative log probability a convenient training loss.

At generation time, a distribution is not yet a chosen token. **Greedy decoding** takes the highest-probability choice. Sampling can produce more varied continuations. Temperature and top-k/top-p rules modify how choices are drawn; they change decoding, not the already learned weights.

**Perplexity** is the exponential of average negative log probability when natural logs are used. It describes how well the model predicts held-out tokens. It does not directly measure factual accuracy, usefulness, or reasoning quality.

**Check.** Why does generation usually proceed sequentially even though training predictions can be computed in parallel? **Answer:** generated earlier tokens are unknown until selected, while training provides the original sequence.

**First pass:** predict, append, repeat—and forbid future information during training. **Later:** likelihood evaluation, decoding controls, cache reuse, and sequence-level evaluation.

<a id="m2-12"></a>
## 2.12 · TF4 — T5 and Seq2Seq Models

[Full lecture: T5 and Seq2Seq Models](../../content/2_Round_2/2.12-TF4-transformer-architectures-t5-encoder-decoder.md)

Translation has two sequences with different jobs. The source sentence is already available; the target sentence must be generated. An **encoder–decoder** model reflects that distinction.

The encoder reads the source and produces contextual representations. The decoder generates the target one token at a time. It uses causal self-attention over the target prefix and **cross-attention** to the encoded source. The whole source can be visible because it is an input, while future target tokens remain hidden.

Suppose the source is “bonjour” and the target is “hello there.” When learning to predict “there,” the decoder receives the correct earlier target “hello.” This is **teacher forcing**. At inference it must use its own earlier choices, so a mistaken choice changes later contexts.

T5 treats many tasks as text-to-text transformations and uses span-corruption pretraining: pieces of input text are removed, and the model learns to generate the missing spans. The source–target structure also supports summarization, where a long input becomes a shorter output.

The reason for cross-attention is practical: the decoder can retrieve relevant source information at each output position instead of forcing the entire source into one fixed summary vector.

**Check.** Can the decoder see all source tokens while predicting its first target token? **Answer:** yes. It must not see the future target, but the source is supplied input.

**First pass:** separate reading the input from generating the output. **Later:** attention variants, corruption objectives, teacher-forcing mismatch, and decoding strategies.

<a id="m2-13"></a>
## 2.13 · RP1 — Autoencoders and Latent Spaces

[Full lecture: Autoencoders and Latent Spaces](../../content/3_Camp/2.13-RP1-representation-learning-autoencoders-vaes-latent-spaces.md)

An image may contain thousands of pixel values. Could a short description retain enough information to reconstruct it? An **autoencoder** learns an encoder $z=f(x)$ and a decoder $\hat x=g(z)$. The intermediate $z$ is a **latent representation**.

Training compares the reconstruction with the input, for example with $\|x-\hat x\|^2$. No class labels are required: the input itself supplies the target. A restricted code encourages the model to retain structure useful for reconstruction.

For points $(t,t)$, the encoder can store just $z=t$ and the decoder can return $(z,z)$. Two coordinates reduced to one without loss. Real images are more complicated, but the question is the same: which variations need separate coordinates?

A sufficiently powerful unrestricted autoencoder can simply copy inputs, so reconstruction alone is not a guarantee of useful compression. A **denoising autoencoder** receives a corrupted input but reconstructs the clean one, encouraging it to exploit predictable structure.

Reconstructing existing examples also differs from generating new ones. A plain autoencoder does not ensure arbitrary latent points decode into plausible data. A variational autoencoder adds a probabilistic structure, developed in 3.10, to make sampling better defined.

**Check.** Does a latent coordinate automatically correspond to a human concept such as “smile”? **Answer:** no. The objective can learn mixed or hard-to-interpret coordinates.

**First pass:** compress → reconstruct, and understand what the objective rewards. **Later:** the relationship to PCA, denoising objectives, variational encoders, and representation evaluation.

*Repository note: this module retains number 2.13 but its source file and current catalog placement are in Camp. It appears here beside 2.12 and 2.14 to preserve the numbered learning sequence.*

<a id="m2-14"></a>
## 2.14 · RP2 — Contrastive Learning

[Full lecture: Contrastive Learning](../../content/2_Round_2/2.14-RP2-contrastive-learning.md)

Suppose two photographs show the same object under different lighting. We want their representations to stay similar despite the lighting change. **Contrastive learning** trains by comparing related examples with alternatives.

Choose an anchor, a positive example that should match it, and negative examples that should not. Convert the examples into vectors. Similarity can be measured with normalized dot products, also called cosine similarity. A loss rewards the positive’s similarity relative to the alternatives.

One common form is

$$
L=-\log\frac{\exp(s_+/\tau)}{\exp(s_+/\tau)+\sum_j\exp(s_j/\tau)}.
$$

Here $s_+$ is the positive-pair similarity, $s_j$ are negative-pair similarities, and $\tau>0$ is a temperature controlling score sharpness. The fraction behaves like the probability of selecting the correct match. Increasing all similarities equally does not solve the comparison.

Why include alternatives? If we only demand “make everything similar,” returning one constant vector can satisfy that demand. This is **collapse**. Non-contrastive methods need other mechanisms to prevent collapse, such as variance constraints or carefully designed training asymmetry.

The positive-pair rule defines what information should be ignored. Two crops of one image may be valid views of the same object—or one crop may remove the object. Image–caption matching similarly teaches relationships supported by the paired data.

**Check.** Is a model useful if every embedding is identical and all positive pairs match perfectly? **Answer:** no. Nothing can be distinguished; the representation has collapsed.

**First pass:** learn similarity by comparison and define positives carefully. **Later:** InfoNCE derivations, queues, large batches, CLIP, and methods without explicit negatives.

<a id="camp"></a>
# Camp — Representations, language, and generation

<a id="m3-1"></a>
## 3.1 · PS4 — Information Theory

[Full lecture: Information Theory](../../content/3_Camp/3.1-PS4-information-theory-core.md)

A fair coin landing heads is unsurprising. A supposedly rare event occurring is more surprising. Information theory quantifies this using $-\log p$: events assigned smaller probability carry more surprise.

Using base-2 logs, an event with probability $1/2$ carries 1 bit of surprise, while probability $1/8$ carries 3 bits. **Entropy** is the expected surprise under the true distribution:

$$
H(p)=-\sum_x p(x)\log p(x).
$$

A fair coin has entropy 1 bit. A coin known always to land heads has entropy 0: no uncertainty remains.

Now suppose observations come from $p$, but a model predicts probabilities $q$. Scoring the observations by $-\log q$ gives **cross-entropy**. The extra expected cost over knowing $p$ is **KL divergence**:

$$
H(p,q)=H(p)+D_{\mathrm{KL}}(p\|q).
$$

The first term is fixed with respect to the model. Lowering cross-entropy therefore improves the model’s probability assignment relative to the data distribution. KL is nonnegative but not symmetric; swapping its arguments changes which distribution supplies the examples being averaged over.

**Mutual information** asks how much learning one variable reduces uncertainty about another. If a label is completely determined by a feature, learning that feature removes all uncertainty about the label. If they are independent, learning one gives no information about the other.

**Check.** Why is a confidently wrong prediction heavily penalized by cross-entropy? **Answer:** it assigns the observed outcome tiny probability, making its negative log large.

**First pass:** surprise, average surprise, and the cost of inaccurate probabilities. **Later:** KL derivations, mutual-information identities, coding theorems, and bottleneck objectives.

<a id="m3-2"></a>
## 3.2 · CV5 — Object Detection

[Full lecture: Object Detection](../../content/3_Camp/3.2-CV5-object-detection-fpn-yolo.md)

An image classifier can tell you that a photo contains dogs. It cannot necessarily tell you how many or where. **Object detection** predicts both categories and bounding boxes.

A box describes a location and size. The detector must learn which boxes contain objects, which classes they belong to, and how to refine their coordinates. Many candidate boxes may refer to the same object.

To compare a predicted box with a true box, use **intersection over union**. If their areas are 6 and 5 and their intersection is 3, the union is $6+5-3=8$, so IoU is $3/8$. Both classification and localization need to be right for a successful detection under a chosen criterion.

**Non-maximum suppression** is one way to remove duplicate candidates: keep a high-confidence box, suppress lower-confidence boxes that overlap it too much, and repeat. It is a heuristic; two genuinely distinct nearby objects can make that decision difficult.

Different object sizes require different detail. A **feature pyramid** combines representations at several spatial scales so a detector can use finer features for small objects and broader context for larger ones. Detector families differ in how candidates are proposed and refined.

**Check.** Can a detector have the correct class and still count as a bad prediction? **Answer:** yes. Its box may miss the object or have insufficient overlap.

**First pass:** classify and locate, handle duplicates, and understand IoU. **Later:** anchors, matching rules, focal loss, average precision, and detector architectures.

<a id="m3-3"></a>
## 3.3 · CV6 — Vision Transformers

[Full lecture: Vision Transformers](../../content/3_Camp/3.3-CV6-vision-transformers-vit-attention.md)

Attention takes a sequence of vectors. An image is a grid. To use a transformer on an image, divide it into patches and turn each patch into a vector, giving a sequence of **patch tokens**.

A $32\times32$ image divided into $8\times8$ patches produces $4\times4=16$ tokens. For an RGB image, each patch starts with $8\cdot8\cdot3=192$ values. A learned projection converts those values to the transformer’s representation width. Position information tells the model where patches came from.

Self-attention now lets patches exchange information. One patch representing an animal’s face can interact with another representing its body. A classifier uses a special summary token or a pooled representation to predict the image class.

A CNN builds locality and weight sharing directly into its operations. A vision transformer offers a different pattern of interactions and depends on data and training choices to learn useful visual structure. Neither architecture wins independently of the task and training setup.

Token count controls cost. Doubling both image dimensions at fixed patch size creates four times as many tokens. Full attention then considers roughly sixteen times as many token pairs. Smaller patches preserve detail but have the same kind of cost consequence.

**Check.** Does doubling image height and width merely double the number of patch tokens? **Answer:** no. It quadruples the token count at fixed patch size.

**First pass:** image → patches → vectors → attention. **Later:** positional interpolation, windowed attention, pretraining, and resolution tradeoffs.

<a id="m3-4"></a>
## 3.4 · NL1 — Tokenization and Embeddings

[Full lecture: Tokenization and Embeddings](../../content/3_Camp/3.4-NL1-natural-language-processing-tokenization-embeddings.md)

A model cannot directly multiply a sentence by a matrix. First we turn text into discrete units called **tokens**, then turn token identities into vectors.

Whole-word tokens make familiar words convenient but struggle with unfamiliar words and large vocabularies. Character or byte tokens can represent more text using fewer token types, but sequences become longer. Subword tokenization compromises: common pieces get their own tokens, while less common words can be assembled from pieces.

A token ID is just a label. ID 100 is not inherently twice the meaning of ID 50. An **embedding table** assigns each ID a learned vector. Looking up token 100 selects row 100 of that table; the numerical ID itself is not used as a meaningful measurement.

Training shapes these vectors. A model that predicts nearby words can learn that certain words occur in similar contexts. A contextual model then changes a token’s representation based on its neighbors: “bank” in a river sentence can differ from “bank” in a finance sentence even if the initial token embedding is identical.

Tokenization also affects computation and evaluation. Two tokenizers may split the same text into different sequence lengths. Per-token losses from those systems are therefore not directly comparable without accounting for representation differences.

**Check.** Why not feed token IDs directly as scalar numerical features? **Answer:** their magnitude and distances are arbitrary identifiers, not a useful geometry of meaning.

**First pass:** split text, assign IDs, look up vectors, contextualize. **Later:** byte-pair encoding, skip-gram objectives, negative sampling, and vocabulary tradeoffs.

<a id="m3-5"></a>
## 3.5 · NL2 — RNNs and Transfer Learning

[Full lecture: RNNs and Transfer Learning](../../content/3_Camp/3.5-NL2-sequence-models-transfer-learning.md)

Before using all-to-all attention, we can read a sequence one element at a time while carrying a state. A **recurrent neural network**, or RNN, updates that state from the current input and previous state:

$$
h_t=\phi(W_xx_t+W_hh_{t-1}+b).
$$

The same weights are reused at every position. $h_t$ is a summary of what the model has processed so far. For intuition, consider the simpler rule $h_t=0.5h_{t-1}+x_t$. An input’s contribution is halved on each later step; after ten steps it is multiplied by about $0.001$.

Backpropagating through time also multiplies many derivatives. Repeated small factors can erase gradients; large factors can make them explode. **LSTMs** and **GRUs** add gates that learn what to retain, forget, and write. Their designs make retention more controllable, though they do not guarantee unlimited memory.

Attention gives a different response to the bottleneck: keep representations of earlier positions available for direct lookup rather than requiring every detail to survive in one evolving state.

Transfer learning applies to sequences too. Pretrain on a broad objective, then adapt to a task. **Fine-tuning** changes parameters using examples. **In-context prompting** supplies examples in the input without ordinarily updating the model’s weights. These can both affect behavior, but through different mechanisms.

**Check.** Does reusing the same RNN weights mean the hidden state stays constant? **Answer:** no. The rule is fixed during a forward pass; the input and state change at each position.

**First pass:** repeated state updates, memory loss, gates, and adaptation. **Later:** backpropagation through time, gate equations, sequence-to-sequence models, and fine-tuning methods.

<a id="m3-6"></a>
## 3.6 · TF5 — RAG and Retrieval

[Full lecture: RAG and Retrieval](../../content/3_Camp/3.6-TF5-rag-retrieval-embeddings.md)

A language model’s weights may not contain a private document or a recent update. Instead of expecting it to recall everything, first retrieve relevant passages and provide them with the question. This is **retrieval-augmented generation**, or RAG.

The pipeline has several decisions. Split documents into passages, index them, retrieve candidates for the question, optionally rerank them, and give selected evidence to the generator. Each stage can fail independently.

**Sparse retrieval** matches terms and their importance. **Dense retrieval** compares learned vector representations, which can match related meanings without identical wording. A hybrid combines signals. A reranker spends more computation comparing a question and candidate passage together.

Passage size is a tradeoff. Tiny passages may lose the context that explains a fact; huge ones may dilute the relevant content and occupy too much of the model’s context. Overlap can retain continuity but can also produce duplicate results.

Suppose three passages contain the needed evidence and the top five results contain two of them. Recall at five is $2/3$ under that relevance definition. Even perfect retrieval does not guarantee a correct answer: the generator must use the evidence accurately and cite the passage that actually supports each claim.

**Check.** An answer is wrong. Does that prove the language model needs fine-tuning? **Answer:** no. The source may be missing, the chunking poor, the retrieval wrong, or the answer unsupported despite good evidence.

**First pass:** retrieve evidence, then generate from it; evaluate both stages. **Later:** approximate search, reranking, chunking experiments, and retrieval metrics.

<a id="m3-7"></a>
## 3.7 · TF6 — Positional Encoding

[Full lecture: Positional Encoding](../../content/3_Camp/3.7-TF6-relative-position-rope-positional-methods.md)

“The dog chased the cat” and “the cat chased the dog” use the same words. A model needs order to distinguish who did what. Content-based attention alone does not supply a position signal.

One solution adds a learned vector for each absolute position. Another makes the attention score depend on relative distance. **Rotary positional embeddings**, or RoPE, rotate pairs of query and key coordinates by angles determined by position.

Think of a two-dimensional arrow. Rotate one by angle $a$ and another by angle $b$. Their dot product reflects their relative orientation, including the difference $b-a$. Applied consistently to query and key coordinate pairs, this lets the score incorporate relative positional separation.

Different pairs rotate at different rates, giving multiple distance scales. The values still carry the information being mixed; RoPE’s standard positional rotation is applied to queries and keys.

The formula can accept a large position number, but that does not prove the trained model handles that position well. Longer inputs can create positional patterns and retrieval demands unlike training. Scaling methods modify position-to-angle mappings, introducing tradeoffs that need evaluation.

**Check.** Is successfully allocating a 100,000-token input evidence that a model uses a fact near the middle correctly? **Answer:** no. Test retrieval and reasoning at controlled positions and distances.

**First pass:** attention needs order, and rotations can encode relative position. **Later:** rotation matrices, frequency choices, position scaling, and context-extension evaluation.

<a id="m3-8"></a>
## 3.8 · TF7 — Cross-Attention

[Full lecture: Cross-Attention](../../content/3_Camp/3.8-TF7-cross-attention-multimodal-attention.md)

A translation decoder is producing a word and needs information from the source sentence. An image-answering system is producing text and needs information from image patches. In both cases, one stream asks questions of another.

This is **cross-attention**. Queries come from the stream being updated; keys and values come from the source it reads. The computation is the same score–normalize–mix operation as self-attention. The difference is where its inputs originate.

If there are 3 output-side queries and 5 source-side keys, the attention score matrix has shape $3\times5$. Each of the three query rows chooses a mixture of the five source values. The result has three positions: cross-attention updates the querying stream.

This can preserve more source detail than compressing an entire image into one vector. A different query can emphasize different image regions. But attention does not guarantee that the model uses the source correctly; the language context may still dominate a prediction.

A **dual encoder** instead embeds two items separately and compares their representations. This is efficient for retrieving candidates from a large collection. Cross-attention allows richer interactions for a particular pair, at the cost of processing that pair jointly.

**Check.** In text querying image patches, does the output have one position per patch or per text query? **Answer:** one per text query.

**First pass:** one stream retrieves information from another. **Later:** multimodal alignment, fusion choices, connector modules, and source-grounding tests.

<a id="m3-9"></a>
## 3.9 · RP4 — Autoregressive Generation

[Full lecture: Autoregressive Generation](../../content/3_Camp/3.9-RP4-autoregressive-generative-models.md)

Next-token prediction is not restricted to words. We can choose an order for pixels, audio samples, or compressed image codes and predict each element given earlier ones.

The chain rule writes a joint distribution as a product of conditionals:

$$
p(x_1,\ldots,x_T)=\prod_{t=1}^{T}p(x_t\mid x_1,\ldots,x_{t-1}).
$$

The symbol $\prod$ means multiply across positions. This factorization is exact; the learned conditional distributions are the approximation. Training supplies the earlier observed elements and scores the next one. Sampling produces one element, appends it, and continues.

The ordering determines what context is available. In a raster-ordered image model, an early pixel cannot use a later pixel that has not yet been generated. A different ordering changes the conditional problems the model must learn.

Sequential generation also costs time. A $256\times256$ RGB image contains 196,608 scalar channel values. Predicting each separately can require many steps. Compressing an image into a shorter sequence of discrete codes reduces sequence length, with the cost that the representation may lose detail.

A model can assign likelihood to observations under its chosen representation, but high likelihood and appealing samples are distinct evaluation questions. Decoding choices also affect which samples we see.

**Check.** Does the autoregressive factorization require a transformer? **Answer:** no. Transformers, recurrent networks, and masked convolutional networks can parameterize the conditionals.

**First pass:** choose an order, model conditionals, generate sequentially. **Later:** codebooks, pixel models, exact likelihood, and sampling strategies.

<a id="m3-10"></a>
## 3.10 · RP3 — Variational Autoencoders

[Full lecture: Variational Autoencoders](../../content/3_Camp/3.10-RP3-vae-encoder-decoder-generation.md)

A plain autoencoder can reconstruct its training inputs, but what latent vector should we sample to create a new example? A **variational autoencoder**, or VAE, starts with a sampling story: draw $z$ from a simple prior, then draw $x$ from a decoder distribution conditioned on $z$.

Training works backward too. Given $x$, an encoder estimates a distribution over latent explanations, called $q_\phi(z\mid x)$. The decoder is $p_\theta(x\mid z)$; $\phi$ and $\theta$ name their parameters.

The usual objective balances reconstruction against how far the encoder’s distribution departs from the prior:

$$
\mathrm{ELBO}
=\mathbb E_{q_\phi(z\mid x)}[\log p_\theta(x\mid z)]
-D_{\mathrm{KL}}(q_\phi(z\mid x)\|p(z)).
$$

We maximize it. The first term rewards latent samples that explain the input. The second discourages a completely unconstrained code distribution. “ELBO” means evidence lower bound: it is a tractable lower bound on the model’s log probability of the observation.

To train through sampling, write $z=\mu+\sigma\epsilon$, where $\epsilon$ is standard normal noise. The randomness is now an input to a differentiable calculation. If $\mu=2,\sigma=0.5,\epsilon=-1$, then $z=1.5$; its derivatives with respect to $\mu$ and $\sigma$ are 1 and $-1$. This is the reparameterization idea introduced in [Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114).

A decoder can sometimes learn to ignore $z$, leading to posterior collapse. Balancing reconstruction and latent regularity requires checking what the representation actually carries.

**Check.** Does the encoder output one fixed latent vector in the usual Gaussian VAE? **Answer:** it outputs distribution parameters, from which training samples a latent vector.

**First pass:** a sampling model, an approximate encoder, and two competing objective terms. **Later:** the ELBO derivation, Gaussian KL formulas, decoder likelihood choices, and collapse remedies.

<a id="m3-11"></a>
## 3.11 · GM1 — GANs

[Full lecture: GANs](../../content/3_Camp/3.11-GM1-generative-adversarial-networks.md)

Instead of specifying pixelwise reconstruction error, could we learn what makes a sample look like it belongs to the data distribution? A **generative adversarial network**, or GAN, trains two models together.

The generator transforms random input into a sample. The discriminator receives real and generated samples and predicts which are real. The generator changes to make its samples harder to distinguish; the discriminator changes to become better at the distinction.

For the discriminator, real samples receive label 1 and generated samples label 0. A commonly used generator loss is $-\log D(G(z))$. Here $G(z)$ is a generated sample and $D$ gives its estimated “real” probability. Minimizing that loss encourages a larger discriminator output for generated samples.

The difficulty is that each model changes the other model’s learning problem. This is a coupled training process, so familiar guarantees for minimizing one fixed bowl-shaped loss do not automatically apply.

A generator might discover a few convincing outputs and produce them repeatedly. This is **mode collapse**: plausible individual samples with poor coverage of the data’s variety. If a dataset contains ten kinds of object but the generator only produces one, inspecting a handful of attractive samples can hide the failure.

**Check.** Is generating one extremely realistic image repeatedly enough to model an image distribution well? **Answer:** no. It misses diversity and the relative frequencies of different kinds of data.

**First pass:** a generator learns from a changing discriminator, and realism differs from coverage. **Later:** minimax objectives, optimal discriminators, Wasserstein losses, and training stabilization.

<a id="m3-12"></a>
## 3.12 · GM2 — Diffusion Models

[Full lecture: Diffusion Models](../../content/3_Camp/3.12-GM2-diffusion-models.md)

Generating a whole image in one leap is difficult. Diffusion breaks the task into many smaller denoising steps. During training, gradually corrupt real data with Gaussian noise. The model learns how to help reverse that corruption.

We can construct a noisy example directly at a selected noise level:

$$
x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\epsilon,
\qquad \epsilon\sim\mathcal N(0,I).
$$

$x_0$ is clean data, $x_t$ is the corrupted version, and $\bar\alpha_t$ controls retained signal. When it is near 1, little noise has been added; when near 0, the input is mostly noise. For $\bar\alpha_t=0.64$, the signal and noise coefficients are 0.8 and 0.6.

A common training task asks a network to predict the added noise from $x_t$ and $t$, using squared error. The forward corruption supplies the target, which makes training possible without asking a person to label a correct denoising direction. See [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239).

At generation time, start from noise and use a sampler to take learned reverse steps. The network does not recover a unique original image from pure noise; it helps construct a sample consistent with learned structure. Text conditioning can guide that process. Latent diffusion performs it in a compressed representation to reduce computation.

**Check.** Why does the network need the noise level or timestep? **Answer:** the appropriate denoising behavior depends on how much corruption is present.

**First pass:** corrupt data, learn denoising, sample by repeated reverse steps. **Later:** reverse distributions, score estimation, guidance, and fast samplers.

<a id="m3-13"></a>
## 3.13 · XT1 — Physics-Informed NNs

[Full lecture: Physics-Informed NNs](../../content/3_Camp/3.13-XT1-physics-informed-neural-networks.md)

Suppose we want a function $u(x)$ satisfying $u'(x)=2x$ and $u(0)=0$. Instead of fitting only observed input–output pairs, we also know a rule its derivative should obey.

A **physics-informed neural network**, or PINN, represents the function by $u_\theta(x)$. Automatic differentiation computes its derivative with respect to the input. At chosen sample locations, penalize how much the derivative violates the equation:

$$
L(\theta)=\frac1n\sum_i\left(u_\theta'(x_i)-2x_i\right)^2
+\lambda\left(u_\theta(0)\right)^2.
$$

The first term enforces the differential equation at sampled points. The second enforces the boundary condition, with $\lambda$ controlling its weight. The function $u(x)=x^2$ satisfies both exactly.

Why include the boundary condition? Every function $x^2+C$ has derivative $2x$. The derivative equation alone cannot select the constant $C$. Extra constraints turn a family of possibilities into the desired solution.

A small residual at sampled points does not prove the equation holds everywhere. Evaluate between those points and compare against known solutions or suitable numerical solvers. Loss terms can also have different scales, making optimization sensitive to their weights.

A **neural operator** addresses a related but different task: learn a mapping from an entire input function or coefficient field to a solution function across many problems.

**Check.** Would minimizing only the derivative residual distinguish $x^2$ from $x^2+7$? **Answer:** no. The boundary condition supplies the missing information.

**First pass:** put known equations and constraints into the loss. **Later:** partial differential equations, collocation choices, numerical verification, and operator learning.

<a id="advanced"></a>
# Advanced — Efficiency, decisions, and relationships

<a id="m4-1"></a>
## 4.1 · PS5 — Applied Information Theory

[Full lecture: Applied Information Theory](../../content/4_Advanced/4.1-PS5-applied-information-theory.md)

A representation cannot preserve everything if it is strongly compressed. The important question is what information a later task will require.

Suppose an image contains a digit and a randomly colored background. For digit recognition, it may help to preserve digit identity while ignoring background color. For predicting the background, that same representation would be poor. “Useful representation” needs a specified task.

Information-bottleneck language describes a tradeoff: retain information about a target while restricting information retained about the input. The quantities depend on the distribution and representation model; they are not a universal explanation of every neural network’s training trajectory.

A practical **linear probe** freezes representations and fits a linear classifier. Success means the target is accessible to that classifier with those data. Failure does not prove the information is absent; it may require a more complex decoder. Fine-tuning asks another question because it allows the representation to change.

Self-supervised tasks determine which information is worth retaining. Masking a word rewards predicting it from context. Matching augmented images rewards invariance to those augmentations. If an augmentation removes the feature needed for the downstream task, that training rule can actively discourage keeping useful information.

**Check.** Can processing restore a fact that a representation discarded completely? **Answer:** not from that representation alone. A later system would need other information or would have to guess.

**First pass:** ask what a representation keeps, for which task, and how you measured it. **Later:** mutual-information bounds, data-processing inequalities, and bottleneck objectives.

<a id="m4-2"></a>
## 4.2 · TF8 — GQA and MLA

[Full lecture: GQA and MLA](../../content/4_Advanced/4.2-TF8-gqa-mla-attention-complexity.md)

When a language model generates a new token, it needs keys and values from earlier tokens. Recomputing them repeatedly wastes work. A **KV cache** stores them for reuse—but long sequences make that cache large.

For one layer, batch size $B$, sequence length $T$, $h_{kv}$ key/value heads, head width $d_h$, and $s$ bytes per stored number, the ordinary cache size is

$$
2BT h_{kv}d_hs.
$$

The factor 2 accounts for both keys and values. Multiply by layer count for the model total. With $B=1,T=100,h_{kv}=8,d_h=16,s=2$, this is 51,200 bytes per layer.

**Grouped-query attention**, or GQA, allows multiple query heads to share a key/value head. Keeping eight query heads but only two key/value heads reduces that example’s KV cache to 12,800 bytes. **Multi-query attention** uses one shared key/value head.

The model still has multiple queries, so fewer stored key/value heads does not imply the same reduction in every attention computation. It also changes the parameterization, so quality needs evaluation.

**Multi-head latent attention**, or MLA, uses a learned compressed latent representation for much of the key/value information. Suitable algebra can perform parts of the computation in the compressed space; implementations also need to handle positional information. The memory idea is compression rather than simply sharing a smaller number of heads.

**Check.** Does GQA necessarily reduce the number of query heads? **Answer:** no. The defining change is shared key/value heads.

**First pass:** understand what the cache stores and why sharing or compression saves memory. **Later:** projection absorption, positional handling, quantization, and cache allocation.

<a id="m4-3"></a>
## 4.3 · TF9 — Efficient Attention

[Full lecture: Efficient Attention](../../content/4_Advanced/4.3-TF9-efficient-attention-long-context.md)

Full attention compares each of $T$ queries with $T$ keys. Doubling sequence length creates four times as many pairs. The score matrix can become expensive to store and move, even when the arithmetic itself is manageable.

There are different ways to address this, and they change different things:

| Method | What changes | Main tradeoff |
| --- | --- | --- |
| FlashAttention | Compute attention in tiles with careful memory use | Same attention operation, different execution |
| Sparse attention | Allow only selected token-pair interactions | Some direct interactions are unavailable |
| Linear attention | Use a form that can be reorganized into smaller intermediate products | Generally changes or approximates standard softmax attention |
| Cache compression or eviction | Store less information from the past | May lose detail needed later |

FlashAttention avoids storing the full attention matrix in slower memory, while maintaining running normalization statistics. It computes exact softmax attention in the mathematical sense, allowing ordinary floating-point differences. It does not turn all-pairs attention arithmetic into a linear-in-length operation. This is the distinction emphasized by the [FlashAttention paper](https://arxiv.org/abs/2205.14135).

Sparse attention can connect nearby positions and selected distant positions. Information may then require multiple layers to travel between positions without a direct edge. Recurrent and state-space approaches instead maintain a compact evolving state, with a different memory-access tradeoff.

**Check.** Two systems both use less memory. Does that imply they produce the same attention result? **Answer:** no. One may only change execution while another removes interactions or changes the operation.

**First pass:** distinguish arithmetic, memory movement, stored state, and approximation. **Later:** online softmax, sparse patterns, feature-map attention, and state-space models.

<a id="m4-4"></a>
## 4.4 · RP5 — Vision-Language Models

[Full lecture: Vision-Language Models](../../content/4_Advanced/4.4-RP5-multimodal-learning.md)

Matching an image to a caption, answering a question about the image, and generating an image from text all combine modalities. They do not require exactly the same architecture.

For **matching**, encode images and text into comparable vectors. Similarity lets us retrieve a caption or image efficiently because each candidate can be encoded in advance. Contrastive training teaches which pairs should match.

For **question answering**, one image vector may discard details needed for a particular question. A system can retain image patch representations and let text representations read them through cross-attention, or connect visual tokens into a language-model sequence. The connector translates between representation spaces.

For **generation**, text can condition a decoder or denoising process. The task now asks for a new sample, rather than selection among existing candidates.

A system may give a plausible answer while relying mainly on language expectations. To check visual use, change the image while keeping the question fixed, ask about specific supported details, and compare with a blank or mismatched image. A fluent answer does not by itself establish that an object was seen.

Resolution matters too: tiny text or small objects may disappear before the language model receives the visual representation. More visual tokens can preserve detail but increase cost.

**Check.** Does high image–caption similarity prove every noun in the caption is present? **Answer:** no. Global similarity is not verification of every detailed claim.

**First pass:** separate matching, information exchange, and generation. **Later:** connector designs, fine-tuning, resolution policies, and grounded evaluation.

<a id="m4-5"></a>
## 4.5 · RF1 — Reinforcement Learning

[Full lecture: Reinforcement Learning](../../content/4_Advanced/4.5-RF1-reinforcement-learning.md)

A supervised learner receives examples with targets. An agent playing a game chooses actions that change what happens next. The consequence of a move may only become clear several moves later. **Reinforcement learning** studies that feedback loop.

A **state** describes the situation, an **action** is a choice, and a **reward** is feedback. A **policy** says which action to choose in each state. The goal is usually high expected accumulated reward, not merely the biggest immediate reward.

A discount factor $\gamma$ weights later rewards. With rewards 2 now and 5 one step later, $\gamma=0.9$ gives return $2+0.9(5)=6.5$. A **value function** estimates expected future return under a policy.

The Bellman idea separates value into reward now plus discounted continuation value. **Q-learning** uses that structure to update action values:

$$
Q(s,a)\leftarrow Q(s,a)+\alpha\left[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\right].
$$

$s'$ is the next state, $r$ the observed reward, and $\alpha$ the learning rate. The bracket is target minus current estimate. If current value is 4, reward is 1, best next-state value is 5, $\gamma=0.9$, and $\alpha=0.2$, the target is 5.5 and the updated value is 4.3. At a terminal state, the continuation term is zero.

The agent must also explore: always choosing the currently preferred action can prevent discovery of a better one. With neural networks and changing data, stable learning becomes more difficult than the tabular example suggests.

**Check.** Why might an agent accept a smaller immediate reward? **Answer:** it can lead to states with larger future return.

**First pass:** actions change future data; learn from reward plus continuation. **Later:** MDP assumptions, value iteration, SARSA, policy gradients, actor–critic, and preference optimization.

<a id="m4-6"></a>
## 4.6 · XT2 — Graph Neural Networks

[Full lecture: Graph Neural Networks](../../content/4_Advanced/4.6-XT2-graph-neural-networks.md)

A molecule is not naturally a sentence or rectangular image. It consists of atoms connected by bonds. To predict something about one atom, we may need both its own features and information about neighboring atoms.

A **graph neural network** performs **message passing**. Each node receives transformed information from its neighbors, combines those messages, and updates its representation. Repeating the process lets information travel farther.

Suppose node A has scalar feature 2 and neighbors B and C have features 4 and 8. A simple neighbor mean is $(4+8)/2=6$. An update could combine A’s own value 2 with that context 6. Learned transformations make the messages and combination more expressive.

The aggregation should not depend on an arbitrary ordering of neighbors. Sum, mean, and maximum satisfy that requirement. Renumbering the graph should correspondingly renumber node outputs rather than change the underlying prediction. A graph-level output should be unchanged by renumbering.

A plain sum grows with the number of neighbors. Normalization controls that degree effect. Graph attention instead learns how strongly to weight different neighbors.

After two local message-passing layers, a node can use information from up to two edges away. More layers increase reach but introduce difficulties: representations may become too similar (**oversmoothing**), or too much distant information may be forced through a small representation (**oversquashing**).

**Check.** Should exchanging the names “node 1” and “node 2” change a predicted molecular property? **Answer:** no. Names are bookkeeping; relationships and features carry the information.

**First pass:** gather neighbors, combine without depending on order, update, repeat. **Later:** GCN normalization, sampling, expressive limits, graph spectra, and long-range information flow.

<a id="notes"></a>
# Keep these clarifications beside your handwritten notes

The pages have a useful teaching order: inputs and targets → model families → error → training → linear regression → optimization → a likelihood explanation. The companion keeps that progression in 1.14 and makes these details explicit:

| Topic in the notes | Convention used here | Why it matters |
| --- | --- | --- |
| Learning as finding $\theta$ | $\theta^*\in\arg\min_\theta L(\theta)$ | The minimizer is a parameter choice; the minimum is a loss value. Multiple minimizers may exist. |
| Squared error | MSE is $\frac1n\|X\theta-y\|_2^2$ | Dropping $1/n$ gives a sum, with the same minimizers but a differently scaled gradient. |
| Intercept in a matrix | $d$ raw features become $d+1$ columns after adding ones | The parameter vector then has $d+1$ entries, including the intercept. |
| Normal-equation inverse | Requires full column rank of $X$ | More data alone does not fix a duplicated feature column. |
| Cost of a direct solve | With $p=d+1$ columns, forming normal equations and solving is roughly $O(np^2+p^3)$ | The cubic term concerns parameter dimension; it is not universally $O(n^3)$ in the sample count. Numerical solvers are preferable to explicitly taking an inverse. |
| Small gradient | A local stationarity signal | General losses can have maxima or saddle points with zero gradient. |
| Learning rate | Scales the whole gradient update | Update length also depends on gradient magnitude. |
| Batch terminology | Full batch uses all examples; mini-batch uses a subset; classical SGD uses one | Mini-batch training is not literally adding two algorithms’ paths together. |
| Gaussian notation | $\mathcal N(\mu,\sigma^2)$ uses variance as the second argument | A standard deviation of 15 corresponds to variance 225. |
| Gaussian likelihood | Independent noise, common variance, linear conditional mean | These assumptions give the least-squares maximum-likelihood connection; densities are not point probabilities. |
| PCA | Maximizes retained variance or minimizes squared reconstruction error in a linear subspace | It does not generally preserve all pairwise distances exactly. A lower-dimensional subspace need not be a hyperplane. |
| More data and noise | Independent zero-mean noise can average down | Systematic bias or shared measurement errors do not disappear merely by collecting more rows. |
| Learning without supplied labels | Unsupervised tasks discover structure; self-supervised tasks derive targets from the data | Semi-supervised learning instead combines labeled and unlabeled examples. These names describe different setups. |
| Contrastive similarity | Reward intended matches relative to alternatives, or use another anti-collapse mechanism | Simply making every representation equal loses useful distinctions. |

# How to use this companion with the original guide

Read one module, work its small example, and answer its check before looking at the answer. If a formula feels disconnected, translate each symbol back into the example. Then open the full lecture for that module and study one of the “Later” topics or attempt a practice problem.

The first reading should leave you able to explain what a method is trying to do, what information it uses, and how its output is judged. Proofs and implementation details become much easier to learn once those questions have clear answers.

## Full-lecture index

The links below point to the source lectures in this repository. The handwritten notes support the foundational explanations; they are not claimed as sources for later architectures. The companion uses the module numbers even where the repository’s folder placement differs.

| Module | Companion | Full lecture |
| --- | --- | --- |
| 1.1 · PY1 | [Read](#m1-1) | [NumPy Programming](../../content/1_Round_1/1.1-PY1-programming-essentials.md) |
| 1.2 · PY2 | [Read](#m1-2) | [Pandas Data Cleaning](../../content/1_Round_1/1.2-PY2-pandas-data-cleaning-storing.md) |
| 1.3 · PY3 | [Read](#m1-3) | [Data Visualization](../../content/1_Round_1/1.3-PY3-plotting-matplotlib-seaborn.md) |
| 1.4 · PY4 | [Read](#m1-4) | [Colab Notebooks](../../content/1_Round_1/1.4-PY4-colab-markdown-notebooks.md) |
| 1.5 · PY5 | [Read](#m1-5) | [Scikit-Learn Pipelines](../../content/1_Round_1/1.5-PY5-scikit-learn-api-ml-pipelines.md) |
| 1.6 · PY6 | [Read](#m1-6) | [PyTorch Fundamentals](../../content/1_Round_1/1.6-PY6-pytorch-essentials.md) |
| 1.7 · MA1 | [Read](#m1-7) | [Vectors and Matrices](../../content/1_Round_1/1.7-MA1-linear-algebra-i-vectors-matrices-systems-transformations.md) |
| 1.8 · MA2 | [Read](#m1-8) | [Eigenvalues and Spectral Theory](../../content/1_Round_1/1.8-MA2-linear-algebra-ii-eigenvalues-eigenvectors-spectral-theory.md) |
| 1.9 · MA3 | [Read](#m1-9) | [Calculus and Gradients](../../content/1_Round_1/1.9-MA3-calculus-gradients.md) |
| 1.10 · PS1 | [Read](#m1-10) | [Probability and Bayes](../../content/1_Round_1/1.10-PS1-probability-foundations.md) |
| 1.11 · PS2 | [Read](#m1-11) | [Expectation and Joint Distributions](../../content/1_Round_1/1.11-PS2-expectations-multivariate-distributions.md) |
| 1.12 · PS3 | [Read](#m1-12) | [Statistical Inference](../../content/1_Round_1/1.12-PS3-statistics-hypothesis-testing.md) |
| 1.13 · ML1 | [Read](#m1-13) | [Feature Engineering](../../content/1_Round_1/1.13-ML1-data-processing-features.md) |
| 1.14 · ML2 | [Read](#m1-14) | [Supervised Learning Basics](../../content/1_Round_1/1.14-ML2-supervised-learning-foundations.md) |
| 1.15 · ML3 | [Read](#m1-15) | [SVMs and Kernels](../../content/1_Round_1/1.15-ML3-kernel-methods-svms.md) |
| 1.16 · ML4 | [Read](#m1-16) | [Trees and Ensembles](../../content/1_Round_1/1.16-ML4-tree-based-models-ensembles.md) |
| 1.17 · ML5 | [Read](#m1-17) | [Clustering Methods](../../content/1_Round_1/1.17-ML5-clustering.md) |
| 1.18 · DL1 | [Read](#m1-18) | [MLPs and Activations](../../content/1_Round_1/1.18-DL1-neural-networks-perceptrons-mlps-activations.md) |
| 1.19 · DL2 | [Read](#m1-19) | [Regularization and BatchNorm](../../content/1_Round_1/1.19-DL2-neural-network-regularization-dropout-batchnorm.md) |
| 1.20 · DL3 | [Read](#m1-20) | [Training and Generalization](../../content/1_Round_1/1.20-DL3-model-training.md) |
| 1.21 · DL4 | [Read](#m1-21) | [Optimization](../../content/1_Round_1/1.21-DL4-optimization-adam-sgd.md) |
| 1.22 · CV1 | [Read](#m1-22) | [CNN Fundamentals](../../content/1_Round_1/1.22-CV1-convolutional-neural-networks.md) |
| 2.1 · MA4 | [Read](#m2-1) | [Matrix Backpropagation](../../content/2_Round_2/2.1-MA4-backpropagation-mechanics.md) |
| 2.2 · MA5 | [Read](#m2-2) | [Advanced Linear Algebra](../../content/2_Round_2/2.2-MA5-advanced-linear-algebra-projections-svd-low-rank.md) |
| 2.3 · ML6 | [Read](#m2-3) | [Model Evaluation](../../content/2_Round_2/2.3-ML6-model-evaluation.md) |
| 2.4 · ML7 | [Read](#m2-4) | [Dimensionality Reduction](../../content/2_Round_2/2.4-ML7-dimensionality-reduction.md) |
| 2.5 · DL5 | [Read](#m2-5) | [Advanced Optimization](../../content/2_Round_2/2.5-DL5-advanced-optimization.md) |
| 2.6 · CV2 | [Read](#m2-6) | [Vision Classification](../../content/2_Round_2/2.6-CV2-computer-vision-classification-augmentation.md) |
| 2.7 · CV3 | [Read](#m2-7) | [U-Net Segmentation](../../content/2_Round_2/2.7-CV3-semantic-segmentation-unet-masks.md) |
| 2.8 · CV4 | [Read](#m2-8) | [ResNets and Transfer Learning](../../content/2_Round_2/2.8-CV4-modern-vision-architectures-resnet-efficientnet-transfer.md) |
| 2.9 · TF1 | [Read](#m2-9) | [Self-Attention Fundamentals](../../content/2_Round_2/2.9-TF1-transformer-fundamentals.md) |
| 2.10 · TF2 | [Read](#m2-10) | [BERT and Masked LM](../../content/2_Round_2/2.10-TF2-transformer-architectures-bert-mlm.md) |
| 2.11 · TF3 | [Read](#m2-11) | [GPT and Causal LM](../../content/2_Round_2/2.11-TF3-transformer-architectures-gpt-autoregressive.md) |
| 2.12 · TF4 | [Read](#m2-12) | [T5 and Seq2Seq Models](../../content/2_Round_2/2.12-TF4-transformer-architectures-t5-encoder-decoder.md) |
| 2.13 · RP1 | [Read](#m2-13) | [Autoencoders and Latent Spaces](../../content/3_Camp/2.13-RP1-representation-learning-autoencoders-vaes-latent-spaces.md) |
| 2.14 · RP2 | [Read](#m2-14) | [Contrastive Learning](../../content/2_Round_2/2.14-RP2-contrastive-learning.md) |
| 3.1 · PS4 | [Read](#m3-1) | [Information Theory](../../content/3_Camp/3.1-PS4-information-theory-core.md) |
| 3.2 · CV5 | [Read](#m3-2) | [Object Detection](../../content/3_Camp/3.2-CV5-object-detection-fpn-yolo.md) |
| 3.3 · CV6 | [Read](#m3-3) | [Vision Transformers](../../content/3_Camp/3.3-CV6-vision-transformers-vit-attention.md) |
| 3.4 · NL1 | [Read](#m3-4) | [Tokenization and Embeddings](../../content/3_Camp/3.4-NL1-natural-language-processing-tokenization-embeddings.md) |
| 3.5 · NL2 | [Read](#m3-5) | [RNNs and Transfer Learning](../../content/3_Camp/3.5-NL2-sequence-models-transfer-learning.md) |
| 3.6 · TF5 | [Read](#m3-6) | [RAG and Retrieval](../../content/3_Camp/3.6-TF5-rag-retrieval-embeddings.md) |
| 3.7 · TF6 | [Read](#m3-7) | [Positional Encoding](../../content/3_Camp/3.7-TF6-relative-position-rope-positional-methods.md) |
| 3.8 · TF7 | [Read](#m3-8) | [Cross-Attention](../../content/3_Camp/3.8-TF7-cross-attention-multimodal-attention.md) |
| 3.9 · RP4 | [Read](#m3-9) | [Autoregressive Generation](../../content/3_Camp/3.9-RP4-autoregressive-generative-models.md) |
| 3.10 · RP3 | [Read](#m3-10) | [Variational Autoencoders](../../content/3_Camp/3.10-RP3-vae-encoder-decoder-generation.md) |
| 3.11 · GM1 | [Read](#m3-11) | [GANs](../../content/3_Camp/3.11-GM1-generative-adversarial-networks.md) |
| 3.12 · GM2 | [Read](#m3-12) | [Diffusion Models](../../content/3_Camp/3.12-GM2-diffusion-models.md) |
| 3.13 · XT1 | [Read](#m3-13) | [Physics-Informed NNs](../../content/3_Camp/3.13-XT1-physics-informed-neural-networks.md) |
| 4.1 · PS5 | [Read](#m4-1) | [Applied Information Theory](../../content/4_Advanced/4.1-PS5-applied-information-theory.md) |
| 4.2 · TF8 | [Read](#m4-2) | [GQA and MLA](../../content/4_Advanced/4.2-TF8-gqa-mla-attention-complexity.md) |
| 4.3 · TF9 | [Read](#m4-3) | [Efficient Attention](../../content/4_Advanced/4.3-TF9-efficient-attention-long-context.md) |
| 4.4 · RP5 | [Read](#m4-4) | [Vision-Language Models](../../content/4_Advanced/4.4-RP5-multimodal-learning.md) |
| 4.5 · RF1 | [Read](#m4-5) | [Reinforcement Learning](../../content/4_Advanced/4.5-RF1-reinforcement-learning.md) |
| 4.6 · XT2 | [Read](#m4-6) | [Graph Neural Networks](../../content/4_Advanced/4.6-XT2-graph-neural-networks.md) |
