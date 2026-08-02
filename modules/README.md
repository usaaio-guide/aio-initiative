# USAAIO Module Set

Thirty-six self-contained study modules covering the full syllabus, from Round 1
foundations through frontier material. These are standalone documents: they are
not wired into the site, and nothing here is read by `content/` or the build.

Every module follows the same ten-section structure:

| Section | What it contains |
| --- | --- |
| Learning Outcomes | What you should be able to do afterwards, stated as tasks |
| Overview | What the topic is and where it sits |
| Prerequisites | Which earlier modules this leans on |
| Theory | Definitions, derivations, and proofs. The long section. |
| Intuition | The geometric or physical picture behind the algebra |
| From-Scratch Implementation | NumPy, no library shortcuts |
| Library Usage | The idiomatic scikit-learn / PyTorch version |
| Worked Example | Small numbers, carried through by hand |
| Further Practice | Extensions worth attempting |
| Practice Problems | Exercises, with answers |

Math is written in LaTeX (`$…$` inline, `$$…$$` display), so these render in
Jupyter, VS Code, Obsidian, GitHub, or anything else that speaks Markdown+MathJax.

---

## Round 1 — Foundations

The broad base everything else builds on. Do each topic by hand and in code.

| # | Code | Module |
| --- | --- | --- |
| 1.1 | PY1 | [Programming Essentials](round-1/1.1-PY1-programming-essentials.md) |
| 1.2 | PY2 | [Data Handling and Visualization](round-1/1.2-PY2-data-handling-visualization.md) |
| 1.3 | MA1 | [Linear Algebra](round-1/1.3-MA1-linear-algebra.md) |
| 1.4 | MA2 | [Calculus and Matrix Calculus](round-1/1.4-MA2-calculus-matrix-calculus.md) |
| 1.5 | PS1 | [Probability](round-1/1.5-PS1-probability.md) |
| 1.6 | PS2 | [Statistics and Sampling](round-1/1.6-PS2-statistics-sampling.md) |
| 1.7 | ML1 | [Data Processing and Features](round-1/1.7-ML1-data-processing-features.md) |
| 1.8 | ML2 | [Supervised Learning Foundations](round-1/1.8-ML2-supervised-learning-foundations.md) |
| 1.9 | ML3 | [Kernel and Tree-Based Models](round-1/1.9-ML3-kernel-tree-models.md) |
| 1.10 | ML4 | [Clustering](round-1/1.10-ML4-clustering.md) |
| 1.11 | DL1 | [Neural Networks](round-1/1.11-DL1-neural-networks.md) |
| 1.12 | PY3 | [PyTorch Essentials](round-1/1.12-PY3-pytorch-essentials.md) |
| 1.13 | DL2 | [Model Training](round-1/1.13-DL2-model-training.md) |
| 1.14 | CV1 | [Convolutional Neural Networks](round-1/1.14-CV1-convolutional-neural-networks.md) |

## Round 2 — Core Depth

Deeper math, optimization, CNNs, and the transformer. Ordered so the foundations
land before the architectures that use them.

| # | Code | Module |
| --- | --- | --- |
| 2.1 | MA3 | [Advanced Linear Algebra](round-2/2.1-MA3-advanced-linear-algebra.md) |
| 2.2 | DL3 | [Optimization](round-2/2.2-DL3-optimization.md) |
| 2.3 | ML6 | [Dimensionality Reduction](round-2/2.3-ML6-dimensionality-reduction.md) |
| 2.4 | CV2 | [Computer Vision Tasks](round-2/2.4-CV2-computer-vision-tasks.md) |
| 2.5 | TF1 | [Transformer Fundamentals](round-2/2.5-TF1-transformer-fundamentals.md) |
| 2.6 | ML5 | [Model Evaluation](round-2/2.6-ML5-model-evaluation.md) |
| 2.7 | RP1 | [Representation Learning](round-2/2.7-RP1-representation-learning.md) |
| 2.8 | RP2 | [Contrastive Learning](round-2/2.8-RP2-contrastive-learning.md) |

## Round 3 Camp — Specialization and Main Architectures

NLP, information theory, advanced vision, and a tour of the architectures that
define modern AI.

| # | Code | Module |
| --- | --- | --- |
| 3.1 | NL1 | [Natural Language Processing](round-3-camp/3.1-NL1-nlp.md) |
| 3.2 | NL2 | [Sequence Models and Transfer Learning](round-3-camp/3.2-NL2-sequence-models-transfer.md) |
| 3.3 | TF3 | [Advanced Attention Mechanisms](round-3-camp/3.3-TF3-advanced-attention.md) |
| 3.4 | PS3 | [Information Theory](round-3-camp/3.4-PS3-information-theory.md) |
| 3.5 | CV3 | [Modern Vision Architectures](round-3-camp/3.5-CV3-modern-vision-architectures.md) |
| 3.6 | TF2 | [Transformer Architectures](round-3-camp/3.6-TF2-transformer-architectures.md) |
| 3.7 | GM1 | [Generative Modeling](round-3-camp/3.7-GM1-generative-modeling.md) |
| 3.8 | GM2 | [Diffusion Models](round-3-camp/3.8-GM2-diffusion-models.md) |
| 3.9 | XT1 | [Physics-Informed Neural Networks](round-3-camp/3.9-XT1-miscellaneous-pinns.md) |

## Advanced — Frontier Topics

Theory and cutting-edge systems at IOAI/IAIO level. Optional depth for
team-selection contenders.

| # | Code | Module |
| --- | --- | --- |
| 4.1 | PS4 | [Statistical Learning](advanced/4.1-PS4-statistical-learning.md) |
| 4.2 | TF4 | [Efficient Attention Mechanisms](advanced/4.2-TF4-efficient-attention.md) |
| 4.3 | RF1 | [Reinforcement Learning Fundamentals](advanced/4.3-RF1-reinforcement-learning.md) |
| 4.4 | RP3 | [Multimodal Learning](advanced/4.4-RP3-multimodal-learning.md) |
| 4.5 | XT2 | [Graph Neural Networks](advanced/4.5-XT2-graph-neural-networks.md) |

---

## Module codes

| Code | Area |
| --- | --- |
| PY | Python |
| MA | Math |
| PS | Probability and statistics |
| ML | Classical ML |
| DL | Deep learning |
| CV | Computer vision |
| NL | NLP |
| TF | Transformers and attention |
| RP | Representation learning |
| GM | Generative models |
| RF | Reinforcement learning |
| XT | Extra |

## Notation

| Symbol | Meaning |
| --- | --- |
| $x \in \mathbb{R}^d$ | a column vector unless stated otherwise |
| $X \in \mathbb{R}^{n \times d}$ | a design matrix, one row per example |
| $x_i$ | the $i$-th example (row $i$ of $X$, as a column vector) |
| $x_{ij}$ | feature $j$ of example $i$ |
| $y$, $\hat{y}$ | true and predicted targets |
| $\theta$, $w$, $b$ | parameters, weights, bias |
| $\mathcal{L}$ | a loss, averaged over examples unless stated |
| $\nabla_\theta \mathcal{L}$ | gradient of $\mathcal{L}$, same shape as $\theta$ |
| $\odot$ | elementwise (Hadamard) product |
| $\lVert \cdot \rVert$ | the $\ell_2$ norm unless subscripted |
