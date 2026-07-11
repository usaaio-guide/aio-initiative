(function () {
  const lessons = {
    "orientation": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns USAAIO Orientation into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Map each round to skills",
                    "Set up a study notebook",
                    "Read official rules before registering",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For USAAIO Orientation, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for USAAIO Orientation usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking USAAIO Orientation complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "orientation-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying USAAIO Orientation, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "notebooks-markdown": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Colab, Markdown, and Explanations into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Use equations in markdown",
                    "Explain assumptions",
                    "Keep outputs reproducible",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Colab, Markdown, and Explanations, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Colab, Markdown, and Explanations usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Colab, Markdown, and Explanations complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "notebooks-markdown-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Colab, Markdown, and Explanations, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "python-core": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Python for Modeling into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Debug with small inputs",
                    "Use list and dict patterns",
                    "Write testable functions",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Python for Modeling, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Python for Modeling usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Python for Modeling complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "python-core-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Python for Modeling, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "vectors-matrices": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Vectors and Matrix Operations into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute vector and matrix expressions",
                    "Track shapes before multiplying",
                    "Use norms and distances as model ingredients",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Vectors and Matrix Operations, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Vectors and Matrix Operations usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Vectors and Matrix Operations complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "vectors-matrices-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Vectors and Matrix Operations, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "linear-transformations-eigen": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Linear Transformations and Eigenvectors into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Explain a matrix as a transformation",
                    "Recognize eigenvector equations",
                    "Connect eigenvectors to variance and dynamics",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Linear Transformations and Eigenvectors, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Linear Transformations and Eigenvectors usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Linear Transformations and Eigenvectors complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "linear-transformations-eigen-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Linear Transformations and Eigenvectors, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "linear-algebra": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Linear Algebra for AI Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Create a shape checklist",
                    "Explain PCA geometry at a high level",
                    "Debug common matrix mistakes",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Linear Algebra for AI Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Linear Algebra for AI Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Linear Algebra for AI Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "linear-algebra-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Linear Algebra for AI Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "matrix-calculus": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Matrix Calculus and Backprop Derivation into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Identify Jacobian and Hessian shapes",
                    "Differentiate vectorized losses",
                    "Trace backpropagation through a computation graph",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Matrix Calculus and Backprop Derivation, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Matrix Calculus and Backprop Derivation usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "gradient = compute_gradient(parameters)",
                        "parameters = parameters - learning_rate * gradient"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Matrix Calculus and Backprop Derivation complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "matrix-calculus-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Matrix Calculus and Backprop Derivation, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "probability-statistics": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Probability and Statistics into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute expectations and variances",
                    "Use Bayes theorem",
                    "Connect sampling to model evaluation",
                    "Name the random variable before computing",
                    "Interpret every probability in words"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Probability and Statistics, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Probability and Statistics usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "posterior = likelihood * prior / evidence",
                        "expected_value = sum(value * prob for value, prob in distribution)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Probability and Statistics complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "probability-statistics-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Probability and Statistics, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "calculus-foundations": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Calculus for Learning Algorithms into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Differentiate scalar and multivariable functions",
                    "Use the chain rule in model losses",
                    "Explain gradient direction",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Calculus for Learning Algorithms, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Calculus for Learning Algorithms usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "gradient = compute_gradient(parameters)",
                        "parameters = parameters - learning_rate * gradient"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Calculus for Learning Algorithms complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "calculus-foundations-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Calculus for Learning Algorithms, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "data-processing": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Data Processing and Features into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Clean tabular features",
                    "Choose encoding and scaling steps",
                    "Split data without leakage",
                    "Fit preprocessing only on training data",
                    "Keep every transformation reproducible"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Data Processing and Features, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Data Processing and Features usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "train = data.sample(frac=0.8, random_state=0)",
                        "valid = data.drop(train.index)",
                        "mean = train[numeric_cols].mean()",
                        "std = train[numeric_cols].std()",
                        "train[numeric_cols] = (train[numeric_cols] - mean) / std"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Data Processing and Features complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "data-processing-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Data Processing and Features, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "numpy-pandas": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns NumPy, pandas, and Plotting into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Vectorize operations",
                    "Clean tabular data",
                    "Plot residuals and confusion matrices",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For NumPy, pandas, and Plotting, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for NumPy, pandas, and Plotting usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "train = data.sample(frac=0.8, random_state=0)",
                        "valid = data.drop(train.index)",
                        "mean = train[numeric_cols].mean()",
                        "std = train[numeric_cols].std()",
                        "train[numeric_cols] = (train[numeric_cols] - mean) / std"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking NumPy, pandas, and Plotting complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "numpy-pandas-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying NumPy, pandas, and Plotting, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "classical-ml-overview": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Classical Machine Learning Overview into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Separate regression from classification",
                    "Choose a baseline model",
                    "Describe train and validation loops",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Classical Machine Learning Overview, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Classical Machine Learning Overview usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Classical Machine Learning Overview complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "classical-ml-overview-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Classical Machine Learning Overview, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "linear-regression": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Linear Regression into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Derive the least-squares gradient",
                    "Implement a linear baseline",
                    "Interpret coefficients and residual plots",
                    "State the loss function",
                    "Separate model score from decision threshold"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Linear Regression, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Linear Regression usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def mse_gradient(X, y, w):",
                        "    prediction = X @ w",
                        "    return (2 / len(y)) * X.T @ (prediction - y)",
                        "",
                        "w = w - learning_rate * mse_gradient(X, y, w)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Linear Regression complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "linear-regression-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Linear Regression, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "logistic-regression": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Logistic Regression into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Explain logits and probabilities",
                    "Compute binary cross entropy",
                    "Choose a classification threshold",
                    "State the loss function",
                    "Separate model score from decision threshold"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Logistic Regression, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Logistic Regression usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def sigmoid(z):",
                        "    return 1 / (1 + np.exp(-z))",
                        "",
                        "def predict_proba(X, w):",
                        "    return sigmoid(X @ w)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Logistic Regression complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "logistic-regression-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Logistic Regression, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "knn": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns k-Nearest Neighbors into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Implement kNN prediction",
                    "Explain why scaling matters",
                    "Choose k with validation",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For k-Nearest Neighbors, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for k-Nearest Neighbors usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "def nearest_label(X_train, y_train, x):",
                        "    distances = np.linalg.norm(X_train - x, axis=1)",
                        "    return y_train[np.argmin(distances)]"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking k-Nearest Neighbors complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "knn-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying k-Nearest Neighbors, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "decision-trees": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Decision Trees into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute a simple split score",
                    "Trace a prediction path",
                    "Explain overfitting in deep trees",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Decision Trees, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Decision Trees usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def split_rows(rows, feature, threshold):",
                        "    left = [row for row in rows if row[feature] <= threshold]",
                        "    right = [row for row in rows if row[feature] > threshold]",
                        "    return left, right"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Decision Trees complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "decision-trees-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Decision Trees, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "random-forests": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Random Forests into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Explain bagging",
                    "Compare a tree to a forest",
                    "Use feature importance carefully",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Random Forests, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Random Forests usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "predictions = [tree.predict(x) for tree in forest]",
                        "final_prediction = max(set(predictions), key=predictions.count)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Random Forests complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "random-forests-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Random Forests, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "gradient-boosting": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Gradient Boosting Intuition into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Describe boosting as sequential correction",
                    "Explain learning rate and depth tradeoffs",
                    "Compare boosting with random forests",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Gradient Boosting Intuition, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Gradient Boosting Intuition usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "prediction = initial_value",
                        "for weak_model in weak_models:",
                        "    prediction += learning_rate * weak_model(x)",
                        "return prediction"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Gradient Boosting Intuition complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "gradient-boosting-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Gradient Boosting Intuition, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "neural-networks": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Neural Networks into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Draw a feedforward network",
                    "Choose output activations by task",
                    "Explain backpropagation intuition",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Neural Networks, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Neural Networks usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "model = nn.Sequential(",
                        "    nn.Linear(num_features, 64),",
                        "    nn.ReLU(),",
                        "    nn.Linear(64, num_classes),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Neural Networks complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "neural-networks-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Neural Networks, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "model-training": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Model Training and Generalization into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Write a training loop sketch",
                    "Diagnose overfitting and underfitting",
                    "Tune learning rate and batch size",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Model Training and Generalization, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Model Training and Generalization usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "for x_batch, y_batch in loader:",
                        "    optimizer.zero_grad()",
                        "    logits = model(x_batch)",
                        "    loss = criterion(logits, y_batch)",
                        "    loss.backward()",
                        "    optimizer.step()"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Model Training and Generalization complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "model-training-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Model Training and Generalization, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "past-problems": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Past Problem Lab into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Run timed sets",
                    "Write postmortems",
                    "Extract reusable patterns",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 1 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Past Problem Lab, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Past Problem Lab usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Past Problem Lab complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "past-problems-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Past Problem Lab, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "calculus-optimization": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Derivatives and Optimization Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Differentiate vector losses",
                    "Explain descent steps",
                    "Spot unstable updates",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Derivatives and Optimization Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Derivatives and Optimization Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "gradient = compute_gradient(parameters)",
                        "parameters = parameters - learning_rate * gradient"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Derivatives and Optimization Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "calculus-optimization-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Derivatives and Optimization Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "attention-mechanisms": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Attention Mechanisms into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute attention shapes",
                    "Explain positional information",
                    "Visualize and critique attention maps",
                    "Track sequence length, head count, and hidden dimension separately",
                    "Explain the memory cost of attention before optimizing it"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Attention Mechanisms, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Attention Mechanisms usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Attention Mechanisms complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "attention-mechanisms-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Attention Mechanisms, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "mha-gqa": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns MHA and GQA into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Separate query heads from key-value heads",
                    "Estimate KV cache savings",
                    "Explain tradeoffs in language models",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For MHA and GQA, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for MHA and GQA usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking MHA and GQA complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "mha-gqa-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying MHA and GQA, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "mla": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Multi-Head Latent Attention into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Describe latent key-value compression",
                    "Compare MLA with GQA",
                    "Reason about memory and reconstruction tradeoffs",
                    "Track sequence length, head count, and hidden dimension separately",
                    "Explain the memory cost of attention before optimizing it"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Multi-Head Latent Attention, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Multi-Head Latent Attention usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Multi-Head Latent Attention complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "mla-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Multi-Head Latent Attention, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "linear-attention-round2": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Linear Attention into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Explain why softmax attention is quadratic",
                    "Sketch a kernelized attention update",
                    "Name accuracy and stability tradeoffs",
                    "Track sequence length, head count, and hidden dimension separately",
                    "Explain the memory cost of attention before optimizing it"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Linear Attention, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Linear Attention usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Linear Attention complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "linear-attention-round2-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Linear Attention, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "advanced-linear-algebra": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Advanced Linear Algebra into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute projection intuition",
                    "Explain SVD factors",
                    "Use rank to reason about compression",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Advanced Linear Algebra, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Advanced Linear Algebra usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "X_centered = X - X.mean(axis=0)",
                        "U, S, Vt = np.linalg.svd(X_centered, full_matrices=False)",
                        "X_2d = X_centered @ Vt[:2].T"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Advanced Linear Algebra complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "advanced-linear-algebra-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Advanced Linear Algebra, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "advanced-optimization": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Optimization into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Recognize convex objectives",
                    "Compare SGD, momentum, Adam, and AdamW",
                    "Explain regularization and schedules",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Optimization, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Optimization usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "gradient = compute_gradient(parameters)",
                        "parameters = parameters - learning_rate * gradient"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Optimization complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "advanced-optimization-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Optimization, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "dimensionality-reduction": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Dimensionality Reduction into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Choose components by variance explained",
                    "Explain kernel PCA at a high level",
                    "Use reduced features responsibly",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Dimensionality Reduction, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Dimensionality Reduction usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "X_centered = X - X.mean(axis=0)",
                        "U, S, Vt = np.linalg.svd(X_centered, full_matrices=False)",
                        "X_2d = X_centered @ Vt[:2].T"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Dimensionality Reduction complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "dimensionality-reduction-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Dimensionality Reduction, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "clustering": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Clustering into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Run k-means updates",
                    "Compare clustering families",
                    "Evaluate clusters without overclaiming",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Clustering, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Clustering usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "for cluster_id in range(k):",
                        "    assigned = X[labels == cluster_id]",
                        "    centroids[cluster_id] = assigned.mean(axis=0)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Clustering complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "clustering-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Clustering, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "unsupervised": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Clustering and PCA Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Implement k-means",
                    "Explain PCA objective",
                    "Inspect clusters responsibly",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Clustering and PCA Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Clustering and PCA Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "for cluster_id in range(k):",
                        "    assigned = X[labels == cluster_id]",
                        "    centroids[cluster_id] = assigned.mean(axis=0)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Clustering and PCA Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "unsupervised-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Clustering and PCA Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "convolutional-neural-networks": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Convolutional Neural Networks into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute convolution output shapes",
                    "Explain receptive fields",
                    "Use transfer learning for image baselines",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Convolutional Neural Networks, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Convolutional Neural Networks usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "model = nn.Sequential(",
                        "    nn.Linear(num_features, 64),",
                        "    nn.ReLU(),",
                        "    nn.Linear(64, num_classes),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Convolutional Neural Networks complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "convolutional-neural-networks-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Convolutional Neural Networks, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "computer-vision-round2": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Computer Vision into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Choose a vision task formulation",
                    "Design image augmentations",
                    "Explain detection vs segmentation",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Computer Vision, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Computer Vision usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch.nn as nn",
                        "",
                        "features = nn.Sequential(",
                        "    nn.Conv2d(3, 32, kernel_size=3, padding=1),",
                        "    nn.ReLU(),",
                        "    nn.MaxPool2d(2),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Computer Vision complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "computer-vision-round2-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Computer Vision, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "transformer-fundamentals": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Transformer Fundamentals into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Trace Q, K, and V tensors",
                    "Explain encoder and decoder roles",
                    "Compute attention complexity",
                    "Track sequence length, head count, and hidden dimension separately",
                    "Explain the memory cost of attention before optimizing it"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Transformer Fundamentals, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Transformer Fundamentals usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Transformer Fundamentals complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "transformer-fundamentals-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Transformer Fundamentals, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "model-evaluation": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Model Evaluation into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Choose metrics for imbalanced data",
                    "Interpret ROC and AUC",
                    "Explain calibration",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Model Evaluation, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Model Evaluation usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Model Evaluation complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "model-evaluation-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Model Evaluation, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "autoencoders-representation": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Autoencoders and Representation Learning into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Build an encoder-decoder sketch",
                    "Explain denoising objectives",
                    "Reason about latent spaces",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Autoencoders and Representation Learning, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Autoencoders and Representation Learning usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "z = encoder(x)",
                        "reconstruction = decoder(z)",
                        "loss = reconstruction_loss(reconstruction, x)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Autoencoders and Representation Learning complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "autoencoders-representation-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Autoencoders and Representation Learning, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "classic-models": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Classic ML Models Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Choose baselines",
                    "Tune validation splits",
                    "Compare model families fairly",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Classic ML Models Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Classic ML Models Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Classic ML Models Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "classic-models-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Classic ML Models Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "sklearn-workflow": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns scikit-learn Workflow into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Prevent data leakage",
                    "Use pipelines",
                    "Report meaningful metrics",
                    "Fit preprocessing only on training data",
                    "Keep every transformation reproducible"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For scikit-learn Workflow, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for scikit-learn Workflow usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking scikit-learn Workflow complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "sklearn-workflow-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying scikit-learn Workflow, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "pytorch-basics": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns PyTorch Basics into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Write training loops",
                    "Debug tensor shapes",
                    "Use autograd intentionally",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For PyTorch Basics, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for PyTorch Basics usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "for x_batch, y_batch in loader:",
                        "    optimizer.zero_grad()",
                        "    logits = model(x_batch)",
                        "    loss = criterion(logits, y_batch)",
                        "    loss.backward()",
                        "    optimizer.step()"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking PyTorch Basics complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "pytorch-basics-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying PyTorch Basics, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "contest-strategy": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Contest Strategy and Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Prioritize tasks",
                    "Document reasoning",
                    "Leave a clean final notebook",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Round 2 students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Contest Strategy and Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Contest Strategy and Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "def solve_toy_case(inputs):",
                        "    result = []",
                        "    for item in inputs:",
                        "        result.append(process(item))",
                        "    return result"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Contest Strategy and Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "contest-strategy-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Contest Strategy and Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "backprop-mlp": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns MLPs and Backpropagation into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Derive gradients",
                    "Explain hidden layers",
                    "Train stable MLPs",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For MLPs and Backpropagation, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for MLPs and Backpropagation usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "model = nn.Sequential(",
                        "    nn.Linear(num_features, 64),",
                        "    nn.ReLU(),",
                        "    nn.Linear(64, num_classes),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking MLPs and Backpropagation complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "backprop-mlp-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying MLPs and Backpropagation, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "nlp-foundations": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Natural Language Processing into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Tokenize text",
                    "Compare sparse and dense text features",
                    "Explain embedding geometry",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Natural Language Processing, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Natural Language Processing usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "tokens = tokenizer(text)",
                        "ids = vocabulary.lookup(tokens)",
                        "embeddings = embedding_table[ids]"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Natural Language Processing complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "nlp-foundations-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Natural Language Processing, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "information-theory": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Information Theory into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute entropy for simple distributions",
                    "Interpret KL divergence",
                    "Connect cross entropy to classification",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Information Theory, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Information Theory usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "entropy = -sum(p * log2(p) for p in probs if p > 0)",
                        "cross_entropy = -sum(y_i * log(p_i) for y_i, p_i in zip(y, prediction))"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Information Theory complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "information-theory-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Information Theory, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "contrastive-learning": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Contrastive Learning into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Define positive and negative pairs",
                    "Explain InfoNCE intuition",
                    "Tune temperature conceptually",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Contrastive Learning, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Contrastive Learning usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "similarity = image_embeddings @ text_embeddings.T",
                        "targets = range(batch_size)",
                        "loss = contrastive_loss(similarity, targets)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Contrastive Learning complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "contrastive-learning-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Contrastive Learning, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "modern-cnn-architectures": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Modern CNN Architectures into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Explain residual connections",
                    "Compare CNN architecture families",
                    "Use feature pyramids conceptually",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Modern CNN Architectures, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Modern CNN Architectures usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch.nn as nn",
                        "",
                        "features = nn.Sequential(",
                        "    nn.Conv2d(3, 32, kernel_size=3, padding=1),",
                        "    nn.ReLU(),",
                        "    nn.MaxPool2d(2),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Modern CNN Architectures complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "modern-cnn-architectures-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Modern CNN Architectures, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "cnn-vision": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns CNNs and Vision Foundations Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compute convolution shapes",
                    "Build a small CNN",
                    "Explain encoder-decoder models",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For CNNs and Vision Foundations Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for CNNs and Vision Foundations Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch.nn as nn",
                        "",
                        "features = nn.Sequential(",
                        "    nn.Conv2d(3, 32, kernel_size=3, padding=1),",
                        "    nn.ReLU(),",
                        "    nn.MaxPool2d(2),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking CNNs and Vision Foundations Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "cnn-vision-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying CNNs and Vision Foundations Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "transformer-architectures": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Transformer Architectures into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compare encoder-only and decoder-only models",
                    "Explain MLM and autoregressive objectives",
                    "Pick an architecture for a task",
                    "Track sequence length, head count, and hidden dimension separately",
                    "Explain the memory cost of attention before optimizing it"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Transformer Architectures, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Transformer Architectures usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Transformer Architectures complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "transformer-architectures-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Transformer Architectures, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "transformers": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Attention and Transformers Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Derive scaled dot-product attention",
                    "Trace token shapes",
                    "Explain fine-tuning choices",
                    "Track sequence length, head count, and hidden dimension separately",
                    "Explain the memory cost of attention before optimizing it"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Attention and Transformers Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Attention and Transformers Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Attention and Transformers Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "transformers-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Attention and Transformers Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "advanced-computer-vision": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Advanced Computer Vision into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compare detection model families",
                    "Explain segmentation with UNet",
                    "Connect vision and language with CLIP",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Advanced Computer Vision, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Advanced Computer Vision usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch.nn as nn",
                        "",
                        "features = nn.Sequential(",
                        "    nn.Conv2d(3, 32, kernel_size=3, padding=1),",
                        "    nn.ReLU(),",
                        "    nn.MaxPool2d(2),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Advanced Computer Vision complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "advanced-computer-vision-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Advanced Computer Vision, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "generative-modeling": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Generative Modeling into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Compare generative model families",
                    "Explain latent variables",
                    "Describe diffusion at a high level",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Camp students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Generative Modeling, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Generative Modeling usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "noise = sample_noise(x.shape)",
                        "noisy_x = alpha * x + sigma * noise",
                        "predicted_noise = model(noisy_x, timestep)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Generative Modeling complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "generative-modeling-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Generative Modeling, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "nlp-generative": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns NLP and Generative AI Review into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Tokenize text",
                    "Compare generative models",
                    "Discuss limitations clearly",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Advanced students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For NLP and Generative AI Review, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for NLP and Generative AI Review usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "tokens = tokenizer(text)",
                        "ids = vocabulary.lookup(tokens)",
                        "embeddings = embedding_table[ids]"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking NLP and Generative AI Review complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "nlp-generative-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying NLP and Generative AI Review, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "statistical-learning": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Statistical Learning into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Derive MLE for simple models",
                    "Explain bias-variance tradeoffs",
                    "Use bootstrap reasoning",
                    "Name the random variable before computing",
                    "Interpret every probability in words"
                ],
                "note": "Stage focus: Advanced students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Statistical Learning, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Statistical Learning usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "posterior = likelihood * prior / evidence",
                        "expected_value = sum(value * prob for value, prob in distribution)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Statistical Learning complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "statistical-learning-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Statistical Learning, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "efficient-attention": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Efficient Attention Mechanisms into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Explain memory bottlenecks",
                    "Compare sparse and linear attention",
                    "Reason about long-context tradeoffs",
                    "Track sequence length, head count, and hidden dimension separately",
                    "Explain the memory cost of attention before optimizing it"
                ],
                "note": "Stage focus: Advanced students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Efficient Attention Mechanisms, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Efficient Attention Mechanisms usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import numpy as np",
                        "",
                        "scores = Q @ K.T / np.sqrt(Q.shape[-1])",
                        "weights = softmax(scores, axis=-1)",
                        "output = weights @ V"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Efficient Attention Mechanisms complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "efficient-attention-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Efficient Attention Mechanisms, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "reinforcement-learning": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Reinforcement Learning Fundamentals into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Define states, actions, rewards, and policies",
                    "Use Bellman updates",
                    "Explain exploration tradeoffs",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Advanced students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Reinforcement Learning Fundamentals, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Reinforcement Learning Fundamentals usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "target = reward + gamma * max(Q[next_state])",
                        "Q[state, action] += learning_rate * (target - Q[state, action])"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Reinforcement Learning Fundamentals complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "reinforcement-learning-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Reinforcement Learning Fundamentals, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "multimodal-learning": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Multimodal Learning into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Explain cross-modal alignment",
                    "Compare contrastive and generative multimodal objectives",
                    "Evaluate multimodal failure modes",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Advanced students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Multimodal Learning, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Multimodal Learning usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "similarity = image_embeddings @ text_embeddings.T",
                        "targets = range(batch_size)",
                        "loss = contrastive_loss(similarity, targets)"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Multimodal Learning complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "multimodal-learning-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Multimodal Learning, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    },
    "graph-neural-networks": {
        "anchors": [
            "overview",
            "explanation",
            "implementation",
            "focus-problem",
            "checkpoint"
        ],
        "sections": [
            {
                "id": "overview",
                "title": "Overview",
                "body": "This module turns Graph Neural Networks into contest-ready knowledge. Start with the core definitions, then keep asking what can be computed by hand, what can be implemented in a notebook, and what evidence would convince a grader that the method is appropriate.",
                "keyIdeas": [
                    "Write a message-passing update",
                    "Compare spatial and spectral graph methods",
                    "Choose graph tasks and metrics",
                    "Check a toy case by hand",
                    "Report the limitation of the method"
                ],
                "note": "Stage focus: Advanced students should be able to explain the idea without hiding behind library defaults."
            },
            {
                "id": "explanation",
                "title": "Explanation",
                "body": "The useful mental model is to connect formulas, shapes, and decisions. For Graph Neural Networks, write down the inputs, outputs, assumptions, and one failure mode before reaching for a library call.",
                "steps": [
                    "Define the object or model in one sentence.",
                    "Work through a two- or three-row example by hand.",
                    "Connect the result to a metric, loss, or interpretation."
                ]
            },
            {
                "id": "implementation",
                "title": "Implementation Sketch",
                "body": "A strong implementation for Graph Neural Networks usually begins with a tiny synthetic example. This keeps the code honest before you scale to a real contest dataset.",
                "code": {
                    "language": "python",
                    "lines": [
                        "import torch",
                        "import torch.nn as nn",
                        "",
                        "model = nn.Sequential(",
                        "    nn.Linear(num_features, 64),",
                        "    nn.ReLU(),",
                        "    nn.Linear(64, num_classes),",
                        ")"
                    ]
                }
            },
            {
                "id": "focus-problem",
                "title": "Focus Problem",
                "body": "Try this created practice task before marking Graph Neural Networks complete. The goal is not just the final answer; write the reasoning you would want a reviewer to see.",
                "focusProblem": "graph-neural-networks-implementation-task"
            },
            {
                "id": "checkpoint",
                "title": "Checkpoint",
                "body": "After studying Graph Neural Networks, write a short solution note: one definition, one worked example, one implementation detail, and one mistake to avoid.",
                "keyIdeas": [
                    "Can you solve a tiny instance without code?",
                    "Can you name the most likely implementation bug?",
                    "Can you explain when this topic is the wrong tool?"
                ]
            }
        ]
    }
};

  window.USAAIO_LESSONS = { lessons };
})();
