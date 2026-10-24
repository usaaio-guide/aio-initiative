"""Builds an example notebook from a module, by running every call in it.

Each module's code blocks are a list of (comment, call) pairs in document
order. This pulls them out, executes each one, and writes the value it
returns back under it as a `# ->` comment, so the notebook reads as a
transcript without anyone having to run it.

    python scripts/build-module-tour.py 1.2

Configuration per module lives in MODULES below: the setup each group of
calls needs, and any lines that are illustrative rather than runnable.
"""
import io
import json
import re
import sys
import contextlib
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content" / "1_Round_1"
NOTEBOOKS = ROOT / "notebooks"

# Sections whose code is prose-illustrative rather than a list of calls.
SKIP_SECTIONS = {"Overview", "Prerequisites", "Practice", "Gotchas"}


def extract(path, skip_sections):
    """Every (section, sub-group, comment, call) in a module, in order."""
    items, section, sub, in_block, pending = [], "", "", False, None
    buf = []
    for ln in path.read_text().split("\n"):
        if ln.startswith("## "):
            section, sub = ln[3:].strip(), ""
        m = re.match(r"^\*\*(.+?)\.?\*\*$", ln.strip())
        if m and not in_block:
            sub = m.group(1).rstrip(".")
        if ln.startswith("```python"):
            in_block, pending = True, None
            continue
        if in_block and ln.strip() == "```":
            in_block = False
            continue
        if not in_block or section in skip_sections:
            continue
        st = ln.rstrip()
        if st.strip().startswith("#") and not buf:
            pending = st.strip().lstrip("# ").strip()
        elif st.strip() or buf:
            buf.append(st)
            joined = "\n".join(buf)
            # a call can span lines; wait until the brackets close
            if sum(joined.count(o) - joined.count(c)
                   for o, c in ("()", "[]", "{}")) > 0:
                continue
            items.append({"section": section, "sub": sub,
                          "comment": pending or "", "code": joined})
            buf, pending = [], None
    return items


def comment_block(text, first, cont, width=76):
    """Render a value as comment lines, wrapping anything too wide."""
    out = []
    for i, line in enumerate(text.split("\n")):
        prefix = first if i == 0 else cont
        while len(prefix) + len(line) > width:
            cut = line.rfind(" ", 0, width - len(prefix))
            if cut <= 0:
                break
            out.append(prefix + line[:cut])
            line, prefix = line[cut + 1:], cont
        out.append(prefix + line)
    return out


def build(key, cfg, ns):
    path = next(CONTENT.glob(f"{key}-*.md"))
    items = extract(path, SKIP_SECTIONS | set(cfg.get("skip_sections", ())))
    skip_code = set(cfg.get("skip", ()))

    groups = []
    for it in items:
        if it["code"] in skip_code or any(p in it["code"] for p in cfg.get("skip_contains", ())):
            continue
        gk = (it["section"], it["sub"])
        if not groups or groups[-1][0] != gk:
            groups.append((gk, []))
        groups[-1][1].append(it)

    def run(code):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            exec(code, ns)
        return buf.getvalue()

    def md(text):
        return {"cell_type": "markdown", "metadata": {},
                "source": text.splitlines(keepends=True)}

    def code_cell(src, inline_output=False):
        # tour cells were already executed line by line to build the transcript,
        # so only the extra snippets need running here
        out = run(src) if inline_output else ""
        if inline_output and out:
            body = "\n".join("# " + l if l else "#"
                             for l in out.rstrip("\n").split("\n"))
            src = src.rstrip("\n") + "\n\n# output:\n" + body + "\n"
        return {"cell_type": "code", "execution_count": None, "metadata": {},
                "source": src.rstrip("\n").splitlines(keepends=True), "outputs": []}

    def transcript(expr):
        # some lines exist to show that they fail; the exception IS the output
        if expr in cfg.get("raises", ()):
            try:
                exec(expr, ns)
            except Exception as exc:                        # noqa: BLE001
                return [f"# -> raises {type(exc).__name__}: {exc}"]
            return ["# -> (expected this to raise, and it did not)"]
        try:
            value = eval(expr, ns)
        except SyntaxError:
            exec(expr, ns)
            return ["# -> (statement: it changes a variable rather than returning)"]
        if value is None:
            return ["# -> None"]
        return comment_block(repr(value), "# -> ", "#    ")

    cells = [md(cfg["intro"]), code_cell(cfg["preamble"])]
    exec(cfg["preamble"], ns)

    failures, section = [], None
    for (sec, sub), group in groups:
        if sec != section:
            section = sec
            cells.append(md(f"## {sec}\n"))
        if sub:
            cells.append(md(f"**{sub}.**\n"))

        # A module's own calls can mutate the shared objects (astype, sort, fillna),
        # so each group starts from the same inputs the reader sees at the top.
        if cfg.get("reset"):
            exec(cfg["reset"], ns)
        setup = cfg.get("inputs", {}).get((sec, sub)) or cfg.get("inputs", {}).get(sec, "")
        body_code = "\n".join(b["code"] for b in group)
        src = []
        if setup:
            exec(setup, ns)
            names = [n.strip() for l in setup.split("\n") if "=" in l
                     for n in l.split("=")[0].split(",")]
            used = [n for n in names if re.search(rf"\b{re.escape(n)}\b", body_code)]
            if used:
                # keep the setup block whole — a DataFrame literal spans lines
                src.append("# inputs for this group")
                src += setup.split("\n")
                for n in used:
                    src += comment_block(repr(ns[n]), f"# {n} -> ",
                                         "# " + " " * (len(n) + 4))
                src.append("")

        for i, b in enumerate(group):
            src.append(f"# {b['comment']}")
            src.append(b["code"])
            try:
                src += transcript(b["code"])
            except Exception as exc:                       # noqa: BLE001
                failures.append((sec, sub, b["code"], f"{type(exc).__name__}: {exc}"))
                src = src[:-2]
                continue
            if i < len(group) - 1:
                src.append("")
        if any(l.strip() and not l.startswith("#") for l in src):
            cells.append(code_cell("\n".join(src)))

    for title, snippet in cfg.get("extra", []):
        if cfg.get("reset"):
            exec(cfg["reset"], ns)          # the tour above leaves df elsewhere
        cells.append(md(f"## {title}\n"))
        cells.append(code_cell(snippet, inline_output=True))

    nb = {"cells": cells,
          "metadata": {"usaaio": {"module": cfg["module_id"], "title": cfg["title"],
                                  "description": cfg["description"]},
                       "kernelspec": {"display_name": "Python 3", "language": "python",
                                      "name": "python3"},
                       "language_info": {"name": "python"}},
          "nbformat": 4, "nbformat_minor": 5}
    out = NOTEBOOKS / f"{cfg['slug']}.ipynb"
    out.write_text(json.dumps(nb, indent=1) + "\n")

    code_cells = sum(1 for c in cells if c["cell_type"] == "code")
    print(f"{out.name}: {len(cells)} cells ({code_cells} code), "
          f"{sum(1 for c in cells for l in c['source'] if l.startswith('# -> '))} calls traced")
    for sec, sub, code, err in failures:
        print(f"  SKIPPED [{sec} / {sub}] {code}\n      {err}")
    return failures


def build_authored(cfg, ns):
    """Build a notebook from hand-written cells, inlining what each one prints.

    Used for modules whose code is implementations and demonstrations rather
    than a list of single calls.
    """
    def run(code):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            exec(code, ns)
        return buf.getvalue()

    cells = []
    for kind, body in cfg["cells"]:
        if kind == "md":
            cells.append({"cell_type": "markdown", "metadata": {},
                          "source": body.splitlines(keepends=True)})
            continue
        out = run(body)
        src = body.rstrip("\n")
        if out:
            shown = "\n".join("# " + l if l else "#"
                               for l in out.rstrip("\n").split("\n"))
            src += "\n\n# output:\n" + shown
        cells.append({"cell_type": "code", "execution_count": None, "metadata": {},
                      "source": src.splitlines(keepends=True), "outputs": []})

    nb = {"cells": cells,
          "metadata": {"usaaio": {"module": cfg["module_id"], "title": cfg["title"],
                                  "description": cfg["description"]},
                       "kernelspec": {"display_name": "Python 3", "language": "python",
                                      "name": "python3"},
                       "language_info": {"name": "python"}},
          "nbformat": 4, "nbformat_minor": 5}
    out_path = NOTEBOOKS / f"{cfg['slug']}.ipynb"
    out_path.write_text(json.dumps(nb, indent=1) + "\n")
    n_code = sum(1 for c in cells if c["cell_type"] == "code")
    print(f"{out_path.name}: {len(cells)} cells ({n_code} code)")


