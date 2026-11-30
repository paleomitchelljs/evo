#!/usr/bin/env node
/*
 * check_lesson25_numbers.js -- the checks for app/lessons/lesson25.html.
 *
 * Lesson 25, draft 4 (2026-11-28): a few named genes grow a limb; six
 * skeletons to match; clades walking the map of what two of the genes
 * make. Every stage opens with the name and the code is made again at
 * each find (a find writes its bit 1; nothing writes a miss).
 * A a limb, part by part (Fgf8; Bmp4 and Grem1; Shh from the ZRS; Hoxa11,
 * Hoxa13 and Sox9); B six skeletons grown by the same model, each bone
 * of the limb scored against the outline's; C the map (ZRS x Gli3 ->
 * digits) and 16 clades walking it.
 * What has to hold:
 *
 *   Flow. The page as a student meets it, through its own buttons and
 *      sliders: each part does what its line says; each find is met by
 *      its intended change; the code is out at the first find and made
 *      again at each; the closing banner waits for all 15.
 *   Finds. Off the engine: the start meets only "stops itself"; each
 *      find by one change the right way and not by one the wrong way;
 *      the stop length against its closed form, reach + 20 (1 + ln Grem1).
 *   Skeletons. Each animal's own setting matches it (score 1) and no
 *      other above .8; the start matches none; each has some room (a
 *      Hox hour half an hour off still matches); each is reached through
 *      the page's sliders; the readout agrees with the limb.
 *   Map and clades. The map is the engine's limbs; each C find is
 *      reached from a founder chosen for it on 18 or more of 20 seeds.
 *   Modes. Study mode opens every stage and leaves the finds; the
 *      instructor reveal fills them.
 *   Layout. Hover marks; every canvas fits at two widths; R last and
 *      closed; the three R panels run and print what the page measured.
 *
 * Usage:  node scripts/check_lesson25_numbers.js      (~2 minutes, most of it Chrome starting)
 */
