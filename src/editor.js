(function () {
  if (document.body.dataset.page !== "editor") return;

  const root = document.body.dataset.root || "";
  const params = new URLSearchParams(window.location.search);
  const notebookId = (params.get("nb") || "").replace(/[^a-z0-9-]/g, "");
  const DRAFT_KEY = `usaaio-editor-draft-v1:${notebookId}`;
  const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

  const els = {
    title: document.querySelector("#editor-title"),
    subtitle: document.querySelector("#editorSubtitle"),
    toolbar: document.querySelector("#editorToolbar"),
    note: document.querySelector("#editorNote"),
    cells: document.querySelector("#editorCells"),
    empty: document.querySelector("#editorEmptyState"),
    kernel: document.querySelector("#kernelStatus"),
    runAll: document.querySelector("#runAllBtn"),
    addCell: document.querySelector("#addCellBtn"),
    reset: document.querySelector("#resetBtn"),
    download: document.querySelector("#downloadBtn"),
  };

  let originalNotebook = null;
  let cells = [];          // [{ type: "markdown" | "code", source: string }]
  let pyodide = null;
  let pyodideLoading = null;
  let running = false;

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  /* Small markdown renderer: enough for the problem statements
     (headings, bold/italic/code, fenced code blocks, lists, paragraphs). */
  function renderMarkdown(md) {
    const lines = md.split("\n");
    const out = [];
    let inCode = false;
    let codeBuf = [];
    let listBuf = [];
    let paraBuf = [];

    function inline(text) {
      let s = escapeHtml(text);
      s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      s = s.replace(/&amp;nbsp;/g, "&nbsp;");
      return s;
    }
    function flushPara() {
      if (paraBuf.length) {
        out.push(`<p>${inline(paraBuf.join(" "))}</p>`);
        paraBuf = [];
      }
    }
    function flushList() {
      if (listBuf.length) {
        out.push(`<ul>${listBuf.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`);
        listBuf = [];
      }
    }

    for (const line of lines) {
      if (line.trim().startsWith("```")) {
        if (inCode) {
          out.push(`<pre class="md-code"><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`);
          codeBuf = [];
          inCode = false;
        } else {
          flushPara();
          flushList();
          inCode = true;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(line);
        continue;
      }
      const heading = line.match(/^(#{1,4})\s+(.*)$/);
      if (heading) {
        flushPara();
        flushList();
        const level = Math.min(heading[1].length + 1, 5); // demote: nb h1 -> page h2
        out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
        continue;
      }
      const listItem = line.match(/^\s*[-*]\s+(.*)$/);
      if (listItem) {
        flushPara();
        listBuf.push(listItem[1]);
        continue;
      }
      if (!line.trim()) {
        flushPara();
        flushList();
        continue;
      }
      if (listBuf.length) {
        // continuation of the previous bullet
        listBuf[listBuf.length - 1] += ` ${line.trim()}`;
        continue;
      }
      paraBuf.push(line.trim());
    }
    if (inCode) out.push(`<pre class="md-code"><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`);
    flushPara();
    flushList();
    return out.join("\n");
  }

  /* ------------------------------ persistence ------------------------------ */

  function saveDraft() {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(cells));
    } catch (error) {
      /* storage full or blocked: editing still works, just not persisted */
    }
  }

  function loadDraft() {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return null;
      return parsed.filter((cell) => cell && typeof cell.source === "string");
    } catch (error) {
      return null;
    }
  }

  function cellsFromNotebook(nb) {
    return nb.cells.map((cell) => ({
      type: cell.cell_type === "markdown" ? "markdown" : "code",
      source: Array.isArray(cell.source) ? cell.source.join("") : String(cell.source || ""),
    }));
  }

  /* -------------------------------- rendering ------------------------------ */

  function autoSize(textarea) {
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight + 4}px`;
  }

  function renderCells() {
    els.cells.innerHTML = "";
    cells.forEach((cell, index) => {
      const wrap = document.createElement("div");
      wrap.className = `editor-cell editor-cell-${cell.type}`;
      wrap.dataset.index = String(index);

      if (cell.type === "markdown") {
        const body = document.createElement("div");
        body.className = "editor-md";
        body.innerHTML = renderMarkdown(cell.source);
        wrap.appendChild(body);
      } else {
        const bar = document.createElement("div");
        bar.className = "editor-cell-bar";
        const runBtn = document.createElement("button");
        runBtn.type = "button";
        runBtn.className = "button button-primary editor-run";
        runBtn.textContent = "Run";
        runBtn.addEventListener("click", () => runCell(index));
        const hint = document.createElement("span");
        hint.className = "editor-hint";
        hint.textContent = "Shift+Enter runs the cell";
        bar.appendChild(runBtn);
        bar.appendChild(hint);
        wrap.appendChild(bar);

        const textarea = document.createElement("textarea");
        textarea.className = "editor-code";
        textarea.spellcheck = false;
        textarea.value = cell.source;
        textarea.setAttribute("aria-label", `Code cell ${index + 1}`);
        textarea.addEventListener("input", () => {
          cells[index].source = textarea.value;
          autoSize(textarea);
          saveDraft();
        });
        textarea.addEventListener("keydown", (event) => {
          if (event.key === "Tab") {
            event.preventDefault();
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            textarea.value = `${textarea.value.slice(0, start)}    ${textarea.value.slice(end)}`;
            textarea.selectionStart = textarea.selectionEnd = start + 4;
            cells[index].source = textarea.value;
            saveDraft();
          }
          if (event.key === "Enter" && event.shiftKey) {
            event.preventDefault();
            runCell(index);
          }
        });
        wrap.appendChild(textarea);

        const output = document.createElement("div");
        output.className = "editor-output";
        output.hidden = true;
        wrap.appendChild(output);

        window.requestAnimationFrame(() => autoSize(textarea));
      }
      els.cells.appendChild(wrap);
    });
  }

  function outputElement(index) {
    const wrap = els.cells.querySelector(`[data-index="${index}"]`);
    return wrap ? wrap.querySelector(".editor-output") : null;
  }

  function appendOutput(el, text, kind) {
    if (!el) return;
    el.hidden = false;
    const pre = document.createElement("pre");
    pre.className = kind === "error" ? "editor-output-error" : "editor-output-text";
    pre.textContent = text;
    el.appendChild(pre);
  }

  /* -------------------------------- execution ------------------------------ */

  function setKernelStatus(text, busy) {
    if (els.kernel) {
      els.kernel.textContent = `Python: ${text}`;
      els.kernel.classList.toggle("busy", Boolean(busy));
    }
  }

  function ensurePyodide() {
    if (pyodide) return Promise.resolve(pyodide);
    if (pyodideLoading) return pyodideLoading;
    setKernelStatus("downloading runtime (~30-60s on first use)...", true);
    pyodideLoading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = PYODIDE_URL;
      script.onload = () => {
        window
          .loadPyodide()
          .then((instance) => {
            pyodide = instance;
            setKernelStatus("ready", false);
            resolve(instance);
          })
          .catch(reject);
      };
      script.onerror = () => reject(new Error("Could not download the Python runtime. Check your internet connection."));
      document.head.appendChild(script);
    }).catch((error) => {
      pyodideLoading = null;
      setKernelStatus("failed to start", false);
      throw error;
    });
    return pyodideLoading;
  }

  async function runCell(index) {
    if (running) return;
    const cell = cells[index];
    if (!cell || cell.type !== "code") return;
    const out = outputElement(index);
    if (out) {
      out.innerHTML = "";
      out.hidden = true;
    }

    let instance;
    try {
      instance = await ensurePyodide();
    } catch (error) {
      appendOutput(out, String(error.message || error), "error");
      return;
    }

    running = true;
    setKernelStatus(`running cell ${index + 1}...`, true);
    // matplotlib's pyodide backend appends figures to this element
    document.pyodideMplTarget = out;

    instance.setStdout({ batched: (text) => appendOutput(out, text, "text") });
    instance.setStderr({ batched: (text) => appendOutput(out, text, "error") });

    try {
      await instance.loadPackagesFromImports(cell.source);
      const result = await instance.runPythonAsync(cell.source);
      if (result !== undefined && result !== null) {
        appendOutput(out, String(result), "text");
        if (result && typeof result.destroy === "function") result.destroy();
      }
      if (out && out.hidden) {
        appendOutput(out, "✓ cell finished (no output)", "text");
      }
    } catch (error) {
      appendOutput(out, String(error.message || error), "error");
    } finally {
      running = false;
      setKernelStatus("ready", false);
    }
  }

  async function runAll() {
    for (let index = 0; index < cells.length; index += 1) {
      if (cells[index].type !== "code") continue;
      // eslint-disable-next-line no-await-in-loop
      await runCell(index);
    }
  }

  /* --------------------------------- actions ------------------------------- */

  function addCodeCell() {
    cells.push({ type: "code", source: "# scratch cell\n" });
    saveDraft();
    renderCells();
    const added = els.cells.querySelector(`[data-index="${cells.length - 1}"] textarea`);
    if (added) added.focus();
  }

  function resetNotebook() {
    if (!originalNotebook) return;
    const confirmed = window.confirm("Reset the notebook to the original problem? Your edits in this browser will be discarded.");
    if (!confirmed) return;
    cells = cellsFromNotebook(originalNotebook);
    try {
      window.localStorage.removeItem(DRAFT_KEY);
    } catch (error) {
      /* ignore */
    }
    renderCells();
  }

  function downloadNotebook() {
    const nb = {
      nbformat: 4,
      nbformat_minor: 5,
      metadata: (originalNotebook && originalNotebook.metadata) || {},
      cells: cells.map((cell) => {
        const base = {
          cell_type: cell.type,
          metadata: {},
          source: cell.source.split(/(?<=\n)/),
        };
        if (cell.type === "code") {
          base.execution_count = null;
          base.outputs = [];
        }
        return base;
      }),
    };
    const blob = new Blob([JSON.stringify(nb, null, 1)], { type: "application/x-ipynb+json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${notebookId || "notebook"}.ipynb`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  /* ---------------------------------- boot --------------------------------- */

  function showMissing() {
    if (els.title) els.title.textContent = "Notebook not found";
    if (els.subtitle) els.subtitle.textContent = "";
    if (els.empty) els.empty.hidden = false;
  }

  async function boot() {
    if (!notebookId) {
      showMissing();
      return;
    }
    let nb;
    try {
      const response = await fetch(`${root}notebooks/${notebookId}.ipynb`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      nb = await response.json();
    } catch (error) {
      showMissing();
      return;
    }

    originalNotebook = nb;
    const meta = (nb.metadata && nb.metadata.usaaio) || {};
    const problemData = window.USAAIO_PROBLEMS || { problems: [] };
    const problem = problemData.problems.find((item) => item.moduleId === notebookId && item.url);

    if (els.title) els.title.textContent = meta.title || notebookId;
    if (els.subtitle && problem) {
      els.subtitle.textContent = `${problem.difficulty} · ${problem.moduleId} · edits autosave in this browser`;
    }
    document.title = `${meta.title || notebookId} | USAAIO Guide`;

    cells = loadDraft() || cellsFromNotebook(nb);
    if (els.toolbar) els.toolbar.hidden = false;
    if (els.note) els.note.hidden = false;
    renderCells();

    if (els.runAll) els.runAll.addEventListener("click", runAll);
    if (els.addCell) els.addCell.addEventListener("click", addCodeCell);
    if (els.reset) els.reset.addEventListener("click", resetNotebook);
    if (els.download) els.download.addEventListener("click", downloadNotebook);
  }

  boot();
})();
