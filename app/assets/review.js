/* review.js -- the final review's shared machinery (lesson 27a-d; docs/overhauls/lesson27_overhaul.md).

   Four pages, one per topic, each its own code (JM, 2026-12-09: "each topic should yield a distinct code"). A third caller
   is past here, so what the four share lives in this file instead of four copies:

     Review.U             drawing and arithmetic helpers (lesson 18's), destructured by each page
     Review.page(cfg)     stages, their targets (lesson 18's bowling cards, practice switch included) and the exam's parts
     Review.ready(pass)   called from Score.init's onReady: opens every stage and restores saved progress
     Review.tabs(id)      the bar of tabs across the top: the four pages, a tick on each one finished
     Review.BranchTree    a tree drawn root-left, tips right; click a branch to put an event on it (27b, 27c)

   A stage's exam parts show from the start; the key under them opens once the stage's targets are hit (JM, 2026-12-09:
   no multiple choice, no made-up wrong answers; just show the key). Each target is one bit, its first try, and retries
   until hit. The code mints when every target is hit. Progress (which targets are hit) is kept in localStorage under the
   page's passcode, so a student who leaves a tab and comes back finds it as they left it; Score keeps the bits themselves.

   Everything is inside the Review namespace, so nothing here collides with sim.js's globals (its setupCanvas included). */