# --------------------------------------------------------------- modules ---

SMALL_DF = """df = pd.DataFrame({
    "id": [1, 2, 3, 4, 5],
    "region": ["N", "S", "N", "S", "N"],
    "name": [" Ana ", "Bo", "Cy", "Dee", "Eli"],
    "age": [34, 28, 45, 19, 52],
    "income": [52000.0, 38000.0, 91000.0, 24000.0, 67000.0],
    "units": [2, 5, 3, 1, 4],
    "price": [10.0, 12.0, 10.0, np.nan, 11.0],
})"""

GROUP_DF = """df = pd.DataFrame({
    "region": ["N", "S", "N", "S", "N"],
    "year": [2025, 2025, 2026, 2026, 2026],
    "income": [52000.0, 38000.0, 91000.0, 24000.0, 67000.0],
})"""

TEXT_DF = """df = pd.DataFrame({
    "name": [" Ana Lee ", "Bo Ray", "Cy Nguyen", "Dee Ann", "Eli Ray"],
    "code": ["NY101", "SF202", "NY303", "LA404", "NY505"],
})"""

TIME_DF = """df = pd.DataFrame({
    "date": pd.to_datetime(["2026-01-05", "2026-01-12", "2026-01-19",
                            "2026-01-26", "2026-02-02"]),
    "start": pd.to_datetime(["2026-01-01"] * 5),
    "end": pd.to_datetime(["2026-01-08", "2026-01-15", "2026-01-22",
                           "2026-01-29", "2026-02-05"]),
    "sales": [120.0, 95.0, 160.0, 80.0, 210.0],
})"""

WIDE_DF = """df = pd.DataFrame({"id": [1, 2], "m1": [10, 20], "m2": [30, 40]})"""

DTYPE_DF = """df = pd.DataFrame({
    "id": ["1", "2", "3"],
    "age": ["34", "28", "x"],
    "date": ["2026-01-05", "2026-01-12", "nope"],
    "region": ["N", "S", "N"],
})"""

JOIN_TABLES = """left = pd.DataFrame({"key": ["a", "b", "c", "d"], "x": [1, 2, 3, 4]})
right = pd.DataFrame({"key": ["b", "c", "e"], "y": [10, 20, 30]})"""