const { spawn, spawnSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const PORT = +process.env.PORT || 8797;
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const CANVAS_IDS = ["A_limb", "B_limb", "B_cv0", "B_cv1", "B_cv2", "B_cv3", "B_cv4", "B_cv5", "C_map", "C_limb", "C_tree", "C_clades"];

const HEAD = `
const L_=[], say=s=>L_.push(s);
let bad=0, ran=0;
const check=(name, ok, detail)=>{ ran++; if(!ok) bad++; say((ok?"ok   ":"FAIL ")+name+(detail?"  -- "+detail:"")); };
const el = id => document.getElementById(id);
const click = id => el(id).click();
/* a slider moved to the notch for value v, as a student would */
const slide = (K, k, v) => { const e = el(K + "_" + k); e.value = sidx(k, v); e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); };
const bits = () => Object.keys(BIT).map(k => Score.isAnswered("scaffold", BIT[k]) ? String(Score.getBit("scaffold", BIT[k])) : "-").join("");
const nFound = () => Object.keys(FOUND).length, ticks = () => document.querySelectorAll("ul.tasks li.done").length;
const fits = () => { FIT_EPOCH++; paintAll(); const over = []; for (const id of ${JSON.stringify(CANVAS_IDS)}) { const cv = el(id), host = cv.parentElement, cs = getComputedStyle(host), room = host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); if (+cv.dataset.drawW > room + 1) over.push(id + " " + cv.dataset.drawW + ">" + Math.round(room)); } return over; };
const grow = o => { const P = Object.assign({}, START, ALL, o), w = limbGrow(P); return { P, w, st: limbStat(w, P), B: skeleton(w, P) }; };
const cf = P => reachOf(P) + LB.lamG * (1 + Math.log(P.gr));
`;

const INNER = HEAD + `
/* every code the page makes: one at each find */
let nFin = 0; { const f0 = Score.finish; Score.finish = function () { nFin++; return f0.apply(this, arguments); }; }
const codeOut = () => !!el("score-final").querySelector(".score-final-card"), banner = () => el("done-banner").classList.contains("shown");
check("the name opens every stage at once, the clock stopped (?still=1); nothing found, no code",
      ["A", "B", "C"].every(K => Gates[K].open && !el("stage" + K).classList.contains("stage-locked") && !el("toc" + K).classList.contains("locked")) && STILL && !TICKING && nFound() === 0 && bits() === "---------------" && !codeOut() && !banner());

/* ================= A through its own controls ================= */
{
  const held0 = ["gr", "zrs", "gli", "h11", "h13"].every(k => el("A_" + k).disabled);
  SA.step(3000); const ran1 = SA.w.ran, n1 = nFound();
  click("A_add"); const re = SA.w.t === 0 && SA.P.loop === 1 && !el("A_gr").disabled && el("A_zrs").disabled; SA.step(3000); const L2 = tipX(SA.w), cf2 = LB.lamG * (1 + Math.log(1)), n2 = nFound();
  click("A_add"); SA.step(3000); const L3 = tipX(SA.w), h3 = SA.w.stopT, cf3 = cf(Object.assign({}, SA.P)), got3 = Object.keys(FOUND).join(), code3 = codeOut() && nFin === 1;
  click("A_add"); const allIn = el("A_add").style.display === "none" && !el("A_h13").disabled; SA.step(3000); const s4 = statA();
  check("A parts: Fgf8 alone runs past the edge (" + ran1 + ", nothing found: " + (n1 === 0) + "); with Bmp4 and Grem1 it stops at " + L2.toFixed(2) + " rows (20 (1 + ln Grem1) = " + cf2.toFixed(1) + "), nothing found; with Shh from the ZRS at " + L3.toFixed(2) + " rows, hour " + h3 + " (reach + 20 (1 + ln Grem1) = " + cf3.toFixed(1) + "): found " + got3 + ", the code out (" + code3 + "); the Hox genes and Sox9: " + s4.n + " digits, bones " + s4.segs.join("-") + "; the controls held until their parts (" + held0 + ", " + re + ", " + allIn + ")",
        held0 && re && allIn && ran1 && n1 === 0 && Math.abs(L2 - cf2) < 0.2 && n2 === 0 && Math.abs(L3 - cf3) < 0.2 && got3 === "Astop" && code3 && s4.n === 5 && s4.segs.join("-") === REF.segs.join("-") && bits() === "1--------------");
  const step = () => SA.step(4000), out = [];
  slide("A", "gr", 1.4); step(); out.push(["Grem1 x1.4", "longer", statA().L.toFixed(1)]); slide("A", "gr", 1);
  slide("A", "h13", 14); step(); out.push(["Hoxa13 at 14", "bones", statA().segs.join("-")]); slide("A", "h13", 18);
  slide("A", "f", 2); slide("A", "h13", 10); step(); out.push(["Fgf8 x2, Hoxa13 at 10", "long", statA().mean.toFixed(2) + " rows a bone"]); slide("A", "f", 1); slide("A", "h13", 18);
  slide("A", "gli", 0.7); step(); out.push(["Gli3 x0.7", "six", statA().n + " digits"]); slide("A", "gli", 1);
  slide("A", "zrs", 0.15); step(); out.push(["ZRS x0.15", "none", "stopped at " + statA().L.toFixed(1) + " rows"]); slide("A", "zrs", 1); step();
  check("A by one change each, through the sliders: " + out.map(o => o[0] + ": " + o[1] + " (" + o[2] + ")" + (FOUND["A" + o[1]] ? "" : " NOT FOUND")).join("; ") + "; a code at each (" + nFin + "); bits " + bits(),
        out.every(o => FOUND["A" + o[1]]) && nFin === 6 && bits() === "111111---------" && !banner());
  SA.paint(); const h1 = el("A_longer_now").textContent, h2 = el("A_long_now").textContent;
  check("A's printed lengths are the limb's (" + h1 + " | " + h2 + ")", h1 === "now: " + statA().L.toFixed(1) + " rows; at the start, " + REF.L.toFixed(1) && h2 === "now: " + statA().mean.toFixed(1) + " rows a bone; at the start, " + REF.mean.toFixed(1));
}

/* ================= A's finds off the engine ================= */
{
  const finds = o => { const g = grow(o), keep = [SA.w, SA.P]; SA.w = g.w; SA.P = g.P; const got = FINDS.A.filter(f => f.test()).map(f => f.id); SA.w = keep[0]; SA.P = keep[1]; return got.join("+") || "nothing"; };
  const right = [[{}, "stop"], [{ gr: 1.4 }, "longer"], [{ zrs: 1.5 }, "longer"], [{ h13: 14 }, "bones"], [{ f: 0.7 }, "bones"], [{ f: 2, h13: 10 }, "long"], [{ f: 1.7, h13: 12 }, "long"], [{ gli: 0.7 }, "six"], [{ zrs: 1.5 }, "six"], [{ zrs: 0.15 }, "none"], [{ zrs: 0 }, "none"], [{ h13: 32 }, "none"]];
  const wrong = [[{ gr: 0.7 }, "longer"], [{ zrs: 1.25 }, "longer"], [{ h13: 22 }, "bones"], [{ f: 1.4 }, "bones"], [{ f: 1.7 }, "long"], [{ f: 0.7 }, "long"], [{ gli: 1.4 }, "six"], [{ zrs: 0.8 }, "six"], [{ zrs: 0.3 }, "none"]];
  const r = right.map(([o, id]) => [o, id, finds(o)]), w = wrong.map(([o, id]) => [o, id, finds(o)]);
  check("A's finds off the engine: the start meets " + finds({}) + "; " + r.map(([o, id, g]) => JSON.stringify(o) + " " + g).join(", ") + "; not by " + w.map(([o, id, g]) => JSON.stringify(o) + " " + g).join(", "),
        finds({}) === "stop" && r.every(([o, id, g]) => g.split("+").includes(id)) && w.every(([o, id, g]) => !g.split("+").includes(id)));
  const pts = [{}, { gr: 0.5 }, { gr: 2.8 }, { zrs: 0.4 }, { zrs: 2 }, { gr: 4, zrs: 0.6 }, { f: 2.5 }, { f: 0.35 }].map(o => { const P = Object.assign({}, START, ALL, { hox: 0 }, o), w = limbGrow(P); return [o, tipX(w), cf(P), w.stopT, (cf(P) - LB.L0) / (LB.v0 * P.f)]; });
  check("the stop against its closed form, reach + 20 (1 + ln Grem1), and the hour against (stop - 4) / (1.8 Fgf8): " + pts.map(([o, L, c, h, hc]) => JSON.stringify(o) + " " + L.toFixed(2) + "/" + c.toFixed(2) + " at " + h + "/" + hc.toFixed(1)).join(", "),
        pts.every(([o, L, c, h, hc]) => L - c >= -1e-6 && L - c <= LB.v0 * (o.f || 1) * LB.dt + 1e-6 && Math.abs(h - hc) <= 0.15));
}

/* ================= B: the six skeletons ================= */
{
  const sc = (o, a) => matchOf(grow(o).B, a.B).score, isM = (o, a) => matchOf(grow(o).B, a.B).ok;
  const own = ANIMALS.map(a => sc(a.P, a)), start = ANIMALS.map(a => sc({}, a));
  const cross = ANIMALS.map(a => ANIMALS.map(b => a === b ? null : sc(a.P, b))), worst = Math.max(...cross.flat().filter(x => x != null));
  check("each skeleton its own (" + own.map(x => x.toFixed(2)).join(" ") + "); the start against each " + start.map(x => x.toFixed(2)).join(" ") + "; one animal's setting against another's outline at most " + worst.toFixed(2),
        own.every(x => x === 1) && ANIMALS.every(a => !isM({}, a)) && worst < MT.ok);
  const room = ANIMALS.map(a => { let n = 0; for (const k of ["h11", "h13"]) for (const d of [-0.5, 0.5]) if (isM(Object.assign({}, a.P, { [k]: a.P[k] + d }), a)) n++; return n; });
  const notch = ANIMALS.map(a => { let n = 0, t = 0; for (const k of ["f", "gr", "zrs", "gli"]) { const L = LV[k], i = L.indexOf(a.P[k]); for (const d of [-1, 1]) if (L[i + d] != null) { t++; if (isM(Object.assign({}, a.P, { [k]: L[i + d] }), a)) n++; } } return n + "/" + t; });
  check("room round each: a Hox hour half an hour off still matches in " + ANIMALS.map((a, i) => a.id + " " + room[i] + " of 4").join(", ") + "; one notch of a level: " + ANIMALS.map((a, i) => a.id + " " + notch[i]).join(", "),
        room.every(n => n >= 1));
  const cards = ANIMALS.map(a => a.id + " " + a.st.n + " digits, " + a.st.segs.join("-")).join("; ");
  check("the skeletons as drawn: " + cards, ANIMALS.map(a => a.st.n).join() === "2,7,5,5,5,3" && ANIMALS[3].st.segs.join("-") === "3-4-4-4-4");
  /* through the page: pick each skeleton, set its six controls on the sliders, watch it grow */
  const ks = ["f", "gr", "zrs", "gli", "h11", "h13"], seen = [];
  ANIMALS.forEach((a, i) => { document.querySelectorAll("#tasksB li")[i].click(); const picked = SB.target === i && SB.w.t === 0;
    for (const k of ks) slide("B", k, a.P[k]); const before = !!FOUND["B" + a.id]; SB.step(9000);
    seen.push(a.id + (picked ? "" : " (not picked)") + (before ? " (early)" : "") + (FOUND["B" + a.id] ? " found" : " NOT FOUND") + " at hour " + SB.w.stopT); });
  SB.paint(); const txt = el("B_match").textContent, st = limbStat(SB.w, SB.P);
  check("B through the sliders: " + seen.join(", ") + "; a code at each (" + nFin + "); bits " + bits(), ANIMALS.every(a => FOUND["B" + a.id]) && seen.every(s => !/not picked|early/.test(s)) && nFin === 12 && bits() === "111111111111---");
  check("B's readout is the limb's: " + txt.slice(0, 90) + "…", txt.indexOf("bones in each digit " + st.segs.join("-")) >= 0 && txt.indexOf(st.L.toFixed(1) + " rows, hour " + st.hours.toFixed(1)) >= 0);
  for (const k of ks) slide("B", k, START[k]); SB.step(9000);
  check("back at the start the bird is not matched again and nothing is unfound (" + nFound() + ")", nFound() === 12 && !matchOf(skeleton(SB.w, SB.P), ANIMALS[5].B).ok);
}

/* ================= C: the map and clades ================= */
{
  const m = getMap(); let same = true; for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) if (m.d[v][u] !== grow({ zrs: LV.zrs[u], gli: LV.gli[v] }).st.n) same = false;
  const z0 = LV.zrs.indexOf(0.15), cStart = m.d[LV.gli.indexOf(1)][LV.zrs.indexOf(1)];
  check("the map is the engine's limbs (" + same + "); no digits at ZRS x0.15 or less, every row (" + m.d.every(r => r.slice(0, z0 + 1).every(d => d === 0)) + "); the start's cell " + cStart + " digits; rows " + m.d.map(r => r.join("")).join(" "),
        same && m.d.every(r => r.slice(0, z0 + 1).every(d => d === 0)) && cStart === REF.n);
  const trial = (u, v, fav, id, seed) => { const ws = Array.from({ length: 1 }, () => cbWorld(m, u, v, fav, seed)); const c = ws[0]; for (let t = 0; t < CB.steps; t++) { cbStep(c); const old = SC.cl; SC.cl = [c]; const ok = FINDS.C.find(f => f.id === id).test(); SC.cl = old; if (ok) return t + 1; } return null; };
  const rate = (u, v, fav, id) => { let n = 0; const ts = []; for (let s = 0; s < 20; s++) { const t = trial(u, v, fav, id, 9001 + 7919 * s); if (t != null) { n++; ts.push(t); } } ts.sort((a, b) => a - b); return [n, ts[Math.floor(ts.length / 2)]]; };
  const U = z => LV.zrs.indexOf(z), V = g => LV.gli.indexOf(g);
  const r1 = rate(U(0.6), V(1), 0, "lineages"), r2 = rate(U(0), V(1), 0, "still"), r3 = rate(U(0.2), V(1), 0, "lost"), r2b = rate(U(1), V(1), 0, "still");
  check("C from founders chosen for each, 20 seeds: lineages from ZRS x0.6 " + r1[0] + "/20 (median step " + r1[1] + "); still from ZRS x0 " + r2[0] + "/20 (" + r2[1] + "); none from ZRS x0.2 " + r3[0] + "/20 (" + r3[1] + "); still from the start " + r2b[0] + "/20",
        r1[0] >= 18 && r2[0] >= 18 && r3[0] >= 18);
  /* through the page: click the founder's cell on the map, run the clades */
  const clickCell = (u, v) => { const cv = el("C_map"), r = cv.getBoundingClientRect(), k = r.width / 760; cv.dispatchEvent(new MouseEvent("click", { clientX: r.left + (MP.x0 + (u + 0.5) * MP.cw) * k, clientY: r.top + (MP.y0 + (NV - 1 - v + 0.5) * MP.ch) * k, bubbles: true })); };
  const runTo = (u, v, id) => { for (let k = 0; k < 6 && !FOUND["C" + id]; k++) { clickCell(u, v); SC.step(CB.steps); } return !!FOUND["C" + id]; };
  const g1 = runTo(U(0), V(1), "still"), g2 = runTo(U(0.6), V(1), "lineages"), g3 = runTo(U(0.2), V(1), "lost");
  check("C through the map: still " + g1 + ", lineages " + g2 + ", none " + g3 + "; the closing banner at the fifteenth find (" + banner() + ", " + nFin + " codes, bits " + bits() + ")",
        g1 && g2 && g3 && banner() && nFin === 15 && bits() === "111111111111111");
}

/* ================= the clock ================= */
{
  SA.restart(); SA.vis = true; SA.paused = false; SA.fast = false; LAST_T = 0; loop(1000); loop(1050); const d1 = SA.w.t;
  SA.paused = true; loop(1100); const d2 = SA.w.t - d1; SA.paused = false; SA.fast = true; loop(1150); const d3 = SA.w.t - d1; SA.fast = false;
  SB.restart(); SB.vis = true; LAST_T = 0; loop(2000); loop(2050); const dB = SB.w.t; SB.vis = false; loop(2100); const dB2 = SB.w.t - dB; SB.vis = true;
  check("the clock: 50 ms is " + d1 + " hours of A's limb (4 a second), " + d2 + " when paused, " + d3 + " when fast; " + dB + " of B's (12 a second), " + dB2 + " when B is off the screen",
        Math.abs(d1 - 0.2) < 1e-6 && d2 === 0 && Math.abs(d3 - 0.6) < 1e-6 && Math.abs(dB - 0.6) < 1e-6 && dB2 === 0);
}

/* ================= layout ================= */
{
  const infos = [...document.querySelectorAll(".info")], tipOf = e => e.dataset.tip ? document.getElementById(e.dataset.tip) : e.querySelector(".tip");
  const empty = infos.filter(e => !tipOf(e) || !tipOf(e).textContent.trim()).length;
  check("hover text: " + infos.length + " marks, " + empty + " empty", infos.length >= 20 && empty === 0);
  const over = fits(); check("every canvas fits its panel (" + window.innerWidth + " wide)", over.length === 0, over.join(", "));
  const lastOk = ["A", "B", "C"].every(K => { const els = document.querySelectorAll("#stage" + K + " .panel"), last = els[els.length - 1]; return last.matches("details.rcode") && !last.open; });
  check("layout: each stage's R code last and closed", lastOk);
}

/* ================= what the R panels should print ================= */
{
  Object.assign(SA.P, START, ALL); SA.restart(); SA.step(9000); refresh(SA); { const s = statA(); say("VA " + [s.L, s.hours, s.n, s.bones, s.maxSegs].join(" ")); }
  SB.target = 3; Object.assign(SB.P, START); SB.restart(); SB.step(9000); refresh(SB); { const r = matchOf(skeleton(SB.w, SB.P), ANIMALS[3].B); say("VB " + [r.hit, r.nG, r.nT, r.score].join(" ")); }
  SC.cell = [LV.zrs.indexOf(1), LV.gli.indexOf(1)]; refresh(SC); { const m = getMap(); say("VC " + [m.d.flat().reduce((a, b) => a + b, 0), m.d[SC.cell[1]][SC.cell[0]]].join(" ")); }
}
say(bad ? ("FAILED " + bad) : "ALL BARS PASS");
say("RAN " + ran);
for (const K of ["A", "B", "C"]) say("R" + K + " " + RTEXT["code" + K].replace(/\\n/g, "\\\\n"));
L_.join(" ;; ");
`;

/* the narrow frame: no name, then the instructor's reveal */
const INNER_NARROW = HEAD + `
check("with no name every stage is shut and nothing found", ["A", "B", "C"].every(K => !Gates[K].open && el("stage" + K).classList.contains("stage-locked")) && nFound() === 0);
window.__l25reveal();
const all = ["A", "B", "C"].every(K => Gates[K].open && !el("stage" + K).classList.contains("stage-locked")) && el("done-banner").classList.contains("shown");
check("the instructor's reveal: every stage open and every find filled (" + nFound() + ", " + ticks() + " circles, bits " + bits() + ")", all && nFound() === 15 && ticks() === 15 && bits() === "111111111111111");
const over = fits(); check("every canvas fits its panel (" + window.innerWidth + " wide)", over.length === 0, over.join(", "));
say(bad ? ("FAILED " + bad) : "ALL BARS PASS"); say("RAN " + ran);
L_.join(" ;; ");
`;
/* the third frame: "study mode" typed into the name box */
const INNER_STUDY = HEAD + `
const open = ["A", "B", "C"].every(K => Gates[K].open && !el("stage" + K).classList.contains("stage-locked"));
check("study mode: every stage open, nothing filled (" + Score.isStudy() + ", " + nFound() + " found, " + ticks() + " circles)", Score.isStudy() && open && nFound() === 0 && ticks() === 0);
click("A_add"); click("A_add"); SA.step(4000);
SB.target = 3; for (const k of ["h11", "h13"]) slide("B", k, ANIMALS[3].P[k]); SB.step(9000);
check("study mode leaves the finds to find: A stops itself (" + !!FOUND.Astop + "), the human matched (" + !!FOUND.Bhuman + "), their circles filled (" + ticks() + ")", !!FOUND.Astop && !!FOUND.Bhuman && ticks() === 2);
say(bad ? ("FAILED " + bad) : "ALL BARS PASS"); say("RAN " + ran);
L_.join(" ;; ");
`;

const URL = `http://127.0.0.1:${PORT}/app/lessons/lesson25.html?preview=1&still=1`;
const probe = `<!doctype html><meta charset="utf-8"><title>wait</title>
<iframe id="f" src="${URL}" width="1500" height="1000"></iframe>
<iframe id="g" src="${URL}" width="1000" height="900"></iframe>
<iframe id="h" src="${URL}" width="1300" height="900"></iframe>
<pre id="out"></pre><pre id="out2"></pre><pre id="out3"></pre>
<script>
const SRC = ${JSON.stringify(INNER)}, SRC2 = ${JSON.stringify(INNER_NARROW)}, SRC3 = ${JSON.stringify(INNER_STUDY)};
let n = 0;
const run = (id, src, out, name) => document.getElementById(id).addEventListener("load", () => setTimeout(() => {
  const w = document.getElementById(id).contentWindow, d = w.document;
  if (name) { const inp = d.getElementById("score-name-input"), btn = d.getElementById("score-name-confirm"); if (inp && btn) { inp.value = name; btn.click(); } }
  setTimeout(() => {
    let res;
    try { res = String(w.eval(src)); } catch (e) { res = "THREW " + e.message + " @ " + (e.stack||"").split("\\n").slice(1, 3).join(" | "); }
    document.getElementById(out).textContent = res;
    if (++n === 3) document.title = "done";
  }, 2500);
}, 1500));
run("f", SRC, "out", "Check Student"); run("g", SRC2, "out2"); run("h", SRC3, "out3", "study mode");
</script>`;
const probePath = path.join(ROOT, "_check_l25_" + PORT + ".html");
fs.writeFileSync(probePath, probe);
const server = spawn("python3", ["-m", "http.server", String(PORT), "--directory", ROOT], { stdio: "ignore", detached: true });
const cleanup = () => { try { process.kill(-server.pid); } catch (e) {} try { fs.unlinkSync(probePath); } catch (e) {} };
process.on("exit", cleanup);
setTimeout(() => {
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--virtual-time-budget=6000000", "--dump-dom", `http://127.0.0.1:${PORT}/_check_l25_${PORT}.html`], { encoding: "utf8", maxBuffer: 1 << 28 });
  const dec = s => s.replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
  const grab = id => { const m = new RegExp('<pre id="' + id + '">([\\s\\S]*?)</pre>').exec(r.stdout || ""); return m ? dec(m[1]) : null; };
  const text = grab("out");
  if (text == null) { console.error("no result -- is Chrome at " + CHROME + " ?"); cleanup(); process.exit(2); }
  let bad = false;
  const report = (label, t) => {
    if (!t) { console.log("FAIL " + label + " gave nothing"); bad = true; return []; }
    const lines = t.split(" ;; ");
    if (!/ALL BARS PASS/.test(t)) bad = true;
    for (const line of lines) if (!/^(R[ABC]|V[ABC]|RAN|ALL BARS) /.test(line) && !/^RAN \d+$/.test(line)) console.log(line);
    const reported = lines.filter(l => /^(ok|FAIL)\s/.test(l)).length, ranLine = /^RAN (\d+)$/.exec(lines.find(l => /^RAN \d+$/.test(l)) || "");
    if (!ranLine || +ranLine[1] !== reported) { console.log("FAIL harness (" + label + ")  " + (ranLine ? ranLine[1] : "?") + " checks ran, " + reported + " came back"); bad = true; }
    return lines;
  };
  const lines = report("the wide frame", text); report("the narrow frame", grab("out2")); report("the study-mode frame", grab("out3"));
  /* the R panels: run as the page wrote them, and held to what the page measured */
  const V = K => ((lines.find(l => l.startsWith("V" + K + " ")) || "").slice(3).split(" ").map(Number));
  const TOL = { A: [0.02, 0.05, 0, 0, 0], B: [0, 0, 0, 0.001], C: [0, 0] }, NAMES = { A: "rows, hours, digits, bones, most in a digit", B: "lined up, bones, outline bones, score", C: "digits over the map, at the founder's cell" };
  const probeR = spawnSync("Rscript", ["--version"], { encoding: "utf8" });
  if (probeR.error) console.log("skip R panels  (no Rscript)");
  else for (const K of ["A", "B", "C"]) {
    const src = (lines.find(l => l.startsWith("R" + K + " ")) || "").slice(3).replace(/\\n/g, "\n");
    const o = spawnSync("Rscript", ["-e", "options(width = 200)\n" + src + "\ncat('\\nOK\\n')"], { encoding: "utf8", timeout: 400000 }), ran = /OK/.test(o.stdout || "");
    const nums = ((o.stdout || "").split("\n").filter(l => /^[\s\d.eNA+-]+$/.test(l) && /\d/.test(l)).pop() || "").trim().split(/\s+/).map(Number), page = V(K);
    const ok = ran && nums.length === page.length && nums.every((x, i) => Math.abs(x - page[i]) <= TOL[K][i] + 1e-9);
    console.log((ok ? "ok   " : "FAIL ") + "the R panel of stage " + K + " runs and prints what the page measured (" + NAMES[K] + "): R " + nums.join(" ") + "; page " + page.map(x => Math.round(x * 1000) / 1000).join(" ") + (ran ? "" : "  -- " + (o.stderr || "").trim().split("\n").slice(-3).join(" ")));
    if (!ok) bad = true;
  }
  console.log(bad ? "FAILED" : "ALL PASS");
  cleanup(); process.exit(bad ? 1 : 0);
}, 700);
