(function () {
  const ANCHORS = [
    "overview",
    "prerequisites",
    "theory",
    "intuition",
    "from-scratch",
    "library",
    "worked-example",
    "further-practice",
    "practice-problems"
  ];

  const lessons = {
    "vectors-matrices": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Vectors, matrices, and norms are the raw material of every model on the USAAIO syllabus. A dataset is a matrix X with one row per example; a model's parameters are vectors and matrices; predictions, losses, and gradients are all built from dot products and matrix multiplications.",
                    "This page sits at the very start of the math-foundations track. Everything after it — eigenvalues, matrix calculus, regression, attention — assumes you can move fluently between the algebra (formulas), the geometry (lengths and angles), and the code (NumPy arrays)."
                ],
                "keyIdeas": [
                    "A dot product measures aligned length: a·b = Σᵢ aᵢbᵢ",
                    "A matrix is a function: x ↦ Ax",
                    "Norms turn vectors into sizes; distances are norms of differences",
                    "Matrix multiplication is composition of linear maps",
                    "Broadcasting is how NumPy vectorizes these ideas"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "This is the first module in the guide — only comfort with high-school algebra (solving equations, working with summations) is assumed. If Σ-notation feels shaky, review it before starting.",
                "links": [
                    { "label": "USAAIO official site — syllabus and rules", "href": "https://www.usaaio.org", "note": "confirm what Round 1 expects" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definitions. For a, b ∈ ℝⁿ the dot product is a·b = Σᵢ aᵢbᵢ, and the Euclidean (L2) norm is ‖a‖ = √(a·a). For A ∈ ℝ^{m×n} and x ∈ ℝⁿ, the product Ax ∈ ℝᵐ has entries (Ax)ᵢ = Σⱼ Aᵢⱼxⱼ — each output entry is a dot product between row i of A and x.",
                    "Derivation 1 — the law of cosines in vector form. Expand the squared distance between two vectors using only the linearity of the dot product. This identity is the reason 'distance' and 'similarity' are two views of the same number, and it is the trick that vectorizes kNN and k-means.",
                    "Derivation 2 — matrix multiplication is composition. If B maps ℝⁿ→ℝᵏ and A maps ℝᵏ→ℝᵐ, then applying B then A gives A(Bx). Working entrywise: (A(Bx))ᵢ = Σⱼ Aᵢⱼ(Bx)ⱼ = Σⱼ Aᵢⱼ Σₗ Bⱼₗxₗ = Σₗ (Σⱼ AᵢⱼBⱼₗ) xₗ = ((AB)x)ᵢ. The formula for AB is not a convention — it is forced by composition."
                ],
                "math": [
                    {
                        "note": "Derivation 1 — squared distance from dot products:"
                    },
                    {
                        "tex": "\\begin{aligned} \\lVert a-b\\rVert^2 &= (a-b)\\cdot(a-b) \\\\ &= a\\cdot a - a\\cdot b - b\\cdot a + b\\cdot b && \\text{(bilinearity)} \\\\ &= \\lVert a\\rVert^2 - 2\\,a\\cdot b + \\lVert b\\rVert^2 && \\text{(symmetry } a\\cdot b = b\\cdot a\\text{)} \\end{aligned}"
                    },
                    {
                        "note": "With a·b = ‖a‖‖b‖cos θ this is exactly the law of cosines, so"
                    },
                    {
                        "tex": "\\cos\\theta = \\frac{a\\cdot b}{\\lVert a\\rVert\\,\\lVert b\\rVert} \\qquad \\text{— cosine similarity.}"
                    },
                    {
                        "note": "Consequence (vectorized pairwise distances):"
                    },
                    {
                        "tex": "D^2_{ij} = \\lVert x_i\\rVert^2 + \\lVert y_j\\rVert^2 - 2\\,x_i\\cdot y_j, \\qquad \\text{i.e.}\\quad D^2 = \\lVert X\\rVert^2_{\\mathrm{row}} + \\lVert Y\\rVert^2_{\\mathrm{col}} - 2XY^{\\top}"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The dot product answers one question: how much do two vectors point the same way? Positive means aligned, zero means perpendicular (unrelated), negative means opposed. Every similarity score in this guide — from kNN distances to attention weights — is this one idea wearing different clothes.",
                    "The identity ‖a−b‖² = ‖a‖² − 2a·b + ‖b‖² is worth internalizing: it says small distance and large dot product are the same statement once lengths are fixed. That is why normalizing vectors (dividing by their norm) lets you swap 'nearest neighbor' for 'highest cosine similarity' freely.",
                    "Think of a matrix not as a grid of numbers but as a machine that moves vectors. Multiplying matrices chains machines together — which is all a neural network is."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "NumPy implementation of the objects above, with each function tied to the derivation. The pairwise-distance function is the vectorized form of Derivation 1 and is the engine inside kNN and k-means later in the guide.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def dot(a, b):",
                        "    # a·b = Σᵢ aᵢbᵢ  (definition)",
                        "    return sum(ai * bi for ai, bi in zip(a, b))",
                        "",
                        "def l2_norm(a):",
                        "    # ‖a‖ = √(a·a)",
                        "    return dot(a, a) ** 0.5",
                        "",
                        "def cosine_similarity(a, b):",
                        "    # cos θ = a·b / (‖a‖‖b‖)  — from the law-of-cosines derivation",
                        "    return dot(a, b) / (l2_norm(a) * l2_norm(b))",
                        "",
                        "def matmul(A, B):",
                        "    # (AB)ᵢₗ = Σⱼ AᵢⱼBⱼₗ  — forced by composition (Derivation 2)",
                        "    m, k, n = len(A), len(B), len(B[0])",
                        "    return [[sum(A[i][j] * B[j][l] for j in range(k)) for l in range(n)]",
                        "            for i in range(m)]",
                        "",
                        "def pairwise_sq_dists(X, Y):",
                        "    # D²ᵢⱼ = ‖xᵢ‖² − 2xᵢ·yⱼ + ‖yⱼ‖²  — Derivation 1, broadcast over all pairs",
                        "    Xsq = (X ** 2).sum(axis=1)[:, None]   # column of ‖xᵢ‖²",
                        "    Ysq = (Y ** 2).sum(axis=1)[None, :]   # row of ‖yⱼ‖²",
                        "    return Xsq + Ysq - 2.0 * X @ Y.T"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "In practice you never hand-roll these loops: NumPy's operators are the idiom. The from-scratch versions exist so you know exactly what each call computes.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "a, b = np.array([1.0, 2.0, 2.0]), np.array([2.0, 0.0, 1.0])",
                        "",
                        "a @ b                          # dot product: 4.0",
                        "np.linalg.norm(a)              # L2 norm: 3.0",
                        "a @ b / (np.linalg.norm(a) * np.linalg.norm(b))   # cosine similarity",
                        "",
                        "A = np.random.randn(4, 3)",
                        "B = np.random.randn(3, 5)",
                        "A @ B                          # matrix product, shape (4, 5)",
                        "",
                        "from scipy.spatial.distance import cdist",
                        "X, Y = np.random.randn(100, 8), np.random.randn(50, 8)",
                        "D = cdist(X, Y)                # pairwise Euclidean distances, shape (100, 50)"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Compute the distance and angle between a = (1, 2, 2) and b = (2, 0, 1) entirely by hand, then confirm the distance identity.",
                "steps": [
                    "Dot product: a·b = 1·2 + 2·0 + 2·1 = 4.",
                    "Norms: ‖a‖ = √(1+4+4) = 3 and ‖b‖ = √(4+0+1) = √5 ≈ 2.236.",
                    "Cosine similarity: cos θ = 4 / (3·√5) ≈ 0.596, so θ ≈ 53.4°.",
                    "Direct distance: a − b = (−1, 2, 1), so ‖a−b‖² = 1 + 4 + 1 = 6.",
                    "Identity check: ‖a‖² − 2a·b + ‖b‖² = 9 − 8 + 5 = 6. ✓ The two routes agree, as Derivation 1 promised."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Official past problems are the best calibration for how USAAIO phrases linear-algebra questions — usually as a by-hand computation followed by a NumPy implementation.",
                "links": [
                    { "label": "USAAIO Past Problems — Round 1 sets", "href": "https://www.usaaio.org/past-problems", "note": "Easy–Medium: look for vector/matrix warm-up parts" },
                    { "label": "USAAIO official site", "href": "https://www.usaaio.org", "note": "syllabus reference for what is fair game" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Auto-graded notebook problems from the problem bank that lean on exactly these operations. Each link opens directly in the code editor.",
                "problems": [
                    "vectors-matrices-implementation-task",
                    "python-core-implementation-task",
                    "numpy-pandas-implementation-task"
                ]
            }
        ]
    },
    "linear-transformations-eigen": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Eigenvalues and eigenvectors describe the directions a linear transformation merely stretches, without rotating. They are the backbone of PCA (directions of maximum variance), power iteration, spectral clustering, and the convergence analysis of gradient descent.",
                    "Within the math-foundations track this module builds directly on vectors and matrices, and it is the prerequisite for PCA/SVD in Round 2 and for understanding why gradient descent's speed is governed by the ratio of extreme eigenvalues."
                ],
                "keyIdeas": [
                    "Av = λv: v keeps its direction, scaled by λ",
                    "Eigenvalues solve det(A − λI) = 0",
                    "Symmetric matrices have real eigenvalues and orthogonal eigenvectors",
                    "Diagonalization A = QΛQᵀ turns matrix powers into scalar powers",
                    "Power iteration finds the top eigenvector by repeated multiplication"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "You need fluent matrix-vector multiplication and determinants of 2×2 matrices.",
                "links": [
                    { "label": "Vectors, Matrices, and Norms", "module": "vectors-matrices" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definition. A nonzero vector v is an eigenvector of A with eigenvalue λ if Av = λv. Rearranged: (A − λI)v = 0 has a nonzero solution, which happens exactly when A − λI is singular, i.e. det(A − λI) = 0 — the characteristic polynomial.",
                    "Derivation — orthogonality of eigenvectors for symmetric A. Suppose Aᵀ = A, with Av₁ = λ₁v₁ and Av₂ = λ₂v₂ and λ₁ ≠ λ₂. Consider the scalar v₁ᵀAv₂ and evaluate it two ways.",
                    "Because a symmetric matrix has a full set of orthonormal eigenvectors q₁,…,qₙ, we can write A = QΛQᵀ with Q orthogonal (QᵀQ = I) and Λ = diag(λ₁,…,λₙ). Then Aᵏ = QΛᵏQᵀ: powers of a matrix become powers of scalars. This is exactly why power iteration works: for x = Σᵢ cᵢqᵢ, Aᵏx = Σᵢ cᵢλᵢᵏqᵢ, and the term with the largest |λᵢ| dominates as k grows."
                ],
                "math": [
                    {
                        "note": "Claim — eigenvectors of a symmetric matrix with distinct eigenvalues are orthogonal:"
                    },
                    {
                        "tex": "A^{\\top}=A,\\quad Av_1=\\lambda_1 v_1,\\quad Av_2=\\lambda_2 v_2,\\quad \\lambda_1\\neq\\lambda_2 \\;\\Longrightarrow\\; v_1^{\\top}v_2=0"
                    },
                    {
                        "note": "Evaluate the scalar s = v₁ᵀAv₂ two ways:"
                    },
                    {
                        "tex": "\\begin{aligned} s &= v_1^{\\top}(Av_2) = v_1^{\\top}(\\lambda_2 v_2) = \\lambda_2\\, v_1^{\\top}v_2 \\\\ s &= (Av_1)^{\\top}v_2 = (\\lambda_1 v_1)^{\\top}v_2 = \\lambda_1\\, v_1^{\\top}v_2 && \\text{(uses } A^{\\top}=A\\text{)} \\end{aligned}"
                    },
                    {
                        "tex": "(\\lambda_2-\\lambda_1)\\,v_1^{\\top}v_2 = 0, \\quad \\lambda_1\\neq\\lambda_2 \\;\\Longrightarrow\\; v_1^{\\top}v_2 = 0 \\;\\blacksquare"
                    },
                    {
                        "note": "Power iteration convergence sketch:"
                    },
                    {
                        "tex": "x=\\sum_i c_i q_i \\;\\Longrightarrow\\; A^k x = \\sum_i c_i\\lambda_i^k q_i = c_1\\lambda_1^k\\Big[\\,q_1 + \\sum_{i\\ge 2}\\tfrac{c_i}{c_1}\\big(\\tfrac{\\lambda_i}{\\lambda_1}\\big)^{k} q_i\\Big]"
                    },
                    {
                        "note": "Since |λᵢ/λ₁| < 1 for i ≥ 2, the bracket converges to q₁ geometrically."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "A generic matrix rotates and stretches space at once, which is hard to think about. Eigenvectors are the axes along which the action is pure stretching — once you know them, the matrix behaves like n independent scalar multipliers. Diagonalization is the formal version of 'switch to the coordinate system where the matrix is simple.'",
                    "The orthogonality proof explains why symmetric matrices (covariance matrices, kernel matrices, XᵀX) are so pleasant: their natural axes are perpendicular, so 'variance along one principal direction' does not leak into another. PCA is nothing more than choosing these axes and keeping the biggest stretches.",
                    "Power iteration works for the same reason compound interest dominates: whichever direction grows fastest eventually owns the whole vector."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Power iteration in NumPy — the same algorithm PageRank used. Each line maps to the convergence sketch above.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def power_iteration(A, iters=500, tol=1e-10, seed=0):",
                        "    # Finds q1 (top eigenvector) and λ1 for symmetric A.",
                        "    rng = np.random.default_rng(seed)",
                        "    x = rng.normal(size=A.shape[0])       # x = Σ cᵢqᵢ, c₁ ≠ 0 w.p. 1",
                        "    for _ in range(iters):",
                        "        x_new = A @ x                      # multiplies each cᵢ by λᵢ",
                        "        x_new /= np.linalg.norm(x_new)     # keep scale under control",
                        "        if np.linalg.norm(x_new - x) < tol:",
                        "            break",
                        "        x = x_new",
                        "    # Rayleigh quotient: λ = xᵀAx / xᵀx  (exact when x is an eigenvector)",
                        "    lam = x @ A @ x / (x @ x)",
                        "    return lam, x",
                        "",
                        "A = np.array([[2.0, 1.0], [1.0, 2.0]])   # symmetric",
                        "lam, v = power_iteration(A)",
                        "print(lam)        # 3.0",
                        "print(v)          # ± [0.707, 0.707]"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "NumPy's eigensolvers are the production route. Use eigh (not eig) for symmetric matrices: it is faster, always returns real eigenvalues, and sorts them.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "A = np.array([[2.0, 1.0], [1.0, 2.0]])",
                        "",
                        "eigvals, eigvecs = np.linalg.eigh(A)   # symmetric/Hermitian solver",
                        "print(eigvals)          # [1. 3.]  (ascending)",
                        "print(eigvecs[:, -1])   # eigenvector for λ=3: [0.707, 0.707]",
                        "",
                        "# Verify diagonalization A = QΛQᵀ",
                        "Q, Lam = eigvecs, np.diag(eigvals)",
                        "assert np.allclose(Q @ Lam @ Q.T, A)"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Diagonalize A = [[2, 1], [1, 2]] fully by hand.",
                "steps": [
                    "Characteristic polynomial: det(A − λI) = (2−λ)² − 1 = λ² − 4λ + 3 = (λ−1)(λ−3).",
                    "Eigenvalues: λ₁ = 3, λ₂ = 1.",
                    "For λ = 3: (A − 3I)v = [[−1, 1], [1, −1]]v = 0 gives v₁ = (1, 1)/√2.",
                    "For λ = 1: (A − I)v = [[1, 1], [1, 1]]v = 0 gives v₂ = (1, −1)/√2.",
                    "Check orthogonality: (1,1)·(1,−1) = 0 ✓ — exactly as the symmetric-matrix proof guarantees.",
                    "Sanity check by power iteration: repeated A-multiplication of (1, 0) turns it toward (1,1)/√2, the λ=3 direction."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Eigen-questions on past USAAIO papers usually hide inside PCA, spectral, or convergence sub-parts — practice recognizing them.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: look for PCA / covariance sub-parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Notebook problems from the bank that exercise eigen-decomposition and the linear algebra behind it. Each opens in the code editor.",
                "problems": [
                    "linear-transformations-eigen-implementation-task",
                    "linear-algebra-implementation-task",
                    "dimensionality-reduction-implementation-task"
                ]
            }
        ]
    },
    "matrix-calculus": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Matrix calculus is the notation that keeps multivariable chain rules manageable. Every derivation later in the guide — the OLS estimator, logistic regression's gradient, all of backpropagation — is a matrix-calculus computation. USAAIO regularly asks for gradients 'derived by hand,' and this is the toolkit for doing that without drowning in indices.",
                    "This module lives in the math-foundations track, right after basic calculus, and directly feeds linear regression (Round 1), optimization (Round 2), and backprop (Camp)."
                ],
                "keyIdeas": [
                    "The gradient ∇f(x) is the vector of partials ∂f/∂xᵢ",
                    "∇ₓ(aᵀx) = a and ∇ₓ(xᵀAx) = (A + Aᵀ)x",
                    "Shapes are a proof-check: ∇ₓf must have the shape of x",
                    "The chain rule composes Jacobians by matrix multiplication",
                    "Always verify a derived gradient with finite differences"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "You need single-variable differentiation and the chain rule, plus fluent matrix algebra.",
                "links": [
                    { "label": "Calculus for Learning", "module": "calculus-foundations" },
                    { "label": "Vectors, Matrices, and Norms", "module": "vectors-matrices" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Setup. For f: ℝⁿ → ℝ, the gradient ∇ₓf ∈ ℝⁿ stacks the partial derivatives. Two identities generate almost everything else; both are proved by writing the expression as an explicit double sum and differentiating with respect to one coordinate xₖ.",
                    "Identity 1: ∇ₓ(aᵀx) = a. Since aᵀx = Σᵢ aᵢxᵢ, we get ∂/∂xₖ = aₖ — collecting over k gives the vector a.",
                    "Identity 2 (derived below): ∇ₓ(xᵀAx) = (A + Aᵀ)x, which simplifies to 2Ax when A is symmetric. From these two, the gradient of the least-squares loss follows by the chain rule, and it is the single most reused result in this guide."
                ],
                "math": [
                    {
                        "note": "Derivation of ∇ₓ(xᵀAx) = (A + Aᵀ)x:"
                    },
                    {
                        "tex": "f(x)=x^{\\top}Ax=\\sum_i\\sum_j A_{ij}\\,x_i x_j"
                    },
                    {
                        "note": "xₖ appears once when i = k and once when j = k:"
                    },
                    {
                        "tex": "\\frac{\\partial f}{\\partial x_k} = \\sum_j A_{kj}x_j + \\sum_i A_{ik}x_i = (Ax)_k + (A^{\\top}x)_k"
                    },
                    {
                        "tex": "\\nabla_x\\,(x^{\\top}Ax) = (A+A^{\\top})\\,x \\qquad (=2Ax \\;\\text{ if } A^{\\top}=A) \\;\\blacksquare"
                    },
                    {
                        "note": "Application — least-squares loss L(w) = ‖Xw − y‖², using this identity with A = XᵀX (symmetric) and ∇(aᵀw) = a:"
                    },
                    {
                        "tex": "\\begin{aligned} L(w) &= (Xw-y)^{\\top}(Xw-y) = w^{\\top}X^{\\top}Xw - 2y^{\\top}Xw + y^{\\top}y \\\\ \\nabla_w L &= 2X^{\\top}Xw - 2X^{\\top}y = 2X^{\\top}(Xw-y) \\;\\blacksquare \\end{aligned}"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The gradient of a quadratic being linear (∇ xᵀAx = 2Ax for symmetric A) is the multivariable version of d/dx(ax²) = 2ax. Nothing deeper is happening — the double sum just makes each x appear twice, once as 'row index' and once as 'column index,' which is where the A + Aᵀ comes from.",
                    "The final form 2Xᵀ(Xw − y) reads as a sentence: (Xw − y) is the residual — how wrong each prediction is — and multiplying by Xᵀ credits each parameter with the residual of every example it touched, weighted by how strongly it touched it. Every gradient in deep learning has this same 'error times responsibility' shape.",
                    "Shape-checking is not pedantry, it is a free proof assistant: X is (n×d), (Xw − y) is (n×1), so Xᵀ(Xw−y) is (d×1) — the shape of w. If your derived gradient has the wrong shape, it is wrong; if it has the right shape, it is at least plausible."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Analytic gradients plus the finite-difference checker you should reuse for every derivation you ever do. The checker is the numerical embodiment of the definition of the derivative.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def loss(w, X, y):",
                        "    # L(w) = ‖Xw − y‖²",
                        "    r = X @ w - y",
                        "    return r @ r",
                        "",
                        "def grad_analytic(w, X, y):",
                        "    # ∇w L = 2Xᵀ(Xw − y)   — derived in Theory",
                        "    return 2.0 * X.T @ (X @ w - y)",
                        "",
                        "def grad_numeric(f, w, eps=1e-6):",
                        "    # Central differences: ∂f/∂wᵢ ≈ (f(w+εeᵢ) − f(w−εeᵢ)) / 2ε",
                        "    g = np.zeros_like(w)",
                        "    for i in range(w.size):",
                        "        e = np.zeros_like(w); e[i] = eps",
                        "        g[i] = (f(w + e) - f(w - e)) / (2 * eps)",
                        "    return g",
                        "",
                        "rng = np.random.default_rng(0)",
                        "X, y, w = rng.normal(size=(20, 5)), rng.normal(size=20), rng.normal(size=5)",
                        "ga = grad_analytic(w, X, y)",
                        "gn = grad_numeric(lambda v: loss(v, X, y), w)",
                        "print(np.max(np.abs(ga - gn)))   # ~1e-8: the derivation is correct"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "PyTorch autograd computes these same gradients mechanically. Checking your hand derivation against autograd is the professional version of the finite-difference check.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "",
                        "torch.manual_seed(0)",
                        "X = torch.randn(20, 5)",
                        "y = torch.randn(20)",
                        "w = torch.randn(5, requires_grad=True)",
                        "",
                        "loss = ((X @ w - y) ** 2).sum()   # ‖Xw − y‖²",
                        "loss.backward()                    # reverse-mode chain rule",
                        "",
                        "manual = 2 * X.T @ (X @ w.detach() - y)",
                        "print(torch.allclose(w.grad, manual))   # True"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Take x = (1, 2) and A = [[3, 1], [0, 2]] (not symmetric, so the Aᵀ term matters) and compute ∇(xᵀAx) both ways.",
                "steps": [
                    "Direct expansion: xᵀAx = 3x₁² + x₁x₂ + 2x₂² evaluated symbolically.",
                    "Partial derivatives: ∂/∂x₁ = 6x₁ + x₂ = 6+2 = 8; ∂/∂x₂ = x₁ + 4x₂ = 1+8 = 9. So ∇ = (8, 9).",
                    "Formula: A + Aᵀ = [[6, 1], [1, 4]]; (A + Aᵀ)x = (6·1 + 1·2, 1·1 + 4·2) = (8, 9). ✓",
                    "Note what would go wrong with the tempting-but-false rule ∇ = 2Ax: 2Ax = (10, 8) ≠ (8, 9). The symmetrization is not optional."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Any past problem that says 'derive the gradient' is a matrix-calculus exercise; grade yourself on whether your derivation would earn the derivation points, not just the final formula.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium–Hard: gradient-derivation sub-parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Problems from the bank whose graded core is a correctly derived and implemented gradient. Each opens in the code editor.",
                "problems": [
                    "matrix-calculus-implementation-task",
                    "calculus-foundations-implementation-task",
                    "backprop-mlp-implementation-task"
                ]
            }
        ]
    },
    "calculus-foundations": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Training a model means minimizing a loss function, and calculus is the tool that says which direction to move. This module covers derivatives, the chain rule, partial derivatives, and gradients — and proves the fact the whole field rests on: a small step against the gradient decreases a smooth function.",
                    "In the syllabus map this is math foundations: it feeds matrix calculus next, then gradient descent in Round 2 and backpropagation at Camp, which are both 'the chain rule, organized.'"
                ],
                "keyIdeas": [
                    "The derivative is the best local linear approximation",
                    "Chain rule: (f∘g)′(x) = f′(g(x))·g′(x)",
                    "The gradient points in the direction of steepest increase",
                    "−∇f is locally the fastest way down",
                    "Critical points have ∇f = 0; not all are minima"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Comfort with functions, limits at an intuitive level, and the vector notation from the linear algebra opener.",
                "links": [
                    { "label": "Vectors, Matrices, and Norms", "module": "vectors-matrices" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definitions. f′(x) = lim_{h→0} (f(x+h) − f(x))/h. For f: ℝⁿ → ℝ, the gradient ∇f collects the partials, and the first-order Taylor expansion reads f(x + d) ≈ f(x) + ∇f(x)ᵀd for small d.",
                    "Which direction decreases f fastest? Among all unit vectors u, the change is ∇fᵀu = ‖∇f‖cos θ, minimized at cos θ = −1, i.e. u = −∇f/‖∇f‖. The negative gradient is not a heuristic — it is optimal among local directions.",
                    "Derivation — the descent lemma. Assume f is L-smooth (its gradient changes at rate at most L). Then one gradient step with learning rate η ≤ 1/L provably decreases f. This inequality is the reason 'divergence' shows up exactly when learning rates get too large relative to curvature."
                ],
                "math": [
                    {
                        "note": "Descent lemma. Assume L-smoothness, ‖∇f(a) − ∇f(b)‖ ≤ L‖a − b‖. A standard consequence (integrate the gradient along the segment):"
                    },
                    {
                        "tex": "f(y) \\le f(x) + \\nabla f(x)^{\\top}(y-x) + \\tfrac{L}{2}\\lVert y-x\\rVert^2"
                    },
                    {
                        "note": "Take a gradient step y = x − η∇f(x):"
                    },
                    {
                        "tex": "\\begin{aligned} f(y) &\\le f(x) - \\eta\\lVert\\nabla f(x)\\rVert^2 + \\tfrac{L\\eta^2}{2}\\lVert\\nabla f(x)\\rVert^2 \\\\ &= f(x) - \\eta\\big(1-\\tfrac{L\\eta}{2}\\big)\\lVert\\nabla f(x)\\rVert^2 \\end{aligned}"
                    },
                    {
                        "note": "If 0 < η ≤ 1/L then 1 − Lη/2 ≥ 1/2, so:"
                    },
                    {
                        "tex": "f\\big(x-\\eta\\nabla f(x)\\big) \\le f(x) - \\tfrac{\\eta}{2}\\lVert\\nabla f(x)\\rVert^2 < f(x) \\quad \\text{whenever } \\nabla f(x)\\neq 0 \\;\\blacksquare"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The derivation says: near x, f looks like a plane plus a curvature penalty. Stepping downhill on the plane buys you η‖∇f‖²; the curvature term charges you (Lη²/2)‖∇f‖². The step helps as long as the linear gain beats the quadratic cost — small steps are always safe, big steps eventually are not. That single trade-off is the entire learning-rate story.",
                    "The chain rule matters because models are compositions: loss(activation(linear(input))). Its multivariable form — multiply the local sensitivities along every path — is precisely what backpropagation automates at Camp level.",
                    "When reading any formula in this guide, translate ∇f as 'the direction that would hurt most' — then −∇f is simply 'do the opposite.'"
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Gradient descent on a 2-variable bowl, watching the descent lemma's guarantee hold at every step.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def f(p):",
                        "    # f(x, y) = (x − 3)² + 2(y + 1)²   — a shifted bowl, L = 4",
                        "    x, y = p",
                        "    return (x - 3) ** 2 + 2 * (y + 1) ** 2",
                        "",
                        "def grad_f(p):",
                        "    # ∂f/∂x = 2(x − 3);  ∂f/∂y = 4(y + 1)",
                        "    x, y = p",
                        "    return np.array([2 * (x - 3), 4 * (y + 1)])",
                        "",
                        "p = np.array([0.0, 0.0])",
                        "eta = 0.25                      # ≤ 1/L = 0.25, so descent is guaranteed",
                        "for t in range(25):",
                        "    g = grad_f(p)",
                        "    new_p = p - eta * g",
                        "    assert f(new_p) <= f(p) - (eta / 2) * (g @ g) + 1e-12  # descent lemma",
                        "    p = new_p",
                        "print(p)   # ≈ [3, −1], the true minimizer"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The same loop with PyTorch autograd doing the differentiation — the pattern every training loop in this guide follows.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "",
                        "p = torch.tensor([0.0, 0.0], requires_grad=True)",
                        "opt = torch.optim.SGD([p], lr=0.25)",
                        "",
                        "for t in range(25):",
                        "    opt.zero_grad()",
                        "    loss = (p[0] - 3) ** 2 + 2 * (p[1] + 1) ** 2",
                        "    loss.backward()          # autograd computes ∇f",
                        "    opt.step()               # p ← p − η∇f",
                        "",
                        "print(p.detach())            # tensor([ 3., -1.])"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "One gradient step by hand on f(x, y) = (x−3)² + 2(y+1)² from the origin with η = 0.25.",
                "steps": [
                    "Gradient at (0, 0): ∇f = (2(0−3), 4(0+1)) = (−6, 4).",
                    "Step: (x, y) ← (0, 0) − 0.25·(−6, 4) = (1.5, −1).",
                    "Loss before: 9 + 2 = 11. Loss after: (1.5−3)² + 2(−1+1)² = 2.25.",
                    "Descent-lemma bound: f should drop by at least (η/2)‖∇f‖² = 0.125·52 = 6.5; actual drop is 8.75 ≥ 6.5. ✓",
                    "Note the y-coordinate finished in one step: its curvature (4) matched 1/η exactly. Mismatched curvatures across directions is why one global learning rate struggles — foreshadowing Adam in the optimization module."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Past problems rarely test calculus alone — they test it inside a derivation. Practice writing the descent argument in two clean lines.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Easy–Medium: gradient and learning-rate sub-parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems where the graded step is a correct derivative and a working descent loop. Each opens in the code editor.",
                "problems": [
                    "calculus-foundations-implementation-task",
                    "calculus-optimization-implementation-task",
                    "matrix-calculus-implementation-task"
                ]
            }
        ]
    },
    "probability-statistics": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Probability supplies the vocabulary of uncertainty — random variables, expectation, variance, conditioning — and statistics supplies the master recipe for turning data into parameters: maximum likelihood. Nearly every loss function in this guide (squared error, cross-entropy) is a maximum-likelihood estimator in disguise.",
                    "This module closes the math-foundations chapter. It feeds directly into linear and logistic regression (their losses are MLE), model evaluation (bias and variance are expectations), and information theory at Camp."
                ],
                "keyIdeas": [
                    "E is linear: E[aX + bY] = aE[X] + bE[Y], always",
                    "Var(X) = E[X²] − E[X]²",
                    "Bayes: P(A|B) = P(B|A)P(A)/P(B)",
                    "Independence lets likelihoods factor into products",
                    "MLE: pick parameters that maximize the log-likelihood of the data"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Differentiation is needed for the MLE derivations; summation fluency for expectations.",
                "links": [
                    { "label": "Calculus for Learning", "module": "calculus-foundations" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definitions. For a discrete random variable X, E[X] = Σₓ x·P(X=x). Variance is Var(X) = E[(X − E[X])²]. Expanding the square and using linearity gives the computational form Var(X) = E[X²] − E[X]² — derive it once by hand and it is yours forever.",
                    "Maximum likelihood. Given independent observations x₁,…,xₙ from a model p(x|θ), the likelihood is L(θ) = Πᵢ p(xᵢ|θ). Because log is monotone, maximizing L is the same as maximizing ℓ(θ) = Σᵢ log p(xᵢ|θ), which turns products into sums that calculus can handle.",
                    "The derivation below carries this out for a Bernoulli coin — the same computation that, with one more layer of machinery, becomes logistic regression's loss."
                ],
                "math": [
                    {
                        "note": "MLE for Bernoulli(p) from n flips with k heads:"
                    },
                    {
                        "tex": "L(p) = p^k(1-p)^{\\,n-k}, \\qquad \\ell(p) = k\\log p + (n-k)\\log(1-p)"
                    },
                    {
                        "tex": "\\frac{d\\ell}{dp} = \\frac{k}{p} - \\frac{n-k}{1-p} = 0 \\;\\Longrightarrow\\; k(1-p) = (n-k)\\,p \\;\\Longrightarrow\\; \\hat p = \\frac{k}{n} \\;\\blacksquare"
                    },
                    {
                        "note": "Variance identity:"
                    },
                    {
                        "tex": "\\begin{aligned} \\operatorname{Var}(X) &= \\mathbb{E}\\big[(X-\\mu)^2\\big] = \\mathbb{E}\\big[X^2 - 2\\mu X + \\mu^2\\big] \\\\ &= \\mathbb{E}[X^2] - 2\\mu\\,\\mathbb{E}[X] + \\mu^2 && \\text{(linearity of } \\mathbb{E}\\text{; } \\mu \\text{ constant)} \\\\ &= \\mathbb{E}[X^2] - \\mu^2 \\;\\blacksquare \\end{aligned}"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The Bernoulli result p̂ = k/n looks obvious — of course the best guess for a coin's bias is the observed frequency. The value of the derivation is seeing that 'obvious' answers drop out of a general principle. When the model gets complicated (logistic regression, language models), intuition fails but the same recipe — write log-likelihood, differentiate, set to zero — keeps working.",
                    "Log-likelihood is also why losses add across examples: independence makes probabilities multiply, and logs turn that into a sum. Every 'average loss over the batch' you will ever compute is quietly using this.",
                    "Variance's computational form matters practically: E[X²] − E[X]² can be computed in one pass over data, and it is the identity behind the 1/√d scaling in attention."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Verify the MLE and the variance identity by simulation — the statistical habit of checking algebra against sampled reality.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "rng = np.random.default_rng(0)",
                        "",
                        "# --- Bernoulli MLE: p̂ = k/n maximizes the log-likelihood ---",
                        "true_p = 0.3",
                        "flips = rng.random(10_000) < true_p",
                        "p_hat = flips.mean()                    # k/n from the derivation",
                        "",
                        "def loglik(p, flips):",
                        "    k, n = flips.sum(), flips.size",
                        "    return k * np.log(p) + (n - k) * np.log(1 - p)",
                        "",
                        "grid = np.linspace(0.01, 0.99, 981)",
                        "best = grid[np.argmax([loglik(p, flips) for p in grid])]",
                        "print(p_hat, best)                      # both ≈ 0.3 and equal to each other",
                        "",
                        "# --- Variance identity: E[X²] − E[X]² ---",
                        "x = rng.normal(loc=2.0, scale=1.5, size=100_000)",
                        "lhs = ((x - x.mean()) ** 2).mean()      # definition",
                        "rhs = (x ** 2).mean() - x.mean() ** 2   # computational form",
                        "print(lhs, rhs)                         # both ≈ 2.25 = 1.5²"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "scipy.stats packages distributions with fitted MLEs; NumPy handles the descriptive side.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "from scipy import stats",
                        "",
                        "rng = np.random.default_rng(0)",
                        "x = rng.normal(loc=2.0, scale=1.5, size=5_000)",
                        "",
                        "mu_hat, sigma_hat = stats.norm.fit(x)     # Gaussian MLE: sample mean, sample std",
                        "print(mu_hat, sigma_hat)                  # ≈ 2.0, 1.5",
                        "",
                        "np.mean(x), np.var(x), np.std(x)          # descriptive statistics",
                        "stats.norm.pdf(0.0, mu_hat, sigma_hat)    # density under the fitted model",
                        "stats.binom.pmf(k=7, n=10, p=0.5)         # P(7 heads in 10 fair flips)"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "A Bayes' rule computation of the kind USAAIO likes: a disease test with realistic numbers.",
                "steps": [
                    "Setup: 1% of a population has condition C. The test has sensitivity P(+|C) = 0.95 and false-positive rate P(+|¬C) = 0.05.",
                    "Total probability of a positive: P(+) = 0.95·0.01 + 0.05·0.99 = 0.0095 + 0.0495 = 0.059.",
                    "Bayes: P(C|+) = 0.0095 / 0.059 ≈ 0.161.",
                    "Interpretation: even with a '95% accurate' test, a positive result means only a 16% chance of the condition — the 1% base rate dominates.",
                    "This is exactly the reasoning a classifier's precision measures on an imbalanced dataset, which returns in the model-evaluation module."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Round 1 papers regularly include a pure probability part; they reward clean conditioning and explicit use of independence.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Easy–Medium: Bayes and expectation sub-parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems built on expectations, frequencies, and data summaries. Each opens in the code editor.",
                "problems": [
                    "probability-statistics-implementation-task",
                    "orientation-implementation-task",
                    "notebooks-markdown-implementation-task",
                    "data-processing-implementation-task"
                ]
            }
        ]
    },
    "linear-regression": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Linear regression fits ŷ = Xw by minimizing squared error. It is the most-derived model in AI olympiad history because it is the one place where everything can be done exactly: the loss is a quadratic bowl, the minimizer has a closed form, and the statistical story (Gaussian noise) matches the algebraic one.",
                    "On the syllabus map this is the first real model of the classical-ML chapter. Its derivation is reused verbatim by ridge regression, echoed by logistic regression, and generalized by every neural network's final layer."
                ],
                "keyIdeas": [
                    "Model: ŷ = Xw (a bias column absorbs the intercept)",
                    "Loss: L(w) = ‖Xw − y‖²",
                    "Normal equations: XᵀXw = Xᵀy",
                    "Closed form: ŵ = (XᵀX)⁻¹Xᵀy when XᵀX is invertible",
                    "Geometrically: Xŵ is the projection of y onto X's column space"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "The derivation is one application of the matrix-calculus identities, and the MLE view needs basic probability.",
                "links": [
                    { "label": "Matrix Calculus", "module": "matrix-calculus" },
                    { "label": "Probability and Statistics", "module": "probability-statistics" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Setup. Data matrix X ∈ ℝ^{n×d} (rows are examples, first column all ones for the intercept), targets y ∈ ℝⁿ. We minimize L(w) = ‖Xw − y‖².",
                    "The derivation below sets the gradient to zero to obtain the normal equations and the closed-form OLS estimator. Because the Hessian ∇²L = 2XᵀX is positive semi-definite (vᵀXᵀXv = ‖Xv‖² ≥ 0 for every v), the critical point is a global minimum, not merely a stationary point.",
                    "Maximum-likelihood view: if y = Xw + ε with ε ~ N(0, σ²I), the log-likelihood is ℓ(w) = −n/2·log(2πσ²) − ‖y − Xw‖²/(2σ²). Maximizing over w means minimizing ‖y − Xw‖² — least squares is exactly MLE under Gaussian noise, which is why squared error is the 'default' regression loss rather than an arbitrary choice."
                ],
                "math": [
                    {
                        "note": "Closed-form OLS derivation:"
                    },
                    {
                        "tex": "L(w) = \\lVert Xw-y\\rVert^2 = w^{\\top}X^{\\top}Xw - 2y^{\\top}Xw + y^{\\top}y"
                    },
                    {
                        "note": "Matrix-calculus identities ∇(wᵀAw) = 2Aw for symmetric A = XᵀX and ∇(aᵀw) = a with a = 2Xᵀy give:"
                    },
                    {
                        "tex": "\\nabla_w L = 2X^{\\top}Xw - 2X^{\\top}y"
                    },
                    {
                        "note": "Setting the gradient to zero yields the normal equations:"
                    },
                    {
                        "tex": "X^{\\top}X\\,w = X^{\\top}y \\quad\\Longrightarrow\\quad \\hat w = (X^{\\top}X)^{-1}X^{\\top}y \\;\\blacksquare"
                    },
                    {
                        "note": "Global minimum — L is convex, so the critical point is a global minimizer:"
                    },
                    {
                        "tex": "\\nabla^2 L = 2X^{\\top}X, \\qquad v^{\\top}(X^{\\top}X)\\,v = \\lVert Xv\\rVert^2 \\ge 0 \\;\\;\\forall v \\;\\blacksquare"
                    },
                    {
                        "note": "Geometry: the residual is orthogonal to every column of X, i.e. Xŵ is the projection of y onto col(X):"
                    },
                    {
                        "tex": "\\nabla L = 0 \\iff X^{\\top}(y - X\\hat w) = 0"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The normal equations say: at the optimum, the residual y − Xŵ has zero dot product with every feature. If any feature still correlated with the errors, you could nudge its weight to shave the loss — so at the minimum, no feature has anything left to say about what remains. That is the whole theory in one sentence.",
                    "The projection picture makes 'best fit' literal: the predictions Xŵ are the closest point to y inside the subspace of everything a linear model can express. The residual is the perpendicular from y to that subspace.",
                    "When XᵀX is not invertible (duplicate features, more features than examples), the projection still exists but many w's produce it — that ambiguity, not any single formula, is why regularization enters in Round 2."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "OLS two ways in NumPy — the closed form (via a linear solve, never an explicit inverse) and gradient descent, which agree, as the convexity argument says they must.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "rng = np.random.default_rng(0)",
                        "n, d = 200, 3",
                        "X = np.c_[np.ones(n), rng.normal(size=(n, d))]   # bias column of ones",
                        "w_true = np.array([2.0, -1.0, 0.5, 3.0])",
                        "y = X @ w_true + 0.1 * rng.normal(size=n)        # y = Xw + ε",
                        "",
                        "# --- Closed form: solve the normal equations XᵀXw = Xᵀy ---",
                        "w_closed = np.linalg.solve(X.T @ X, X.T @ y)     # (XᵀX)⁻¹Xᵀy, stably",
                        "",
                        "# --- Gradient descent on the same loss ---",
                        "w = np.zeros(d + 1)",
                        "eta = 0.1 / n",
                        "for t in range(20_000):",
                        "    grad = 2 * X.T @ (X @ w - y)                 # ∇L from the derivation",
                        "    w -= eta * grad",
                        "",
                        "print(np.round(w_closed, 3))   # ≈ [2, −1, 0.5, 3]",
                        "print(np.allclose(w, w_closed, atol=1e-4))       # True: same minimum",
                        "",
                        "# Normal-equation check: residual ⟂ every column of X",
                        "print(np.max(np.abs(X.T @ (y - X @ w_closed))))  # ~1e-12"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The scikit-learn idiom. LinearRegression handles the intercept itself, so the column of ones disappears.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "from sklearn.linear_model import LinearRegression",
                        "from sklearn.metrics import mean_squared_error, r2_score",
                        "",
                        "rng = np.random.default_rng(0)",
                        "X = rng.normal(size=(200, 3))                 # no ones column needed",
                        "y = 2.0 - X[:, 0] + 0.5 * X[:, 1] + 3.0 * X[:, 2] + 0.1 * rng.normal(size=200)",
                        "",
                        "model = LinearRegression().fit(X, y)",
                        "print(model.intercept_)                        # ≈ 2.0",
                        "print(model.coef_)                             # ≈ [−1, 0.5, 3]",
                        "",
                        "pred = model.predict(X)",
                        "print(mean_squared_error(y, pred), r2_score(y, pred))"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Fit a line through three points — (0, 1), (1, 3), (2, 4) — with the normal equations, entirely by hand.",
                "steps": [
                    "Design matrix with bias: X = [[1,0],[1,1],[1,2]], y = (1, 3, 4).",
                    "XᵀX = [[3, 3], [3, 5]] and Xᵀy = (8, 11).",
                    "Solve [[3,3],[3,5]]·(b, m) = (8, 11): subtracting rows gives 2m = 3, so m = 1.5; then 3b + 4.5 = 8 gives b = 7/6 ≈ 1.167.",
                    "Fitted line: ŷ = 1.167 + 1.5x. Predictions: (1.167, 2.667, 4.167); residuals: (−0.167, 0.333, −0.167).",
                    "Orthogonality check: residual sum = 0 ✓ (⟂ to the ones column) and Σ xᵢrᵢ = 0·(−0.167) + 1·0.333 + 2·(−0.167) = 0 ✓ (⟂ to the x column). The normal equations hold exactly."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Regression appears on nearly every Round 1 paper — sometimes as derivation, sometimes as 'fit and interpret.' Practice both modes.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: regression fitting and residual-analysis parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems whose core is a least-squares fit and its diagnostics. Each opens in the code editor.",
                "problems": [
                    "linear-regression-implementation-task",
                    "matrix-calculus-implementation-task",
                    "model-evaluation-implementation-task"
                ]
            }
        ]
    },
    "logistic-regression": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Logistic regression turns a linear score into a probability with the sigmoid, and trains by maximizing likelihood — equivalently, minimizing cross-entropy. Its gradient collapses to the same 'error times input' shape as linear regression, a coincidence that is not a coincidence: both are generalized linear models.",
                    "In the classical-ML chapter this is the bridge between regression and neural networks: an MLP's output layer for binary classification is literally logistic regression on learned features."
                ],
                "keyIdeas": [
                    "σ(z) = 1/(1+e⁻ᶻ) maps scores to (0, 1)",
                    "The score wᵀx is the log-odds of the positive class",
                    "Loss: binary cross-entropy = negative log-likelihood",
                    "σ′(z) = σ(z)(1 − σ(z))",
                    "Gradient: ∇w = Xᵀ(σ(Xw) − y) — error times input"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "The derivation uses maximum likelihood from the probability module and gradients from linear regression.",
                "links": [
                    { "label": "Linear Regression", "module": "linear-regression" },
                    { "label": "Probability and Statistics", "module": "probability-statistics" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Model. P(y = 1 | x) = σ(wᵀx) with σ(z) = 1/(1+e⁻ᶻ). Solving p = σ(z) for z gives z = log(p/(1−p)): the linear score is the log-odds.",
                    "Loss. With independent labels, the likelihood is Πᵢ pᵢ^{yᵢ}(1−pᵢ)^{1−yᵢ}; the negative log-likelihood is the binary cross-entropy L(w) = −Σᵢ [yᵢ log pᵢ + (1−yᵢ)log(1−pᵢ)], where pᵢ = σ(wᵀxᵢ).",
                    "The derivation below computes σ′ and then the gradient of L. The punchline — ∇w L = Xᵀ(p − y) — is worth memorizing, but USAAIO asks for the steps. Note also why squared error is wrong here: with p = σ(z), the squared-error gradient carries an extra σ′(z) factor that vanishes when the model is confidently wrong (z very negative with y = 1), killing learning exactly when correction is most needed. Cross-entropy's gradient has no such factor."
                ],
                "math": [
                    {
                        "note": "Step 1 — sigmoid derivative:"
                    },
                    {
                        "tex": "\\sigma(z) = (1+e^{-z})^{-1}, \\qquad \\sigma'(z) = \\frac{e^{-z}}{(1+e^{-z})^2} = \\sigma(z)\\big(1-\\sigma(z)\\big) \\;\\blacksquare"
                    },
                    {
                        "note": "Step 2 — per-example loss ℓ = −[y log p + (1 − y) log(1 − p)] with p = σ(z), z = wᵀx:"
                    },
                    {
                        "tex": "\\begin{aligned} \\frac{d\\ell}{dp} &= -\\frac{y}{p} + \\frac{1-y}{1-p} \\\\ \\frac{d\\ell}{dz} &= \\frac{d\\ell}{dp}\\cdot\\sigma'(z) = \\Big[-\\frac{y}{p}+\\frac{1-y}{1-p}\\Big]\\,p(1-p) = p - y && \\text{(all fractions cancel)} \\end{aligned}"
                    },
                    {
                        "note": "Step 3 — chain to w, then sum over the dataset:"
                    },
                    {
                        "tex": "\\nabla_w\\,\\ell = (p-y)\\,x, \\qquad \\nabla_w L = X^{\\top}\\big(\\sigma(Xw) - y\\big) \\;\\blacksquare"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The cancellation in Step 2 is the most elegant moment in classical ML: cross-entropy and sigmoid are matched so that the gradient is simply (prediction − label). Confidently wrong predictions get gradient near ±1 (strong correction); confident correct ones get near 0 (leave it alone). The loss and the link function fit like gear teeth.",
                    "Reading wᵀx as log-odds makes the weights interpretable: adding 1 to a feature with weight 0.7 multiplies the odds by e^0.7 ≈ 2. Contest questions about 'what does this coefficient mean' are asking for this sentence.",
                    "The decision boundary is still linear (p = 0.5 exactly when wᵀx = 0) — logistic regression bends probabilities, not the boundary."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Gradient-descent training in NumPy. Every line is one line of the derivation; the finite-difference check from matrix calculus would pass on this gradient.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def sigmoid(z):",
                        "    return 1.0 / (1.0 + np.exp(-z))",
                        "",
                        "def train_logreg(X, y, eta=0.1, iters=5000):",
                        "    X = np.c_[np.ones(len(X)), X]          # bias column",
                        "    w = np.zeros(X.shape[1])",
                        "    for _ in range(iters):",
                        "        p = sigmoid(X @ w)                  # pᵢ = σ(wᵀxᵢ)",
                        "        grad = X.T @ (p - y) / len(y)       # ∇L = Xᵀ(p − y), averaged",
                        "        w -= eta * grad",
                        "    return w",
                        "",
                        "rng = np.random.default_rng(0)",
                        "X = rng.normal(size=(400, 2))",
                        "y = (X[:, 0] + 2 * X[:, 1] > 0).astype(float)   # true boundary: x₁ + 2x₂ = 0",
                        "",
                        "w = train_logreg(X, y)",
                        "print(w)                     # ≈ c·(0, 1, 2): same direction as the truth",
                        "pred = sigmoid(np.c_[np.ones(400), X] @ w) > 0.5",
                        "print((pred == y).mean())    # ≈ 1.0"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "scikit-learn's LogisticRegression (note: it regularizes by default — set C large to approximate plain MLE).",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "from sklearn.linear_model import LogisticRegression",
                        "from sklearn.metrics import accuracy_score, log_loss",
                        "",
                        "rng = np.random.default_rng(0)",
                        "X = rng.normal(size=(400, 2))",
                        "y = (X[:, 0] + 2 * X[:, 1] > 0).astype(int)",
                        "",
                        "clf = LogisticRegression(C=1e6).fit(X, y)   # large C ≈ unregularized",
                        "print(clf.intercept_, clf.coef_)",
                        "",
                        "proba = clf.predict_proba(X)[:, 1]",
                        "print(accuracy_score(y, proba > 0.5))",
                        "print(log_loss(y, proba))                    # the cross-entropy we derived"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "One gradient step by hand with a single feature. Data: x = 2 with label y = 1; current w = (b, w₁) = (0, 0); learning rate 0.5.",
                "steps": [
                    "Score: z = b + w₁x = 0. Prediction: p = σ(0) = 0.5.",
                    "Loss: −log 0.5 ≈ 0.693.",
                    "Gradient (per the derivation, with input (1, x)): (p − y)·(1, 2) = (−0.5, −1).",
                    "Update: (b, w₁) ← (0, 0) − 0.5·(−0.5, −1) = (0.25, 0.5).",
                    "New prediction: z = 0.25 + 0.5·2 = 1.25, p = σ(1.25) ≈ 0.777; loss drops to −log 0.777 ≈ 0.252.",
                    "Odds interpretation: the odds of class 1 rose from 1:1 to e^1.25 ≈ 3.5:1 after one step."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "The σ′ and cross-entropy-gradient derivations are classic 'show your work' items on past papers.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: classification with probability outputs" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems graded on a working classifier and honest probability outputs. Each opens in the code editor.",
                "problems": [
                    "logistic-regression-implementation-task",
                    "classical-ml-overview-implementation-task",
                    "model-evaluation-implementation-task"
                ]
            }
        ]
    },
    "knn": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "k-nearest neighbors classifies a point by voting among the k closest training examples. There is no training phase and no parameters — the data is the model. It is the fastest strong baseline on tabular contest data and the cleanest setting to understand bias-variance and the curse of dimensionality.",
                    "In the classical-ML chapter, kNN is the geometric counterpart to the probabilistic models around it, and its distance computations reuse the vectorized identity from the linear-algebra opener."
                ],
                "keyIdeas": [
                    "Predict by majority vote among the k nearest points",
                    "Distance metric choice is part of the model",
                    "Small k → low bias, high variance; large k → the reverse",
                    "Features must be scaled or large-range features dominate",
                    "In high dimensions all distances concentrate — neighbors stop meaning much"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Distances come from the norm identity; the bias-variance language comes from probability.",
                "links": [
                    { "label": "Vectors, Matrices, and Norms", "module": "vectors-matrices" },
                    { "label": "Probability and Statistics", "module": "probability-statistics" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Algorithm. Given training set {(xᵢ, yᵢ)} and query x: compute d(x, xᵢ) for all i, take the k smallest, and output the majority label (classification) or mean (regression).",
                    "Why can this work at all? The classical result (Cover & Hart, 1967) is that as n → ∞, the 1-NN error rate is at most twice the Bayes-optimal error. Sketch: the nearest neighbor converges to the query point, so both share the same conditional class distribution p = P(y=1|x); 1-NN errs when they disagree, probability 2p(1−p) ≤ 2·min(p, 1−p) = 2·(Bayes error) pointwise.",
                    "The curse of dimensionality is quantitative, not rhetorical. The derivation below shows that for uniform random points in [0,1]^d, squared distances have mean d/6 and standard deviation O(√d), so the ratio spread/mean shrinks like 1/√d: in high dimensions every point is nearly the same distance away, and 'nearest' carries almost no information."
                ],
                "math": [
                    {
                        "note": "Distance concentration in [0,1]ᵈ for independent uniform X, Y — a sum of d i.i.d. terms:"
                    },
                    {
                        "tex": "\\lVert X-Y\\rVert^2 = \\sum_{j=1}^{d}(X_j - Y_j)^2"
                    },
                    {
                        "note": "Per-coordinate moments (uniform on [0,1]):"
                    },
                    {
                        "tex": "\\mathbb{E}\\big[(X_j-Y_j)^2\\big] = \\mathbb{E}[X_j^2] - 2\\,\\mathbb{E}[X_j]\\,\\mathbb{E}[Y_j] + \\mathbb{E}[Y_j^2] = \\tfrac{1}{3} - \\tfrac{1}{2} + \\tfrac{1}{3} = \\tfrac{1}{6}"
                    },
                    {
                        "tex": "\\operatorname{Var}\\big[(X_j-Y_j)^2\\big] = \\tfrac{7}{180} =: c \\qquad \\text{(a constant; exact value not important)}"
                    },
                    {
                        "note": "Therefore:"
                    },
                    {
                        "tex": "\\mathbb{E}\\lVert X-Y\\rVert^2 = \\tfrac{d}{6}, \\qquad \\operatorname{Var}\\lVert X-Y\\rVert^2 = cd, \\qquad \\mathrm{sd} = \\sqrt{cd}"
                    },
                    {
                        "note": "Relative spread — all pairwise distances collapse toward the same value as d grows:"
                    },
                    {
                        "tex": "\\frac{\\mathrm{sd}}{\\text{mean}} = \\frac{\\sqrt{cd}}{d/6} = O\\big(1/\\sqrt{d}\\,\\big) \\to 0 \\;\\blacksquare"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "kNN's bet is that the world is locally smooth: points near each other share labels. The parameter k sets how much you trust each neighbor. k = 1 memorizes the training set (zero bias on the sample, maximal noise sensitivity); k = n predicts the global majority class always (all bias, zero variance). Real problems live between, and the right k is found by validation, not theory.",
                    "The concentration derivation explains a practical rule: raw kNN degrades quietly as you add features. Twenty informative features are fine; twenty informative plus five hundred noisy ones bury the signal in the distance sum. Feature selection or PCA before kNN is not optional polish — it is what keeps 'nearest' meaningful.",
                    "Scaling matters for the same reason: a feature ranging over thousands contributes millions to squared distance; one ranging over units contributes almost nothing. Standardize first, always."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Fully vectorized kNN in NumPy — the pairwise-distance line is the identity derived in the linear-algebra module.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def knn_predict(X_train, y_train, X_test, k=5):",
                        "    # D²ᵢⱼ = ‖testᵢ‖² − 2 testᵢ·trainⱼ + ‖trainⱼ‖²",
                        "    d2 = ((X_test**2).sum(1)[:, None]",
                        "          - 2 * X_test @ X_train.T",
                        "          + (X_train**2).sum(1)[None, :])",
                        "    idx = np.argpartition(d2, k, axis=1)[:, :k]   # k smallest, O(n) per row",
                        "    votes = y_train[idx]                           # labels of the k neighbors",
                        "    # majority vote per test point",
                        "    return (votes.mean(axis=1) > 0.5).astype(int)",
                        "",
                        "rng = np.random.default_rng(0)",
                        "X0 = rng.normal(loc=-1, size=(100, 2))         # class 0 cloud",
                        "X1 = rng.normal(loc=+1, size=(100, 2))         # class 1 cloud",
                        "X = np.vstack([X0, X1]); y = np.r_[np.zeros(100), np.ones(100)].astype(int)",
                        "",
                        "Xq = rng.normal(size=(10, 2)) * 2",
                        "print(knn_predict(X, y, Xq, k=7))"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The sklearn idiom, with the scaling step that real pipelines must include.",
                "code": {
                    "language": "python",
                    "lines": [
                        "from sklearn.neighbors import KNeighborsClassifier",
                        "from sklearn.preprocessing import StandardScaler",
                        "from sklearn.pipeline import make_pipeline",
                        "from sklearn.model_selection import cross_val_score",
                        "from sklearn.datasets import load_breast_cancer",
                        "",
                        "X, y = load_breast_cancer(return_X_y=True)",
                        "",
                        "pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=7))",
                        "scores = cross_val_score(pipe, X, y, cv=5)",
                        "print(scores.mean())          # ~0.97 — scaling matters: try removing it",
                        "",
                        "# choosing k by validation:",
                        "for k in (1, 3, 7, 15, 31):",
                        "    pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k))",
                        "    print(k, cross_val_score(pipe, X, y, cv=5).mean())"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Classify the query q = (2, 2) with k = 3 from five labeled points: A(1,1,+), B(3,1,+), C(5,5,−), D(2,4,−), E(0,2,+).",
                "steps": [
                    "Squared distances to q: A: 1+1=2; B: 1+1=2; C: 9+9=18; D: 0+4=4; E: 4+0=4.",
                    "Sort: A(2), B(2), then a tie at 4 between D and E — break ties by index or add all tied points; take D by first occurrence.",
                    "Neighbors: {A(+), B(+), D(−)} → vote 2:1 → predict +.",
                    "With k = 5 the vote becomes 3:2 → still +, but with k = 1 the tie between A and B (both +) also gives +. Here every k agrees; on noisier data they would not.",
                    "Repeat mentally with feature 2 multiplied by 100: distances become dominated by the y-coordinate alone — the scaling lesson in one line."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "kNN shows up on past papers as a by-hand vote plus an implementation; the trap is almost always scaling or an unvectorized loop that times out.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Easy–Medium: nearest-neighbor classification parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems built on distances and neighbor votes. Each opens in the code editor.",
                "problems": [
                    "knn-implementation-task",
                    "classical-ml-overview-implementation-task",
                    "vectors-matrices-implementation-task",
                    "clustering-implementation-task"
                ]
            }
        ]
    },
    "decision-trees": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "A decision tree classifies by asking a sequence of threshold questions, chosen greedily to make the resulting groups as pure as possible. Purity is measured with entropy (or Gini), and the improvement from a split is the information gain. Ensembles — bagging, random forests, boosting — fix the single tree's main weakness, variance, and are among the strongest baselines on tabular contest data.",
                    "This module closes the classical-ML chapter and is the syllabus's main consumer of the entropy ideas formalized later in the information-theory module."
                ],
                "keyIdeas": [
                    "Entropy H(S) = −Σ pₖ log₂ pₖ measures label impurity",
                    "Information gain = parent entropy − weighted child entropy",
                    "Trees grow greedily: best split now, recurse on children",
                    "Deep trees overfit: low bias, high variance",
                    "Forests average many decorrelated trees to cut variance"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Probabilities and expectations are used throughout; logs base 2 are just a unit choice.",
                "links": [
                    { "label": "Probability and Statistics", "module": "probability-statistics" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Impurity. For a node with class proportions p₁,…,p_K, entropy is H = −Σₖ pₖ log₂ pₖ (with 0·log 0 = 0). H = 0 for a pure node; H = 1 bit for a 50/50 binary node. Gini impurity G = 1 − Σₖ pₖ² is a common alternative with the same qualitative shape.",
                    "Information gain. A split of node S into children S_L, S_R has IG = H(S) − [|S_L|/|S| · H(S_L) + |S_R|/|S| · H(S_R)]. IG is never negative — a consequence of concavity of entropy (Jensen's inequality): the weighted average of child entropies cannot exceed the entropy of the mixture.",
                    "Why ensembles work. If T trees have individual prediction variance σ² and pairwise correlation ρ, their average has variance ρσ² + (1−ρ)σ²/T (derived below). Bagging leaves ρσ² untouched; a random forest's feature subsampling attacks ρ itself — the derivation makes clear why decorrelation, not just averaging, is the design goal."
                ],
                "math": [
                    {
                        "note": "Variance of an average of correlated predictors. Let Var(Tᵢ) = σ², Corr(Tᵢ, Tⱼ) = ρ for i ≠ j, and T̄ = (1/T)ΣᵢTᵢ:"
                    },
                    {
                        "tex": "\\begin{aligned} \\operatorname{Var}(\\bar T) &= \\frac{1}{T^2}\\Big[\\textstyle\\sum_i \\operatorname{Var}(T_i) + \\sum_{i\\neq j}\\operatorname{Cov}(T_i,T_j)\\Big] \\\\ &= \\frac{1}{T^2}\\big[T\\sigma^2 + T(T-1)\\,\\rho\\sigma^2\\big] = \\rho\\sigma^2 + \\frac{(1-\\rho)\\,\\sigma^2}{T} \\;\\blacksquare \\end{aligned}"
                    },
                    {
                        "note": "As T → ∞ the second term vanishes and the floor ρσ² remains: averaging more trees only helps down to the correlation floor; random feature subsets lower ρ and therefore lower the floor itself."
                    },
                    {
                        "note": "IG ≥ 0 (sketch): entropy H is concave, so for the label distribution p = αp_L + (1 − α)p_R,"
                    },
                    {
                        "tex": "H\\big(\\alpha p_L + (1-\\alpha)\\,p_R\\big) \\ge \\alpha H(p_L) + (1-\\alpha)\\,H(p_R) \\quad \\text{(Jensen)} \\;\\Longrightarrow\\; \\mathrm{IG} \\ge 0"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Entropy is 'expected surprise.' A pure node never surprises you; a 50/50 node surprises you maximally. A good split is one whose answers remove the most surprise — that is all information gain measures.",
                    "Single trees overfit because each split conditions on less data; near the leaves, decisions rest on a handful of examples and mirror their noise. The ensemble variance formula shows the fix and its limit in one line: averaging kills the (1−ρ)σ²/T term quickly, but identically-built trees are correlated, so bagging alone hits the ρσ² floor. Random forests' trick — offering each split only a random subset of features — makes trees genuinely different, driving ρ down.",
                    "Boosting takes the opposite stance: build shallow, high-bias trees sequentially, each fitting the previous ensemble's errors, trading the forest's variance story for a bias-reduction one."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A recursive tree builder in NumPy: entropy, best-split search, and greedy recursion — each function names its formula.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def entropy(y):",
                        "    # H = −Σ pₖ log₂ pₖ",
                        "    _, counts = np.unique(y, return_counts=True)",
                        "    p = counts / len(y)",
                        "    return -np.sum(p * np.log2(p))",
                        "",
                        "def best_split(X, y):",
                        "    # maximize IG = H(parent) − weighted child entropies",
                        "    base, best = entropy(y), (None, None, 0.0)",
                        "    for j in range(X.shape[1]):",
                        "        for t in np.unique(X[:, j]):",
                        "            left = X[:, j] <= t",
                        "            if left.all() or (~left).all():",
                        "                continue",
                        "            w = left.mean()",
                        "            ig = base - w * entropy(y[left]) - (1 - w) * entropy(y[~left])",
                        "            if ig > best[2]:",
                        "                best = (j, t, ig)",
                        "    return best",
                        "",
                        "def build(X, y, depth=0, max_depth=3):",
                        "    if depth == max_depth or len(np.unique(y)) == 1:",
                        "        return {'leaf': np.bincount(y).argmax()}   # majority class",
                        "    j, t, ig = best_split(X, y)",
                        "    if j is None or ig == 0.0:",
                        "        return {'leaf': np.bincount(y).argmax()}",
                        "    left = X[:, j] <= t",
                        "    return {'feat': j, 'thr': t,",
                        "            'L': build(X[left], y[left], depth + 1, max_depth),",
                        "            'R': build(X[~left], y[~left], depth + 1, max_depth)}",
                        "",
                        "def predict_one(node, x):",
                        "    while 'leaf' not in node:",
                        "        node = node['L'] if x[node['feat']] <= node['thr'] else node['R']",
                        "    return node['leaf']"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The sklearn idiom for a single tree and the two ensemble flavors.",
                "code": {
                    "language": "python",
                    "lines": [
                        "from sklearn.tree import DecisionTreeClassifier",
                        "from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier",
                        "from sklearn.model_selection import cross_val_score",
                        "from sklearn.datasets import load_breast_cancer",
                        "",
                        "X, y = load_breast_cancer(return_X_y=True)",
                        "",
                        "tree = DecisionTreeClassifier(max_depth=4, criterion='entropy')",
                        "forest = RandomForestClassifier(n_estimators=300, max_features='sqrt')",
                        "boost = GradientBoostingClassifier(n_estimators=200, learning_rate=0.05)",
                        "",
                        "for name, model in [('tree', tree), ('forest', forest), ('boost', boost)]:",
                        "    print(name, cross_val_score(model, X, y, cv=5).mean())",
                        "",
                        "# typical result: forest and boosting beat the single tree — the ρσ² story"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Compute one information gain by hand. Node: 10 examples, 6 positive / 4 negative. Candidate split: left gets 4 examples (4+/0−), right gets 6 (2+/4−).",
                "steps": [
                    "Parent entropy: H = −0.6 log₂ 0.6 − 0.4 log₂ 0.4 ≈ 0.442 + 0.529 = 0.971 bits.",
                    "Left child is pure: H_L = 0.",
                    "Right child: p = 2/6 = 1/3, so H_R = −(1/3)log₂(1/3) − (2/3)log₂(2/3) ≈ 0.528 + 0.390 = 0.918 bits.",
                    "Weighted child entropy: 0.4·0 + 0.6·0.918 = 0.551 bits.",
                    "IG = 0.971 − 0.551 = 0.420 bits. Any competing split must beat 0.420 to be chosen — this is exactly the comparison best_split() runs in the code above."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Past papers like handing you a tiny table and asking for the first split; the arithmetic is easy but log bookkeeping errors are common — practice until clean.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: entropy / information-gain table problems" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on trees and their ensembles. Each opens in the code editor.",
                "problems": [
                    "decision-trees-implementation-task",
                    "random-forests-implementation-task",
                    "gradient-boosting-implementation-task"
                ]
            }
        ]
    },
    "neural-networks": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "A neural network is a stack of linear maps separated by nonlinear activations. This module covers the perceptron, why nonlinearity is what buys expressive power, forward propagation with explicit shapes, and training a small MLP — the entry point of the deep-learning half of the syllabus.",
                    "Round 1 asks for the forward pass and shape bookkeeping; the gradients are derived properly at Camp in the backpropagation module."
                ],
                "keyIdeas": [
                    "Layer: a⁽ˡ⁾ = φ(W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾)",
                    "Without nonlinear φ, any depth collapses to one linear map",
                    "XOR is the classic function no linear model can express",
                    "One hidden layer already gives universal approximation",
                    "Parameter counting: Σ (n_in·n_out + n_out) over layers"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Forward passes are matrix products; the output layer is logistic regression on learned features.",
                "links": [
                    { "label": "Matrix Calculus", "module": "matrix-calculus" },
                    { "label": "Logistic Regression", "module": "logistic-regression" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definitions. Input a⁽⁰⁾ = x. Layer l computes z⁽ˡ⁾ = W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾ then a⁽ˡ⁾ = φ(z⁽ˡ⁾) elementwise, with φ typically ReLU(z) = max(0, z) in hidden layers and sigmoid/softmax at the output.",
                    "Two short proofs anchor the module. First: stacking linear layers without activations achieves nothing — the composition is a single linear map. Second: XOR is not linearly separable, so a model that is linear (before a monotone output squash) cannot express it, while one hidden layer of two ReLU units can. Together they justify the architecture: depth needs nonlinearity, and nonlinearity is enough.",
                    "Universal approximation (statement): a one-hidden-layer network with enough units can approximate any continuous function on a compact set to any accuracy. The theorem says networks are expressive enough; it says nothing about whether gradient descent finds the weights — that gap is why optimization and initialization matter."
                ],
                "math": [
                    {
                        "note": "Claim 1 — linear layers collapse (any depth, by induction: still one affine map):"
                    },
                    {
                        "tex": "f(x) = W_2(W_1x+b_1)+b_2 = (W_2W_1)\\,x + (W_2b_1+b_2) = W'x + b' \\;\\blacksquare"
                    },
                    {
                        "note": "Claim 2 — XOR is not linearly separable. Suppose w₁x₁ + w₂x₂ + b > 0 exactly on {(0,1), (1,0)} and ≤ 0 on {(0,0), (1,1)}:"
                    },
                    {
                        "tex": "\\begin{aligned} (0,1)\\!: w_2+b>0, \\quad (1,0)\\!: w_1+b>0 \\;&\\Longrightarrow\\; w_1+w_2+2b>0 \\\\ (0,0)\\!: b\\le 0, \\quad (1,1)\\!: w_1+w_2+b\\le 0 \\;&\\Longrightarrow\\; w_1+w_2+2b\\le 0 \\end{aligned}"
                    },
                    {
                        "note": "Contradiction. ∎"
                    },
                    {
                        "note": "XOR with two ReLU units — gives 0, 1, 1, 0 on the four inputs (check each):"
                    },
                    {
                        "tex": "h_1 = \\mathrm{ReLU}(x_1+x_2-1), \\quad h_2 = \\mathrm{ReLU}(x_1+x_2), \\quad \\text{output} = h_2 - 2h_1 \\;\\blacksquare"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Each ReLU unit draws one hinge — a line where its behavior switches from 'off' to 'on.' A hidden layer of such units folds the input space along many hinges, and the next layer combines folded pieces. Linear models can only slice space with one flat cut; folding is what lets networks carve XOR-like regions.",
                    "The collapse proof explains a design rule you will use constantly in PyTorch: there is no point stacking nn.Linear layers without activations between them.",
                    "Shape bookkeeping is the practical skill: a batch X of shape (B, d) through W₁ᵀ of shape (d, h) gives (B, h). Most real bugs in contest code are shape bugs, and tracing one forward pass by hand per architecture is the cheapest insurance."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A forward pass in NumPy with the XOR construction from the proof — no training needed, the weights come from the derivation.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def relu(z):",
                        "    return np.maximum(0.0, z)",
                        "",
                        "# Weights straight from the XOR construction in Theory:",
                        "W1 = np.array([[1.0, 1.0],    # unit 1: x₁ + x₂ − 1",
                        "               [1.0, 1.0]])   # unit 2: x₁ + x₂",
                        "b1 = np.array([-1.0, 0.0])",
                        "W2 = np.array([[-2.0, 1.0]])  # output = −2h₁ + h₂",
                        "b2 = np.array([0.0])",
                        "",
                        "def forward(X):",
                        "    z1 = X @ W1.T + b1        # (B,2) @ (2,2) → (B,2)",
                        "    a1 = relu(z1)",
                        "    z2 = a1 @ W2.T + b2       # (B,2) @ (2,1) → (B,1)",
                        "    return z2.ravel()",
                        "",
                        "X = np.array([[0,0],[0,1],[1,0],[1,1]], dtype=float)",
                        "print(forward(X))            # [0. 1. 1. 0.]  — XOR, exactly",
                        "",
                        "# Parameter count: (2·2 + 2) + (2·1 + 1) = 9",
                        "print(sum(w.size for w in (W1, b1, W2, b2)))"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The same architecture in PyTorch, this time trained from random initialization — the canonical loop you will reuse everywhere.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "torch.manual_seed(0)",
                        "X = torch.tensor([[0.,0.],[0.,1.],[1.,0.],[1.,1.]])",
                        "y = torch.tensor([[0.],[1.],[1.],[0.]])",
                        "",
                        "model = nn.Sequential(",
                        "    nn.Linear(2, 8), nn.ReLU(),      # hidden layer: folds the plane",
                        "    nn.Linear(8, 1),                  # output logit",
                        ")",
                        "opt = torch.optim.Adam(model.parameters(), lr=0.05)",
                        "loss_fn = nn.BCEWithLogitsLoss()      # sigmoid + cross-entropy, stable",
                        "",
                        "for step in range(2000):",
                        "    opt.zero_grad()",
                        "    loss = loss_fn(model(X), y)",
                        "    loss.backward()",
                        "    opt.step()",
                        "",
                        "print(torch.sigmoid(model(X)).round().T)   # [[0., 1., 1., 0.]]"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Trace the hand-built XOR network on input (1, 0), keeping every shape explicit.",
                "steps": [
                    "z⁽¹⁾ = W₁x + b₁ = (1·1 + 1·0 − 1, 1·1 + 1·0 + 0) = (0, 1). Shapes: (2×2)(2,) + (2,) → (2,).",
                    "a⁽¹⁾ = ReLU(0, 1) = (0, 1).",
                    "z⁽²⁾ = W₂a⁽¹⁾ + b₂ = −2·0 + 1·1 + 0 = 1.",
                    "Output 1 = XOR(1, 0). ✓",
                    "Repeat for (1, 1): z⁽¹⁾ = (1, 2), a⁽¹⁾ = (1, 2), output = −2 + 2 = 0. ✓ The hinge at x₁+x₂ = 1 is doing the fold that no linear model could."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Past papers ask for forward-pass arithmetic, parameter counts, and 'why nonlinearity' arguments — all three are rehearsed above.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: MLP forward-pass and counting sub-parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems from perceptron behavior up to graph-structured nets. Each opens in the code editor.",
                "problems": [
                    "neural-networks-implementation-task",
                    "backprop-mlp-implementation-task",
                    "graph-neural-networks-implementation-task"
                ]
            }
        ]
    },
    "calculus-optimization": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "This module is the training half of machine learning: gradient descent and its variants — SGD, momentum, Adam. The centerpiece is an exact convergence analysis on quadratic losses, which explains learning-rate divergence, why ill-conditioned problems are slow, and what momentum and Adam actually fix.",
                    "It builds on calculus and matrix calculus from Round 1 and is assumed by everything that trains: backprop, CNNs, transformers, generative models."
                ],
                "keyIdeas": [
                    "GD: w ← w − η∇L(w)",
                    "On quadratics, GD converges iff η < 2/λ_max",
                    "The condition number λ_max/λ_min sets the speed limit",
                    "SGD trades exact gradients for cheap noisy ones",
                    "Momentum smooths the path; Adam adapts per-coordinate step sizes"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "The analysis uses eigenvalues and the least-squares gradient.",
                "links": [
                    { "label": "Matrix Calculus", "module": "matrix-calculus" },
                    { "label": "Linear Regression", "module": "linear-regression" },
                    { "label": "Linear Transformations and Eigenvalues", "module": "linear-transformations-eigen" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Model problem. Take L(w) = ½wᵀAw with A symmetric positive definite (every least-squares loss looks like this near its minimum, with A = XᵀX). The gradient is ∇L = Aw and the minimizer is w* = 0, so the error is just w itself.",
                    "The derivation below shows GD multiplies the error by (I − ηA) each step. Diagonalizing A decouples this into scalar recurrences — one per eigen-direction — giving the exact convergence condition and the optimal learning rate.",
                    "Update rules for the variants. SGD replaces ∇L with a minibatch estimate (unbiased, noisy). Momentum: v ← βv + ∇L, w ← w − ηv, accumulating a moving average of gradients. Adam keeps per-coordinate averages of gradients (m) and squared gradients (v) and steps w ← w − η·m̂/(√v̂ + ε) — effectively a per-coordinate learning rate 1/√v̂ that shrinks where gradients are consistently large."
                ],
                "math": [
                    {
                        "note": "Gradient descent on L(w) = ½wᵀAw with A = QΛQᵀ symmetric positive-definite:"
                    },
                    {
                        "tex": "w_{t+1} = w_t - \\eta A w_t = (I - \\eta A)\\,w_t"
                    },
                    {
                        "note": "Change coordinates u = Qᵀw (the eigenbasis) — the dynamics decouple into scalars:"
                    },
                    {
                        "tex": "u_{t+1} = (I-\\eta\\Lambda)\\,u_t \\;\\Longrightarrow\\; u_{i,t} = (1-\\eta\\lambda_i)^{t}\\,u_{i,0}"
                    },
                    {
                        "tex": "\\text{convergence} \\iff |1-\\eta\\lambda_i| < 1 \\;\\;\\forall i \\iff 0 < \\eta < \\frac{2}{\\lambda_{\\max}} \\;\\blacksquare"
                    },
                    {
                        "note": "Speed: the slowest mode is max{|1 − ηλ_min|, |1 − ηλ_max|}. Minimize over η by balancing the two:"
                    },
                    {
                        "tex": "1 - \\eta\\lambda_{\\min} = \\eta\\lambda_{\\max} - 1 \\;\\Longrightarrow\\; \\eta^* = \\frac{2}{\\lambda_{\\min}+\\lambda_{\\max}}, \\qquad \\text{rate} = \\frac{\\kappa-1}{\\kappa+1}, \\quad \\kappa = \\frac{\\lambda_{\\max}}{\\lambda_{\\min}} \\;\\blacksquare"
                    },
                    {
                        "note": "κ ≈ 1: rate near 0 (fast). κ large: rate near 1 (crawling). Ill-conditioning, not dimension, is what makes gradient descent slow."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Picture the loss as a valley. If it is a round bowl (κ = 1), the gradient points at the minimum and one well-sized step lands there. If it is a long narrow ravine (κ large), the gradient points mostly across the ravine, not along it: safe steps must be small enough not to overshoot the steep walls, so progress down the gentle floor is glacial. The derivation turns this picture into the exact number (κ−1)/(κ+1).",
                    "Momentum helps because across-the-ravine components alternate sign and cancel in the running average, while along-the-floor components accumulate — the ball rolls through the zigzag. Adam goes further and simply gives each coordinate its own step size, which is why it is the default when features or gradients have wildly different scales.",
                    "SGD's noise is not merely tolerated: minibatch gradients are unbiased, cost 1/B of the data, and in practice the noise even helps escape flat saddle regions. Batch size trades gradient quality for steps per second."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "GD, momentum, and Adam implemented in NumPy on an ill-conditioned quadratic (κ = 100), so the differences are visible in ten lines of output.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "A = np.diag([1.0, 100.0])          # eigenvalues 1 and 100: κ = 100",
                        "def L(w):  return 0.5 * w @ A @ w",
                        "def gradL(w): return A @ w",
                        "",
                        "def gd(w, eta=0.0198, T=300):       # η just under 2/λ_max = 0.02",
                        "    for _ in range(T): w = w - eta * gradL(w)",
                        "    return w",
                        "",
                        "def momentum(w, eta=0.0198, beta=0.9, T=300):",
                        "    v = np.zeros_like(w)",
                        "    for _ in range(T):",
                        "        v = beta * v + gradL(w)     # running average of gradients",
                        "        w = w - eta * v",
                        "    return w",
                        "",
                        "def adam(w, eta=0.5, b1=0.9, b2=0.999, eps=1e-8, T=300):",
                        "    m = np.zeros_like(w); v = np.zeros_like(w)",
                        "    for t in range(1, T + 1):",
                        "        g = gradL(w)",
                        "        m = b1 * m + (1 - b1) * g          # 1st moment",
                        "        v = b2 * v + (1 - b2) * g * g      # 2nd moment (per-coordinate)",
                        "        mh, vh = m / (1 - b1**t), v / (1 - b2**t)   # bias correction",
                        "        w = w - eta * mh / (np.sqrt(vh) + eps)",
                        "    return w",
                        "",
                        "w0 = np.array([1.0, 1.0])",
                        "for name, fn in [('gd', gd), ('momentum', momentum), ('adam', adam)]:",
                        "    print(name, L(fn(w0.copy())))     # adam ≪ momentum < gd on this κ"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "In PyTorch the optimizers are one-line swaps; the loop is identical.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "",
                        "A = torch.diag(torch.tensor([1.0, 100.0]))",
                        "",
                        "def run(opt_ctor, T=300):",
                        "    w = torch.tensor([1.0, 1.0], requires_grad=True)",
                        "    opt = opt_ctor([w])",
                        "    for _ in range(T):",
                        "        opt.zero_grad()",
                        "        loss = 0.5 * w @ A @ w",
                        "        loss.backward()",
                        "        opt.step()",
                        "    return (0.5 * w @ A @ w).item()",
                        "",
                        "print(run(lambda p: torch.optim.SGD(p, lr=0.0198)))",
                        "print(run(lambda p: torch.optim.SGD(p, lr=0.0198, momentum=0.9)))",
                        "print(run(lambda p: torch.optim.Adam(p, lr=0.5)))"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Predict divergence before running anything: L(w) = ½wᵀAw with eigenvalues 1 and 100.",
                "steps": [
                    "Stability bound: η < 2/λ_max = 0.02. Optimal η* = 2/101 ≈ 0.0198.",
                    "At η = 0.021: the fast mode's factor is 1 − 0.021·100 = −1.1, |−1.1| > 1 → oscillating divergence along that axis, no matter how small the loss looks at first.",
                    "At η* the two extreme factors balance: 1 − 0.0198·1 ≈ 0.980 and 0.0198·100 − 1 ≈ 0.980; rate = (κ−1)/(κ+1) = 99/101 ≈ 0.980.",
                    "Steps to shrink the error by 10⁶: solve 0.980ᵗ = 10⁻⁶ → t ≈ log(10⁻⁶)/log(0.980) ≈ 683 steps.",
                    "With κ = 4 instead: rate 3/5 = 0.6, t ≈ 27 steps. Conditioning, not dimension, is the whole story — exactly what the derivation promised."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Learning-rate reasoning ('why did this diverge?') is a recurring past-paper theme; be ready to answer with 2/λ_max rather than vibes.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium–Hard: optimizer behavior and tuning parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on descent loops, schedules, and optimizer comparisons. Each opens in the code editor.",
                "problems": [
                    "calculus-optimization-implementation-task",
                    "advanced-optimization-implementation-task",
                    "model-training-implementation-task"
                ]
            }
        ]
    },
    "model-evaluation": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Evaluation is how you prove a model works — and USAAIO grades the proof, not the model. This module covers train/validation/test discipline, cross-validation, the classification metric family (precision, recall, F1, ROC-AUC), and the bias-variance decomposition, derived in full.",
                    "It sits at the start of Round 2 because every later module quietly depends on it: any reported number that leaked test information is worth zero, in contests and in practice."
                ],
                "keyIdeas": [
                    "Test data is spent the moment it influences any decision",
                    "Cross-validation reuses training data honestly",
                    "Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1 = harmonic mean",
                    "ROC-AUC = P(random positive scores above random negative)",
                    "Expected error = noise + bias² + variance"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "The decomposition is an exercise in expectations; the metrics need only counting.",
                "links": [
                    { "label": "Probability and Statistics", "module": "probability-statistics" },
                    { "label": "Linear Regression", "module": "linear-regression" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Bias-variance decomposition. Let data come from y = f(x) + ε with E[ε] = 0, Var(ε) = σ², and let f̂ be a model trained on a random training set (so f̂(x) is itself random). The derivation below splits expected squared error at a point x into three named parts: irreducible noise σ², squared bias (systematic miss), and variance (sensitivity to which training set you happened to draw).",
                    "Classification metrics from the confusion matrix (TP, FP, FN, TN): precision P = TP/(TP+FP) — of the flagged, how many were right; recall R = TP/(TP+FN) — of the actual positives, how many were found; F1 = 2PR/(P+R), the harmonic mean, which is small if either is small. Accuracy misleads whenever classes are imbalanced: predicting 'negative' always on a 1%-positive dataset scores 99%.",
                    "ROC-AUC has an exact probabilistic meaning: it equals the probability that a uniformly random positive example receives a higher score than a uniformly random negative one — a ranking statement, independent of any threshold."
                ],
                "math": [
                    {
                        "note": "Bias–variance decomposition at a fixed point x. Write f = f(x), f̂ = f̂(x), and m = E[f̂] (expectation over training sets):"
                    },
                    {
                        "tex": "\\mathbb{E}\\big[(y-\\hat f)^2\\big] = \\mathbb{E}\\big[(f+\\varepsilon-\\hat f)^2\\big] = \\mathbb{E}[\\varepsilon^2] + \\mathbb{E}\\big[(f-\\hat f)^2\\big] \\qquad \\text{(cross term is 0: } \\varepsilon \\perp \\hat f\\text{)}"
                    },
                    {
                        "note": "Add and subtract m inside the second term:"
                    },
                    {
                        "tex": "\\begin{aligned} \\mathbb{E}\\big[(f-\\hat f)^2\\big] &= \\mathbb{E}\\big[(f-m+m-\\hat f)^2\\big] \\\\ &= (f-m)^2 + \\mathbb{E}\\big[(m-\\hat f)^2\\big] + 2(f-m)\\,\\underbrace{\\mathbb{E}[m-\\hat f]}_{=\\,0} \\\\ &= (f-m)^2 + \\mathbb{E}\\big[(\\hat f-m)^2\\big] \\end{aligned}"
                    },
                    {
                        "tex": "\\mathbb{E}\\big[(y-\\hat f)^2\\big] = \\underbrace{\\sigma^2}_{\\text{noise}} + \\underbrace{(f-m)^2}_{\\text{bias}^2} + \\underbrace{\\mathbb{E}\\big[(\\hat f-m)^2\\big]}_{\\text{variance}} \\;\\blacksquare"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The decomposition names the two ways a model family can fail. Bias: even the average model over all training sets misses the truth (too simple — a line fit to a curve). Variance: individual models scatter widely around their own average (too flexible — a depth-20 tree memorizing noise). The σ² floor is the part no model can fix. Underfitting is a bias problem, overfitting a variance problem, and most modeling decisions — k in kNN, tree depth, regularization strength — are sliders on this trade-off.",
                    "The metric family answers different questions, and contests exploit students who conflate them: a spam filter cares about precision (do not flag real mail), a cancer screen about recall (do not miss a case). F1's harmonic mean punishes lopsidedness — 0.99 precision with 0.02 recall gives F1 ≈ 0.04, not 0.5.",
                    "Leakage is the silent killer: scaling fit on all data before splitting, tuning on the test set, deduplicating after splitting. The rule that catches all of them — nothing computed from the test set may influence any choice."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Metrics from raw counts and k-fold cross-validation in NumPy — no sklearn until the next section.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def confusion(y_true, y_pred):",
                        "    tp = int(((y_pred == 1) & (y_true == 1)).sum())",
                        "    fp = int(((y_pred == 1) & (y_true == 0)).sum())",
                        "    fn = int(((y_pred == 0) & (y_true == 1)).sum())",
                        "    tn = int(((y_pred == 0) & (y_true == 0)).sum())",
                        "    return tp, fp, fn, tn",
                        "",
                        "def prf1(y_true, y_pred):",
                        "    tp, fp, fn, tn = confusion(y_true, y_pred)",
                        "    precision = tp / (tp + fp) if tp + fp else 0.0",
                        "    recall = tp / (tp + fn) if tp + fn else 0.0",
                        "    f1 = (2 * precision * recall / (precision + recall)",
                        "          if precision + recall else 0.0)",
                        "    return precision, recall, f1",
                        "",
                        "def auc(y_true, scores):",
                        "    # AUC = P(score⁺ > score⁻): count concordant positive/negative pairs",
                        "    pos, neg = scores[y_true == 1], scores[y_true == 0]",
                        "    greater = (pos[:, None] > neg[None, :]).sum()",
                        "    ties = (pos[:, None] == neg[None, :]).sum()",
                        "    return (greater + 0.5 * ties) / (len(pos) * len(neg))",
                        "",
                        "def kfold_indices(n, k, seed=0):",
                        "    idx = np.random.default_rng(seed).permutation(n)",
                        "    return np.array_split(idx, k)   # each chunk is one validation fold"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The sklearn idiom — including the Pipeline pattern that makes leakage structurally impossible: the scaler is re-fit inside every fold automatically.",
                "code": {
                    "language": "python",
                    "lines": [
                        "from sklearn.datasets import load_breast_cancer",
                        "from sklearn.model_selection import train_test_split, cross_val_score",
                        "from sklearn.pipeline import make_pipeline",
                        "from sklearn.preprocessing import StandardScaler",
                        "from sklearn.linear_model import LogisticRegression",
                        "from sklearn.metrics import classification_report, roc_auc_score",
                        "",
                        "X, y = load_breast_cancer(return_X_y=True)",
                        "X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2,",
                        "                                          stratify=y, random_state=0)",
                        "",
                        "pipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=5000))",
                        "print(cross_val_score(pipe, X_tr, y_tr, cv=5, scoring='f1').mean())",
                        "",
                        "pipe.fit(X_tr, y_tr)                      # final fit on all training data",
                        "proba = pipe.predict_proba(X_te)[:, 1]    # test set touched exactly once",
                        "print(roc_auc_score(y_te, proba))",
                        "print(classification_report(y_te, proba > 0.5))"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "A fraud model flags 200 of 10,000 transactions; 150 flags are true fraud. In total 300 transactions are fraudulent.",
                "steps": [
                    "Confusion counts: TP = 150, FP = 50, FN = 150, TN = 9,650.",
                    "Precision = 150/200 = 0.75 — three of four alarms are real.",
                    "Recall = 150/300 = 0.50 — half the fraud slips through.",
                    "F1 = 2·0.75·0.5/(0.75+0.5) = 0.60.",
                    "Accuracy = (150+9,650)/10,000 = 98.0% — yet the all-negative baseline scores 97.0%. Accuracy moved 1 point while the model found half of all fraud: on imbalanced data, report precision/recall/F1, and say which one the application actually needs."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Past papers award explicit points for split hygiene and metric choice justification — practice writing those two sentences.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: metric computation and validation-design parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on metrics, validation design, and model comparison. Each opens in the code editor.",
                "problems": [
                    "model-evaluation-implementation-task",
                    "sklearn-workflow-implementation-task",
                    "classic-models-implementation-task",
                    "statistical-learning-implementation-task"
                ]
            }
        ]
    },
    "dimensionality-reduction": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "PCA finds the orthogonal directions along which centered data varies most, and keeps the top few. It is the syllabus's flagship unsupervised method: a pure linear-algebra derivation (Lagrange multipliers → eigenproblem), an exact connection to the SVD, and immediate practical use — compression, visualization, denoising, and preprocessing for kNN.",
                    "It builds directly on eigenvalues from Round 1 and is the reference point for autoencoders later: a linear autoencoder learns exactly this subspace."
                ],
                "keyIdeas": [
                    "Center first: PCA is about variance, and variance is about deviations from the mean",
                    "Top principal component solves max ‖w‖=1 of wᵀSw",
                    "Solution: eigenvectors of the covariance matrix S",
                    "SVD of centered X gives the same answer with better numerics",
                    "Explained-variance ratios tell you how many components to keep"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "The derivation is an eigenproblem plus a variance computation.",
                "links": [
                    { "label": "Linear Transformations and Eigenvalues", "module": "linear-transformations-eigen" },
                    { "label": "Probability and Statistics", "module": "probability-statistics" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Setup. Center the data: X ∈ ℝ^{n×d} with column means subtracted. The sample covariance is S = XᵀX/(n−1). Projecting onto a unit vector w gives scores Xw with variance wᵀSw — the quantity PCA maximizes.",
                    "The derivation below solves max wᵀSw subject to ‖w‖² = 1 with a Lagrange multiplier and lands on Sw = λw: principal components are eigenvectors of S, and the achieved variance is the eigenvalue itself. Subsequent components maximize variance subject to orthogonality with earlier ones, giving the remaining eigenvectors in eigenvalue order.",
                    "SVD connection. Write the centered matrix as X = UΣVᵀ. Then S = XᵀX/(n−1) = VΣ²Vᵀ/(n−1): the right singular vectors V are the principal directions and λᵢ = σᵢ²/(n−1). Computing PCA via SVD of X avoids ever forming XᵀX, which squares the condition number — this is why every serious library does it this way."
                ],
                "math": [
                    {
                        "note": "PCA as constrained maximization:"
                    },
                    {
                        "tex": "\\max_{w}\\; w^{\\top}Sw \\quad \\text{subject to} \\quad w^{\\top}w = 1"
                    },
                    {
                        "tex": "\\mathcal{L}(w,\\lambda) = w^{\\top}Sw - \\lambda(w^{\\top}w-1), \\qquad \\nabla_w\\mathcal{L} = 2Sw - 2\\lambda w = 0 \\;\\Longrightarrow\\; Sw = \\lambda w"
                    },
                    {
                        "note": "— an eigenproblem. Which eigenvector? The objective at a solution equals the eigenvalue, so pick the largest:"
                    },
                    {
                        "tex": "w^{\\top}Sw = w^{\\top}(\\lambda w) = \\lambda\\lVert w\\rVert^2 = \\lambda \\;\\blacksquare"
                    },
                    {
                        "note": "SVD route (centered X):"
                    },
                    {
                        "tex": "X = U\\Sigma V^{\\top} \\;\\Longrightarrow\\; S = \\frac{X^{\\top}X}{n-1} = V\\,\\frac{\\Sigma^2}{n-1}\\,V^{\\top} \\;\\Longrightarrow\\; \\text{directions} = \\text{columns of } V, \\quad \\lambda_i = \\frac{\\sigma_i^2}{n-1} \\;\\blacksquare"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Imagine shining a flashlight on a 3D cloud of points and looking at its 2D shadow. PCA chooses the angle that keeps the shadow as spread out as possible — the least information-destroying flattening. The eigenvalues tell you exactly how much spread each additional axis preserves, so 'how many components?' becomes a question you can answer with a cumulative sum instead of a guess.",
                    "The Lagrange derivation demystifies why eigenvectors appear: at a constrained maximum, the gradient of the objective must be parallel to the gradient of the constraint — Sw ∥ w — and 'S doesn't rotate w' is the definition of an eigenvector.",
                    "PCA's limits follow from its definition: it only sees variance, so it is blind to nonlinear structure (a spiral) and to labels (the discriminative direction may be a low-variance one). Those gaps are what autoencoders and supervised methods address."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "PCA via SVD in NumPy — center, decompose, project, reconstruct — with the eigen-route check alongside.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def pca_fit(X, k):",
                        "    mu = X.mean(axis=0)",
                        "    Xc = X - mu                          # center: PCA is about deviations",
                        "    U, s, Vt = np.linalg.svd(Xc, full_matrices=False)",
                        "    components = Vt[:k]                  # top-k right singular vectors",
                        "    explained = s**2 / (len(X) - 1)      # λᵢ = σᵢ²/(n−1), from Theory",
                        "    return mu, components, explained[:k] / explained.sum()",
                        "",
                        "def pca_transform(X, mu, components):",
                        "    return (X - mu) @ components.T       # scores: coordinates in the subspace",
                        "",
                        "def pca_reconstruct(Z, mu, components):",
                        "    return Z @ components + mu           # back to original space",
                        "",
                        "rng = np.random.default_rng(0)",
                        "# 200 points near a plane in ℝ⁵ (2 strong directions + noise)",
                        "Z = rng.normal(size=(200, 2)) @ rng.normal(size=(2, 5)) * 3",
                        "X = Z + 0.1 * rng.normal(size=(200, 5))",
                        "",
                        "mu, comps, ratio = pca_fit(X, k=2)",
                        "print(ratio)                              # ≈ [0.6+, 0.3+]: 2 comps ≈ all variance",
                        "Xhat = pca_reconstruct(pca_transform(X, mu, comps), mu, comps)",
                        "print(np.mean((X - Xhat) ** 2))           # tiny reconstruction error",
                        "",
                        "# check against the eigen-route: S vₖ = λₖ vₖ",
                        "S = np.cov(X, rowvar=False)",
                        "lam, V = np.linalg.eigh(S)",
                        "print(np.allclose(np.abs(V[:, -1]), np.abs(comps[0]), atol=1e-6))"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The sklearn idiom, including the scree data used to pick k.",
                "code": {
                    "language": "python",
                    "lines": [
                        "from sklearn.decomposition import PCA",
                        "from sklearn.preprocessing import StandardScaler",
                        "from sklearn.pipeline import make_pipeline",
                        "from sklearn.datasets import load_digits",
                        "",
                        "X, y = load_digits(return_X_y=True)      # 64-dimensional images",
                        "",
                        "pca = PCA(n_components=0.95)              # keep 95% of the variance",
                        "Z = pca.fit_transform(X)",
                        "print(X.shape, '->', Z.shape)              # 64 → ~29 dims",
                        "print(pca.explained_variance_ratio_[:5])",
                        "",
                        "# as preprocessing inside a pipeline:",
                        "pipe = make_pipeline(StandardScaler(), PCA(n_components=20))",
                        "Z20 = pipe.fit_transform(X)"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "PCA on four 2-D points: (2,0), (−2,0), (1,1), (−1,−1) — already centered (means are 0).",
                "steps": [
                    "Covariance: S = XᵀX/3. Sums: Σx² = 4+4+1+1 = 10, Σy² = 0+0+1+1 = 2, Σxy = 0+0+1+1 = 2. So S = [[10/3, 2/3], [2/3, 2/3]].",
                    "Characteristic polynomial: (10/3−λ)(2/3−λ) − 4/9 = λ² − 4λ + 16/9 = 0.",
                    "Roots: λ = 2 ± √(20)/3... compute: λ = (4 ± √(16 − 64/9))/2 = 2 ± (4/3)√5/2 ≈ 3.49 and 0.51.",
                    "Top eigenvector: solve (S − λ₁I)w = 0 → w ∝ (1, (λ₁ − 10/3)/(2/3)·(−1))… numerically w₁ ≈ (0.974, 0.227): nearly the x-axis, tilted toward the diagonal points.",
                    "Explained variance of PC1: 3.49/(3.49+0.51) ≈ 87% — one axis carries most of this cloud, which matches the picture of points stretched along x."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Past problems phrase PCA as 'reduce then classify' pipelines or as by-hand covariance eigenproblems — both are rehearsed above.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium–Hard: PCA and SVD parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on projections, SVD, and variance bookkeeping. Each opens in the code editor.",
                "problems": [
                    "dimensionality-reduction-implementation-task",
                    "advanced-linear-algebra-implementation-task",
                    "linear-transformations-eigen-implementation-task"
                ]
            }
        ]
    },
    "clustering": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "k-means partitions data into k groups by alternating two steps: assign each point to its nearest centroid, then move each centroid to the mean of its points. Both steps provably decrease the same objective, which is why the algorithm always converges — and why it can converge to the wrong answer.",
                    "In the unsupervised chapter it is the workhorse: fast, simple, and the standard first look at unlabeled contest data. Its distance computations and 'mean minimizes squared distance' lemma reuse Round 1 machinery directly."
                ],
                "keyIdeas": [
                    "Objective: J = Σᵢ ‖xᵢ − μ_{c(i)}‖² (distortion / inertia)",
                    "Assignment step: nearest centroid minimizes J over assignments",
                    "Update step: the mean minimizes J over centroid positions",
                    "J decreases every iteration ⟹ convergence (to a local optimum)",
                    "Run multiple seeds; pick k with elbow or silhouette"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Distances and means; the neighbor logic mirrors kNN.",
                "links": [
                    { "label": "Vectors, Matrices, and Norms", "module": "vectors-matrices" },
                    { "label": "k-Nearest Neighbors", "module": "knn" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Objective. With assignments c(i) ∈ {1..k} and centroids μ₁..μ_k, minimize J = Σᵢ ‖xᵢ − μ_{c(i)}‖². Lloyd's algorithm alternates: (A) fix centroids, choose assignments; (B) fix assignments, choose centroids.",
                    "The derivation proves each step can only lower J. Step A is immediate: pointwise, assigning each xᵢ to its nearest centroid minimizes its term. Step B needs the lemma that the mean is the unique minimizer of summed squared distances — one gradient computation.",
                    "Convergence follows: J is bounded below by 0, decreases (weakly) each iteration, and there are finitely many partitions of n points into k groups, so the algorithm must reach a fixed point. Nothing guarantees it is the global minimum — hence random restarts and k-means++ seeding, which chooses initial centroids far apart in expectation."
                ],
                "math": [
                    {
                        "note": "Lemma (update step): for a fixed group G, the centroid minimizing total squared distance is the mean:"
                    },
                    {
                        "tex": "f(\\mu) = \\sum_{x\\in G}\\lVert x-\\mu\\rVert^2, \\qquad \\nabla_{\\mu} f = \\sum_{x\\in G} 2(\\mu - x) = 2\\Big(|G|\\,\\mu - \\sum_{x\\in G}x\\Big)"
                    },
                    {
                        "tex": "\\nabla_{\\mu} f = 0 \\;\\Longrightarrow\\; \\mu^* = \\frac{1}{|G|}\\sum_{x\\in G}x \\qquad (\\nabla^2 f = 2|G|\\,I \\succ 0\\text{: unique minimum}) \\;\\blacksquare"
                    },
                    {
                        "note": "Monotone descent — step A (nearest centroid, per point) and step B (the lemma, per cluster) each never increase J:"
                    },
                    {
                        "tex": "J(c,\\mu) \\xrightarrow{\\;A\\;} J(c',\\mu) \\le J(c,\\mu), \\qquad J(c',\\mu) \\xrightarrow{\\;B\\;} J(c',\\mu') \\le J(c',\\mu)"
                    },
                    {
                        "note": "J ≥ 0 and there are finitely many assignments, so Lloyd's algorithm terminates at a local optimum of J. ∎"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "k-means is coordinate descent on one number, J: freeze one set of variables, optimize the other exactly, swap. Each half-step is greedy and exact, which makes the descent proof almost free — and explains the failure mode too: greedy exact steps cannot jump out of a basin, so a bad start (two centroids splitting one true cluster) stays bad. Restarts are not a hack; they are the algorithm's missing global search.",
                    "The objective's shape also defines the bias: squared Euclidean distance to a mean describes round, similarly-sized blobs. Elongated, nested, or crescent clusters violate the assumption and k-means will cheerfully carve them wrong. Recognizing 'this data is not blobs' is worth as much as running the algorithm.",
                    "Choosing k: inertia always falls as k grows (more centroids can only help), so look for the elbow where marginal improvement collapses, or use silhouette, which asks each point whether it is closer to its own cluster than to the next best."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Lloyd's algorithm in NumPy with an assertion that J never increases — the proof, executed.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def kmeans(X, k, iters=100, seed=0):",
                        "    rng = np.random.default_rng(seed)",
                        "    mu = X[rng.choice(len(X), k, replace=False)]   # random init",
                        "    J_prev = np.inf",
                        "    for _ in range(iters):",
                        "        # Step A: assign to nearest centroid  (D² identity again)",
                        "        d2 = ((X[:, None, :] - mu[None, :, :]) ** 2).sum(-1)",
                        "        c = d2.argmin(axis=1)",
                        "        # Step B: centroids ← cluster means   (the lemma)",
                        "        mu = np.array([X[c == j].mean(axis=0) if (c == j).any()",
                        "                       else mu[j] for j in range(k)])",
                        "        J = ((X - mu[c]) ** 2).sum()",
                        "        assert J <= J_prev + 1e-9      # monotone descent, as proved",
                        "        if np.isclose(J, J_prev):",
                        "            break",
                        "        J_prev = J",
                        "    return c, mu, J",
                        "",
                        "rng = np.random.default_rng(1)",
                        "X = np.vstack([rng.normal(m, 0.5, size=(100, 2))",
                        "               for m in ([0, 0], [4, 0], [2, 3])])",
                        "",
                        "best = min((kmeans(X, 3, seed=s) for s in range(10)),",
                        "           key=lambda r: r[2])            # restarts: pick lowest J",
                        "print(best[1].round(2))                    # ≈ the three true centers"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "sklearn's KMeans does k-means++ seeding and restarts for you; silhouette helps choose k.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "from sklearn.cluster import KMeans",
                        "from sklearn.metrics import silhouette_score",
                        "",
                        "rng = np.random.default_rng(1)",
                        "X = np.vstack([rng.normal(m, 0.5, size=(100, 2))",
                        "               for m in ([0, 0], [4, 0], [2, 3])])",
                        "",
                        "for k in (2, 3, 4, 5):",
                        "    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)",
                        "    print(k, round(km.inertia_, 1),                 # J: always falls with k",
                        "          round(silhouette_score(X, km.labels_), 3)) # peaks at the true k=3"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "One full Lloyd iteration by hand on 1-D data {1, 2, 3, 10, 11, 12} with k = 2, deliberately bad start μ = (1, 2).",
                "steps": [
                    "Assign: |x−1| vs |x−2| → cluster 1 gets {1}; cluster 2 gets {2, 3, 10, 11, 12}.",
                    "Update: μ₁ = 1; μ₂ = (2+3+10+11+12)/5 = 7.6. J = 0 + (5.6² + 4.6² + 2.4² + 3.4² + 4.4²) = 0+31.36+21.16+5.76+11.56+19.36 = 89.2.",
                    "Assign again: split point (1+7.6)/2 = 4.3 → {1, 2, 3} and {10, 11, 12}.",
                    "Update: μ = (2, 11). J = (1+0+1) + (1+0+1) = 4. Descent 89.2 → 4, as the proof guarantees.",
                    "Assign once more: nothing moves — converged, and this time to the global optimum. With start μ = (10, 11) instead, it converges to a worse local optimum: restarts exist for a reason."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Cluster questions on past papers reward the convergence argument and an honest 'when would this fail' sentence as much as the code.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: clustering and unsupervised-analysis parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on clustering and unlabeled-data analysis. Each opens in the code editor.",
                "problems": [
                    "clustering-implementation-task",
                    "unsupervised-implementation-task",
                    "knn-implementation-task"
                ]
            }
        ]
    },
    "autoencoders-representation": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "An autoencoder learns to compress: an encoder maps input x to a low-dimensional code z, a decoder maps z back to a reconstruction x̂, and training minimizes ‖x − x̂‖². The bottleneck forces the network to keep only what matters — a learned, potentially nonlinear generalization of PCA.",
                    "This module connects the unsupervised chapter to deep learning: the exact theorem that a linear autoencoder recovers the PCA subspace, and the practical craft of training nonlinear ones in PyTorch. It is also the conceptual parent of the VAE in the generative-models module."
                ],
                "keyIdeas": [
                    "Encoder f: x → z (dim(z) ≪ dim(x)); decoder g: z → x̂",
                    "Loss: reconstruction error ‖x − g(f(x))‖²",
                    "Linear encoder/decoder ⟹ optimal solution = PCA subspace",
                    "Nonlinearity lets the code lie on a curved manifold",
                    "The code z is a representation usable for downstream tasks"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "PCA is the baseline this generalizes; PyTorch is the tool used to build it.",
                "links": [
                    { "label": "PCA and SVD", "module": "dimensionality-reduction" },
                    { "label": "Neural Network Fundamentals", "module": "neural-networks" },
                    { "label": "PyTorch and Autograd", "module": "pytorch-basics" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Linear case. Take encoder z = Bx and decoder x̂ = Az with A ∈ ℝ^{d×k}, B ∈ ℝ^{k×d}, on centered data. The objective is min Σᵢ ‖xᵢ − ABxᵢ‖². The matrix AB has rank ≤ k, so the best the autoencoder can do is the best rank-k linear approximation of the data.",
                    "The Eckart–Young theorem says the best rank-k approximation of X (in Frobenius norm) is its truncated SVD, X_k = U_kΣ_kV_kᵀ — and the corresponding projection is onto the span of the top-k principal directions. The derivation below shows the optimal AB is exactly this projector P = V_kV_kᵀ: a linear autoencoder cannot beat PCA, only match it (with the caveat that it finds the subspace, not necessarily the orthogonal basis).",
                    "Nonlinear case. With activations between layers, g(f(·)) can represent projections onto curved manifolds — data like handwritten digits that lives on a bent sheet inside pixel space. No closed form exists; training is gradient descent on reconstruction loss, and everything from the optimization module applies."
                ],
                "math": [
                    {
                        "note": "Optimal linear autoencoder = PCA projector. With rows xᵢᵀ and M = (AB)ᵀ of rank ≤ k:"
                    },
                    {
                        "tex": "\\min_{A,B}\\;\\lVert X - XB^{\\top}A^{\\top}\\rVert_F^2 \\;=\\; \\min_{\\operatorname{rank}(M)\\le k}\\;\\lVert X - XM\\rVert_F^2"
                    },
                    {
                        "note": "XM has rank ≤ k. By Eckart–Young, the closest rank-k matrix to X is X_k = U_kΣ_kV_kᵀ, achieved by the projection M = V_kV_kᵀ:"
                    },
                    {
                        "tex": "X\\,V_kV_k^{\\top} = U\\Sigma V^{\\top}V_kV_k^{\\top} = U_k\\Sigma_kV_k^{\\top} = X_k \\;\\checkmark"
                    },
                    {
                        "note": "So the optimum satisfies AB = V_kV_kᵀ — e.g. B = V_kᵀ (encode) and A = V_k (decode): exactly PCA's project-and-reconstruct. ∎ Consequence: depth without nonlinearity adds nothing here either; an autoencoder must be nonlinear to beat PCA."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The bottleneck is the whole idea: reconstruction through a k-dimensional pipe forces the network to spend its limited code on the directions (or curved coordinates) that explain the most about x. PCA is what this yields when the pipe is straight; a nonlinear autoencoder can bend the pipe to follow the data's manifold.",
                    "The theorem is a compass for practice. If your autoencoder barely beats PCA on reconstruction, its nonlinearity is not earning its keep — the data may be essentially linear, or the model undertrained. Always compute the PCA baseline first; it is five lines and it calibrates everything.",
                    "Representations are the real product: the code z, learned without labels, often makes downstream classifiers better with fewer labels. That idea — pretrain a representation, fine-tune on the task — is the seed of modern self-supervised learning."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A PyTorch autoencoder on digit images, with the PCA baseline computed alongside — the theorem in executable form.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "from sklearn.datasets import load_digits",
                        "",
                        "X = load_digits().data.astype('float32') / 16.0     # (1797, 64) in [0,1]",
                        "X = torch.tensor(X)",
                        "Xc = X - X.mean(0)                                    # center, as in PCA",
                        "",
                        "k = 8",
                        "# --- PCA baseline (best possible for anything linear) ---",
                        "U, S, Vt = torch.linalg.svd(Xc, full_matrices=False)",
                        "Xk = Xc @ Vt[:k].T @ Vt[:k]                            # project + reconstruct",
                        "pca_mse = ((Xc - Xk) ** 2).mean().item()",
                        "",
                        "# --- Nonlinear autoencoder ---",
                        "model = nn.Sequential(",
                        "    nn.Linear(64, 32), nn.ReLU(),",
                        "    nn.Linear(32, k),                 # bottleneck z ∈ ℝ⁸",
                        "    nn.Linear(k, 32), nn.ReLU(),",
                        "    nn.Linear(32, 64),                # reconstruction x̂",
                        ")",
                        "opt = torch.optim.Adam(model.parameters(), lr=1e-3)",
                        "for epoch in range(400):",
                        "    opt.zero_grad()",
                        "    loss = ((model(Xc) - Xc) ** 2).mean()   # ‖x − g(f(x))‖²",
                        "    loss.backward()",
                        "    opt.step()",
                        "",
                        "print('PCA k=8 :', round(pca_mse, 5))",
                        "print('AE  k=8 :', round(loss.item(), 5))   # lower: nonlinearity paying rent"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "There is no AutoEncoder class to import — the PyTorch module pattern IS the library idiom. Structuring it as a class exposes the encoder for downstream use.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch.nn as nn",
                        "",
                        "class AutoEncoder(nn.Module):",
                        "    def __init__(self, d_in=64, k=8):",
                        "        super().__init__()",
                        "        self.encoder = nn.Sequential(",
                        "            nn.Linear(d_in, 32), nn.ReLU(), nn.Linear(32, k))",
                        "        self.decoder = nn.Sequential(",
                        "            nn.Linear(k, 32), nn.ReLU(), nn.Linear(32, d_in))",
                        "",
                        "    def forward(self, x):",
                        "        return self.decoder(self.encoder(x))",
                        "",
                        "# usage:",
                        "# model = AutoEncoder(); loss = nn.functional.mse_loss(model(x), x)",
                        "# z = model.encoder(x)      ← the representation, for clustering/classifiers",
                        "# compare: sklearn.decomposition.PCA(n_components=8) as the linear baseline"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "A tiny linear autoencoder by hand: 2-D data on the line y = x, bottleneck k = 1.",
                "steps": [
                    "Data: (1,1), (2,2), (−1,−1), (−2,−2). Centered already; all points lie along v = (1,1)/√2.",
                    "Covariance S = [[2.5, 2.5],[2.5, 2.5]]; eigenvalues 5 and 0; top eigenvector v = (1,1)/√2.",
                    "Theorem says the optimal encoder is B = vᵀ: z = (x₁+x₂)/√2 — for (2,2), z = 2√2.",
                    "Decoder A = v reconstructs x̂ = zv — for z = 2√2, x̂ = (2, 2). Reconstruction error 0 on every point: the data was exactly rank-1.",
                    "Add a point off the line, (1, −1): its code is z = 0, reconstruction (0,0), error ‖(1,−1)‖² = 2 = the eigenvalue-0 variance. Reconstruction error equals discarded variance — the PCA accounting, via the autoencoder."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Representation-learning questions on past papers usually take the form 'train, extract codes, use them' — practice the full chain.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Hard: representation and reconstruction parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on learned representations. Each opens in the code editor.",
                "problems": [
                    "autoencoders-representation-implementation-task",
                    "contrastive-learning-implementation-task",
                    "dimensionality-reduction-implementation-task"
                ]
            }
        ]
    },
    "attention-mechanisms": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Attention lets each position in a sequence build its output as a weighted average of every position's information, with weights computed from content rather than fixed by architecture. Scaled dot-product attention — softmax(QKᵀ/√d)V — is the single most important formula in the modern half of the syllabus.",
                    "This module derives each piece, including the one students most often assert without proof: why the scaling factor is exactly 1/√d_k. It leads directly into the transformer module."
                ],
                "keyIdeas": [
                    "Q, K, V are linear projections of the input: queries, keys, values",
                    "Scores QKᵀ measure query-key compatibility (dot products!)",
                    "softmax turns scores into a probability distribution per query",
                    "The 1/√d_k scale keeps score variance at 1",
                    "Multi-head = several attentions in parallel subspaces"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Attention is matrix products plus a variance computation plus an MLP context.",
                "links": [
                    { "label": "Matrix Calculus", "module": "matrix-calculus" },
                    { "label": "Probability and Statistics", "module": "probability-statistics" },
                    { "label": "Neural Network Fundamentals", "module": "neural-networks" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definition. Input X ∈ ℝ^{n×d_model}. Project: Q = XW_Q, K = XW_K, V = XW_V with W_Q, W_K ∈ ℝ^{d_model×d_k}. Attention(Q, K, V) = softmax(QKᵀ/√d_k)V, softmax applied row-wise. Row i of the output is Σⱼ αᵢⱼ vⱼ, where αᵢⱼ ∝ exp(qᵢ·kⱼ/√d_k).",
                    "The derivation below is the variance argument for √d_k. If query and key entries are independent with mean 0 and variance 1, a raw dot product has variance d_k — scores grow with dimension, softmax saturates to near one-hot, and gradients through the saturated softmax vanish. Dividing by √d_k restores variance 1 regardless of d_k.",
                    "Multi-head attention runs h attentions with separate projections in d_k = d_model/h dimensions each, concatenates the outputs, and mixes with W_O. Different heads can attend by different criteria (position, syntax, content) because each has its own learned notion of compatibility. Causal masking — setting scores to −∞ where j > i before the softmax — zeroes those weights exactly, which is what makes autoregressive generation honest."
                ],
                "math": [
                    {
                        "note": "Why 1/√d_k — the variance of a dot product. Let q, k ∈ ℝ^{d_k} have i.i.d. entries with mean 0 and variance 1, and s = q·k = Σᵢ qᵢkᵢ:"
                    },
                    {
                        "tex": "\\mathbb{E}[s] = \\sum_i \\mathbb{E}[q_i]\\,\\mathbb{E}[k_i] = 0 \\qquad \\text{(independence)}"
                    },
                    {
                        "tex": "\\operatorname{Var}(s) = \\sum_i \\operatorname{Var}(q_ik_i) = \\sum_i \\mathbb{E}[q_i^2]\\,\\mathbb{E}[k_i^2] - \\big(\\mathbb{E}[q_ik_i]\\big)^2 = \\sum_i 1\\cdot 1 = d_k"
                    },
                    {
                        "tex": "\\mathrm{sd}(s) = \\sqrt{d_k}, \\qquad s' = \\frac{s}{\\sqrt{d_k}} \\;\\Longrightarrow\\; \\operatorname{Var}(s') = \\frac{d_k}{d_k} = 1 \\;\\text{ for every } d_k \\;\\blacksquare"
                    },
                    {
                        "note": "Why it matters: softmax(βx) → one-hot as β grows; a saturated softmax has near-zero Jacobian, so unscaled attention stops learning."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Attention is a soft dictionary lookup. Each position asks a question (query), advertises what it contains (key), and offers content (value). Instead of retrieving one entry, you retrieve all of them, weighted by how well the question matches each advertisement. Everything is differentiable, so the network learns what to ask and what to advertise.",
                    "The √d_k derivation is the probability module paying rent: it is just Var(X²)-style bookkeeping, but skipping it produces a network that trains beautifully at d_k = 4 in your toy test and stalls at d_k = 512 in the real one — a bug invisible in small experiments.",
                    "Attention's power versus recurrence is path length: any position can read any other in one step, rather than through n sequential bottlenecks. Its cost is the n×n score matrix — quadratic memory in sequence length, which is the constraint every efficient-attention scheme is trying to relax."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "Scaled dot-product and multi-head attention in PyTorch, written from tensor operations only — no nn.MultiheadAttention.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn.functional as F",
                        "import math",
                        "",
                        "def attention(Q, K, V, causal=False):",
                        "    # scores: (n, n) = QKᵀ/√d_k   — the derived scaling",
                        "    d_k = Q.shape[-1]",
                        "    scores = Q @ K.transpose(-2, -1) / math.sqrt(d_k)",
                        "    if causal:  # forbid looking at the future: j > i gets −∞",
                        "        n = scores.shape[-1]",
                        "        mask = torch.triu(torch.ones(n, n, dtype=torch.bool), diagonal=1)",
                        "        scores = scores.masked_fill(mask, float('-inf'))",
                        "    alpha = F.softmax(scores, dim=-1)    # each row: weights summing to 1",
                        "    return alpha @ V, alpha              # output: weighted average of values",
                        "",
                        "class MultiHead(torch.nn.Module):",
                        "    def __init__(self, d_model=64, h=8):",
                        "        super().__init__()",
                        "        assert d_model % h == 0",
                        "        self.h, self.d_k = h, d_model // h",
                        "        self.Wq = torch.nn.Linear(d_model, d_model, bias=False)",
                        "        self.Wk = torch.nn.Linear(d_model, d_model, bias=False)",
                        "        self.Wv = torch.nn.Linear(d_model, d_model, bias=False)",
                        "        self.Wo = torch.nn.Linear(d_model, d_model, bias=False)",
                        "",
                        "    def forward(self, X):",
                        "        B, n, d = X.shape",
                        "        def split(t):   # (B, n, d) → (B, h, n, d_k): h parallel subspaces",
                        "            return t.view(B, n, self.h, self.d_k).transpose(1, 2)",
                        "        Q, K, V = split(self.Wq(X)), split(self.Wk(X)), split(self.Wv(X))",
                        "        out, _ = attention(Q, K, V)",
                        "        out = out.transpose(1, 2).reshape(B, n, d)   # concat heads",
                        "        return self.Wo(out)"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The production idioms: F.scaled_dot_product_attention (fused, fast) and nn.MultiheadAttention.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn.functional as F",
                        "",
                        "B, h, n, d_k = 2, 8, 128, 64",
                        "Q = torch.randn(B, h, n, d_k)",
                        "K = torch.randn(B, h, n, d_k)",
                        "V = torch.randn(B, h, n, d_k)",
                        "",
                        "out = F.scaled_dot_product_attention(Q, K, V, is_causal=True)",
                        "print(out.shape)               # (2, 8, 128, 64)",
                        "",
                        "mha = torch.nn.MultiheadAttention(embed_dim=512, num_heads=8,",
                        "                                  batch_first=True)",
                        "X = torch.randn(2, 128, 512)",
                        "out, weights = mha(X, X, X)    # self-attention: same X as Q, K, V source",
                        "print(out.shape, weights.shape)"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Full attention by hand: two positions, d_k = 2. Q rows q₁ = (1, 0), q₂ = (0, 1); K rows k₁ = (1, 0), k₂ = (0, 2); V rows v₁ = (1, 0), v₂ = (0, 1).",
                "steps": [
                    "Raw scores QKᵀ: row 1 = (q₁·k₁, q₁·k₂) = (1, 0); row 2 = (q₂·k₁, q₂·k₂) = (0, 2).",
                    "Scale by 1/√2 ≈ 0.707: row 1 = (0.707, 0); row 2 = (0, 1.414).",
                    "Softmax row 1: e^0.707 ≈ 2.028, e^0 = 1 → α₁ = (0.670, 0.330).",
                    "Softmax row 2: e^0 = 1, e^1.414 ≈ 4.113 → α₂ = (0.196, 0.804).",
                    "Output: row 1 = 0.670·v₁ + 0.330·v₂ = (0.670, 0.330); row 2 = (0.196, 0.804). Position 1 mostly reads value 1; position 2 mostly reads value 2 — the lookup worked.",
                    "With a causal mask, row 1 could only see k₁: α₁ = (1, 0) exactly, output (1, 0)."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Past papers ask for exactly the hand computation above, and for the √d_k derivation as a stand-alone proof item.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Hard: attention computation and scaling-proof parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems from basic attention up to efficient variants (the Very Hard ones are optional stretch material). Each opens in the code editor.",
                "problems": [
                    "attention-mechanisms-implementation-task",
                    "mha-gqa-implementation-task",
                    "linear-attention-round2-implementation-task",
                    "efficient-attention-implementation-task"
                ]
            }
        ]
    },
    "transformer-fundamentals": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "The transformer block wraps attention with four supporting pieces — positional encodings, residual connections, layer normalization, and a position-wise MLP — and stacks the result. Every modern language and vision model on the syllabus is this block repeated.",
                    "This module derives the property that makes sinusoidal positional encodings special, explains what residuals and layer norm each fix, and assembles a working block in PyTorch from parts you have already built."
                ],
                "keyIdeas": [
                    "Attention is permutation-equivariant: position must be injected explicitly",
                    "Sinusoidal PE: relative shifts become linear maps (rotations)",
                    "Residual x + f(x) keeps a gradient highway through depth",
                    "LayerNorm stabilizes per-token activation scale",
                    "Block = attention + MLP, each wrapped in residual + norm"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Attention is assumed done; backprop explains why residuals matter.",
                "links": [
                    { "label": "Attention Mechanisms", "module": "attention-mechanisms" },
                    { "label": "Backpropagation", "module": "backprop-mlp" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Why positions? Attention treats its input as a set: permuting rows of X permutes the output identically, so 'dog bites man' and 'man bites dog' are indistinguishable. The fix is adding a position-dependent vector PE(pos) to each token embedding.",
                    "Sinusoidal encodings set PE(pos, 2i) = sin(pos/10000^{2i/d}) and PE(pos, 2i+1) = cos(pos/10000^{2i/d}). The derivation below proves their defining property: PE(pos+k) is a linear function of PE(pos), with a matrix that depends only on the offset k — so 'attend three tokens back' is expressible as a fixed linear map, independent of absolute position.",
                    "Residuals and layer norm. A residual y = x + f(x) has Jacobian I + f′, so gradients always have an identity path to earlier layers — the vanishing-gradient antidote that makes 12+ layer stacks trainable. LayerNorm normalizes each token's feature vector to mean 0, variance 1 (then rescales with learned γ, β), keeping activation scales stable regardless of depth. The standard (pre-norm) block: x ← x + MHA(LN(x)); x ← x + MLP(LN(x))."
                ],
                "math": [
                    {
                        "note": "Shift property of sinusoidal encodings. Fix frequency ω = 1/10000^{2i/d}; the (2i, 2i+1) pair of PE(pos) is p(pos) = (sin ω·pos, cos ω·pos). Angle-addition identities:"
                    },
                    {
                        "tex": "\\begin{aligned} \\sin\\omega(\\mathrm{pos}+k) &= \\sin\\omega\\,\\mathrm{pos}\\cos\\omega k + \\cos\\omega\\,\\mathrm{pos}\\sin\\omega k \\\\ \\cos\\omega(\\mathrm{pos}+k) &= \\cos\\omega\\,\\mathrm{pos}\\cos\\omega k - \\sin\\omega\\,\\mathrm{pos}\\sin\\omega k \\end{aligned}"
                    },
                    {
                        "note": "In matrix form:"
                    },
                    {
                        "tex": "p(\\mathrm{pos}+k) = \\begin{bmatrix} \\cos\\omega k & \\sin\\omega k \\\\ -\\sin\\omega k & \\cos\\omega k \\end{bmatrix} p(\\mathrm{pos})"
                    },
                    {
                        "note": "— a rotation by ωk, depending only on k, not on pos. ∎ Stacking pairs: PE(pos + k) = R_k · PE(pos) with R_k block-diagonal, so relative position is a linear operation the network can learn to apply."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Each sinusoid pair is a clock hand spinning at its own frequency: fast hands distinguish neighboring tokens, slow hands distinguish paragraph-scale positions. Reading all the hands at once identifies a position uniquely, and the rotation property means 'k steps later' is the same twist of every hand no matter where you start — which is exactly what a relative notion of position should be.",
                    "Residual connections change the unit of learning: each sublayer learns a correction to its input rather than a replacement for it. Identity behavior becomes the default (f ≈ 0), which is easy to learn, and depth stops being dangerous — this single idea is what let networks jump from ~5 layers to hundreds.",
                    "The division of labor inside a block: attention moves information between positions; the MLP transforms information at each position. Neither alone suffices — a transformer is an alternation of 'communicate' and 'compute.'"
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A complete pre-norm transformer block in PyTorch, using the MultiHead module from the attention page.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "import math",
                        "",
                        "def sinusoidal_pe(n, d):",
                        "    pe = torch.zeros(n, d)",
                        "    pos = torch.arange(n, dtype=torch.float).unsqueeze(1)",
                        "    div = torch.exp(torch.arange(0, d, 2).float() * (-math.log(10000.0) / d))",
                        "    pe[:, 0::2] = torch.sin(pos * div)   # even dims: sin",
                        "    pe[:, 1::2] = torch.cos(pos * div)   # odd dims: cos",
                        "    return pe",
                        "",
                        "class Block(nn.Module):",
                        "    def __init__(self, d_model=64, h=8, d_ff=256):",
                        "        super().__init__()",
                        "        self.ln1 = nn.LayerNorm(d_model)",
                        "        self.attn = nn.MultiheadAttention(d_model, h, batch_first=True)",
                        "        self.ln2 = nn.LayerNorm(d_model)",
                        "        self.mlp = nn.Sequential(          # position-wise: same MLP per token",
                        "            nn.Linear(d_model, d_ff), nn.GELU(), nn.Linear(d_ff, d_model))",
                        "",
                        "    def forward(self, x):",
                        "        h = self.ln1(x)                     # pre-norm",
                        "        a, _ = self.attn(h, h, h)           # communicate between positions",
                        "        x = x + a                           # residual highway 1",
                        "        x = x + self.mlp(self.ln2(x))       # compute per position + highway 2",
                        "        return x",
                        "",
                        "x = torch.randn(2, 10, 64) + sinusoidal_pe(10, 64)   # tokens + positions",
                        "y = Block()(x)",
                        "print(y.shape)                              # (2, 10, 64): shape-preserving"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "PyTorch ships the whole block; know the mapping from its arguments to the pieces you just built.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "layer = nn.TransformerEncoderLayer(",
                        "    d_model=64, nhead=8, dim_feedforward=256,",
                        "    batch_first=True, norm_first=True)     # norm_first = pre-norm block",
                        "encoder = nn.TransformerEncoder(layer, num_layers=6)",
                        "",
                        "x = torch.randn(2, 10, 64)",
                        "print(encoder(x).shape)                     # (2, 10, 64)",
                        "",
                        "# causal mask for autoregressive use:",
                        "mask = nn.Transformer.generate_square_subsequent_mask(10)",
                        "print(encoder(x, mask=mask).shape)"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Verify the rotation property numerically for one frequency, and count a block's parameters.",
                "steps": [
                    "Take ω = 1 for simplicity. p(2) = (sin 2, cos 2) ≈ (0.909, −0.416).",
                    "Rotation for k = 3: R = [[cos 3, sin 3], [−sin 3, cos 3]] ≈ [[−0.990, 0.141], [−0.141, −0.990]].",
                    "R·p(2) ≈ (−0.990·0.909 + 0.141·(−0.416), −0.141·0.909 + (−0.990)(−0.416)) ≈ (−0.959, 0.284).",
                    "Direct: p(5) = (sin 5, cos 5) ≈ (−0.959, 0.284). ✓ Identical — the offset acted as a fixed rotation.",
                    "Parameter count for d_model = 64, h = 8, d_ff = 256: attention 4·64² = 16,384; MLP 64·256 + 256 + 256·64 + 64 = 33,088; two LayerNorms 2·2·64 = 256. Total ≈ 49.7k per block — the MLP, not attention, holds most parameters."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Blocks are tested via shape traces, parameter counts, and 'what breaks if we remove X' questions — the residual/norm ablations above answer the common ones.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Hard: transformer architecture parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on transformer assembly and analysis. Each opens in the code editor.",
                "problems": [
                    "transformer-fundamentals-implementation-task",
                    "transformer-architectures-implementation-task",
                    "transformers-implementation-task"
                ]
            }
        ]
    },
    "convolutional-neural-networks": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "A convolution slides a small learned filter across an image, computing the same dot product at every location. This weight sharing encodes the assumption that a pattern is a pattern wherever it appears, and it slashes parameters from millions (dense) to hundreds (conv) per layer. CNNs are the syllabus's computer-vision backbone.",
                    "This module derives the output-size arithmetic USAAIO loves to test, shows convolution is a structured linear map, and trains a real classifier in PyTorch."
                ],
                "keyIdeas": [
                    "Output size: ⌊(n + 2p − f)/s⌋ + 1",
                    "Same filter everywhere: translation equivariance, few parameters",
                    "Channels: each layer maps C_in feature maps to C_out",
                    "Pooling summarizes neighborhoods and buys small-shift invariance",
                    "Receptive fields grow with depth: edges → textures → parts → objects"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Convolution layers are linear maps + activations; training uses the standard loop.",
                "links": [
                    { "label": "Neural Network Fundamentals", "module": "neural-networks" },
                    { "label": "PyTorch and Autograd", "module": "pytorch-basics" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definition. For input x and filter w of length f (1-D case; 2-D is the same in both axes), the valid convolution is yᵢ = Σⱼ w_j x_{i+j} + b. With padding p zeros on each side and stride s, valid start positions run from 1 to n + 2p − f + 1 in steps of s — which is the output-size formula, derived below rather than memorized.",
                    "Convolution is linear, so it can be written as y = Wx where W has the filter's entries arranged along diagonals (a Toeplitz matrix) — mostly zeros (locality), with the same values repeated down each diagonal (weight sharing). A conv layer is a fully-connected layer with a particular sparsity-and-tying pattern; that is the precise sense in which it 'has fewer parameters.'",
                    "Parameters and receptive fields. A Conv2d(C_in → C_out, f×f) layer has C_out·(C_in·f² + 1) parameters — independent of image size. Receptive field grows additively with depth: L stacked 3×3 convs see (2L+1)×(2L+1) input pixels; two 3×3 convs (18C² weights) cover the same 5×5 area as one 5×5 conv (25C² weights) with an extra nonlinearity — the design logic of modern architectures."
                ],
                "math": [
                    {
                        "note": "Output-size derivation (1-D; apply per axis for 2-D). Padded length is n + 2p; a filter of length f at start position t covers [t, t + f − 1]; with stride s keep t = 1, 1+s, 1+2s, …:"
                    },
                    {
                        "tex": "\\text{count} = \\Big\\lfloor \\frac{n+2p-f}{s} \\Big\\rfloor + 1 \\;\\blacksquare"
                    },
                    {
                        "note": "Checks:"
                    },
                    {
                        "tex": "n{=}32,\\, f{=}3,\\, p{=}1,\\, s{=}1: \\;\\Big\\lfloor\\tfrac{32+2-3}{1}\\Big\\rfloor + 1 = 32 \\;\\;\\text{('same' size)}; \\qquad n{=}32,\\, f{=}2,\\, p{=}0,\\, s{=}2: \\;\\Big\\lfloor\\tfrac{32-2}{2}\\Big\\rfloor + 1 = 16 \\;\\;\\text{(halving pool)}"
                    },
                    {
                        "note": "Receptive field of L stacked 3×3, stride-1 convs: r(1) = 3 and each layer adds f − 1 = 2, so:"
                    },
                    {
                        "tex": "r(L) = 2L+1; \\qquad \\text{two } 3{\\times}3\\text{ convs: } r=5,\\; 2\\cdot 9C^2 = 18C^2 \\text{ params} \\quad \\text{vs. one } 5{\\times}5\\text{: } r=5,\\; 25C^2 \\;\\blacksquare"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "A filter is a tiny pattern detector — a 3×3 edge template, say — and the feature map is 'where does this pattern occur?' Sharing the filter across locations is the built-in belief that an edge in the top-left is the same concept as an edge in the bottom-right. Dense layers must learn that fact separately for every location; convs get it for free, which is why they need orders of magnitude less data for images.",
                    "The Toeplitz view keeps CNNs from feeling like a new species: it is the same linear-algebra-plus-activations story, with structure imposed on the matrix. Backprop, optimizers, initialization — everything transfers unchanged.",
                    "Depth builds vocabulary: layer one sees 3×3 pixels and learns edges; deeper layers see (2L+1)×(2L+1) and learn textures, then parts, then objects. Pooling and strides accelerate the growth of this window while shedding spatial resolution the classifier does not need."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A 2-D convolution in raw NumPy (the definition, executed), then the shape formula checked against it.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def conv2d(x, w, b=0.0, stride=1, pad=0):",
                        "    # x: (H, W) image;  w: (f, f) filter  — single channel for clarity",
                        "    if pad:",
                        "        x = np.pad(x, pad)",
                        "    H, W = x.shape",
                        "    f = w.shape[0]",
                        "    Ho = (H - f) // stride + 1        # ⌊(n + 2p − f)/s⌋ + 1, p already applied",
                        "    Wo = (W - f) // stride + 1",
                        "    y = np.zeros((Ho, Wo))",
                        "    for i in range(Ho):",
                        "        for j in range(Wo):",
                        "            patch = x[i*stride:i*stride+f, j*stride:j*stride+f]",
                        "            y[i, j] = (patch * w).sum() + b   # same dot product everywhere",
                        "    return y",
                        "",
                        "img = np.zeros((8, 8)); img[:, 4:] = 1.0    # left dark, right bright",
                        "sobel_x = np.array([[-1., 0., 1.],",
                        "                    [-2., 0., 2.],",
                        "                    [-1., 0., 1.]])       # vertical-edge detector",
                        "",
                        "out = conv2d(img, sobel_x, pad=1)",
                        "print(out.shape)        # (8, 8): the formula said 'same' for f=3, p=1",
                        "print(out[4])           # spike at column 3-4 — the edge, found"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "A small but real CNN classifier in PyTorch — the architecture pattern (conv-pool stacks, then flatten, then linear) generalizes to every vision task on the syllabus.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "model = nn.Sequential(",
                        "    nn.Conv2d(1, 16, 3, padding=1),  nn.ReLU(),   # 28×28 → 28×28",
                        "    nn.MaxPool2d(2),                               # → 14×14",
                        "    nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(),   # → 14×14",
                        "    nn.MaxPool2d(2),                               # → 7×7",
                        "    nn.Flatten(),                                  # 32·7·7 = 1568",
                        "    nn.Linear(32 * 7 * 7, 10),                     # logits for 10 classes",
                        ")",
                        "",
                        "x = torch.randn(64, 1, 28, 28)     # batch of MNIST-shaped images",
                        "print(model(x).shape)               # (64, 10)",
                        "",
                        "n_params = sum(p.numel() for p in model.parameters())",
                        "print(n_params)                     # ~20.6k: conv layers are tiny;",
                        "                                     # the final Linear dominates",
                        "# training: CrossEntropyLoss + Adam, the standard loop from pytorch-basics"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Shape-trace an input through Conv(f=5, s=1, p=0) → MaxPool(2,2) → Conv(f=3, s=1, p=1) → MaxPool(2,2) for a 32×32 RGB image, counting parameters as you go.",
                "steps": [
                    "Conv1, 3→8 channels, f=5, p=0: size ⌊(32−5)/1⌋+1 = 28 → (8, 28, 28). Params: 8·(3·25+1) = 608.",
                    "Pool 2×2: ⌊(28−2)/2⌋+1 = 14 → (8, 14, 14). Params: 0.",
                    "Conv2, 8→16, f=3, p=1: ⌊(14+2−3)/1⌋+1 = 14 → (16, 14, 14). Params: 16·(8·9+1) = 1,168.",
                    "Pool 2×2: → (16, 7, 7). Flatten: 784 features.",
                    "Total conv params: 1,776. A dense layer from 3·32·32 = 3,072 inputs to just 8·28·28 = 6,272 outputs would need ~19.3 million. Weight sharing is a 10,000× compression — that is the whole argument for convolution, in numbers."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Output-shape and parameter-count questions are near-guaranteed on past papers; do them until they take seconds.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium–Hard: CNN arithmetic and training parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems from conv arithmetic through full vision pipelines. Each opens in the code editor.",
                "problems": [
                    "convolutional-neural-networks-implementation-task",
                    "computer-vision-round2-implementation-task",
                    "cnn-vision-implementation-task",
                    "modern-cnn-architectures-implementation-task"
                ]
            }
        ]
    },
    "pytorch-basics": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "PyTorch is the syllabus's required deep-learning framework, and its heart is autograd: every tensor operation is recorded in a computational graph, and calling backward() runs the chain rule through that graph in reverse. Understanding what autograd does — not just how to call it — is what lets you debug training and answer the theory questions attached to implementation problems.",
                    "This module explains reverse-mode automatic differentiation, verifies it against a hand derivation, and sets the canonical training-loop pattern used by every later module."
                ],
                "keyIdeas": [
                    "Tensors + requires_grad build a computational graph as you compute",
                    "backward() applies the chain rule from output to inputs",
                    "Reverse mode costs one extra pass, regardless of parameter count",
                    "grad accumulates — zero it each step",
                    "The training loop: zero_grad → forward → loss → backward → step"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Autograd is the chain rule; know it by hand first.",
                "links": [
                    { "label": "Matrix Calculus", "module": "matrix-calculus" },
                    { "label": "Neural Network Fundamentals", "module": "neural-networks" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "A computation like L = (σ(wx + b) − y)² is a graph: nodes are operations, edges carry values. Forward mode differentiates alongside the computation, input-to-output — one pass per input variable. Reverse mode first runs forward, then sweeps output-to-input once, computing ∂L/∂(node) for every node in a single pass.",
                    "The derivation below works reverse mode on a small graph. The key quantity is the adjoint v̄ = ∂L/∂v for each node v; each node combines its children's adjoints with local derivatives — nothing more than the chain rule, organized by topological order.",
                    "Why deep learning uses reverse mode: a network has millions of parameters (inputs to the gradient) and one scalar loss (output). Forward mode would need millions of passes; reverse mode needs one, at roughly the cost of the forward computation. This asymmetry — many parameters, one loss — is the entire reason backward() exists."
                ],
                "math": [
                    {
                        "note": "Reverse-mode on L = (σ(wx + b) − y)², with u = wx + b, p = σ(u), e = p − y. Forward:"
                    },
                    {
                        "tex": "u = wx+b \\;\\to\\; p = \\sigma(u) \\;\\to\\; e = p-y \\;\\to\\; L = e^2"
                    },
                    {
                        "note": "Backward (adjoints, output to input):"
                    },
                    {
                        "tex": "\\begin{aligned} \\bar L &= \\partial L/\\partial L = 1 \\\\ \\bar e &= \\partial L/\\partial e = 2e \\\\ \\bar p &= \\bar e\\cdot\\partial e/\\partial p = 2e \\\\ \\bar u &= \\bar p\\cdot\\sigma(u)\\big(1-\\sigma(u)\\big) && \\text{(sigmoid derivative)} \\\\ \\bar w &= \\bar u\\cdot x, \\qquad \\bar b = \\bar u \\end{aligned}"
                    },
                    {
                        "note": "One backward sweep produced both ∂L/∂w and ∂L/∂b. Cost: O(#edges), independent of the number of parameters. ∎"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Think of the graph as a supply chain and the loss as the customer. Reverse mode asks, going backward from the customer: how much does the final product change if this station's output changes a little? Each station only needs its local derivative and the blame already assigned to its output — blame flows backward and splits at forks, which is why gradients from multiple uses of a tensor add.",
                    "That additivity is also the practical gotcha: PyTorch accumulates into .grad on purpose (a tensor used twice must receive both contributions), so forgetting zero_grad() silently mixes last step's gradient into this one — the classic 'loss goes down then explodes' bug.",
                    "detach(), no_grad(), and eval() all manage the same graph: detach cuts an edge, no_grad pauses recording (evaluation without memory cost), eval switches layer behavior (dropout, batchnorm). Knowing which one you need is graph-thinking, not API trivia."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A miniature autograd engine in pure Python — scalar tensors, a graph, and a backward() that runs the adjoint recursion above.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import math",
                        "",
                        "class Value:",
                        "    def __init__(self, data, parents=(), local_grads=()):",
                        "        self.data, self.grad = data, 0.0",
                        "        self._parents, self._local = parents, local_grads",
                        "",
                        "    def __add__(self, o):",
                        "        o = o if isinstance(o, Value) else Value(o)",
                        "        return Value(self.data + o.data, (self, o), (1.0, 1.0))",
                        "",
                        "    def __mul__(self, o):",
                        "        o = o if isinstance(o, Value) else Value(o)",
                        "        return Value(self.data * o.data, (self, o), (o.data, self.data))",
                        "",
                        "    def sigmoid(self):",
                        "        s = 1 / (1 + math.exp(-self.data))",
                        "        return Value(s, (self,), (s * (1 - s),))   # local grad: σ′ = σ(1−σ)",
                        "",
                        "    def backward(self, seed=1.0):",
                        "        self.grad += seed                       # adjoint arrives; grads ADD",
                        "        for p, g in zip(self._parents, self._local):",
                        "            p.backward(seed * g)                # chain rule, recursively",
                        "",
                        "# L = (σ(wx + b) − y)²  with w=0.5, x=2, b=−1, y=1",
                        "w, x, b, y = Value(0.5), Value(2.0), Value(-1.0), 1.0",
                        "p = (w * x + b).sigmoid()",
                        "L = (p + (-y)) * (p + (-y))",
                        "L.backward()",
                        "print(w.grad, b.grad)   # matches the adjoint derivation exactly"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "Real autograd, verified against the same derivation, followed by the canonical training loop.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "",
                        "# --- verify autograd against the hand derivation ---",
                        "w = torch.tensor(0.5, requires_grad=True)",
                        "b = torch.tensor(-1.0, requires_grad=True)",
                        "x, y = torch.tensor(2.0), torch.tensor(1.0)",
                        "",
                        "p = torch.sigmoid(w * x + b)",
                        "L = (p - y) ** 2",
                        "L.backward()",
                        "",
                        "u, s = 0.0, torch.sigmoid(torch.tensor(0.0))   # wx+b = 0, σ(0) = 0.5",
                        "manual_w = 2 * (s - 1) * s * (1 - s) * 2.0      # ū·x from the derivation",
                        "print(w.grad, manual_w)                          # −0.5, −0.5 ✓",
                        "",
                        "# --- the canonical loop (memorize this shape) ---",
                        "# for xb, yb in loader:",
                        "#     optimizer.zero_grad()        # grads accumulate: reset",
                        "#     loss = loss_fn(model(xb), yb)",
                        "#     loss.backward()              # reverse sweep",
                        "#     optimizer.step()             # w ← w − η·(update rule)"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Run the adjoint recursion by hand for w = 0.5, x = 2, b = −1, y = 1 and confirm both code versions.",
                "steps": [
                    "Forward: u = 0.5·2 − 1 = 0; p = σ(0) = 0.5; e = 0.5 − 1 = −0.5; L = 0.25.",
                    "ē = 2e = −1; p̄ = −1.",
                    "ū = p̄·σ(u)(1−σ(u)) = −1·0.25 = −0.25.",
                    "w̄ = ū·x = −0.5 and b̄ = ū = −0.25.",
                    "Both the mini-engine and torch report w.grad = −0.5, b.grad = −0.25. One derivation, three confirmations — the standard of evidence to aim for in contest write-ups."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Notebook problems assume this loop as fluency; theory sub-parts ask why reverse mode is the right choice — the parameter/loss asymmetry is the answer.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Medium: PyTorch training-loop parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems graded on a correct, working PyTorch pipeline. Each opens in the code editor.",
                "problems": [
                    "pytorch-basics-implementation-task",
                    "neural-networks-implementation-task",
                    "backprop-mlp-implementation-task"
                ]
            }
        ]
    },
    "backprop-mlp": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Backpropagation is the chain rule applied to a layered network, organized so every gradient is computed in one backward sweep. Deriving it by hand — every delta, every weight gradient — is the signature Camp-level skill: it is what separates using deep learning from understanding it.",
                    "This module derives the four backprop equations for an MLP, implements them in NumPy, and verifies them against finite differences and PyTorch. After it, autograd stops being magic."
                ],
                "keyIdeas": [
                    "δ⁽ˡ⁾ = ∂L/∂z⁽ˡ⁾ is the error signal at layer l",
                    "Output layer: δ⁽ᴸ⁾ = ∇_a L ⊙ φ′(z⁽ᴸ⁾)",
                    "Recursion: δ⁽ˡ⁾ = (W⁽ˡ⁺¹⁾ᵀδ⁽ˡ⁺¹⁾) ⊙ φ′(z⁽ˡ⁾)",
                    "Gradients: ∂L/∂W⁽ˡ⁾ = δ⁽ˡ⁾a⁽ˡ⁻¹⁾ᵀ and ∂L/∂b⁽ˡ⁾ = δ⁽ˡ⁾",
                    "Always verify with finite differences"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "This is the capstone of the gradient thread: chain rule, shapes, and the forward pass must be automatic.",
                "links": [
                    { "label": "Matrix Calculus", "module": "matrix-calculus" },
                    { "label": "Neural Network Fundamentals", "module": "neural-networks" },
                    { "label": "Gradient Descent and Optimization", "module": "calculus-optimization" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Setup. Layers l = 1..L with z⁽ˡ⁾ = W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾ and a⁽ˡ⁾ = φ(z⁽ˡ⁾); loss L(a⁽ᴸ⁾, y). Define the delta δ⁽ˡ⁾ = ∂L/∂z⁽ˡ⁾ — the gradient with respect to the pre-activation. All four equations below are single applications of the chain rule; what makes backprop an algorithm is the order: compute δ⁽ᴸ⁾ once, then reuse each δ⁽ˡ⁺¹⁾ to get δ⁽ˡ⁾.",
                    "For the standard pairing of sigmoid output with cross-entropy loss (or softmax with cross-entropy), the output delta collapses to δ⁽ᴸ⁾ = a⁽ᴸ⁾ − y — the same '(prediction − label)' cancellation derived in logistic regression, now feeding an entire network behind it.",
                    "Cost. The backward sweep is two matrix products per layer — the same order of work as the forward pass. Training is therefore ~2-3× a forward pass per step, for every parameter's gradient. That constant-factor miracle is why million-parameter models are trainable at all."
                ],
                "math": [
                    {
                        "note": "The four equations (⊙ = elementwise product)."
                    },
                    {
                        "note": "(1) Output delta — chain rule through a⁽ᴸ⁾ = φ(z⁽ᴸ⁾), elementwise:"
                    },
                    {
                        "tex": "\\delta^{(L)} = \\nabla_{a^{(L)}}L \\,\\odot\\, \\varphi'(z^{(L)})"
                    },
                    {
                        "note": "(2) Delta recursion — z⁽ˡ⁺¹⁾ depends on zⱼ⁽ˡ⁾ through every zₖ⁽ˡ⁺¹⁾:"
                    },
                    {
                        "tex": "\\delta_j^{(l)} = \\sum_k \\frac{\\partial L}{\\partial z_k^{(l+1)}}\\,\\frac{\\partial z_k^{(l+1)}}{\\partial z_j^{(l)}} = \\sum_k \\delta_k^{(l+1)} W_{kj}^{(l+1)}\\,\\varphi'(z_j^{(l)})"
                    },
                    {
                        "tex": "\\Longrightarrow\\; \\delta^{(l)} = \\big(W^{(l+1)\\top}\\delta^{(l+1)}\\big) \\odot \\varphi'(z^{(l)}) \\;\\blacksquare"
                    },
                    {
                        "note": "(3) Weight gradient — an outer product — and (4) bias gradient:"
                    },
                    {
                        "tex": "\\frac{\\partial L}{\\partial W^{(l)}} = \\delta^{(l)}\\,a^{(l-1)\\top}, \\qquad \\frac{\\partial L}{\\partial b^{(l)}} = \\delta^{(l)}"
                    },
                    {
                        "note": "Sigmoid + cross-entropy output: δ⁽ᴸ⁾ = a⁽ᴸ⁾ − y — the same cancellation as in logistic regression."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "δ⁽ˡ⁾ answers: if this layer's pre-activation wiggled, how much would the loss move? Equation (2) says blame flows backward through the same wires that activations flowed forward — Wᵀ instead of W — attenuated by φ′ wherever a unit was in a flat region of its activation. A saturated unit (φ′ ≈ 0) passes no blame: it has locally no influence, so it gets no gradient. Vanishing gradients are this attenuation compounding across layers.",
                    "Equation (3) is 'error times responsibility' again: a weight's gradient is (blame arriving at its output neuron) × (activation of its input neuron). Weights connecting active inputs to blamed outputs change most.",
                    "The reuse structure is the algorithmic insight: naively, ∂L/∂Wᵢⱼ⁽¹⁾ requires chaining through every downstream path — exponentially many. Computing deltas once per layer and reusing them collapses that to two matrix products per layer. Backprop is dynamic programming on the chain rule."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A two-layer MLP in NumPy with manual gradients — the four equations, labeled — plus the finite-difference verdict.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def sigmoid(z): return 1 / (1 + np.exp(-z))",
                        "",
                        "def forward(params, X):",
                        "    W1, b1, W2, b2 = params",
                        "    z1 = X @ W1.T + b1; a1 = np.tanh(z1)          # hidden: tanh",
                        "    z2 = a1 @ W2.T + b2; a2 = sigmoid(z2)         # output: sigmoid",
                        "    return z1, a1, z2, a2",
                        "",
                        "def backward(params, X, y):",
                        "    W1, b1, W2, b2 = params",
                        "    n = len(X)",
                        "    z1, a1, z2, a2 = forward(params, X)",
                        "    # (1) output delta, sigmoid+CE cancellation: δ² = a² − y",
                        "    d2 = (a2 - y[:, None]) / n",
                        "    # (2) recursion: δ¹ = (δ²W²) ⊙ tanh′(z¹),  tanh′ = 1 − tanh²",
                        "    d1 = (d2 @ W2) * (1 - a1 ** 2)",
                        "    # (3)+(4): outer products and sums over the batch",
                        "    return d1.T @ X, d1.sum(0), d2.T @ a1, d2.sum(0)",
                        "",
                        "rng = np.random.default_rng(0)",
                        "X = rng.normal(size=(64, 2)); y = (X[:, 0] * X[:, 1] > 0).astype(float)  # XOR-ish",
                        "params = [rng.normal(0, 0.5, (8, 2)), np.zeros(8),",
                        "          rng.normal(0, 0.5, (1, 8)), np.zeros(1)]",
                        "",
                        "def loss(params):",
                        "    a2 = forward(params, X)[3].ravel()",
                        "    return -np.mean(y*np.log(a2+1e-12) + (1-y)*np.log(1-a2+1e-12))",
                        "",
                        "gW1 = backward(params, X, y)[0]",
                        "eps, (i, j) = 1e-6, (3, 1)                  # spot-check one coordinate",
                        "params[0][i, j] += eps; L_plus = loss(params)",
                        "params[0][i, j] -= 2*eps; L_minus = loss(params)",
                        "params[0][i, j] += eps",
                        "print(gW1[i, j], (L_plus - L_minus) / (2*eps))   # agree to ~1e-9 ✓"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The same network where autograd runs the four equations for you — plus the cross-check that closes the loop.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "torch.manual_seed(0)",
                        "X = torch.randn(64, 2)",
                        "y = ((X[:, 0] * X[:, 1]) > 0).float().unsqueeze(1)",
                        "",
                        "model = nn.Sequential(nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 1))",
                        "loss = nn.BCEWithLogitsLoss()(model(X), y)",
                        "loss.backward()",
                        "",
                        "# every parameter now has .grad, computed by equations (1)–(4):",
                        "for name, p in model.named_parameters():",
                        "    print(name, p.grad.shape)",
                        "",
                        "# gradcheck: PyTorch's own finite-difference verifier",
                        "lin = nn.Linear(3, 2).double()",
                        "x = torch.randn(4, 3, dtype=torch.double, requires_grad=True)",
                        "print(torch.autograd.gradcheck(lin, (x,)))   # True"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Backprop by hand through a 1-1-1 network: x = 1, w₁ = 2, b₁ = 0, tanh hidden; w₂ = 3, b₂ = 0, sigmoid output; y = 1; cross-entropy loss.",
                "steps": [
                    "Forward: z₁ = 2, a₁ = tanh 2 ≈ 0.964; z₂ = 3·0.964 = 2.892; a₂ = σ(2.892) ≈ 0.947.",
                    "Equation (1) with the CE cancellation: δ₂ = a₂ − y = −0.0526.",
                    "Equation (3)/(4) for layer 2: ∂L/∂w₂ = δ₂a₁ ≈ −0.0507; ∂L/∂b₂ = −0.0526.",
                    "Equation (2): δ₁ = w₂δ₂ · (1 − a₁²) = 3·(−0.0526)·(1 − 0.929) ≈ −0.0112.",
                    "Layer 1 gradients: ∂L/∂w₁ = δ₁·x ≈ −0.0112; ∂L/∂b₁ ≈ −0.0112.",
                    "All negative: the network should raise every parameter to push a₂ toward y = 1 — and notice how (1 − a₁²) ≈ 0.07 shrank the layer-1 gradient: a nearly-saturated tanh passing on only 7% of the blame."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "The 1-1-1 trace above is the exact shape of past-paper backprop questions; scale up to 2-2-1 for full preparation.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Hard: backprop derivation problems" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems graded on correct manual gradients. Each opens in the code editor.",
                "problems": [
                    "backprop-mlp-implementation-task",
                    "matrix-calculus-implementation-task",
                    "pytorch-basics-implementation-task"
                ]
            }
        ]
    },
    "information-theory": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Entropy, cross-entropy, and KL divergence quantify uncertainty and the cost of being wrong about a distribution. They are not side theory: cross-entropy is THE loss of classification and language modeling, and KL divergence is the regularizer inside VAEs and the objective behind distillation.",
                    "This module proves the inequality everything rests on (Gibbs': KL ≥ 0), makes the cross-entropy/MLE equivalence exact, and computes everything on small examples by hand."
                ],
                "keyIdeas": [
                    "H(p) = −Σ p log p: expected surprise, maximal for uniform",
                    "H(p, q) = −Σ p log q: cost of coding p with q's code",
                    "KL(p‖q) = H(p, q) − H(p) ≥ 0, zero iff p = q",
                    "Minimizing cross-entropy ⟺ maximizing likelihood",
                    "KL is asymmetric: KL(p‖q) ≠ KL(q‖p), and the direction matters"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Expectations and concavity arguments come from probability; the loss connection from logistic regression.",
                "links": [
                    { "label": "Probability and Statistics", "module": "probability-statistics" },
                    { "label": "Logistic Regression", "module": "logistic-regression" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Definitions. For distributions p, q on the same finite set: entropy H(p) = −Σₓ p(x)log p(x); cross-entropy H(p, q) = −Σₓ p(x)log q(x); KL divergence KL(p‖q) = Σₓ p(x)log(p(x)/q(x)). Immediately, H(p, q) = H(p) + KL(p‖q): the cost of using the wrong distribution splits into intrinsic uncertainty plus a mismatch penalty.",
                    "Gibbs' inequality (derived below): KL(p‖q) ≥ 0 with equality iff p = q. Consequence: cross-entropy is minimized over q exactly at q = p — so a model trained to minimize cross-entropy is being pulled toward the true conditional distribution, not merely toward correct argmax labels.",
                    "MLE connection. With training labels forming empirical distribution p̂ and model q_θ, the average negative log-likelihood is −(1/n)Σᵢ log q_θ(yᵢ|xᵢ) = H(p̂, q_θ) (per conditioning point). Minimizing cross-entropy IS maximizing likelihood; the two vocabularies name one optimization."
                ],
                "math": [
                    {
                        "note": "Gibbs' inequality: KL(p‖q) ≥ 0, with equality iff p = q. Use ln x ≤ x − 1 for x > 0 (the tangent line to ln at x = 1 lies above ln everywhere):"
                    },
                    {
                        "tex": "\\begin{aligned} -\\operatorname{KL}(p\\,\\Vert\\,q) &= \\sum_x p(x)\\,\\ln\\frac{q(x)}{p(x)} \\\\ &\\le \\sum_x p(x)\\Big(\\frac{q(x)}{p(x)} - 1\\Big) && \\text{(apply the bound per term)} \\\\ &= \\sum_x q(x) - \\sum_x p(x) = 1 - 1 = 0 \\end{aligned}"
                    },
                    {
                        "note": "So KL(p‖q) ≥ 0. Equality needs q(x)/p(x) = 1 wherever p(x) > 0, i.e. p = q. ∎"
                    },
                    {
                        "note": "Corollary:"
                    },
                    {
                        "tex": "\\operatorname*{argmin}_{q}\\; H(p,q) = \\operatorname*{argmin}_{q}\\;\\big[H(p) + \\operatorname{KL}(p\\,\\Vert\\,q)\\big] = p"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Entropy in one image: −log p(x) is how surprised you are to see x; entropy is your average surprise. A fair coin keeps you maximally on your toes (1 bit); a two-headed coin never surprises (0 bits).",
                    "Cross-entropy is average surprise when reality follows p but your expectations follow q. You are most surprised by events you wrongly considered rare — which is why a confident wrong classifier gets a huge loss for one mistake: it declared the true label nearly impossible, and −log(tiny) is enormous. The loss punishes miscalibrated confidence, not just error.",
                    "Asymmetry is a modeling decision, not a defect. KL(p‖q) explodes where p > 0 but q ≈ 0 (your model must cover everything reality does); KL(q‖p) explodes where q > 0 but p ≈ 0 (your model must never invent). Forward KL spreads over modes; reverse KL picks one. VAEs and distillation choose their direction deliberately."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "The three quantities in NumPy, a numerical check of Gibbs' inequality, and the decomposition identity.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def entropy(p, base=2):",
                        "    p = p[p > 0]                             # 0·log 0 = 0 convention",
                        "    return -(p * np.log(p)).sum() / np.log(base)",
                        "",
                        "def cross_entropy(p, q, base=2):",
                        "    # H(p, q) = −Σ p log q: p decides frequencies, q pays the bill",
                        "    return -(p * np.log(q)).sum() / np.log(base)",
                        "",
                        "def kl(p, q, base=2):",
                        "    mask = p > 0",
                        "    return (p[mask] * np.log(p[mask] / q[mask])).sum() / np.log(base)",
                        "",
                        "p = np.array([0.5, 0.25, 0.25])",
                        "q = np.array([1/3, 1/3, 1/3])",
                        "",
                        "print(entropy(p))                # 1.5 bits",
                        "print(cross_entropy(p, q))       # ≈ 1.585 bits (log₂3)",
                        "print(kl(p, q))                  # ≈ 0.085 bits",
                        "# decomposition: H(p,q) = H(p) + KL(p‖q)",
                        "print(np.isclose(cross_entropy(p, q), entropy(p) + kl(p, q)))  # True",
                        "",
                        "# Gibbs' inequality, empirically: KL ≥ 0 over random q",
                        "rng = np.random.default_rng(0)",
                        "qs = rng.dirichlet(np.ones(3), size=10_000)",
                        "print(min(kl(p, qq) for qq in qs) >= 0)   # True — and min ≈ 0 near q = p"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The PyTorch loss idioms — with the two traps every student hits once: CrossEntropyLoss takes raw logits, and kl_div takes log-probabilities as its first argument.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn.functional as F",
                        "",
                        "logits = torch.tensor([[2.0, 0.5, -1.0]])   # raw scores, NOT probabilities",
                        "target = torch.tensor([0])",
                        "",
                        "loss = F.cross_entropy(logits, target)       # softmax + NLL, fused & stable",
                        "print(loss)                                   # −log softmax(logits)[0]",
                        "",
                        "# KL divergence between distributions:",
                        "p = torch.tensor([0.5, 0.25, 0.25])",
                        "q = torch.tensor([1/3, 1/3, 1/3])",
                        "print(F.kl_div(q.log(), p, reduction='sum'))  # KL(p‖q): input=log q, target=p",
                        "",
                        "# scipy equivalent:",
                        "# from scipy.stats import entropy as scipy_entropy",
                        "# scipy_entropy(p, q)                         # also KL(p‖q), in nats"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "A weather station: reality is p = (rain 0.5, cloud 0.25, sun 0.25); your model says q = (1/3, 1/3, 1/3).",
                "steps": [
                    "H(p) = −[0.5 log₂ 0.5 + 2·0.25 log₂ 0.25] = 0.5 + 1.0 = 1.5 bits — reality's intrinsic uncertainty.",
                    "H(p, q) = −[0.5 + 0.25 + 0.25]·log₂(1/3) = log₂ 3 ≈ 1.585 bits — your average surprise with the wrong model.",
                    "KL(p‖q) = 1.585 − 1.5 = 0.085 bits — the exact price of assuming uniform weather.",
                    "Reverse direction: KL(q‖p) = (1/3)log₂(⅓/0.5) + (2/3)log₂(⅓/0.25) ≈ −0.195 + 0.277 = 0.082 bits ≠ 0.085: asymmetry, visible in a 3-outcome example.",
                    "A classifier that assigns the true class probability 0.01 pays −log₂ 0.01 ≈ 6.64 bits for that one example — about as much as four ordinary examples combined. Confidence is expensive when wrong."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Entropy computations and 'why cross-entropy rather than accuracy' arguments both appear on past papers — the corollary of Gibbs' inequality is the model answer.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Hard: information-theory derivation parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on entropy bookkeeping and loss design. Each opens in the code editor.",
                "problems": [
                    "information-theory-implementation-task",
                    "decision-trees-implementation-task",
                    "logistic-regression-implementation-task"
                ]
            }
        ]
    },
    "nlp-foundations": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Before a model can read, text must become numbers. This module covers the classical pipeline — tokenization, bag-of-words, TF-IDF — and the idea that changed the field: learned word embeddings, where a word's meaning is a dense vector shaped by the company it keeps.",
                    "In the Camp language chapter this page provides the representations; the language-modeling module then puts them to work generating text. The skip-gram derivation here is the syllabus's canonical 'derive the gradient of a softmax objective' exercise."
                ],
                "keyIdeas": [
                    "Tokenization decides what the atomic units of text are",
                    "TF-IDF: frequent-in-this-document, rare-across-documents",
                    "Distributional hypothesis: context defines meaning",
                    "Skip-gram: predict context words from the center word",
                    "Cosine similarity in embedding space tracks semantic similarity"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "Softmax gradients and expectation notation carry the derivation.",
                "links": [
                    { "label": "Probability and Statistics", "module": "probability-statistics" },
                    { "label": "Neural Network Fundamentals", "module": "neural-networks" },
                    { "label": "Information Theory for ML", "module": "information-theory" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "TF-IDF. For term t in document d within corpus D: tf-idf(t, d) = tf(t, d) · log(|D|/df(t)), where tf counts occurrences in d and df counts documents containing t. The log-IDF factor downweights words that appear everywhere ('the') and highlights words that distinguish this document.",
                    "Skip-gram. Each word w gets two vectors: v_w as a center word, u_w as a context word. Given center c, the model scores each candidate context o by u_oᵀv_c and normalizes with a softmax over the vocabulary: p(o|c) = exp(u_oᵀv_c)/Σ_w exp(u_wᵀv_c). Training maximizes Σ log p(o|c) over observed (center, context) pairs from a sliding window.",
                    "The derivation below computes ∇_{v_c} of one pair's loss. The result — observed context vector minus the model's expected context vector — is the cleanest instance of a pattern that recurs in every softmax model, including the language models of the next module."
                ],
                "math": [
                    {
                        "note": "Skip-gram gradient for one (c, o) pair:"
                    },
                    {
                        "tex": "\\ell = -\\log p(o\\mid c) = -u_o^{\\top}v_c + \\log\\sum_{w}\\exp(u_w^{\\top}v_c)"
                    },
                    {
                        "tex": "\\begin{aligned} \\nabla_{v_c}\\,\\ell &= -u_o + \\frac{\\sum_w \\exp(u_w^{\\top}v_c)\\,u_w}{\\sum_w \\exp(u_w^{\\top}v_c)} \\\\ &= -u_o + \\sum_w p(w\\mid c)\\,u_w = -u_o + \\mathbb{E}_{w\\sim p(\\cdot\\mid c)}[u_w] \\;\\blacksquare \\end{aligned}"
                    },
                    {
                        "note": "So ∇ℓ = (expected context under the model) − (observed context). The gradient step pulls v_c toward the actual context's vector u_o and pushes it away from the average of what the model currently predicts. At the optimum, model expectation = data statistics — the same moment matching as p − y in logistic regression."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The distributional hypothesis is the whole bet: 'cat' and 'dog' occur in similar contexts (chased the __, fed the __), so a model forced to predict contexts must give them similar vectors. Meaning is not annotated anywhere — it precipitates out of co-occurrence statistics under the pressure of the objective.",
                    "The gradient's form explains the geometry that famously emerges (king − man + woman ≈ queen): words are pulled toward their contexts and away from everything else, so directions in the space come to encode the contexts' shared attributes — gender, tense, country-capital — as approximately linear structure.",
                    "TF-IDF is still worth knowing: on small contest datasets, TF-IDF + logistic regression is a brutally strong text baseline, trains in seconds, and gives you a defensible number before any neural model finishes its first epoch."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A tiny skip-gram trained with the derived gradient — full softmax over a toy vocabulary, in NumPy.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "corpus = ('the cat chased the mouse . the dog chased the cat . '",
                        "          'the mouse ate cheese . the dog ate meat .').split()",
                        "vocab = sorted(set(corpus)); idx = {w: i for i, w in enumerate(vocab)}",
                        "V, d = len(vocab), 16",
                        "",
                        "pairs = [(idx[corpus[i]], idx[corpus[j]])           # (center, context)",
                        "         for i in range(len(corpus))",
                        "         for j in range(max(0, i-2), min(len(corpus), i+3)) if j != i]",
                        "",
                        "rng = np.random.default_rng(0)",
                        "Vc = rng.normal(0, 0.1, (V, d))    # center vectors  v_w",
                        "U  = rng.normal(0, 0.1, (V, d))    # context vectors u_w",
                        "",
                        "for epoch in range(300):",
                        "    for c, o in pairs:",
                        "        scores = U @ Vc[c]                      # u_wᵀv_c for all w",
                        "        p = np.exp(scores - scores.max()); p /= p.sum()   # softmax",
                        "        # ∇_{v_c} = E_p[u] − u_o   (the derivation)",
                        "        gv = p @ U - U[o]",
                        "        # ∇_{u_w} = (p_w − 1[w=o]) v_c",
                        "        gU = np.outer(p, Vc[c]); gU[o] -= Vc[c]",
                        "        Vc[c] -= 0.05 * gv; U -= 0.05 * gU",
                        "",
                        "def most_similar(w):",
                        "    v = Vc[idx[w]] / np.linalg.norm(Vc[idx[w]])",
                        "    sims = (Vc / np.linalg.norm(Vc, axis=1, keepdims=True)) @ v",
                        "    return [vocab[i] for i in np.argsort(-sims)[1:4]]",
                        "",
                        "print(most_similar('cat'))    # 'dog' and 'mouse' rank high: shared contexts"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The production idioms: sklearn's TF-IDF for the classical pipeline, and an nn.Embedding layer as the neural one.",
                "code": {
                    "language": "python",
                    "lines": [
                        "from sklearn.feature_extraction.text import TfidfVectorizer",
                        "from sklearn.linear_model import LogisticRegression",
                        "from sklearn.pipeline import make_pipeline",
                        "",
                        "docs = ['the cat chased the mouse', 'the dog chased the cat',",
                        "        'stocks fell sharply today', 'markets rallied after the report']",
                        "labels = [0, 0, 1, 1]                       # animals vs finance",
                        "",
                        "clf = make_pipeline(TfidfVectorizer(), LogisticRegression())",
                        "clf.fit(docs, labels)",
                        "print(clf.predict(['the cat ate cheese']))  # [0]",
                        "",
                        "# neural side: embeddings are just a trainable lookup table",
                        "import torch.nn as nn",
                        "emb = nn.Embedding(num_embeddings=5000, embedding_dim=64)",
                        "# ids (batch, seq) → vectors (batch, seq, 64); trained by the task loss"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "TF-IDF by hand on three one-line documents: d₁ = 'cat sat', d₂ = 'cat ran', d₃ = 'dog ran fast'.",
                "steps": [
                    "Document frequencies over |D| = 3 docs: df(cat) = 2, df(ran) = 2, df(sat) = df(dog) = df(fast) = 1.",
                    "IDF (natural log): idf(cat) = ln(3/2) ≈ 0.405; idf(sat) = ln 3 ≈ 1.099.",
                    "d₁ scores: tf-idf(cat, d₁) = 1·0.405 = 0.405; tf-idf(sat, d₁) = 1·1.099 = 1.099 — 'sat' distinguishes d₁ more than 'cat' does, despite equal counts.",
                    "Similarity: d₁ and d₂ share only 'cat' (low IDF) → small cosine; d₂ and d₃ share 'ran' (also low) — the vectors correctly encode that no pair is strongly similar.",
                    "Now the contrast with embeddings: TF-IDF calls 'cat' and 'dog' orthogonal (different tokens, similarity 0); skip-gram, seeing them in interchangeable contexts, makes them neighbors. That single difference is why embeddings generalize across words and TF-IDF cannot."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Text problems on past papers reward a fast TF-IDF baseline first, embeddings second — practice that order.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Hard: text classification and embedding parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on text pipelines and representations. Each opens in the code editor.",
                "problems": [
                    "nlp-foundations-implementation-task",
                    "nlp-generative-implementation-task",
                    "information-theory-implementation-task"
                ]
            }
        ]
    },
    "nlp-generative": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "A language model assigns probability to text. The autoregressive factorization — predict each token given everything before it — turns that into a supervised learning problem trained with cross-entropy, whose exponent is perplexity. Decoding strategies then turn the trained distribution back into text.",
                    "In the advanced generative chapter, this module is where the transformer, embeddings, and information theory converge into a working generative system: a character-level transformer LM you train end to end."
                ],
                "keyIdeas": [
                    "p(x₁..x_T) = Π_t p(x_t | x_<t) — exact, by the chain rule of probability",
                    "Training: cross-entropy on next-token prediction, causal mask",
                    "Perplexity = exp(average NLL): effective branching factor",
                    "Decoding: greedy, temperature, top-k — a diversity/quality dial",
                    "The same recipe scales from toy char-LMs to frontier models"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "The model is a transformer; the loss is cross-entropy; the inputs are embeddings.",
                "links": [
                    { "label": "Transformer Fundamentals", "module": "transformer-fundamentals" },
                    { "label": "NLP Foundations and Embeddings", "module": "nlp-foundations" },
                    { "label": "Information Theory for ML", "module": "information-theory" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "Factorization. The probability chain rule gives p(x₁,…,x_T) = Π_t p(x_t|x_<t) exactly — no independence assumption. A language model is any parameterization of the conditionals p(x_t|x_<t); a causal transformer computes all T of them in one parallel forward pass, the mask guaranteeing position t sees only positions < t.",
                    "Training loss is the negative log of the factorization: L = −(1/T)Σ_t log p(x_t|x_<t) — exactly cross-entropy between the data's next-token distribution and the model's, so everything from information theory applies: minimizing it pulls the model toward the true conditional distribution.",
                    "Perplexity, derived below, is exp(L): the geometric-mean inverse probability of the data, interpretable as 'how many equally-likely choices per token' the model effectively faces. Decoding with temperature τ rescales logits before the softmax — τ → 0 recovers argmax (greedy), τ = 1 samples the model's own distribution, τ > 1 flattens it."
                ],
                "math": [
                    {
                        "note": "Perplexity from average negative log-likelihood (nats per token):"
                    },
                    {
                        "tex": "L = -\\frac{1}{T}\\sum_{t}\\log p(x_t\\mid x_{<t}), \\qquad \\mathrm{PPL} = e^{L} = \\Big(\\prod_t p_t\\Big)^{-1/T}"
                    },
                    {
                        "note": "— the geometric-mean inverse probability. Sanity checks: a uniform model over V tokens has p_t = 1/V, so L = log V and PPL = V ('choosing among V options'); a perfect model has p_t = 1 and PPL = 1. ∎"
                    },
                    {
                        "note": "Temperature:"
                    },
                    {
                        "tex": "p_{\\tau}(w) \\propto \\exp(z_w/\\tau): \\qquad \\tau\\to 0\\text{ — greedy argmax}, \\quad \\tau=1\\text{ — the trained distribution}, \\quad \\tau>1\\text{ — flatter, more adventurous}"
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "Next-token prediction sounds too simple to be intelligence-shaped, but the factorization is exact: anything that assigns good probability to whole texts must implicitly model whatever those texts depend on — syntax, facts, style. The objective is humble; the identity makes it complete.",
                    "Perplexity as branching factor is the most honest way to read LM numbers: PPL 40 means the model is, on average, as uncertain as a fair 40-sided die per token. A character model with PPL ~3 has essentially learned English spelling (about 3 plausible next letters at a time).",
                    "Decoding is a separate craft from modeling: greedy is repetitive because the argmax path is not the highest-probability sequence; sampling restores diversity but risks derailment; top-k/temperature are compromises. The model defines the distribution — decoding decides how to walk it."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A complete character-level transformer LM in PyTorch — embeddings, causal blocks, training, and sampling — small enough to train on a laptop.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "import torch.nn.functional as F",
                        "",
                        "text = open('input.txt').read()          # any text corpus",
                        "chars = sorted(set(text)); V = len(chars)",
                        "stoi = {c: i for i, c in enumerate(chars)}",
                        "data = torch.tensor([stoi[c] for c in text])",
                        "",
                        "block, d_model = 64, 128",
                        "",
                        "class CharLM(nn.Module):",
                        "    def __init__(self):",
                        "        super().__init__()",
                        "        self.tok = nn.Embedding(V, d_model)",
                        "        self.pos = nn.Embedding(block, d_model)",
                        "        layer = nn.TransformerEncoderLayer(d_model, 4, 4*d_model,",
                        "                                           batch_first=True, norm_first=True)",
                        "        self.blocks = nn.TransformerEncoder(layer, num_layers=2)",
                        "        self.head = nn.Linear(d_model, V)     # logits over next char",
                        "",
                        "    def forward(self, ix):",
                        "        B, T = ix.shape",
                        "        x = self.tok(ix) + self.pos(torch.arange(T))",
                        "        mask = nn.Transformer.generate_square_subsequent_mask(T)",
                        "        return self.head(self.blocks(x, mask=mask))  # (B, T, V)",
                        "",
                        "model, opt = CharLM(), None",
                        "opt = torch.optim.AdamW(model.parameters(), lr=3e-4)",
                        "for step in range(2000):",
                        "    i = torch.randint(len(data) - block - 1, (32,))",
                        "    xb = torch.stack([data[j:j+block] for j in i])",
                        "    yb = torch.stack([data[j+1:j+block+1] for j in i])   # shifted by one",
                        "    loss = F.cross_entropy(model(xb).reshape(-1, V), yb.reshape(-1))",
                        "    opt.zero_grad(); loss.backward(); opt.step()",
                        "",
                        "print('perplexity:', loss.exp().item())   # PPL = exp(L), from Theory"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "Sampling from the trained model with temperature and top-k — the decoding dial in code.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn.functional as F",
                        "",
                        "@torch.no_grad()",
                        "def generate(model, seed_ix, n_new=200, temperature=0.8, top_k=20):",
                        "    ix = seed_ix                                  # (1, T₀)",
                        "    for _ in range(n_new):",
                        "        logits = model(ix[:, -64:])[:, -1, :]     # last position's logits",
                        "        logits = logits / temperature              # p ∝ exp(z/τ)",
                        "        if top_k:",
                        "            v, _ = torch.topk(logits, top_k)",
                        "            logits[logits < v[:, [-1]]] = -float('inf')  # keep k best",
                        "        probs = F.softmax(logits, dim=-1)",
                        "        nxt = torch.multinomial(probs, 1)          # sample",
                        "        ix = torch.cat([ix, nxt], dim=1)",
                        "    return ix",
                        "",
                        "# temperature=0.01 → near-greedy, repetitive but safe",
                        "# temperature=1.2, top_k=None → creative, occasionally incoherent"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "Perplexity by hand. A model assigns the 4-token sentence probabilities 0.5, 0.25, 0.125, 0.5 to the correct next tokens.",
                "steps": [
                    "Log-probs (base 2): −1, −2, −3, −1. Average NLL = 7/4 = 1.75 bits per token.",
                    "Perplexity = 2^1.75 ≈ 3.36 — the model behaves like a fair 3.36-sided die per token.",
                    "Improve one prediction: if the 0.125 becomes 0.5, average NLL = 5/4 and PPL = 2^1.25 ≈ 2.38.",
                    "Temperature check on logits (2, 1, 0): τ = 1 → softmax ≈ (0.665, 0.245, 0.090); τ = 0.5 → (0.867, 0.117, 0.016) — sharper; τ = 2 → (0.506, 0.307, 0.186) — flatter. Same model, three different generators.",
                    "This is the entire evaluation-and-decoding toolkit for any LM question on a paper."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "LM problems combine everything downstream of Round 1 — expect to justify the loss, report perplexity, and defend a decoding choice.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Hard: sequence modeling and generation parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on sequence models and generation. Each opens in the code editor.",
                "problems": [
                    "nlp-generative-implementation-task",
                    "transformer-fundamentals-implementation-task",
                    "nlp-foundations-implementation-task"
                ]
            }
        ]
    },
    "generative-modeling": {
        "anchors": ANCHORS,
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": [
                    "Generative models learn a distribution well enough to sample from it. The syllabus's three families each solve the intractability of p(x) differently: VAEs maximize a tractable lower bound (the ELBO), GANs replace likelihood with an adversarial game, and diffusion models learn to reverse a gradual noising process.",
                    "This is the capstone of the guide: the ELBO derivation uses information theory, the optimal-discriminator proof is a clean calculus argument, and the implementations exercise every PyTorch skill from earlier modules."
                ],
                "keyIdeas": [
                    "VAE: encoder q(z|x), decoder p(x|z), maximize the ELBO",
                    "ELBO = reconstruction − KL(q(z|x) ‖ p(z))",
                    "GAN: G forges, D detects; optimal D reveals a density ratio",
                    "Diffusion: noise forward, learn to denoise backward",
                    "Each family trades sample quality, stability, and likelihood access differently"
                ]
            },
            {
                "id": "prerequisites",
                "title": "Prerequisites",
                "body": "The ELBO needs KL fluency; the models are autoencoders and CNNs at heart.",
                "links": [
                    { "label": "Autoencoders and Representation Learning", "module": "autoencoders-representation" },
                    { "label": "Information Theory for ML", "module": "information-theory" },
                    { "label": "Convolutional Neural Networks", "module": "convolutional-neural-networks" }
                ]
            },
            {
                "id": "theory",
                "title": "Theory",
                "body": [
                    "VAE. Latent-variable model p(x) = ∫ p(x|z)p(z)dz — intractable to maximize directly. Introduce an approximate posterior q(z|x) and derive (below) the evidence lower bound: log p(x) ≥ E_q[log p(x|z)] − KL(q(z|x)‖p(z)). The first term rewards reconstruction; the second keeps the code distribution anchored to the prior so that sampling z ~ p(z) at generation time lands where the decoder has been trained. The reparameterization trick (z = μ + σ⊙ε, ε ~ N(0,I)) makes the expectation differentiable.",
                    "GAN. Generator G maps noise to samples; discriminator D estimates the probability its input is real. The minimax objective is min_G max_D E_{x~p_data}[log D(x)] + E_{z}[log(1 − D(G(z)))]. The derivation below finds the optimal discriminator in closed form: D*(x) = p_data(x)/(p_data(x) + p_g(x)) — at which point G's objective becomes (up to constants) the Jensen-Shannon divergence between p_data and p_g, minimized exactly when the generator matches the data.",
                    "Diffusion (conceptual level). Forward: add Gaussian noise over many steps until data becomes pure noise. Backward: train a network to predict the noise added at each step; generating means starting from noise and iteratively denoising. Training reduces to a simple regression — predict ε from the noisy input — which is why diffusion is stable where GANs are temperamental."
                ],
                "math": [
                    {
                        "note": "ELBO derivation (Jensen's inequality route):"
                    },
                    {
                        "tex": "\\begin{aligned} \\log p(x) &= \\log\\!\\int p(x\\mid z)\\,p(z)\\,dz = \\log\\,\\mathbb{E}_{q(z\\mid x)}\\Big[\\frac{p(x\\mid z)\\,p(z)}{q(z\\mid x)}\\Big] && \\text{(multiply/divide by } q\\text{)} \\\\ &\\ge \\mathbb{E}_{q}\\Big[\\log\\frac{p(x\\mid z)\\,p(z)}{q(z\\mid x)}\\Big] && \\text{(Jensen: log concave)} \\\\ &= \\mathbb{E}_{q}\\big[\\log p(x\\mid z)\\big] - \\operatorname{KL}\\big(q(z\\mid x)\\,\\Vert\\,p(z)\\big) =: \\mathrm{ELBO} \\;\\blacksquare \\end{aligned}"
                    },
                    {
                        "note": "Gap = KL(q(z|x) ‖ p(z|x)) ≥ 0: the bound is tight iff q is the true posterior."
                    },
                    {
                        "note": "Optimal GAN discriminator:"
                    },
                    {
                        "tex": "V(D) = \\int \\big[\\,p_{\\text{data}}(x)\\log D(x) + p_g(x)\\log(1-D(x))\\,\\big]\\,dx"
                    },
                    {
                        "note": "Pointwise, maximize a log t + b log(1 − t):"
                    },
                    {
                        "tex": "\\frac{d}{dt}\\big[a\\log t + b\\log(1-t)\\big] = \\frac{a}{t} - \\frac{b}{1-t} = 0 \\;\\Longrightarrow\\; t^* = \\frac{a}{a+b}, \\qquad D^*(x) = \\frac{p_{\\text{data}}(x)}{p_{\\text{data}}(x)+p_g(x)} \\;\\blacksquare"
                    },
                    {
                        "note": "At D*: V = 2·JSD(p_data ‖ p_g) − log 4 — minimized iff p_g = p_data."
                    }
                ]
            },
            {
                "id": "intuition",
                "title": "Intuition",
                "body": [
                    "The ELBO is a contract between two wishes: reconstruct x faithfully (use the code, be informative) and keep codes distributed like the prior (stay samplable). Drop the KL term and the model becomes a plain autoencoder whose latent space has holes — good reconstruction, garbage samples. The KL is what makes 'decode random noise' produce data.",
                    "The optimal-discriminator result reframes what a GAN is: D is secretly estimating the density ratio between data and fakes, and G is doing gradient descent on a divergence it never computes explicitly. The instability folklore also drops out: when fakes are terrible, D* saturates near 1, its gradient toward G vanishes, and training stalls — motivating every practical GAN trick.",
                    "Diffusion succeeds by never asking one network to make an image in a single heroic step; it asks for thousands of tiny denoising corrections, each an easy regression. Stability through modesty."
                ]
            },
            {
                "id": "from-scratch",
                "title": "From-Scratch Implementation",
                "body": "A working VAE on digit images in PyTorch — every loss line annotated with its term in the ELBO.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "import torch.nn.functional as F",
                        "from sklearn.datasets import load_digits",
                        "",
                        "X = torch.tensor(load_digits().data.astype('float32') / 16.0)  # (1797, 64)",
                        "",
                        "class VAE(nn.Module):",
                        "    def __init__(self, d=64, k=8):",
                        "        super().__init__()",
                        "        self.enc = nn.Sequential(nn.Linear(d, 128), nn.ReLU())",
                        "        self.mu, self.logvar = nn.Linear(128, k), nn.Linear(128, k)",
                        "        self.dec = nn.Sequential(nn.Linear(k, 128), nn.ReLU(),",
                        "                                 nn.Linear(128, d), nn.Sigmoid())",
                        "",
                        "    def forward(self, x):",
                        "        h = self.enc(x)",
                        "        mu, logvar = self.mu(h), self.logvar(h)",
                        "        eps = torch.randn_like(mu)",
                        "        z = mu + torch.exp(0.5 * logvar) * eps   # reparameterization trick",
                        "        return self.dec(z), mu, logvar",
                        "",
                        "model = VAE()",
                        "opt = torch.optim.Adam(model.parameters(), lr=1e-3)",
                        "for epoch in range(200):",
                        "    xhat, mu, logvar = model(X)",
                        "    recon = F.binary_cross_entropy(xhat, X, reduction='sum')  # −E_q[log p(x|z)]",
                        "    # KL(N(μ,σ²) ‖ N(0,I)) has a closed form:",
                        "    kl = -0.5 * torch.sum(1 + logvar - mu.pow(2) - logvar.exp())",
                        "    loss = recon + kl                          # = −ELBO",
                        "    opt.zero_grad(); loss.backward(); opt.step()",
                        "",
                        "# generation = decode prior samples: works BECAUSE of the KL term",
                        "samples = model.dec(torch.randn(16, 8))",
                        "print(samples.shape)                           # (16, 64): new digits"
                    ]
                }
            },
            {
                "id": "library",
                "title": "Library Usage",
                "body": "The GAN training idiom in PyTorch — the alternating loop is the 'library pattern' to know; the derivation explains its failure modes.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "G = nn.Sequential(nn.Linear(16, 64), nn.ReLU(), nn.Linear(64, 64))",
                        "D = nn.Sequential(nn.Linear(64, 64), nn.LeakyReLU(0.2),",
                        "                  nn.Linear(64, 1))            # logit: real vs fake",
                        "optG = torch.optim.Adam(G.parameters(), lr=2e-4, betas=(0.5, 0.999))",
                        "optD = torch.optim.Adam(D.parameters(), lr=2e-4, betas=(0.5, 0.999))",
                        "bce = nn.BCEWithLogitsLoss()",
                        "",
                        "def train_step(real):",
                        "    B = real.size(0)",
                        "    z = torch.randn(B, 16)",
                        "    fake = G(z)",
                        "    # --- D step: push D(real)→1, D(fake)→0 ---",
                        "    lossD = bce(D(real), torch.ones(B, 1)) + \\",
                        "            bce(D(fake.detach()), torch.zeros(B, 1))  # detach: don't train G here",
                        "    optD.zero_grad(); lossD.backward(); optD.step()",
                        "    # --- G step: non-saturating loss, fool D ---",
                        "    lossG = bce(D(fake), torch.ones(B, 1))",
                        "    optG.zero_grad(); lossG.backward(); optG.step()",
                        "    return lossD.item(), lossG.item()"
                    ]
                }
            },
            {
                "id": "worked-example",
                "title": "Worked Example",
                "body": "The optimal discriminator, numerically. At a point x, suppose p_data(x) = 0.3 and p_g(x) = 0.1.",
                "steps": [
                    "D*(x) = 0.3/(0.3 + 0.1) = 0.75 — the discriminator should be 75% sure this x is real, matching the 3:1 density ratio.",
                    "If the generator improves until p_g(x) = 0.3, D*(x) = 0.5 — at equilibrium the discriminator is reduced to coin-flipping, exactly the JSD-minimum condition.",
                    "VAE side: KL(N(μ, σ²)‖N(0,1)) for one dimension with μ = 1, σ = 0.5: KL = −½(1 + ln 0.25 − 1 − 0.25) = −½(ln 0.25 − 0.25) ≈ 0.818 nats.",
                    "With μ = 0, σ = 1: KL = 0 — codes indistinguishable from the prior cost nothing, but then reconstruction must carry all the information. The tug-of-war in one number.",
                    "These two computations — a density ratio and a KL — are the standard past-paper checks that you understand the objectives rather than just the training loops."
                ]
            },
            {
                "id": "further-practice",
                "title": "Further Practice",
                "body": "Generative questions are the deepest on any paper — they braid probability, information theory, and implementation. The two derivations here are the ones to know cold.",
                "links": [
                    { "label": "USAAIO Past Problems", "href": "https://www.usaaio.org/past-problems", "note": "Very Hard: generative modeling parts" }
                ]
            },
            {
                "id": "practice-problems",
                "title": "Practice Problems",
                "body": "Bank problems on generative systems, including a multimodal stretch problem. Each opens in the code editor.",
                "problems": [
                    "generative-modeling-implementation-task",
                    "autoencoders-representation-implementation-task",
                    "multimodal-learning-implementation-task"
                ]
            }
        ]
    }
  };

  window.USAAIO_LESSONS = { lessons };
})();