MA1_CELLS = [
 ("md", "# Vectors and Matrices - the module, run\n\n"
        "Every idea in **1.7 Vectors and Matrices**, implemented and checked on numbers "
        "small enough to verify on paper.\n\n"
        "There is nothing to solve. Each cell prints what it computes, so you can read "
        "it straight through or edit and re-run any part of it.\n"),
 ("code", "import numpy as np\n\n"
          "x = np.array([3.0, 2.0])\n"
          "y = np.array([1.0, 4.0])\n"
          'print("x =", x)\n'
          'print("y =", y)'),

 ("md", "## Adding and Scaling\n\nBoth work entry by entry.\n"),
 ("code", 'print("x + y =", x + y)\n'
          'print("2x    =", 2 * x)\n'
          'print("-x    =", -x, " (same line, opposite direction)")'),

 ("md", "## How Long a Vector Is\n\nPythagoras, written out and then from the library.\n"),
 ("code", "def length(v):\n"
          '    """The Euclidean norm, written out."""\n'
          "    return np.sqrt(np.sum(v ** 2))\n\n"
          "a = np.array([3.0, 4.0])\n"
          'print("by hand :", length(a))\n'
          'print("library :", np.linalg.norm(a))\n'
          'print("distance between x and y:", np.linalg.norm(x - y))\n\n'
          "# the other two norms\n"
          'print("l1  :", np.sum(np.abs(a)), " == ", np.linalg.norm(a, 1))\n'
          'print("linf:", np.max(np.abs(a)), " == ", np.linalg.norm(a, np.inf))'),

 ("md", "## The Dot Product\n\nMultiply matching entries, add them up.\n"),
 ("code", 'print("by hand :", sum(xi * yi for xi, yi in zip(x, y)))\n'
          'print("library :", x @ y)\n\n'
          "# a vector against itself gives its squared length\n"
          'print("x @ x        =", x @ x)\n'
          'print("length(x)**2 =", length(x) ** 2)'),

 ("md", "## What the Dot Product Tells You\n\n"
        "The sign is the useful part: positive means broadly the same way, "
        "zero means perpendicular, negative means broadly opposite.\n"),
 ("code", "def cosine(u, v):\n"
          '    """How aligned two vectors are, between -1 and 1."""\n'
          "    return (u @ v) / (length(u) * length(v))\n\n"
          "pairs = {\n"
          '    "same way   ": (np.array([1.0, 0.0]), np.array([2.0, 1.0])),\n'
          '    "right angle": (np.array([1.0, 0.0]), np.array([0.0, 1.0])),\n'
          '    "opposite   ": (np.array([1.0, 0.0]), np.array([-2.0, 1.0])),\n'
          "}\n"
          "for name, (u, v) in pairs.items():\n"
          "    c = cosine(u, v)\n"
          '    print(f"{name}  dot={u @ v:6.2f}  cos={c:6.3f}  '
          'angle={np.degrees(np.arccos(c)):6.1f} deg")'),

 ("md", "## Splitting a Vector in Two\n\n"
        "The projection onto a direction, and the leftover. "
        "This is the worked example from the module, step by step.\n"),
 ("code", "def project(v, direction):\n"
          '    """Split v into the part along `direction` and the part left over."""\n'
          "    along = (direction @ v) / (direction @ direction) * direction\n"
          "    return along, v - along\n\n"
          "w = np.array([3.0, 1.0])\n"
          "d = np.array([1.0, 1.0])\n\n"
          '# step 1: make the direction length 1\n'
          "e = d / length(d)\n"
          'print("step 1  unit direction e =", e.round(4))\n\n'
          "# step 2: how much of w lies along it\n"
          "amount = e @ w\n"
          'print("step 2  amount along e   =", round(float(amount), 4))\n\n'
          "# steps 3 and 4: the projection, and what is left\n"
          "along, left = project(w, d)\n"
          'print("step 3  projection       =", along)\n'
          'print("step 4  leftover         =", left)'),
 ("code", "# step 5: the two pieces are perpendicular\n"
          'print("leftover . e =", round(float(left @ e), 12))\n\n'
          "# step 6: so their squared lengths add back to the original\n"
          'print("|w|^2        =", length(w) ** 2)\n'
          'print("|proj|^2     =", round(length(along) ** 2, 10))\n'
          'print("|left|^2     =", round(length(left) ** 2, 10))\n'
          'print("they sum to  =", round(length(along) ** 2 + length(left) ** 2, 10))\n\n'
          "# step 7: the angle between w and d\n"
          "c = cosine(w, d)\n"
          'print("cos theta    =", round(float(c), 4), " theta =",\n'
          '      round(float(np.degrees(np.arccos(c))), 1), "deg")'),

 ("md", "## A Matrix Is a Linear Map\n\n"
        "The columns of a matrix are where the basis vectors land.\n"),
 ("code", "A = np.array([[2.0, 0.0],\n"
          "              [0.0, 3.0]])\n"
          "e1 = np.array([1.0, 0.0])\n"
          "e2 = np.array([0.0, 1.0])\n\n"
          'print("A e1 =", A @ e1, " which is column 0:", A[:, 0])\n'
          'print("A e2 =", A @ e2, " which is column 1:", A[:, 1])\n\n'
          "# linearity: the map respects adding and scaling\n"
          "u, v, al, be = x, y, 2.0, -1.0\n"
          'print("A(2x - y)      =", A @ (al * u + be * v))\n'
          'print("2(Ax) - (Ay)   =", al * (A @ u) + be * (A @ v))'),

 ("md", "## Matrix Times Vector\n\n"
        "Two ways to read it: combine the columns, or dot each row.\n"),
 ("code", "def matvec(M, v):\n"
          '    """M @ v, built as a combination of the columns of M."""\n'
          "    out = np.zeros(M.shape[0])\n"
          "    for j in range(M.shape[1]):\n"
          "        out += v[j] * M[:, j]\n"
          "    return out\n\n"
          "B = np.array([[1.0, 2.0],\n"
          "              [3.0, 4.0]])\n"
          'print("columns combined :", matvec(B, x))\n'
          'print("rows dotted      :", np.array([B[0] @ x, B[1] @ x]))\n'
          'print("library          :", B @ x)'),

 ("md", "## Matrix Times Matrix\n\nDoing one map and then the other. Order matters.\n"),
 ("code", "R = np.array([[0.0, -1.0],   # a quarter turn\n"
          "              [1.0,  0.0]])\n"
          "S = np.array([[3.0, 0.0],    # stretch the x axis\n"
          "              [0.0, 1.0]])\n\n"
          'print("turn then stretch (S @ R):\\n", S @ R)\n'
          'print("\\nstretch then turn (R @ S):\\n", R @ S)\n'
          'print("\\nsame matrix?", np.allclose(S @ R, R @ S))\n\n'
          "# shapes: (m,n) @ (n,p) -> (m,p)\n"
          "P = np.ones((2, 3))\n"
          "Q = np.ones((3, 4))\n"
          'print("\\n(2,3) @ (3,4) ->", (P @ Q).shape)'),

 ("md", "## Matrices Worth Recognising\n"),
 ("code", "I = np.eye(2)\n"
          "D = np.diag([2.0, 5.0])\n"
          "Sym = np.array([[4.0, 1.0], [1.0, 4.0]])\n"
          "th = np.pi / 4\n"
          "Qr = np.array([[np.cos(th), -np.sin(th)],\n"
          "               [np.sin(th),  np.cos(th)]])\n\n"
          'print("identity leaves x alone :", I @ x)\n'
          'print("diagonal scales each ax :", D @ x)\n'
          'print("symmetric? A.T == A     :", np.allclose(Sym.T, Sym))\n'
          'print("orthogonal? Q.T Q == I  :", np.allclose(Qr.T @ Qr, I))\n'
          'print("rotation keeps lengths  :", round(float(length(Qr @ x)), 10),\n'
          '      "vs", round(float(length(x)), 10))'),

 ("md", "## Solving Ax = b\n\nThree things can happen.\n"),
 ("code", "# 1. exactly one solution: the columns are independent\n"
          "A1 = np.array([[2.0, 1.0], [1.0, 3.0]])\n"
          "b1 = np.array([5.0, 10.0])\n"
          "sol = np.linalg.solve(A1, b1)\n"
          'print("solution   :", sol)\n'
          'print("check A@x  :", A1 @ sol, " should equal", b1)'),
 ("code", "# 2 and 3. dependent columns: column 1 is twice column 0\n"
          "A2 = np.array([[1.0, 2.0], [2.0, 4.0]])\n"
          'print("det =", np.linalg.det(A2), " -> not invertible")\n\n'
          "# a direction the matrix destroys\n"
          "z = np.array([2.0, -1.0])\n"
          'print("A2 @ z =", A2 @ z, " -> z is in the null space")\n\n'
          "# so a reachable b has infinitely many solutions ...\n"
          "b_reach = A2 @ np.array([1.0, 1.0])\n"
          'print("\\nb reachable:", b_reach)\n'
          "for t in [0.0, 1.0, 2.0]:\n"
          "    cand = np.array([1.0, 1.0]) + t * z\n"
          '    print(f"   x + {t}z = {cand}  ->  A2 @ x = {A2 @ cand}")\n\n'
          "# ... and an unreachable b has none\n"
          'print("\\nb = [1, 0] is not a multiple of [1, 2], so nothing reaches it")'),

 ("md", "## When There Is No Exact Solution\n\n"
        "More equations than unknowns: project instead, and fit a line.\n"),
 ("code", "# four points that do not sit on one straight line\n"
          "t = np.array([0.0, 1.0, 2.0, 3.0])\n"
          "obs = np.array([1.0, 2.9, 5.2, 6.8])\n\n"
          "# columns: a slope column and an intercept column\n"
          "M = np.column_stack([t, np.ones_like(t)])\n"
          "coef, *_ = np.linalg.lstsq(M, obs, rcond=None)\n"
          'print("slope, intercept =", coef.round(4))\n\n'
          "# the normal equations give the same answer\n"
          'print("normal equations :", np.linalg.solve(M.T @ M, M.T @ obs).round(4))\n\n'
          "# and the residual is perpendicular to every column\n"
          "resid = obs - M @ coef\n"
          'print("\\nresidual            :", resid.round(4))\n'
          'print("residual . column 0 :", round(float(resid @ M[:, 0]), 10))\n'
          'print("residual . column 1 :", round(float(resid @ M[:, 1]), 10))'),
]