(function (global) {
  "use strict";
  const INK = "#1d1d1b", MUTED = "#6b6b68", HOT = "#b23a48", BLUE = "#2f6b8f", GREEN = "#4a7a2a", ORANGE = "#e8730c", RULE = "#e2e0d9";
  const $ = id => document.getElementById(id);
  const lab = s => '<span class="label">' + s + "</span>";
  const f2 = v => v == null || Number.isNaN(v) ? "–" : v.toFixed(2);
  const f1 = v => v == null || Number.isNaN(v) ? "–" : v.toFixed(1);
  const pc = v => v == null || Number.isNaN(v) ? "–" : Math.round(100 * v) + "%";
  const meanOf = a => { const v = a.filter(x => x != null && !Number.isNaN(x)); return v.length ? v.reduce((x, y) => x + y, 0) / v.length : null; };
  const median = a => { const s = a.filter(x => x != null).slice().sort((x, y) => x - y), n = s.length; return !n ? null : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  function lsSlope(xs, ys) { const mx = meanOf(xs), my = meanOf(ys); let a = 0, b = 0; xs.forEach((x, i) => { a += (x - mx) * (ys[i] - my); b += (x - mx) ** 2; }); return b ? a / b : null; }
  function corr(xs, ys) { const mx = meanOf(xs), my = meanOf(ys); let a = 0, b = 0, c = 0; xs.forEach((x, i) => { a += (x - mx) * (ys[i] - my); b += (x - mx) ** 2; c += (ys[i] - my) ** 2; }); return b && c ? a / Math.sqrt(b * c) : null; }
  /* normal deviates and a binomial draw (lesson 16's inverse CDF while the mean is small, normal beyond) */
  function gaussR(rng) { let u = 0, v = 0; while (u === 0) u = rng(); while (v === 0) v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function binom(n, p, rng) {
    if (p <= 0 || n <= 0) return 0; if (p >= 1) return n; if (p > 0.5) return n - binom(n, 1 - p, rng);
    const m = n * p;
    if (m < 30) { const q = 1 - p, r = p / q; let pr = Math.pow(q, n), c = pr, k = 0; const u = rng(); while (u > c && k < n) { pr *= r * (n - k) / (k + 1); k++; c += pr; } return k; }
    const k = Math.round(m + Math.sqrt(m * (1 - p)) * gaussR(rng)); return k < 0 ? 0 : k > n ? n : k;
  }
  /* index into a cumulative weight array */
  function pickCum(cum, total, rng) { const u = rng() * total; let lo = 0, hi = cum.length - 1; while (lo < hi) { const mid = (lo + hi) >> 1; if (cum[mid] < u) lo = mid + 1; else hi = mid; } return lo; }

  function cardText(ctx, t, x, y, o) { o = o || {}; ctx.fillStyle = o.col || INK; ctx.font = (o.bold ? "600 " : "") + (o.size || 15) + "px " + (o.mono ? "ui-monospace, Menlo, monospace" : "-apple-system, sans-serif");
    ctx.textAlign = o.align || "left"; ctx.textBaseline = o.base || "middle"; ctx.fillText(t, x, y); }
  function polyline(ctx, pts, col, lw, alpha, dash) {
    if (!pts.length) return;
    ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore();
  }
  function dot(ctx, x, y, r, fill, stroke, lw) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.3; ctx.stroke(); } }
  /* a plot frame: x0, y0 (top), w, h over [xa, xb] x [ya, yb] */
  function frame(x0, y0, w, h, xa, xb, ya, yb, logy) {
    const ly = v => Math.log10(Math.max(v, 1e-12));
    return { x0, y0, w, h, xa, xb, ya, yb, x: v => x0 + (v - xa) / (xb - xa) * w,
             y: logy ? v => y0 + h - (ly(v) - ly(ya)) / (ly(yb) - ly(ya)) * h : v => y0 + h - (v - ya) / (yb - ya) * h };
  }
  function axes(ctx, F, xt, yt, xlab, ylab) {
    ctx.strokeStyle = "#cfccc2"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(F.x0, F.y0); ctx.lineTo(F.x0, F.y0 + F.h); ctx.lineTo(F.x0 + F.w, F.y0 + F.h); ctx.stroke();
    for (const [v, t] of yt) cardText(ctx, t, F.x0 - 6, F.y(v), { size: 10.5, col: MUTED, align: "right" });
    for (const [v, t] of xt) cardText(ctx, t, F.x(v), F.y0 + F.h + 12, { size: 10.5, col: MUTED, align: "center" });
    if (xlab) cardText(ctx, xlab, F.x0 + F.w / 2, F.y0 + F.h + 28, { size: 11, col: MUTED, align: "center" });
    if (ylab) { ctx.save(); ctx.translate(F.x0 - 40, F.y0 + F.h / 2); ctx.rotate(-Math.PI / 2); cardText(ctx, ylab, 0, 0, { size: 11, col: MUTED, align: "center" }); ctx.restore(); }
  }
  const ticks = (a, b, n, fmt) => Array.from({ length: n + 1 }, (_, i) => { const v = a + (b - a) * i / n; return [v, fmt ? fmt(v) : String(+v.toFixed(2))]; });

  /* canvases that stay inside their panel (lesson 10's override, as lessons 17 and 18 carry it). Draw in a fixed
     design frame (fw x fh); frameCanvas scales it to the room the panel has. */
  let FIT_EPOCH = 0;
  function setupCanvas(canvas, h) {
    const dpr = global.devicePixelRatio || 1;
    if (!canvas.dataset.cssW) { canvas.dataset.cssW = String(canvas.width); canvas.dataset.cssH = String(canvas.height); }
    const declW = +canvas.dataset.cssW;
    let cssW;
    if (canvas.dataset.fitW && canvas.dataset.fitEpoch === String(FIT_EPOCH)) cssW = +canvas.dataset.fitW;
    else {
      const host = canvas.parentElement; let room = 0;
      if (host) { const cs = getComputedStyle(host); room = host.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0); }
      if (room > 60) { cssW = Math.round(Math.min(room, declW)); canvas.dataset.fitW = String(cssW); canvas.dataset.fitEpoch = String(FIT_EPOCH); }
      else cssW = declW;
    }
    const cssH = h == null ? +canvas.dataset.cssH : h;
    canvas.dataset.drawW = String(cssW); canvas.dataset.drawH = String(cssH);
    canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
    canvas.style.width = cssW + "px"; canvas.style.height = cssH + "px";
    const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W: cssW, H: cssH };
  }
  function frameCanvas(cv, fw, fh) {
    if (typeof cv === "string") cv = $(cv);
    let { ctx, W } = setupCanvas(cv, null);
    const k = W / fw, want = Math.round(fh * k);
    if (Math.abs(+cv.dataset.drawH - want) > 1) ({ ctx, W } = setupCanvas(cv, want));
    ctx.clearRect(0, 0, W, want); ctx.save(); ctx.scale(k, k);
    return { ctx, k };
  }
  /* a click on a canvas drawn by frameCanvas, in design units */
  function framePt(cv, e, fw) { const r = cv.getBoundingClientRect(), k = r.width / fw; return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }; }

  const U = { INK, MUTED, HOT, BLUE, GREEN, ORANGE, RULE, $, lab, f1, f2, pc, meanOf, median, lsSlope, corr, gaussR, binom, pickCum,
              cardText, polyline, dot, frame, axes, ticks, setupCanvas, frameCanvas, framePt };

  /* ================= the page ================= */
  const P = { cfg: null, parts: {}, stages: {}, qs: {}, ready: false, key: null, allDone: false };
  const hasScore = () => typeof global.Score !== "undefined";
  /* a page passes its own record(name, ok), which writes its BIT map's slot (so the page's scoring is checkable where it is declared) */
  function record(bitName, ok) { const pos = P.cfg.bits[bitName]; if (pos == null || !hasScore() || !global.Score.recordCheckpoint) return; P.cfg.record(bitName, ok); }
  const firstTry = bitName => !hasScore() || !global.Score.isAnswered || !global.Score.isAnswered("scaffold", P.cfg.bits[bitName]);
  function bump(stage) { if (hasScore() && global.Score.bumpManipulation) global.Score.bumpManipulation(stage); }
  const isStudy = () => hasScore() && global.Score.isStudy && global.Score.isStudy();

  /* ---- saved progress, under the page's passcode ---- */
  function save() {
    if (!P.key || isStudy()) return;
    const o = { parts: {}, done: P.allDone };
    for (const id in P.parts) o.parts[id] = P.parts[id].results.map(Boolean);
    try { localStorage.setItem(P.key, JSON.stringify(o)); } catch (e) { /* storage off: progress is this visit only */ }
  }
  function restore() {
    if (!P.key || isStudy()) return;
    let o = null; try { o = JSON.parse(localStorage.getItem(P.key) || "null"); } catch (e) { o = null; }
    if (!o) return;
    for (const id in (o.parts || {})) { const S = P.parts[id]; if (!S) continue; o.parts[id].forEach((v, i) => { if (v && i < S.cfg.rounds.length) S.results[i] = true; });
      if (S.results.filter(Boolean).length >= S.cfg.rounds.length) { S.done = true; } else { const j = S.cfg.rounds.findIndex((_, i) => !S.results[i]); if (j >= 0) S.round = j; } openRound(S); }
  }

  /* ---- a stage is done when its targets are hit, which opens its key; every stage done mints the code ---- */
  function stageTargetsDone(K) { return P.stages[K].parts.every(id => P.parts[id].done); }
  const stageDone = stageTargetsDone;
  function checkStages() {
    for (const K in P.stages) {
      const open = stageTargetsDone(K) || isStudy();
      for (const id of P.stages[K].qs) { const Q = P.qs[id]; setQOpen(Q, isStudy() || (Q.opens ? !!(P.parts[Q.opens[0]].done || P.parts[Q.opens[0]].results[Q.opens[1]]) : open)); }
      const sh = $(K + "_qshut"); if (sh) sh.hidden = open;
      const toc = $("toc" + K); if (toc) toc.classList.toggle("done", stageDone(K));
    }
    const all = Object.keys(P.stages).every(stageDone);
    if (all && !P.allDone) {
      P.allDone = true; save();
      $("done-banner").classList.add("shown");
      if (hasScore() && global.Score.finish) global.Score.finish();
      if (P.ready) $("done-banner").scrollIntoView({ behavior: "smooth", block: "center" });
      Review.tabs(P.cfg.moduleId);
    }
  }

  /* ---- targets: lesson 18's bowling card. A run carries its round's rule as run.target (a model's own fields, r included, are its own). The run is simulated whole at Go, then played back over cfg.ms
     milliseconds (run.shown, 0 to 1); the verdict waits for the end. A deterministic card (a tree to click)
     uses the same shape with ms 0 and a Check button. ---- */
  function mkPart(id, cfg) { const S = { P: id, cfg, round: 0, results: [], waiting: false, done: false, run: null, last: null, runs: 0, on: false, t0: 0 }; P.parts[id] = S; return S; }
  const ruleOf = S => S.cfg.rounds[Math.min(S.round, S.cfg.rounds.length - 1)];
  const practising = S => ($(S.P + "_practice") && $(S.P + "_practice").checked) || S.done;
  const ctlEl = (S, c) => $(S.P + "_" + c.key);
  const idxOf = (S, c) => +ctlEl(S, c).value;
  function readSet(S) { const o = {}; for (const c of S.cfg.ctl || []) o[c.key] = c.vals[idxOf(S, c)]; return o; }
  function syncVals(S) { for (const c of S.cfg.ctl || []) $(S.P + "_" + c.key + "V").textContent = (c.fmt || String)(c.vals[idxOf(S, c)]); }
  function buildControls(S) {
    const host = $(S.P + "_ctl"); if (!host || !S.cfg.ctl) return;
    host.innerHTML = S.cfg.ctl.map(c => '<div class="tbar" id="' + S.P + "_" + c.key + 'Row"><label>' +
      (c.tip ? '<span class="info" tabindex="0">' + c.label + '<span class="tip">' + c.tip + "</span></span>" : c.label) +
      ' <input type="range" id="' + S.P + "_" + c.key + '" min="0" max="' + (c.vals.length - 1) + '" step="1" value="' + Math.max(0, c.vals.indexOf(c.start != null ? c.start : c.vals[0])) + '"></label><b id="' + S.P + "_" + c.key + 'V"></b></div>').join("");
  }
  function openRound(S) {
    const r = ruleOf(S);
    for (const c of S.cfg.ctl || []) {
      const el = ctlEl(S, c), held = !S.done && r.hold && r.hold[c.key] != null;
      if (!S.done && r.open && r.open[c.key] != null) el.value = c.vals.indexOf(r.open[c.key]);
      if (held) el.value = c.vals.indexOf(r.hold[c.key]);
      el.dataset.held = held ? "1" : ""; $(S.P + "_" + c.key + "Row").classList.toggle("held", held);
    }
    syncVals(S); if (S.cfg.onRound) S.cfg.onRound(S, r);
  }
  function goPart(S) {
    if (S.run || S.waiting) return;
    const set = readSet(S);
    const seed = (typeof global.pageSeed === "function" ? global.pageSeed(P.cfg.moduleId + S.P, 1, 999999) : 4242) + 104729 * S.runs++ + 7919 * S.round;
    const run = S.cfg.simulate(set, seed, S.done ? null : S.round, S);
    Object.assign(run, { set, shown: 0, practice: practising(S), target: S.done ? null : ruleOf(S), round: S.round });
    S.run = run; $(S.P + "_verdict").innerHTML = ""; bump(S.cfg.stage); syncPart(S); S.cfg.paint(); loopPart(S);
  }
  function loopPart(S) { if (S.on) return; S.on = true; S.t0 = 0; requestAnimationFrame(ts => framePart(S, ts)); }
  function framePart(S, ts) {
    const q = S.run;
    if (q) { if (!S.t0) S.t0 = ts; q.shown = S.cfg.ms ? Math.min(1, (ts - S.t0) / S.cfg.ms) : 1; S.cfg.paint(); if (q.shown >= 1) endPart(S); }
    if (S.run) requestAnimationFrame(t => framePart(S, t)); else S.on = false;
  }
  /* the instructor's and the checks' way to finish a run at once */
  function finishNow(S) { if (!S.run) return; S.run.shown = 1; endPart(S); }
  function judge(r, sum) { const each = r.rules.map(u => u.ok(sum)); return { ok: each.every(Boolean), each, vals: r.rules.map(u => u.val(sum)) }; }
  function endPart(S) {
    const q = S.run; if (!q) return;
    S.run = null; S.last = q; q.sum = S.cfg.sum ? S.cfg.sum(q) : q;
    if (q.target) {
      q.j = judge(q.target, q.sum);
      if (!q.practice) {
        const bit = S.cfg.bits[q.round];
        if (firstTry(bit)) record(bit, q.j.ok);
        if (q.j.ok) { S.results[q.round] = true; S.waiting = true; }
      }
      $(S.P + "_verdict").innerHTML = (q.practice ? "practice: " : "") + (q.j.ok ? '<span class="ok">correct</span>' : '<span class="off">incorrect</span>');
      if (S.results.filter(Boolean).length >= S.cfg.rounds.length) { S.done = true; S.waiting = false; openRound(S); }
      save();
    }
    if (S.cfg.afterRun) S.cfg.afterRun(q);
    checkStages(); syncPart(S); S.cfg.paint();
  }
  /* targets in any order (JM, 2026-10-26): a circle opens its target; Next target opens the next unsolved one */
  function gotoRound(S, i) { if (S.run || S.done || (i === S.round && !S.waiting)) return; S.waiting = false; S.round = i; S.last = null; openRound(S); $(S.P + "_verdict").innerHTML = ""; syncPart(S); S.cfg.paint(); }
  function nextRound(S) { if (!S.waiting) return; const n = S.cfg.rounds.length; let i = S.round; for (let k = 1; k <= n; k++) { const j = (S.round + k) % n; if (!S.results[j]) { i = j; break; } } gotoRound(S, i); }
  function syncPart(S) {
    const busy = !!S.run, free = S.done, r = ruleOf(S), id = S.P;
    const pips = $(id + "_pips");
    if (pips) pips.innerHTML = free || typeof global.Pips === "undefined" ? "" : global.Pips.html(S.cfg.rounds.length, i => S.results[i], S.round, busy);
    /* the target's picture (lessons 23 and 26): an example of a hit, unlabeled, a red box on what has to match */
    const tp = $(id + "_tpic"); if (tp) { const pic = free ? null : r.pic; tp.hidden = !pic; if (pic) { const { ctx } = frameCanvas(tp, SK.W, SK.H); if (!r.picBare) sketch.axes(ctx); pic(ctx, sketch); ctx.restore(); } }
    $(id + "_ttext").innerHTML = free ? S.cfg.freeText : r.text;
    const q = S.last && S.last.target === r ? S.last : null, j = q && q.j;
    $(id + "_rules").innerHTML = free ? "" : r.rules.map((u, k) => '<li><span class="' + (j ? (j.each[k] ? "ok" : "off") : "") + '">' + (j ? (j.each[k] ? "✓" : "✗") : "·") + "</span> " + u.txt +
      ' <span class="muted">(' + (j ? "this run: " + j.vals[k] : "not run yet") + ")</span></li>").join("");
    for (const c of S.cfg.ctl || []) ctlEl(S, c).disabled = busy || S.waiting || ctlEl(S, c).dataset.held === "1";
    const pr = $(id + "_practice"); if (pr) pr.disabled = busy || free || S.waiting;
    $(id + "_go").disabled = busy || S.waiting; $(id + "_go").textContent = practising(S) && !S.cfg.check ? "Practice run" : S.cfg.check ? "Check" : "Go";
    $(id + "_next").hidden = !S.waiting || busy;
    $(id + "_go").closest(".controls").classList.toggle("pending", busy || S.waiting);
    if (S.cfg.onSync) S.cfg.onSync(S);
  }
  function wirePart(S) {
    const id = S.P; buildControls(S);
    $(id + "_go").addEventListener("click", () => goPart(S));
    $(id + "_next").addEventListener("click", () => nextRound(S));
    if (typeof global.Pips !== "undefined") global.Pips.wire($(id + "_pips"), i => gotoRound(S, i));
    const pr = $(id + "_practice"); if (pr) pr.addEventListener("change", () => syncPart(S));
    for (const c of S.cfg.ctl || []) ctlEl(S, c).addEventListener("input", () => { syncVals(S); S.cfg.paint(); const now = Date.now(); if (now - (S.lastBump || 0) > 500) bump(S.cfg.stage); S.lastBump = now; });
    openRound(S); syncPart(S);
  }
  /* the picture's drawing kit, in a 460 x 110 design frame: an L of axes, lines, bars, dots, the red box (u, v in 0..1) */
  const SK = { W: 460, H: 110, x0: 10, y0: 8, w: 436, h: 92 };
  const sketch = {
    x: u => SK.x0 + u * SK.w, y: v => SK.y0 + SK.h - v * SK.h,
    axes(ctx) { ctx.strokeStyle = "#cfccc2"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(SK.x0, SK.y0); ctx.lineTo(SK.x0, SK.y0 + SK.h); ctx.lineTo(SK.x0 + SK.w, SK.y0 + SK.h); ctx.stroke(); },
    line(ctx, f, col, lw, dash) { const p = []; for (let i = 0; i <= 80; i++) { const u = i / 80; p.push([sketch.x(u), sketch.y(f(u))]); } polyline(ctx, p, col || INK, lw || 2.4, 1, dash); },
    step(ctx, pts, col) { const p = []; pts.forEach(([u, v], i) => { if (i) p.push([sketch.x(u), sketch.y(pts[i - 1][1])]); p.push([sketch.x(u), sketch.y(v)]); }); polyline(ctx, p, col || INK, 2.4); },
    bars(ctx, vs, cols, w) { const n = vs.length, bw = w || Math.min(60, SK.w / n * 0.6); vs.forEach((v, i) => { const cx = sketch.x((i + 0.5) / n); ctx.fillStyle = (cols && cols[i]) || "#8a8782"; ctx.globalAlpha = 0.85; ctx.fillRect(cx - bw / 2, sketch.y(v), bw, sketch.y(0) - sketch.y(v)); ctx.globalAlpha = 1; }); },
    dots(ctx, pts, col, r) { for (const [u, v] of pts) dot(ctx, sketch.x(u), sketch.y(v), r || 3.2, col || "rgba(29,29,27,0.55)"); },
    box(ctx, u0, u1, v0, v1) { ctx.strokeStyle = HOT; ctx.lineWidth = 1.8; ctx.strokeRect(sketch.x(u0), sketch.y(v1), sketch.x(u1) - sketch.x(u0), sketch.y(v0) - sketch.y(v1)); },
  };
  const shownRun = S => S.run || S.last;
  /* the run's value of one target rule: rules are { txt, ok(sum), val(sum) } */
  const atLeast = (txt, get, lo, fmt) => ({ txt, ok: s => get(s) != null && get(s) >= lo, val: s => (fmt || f2)(get(s)) });
  const atMost = (txt, get, hi, fmt) => ({ txt, ok: s => get(s) != null && get(s) <= hi, val: s => (fmt || f2)(get(s)) });
  const within = (txt, get, lo, hi, fmt) => ({ txt, ok: s => get(s) != null && get(s) >= lo && get(s) <= hi, val: s => (fmt || f2)(get(s)) });

  /* ---- the exam's parts: the question as the exam prints it, and under it the key's own words (red, as it prints
     them), shut until the stage's targets are hit. Nothing to answer. ---- */
  function buildQuestions(K, list) {
    const host = $(K + "_qs"); if (!host) return;
    host.innerHTML = list.map(q => '<div class="q" id="q_' + q.id + '"><div class="qtext"><b>' + q.part + "</b> " + q.text + "</div>" +
      (q.opens && q.key ? '<div class="qlock">' + (q.lock || "Hit target " + q.part) + " to see the key.</div>" : "") + (q.key ? '<div class="qkey" hidden><span class="klab">The key:</span> <span class="ans">' + q.key + "</span>" + (q.run ? '<div class="qrun"></div>' : "") + "</div>" : "") + "</div>").join("");
    for (const q of list) { const Q = { ...q, K, open: false, el: $("q_" + q.id) }; P.qs[q.id] = Q; setQOpen(Q, false); }
  }
  function paintQRun(Q) { if (!Q.run) return; const el = Q.el.querySelector(".qrun"); if (el) el.innerHTML = Q.run() || ""; }
  function setQOpen(Q, open) { Q.open = open; Q.el.classList.toggle("shut", !open); const k = Q.el.querySelector(".qkey"); if (k) k.hidden = !open; const l = Q.el.querySelector(".qlock"); if (l) l.hidden = open; if (open) paintQRun(Q); }

  /* ---- the page ----
     cfg: { moduleId, stages: { K: { parts: [part ids], qs: [question objects] } }, parts: { id: partCfg }, bits: BIT,
            paintAll() }   Each exam part: { id, part: "(a)", text, key (the key's words; null where the key prints none, and none is shown), run (optional: what your own run
            showed), opens (optional: [part id, target index]: its key opens with that target, not the whole stage) } */
  function page(cfg) {
    P.cfg = cfg;
    for (const id in cfg.parts) mkPart(id, cfg.parts[id]);
    for (const K in cfg.stages) { P.stages[K] = { parts: cfg.stages[K].parts, qs: cfg.stages[K].qs.map(q => q.id) }; buildQuestions(K, cfg.stages[K].qs); }
    for (const id in P.parts) wirePart(P.parts[id]);
    let rt = 0; global.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { FIT_EPOCH++; cfg.paintAll(); }, 120); });
    /* the instructor bypass fills every target as done; study mode opens everything and leaves it to be done */
    document.addEventListener("score:bypass", () => {
      for (const K in P.stages) $("stage" + K).classList.remove("stage-locked");
      if (!isStudy()) {
        for (const id in P.parts) { const S = P.parts[id]; S.done = true; S.results = S.cfg.rounds.map(() => true); for (const b of S.cfg.bits) record(b, true); openRound(S); syncPart(S); }
      }
      checkStages(); FIT_EPOCH++; cfg.paintAll();
    });
    checkStages(); cfg.paintAll();
    return P;
  }
  function ready(passcode) {
    P.ready = true; P.key = progressKey(P.cfg.moduleId) + passcode;
    for (const K in P.stages) $("stage" + K).classList.remove("stage-locked");
    restore();
    for (const id in P.parts) syncPart(P.parts[id]);
    checkStages(); FIT_EPOCH++; P.cfg.paintAll();
  }

  /* ---- the bar of tabs: the four pages. A tick on a tab this browser has finished (any name). ---- */
  /* id, name, and the page's Score version: saved progress is kept per version, as Score keeps its bits, so a version change
     starts both again together (check_lesson27_numbers.js holds the two versions equal) */
  const TABS = [["lesson27a", "1 · Evolutionary Forces", 6], ["lesson27b", "2 · Trees and ancestry", 4], ["lesson27c", "3 · Development and plasticity", 4], ["lesson27d", "4 · Levels of selection", 3]];
  const progressKey = id => "bio202-review:" + id + ":v" + TABS.find(t => t[0] === id)[2] + ":";
  function tabs(current) {
    const host = $("tabs"); if (!host) return;
    const finished = id => { try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf(progressKey(id)) === 0) { const o = JSON.parse(localStorage.getItem(k) || "{}"); if (o.done) return true; } } } catch (e) { /* ignore */ } return false; };
    host.innerHTML = TABS.map(([id, t]) => '<a href="' + id + '.html' + (/[?&]preview=?1?\b/.test(global.location.search) ? "?preview=1" : "") + '" class="tab' + (id === current ? " cur" : "") + '">' + t + (finished(id) ? ' <span class="tick">✓</span>' : "") + "</a>").join("");
  }

  /* ================= BranchTree =================
     A tree drawn root-left, tips right (the exams' way). spec: { name, label?, len?, children? }. Each branch is the
     segment from a node back to its parent; the stem above the root is a branch too when opts.stem. Click a branch to
     cycle its events 0 .. opts.maxEvents (default 1). A page reads tree.events (Map: node name -> count) and draws its
     own decorations at tips (opts.tip(ctx, node, x, y)) and events (opts.mark(ctx, node, x, y, n)). */
  function BranchTree(canvasId, spec, opts) {
    const T = { id: canvasId, spec, opts: Object.assign({ W: 760, H: 320, padL: 30, padR: 200, padT: 18, padB: 18, maxEvents: 1, stem: false }, opts || {}), events: new Map(), locked: false, nodes: [], hover: null };
    let k = 0; const all = [];
    (function walk(n, parent, depth) { n.parent = parent; n.depth = depth + (n.len == null ? 1 : n.len); n.kids = n.children || []; all.push(n); if (!n.kids.length) n.tipIndex = k++; n.kids.forEach(c => walk(c, n, n.depth)); })(spec, null, T.opts.stem ? 0 : -(spec.len == null ? 1 : spec.len));
    T.nodes = all; T.tips = all.filter(n => !n.kids.length);
    const maxD = Math.max(...T.tips.map(n => n.depth)), nt = T.tips.length;
    function layout() {
      const o = T.opts, x0 = o.padL + (o.stem ? 30 : 0), w = o.W - o.padR - x0, h = o.H - o.padT - o.padB;
      for (const n of all) n.x = x0 + (o.alignTips !== false && !n.kids.length ? w : (n.depth / maxD) * w);
      (function ys(n) { if (!n.kids.length) n.y = o.padT + (nt === 1 ? h / 2 : n.tipIndex / (nt - 1) * h); else { n.kids.forEach(ys); n.y = (n.kids[0].y + n.kids[n.kids.length - 1].y) / 2; } })(spec);
      for (const n of all) n.px = n.parent ? n.parent.x : o.padL;
    }
    layout();
    T.paint = function () {
      const o = T.opts, { ctx } = frameCanvas($(canvasId), o.W, o.H);
      for (const n of all) {
        if (!n.parent && !o.stem) continue;
        const hot = T.hover === n && !T.locked;
        polyline(ctx, [[n.px, n.y], [n.x, n.y]], hot ? BLUE : (o.branchCol ? o.branchCol(n) : INK), hot ? 4 : 2.2);
        if (n.kids.length) polyline(ctx, [[n.x, n.kids[0].y], [n.x, n.kids[n.kids.length - 1].y]], INK, 2.2);
      }
      if (!o.stem) polyline(ctx, [[spec.x, spec.kids[0].y], [spec.x, spec.kids[spec.kids.length - 1].y]], INK, 2.2);
      for (const n of all) { const e = T.events.get(n.name) || 0; if (e && o.mark) o.mark(ctx, n, (n.px + n.x) / 2, n.y, e); }
      for (const n of T.tips) if (o.tip) o.tip(ctx, n, n.x, n.y);
      if (o.node) for (const n of all) if (n.kids.length) o.node(ctx, n, n.x, n.y);
      ctx.restore();
    };
    function hit(e) {
      const p = framePt($(canvasId), e, T.opts.W); let best = null, bd = 12;
      for (const n of all) { if (!n.parent && !T.opts.stem) continue; const x = Math.max(n.px, Math.min(n.x, p.x)), d = Math.hypot(p.x - x, p.y - n.y); if (d < bd && p.x >= n.px - 4 && p.x <= n.x + 4) { bd = d; best = n; } }
      return best;
    }
    const cv = $(canvasId);
    cv.addEventListener("mousemove", e => { const t = T.locked ? null : tipHit(e), n = T.locked || t || T.opts.noBranches ? null : hit(e); cv.style.cursor = n || t ? "pointer" : "default"; if (n !== T.hover) { T.hover = n; T.paint(); } });
    cv.addEventListener("mouseleave", () => { T.hover = null; T.paint(); });
    /* a tip's label: the room right of the tip (opts.onTip picks it; the chelicerate stage picks species this way) */
    function tipHit(e) { if (!T.opts.onTip) return null; const p = framePt($(canvasId), e, T.opts.W); return T.tips.find(n => p.x >= n.x - 6 && p.x <= T.opts.W && Math.abs(p.y - n.y) <= 11) || null; }
    cv.addEventListener("click", e => { if (T.locked) return; const t = tipHit(e); if (t) { T.opts.onTip(t); T.paint(); return; } const n = T.opts.noBranches ? null : hit(e); if (!n) return; const v = ((T.events.get(n.name) || 0) + 1) % (T.opts.maxEvents + 1); if (v) T.events.set(n.name, v); else T.events.delete(n.name); T.paint(); if (T.opts.onChange) T.opts.onChange(T, n); });
    T.count = () => { let s = 0; for (const v of T.events.values()) s += v; return s; };
    T.clear = () => { T.events.clear(); T.paint(); if (T.opts.onChange) T.opts.onChange(T, null); };
    T.find = name => all.find(n => n.name === name);
    /* states down the tree: a root state, each event on a branch flips it (count mod 2) */
    T.states = root => { const out = new Map(); (function w(n, s) { const e = T.events.get(n.name) || 0; const v = (e % 2) ? !s : s; out.set(n.name, v); n.kids.forEach(c => w(c, v)); })(spec, root); return out; };
    return T;
  }

  global.Review = { U, page, ready, tabs, TABS, BranchTree, mkPart, finishNow, goPart, judge, syncVals, shownRun, syncPart, openRound, atLeast, atMost, within, parts: P.parts, state: P,
                    get FIT_EPOCH() { return FIT_EPOCH; }, refit() { FIT_EPOCH++; } };
})(window);
