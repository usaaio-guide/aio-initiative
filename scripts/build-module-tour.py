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

MODULES = {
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
    build(key, cfg, {})