PY5_CELLS = [
 ("md", "# Scikit-Learn - the module, run\n\n"
        "Every idea in **1.5 Scikit-Learn**, fitted on a small dataset so you can see the "
        "numbers it learns and the numbers it reports.\n\n"
        "There is nothing to solve. Each cell prints what it computes. The leakage cells "
        "are worth running twice with different seeds - the gap they show is not a fluke.\n"),
 ("code", "import numpy as np\n"
          "import pandas as pd\n"
          "from sklearn.datasets import make_classification\n\n"
          "rng = np.random.default_rng(7)\n"
          "X_arr, y_arr = make_classification(n_samples=300, n_features=4, n_informative=3,\n"
          "                                   n_redundant=0, weights=[0.9, 0.1], random_state=7)\n"
          "df = pd.DataFrame(X_arr, columns=[\"a\", \"b\", \"c\", \"d\"])\n"
          "df[\"division\"] = rng.choice([\"N\", \"S\", \"E\"], size=len(df))\n"
          "df.loc[df.sample(20, random_state=1).index, \"a\"] = np.nan   # some gaps\n"
          "y = pd.Series(y_arr, name=\"advanced\")\n\n"
          "print(\"X:\", df.shape, \" y:\", y.shape)\n"
          "print(\"positive rate:\", round(float(y.mean()), 3))\n"
          "print(\"missing in column a:\", int(df['a'].isna().sum()))\n"
          "print(df.head(3))"),

 ("md", "## The Estimator Contract\n\n"
        "`fit` learns and stores; `transform` and `predict` only apply. Everything learned "
        "is kept in an attribute ending with an underscore.\n"),
 ("code", "from sklearn.preprocessing import StandardScaler\n\n"
          "num = df[[\"b\", \"c\"]]\n"
          "scaler = StandardScaler()\n\n"
          "# before fit, the learned attributes do not exist\n"
          "print(\"has mean_ before fit:\", hasattr(scaler, \"mean_\"))\n\n"
          "scaler.fit(num)\n"
          "print(\"has mean_ after fit :\", hasattr(scaler, \"mean_\"))\n"
          "print(\"\\nmean_  =\", scaler.mean_.round(4))\n"
          "print(\"scale_ =\", scaler.scale_.round(4))\n\n"
          "# transform applies those stored numbers and learns nothing new\n"
          "z = scaler.transform(num)\n"
          "print(\"\\nafter transform, column means:\", z.mean(axis=0).round(12))\n"
          "print(\"after transform, column stds :\", z.std(axis=0).round(12))"),

 ("md", "## Shapes\n\nFeatures 2-D, target 1-D. A single feature still needs two brackets.\n"),
 ("code", "print(\"df[['b']] ->\", df[[\"b\"]].shape, \" (a DataFrame, correct)\")\n"
          "print(\"df['b']   ->\", df[\"b\"].shape, \" (a Series, 1-D)\")\n"
          "print(\"y         ->\", y.shape)\n\n"
          "from sklearn.linear_model import LogisticRegression\n"
          "m = LogisticRegression(max_iter=2000).fit(df[[\"b\", \"c\"]], y)\n"
          "print(\"\\nn_features_in_   :\", m.n_features_in_)\n"
          "print(\"feature_names_in_:\", list(m.feature_names_in_))\n"
          "print(\"classes_         :\", m.classes_)"),

 ("md", "## Preprocessing\n\nWhat each transformer learns, on the same two columns.\n"),
 ("code", "from sklearn.preprocessing import MinMaxScaler, RobustScaler, OneHotEncoder\n"
          "from sklearn.impute import SimpleImputer\n\n"
          "print(\"StandardScaler mean_ :\", StandardScaler().fit(num).mean_.round(3))\n"
          "print(\"MinMaxScaler   min_  :\", MinMaxScaler().fit(num).data_min_.round(3))\n"
          "print(\"RobustScaler   center:\", RobustScaler().fit(num).center_.round(3))\n\n"
          "imp = SimpleImputer(strategy=\"median\").fit(df[[\"a\"]])\n"
          "print(\"\\nSimpleImputer statistics_ (the median it will use):\",\n"
          "      imp.statistics_.round(4))\n\n"
          "enc = OneHotEncoder(handle_unknown=\"ignore\", sparse_output=False)\n"
          "enc.fit(df[[\"division\"]])\n"
          "print(\"\\nOneHotEncoder categories_:\", enc.categories_)\n"
          "one = pd.DataFrame({\"division\": [\"N\"]})\n"
          "unseen = pd.DataFrame({\"division\": [\"Z\"]})\n"
          "print(\"one row encodes to      :\", enc.transform(one)[0])\n"
          "print(\"an unseen category to   :\", enc.transform(unseen)[0], \"(all zeros)\")"),

 ("md", "## Pipelines\n\n"
        "The whole point: `fit` fits every step, `predict` only applies them.\n"),
 ("code", "from sklearn.pipeline import Pipeline\n"
          "from sklearn.model_selection import train_test_split\n\n"
          "X_tr, X_te, y_tr, y_te = train_test_split(\n"
          "    df[[\"b\", \"c\", \"d\"]], y, test_size=0.25, stratify=y, random_state=7)\n\n"
          "pipe = Pipeline([(\"scale\", StandardScaler()),\n"
          "                 (\"model\", LogisticRegression(max_iter=2000))])\n"
          "pipe.fit(X_tr, y_tr)\n\n"
          "# the scaler inside learned from the TRAINING rows only\n"
          "print(\"pipeline scaler mean_:\", pipe.named_steps['scale'].mean_.round(4))\n"
          "print(\"train column mean    :\", X_tr.to_numpy().mean(axis=0).round(4))\n"
          "print(\"full-data column mean:\", df[['b','c','d']].to_numpy().mean(axis=0).round(4))\n"
          "print(\"\\nreaching a nested parameter:\", pipe.get_params()['model__C'])"),

 ("md", "## ColumnTransformer\n\nNumeric and categorical columns down different paths.\n"),
 ("code", "from sklearn.compose import ColumnTransformer\n\n"
          "numeric, categorical = [\"a\", \"b\", \"c\"], [\"division\"]\n"
          "pre = ColumnTransformer([\n"
          "    (\"num\", Pipeline([(\"impute\", SimpleImputer(strategy=\"median\")),\n"
          "                      (\"scale\", StandardScaler())]), numeric),\n"
          "    (\"cat\", Pipeline([(\"impute\", SimpleImputer(strategy=\"most_frequent\")),\n"
          "                      (\"onehot\", OneHotEncoder(handle_unknown=\"ignore\"))]),\n"
          "     categorical),\n"
          "])\n"
          "out = pre.fit_transform(df)\n"
          "print(\"in :\", df[numeric + categorical].shape)\n"
          "print(\"out:\", out.shape, \" (3 numeric + one column per division)\")\n"
          "print(\"\\ncolumn names out:\", list(pre.get_feature_names_out()))\n"
          "print(\"\\nnote 'd' is missing - it was not listed, so it was dropped\")"),

 ("md", "## Splitting\n\n"
        "Why stratify: with a rare class, a plain split gives folds different positive rates.\n"),
 ("code", "from sklearn.model_selection import StratifiedKFold, KFold\n\n"
          "print(\"overall positive rate:\", round(float(y.mean()), 4))\n\n"
          "for name, splitter in [(\"KFold          \", KFold(5, shuffle=True, random_state=0)),\n"
          "                       (\"StratifiedKFold\", StratifiedKFold(5, shuffle=True, random_state=0))]:\n"
          "    rates = [round(float(y.iloc[va].mean()), 3)\n"
          "             for _, va in splitter.split(df, y)]\n"
          "    print(f\"{name} fold positive rates: {rates}\")"),

 ("md", "## Leakage in Cross-Validation\n\n"
        "The clearest case: 60 rows, 400 columns of pure noise, and a coin-flip label. "
        "There is nothing to learn, so an honest score has to come out near 0.5.\n"),
 ("code", "from sklearn.model_selection import cross_val_score\n"
          "from sklearn.feature_selection import SelectKBest, f_classif\n\n"
          "def one_run(seed):\n"
          "    noise = np.random.default_rng(seed).normal(size=(60, 400))\n"
          "    coin = np.random.default_rng(100 + seed).integers(0, 2, size=60)\n"
          "    # WRONG: pick the 5 best columns while looking at every label\n"
          "    picked = SelectKBest(f_classif, k=5).fit_transform(noise, coin)\n"
          "    leaky = cross_val_score(LogisticRegression(max_iter=2000), picked, coin,\n"
          "                            cv=5, scoring=\"roc_auc\").mean()\n"
          "    # RIGHT: the same choice, remade inside each fold from that fold's rows\n"
          "    pipe = Pipeline([(\"select\", SelectKBest(f_classif, k=5)),\n"
          "                     (\"model\", LogisticRegression(max_iter=2000))])\n"
          "    honest = cross_val_score(pipe, noise, coin, cv=5, scoring=\"roc_auc\").mean()\n"
          "    return leaky, honest\n\n"
          "# one run is noisy at this size, so repeat it\n"
          "runs = np.array([one_run(s) for s in range(10)])\n"
          "print(\"60 rows, 400 columns of pure noise, label is a coin flip\\n\")\n"
          "print(\"selected before splitting : \", runs[:, 0].mean().round(3),\n"
          "      \" (range\", runs[:, 0].min().round(2), \"-\", runs[:, 0].max().round(2), \")\")\n"
          "print(\"selected inside the folds : \", runs[:, 1].mean().round(3),\n"
          "      \" (range\", runs[:, 1].min().round(2), \"-\", runs[:, 1].max().round(2), \")\")\n"
          "print(\"\\ntruth                     :  0.5, there is no signal to find\")"),

 ("md", "## Model Selection\n\n"
        "A search is an estimator too. Its best score is a maximum over noise, not a test score.\n"),
 ("code", "from sklearn.model_selection import GridSearchCV\n"
          "from sklearn.metrics import f1_score\n\n"
          "pipe = Pipeline([(\"scale\", StandardScaler()),\n"
          "                 (\"model\", LogisticRegression(max_iter=2000))])\n"
          "search = GridSearchCV(pipe,\n"
          "                      {\"model__C\": [0.01, 0.1, 1, 10],\n"
          "                       \"model__class_weight\": [None, \"balanced\"]},\n"
          "                      scoring=\"f1\", cv=5)\n"
          "search.fit(X_tr, y_tr)\n\n"
          "print(\"best params:\", search.best_params_)\n"
          "print(\"best cv score:\", round(float(search.best_score_), 4))\n"
          "test = f1_score(y_te, search.best_estimator_.predict(X_te))\n"
          "print(\"held-out score:\", round(float(test), 4))\n"
          "print(\"\\nThe cv score is the largest of 8 noisy numbers, so it is biased\")\n"
          "print(\"upward as an estimate of this model's quality. A single held-out\")\n"
          "print(\"score is itself noisy, so one comparison proves nothing either way -\")\n"
          "print(\"which is the reason the test set is only looked at once.\")\n\n"
          "res = pd.DataFrame(search.cv_results_)\n"
          "print(\"\\nall 8 combinations, best first:\")\n"
          "print(res[[\"param_model__C\", \"param_model__class_weight\",\n"
          "           \"mean_test_score\"]].sort_values(\"mean_test_score\", ascending=False)\n"
          "       .to_string(index=False))"),

 ("md", "## Metrics\n\nWhy accuracy is the wrong headline on an imbalanced target.\n"),
 ("code", "from sklearn.dummy import DummyClassifier\n"
          "from sklearn.metrics import (accuracy_score, f1_score, recall_score,\n"
          "                             roc_auc_score, confusion_matrix,\n"
          "                             classification_report)\n\n"
          "base = DummyClassifier(strategy=\"most_frequent\").fit(X_tr, y_tr)\n"
          "real = search.best_estimator_\n\n"
          "for name, m in [(\"always-negative\", base), (\"tuned model   \", real)]:\n"
          "    pred = m.predict(X_te)\n"
          "    prob = m.predict_proba(X_te)[:, 1]\n"
          "    print(f\"{name}  acc={accuracy_score(y_te, pred):.3f}\"\n"
          "          f\"  f1={f1_score(y_te, pred):.3f}\"\n"
          "          f\"  recall={recall_score(y_te, pred):.3f}\"\n"
          "          f\"  auc={roc_auc_score(y_te, prob):.3f}\")\n\n"
          "print(\"\\nconfusion matrix for the tuned model:\")\n"
          "print(confusion_matrix(y_te, real.predict(X_te)))\n"
          "print(\"\\n\", classification_report(y_te, real.predict(X_te), digits=3))"),

 ("md", "## Saving and Inspecting\n\nWhich features the model actually used.\n"),
 ("code", "from sklearn.inspection import permutation_importance\n"
          "import joblib, tempfile, os\n\n"
          "imp = permutation_importance(real, X_te, y_te, n_repeats=10,\n"
          "                             random_state=7, scoring=\"roc_auc\")\n"
          "for name, mean, sd in zip(X_te.columns, imp.importances_mean, imp.importances_std):\n"
          "    print(f\"  {name}: {mean:+.4f} +/- {sd:.4f}\")\n\n"
          "path = os.path.join(tempfile.gettempdir(), \"model.joblib\")\n"
          "joblib.dump(real, path)\n"
          "reloaded = joblib.load(path)\n"
          "print(\"\\nreloaded pipeline agrees:\",\n"
          "      bool((reloaded.predict(X_te) == real.predict(X_te)).all()))"),
]


