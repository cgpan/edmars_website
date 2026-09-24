/* ── EDM-ARS run replay ────────────────────────────────────────────────
   Ported from edmars_run_replay.html (built 2026-09-20 from the run of
   2026-08-29). Every timestamp, hand-off and call below is read from the
   run record; only the animation is added. */
(function () {
  "use strict";
  const root = document.getElementById("replay");
  if (!root) return;

  const RUN = {"meta":{"run":"edmars_jedm__dropout__attempt8","started":"2026-08-29T17:53:08Z","ended":"2026-08-29T18:22:41Z","wall":1773.3,"nCalls":21},"stages":[{"id":"formulating","label":"FORMULATING","agent":"pf","t0":3.43,"t1":260.12},{"id":"engineering","label":"ENGINEERING","agent":"de","t0":260.15,"t1":373.96},{"id":"analyzing","label":"ANALYZING","agent":"an","t0":374.0,"t1":649.27},{"id":"crit0","label":"CRITIQUING 0","agent":"cr","t0":649.3,"t1":721.66,"verdict":"REVISE"},{"id":"rev1","label":"REVISING 1","agent":"an","t0":723.29,"t1":1040.12},{"id":"crit1","label":"CRITIQUING 1","agent":"cr","t0":1040.15,"t1":1137.76,"verdict":"REVISE"},{"id":"rev2","label":"REVISING 2","agent":"an","t0":1137.79,"t1":1352.56},{"id":"crit2","label":"CRITIQUING 2","agent":"cr","t0":1352.59,"t1":1404.64,"verdict":"PASS"},{"id":"outline","label":"OUTLINE","agent":"oa","t0":1404.68,"t1":1456.83},{"id":"writing","label":"WRITING","agent":"wr","t0":1456.86,"t1":1758.74},{"id":"compile","label":"COMPILE","agent":"tex","t0":1758.74,"t1":1773.51}],"calls":[{"t":5.62,"clock":"17:53:13","agent":"problem_formulator","total":7990},{"t":27.1,"clock":"17:53:35","agent":"problem_formulator","total":7990},{"t":108.86,"clock":"17:54:56","agent":"problem_formulator","total":94154},{"t":173.74,"clock":"17:56:01","agent":"problem_formulator","total":93201},{"t":260.09,"clock":"17:57:28","agent":"problem_formulator","total":94641},{"t":314.55,"clock":"17:58:22","agent":"data_engineer","total":37478},{"t":446.57,"clock":"18:00:34","agent":"analyst","total":30542},{"t":720.51,"clock":"18:05:08","agent":"critic","total":64560},{"t":801.35,"clock":"18:06:29","agent":"analyst","total":31126},{"t":1137.73,"clock":"18:12:05","agent":"critic","total":67448},{"t":1222.64,"clock":"18:13:30","agent":"analyst","total":32288},{"t":1404.62,"clock":"18:16:32","agent":"critic","total":64604},{"t":1456.82,"clock":"18:17:24","agent":"outline_agent","total":14720},{"t":1469.2,"clock":"18:17:37","agent":"writer","total":68025},{"t":1501.41,"clock":"18:18:09","agent":"writer","total":69274},{"t":1558.47,"clock":"18:19:06","agent":"writer","total":70731},{"t":1595.32,"clock":"18:19:43","agent":"writer","total":69985},{"t":1648.64,"clock":"18:20:36","agent":"writer","total":71545},{"t":1685.81,"clock":"18:21:13","agent":"writer","total":69765},{"t":1700.16,"clock":"18:21:28","agent":"writer","total":68799},{"t":1758.69,"clock":"18:22:26","agent":"writer","total":73626}],"messages":[{"t":0.0,"src":"user","dst":"orch","art":"--prompt + --research-spec","note":"CLI hand-off: free-text question plus the locked JSON spec (specs/jedm5/p1b_hsls_dropout_figfix.json). 5 spec keys rejected as unrecognised, 5 recorded as provenance only.","kind":"input"},{"t":3.43,"src":"orch","dst":"pf","art":"run(user_prompt, memory, n=3)","note":"Orchestrator matches skills for the stage, injects them at {{SKILLS}}, and asks for 3 candidate specs.","kind":"artifact"},{"t":11.43,"src":"reg","dst":"pf","art":"hsls09_public.yaml","note":"Variable registry: waves, missingness, Tier-3 exclusions, protected attributes. Every predictor is validated against it.","kind":"ref"},{"t":15.43,"src":"mem","dst":"pf","art":"findings memory summary","note":"Cross-run memory: which outcomes prior runs already studied, and their open questions. Feeds the novelty self-assessment.","kind":"ref"},{"t":23.43,"src":"pf","dst":"s2","art":"4 search queries","note":"ProblemFormulator writes literature-search queries, then calls Semantic Scholar + arXiv over the network.","kind":"external"},{"t":63.43,"src":"s2","dst":"pf","art":"100 papers","note":"retrieved_literature.json - the raw pool. Titles are verified in three layers before any can be cited.","kind":"external"},{"t":260.12,"src":"pf","dst":"orch","art":"research_spec.json + literature_context.json","note":"Best of 3 candidates. 14 predictors, all base-year; outcome X3EVERDROP (2013); 12 papers selected from the pool of 100.","kind":"artifact"},{"t":260.15,"src":"orch","dst":"de","art":"research_spec.json","note":"Plus additional_constraints carried across from the locked spec, so the encoding rules reach the DataEngineer verbatim.","kind":"artifact"},{"t":305.15,"src":"de","dst":"box","art":"data_engineer_generated.py","note":"The agent writes pandas/sklearn code; it never touches the data itself. Docker SDK absent on this host, so the subprocess executor ran it.","kind":"external"},{"t":345.15,"src":"box","dst":"de","art":"train/test CSVs","note":"train_X, train_y, test_X, test_y, test_protected + school ids. 18,806 train / 4,697 test, split school-aware with zero group overlap.","kind":"external"},{"t":373.96,"src":"de","dst":"orch","art":"data_report.json","note":"analytic_n 23,503; 14 predictors; class balance 89.2/10.8; 4 variables flagged for >20% missingness; validation_passed true.","kind":"artifact"},{"t":374.0,"src":"orch","dst":"an","art":"data_report.json + CSVs","note":"","kind":"artifact"},{"t":434.0,"src":"an","dst":"box","art":"analysis code","note":"Five model families, inner StratifiedGroupKFold tuning, 1000-iteration cluster bootstrap, SHAP, subgroup and ablation analyses.","kind":"external"},{"t":574.0,"src":"box","dst":"an","art":"figures + tables","note":"8 figures and 4 tables written to the run directory.","kind":"external"},{"t":649.27,"src":"an","dst":"orch","art":"results.json","note":"XGBoost AUC 0.730 [0.708, 0.751]; engagement block adds 0.060 AUC; ECE 0.307; X1RACE subgroup gap 0.294 flagged.","kind":"artifact"},{"t":649.3,"src":"orch","dst":"cr","art":"spec + data_report + results","note":"First the deterministic pre-Critic guard runs (pcc_01..pcc_07). It found nothing critical, so the Critic was actually called.","kind":"artifact"},{"t":721.66,"src":"cr","dst":"orch","art":"review_report.json - REVISE","note":"Verdict 1 of 3. The per-cycle report is overwritten by the next one, so only the final PASS report survives on disk.","kind":"artifact"},{"t":723.29,"src":"orch","dst":"an","art":"revision_instructions","note":"Topological cascade: the Critic targeted the Analyst only, so only the Analyst and its downstream re-ran - not the DataEngineer, not the ProblemFormulator.","kind":"artifact"},{"t":1040.12,"src":"an","dst":"orch","art":"results.json (rev 1)","note":"","kind":"artifact"},{"t":1040.15,"src":"orch","dst":"cr","art":"spec + data_report + results","note":"","kind":"artifact"},{"t":1137.76,"src":"cr","dst":"orch","art":"review_report.json - REVISE","note":"Verdict 2 of 3.","kind":"artifact"},{"t":1137.79,"src":"orch","dst":"an","art":"revision_instructions","note":"","kind":"artifact"},{"t":1352.56,"src":"an","dst":"orch","art":"results.json (rev 2)","note":"","kind":"artifact"},{"t":1352.59,"src":"orch","dst":"cr","art":"spec + data_report + results","note":"","kind":"artifact"},{"t":1404.64,"src":"cr","dst":"orch","art":"review_report.json - PASS","note":"Quality 9/10. Three minor issues, all addressed to the Writer rather than sent back for re-analysis.","kind":"artifact"},{"t":1404.68,"src":"orch","dst":"oa","art":"results + spec + literature","note":"","kind":"artifact"},{"t":1456.83,"src":"oa","dst":"orch","art":"paper_outline.json","note":"A narrative hook plus per-section word targets and guidance. The Writer drafts against this, one section per call.","kind":"artifact"},{"t":1456.86,"src":"orch","dst":"wr","art":"everything + outline","note":"Before the Writer runs, the orchestrator tops the reference list back up: 12 selected + the pool of 100, composed across age bins, to 62 - the JEDM norm. Pure set arithmetic, no LLM call, no new search.","kind":"artifact"},{"t":1758.74,"src":"wr","dst":"orch","art":"paper.tex + references.bib","note":"8 Writer calls, one per section pass. The APA-7 template is never regenerated - the Writer fills it.","kind":"artifact"},{"t":1758.74,"src":"orch","dst":"tex","art":"paper.tex","note":"pdflatex -> bibtex -> pdflatex -> pdflatex","kind":"external"},{"t":1773.2,"src":"orch","dst":"mem","art":"findings update","note":"The run's open questions are written back to findings_memory/memory.yaml, where the next run's ProblemFormulator will read them.","kind":"ref"},{"t":1773.51,"src":"tex","dst":"out","art":"paper.pdf","note":"37 pages, 62 references, compiled clean.","kind":"external"}]};

  /* ── helpers ── */
  const $ = s => root.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  const el = (t, a, p) => {
    const n = document.createElementNS(NS, t);
    for (const k in (a || {})) n.setAttribute(k, a[k]);
    if (p) p.appendChild(n);
    return n;
  };
  const txt = (n, s) => { n.textContent = s; return n; };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const WALL = RUN.meta.wall;
  const TOTAL = WALL + 1.5;
  const START = new Date(RUN.meta.started);
  const FLIGHT = 46;                       // run-seconds a packet spends in flight
  const T_MIN = -FLIGHT;                   // pre-roll, so the first hand-off is seen leaving
  const SPEEDS = [15, 30, 60, 120, 240];

  // whole seconds first: adding a fractional t to the epoch can round up past the truncated counter
  const clockAt = t => new Date(START.getTime() + Math.max(0, Math.floor(t)) * 1000).toISOString().substr(11, 8);
  const elapsed = t => {
    const s = Math.max(0, Math.floor(t));      // truncate, like the clock beside it
    return "+" + String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  };
  const dur = s => {
    s = Math.round(s);
    return s >= 60 ? Math.floor(s / 60) + "m " + String(s % 60).padStart(2, "0") + "s" : s + "s";
  };
  const replayShort = sp => {
    const s = TOTAL / sp;
    return s >= 45 ? "≈ " + Math.round(s / 60) + " min" : "≈ " + Math.round(s) + " s";
  };
  const replayLength = sp => {
    const s = TOTAL / sp;
    if (s >= 90) return "about " + Math.round(s / 60) + " minutes";
    if (s >= 45) return "about a minute";
    return "about " + Math.round(s) + " seconds";
  };

  /* ── node model ── */
  const VBW = 966;
  const GEO = { railY: 214, railH: 24, railX0: 118, railX1: 830, railMid: 226,
                r1y: 8, r1h: 44, r2y: 76, r2h: 72, r3y: 300, r3h: 48, r3w: 186,
                colW: 128, cols: [124, 268, 412, 556, 700], chTop: 64, riser: 692 };
  const cx = i => GEO.cols[i] + GEO.colW / 2;
  const ROW1 = { s2: 0, reg: 1, box: 2, mem: 3, oa: 4 };
  const ROW2 = { pf: 0, de: 1, an: 2, cr: 3, wr: 4 };
  const ROW3 = { ckpt: 332, guard: 548, tex: 764 };

  const NODES = [
    { id: "user", row: "term", x: 0,   y: 204, w: 110, h: 44, label: "Researcher", sub: "CLI" },
    { id: "out",  row: "term", x: 842, y: 196, w: 124, h: 60, label: "paper.pdf",  sub: "37 pp · 62 refs" },
    { id: "s2",  row: 1, c: 0, label: "Semantic Scholar", sub: "+ arXiv · HTTP" },
    { id: "reg", row: 1, c: 1, label: "Data registry",    sub: "+ skill library" },
    { id: "box", row: 1, c: 2, label: "Code executor",    sub: "subprocess fallback" },
    { id: "mem", row: 1, c: 3, label: "Findings memory",  sub: "across runs" },
    { id: "oa",  row: 1, c: 4, label: "OutlineAgent",     sub: "temp 0.5 · 1 call" },
    { id: "pf", row: 2, c: 0, label: "ProblemFormulator", sub: "temp 0.7 · 5 calls" },
    { id: "de", row: 2, c: 1, label: "DataEngineer",      sub: "temp 0.0 · 1 call" },
    { id: "an", row: 2, c: 2, label: "Analyst",           sub: "temp 0.0 · 3 calls" },
    { id: "cr", row: 2, c: 3, label: "Critic",            sub: "temp 0.0 · 3 calls" },
    { id: "wr", row: 2, c: 4, label: "Writer",            sub: "temp 0.3 · 8 calls" },
    { id: "ckpt",  row: 3, label: "Checkpoint + cost meter", sub: "written after every stage" },
    { id: "guard", row: 3, label: "Pre-Critic guard",        sub: "deterministic · pcc_01–07" },
    { id: "tex",   row: 3, label: "LaTeX toolchain",         sub: "pdflatex ▸ bibtex ▸ ×2" }
  ];
  const NODE = {};
  NODES.forEach(n => {
    if (n.row === 1) { n.x = GEO.cols[n.c]; n.y = GEO.r1y; n.w = GEO.colW; n.h = GEO.r1h; }
    if (n.row === 2) { n.x = GEO.cols[n.c]; n.y = GEO.r2y; n.w = GEO.colW; n.h = GEO.r2h; }
    if (n.row === 3) { n.w = GEO.r3w; n.h = GEO.r3h; n.y = GEO.r3y; n.x = ROW3[n.id] - GEO.r3w / 2; }
    n.cx = n.x + n.w / 2;
    NODE[n.id] = n;
  });
  const LABEL = { user: "Researcher", orch: "Orchestrator", out: "paper.pdf",
    s2: "Semantic Scholar", reg: "Data registry", box: "Code executor",
    mem: "Findings memory", oa: "OutlineAgent", pf: "ProblemFormulator",
    de: "DataEngineer", an: "Analyst", cr: "Critic", wr: "Writer", tex: "LaTeX" };

  /* ── message routing ── */
  function pathFor(src, dst, viaX) {
    const R = GEO.railMid, CH = GEO.chTop, RI = GEO.riser;
    if (src === "user") return [[110, R], [250, R]];
    if (dst === "out") return [[NODE.tex.x + NODE.tex.w, 324], [904, 324], [904, 256]];
    if (src === "orch") {
      if (dst in ROW2) { const x = cx(ROW2[dst]); return [[viaX, R], [x, R], [x, GEO.r2y + GEO.r2h]]; }
      if (dst in ROW1) { const x = cx(ROW1[dst]); return [[viaX, R], [RI, R], [RI, CH], [x, CH], [x, GEO.r1y + GEO.r1h]]; }
      if (dst in ROW3) { const x = ROW3[dst];      return [[viaX, R], [x, R], [x, GEO.r3y]]; }
    }
    if (dst === "orch") {
      if (src in ROW2) { const x = cx(ROW2[src]); return [[x, GEO.r2y + GEO.r2h], [x, R]]; }
      if (src in ROW1) { const x = cx(ROW1[src]); return [[x, GEO.r1y + GEO.r1h], [x, CH], [RI, CH], [RI, R]]; }
      if (src in ROW3) { const x = ROW3[src];      return [[x, GEO.r3y], [x, R]]; }
    }
    const a = NODE[src], b = NODE[dst];                // agent ↔ resource, direct
    const ay = a.row === 1 ? a.y + a.h : a.y, by = b.row === 1 ? b.y + b.h : b.y;
    if (a.cx === b.cx) return [[a.cx, ay], [b.cx, by]];
    return [[a.cx, ay], [a.cx, CH], [b.cx, CH], [b.cx, by]];
  }
  function pointAt(p, prog) {
    let L = 0; const seg = [];
    for (let i = 1; i < p.length; i++) {
      const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      seg.push(d); L += d;
    }
    let want = L * prog;
    for (let i = 0; i < seg.length; i++) {
      if (want <= seg[i] || i === seg.length - 1) {
        const f = seg[i] ? Math.min(1, want / seg[i]) : 1;
        return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f];
      }
      want -= seg[i];
    }
    return p[p.length - 1];
  }

  /* ── messages: stagger same-second hand-offs so packets can be told apart ── */
  const MSG = RUN.messages.map(m => Object.assign({}, m));
  (function prep() {
    let i = 0;
    while (i < MSG.length) {
      let j = i;
      while (j + 1 < MSG.length && MSG[j + 1].t === MSG[i].t) j++;
      for (let k = i; k <= j; k++) MSG[k].ta = MSG[k].t + (k - i) * 9;
      i = j + 1;
    }
    MSG.sort((a, b) => a.ta - b.ta);
    let lastIn = 250;
    MSG.forEach(m => {
      m.via = lastIn;
      if (m.dst === "orch") {
        if (m.src in ROW2) lastIn = cx(ROW2[m.src]);
        else if (m.src in ROW1) lastIn = GEO.riser;
        else if (m.src in ROW3) lastIn = ROW3[m.src];
      }
      m.path = pathFor(m.src, m.dst, m.via);
      m.d = m.path.map((q, i) => (i ? "L" : "M") + q[0] + " " + q[1]).join(" ");
      m.chip = m.art.length > 30 ? m.art.slice(0, 29) + "…" : m.art;
    });
  })();

  /* ── graph ── */
  const gSvg = $("#rp-graph");
  const nodeEls = {};
  const fitTargets = [];
  (function buildGraph() {
    const gEdge = el("g", {}, gSvg), gRail = el("g", {}, gSvg), gNode = el("g", {}, gSvg);
    el("g", { id: "rp-pkts" }, gSvg);

    txt(el("text", { class: "rp-tier", x: 4, y: 20 }, gEdge), "RESOURCES");
    txt(el("text", { class: "rp-tier", x: 4, y: 96 }, gEdge), "AGENTS");
    txt(el("text", { class: "rp-tier", x: 4, y: 322 }, gEdge), "ORCH-ONLY");

    GEO.cols.forEach((x0, i) => {
      const x = cx(i);
      el("line", { class: "rp-edge", x1: x, y1: GEO.r1y + GEO.r1h, x2: x, y2: GEO.r2y }, gEdge);
      el("line", { class: "rp-edge", x1: x, y1: GEO.r2y + GEO.r2h, x2: x, y2: GEO.railY }, gEdge);
    });
    Object.values(ROW3).forEach(x =>
      el("line", { class: "rp-edge dash", x1: x, y1: GEO.railY + GEO.railH, x2: x, y2: GEO.r3y }, gEdge));
    // riser the orchestrator uses to reach the findings memory and the OutlineAgent
    el("path", { class: "rp-edge dash",
      d: `M ${GEO.riser} ${GEO.railY} V ${GEO.chTop} H ${cx(3)} M ${GEO.riser} ${GEO.chTop} H ${cx(4)}` }, gEdge);
    el("line", { class: "rp-edge", x1: 110, y1: GEO.railMid, x2: GEO.railX0, y2: GEO.railMid }, gEdge);
    el("line", { class: "rp-edge", x1: GEO.railX1, y1: GEO.railMid, x2: 842, y2: GEO.railMid }, gEdge);
    el("path", { class: "rp-edge dash", d: `M ${NODE.tex.x + NODE.tex.w} 324 H 904 V 256` }, gEdge);

    el("rect", { class: "rp-rail", x: GEO.railX0, y: GEO.railY,
      width: GEO.railX1 - GEO.railX0, height: GEO.railH, rx: GEO.railH / 2 }, gRail);
    const railLab = txt(el("text", { class: "rp-rail-lab", x: (GEO.railX0 + GEO.railX1) / 2,
      y: GEO.railMid + 4, "text-anchor": "middle" }, gRail), "ORCHESTRATOR — STATE MACHINE + MESSAGE ROUTER");
    fitTargets.push([railLab, GEO.railX1 - GEO.railX0 - 40]);

    NODES.forEach(n => {
      const g = el("g", { class: "rp-ng is-idle" }, gNode);
      el("rect", { class: "rp-ring", x: n.x - 3, y: n.y - 3, width: n.w + 6, height: n.h + 6, rx: 8,
        style: `transform-origin:${n.cx}px ${n.y + n.h / 2}px` }, g);
      el("rect", { class: "rp-n-box" + (n.row === "term" ? " t-term" : ""),
        x: n.x, y: n.y, width: n.w, height: n.h, rx: 5 }, g);
      const mid = n.y + n.h / 2;
      const lab = txt(el("text", { class: "rp-n-lab", x: n.cx, y: mid - 3, "text-anchor": "middle" }, g), n.label);
      const sub = txt(el("text", { class: "rp-n-sub", x: n.cx, y: mid + 12, "text-anchor": "middle" }, g), n.sub);
      fitTargets.push([lab, n.w - 12], [sub, n.w - 12]);
      nodeEls[n.id] = g;
    });
  })();
  const pktG = gSvg.querySelector("#rp-pkts");
  const CHIP_CW = 13 * 0.6;                // JetBrains Mono advance at the chip's 13px
  const CHIP_H = 21;
  const VBH = 384;

  /* shrink any label that overflows its box once the real fonts have loaded */
  function fitLabels() {
    fitTargets.forEach(([node, maxW]) => {
      node.style.fontSize = "";
      const w = node.getComputedTextLength();
      if (w > maxW) {
        const base = parseFloat(getComputedStyle(node).fontSize);
        node.style.fontSize = Math.max(8.5, base * maxW / w).toFixed(2) + "px";
      }
    });
  }
  fitLabels();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLabels);

  /* ── timeline: drawn 1:1 in CSS pixels, so its text stays readable at every width ── */
  const tlSvg = $("#rp-timeline");
  const tlBody = $("#rp-tl");
  const TH = 136, BAND_Y = 40, BAND_H = 26, AXIS_Y = 112;
  const SHORT = { FORMULATING: "FORMULATE", ENGINEERING: "ENGINEER", ANALYZING: "ANALYSE",
    "CRITIQUING 0": "CRIT", "CRITIQUING 1": "CRIT", "CRITIQUING 2": "CRIT",
    "REVISING 1": "REVISE 1", "REVISING 2": "REVISE 2", OUTLINE: "OUTLINE",
    WRITING: "WRITE", COMPILE: "TeX" };
  const bandKind = st => st.verdict ? (st.verdict === "PASS" ? "k-pass" : "k-revise")
                                    : (st.agent === "tex" ? "k-mech" : "k-work");
  let TL = null;

  function buildTimeline() {
    const W = Math.max(260, Math.round(tlSvg.getBoundingClientRect().width));
    if (TL && TL.W === W) return false;
    tlSvg.textContent = "";
    tlSvg.setAttribute("viewBox", `0 0 ${W} ${TH}`);
    tlSvg.setAttribute("height", TH);
    const X0 = 8, X1 = W - 8;
    const xs = t => X0 + (clamp(t, 0, TOTAL) / TOTAL) * (X1 - X0);
    const pxPerSec = (X1 - X0) / TOTAL;
    const CW = 10.5 * 0.66;                // label advance incl. letter-spacing
    const gArc = el("g", {}, tlSvg), gBand = el("g", {}, tlSvg), gTick = el("g", {}, tlSvg),
          gAx = el("g", {}, tlSvg), gHead = el("g", {}, tlSvg);

    const crits = RUN.stages.filter(s => s.verdict);
    const arcs = RUN.stages.filter(s => s.id.indexOf("rev") === 0).map((r, i) =>
      [xs(crits[i].t1), xs(RUN.stages.find(s => s.id === "crit" + (i + 1)).t0)]);
    const form = ["revision cycle ", "cycle "].find(f =>
      arcs.every(([a, b]) => (f.length + 1) * CW <= b - a - 4));
    arcs.forEach(([a, b], i) => {
      el("path", { class: "rp-arc", d: `M ${a} ${BAND_Y} C ${a} 12, ${b} 12, ${b} ${BAND_Y}` }, gArc);
      if (form) txt(el("text", { class: "rp-arclab", x: (a + b) / 2, y: 12, "text-anchor": "middle" }, gArc), form + (i + 1));
    });

    const bands = [];
    RUN.stages.forEach(st => {
      const x = xs(st.t0), w = Math.max(2.5, xs(st.t1) - xs(st.t0));
      const k = bandKind(st);
      const g = el("g", { class: "rp-bandg" }, gBand);
      el("rect", { class: "rp-band " + k, x, y: BAND_Y, width: w, height: BAND_H, rx: 2 }, g);
      const lab = SHORT[st.label] || st.label;
      if (w >= lab.length * CW + 10)
        txt(el("text", { class: "rp-bandlab " + k, x: x + w / 2, y: BAND_Y + 17, "text-anchor": "middle" }, g), lab);
      if (st.verdict)
        txt(el("text", { class: "rp-vmark " + k, x: x + w / 2, y: 81, "text-anchor": "middle" }, g), st.verdict);
      bands.push({ st, g });
    });

    const ticks = [];
    const maxTok = Math.max.apply(null, RUN.calls.map(c => c.total));
    RUN.calls.forEach(c => {
      const h = 4 + 24 * Math.sqrt(c.total / maxTok);
      const r = el("rect", { class: "rp-tick" + (c.agent === "critic" ? " cr" : ""),
        x: xs(c.t) - 1.5, y: AXIS_Y - h, width: 3, height: h, rx: 1 }, gTick);
      ticks.push({ c, r });
    });
    el("line", { class: "rp-axis", x1: X0, y1: AXIS_Y + 0.5, x2: X1, y2: AXIS_Y + 0.5 }, gAx);

    // axis labels: as many five-minute marks as fit, plus the recorded end time
    const minGap = 80;
    const step = [300, 600, 900, 1800].find(s => s * pxPerSec >= minGap) || 1800;
    const marks = [];
    for (let t = 0; t < WALL; t += step) marks.push(t);
    if (marks.length > 1 && (WALL - marks[marks.length - 1]) * pxPerSec < minGap) marks.pop();
    marks.push(WALL);
    marks.forEach((t, i) => {
      const first = i === 0, lastM = i === marks.length - 1;
      txt(el("text", { class: "rp-axlab", x: lastM ? X1 : xs(t), y: 128,
        "text-anchor": first ? "start" : (lastM ? "end" : "middle") }, gAx), clockAt(t));
    });

    const headLine = el("line", { class: "rp-head-line", x1: 0, y1: 4, x2: 0, y2: AXIS_Y }, gHead);
    const headDot = el("circle", { class: "rp-head-dot", cx: 0, cy: AXIS_Y, r: 5 }, gHead);
    const pillW = 62;
    const headPill = el("rect", { class: "rp-head-pill", x: 0, y: 117, width: pillW, height: 17, rx: 3 }, gHead);
    const headLab = el("text", { class: "rp-head-lab", x: 0, y: 129.5, "text-anchor": "middle" }, gHead);

    TL = { W, X0, X1, xs, bands, ticks, headLine, headDot, headPill, headLab, pillW };
    return true;
  }
  buildTimeline();

  /* ── render ── */
  const capArt = $("#rp-cap-art"), capRoute = $("#rp-cap-route"), capNote = $("#rp-cap-note");
  const stageEl = $("#rp-stage"), pill = $("#rp-pill");
  const clockEl = $("#rp-clock"), elapsedEl = $("#rp-elapsed");
  let T = TOTAL, playing = false, speed = SPEEDS[1], last = 0, touched = false;
  let capKey = null, ariaKey = null;

  const stageAt = t => { for (const s of RUN.stages) if (t >= s.t0 && t < s.t1) return s; return null; };

  function setCaption(key, art, route, note) {
    if (key === capKey) return;
    capKey = key;
    capArt.textContent = art; capRoute.textContent = route; capNote.textContent = note;
  }

  function render(t) {
    const st = stageAt(t);
    const done = t >= WALL;
    const tc = clamp(t, 0, WALL);

    clockEl.textContent = clockAt(tc);
    elapsedEl.textContent = elapsed(tc);
    let pk, pt;
    if (done) { pt = "Completed"; pk = "done"; }
    else if (st) { pt = st.label; pk = "run"; }
    else { pt = t < 0.5 ? "Initialized" : "Routing"; pk = "idle"; }
    if (pill.textContent !== pt) pill.textContent = pt;
    if (pill.dataset.kind !== pk) pill.dataset.kind = pk;
    stageEl.textContent = done ? "run complete"
      : st ? st.label + " · " + dur(st.t1 - st.t0) : (t < 0.5 ? "run starting" : "routing");

    NODES.forEach(n => {
      let cls;
      if (n.id === "user") cls = t > 0 ? "is-done" : "is-active";
      else if (n.id === "out") cls = t >= RUN.stages[RUN.stages.length - 1].t1 ? "is-done" : "is-idle";
      else if (n.id === "ckpt") cls = t > RUN.stages[0].t1 ? "is-done" : "is-idle";
      else if (n.id === "guard") cls = t > RUN.stages[3].t0 ? "is-done" : "is-idle";
      else {
        const active = st && st.agent === n.id;
        const used = MSG.some(m => m.ta <= t && (m.src === n.id || m.dst === n.id));
        cls = active ? "is-active" : (used ? "is-done" : "is-idle");
      }
      const want = "rp-ng " + cls;
      if (nodeEls[n.id].getAttribute("class") !== want) nodeEls[n.id].setAttribute("class", want);
    });

    pktG.textContent = "";
    let latest = null;
    const live = [];
    MSG.forEach(m => {
      if (m.ta <= t) latest = m;
      const p = (t - (m.ta - FLIGHT)) / FLIGHT;
      if (p <= 0 || p >= 1 || REDUCED) return;
      live.push({ m, xy: pointAt(m.path, p) });
    });
    live.forEach(({ m }) => el("path", { class: "rp-pkt-trail", d: m.d }, pktG));
    // Chips sit above their packet; when several are in flight at once, a later one steps
    // below or further out instead of covering an earlier one, so every label stays legible.
    const placed = [];
    live.forEach(({ m, xy: [x, y] }) => {
      const w = m.chip.length * CHIP_CW + 18;
      const cc = clamp(x, w / 2 + 2, VBW - w / 2 - 2);
      const x0 = cc - w / 2, x1 = cc + w / 2;
      const free = top => top >= 1 && top + CHIP_H <= VBH - 1 && !placed.some(r =>
        x0 < r.x1 + 4 && x1 > r.x0 - 4 && top < r.y1 + 3 && top + CHIP_H > r.y0 - 3);
      const cands = [y - 29, y + 8, y - 53, y + 32, y - 77, y + 56];
      let top = cands.find(free);
      if (top === undefined) top = clamp(y - 29, 1, VBH - CHIP_H - 1);
      placed.push({ x0, x1, y0: top, y1: top + CHIP_H });
      if (top !== y - 29) {                     // displaced: tie the chip back to its packet
        const edge = top > y ? top : top + CHIP_H;
        el("line", { class: "rp-pkt-lead", x1: x, y1: y, x2: clamp(x, x0 + 6, x1 - 6), y2: edge }, pktG);
      }
      el("rect", { class: "rp-pkt-chip", x: x0, y: top, width: w, height: CHIP_H, rx: 3 }, pktG);
      txt(el("text", { class: "rp-pkt-txt", x: cc, y: top + 15, "text-anchor": "middle" }, pktG), m.chip);
    });
    live.forEach(({ xy: [x, y] }) => el("circle", { class: "rp-pkt", cx: x, cy: y, r: 4.5 }, pktG));

    if (!touched && done) {
      setCaption("intro", "run complete", "",
        "Press Replay run to watch the 29-minute run compressed into " + replayLength(speed) +
        ", or drag the trace below to scrub.");
    } else if (latest) {
      setCaption(latest.ta, latest.art,
        LABEL[latest.src] + "  ▸  " + LABEL[latest.dst] + "   ·   " + clockAt(latest.t) + " UTC",
        latest.note || "Routed by the orchestrator; no transformation, no commentary.");
    } else {
      setCaption("none", "waiting for input", "", "The pipeline is initialised. Nothing has been sent yet.");
    }

    TL.bands.forEach(({ st: s, g }) =>
      g.classList.toggle("future", t < s.t0 + Math.min(4, (s.t1 - s.t0) / 2)));
    TL.ticks.forEach(({ c, r }) => r.classList.toggle("future", t < c.t));
    const hx = TL.xs(t);
    TL.headLine.setAttribute("x1", hx); TL.headLine.setAttribute("x2", hx);
    TL.headDot.setAttribute("cx", hx);
    const px = clamp(hx - TL.pillW / 2, 0, TL.W - TL.pillW);
    TL.headPill.setAttribute("x", px);
    TL.headLab.setAttribute("x", px + TL.pillW / 2);
    TL.headLab.textContent = clockAt(tc);

    const phase = pt.toLowerCase();
    const ak = Math.floor(tc) + "|" + phase;
    if (ak !== ariaKey) {
      ariaKey = ak;
      tlBody.setAttribute("aria-valuenow", Math.floor(tc));
      tlBody.setAttribute("aria-valuetext", clockAt(tc) + " UTC, " + elapsed(tc) + ", " + phase);
    }
  }

  /* ── transport ── */
  const btnReplay = $("#rp-replay"), btnToggle = $("#rp-toggle"), btnEnd = $("#rp-end");
  const ICON = {
    play:  '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2v9.6L10.6 6z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.2 1.3h2.8v9.4H2.2zM7 1.3h2.8v9.4H7z" fill="currentColor"/></svg>'
  };
  function syncButtons() {
    const atEnd = T >= TOTAL - 0.5;
    btnToggle.innerHTML = (playing ? ICON.pause : ICON.play) + "<span>" + (playing ? "Pause" : "Resume") + "</span>";
    btnToggle.disabled = !playing && atEnd;
    btnToggle.setAttribute("aria-label", playing ? "Pause the replay" : "Resume the replay from here");
  }
  function seek(t) { touched = true; T = clamp(t, T_MIN, TOTAL); render(T); syncButtons(); }
  function play() {
    if (T >= TOTAL - 0.5) T = T_MIN;
    touched = true; playing = true; last = performance.now();
    syncButtons();
    requestAnimationFrame(loop);
  }
  function pause() { playing = false; syncButtons(); }
  function loop(now) {
    if (!playing) return;
    const dt = Math.min(0.25, (now - last) / 1000); last = now;
    T += dt * speed;
    if (T >= TOTAL) { T = TOTAL; render(T); pause(); return; }
    render(T);
    requestAnimationFrame(loop);
  }
  btnReplay.addEventListener("click", () => { T = T_MIN; if (!playing) play(); else render(T); });
  btnToggle.addEventListener("click", () => (playing ? pause() : play()));
  btnEnd.addEventListener("click", () => { pause(); seek(TOTAL); });

  const speedIn = $("#rp-speed"), speedOut = $("#rp-speed-out");
  function setSpeed(i) {
    speed = SPEEDS[i];
    speedOut.textContent = speed + "× · " + replayShort(speed);
    speedIn.setAttribute("aria-valuetext", speed + " times real time; the full run replays in " + replayLength(speed));
    speedIn.style.setProperty("--fill", (i / (SPEEDS.length - 1) * 100) + "%");
    if (!touched) { capKey = null; render(T); }
  }
  speedIn.addEventListener("input", () => setSpeed(+speedIn.value));
  setSpeed(+speedIn.value);

  // scrubbing: click or drag anywhere on the trace
  function scrubFrom(ev) {
    const r = tlSvg.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width * TL.W;
    seek((x - TL.X0) / (TL.X1 - TL.X0) * TOTAL);
  }
  let scrubbing = false;
  tlBody.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    pause(); scrubbing = true;
    try { tlBody.setPointerCapture(e.pointerId); } catch (_) {}
    scrubFrom(e);
  });
  tlBody.addEventListener("pointermove", e => { if (scrubbing) scrubFrom(e); });
  const endScrub = e => { scrubbing = false; try { tlBody.releasePointerCapture(e.pointerId); } catch (_) {} };
  tlBody.addEventListener("pointerup", endScrub);
  tlBody.addEventListener("pointercancel", endScrub);
  tlBody.addEventListener("keydown", e => {
    const step = e.shiftKey ? 60 : 15;
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowUp") { pause(); seek(T + step); }
    else if (k === "ArrowLeft" || k === "ArrowDown") { pause(); seek(T - step); }
    else if (k === "PageUp") { pause(); seek(T + 300); }
    else if (k === "PageDown") { pause(); seek(T - 300); }
    else if (k === "Home") { pause(); seek(0); }
    else if (k === "End") { pause(); seek(TOTAL); }
    else if (k === " " || k === "k") { playing ? pause() : play(); }
    else return;
    e.preventDefault();
  });

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (buildTimeline()) render(T); }, 120);
  });

  /* ── boot at the completed state: the whole architecture, lit ── */
  render(T);
  syncButtons();
})();