MA3_CELLS = [
 ("md", "# Calculus and Gradients - the module, run\n\n"
        "The derivatives, the chain rule, steepest descent and the Hessian, each checked "
        "numerically on a function small enough to differentiate by hand.\n"),
 ("code", "import numpy as np\n\n"
          "def numerical_gradient(f, theta, eps=1e-5):\n"
          "    \"\"\"Central differences: accurate to O(eps^2).\"\"\"\n"
          "    g = np.zeros_like(theta, dtype=float)\n"
          "    for i in range(theta.size):\n"
          "        step = np.zeros_like(theta, dtype=float); step[i] = eps\n"
          "        g[i] = (f(theta + step) - f(theta - step)) / (2 * eps)\n"
          "    return g\n\n"
          "f = lambda v: v[0] ** 2 + 2 * v[1] ** 2        # grad = (2x, 4y)\n"
          "point = np.array([1.0, 1.0])\n"
          "print(\"analytic :\", np.array([2 * point[0], 4 * point[1]]))\n"
          "print(\"numerical:\", numerical_gradient(f, point).round(8))"),

 ("md", "## The Derivatives Worth Memorising\n\n"
        "Each activation's derivative, against finite differences.\n"),
 ("code", "sigmoid = lambda x: 1 / (1 + np.exp(-x))\n\n"
          "checks = {\n"
          "    \"exp     \": (np.exp,        lambda x: np.exp(x)),\n"
          "    \"log     \": (np.log,        lambda x: 1 / x),\n"
          "    \"sigmoid \": (sigmoid,       lambda x: sigmoid(x) * (1 - sigmoid(x))),\n"
          "    \"tanh    \": (np.tanh,       lambda x: 1 - np.tanh(x) ** 2),\n"
          "    \"relu    \": (lambda x: np.maximum(x, 0), lambda x: (x > 0) * 1.0),\n"
          "}\n"
          "x0, h = 0.7, 1e-6\n"
          "for name, (fn, dfn) in checks.items():\n"
          "    num = (fn(x0 + h) - fn(x0 - h)) / (2 * h)\n"
          "    print(f\"{name} analytic {dfn(x0):+.6f}   numerical {num:+.6f}\")\n\n"
          "print(\"\\nsigmoid' peaks at x=0:\", round(float(sigmoid(0) * (1 - sigmoid(0))), 4),\n"
          "      \"-> 10 stacked sigmoids attenuate by at most\", f\"{0.25 ** 10:.2e}\")"),

 ("md", "## The Chain Rule\n\n"
        "The vector-Jacobian product is what a backward pass computes. Here it is, "
        "both as a full Jacobian and as the product alone.\n"),
 ("code", "# f: R^3 -> R^2,  then g: R^2 -> R\n"
          "A = np.array([[1.0, 2.0, -1.0], [0.0, 1.0, 3.0]])\n"
          "x = np.array([1.0, -2.0, 0.5])\n"
          "fx = lambda v: A @ v\n"
          "g  = lambda u: float(u @ u)                      # grad_u g = 2u\n\n"
          "u = fx(x)\n"
          "grad_u = 2 * u\n"
          "J = A                                            # Jacobian of a linear map\n"
          "chain = J.T @ grad_u                             # the VJP\n\n"
          "print(\"J^T grad_u  :\", chain)\n"
          "print(\"numerical   :\", numerical_gradient(lambda v: g(fx(v)), x).round(6))\n"
          "print(\"\\nshapes: J is\", J.shape, \" J^T grad_u is\", chain.shape,\n"
          "      \"- the same shape as x, as a gradient must be\")"),

 ("md", "## Why Gradient Descent Goes Downhill\n\n"
        "Among all unit directions, the negative gradient drops the function fastest.\n"),
 ("code", "point = np.array([1.0, 1.0])\n"
          "grad = np.array([2.0, 4.0])\n"
          "best = -grad / np.linalg.norm(grad)\n\n"
          "print(\"steepest-descent direction:\", best.round(4))\n"
          "print(\"\\ndirectional derivative in a few directions:\")\n"
          "for angle in np.linspace(0, 2 * np.pi, 9)[:-1]:\n"
          "    u = np.array([np.cos(angle), np.sin(angle)])\n"
          "    print(f\"   angle {np.degrees(angle):5.0f} deg   D_u f = {grad @ u:+.3f}\")\n"
          "print(f\"\\nthe minimum possible is -|grad| = {-np.linalg.norm(grad):+.3f},\")\n"
          "print(f\"attained at angle {np.degrees(np.arctan2(best[1], best[0])) % 360:.0f} deg\")"),

 ("md", "## Curvature and the Hessian\n\n"
        "Its eigenvalues say bowl, saddle or dome.\n"),
 ("code", "def numerical_hessian(f, theta, eps=1e-4):\n"
          "    n = theta.size\n"
          "    H = np.zeros((n, n))\n"
          "    for i in range(n):\n"
          "        step = np.zeros(n); step[i] = eps\n"
          "        H[i] = (numerical_gradient(f, theta + step)\n"
          "                - numerical_gradient(f, theta - step)) / (2 * eps)\n"
          "    return (H + H.T) / 2\n\n"
          "cases = {\n"
          "    \"bowl  x^2 + 2y^2\": lambda v: v[0] ** 2 + 2 * v[1] ** 2,\n"
          "    \"saddle x^2 - y^2\": lambda v: v[0] ** 2 - v[1] ** 2,\n"
          "    \"dome  -x^2 - y^2\": lambda v: -v[0] ** 2 - v[1] ** 2,\n"
          "}\n"
          "for name, fn in cases.items():\n"
          "    H = numerical_hessian(fn, np.array([0.5, 0.5]))\n"
          "    w = np.linalg.eigvalsh(H)\n"
          "    verdict = (\"minimum\" if (w > 0).all() else\n"
          "               \"maximum\" if (w < 0).all() else \"saddle\")\n"
          "    print(f\"{name}   eigenvalues {w.round(3)}  -> {verdict}\")"),

 ("md", "## Checking a Gradient Numerically\n\n"
        "The habit: derive by hand, then confirm before trusting it.\n"),
 ("code", "def grad_check(analytic, f, theta, tol=1e-7):\n"
          "    num = numerical_gradient(f, theta)\n"
          "    scale = np.linalg.norm(analytic) + np.linalg.norm(num) + 1e-30\n"
          "    rel = np.linalg.norm(analytic - num) / scale\n"
          "    return rel, rel < tol\n\n"
          "theta = np.array([0.3, -1.2, 2.0])\n"
          "loss = lambda t: float(np.sum(np.sin(t) * t ** 2))\n"
          "correct = np.cos(theta) * theta ** 2 + 2 * theta * np.sin(theta)\n"
          "wrong = correct.copy(); wrong[1] *= -1          # one sign error\n\n"
          "for name, g in [(\"correct derivation\", correct), (\"one sign flipped \", wrong)]:\n"
          "    rel, ok = grad_check(g, loss, theta)\n"
          "    print(f\"{name}  relative error {rel:.2e}  passes: {ok}\")"),
]


PS1_CELLS = [
 ("md", "# Probability and Bayes - the module, run\n\n"
        "The overview's claim was that a 99% accurate test for a 1-in-1000 disease leaves "
        "you about 9% likely to be ill. Here it is counted, then simulated.\n"),
 ("code", "import numpy as np\n\n"
          "n, prevalence, accuracy = 10_000, 1 / 1000, 0.99\n\n"
          "ill = n * prevalence                      # 10 people\n"
          "healthy = n - ill                         # 9,990\n"
          "true_pos = ill * accuracy                 # the test catches ~all of them\n"
          "false_pos = healthy * (1 - accuracy)      # 1% of a large number\n\n"
          "print(f\"of {n:,} people: {ill:.0f} ill, {healthy:,.0f} healthy\")\n"
          "print(f\"positives: {true_pos:.1f} true + {false_pos:.1f} false\"\n"
          "      f\" = {true_pos + false_pos:.1f}\")\n"
          "print(f\"\\nP(ill | positive) = {true_pos:.1f} / {true_pos + false_pos:.1f}\"\n"
          "      f\" = {true_pos / (true_pos + false_pos):.3f}\")"),
 ("code", "# the same thing by sampling, with no formula at all\n"
          "rng = np.random.default_rng(0)\n"
          "N = 2_000_000\n"
          "is_ill = rng.random(N) < prevalence\n"
          "tests_positive = np.where(is_ill, rng.random(N) < accuracy,\n"
          "                          rng.random(N) < 1 - accuracy)\n"
          "print(\"simulated P(ill | positive):\",\n"
          "      round(float(is_ill[tests_positive].mean()), 4))\n"
          "print(\"Bayes says                 :\",\n"
          "      round(float(true_pos / (true_pos + false_pos)), 4))"),

 ("md", "## Bayes' theorem\n\nThe formula, and the same answer from it.\n"),
 ("code", "def bayes(prior, sens, spec):\n"
          "    \"\"\"P(ill | positive) from prevalence, sensitivity and specificity.\"\"\"\n"
          "    num = sens * prior\n"
          "    return num / (num + (1 - spec) * (1 - prior))\n\n"
          "print(\"prevalence  P(ill | +)\")\n"
          "for prior in [0.001, 0.01, 0.1, 0.5]:\n"
          "    print(f\"   {prior:<8} {bayes(prior, 0.99, 0.99):.3f}\")\n"
          "print(\"\\nSame test throughout. The only thing that changed is how common\")\n"
          "print(\"the disease is, and the answer moves from 9% to 99%.\")"),

 ("md", "## Independence\n\nIndependent means knowing one tells you nothing about the other.\n"),
 ("code", "rng = np.random.default_rng(1)\n"
          "N = 200_000\n"
          "a = rng.random(N) < 0.3\n"
          "b_indep = rng.random(N) < 0.5                       # unrelated to a\n"
          "b_dep = np.where(a, rng.random(N) < 0.8, rng.random(N) < 0.2)\n\n"
          "for name, b in [(\"independent\", b_indep), (\"dependent  \", b_dep)]:\n"
          "    joint, prod = (a & b).mean(), a.mean() * b.mean()\n"
          "    print(f\"{name}  P(A and B)={joint:.4f}  P(A)P(B)={prod:.4f}\"\n"
          "          f\"  P(B|A)={b[a].mean():.3f}  P(B)={b.mean():.3f}\")"),

 ("md", "## Random variables, expectation and variance\n\n"
        "Expectation is linear whatever the dependence; variance is not.\n"),
 ("code", "rng = np.random.default_rng(2)\n"
          "N = 400_000\n"
          "x = rng.normal(0, 1, N)\n"
          "y_indep = rng.normal(0, 1, N)\n"
          "y_dep = x                                           # perfectly correlated\n\n"
          "for name, y in [(\"independent\", y_indep), (\"y = x      \", y_dep)]:\n"
          "    print(f\"{name}  E[x+y]={np.mean(x + y):+.4f} (= E[x]+E[y])\"\n"
          "          f\"   Var[x+y]={np.var(x + y):.3f}\"\n"
          "          f\"   Var[x]+Var[y]={np.var(x) + np.var(y):.3f}\"\n"
          "          f\"   Cov={np.cov(x, y)[0, 1]:+.3f}\")\n"
          "print(\"\\nVar[x+y] = Var[x] + Var[y] + 2Cov(x,y) - the last term is\")\n"
          "print(\"zero only when they are uncorrelated.\")"),

 ("md", "## The distributions that matter\n\nMean and variance, sampled against the formula.\n"),
 ("code", "rng = np.random.default_rng(3)\n"
          "N = 500_000\n"
          "rows = [\n"
          "    (\"Bernoulli(0.3)   \", rng.binomial(1, 0.3, N),      0.3,      0.3 * 0.7),\n"
          "    (\"Binomial(10,0.3) \", rng.binomial(10, 0.3, N),     10 * 0.3, 10 * 0.3 * 0.7),\n"
          "    (\"Poisson(4)       \", rng.poisson(4, N),            4,        4),\n"
          "    (\"Uniform(0,1)     \", rng.random(N),                0.5,      1 / 12),\n"
          "    (\"Normal(0,2)      \", rng.normal(0, 2, N),          0,        4),\n"
          "]\n"
          "print(f\"{'distribution':18} {'mean':>8} {'formula':>8} {'var':>8} {'formula':>8}\")\n"
          "for name, s, m, v in rows:\n"
          "    print(f\"{name:18} {s.mean():8.3f} {m:8.3f} {s.var():8.3f} {v:8.3f}\")"),
]

ML4_CELLS = [
 ("md", "# k-Nearest Neighbours - the module, run\n\n"
        "The algorithm in eight lines, what k does to the boundary, and the dimension "
        "count at which 'nearest' stops meaning anything.\n"),
 ("code", "import numpy as np\n\n"
          "def knn_predict(X_train, y_train, X_query, k=5):\n"
          "    \"\"\"Majority vote among the k nearest training rows.\"\"\"\n"
          "    x2 = np.einsum('ij,ij->i', X_query, X_query)[:, None]\n"
          "    t2 = np.einsum('ij,ij->i', X_train, X_train)[None, :]\n"
          "    d2 = np.maximum(x2 - 2 * X_query @ X_train.T + t2, 0.0)\n"
          "    nearest = np.argpartition(d2, k, axis=1)[:, :k]\n"
          "    votes = y_train[nearest]\n"
          "    return (votes.mean(axis=1) > 0.5).astype(int)\n\n"
          "rng = np.random.default_rng(0)\n"
          "A = rng.normal([-1.2, 0.0], 1.0, (120, 2))\n"
          "B = rng.normal([1.2, 0.0], 1.0, (120, 2))\n"
          "X = np.vstack([A, B]); y = np.r_[np.zeros(120, int), np.ones(120, int)]\n"
          "idx = rng.permutation(240); tr, te = idx[:180], idx[180:]\n"
          "pred = knn_predict(X[tr], y[tr], X[te], k=5)\n"
          "print(\"test accuracy at k=5:\", round(float((pred == y[te]).mean()), 4))"),

 ("md", "## The effect of k\n\n"
        "Small k follows every point, large k flattens the boundary. "
        "k = n predicts the majority class and nothing else.\n"),
 ("code", "print(f\"{'k':>4} {'train acc':>10} {'test acc':>9}\")\n"
          "for k in [1, 3, 5, 15, 45, 179]:\n"
          "    tr_acc = (knn_predict(X[tr], y[tr], X[tr], k=k) == y[tr]).mean()\n"
          "    te_acc = (knn_predict(X[tr], y[tr], X[te], k=k) == y[te]).mean()\n"
          "    print(f\"{k:>4} {tr_acc:10.3f} {te_acc:9.3f}\")\n"
          "print(\"\\nk=1 is perfect on training data - every point is its own neighbour -\")\n"
          "print(\"and that tells you nothing about how it generalises.\")"),

 ("md", "## Distance and why the metric is the model\n\n"
        "Rescale one column and the neighbours change. kNN has no coefficients to "
        "absorb the units, so the scaling *is* a modelling decision.\n"),
 ("code", "Xs = X.copy()\n"
          "Xs[:, 1] *= 100                       # same data, second column in different units\n"
          "plain = (knn_predict(X[tr], y[tr], X[te], k=5) == y[te]).mean()\n"
          "scaled = (knn_predict(Xs[tr], y[tr], Xs[te], k=5) == y[te]).mean()\n"
          "mu, sd = Xs[tr].mean(0), Xs[tr].std(0)\n"
          "fixed = (knn_predict((Xs[tr] - mu) / sd, y[tr], (Xs[te] - mu) / sd, k=5)\n"
          "         == y[te]).mean()\n"
          "print(\"original units        :\", round(float(plain), 4))\n"
          "print(\"column 2 x100         :\", round(float(scaled), 4))\n"
          "print(\"x100 then standardised:\", round(float(fixed), 4))"),

 ("md", "## The curse of dimensionality\n\n"
        "As dimensions grow, the nearest and furthest points end up about equally far "
        "away - so 'nearest' stops carrying information.\n"),
 ("code", "rng = np.random.default_rng(5)\n"
          "print(f\"{'dims':>5} {'nearest':>9} {'furthest':>9} {'ratio':>7}\")\n"
          "for d in [1, 2, 5, 20, 100, 1000]:\n"
          "    pts = rng.random((500, d))\n"
          "    q = rng.random((1, d))\n"
          "    dist = np.sqrt(((pts - q) ** 2).sum(1))\n"
          "    print(f\"{d:>5} {dist.min():9.3f} {dist.max():9.3f}\"\n"
          "          f\" {dist.min() / dist.max():7.3f}\")\n"
          "print(\"\\nThe ratio climbing toward 1 is the curse: in 1000 dimensions the\")\n"
          "print(\"closest point is almost as far away as the furthest one.\")"),
]


DL5_CELLS = [
 ("md", "# Optimization - the module, run\n\n"
        "The overview's narrow valley, $f(x,y) = x^2 + 20y^2$, with every update rule in "
        "the module driven over it. Each one is about four lines.\n"),
 ("code", "import numpy as np\n\n"
          "f = lambda p: p[0] ** 2 + 20 * p[1] ** 2\n"
          "grad = lambda p: np.array([2 * p[0], 40 * p[1]])\n"
          "start = np.array([1.0, 1.0])\n\n"
          "print(\"f(1,1)     =\", f(start))\n"
          "print(\"gradient   =\", grad(start), \" - almost all of it is the y direction\")\n"
          "p = start - 0.04 * grad(start)\n"
          "print(\"\\none step at lr=0.04 ->\", p.round(3))\n"
          "print(\"y went from 1.0 to\", round(float(p[1]), 3),\n"
          "      \"- past the bottom and up the far side\")"),

 ("md", "## Gradient descent and its variants\n\n"
        "One step size has to serve both directions, and no value is good for both.\n"),
 ("code", "def run(update, steps=200, **kw):\n"
          "    p, state = start.copy(), {}\n"
          "    for t in range(1, steps + 1):\n"
          "        p, state = update(p, grad(p), state, t, **kw)\n"
          "    return p, f(p)\n\n"
          "def sgd(p, g, state, t, lr):\n"
          "    return p - lr * g, state\n\n"
          "print(f\"{'lr':>7} {'final f':>12}  comment\")\n"
          "for lr in [0.001, 0.01, 0.04, 0.0499, 0.051]:\n"
          "    _, val = run(sgd, lr=lr)\n"
          "    note = (\"diverges\" if not np.isfinite(val) or val > 1e3\n"
          "            else \"barely stable, still ringing\" if val > 1\n"
          "            else \"stable but crawling\" if lr < 0.01 else \"stable\")\n"
          "    print(f\"{lr:>7} {val:12.3e}  {note}\")\n"
          "print(\"\\nStability needs lr < 2/40 = 0.05, set by the STEEP direction,\")\n"
          "print(\"while progress along the shallow one needs a large lr. Hence the bind.\")"),

 ("md", "## Momentum\n\n"
        "Averaging successive gradients cancels the oscillation and accumulates the "
        "steady pull.\n"),
 ("code", "def momentum(p, g, state, t, lr, beta=0.9):\n"
          "    v = beta * state.get('v', np.zeros_like(p)) + g\n"
          "    return p - lr * v, {'v': v}\n\n"
          "def nesterov(p, g, state, t, lr, beta=0.9):\n"
          "    v = beta * state.get('v', np.zeros_like(p)) + g\n"
          "    return p - lr * (g + beta * v), {'v': v}\n\n"
          "for name, rule in [(\"plain sgd\", sgd), (\"momentum \", momentum),\n"
          "                   (\"nesterov \", nesterov)]:\n"
          "    p, val = run(rule, lr=0.01)\n"
          "    print(f\"{name}  after 200 steps  f = {val:.3e}   at {p.round(5)}\")"),

 ("md", "## Adaptive methods\n\n"
        "Give each coordinate its own step size, scaled by how large its gradients "
        "have been.\n"),
 ("code", "def rmsprop(p, g, state, t, lr, beta=0.9, eps=1e-8):\n"
          "    s = beta * state.get('s', np.zeros_like(p)) + (1 - beta) * g ** 2\n"
          "    return p - lr * g / (np.sqrt(s) + eps), {'s': s}\n\n"
          "def adam(p, g, state, t, lr, b1=0.9, b2=0.999, eps=1e-8):\n"
          "    m = b1 * state.get('m', np.zeros_like(p)) + (1 - b1) * g\n"
          "    v = b2 * state.get('v', np.zeros_like(p)) + (1 - b2) * g ** 2\n"
          "    mhat, vhat = m / (1 - b1 ** t), v / (1 - b2 ** t)      # bias correction\n"
          "    return p - lr * mhat / (np.sqrt(vhat) + eps), {'m': m, 'v': v}\n\n"
          "for name, rule, lr in [(\"sgd     \", sgd, 0.01), (\"momentum\", momentum, 0.01),\n"
          "                       (\"rmsprop \", rmsprop, 0.01), (\"adam    \", adam, 0.1)]:\n"
          "    p, val = run(rule, lr=lr)\n"
          "    print(f\"{name} lr={lr:<5} f = {val:.3e}\")"),

 ("md", "## Why bias correction is needed\n\n"
        "Both moment estimates start at zero, so early steps are biased toward zero "
        "until the correction divides it out.\n"),
 ("code", "b1, g = 0.9, 1.0\n"
          "m = 0.0\n"
          "print(f\"{'step':>5} {'raw m':>9} {'corrected':>11}\")\n"
          "for t in range(1, 8):\n"
          "    m = b1 * m + (1 - b1) * g\n"
          "    print(f\"{t:>5} {m:9.4f} {m / (1 - b1 ** t):11.4f}\")\n"
          "print(\"\\nThe gradient is 1.0 at every step. Without the correction the\")\n"
          "print(\"estimate starts at 0.1 and takes many steps to catch up.\")"),

 ("md", "## Weight decay: $\\ell_2$ versus decoupled\n\n"
        "In Adam an $\\ell_2$ term gets divided by the same $\\sqrt{v}$ as the gradient, "
        "so parameters with large gradients receive *less* decay. AdamW does not.\n"),
 ("code", "wd, lr = 0.1, 0.1\n"
          "print(f\"{'|gradient|':>11} {'l2-in-loss decay':>18} {'decoupled decay':>17}\")\n"
          "for g_mag in [0.01, 0.1, 1.0, 10.0]:\n"
          "    v = g_mag ** 2                       # the running second moment, roughly\n"
          "    in_loss = lr * (wd * 1.0) / (np.sqrt(v) + 1e-8)\n"
          "    decoupled = lr * wd * 1.0\n"
          "    print(f\"{g_mag:>11} {in_loss:18.5f} {decoupled:17.5f}\")\n"
          "print(\"\\nThe left column should be constant - it is the pull toward zero -\")\n"
          "print(\"and instead it shrinks as the gradient grows. AdamW fixes exactly this.\")"),
]


MODULES = {
 "1.24": {"module_id": "optimization-adam-sgd", "slug": "dl5-optimization-tour",
          "title": "Optimization Tour",
          "description": "Every update rule in the module, driven over the narrow valley.",
          "cells": DL5_CELLS},

 "1.10": {"module_id": "probability-foundations", "slug": "ps1-probability-tour",
          "title": "Probability and Bayes Tour",
          "description": "The Bayes example counted, then simulated.",
          "cells": PS1_CELLS},
 "1.16": {"module_id": "k-nearest-neighbours", "slug": "ml4-knn-tour",
          "title": "k-Nearest Neighbours Tour",
          "description": "The algorithm implemented, k swept, and the curse measured.",
          "cells": ML4_CELLS},

 "1.9": {
   "module_id": "calculus-gradients",
   "slug": "ma3-calculus-tour",
   "title": "Calculus and Gradients Tour",
   "description": "Every derivative in the module, checked against finite differences.",
   "cells": MA3_CELLS,
 },

 "1.5": {
   "module_id": "scikit-learn-api-ml-pipelines",
   "slug": "py5-sklearn-tour",
   "title": "Scikit-Learn Tour",
   "description": "Every idea in the module, fitted on a small dataset with the numbers shown.",
   "cells": PY5_CELLS,
 },

 "1.7": {
   "module_id": "linear-algebra-i-vectors-matrices-systems-transformations",
   "slug": "ma1-vectors-tour",
   "title": "Vectors and Matrices Tour",
   "description": "Every idea in the module, implemented and checked on small numbers.",
   "cells": MA1_CELLS,
 },

 "1.2": {
   "module_id": "pandas-data-cleaning-storing",
   "slug": "py2-pandas-tour",
   "title": "Pandas Tour",
   "description": "Every pandas call in the module, in order, with its output.",
   "intro": ("# Pandas - every call in the module, in order\n\n"
             "This notebook runs every call in **1.2 Pandas** against one small table, "
             "and writes the result underneath each line as `# ->`.\n\n"
             "There is nothing to solve. Read it as a transcript, or edit any cell and "
             "run it yourself.\n"),
   "preamble": ("import numpy as np\nimport pandas as pd\n"
                "pd.set_option(\"display.width\", 72)\n\n" + SMALL_DF + "\ndf"),
   "reset": SMALL_DF,
   "skip_sections": {"Reading and Writing", "The Chained Indexing Trap",
                     "Handing the Table to a Model", "Putting It Together"},
   "skip_contains": ["train[", "url", "right.key", "validate=", "df_a", "df_b",
                     "left_on", "left.join", "df.at[", "df.iat[", "df.loc[7", "\"notes\"",
                     "numeric_cols", "categorical_cols", "long.", "df.query",
                     "pd.crosstab", "df.stack", "df.unstack", "\"_\".join",
                     "df.columns =", "df.memory_usage", "pd.get_dummies",
                     "df.sample(frac", "df.to_numpy", "X = df", "y = df"],
   "raises": {'df["age"] = df["age"].astype("int64")'},
   "inputs": {"Joining Tables": JOIN_TABLES,
              "Grouping: agg, transform, filter": GROUP_DF,
              "Text Columns": TEXT_DF,
              "Dates and Time Series": TIME_DF,
              "Reshaping": WIDE_DF,
              "Dtypes": DTYPE_DF},
   "extra": [
     ("Grouping, end to end",
      'df["revenue"] = df["units"] * df["price"]\n'
      'print("revenue:", df["revenue"].tolist())\n\n'
      'summary = df.groupby("region").agg(n=("revenue", "size"),\n'
      '                                   mean=("revenue", "mean"))\n'
      'print("\\nper region:\\n", summary)\n\n'
      'group_mean = df.groupby("region")["revenue"].transform("mean")\n'
      'print("\\nrow-aligned group mean:", group_mean.round(2).tolist())'),
     ("Joining, and checking the row count",
      'left = pd.DataFrame({"key": ["a", "b", "c", "d"], "x": [1, 2, 3, 4]})\n'
      'right = pd.DataFrame({"key": ["b", "c", "e"], "y": [10, 20, 30]})\n'
      'dup = pd.DataFrame({"key": ["b", "b", "b", "c"], "y": [1, 2, 3, 4]})\n'
      'for how in ["inner", "left", "right", "outer"]:\n'
      '    print(how.ljust(6), len(left.merge(right, on="key", how=how)), "rows")\n'
      'print("\\nleft rows:", len(left))\n'
      'print("left-joined onto a duplicated key:",\n'
      '      len(left.merge(dup, on="key", how="left")), "rows")'),
     ("Long and wide",
      'wide = pd.DataFrame({"id": [1, 2], "m1": [10, 20], "m2": [30, 40]})\n'
      'print("wide:\\n", wide)\n'
      'long = wide.melt(id_vars="id", value_vars=["m1", "m2"], var_name="metric")\n'
      'print("\\nlong:\\n", long)\n'
      'back = long.pivot(index="id", columns="metric", values="value")\n'
      'print("\\nback to wide:\\n", back)'),
     ("Missing data, and keeping the fact of it",
      'print("missing per column:\\n", df.isna().sum())\n'
      'fill = df["price"].median()\n'
      'print("\\nmedian price:", fill)\n'
      'out = df.assign(price_was_missing=df["price"].isna().astype(int),\n'
      '                price=df["price"].fillna(fill))\n'
      'print("\\n", out[["id", "price", "price_was_missing"]])'),
   ],
 },
}


if __name__ == "__main__":
    key = sys.argv[1]
    cfg = MODULES[key]
    if cfg.get("cells"):
        build_authored(cfg, {})
    else:
        build(key, cfg, {})
