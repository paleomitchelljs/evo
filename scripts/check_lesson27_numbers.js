#!/usr/bin/env node
/*
 * check_lesson27_numbers.js -- the checks for the final review, app/lessons/lesson27a-d.html (draft 1, 2026-12-09).
 *
 * Each page is its own code (one topic a tab); every stage is open with the name; a stage's targets open its
 * questions. Per page, what has to hold:
 *
 *   bars    each target is hit by the setting it is built for (2 of 3 tries; a deterministic tree, 1 of 1) and missed by the naive
 *           ones (0 of 2): the numbers in each page's header comment, re-measured here off the shipped page;
 *   flow    a scored miss records 0 and leaves the stage's key shut; hitting a stage's targets opens it; there is
 *           nothing to answer (JM, 2026-12-09: no multiple choice); every declared bit is written
 *           once everything is done, the banner shows and the code is asked for; progress is saved under the
 *           passcode (a reload finds it);
 *   fit     every canvas fits its panel at 1500 and 1000 wide.
 *
 * Same harness as check_lesson18_numbers.js: one headless Chrome, an iframe per page, a name typed in, the
 * checks evaluated inside the page, the result read back through --dump-dom.
 *
 * Usage:  node scripts/check_lesson27_numbers.js [a b c d]      (~2 minutes for all four)
 * Exit 0 iff every check passes. Needs Google Chrome and python3.
 */
const { spawn, spawnSync } = require("child_process");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const PORT = +process.env.PORT || 8827;
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

/* shared by every page: drive a target card the way a student would, in practice mode (nothing recorded) */
const PRELUDE = `
const L_=[], say=s=>L_.push(s);
let bad=0, ran=0;
const check=(name, ok, detail)=>{ ran++; if(!ok) bad++; say((ok?"ok   ":"FAIL ")+name+(detail?"  -- "+detail:"")); };
const R = Review, PT = Review.parts, $ = id => document.getElementById(id);
const setC = (S, o) => { for (const k in o) { if (k[0] === "_") continue; const c = (S.cfg.ctl || []).find(c => c.key === k), i = c.vals.indexOf(o[k]); if (i < 0) throw new Error(S.P + ": no " + k + " = " + o[k] + " on the slider"); $(S.P + "_" + k).value = i; } R.syncVals(S); };
const play = (S, r, o, n, pre) => { S.round = r; S.waiting = false; S.done = false; $(S.P + "_practice").checked = true; R.openRound(S); setC(S, o); if (o._pre) o._pre(S); if (pre) pre(S);
  const out = []; for (let k = 0; k < (n || 2); k++) { R.goPart(S); R.finishNow(S); out.push(S.last.sum); } return out; };
const hitN = (S, r, o, n, pre) => play(S, r, o, n, pre).filter(x => R.judge(S.cfg.rounds[r], x).ok).length;
const show = o => o._name || JSON.stringify(o).replace(/"/g, "");
const tgt = (S, r, good, badOnes, n, need, pre) => {
  /* a setting the target is built for clears it in 97-99% of tries (each page's header comment); with ~100 such demands a
     suite, 2 of 3 is the bar that does not fail one suite in two by chance. A naive setting must miss 2 of 2. */
  n = n || 3; need = need == null ? (n >= 3 ? n - 1 : n) : need;
  const g = good.map(o => [o, hitN(S, r, o, n, pre)]), b = badOnes.map(o => [o, hitN(S, r, o, 2, pre)]);
  check(S.P + " target " + (r + 1) + ": hit by " + good.map(show).join(", ") + " (" + need + "+ of " + n + "); missed by " + badOnes.map(show).join(", "),
        g.every(x => x[1] >= need) && b.every(x => x[1] === 0), g.map(x => show(x[0]) + " " + x[1] + "/" + n).concat(b.map(x => show(x[0]) + " " + x[1] + "/2")).join("; "));
};
/* the flow, on a page whose bars are already checked: a scored miss, then every target hit by the settings given, every key open */
const flow = (missPart, missSet, hits, mod) => {
  const st = Review.state, S0 = PT[missPart];
  for (const id in PT) { const S = PT[id]; S.done = false; S.results = []; S.round = 0; S.waiting = false; S.last = null; $(S.P + "_practice").checked = false; R.openRound(S); R.syncPart(S); }
  const bit0 = st.cfg.bits[S0.cfg.bits[0]];
  S0.round = 0; R.openRound(S0); setC(S0, missSet); if (missSet._pre) missSet._pre(S0); R.goPart(S0); R.finishNow(S0);
  const K0 = S0.cfg.stage, qid0 = st.stages[K0].qs[0], Q0 = st.qs[qid0];
  check("flow: a scored miss on " + missPart + " records 0 and leaves stage " + K0 + "'s key shut", Score.isAnswered("scaffold", bit0) && !Score.getBit("scaffold", bit0) && !Q0.open && (!Q0.key || Q0.el.querySelector(".qkey").hidden) && (!$(K0 + "_qshut") || !$(K0 + "_qshut").hidden));
  for (const [id, sets, pre] of hits) { const S = PT[id];
    sets.forEach((o, r) => { if (S.results[r]) return; for (let k = 0; k < 6 && !S.results[r]; k++) { S.waiting = false; S.round = r; R.openRound(S); setC(S, o); if (o._pre) o._pre(S); if (pre) pre(S, r); R.goPart(S); R.finishNow(S); } }); }
  const undone = Object.keys(PT).filter(id => !PT[id].done);
  check("flow: every target hit by its intended setting within six scored tries", undone.length === 0, undone.join(", "));
  check("flow: stage " + K0 + "'s key opens once its targets are hit", Q0.open && (!Q0.key || !Q0.el.querySelector(".qkey").hidden) && (!$(K0 + "_qshut") || $(K0 + "_qshut").hidden));
  const shut = Object.values(st.qs).filter(q => !q.open || (q.key ? q.el.querySelector(".qkey").hidden : !!q.el.querySelector(".qkey"))).map(q => q.id);
  check("flow: every stage done opens every key, and there is nothing to answer", shut.length === 0 && !document.querySelector("button.choice"), shut.join(", "));
  const n = Object.keys(st.cfg.bits).length, unw = [...Array(n).keys()].filter(i => !Score.isAnswered("scaffold", i));
  check("flow: all " + n + " bits written; the banner shows", unw.length === 0 && $("done-banner").classList.contains("shown"), unw.length ? "unwritten " + unw.join(",") : "");
  let saved = null; try { saved = JSON.parse(localStorage.getItem(st.key) || "null"); } catch (e) {}
  check("flow: progress saved under the passcode", !!saved && saved.done && Object.keys(saved.parts).length === Object.keys(PT).length);
};
const fits = () => { const over = [];
  for (const cv of document.querySelectorAll("canvas")) { const host = cv.parentElement; if (+cv.dataset.drawW > host.clientWidth + 1) over.push(cv.id + " " + cv.dataset.drawW + ">" + host.clientWidth); }
  check("every canvas fits its panel (" + window.innerWidth + " wide)", over.length === 0, over.join(", ")); };
`;
const TAIL = `
{ const t = R.TABS.find(t => t[0] === R.state.cfg.moduleId), m = document.documentElement.innerHTML.match(/\\bversion: (\\d+),/); check("saved progress is kept under the code's version (" + t[2] + ")", m && +m[1] === t[2]); }
fits();
say(bad ? ("FAILED " + bad) : "ALL BARS PASS");
say("RAN " + ran);
L_.join(" ;; ");
`;

const PAGES = {};

/* ================= 27a: evolutionary forces ================= */
PAGES.a = `
/* A (a): the best all-rounder wins; the best food, the cheapest and the fastest do not. (b): the two best all-rounders each win sometimes; one pick, or one with
   no chance, misses. Eight deals, the share hit. Every deal's top two are the best at nothing. */
const PKC = (name, f) => ({ _name: name, _pre: () => { PICKS.clear(); f().forEach(i => PICKS.add(i)); } });
const TOP1 = PKC("[best all-rounder]", () => [DECK.order[0]]), TOP2 = PKC("[best two all-rounders]", () => DECK.order.slice(0, 2)), LAST = PKC("[best, worst]", () => [DECK.order[0], DECK.order[9]]);
tgt(PT.A, 0, [TOP1], [PKC("[best food]", () => [DECK.best[1]]), PKC("[cheapest]", () => [DECK.best[0]]), PKC("[fastest]", () => [DECK.best[2]]), PKC("[none]", () => [])]);
tgt(PT.A, 1, [TOP2], [TOP1, LAST, PKC("[none]", () => [])]);
{ let a = 0, b = 0, food = 0, best = 0; const t0 = performance.now(), seen = new Set();
  for (let k = 0; k < 8; k++) { a += hitN(PT.A, 0, TOP1, 1); seen.add(DECK.D.join()); if (DECK.best.some(i => DECK.order.slice(0, 2).includes(i))) best++; b += hitN(PT.A, 1, TOP2, 1); food += hitN(PT.A, 0, PKC("", () => [DECK.best[1]]), 1); }
  check("A: over 8 deals the best all-rounder hits (a) " + a + ", the best two hit (b) " + b + ", the best food hits (a) " + food + "; 24 deals and runs in " + Math.round(performance.now() - t0) + " ms", a >= 7 && b >= 7 && food === 0 && seen.size === 8 && best === 0); }
{ const S = PT.A; R.openRound(S); R.syncPart(S); const go0 = $("A_go").disabled, cv = $("A_deck"), b = cv.getBoundingClientRect(), row = i => cv.dispatchEvent(new MouseEvent("click", { clientX: b.left + 30, clientY: b.top + (34 + 26 * (i + 0.5)) * b.height / 300 }));
  S.round = 0; row(3); const one = [...PICKS].join(), go1 = $("A_go").disabled; row(5); const two = [...PICKS].join(), old = DECK; R.goPart(S); R.finishNow(S); const shut = $("A_go").disabled && !$("A_deal").hidden; $("A_deal").click();
  check("A: Go waits for a pick; a click picks, the next replaces it; after a run Go waits for new chains", go0 && one === "3" && !go1 && two === "5" && shut && DECK !== old && $("A_deal").hidden && !PICKS.size, [go0, one, go1, two, shut, PICKS.size].join(" ")); }
/* A2 (c): the chain must reach the far town; (d): F_ST falls by a third only when most new places are chain outlets */
tgt(PT.A2, 0, [{ m: 0.03 }, { m: 0.3 }], [{ m: 0 }]);
tgt(PT.A2, 1, [{ m: 0.3 }], [{ m: 0 }, { m: 0.03 }, { m: 0.1 }]);
/* B: high dN/dS needs an effect on fitness (drift and mutation rate cannot); the survival difference needs the survival effect */
const B0 = { N: 500, mu: 1 };
tgt(PT.B, 0, [{ ...B0, surv: 0.01, fec: 0 }, { ...B0, surv: 0, fec: 0.01 }], [{ ...B0, surv: 0, fec: 0 }, { N: 5000, mu: 4, surv: 0, fec: 0 }, { N: 50, mu: 1, surv: 0, fec: 0 }]);
tgt(PT.B, 1, [{ ...B0, surv: 0.01, fec: 0 }, { ...B0, surv: 0.015, fec: 0.006 }], [{ ...B0, surv: 0, fec: 0 }, { ...B0, surv: 0, fec: 0.015 }]);
tgt(PT.B, 2, [{ ...B0, surv: 0, fec: 0.01 }, { ...B0, surv: 0, fec: 0.015 }], [{ ...B0, surv: 0.01, fec: 0 }, { ...B0, surv: 0, fec: 0 }, { ...B0, surv: 0.006, fec: 0.01 }]);
{ const q = play(PT.B, 0, { ...B0, surv: 0, fec: 0 }, 1)[0], q4 = play(PT.B, 0, { N: 500, mu: 4, surv: 0, fec: 0 }, 1)[0];
  check("B: with no effects dN/dS is below 1 (" + q.dnds.toFixed(2) + "), and a 4x mutation rate leaves it there (" + q4.dnds.toFixed(2) + ")", q.dnds < 1 && q4.dnds < 1); }
/* C: greener needs both a mother's algae and eagles */
tgt(PT.C, 0, [{ v: 0.9, eagle: 8 }, { v: 0.9, eagle: 4 }], [{ v: 0.1, eagle: 8 }, { v: 0.5, eagle: 8 }, { v: 0.9, eagle: 0 }]);
/* C's diagram: the canopy arrow moves the mother's arrow the other way, and the eagles' red arrow writes the eagles */
{ const e = $("C_env"); e.value = 1; e.dispatchEvent(new Event("input")); const r = $("C_risk"); r.value = -2; r.dispatchEvent(new Event("input"));
  check("C: canopy arrow at 1 of 4 sets the mother's to " + $("C_v").value + " of 4; eagles' arrow at -2 sets eagles to " + $("C_eagle").value, $("C_v").value === "3" && $("C_eagle").value === "2"); }
flow("C", { v: 0.1, eagle: 0 }, [["A", [TOP1, TOP2]], ["A2", [{ m: 0.3 }, { m: 0.3 }]],
  ["B", [{ ...B0, surv: 0.01, fec: 0 }, { ...B0, surv: 0.01, fec: 0 }, { ...B0, surv: 0, fec: 0.01 }]],
  ["C", [{ v: 0.9, eagle: 8 }]]]);
`;

/* ================= 27b: trees and ancestry ================= */
PAGES.b = `
const P_ = (...picks) => ({ _name: "[" + picks.join(" ") + "]", _pre: () => { PICKED.clear(); picks.forEach(p => PICKED.add(p)); } });
const ALL = ["velvet", "cobweb", "tarant", "iurid", "bark", "mites", "ticks", "hcrab"];
/* A: two species, four, then the best estimate: all eight, nothing less; the histogram narrows at each step */
tgt(PT.A, 0, [P_("velvet", "hcrab"), P_("mites", "ticks")], [P_(), P_("hcrab"), P_(...ALL)]);
tgt(PT.A, 1, [P_("tarant", "bark", "mites", "hcrab")], [P_("mites", "ticks"), P_(...ALL)]);
tgt(PT.A, 2, [P_(...ALL)], [P_("hcrab"), P_("tarant", "bark", "mites", "hcrab"), P_("velvet", "cobweb", "tarant", "iurid", "bark", "mites", "ticks"), P_()]);
{ const sets = [["mites", "ticks"], ["hcrab", "mites"], ["hcrab", "mites", "tarant", "bark"], ALL], q = sets.map(s => play(PT.A, 2, P_(...s), 1)[0]), m = q.map(x => x.miss);
  check("A: the typical miss shrinks from two species to four to all eight", Math.min(m[0], m[1]) > 1.15 * m[2] && m[2] > 1.1 * m[3], m.map(x => x.toFixed(2)).join(" > "));
  check("A: the estimates centre on the true width, and the tallest bar fits the plot", q.every(x => Math.abs(R.U.meanOf(x.ests) - TRUTH) < 0.25 && Math.max(...binned(x.ests)) < 0.35), q.map(x => R.U.meanOf(x.ests).toFixed(2) + "/" + Math.max(...binned(x.ests)).toFixed(2)).join(" ")); }
/* B: X one duplication on the stem; Y one on each tip; Z the arachnid branch and the horseshoe crab's */
const D_ = (T, ...d) => ({ _name: "{" + (d.join(" ") || "none") + "}", _pre: () => { T.events.clear(); d.forEach(x => T.events.set(x, 1)); } });
tgt(PT.B, 0, [D_(treeB, "stem")], [D_(treeB), D_(treeB, "spider", "scorpion", "hcrab"), D_(treeB, "arach", "hcrab")], 1);
tgt(PT.B, 1, [D_(treeB, "spider", "scorpion", "hcrab")], [D_(treeB, "stem"), D_(treeB, "arach", "hcrab")], 1);
tgt(PT.B, 2, [D_(treeB, "arach", "hcrab")], [D_(treeB, "stem"), D_(treeB, "arach"), D_(treeB, "spider", "scorpion", "hcrab")], 1);
/* C: one loss on the mammal stem from a bright ancestor; from a dull one two gains are right but not the fewest; five losses at the tips not either */
check("C: the fewest changes counted off the tree: 1 from a bright root, 2 from a dull one", fewest(true) === 1 && fewest(false) === 2, fewest(true) + ", " + fewest(false));
const BR = "bright", DU = "tan";
tgt(PT.C, 0, [{ ...D_(treeC, "mammal"), root: BR }], [{ ...D_(treeC), root: DU }, { ...D_(treeC, "reptile", "frog"), root: DU }, { ...D_(treeC, "platypus", "kangaroo", "mouse", "deer", "human"), root: BR }, { ...D_(treeC, "mammal"), root: DU }], 1);
flow("C", { ...D_(treeC), root: DU }, [["A", [P_("velvet", "hcrab"), P_("tarant", "bark", "mites", "hcrab"), P_(...ALL)]], ["B", [D_(treeB, "stem"), D_(treeB, "spider", "scorpion", "hcrab"), D_(treeB, "arach", "hcrab")]],
  ["C", [{ ...D_(treeC, "mammal"), root: BR }]]]);
`;

/* ================= 27c: development and plasticity ================= */
PAGES.c = `
const FIT = { coastB: 60, coastR: -13, inlandB: 55, inlandR: -2 }, START = { coastB: 55, coastR: 0, inlandB: 55, inlandR: 0 };
/* A: each part read off the settings; the start misses all four */
tgt(PT.A, 0, [{ ...START, coastB: 60 }, FIT], [START, { ...START, inlandB: 60 }], 1);
tgt(PT.A, 1, [{ ...START, coastR: -10 }, FIT], [START, { ...START, inlandR: -10 }, { ...START, coastB: 50 }], 1);
tgt(PT.A, 2, [{ ...START, coastR: -10 }, FIT], [START, { ...START, coastR: -10, inlandR: -10 }, { ...START, coastB: 60 }], 1);
tgt(PT.A, 3, [FIT], [START, { ...START, coastB: 60 }, { coastB: 60, coastR: -2, inlandB: 55, inlandR: -2 }, { coastB: 55, coastR: -13, inlandB: 60, inlandR: -2 }], 1);
/* A's spindles: six of them, each enclosing all 50 babies, its peak narrower than half the gap between the two populations */
{ const q = play(PT.A, 3, FIT, 1)[0], w = []; let held = 0;
  for (const p of ["coast", "inland"]) for (const a of q.own[p]) { const d = density(a), area = d.reduce((s, x, i) => i ? s + (x[0] - d[i - 1][0]) * (x[1] + d[i - 1][1]) / 2 : 0, 0); if (Math.abs(area - 1) < 0.02) held++; w.push(290 * Math.max(...d.map(x => x[1]))); }
  check("A: every spindle holds its whole tank (" + held + " of 6); widest half-width " + Math.max(...w).toFixed(1) + " px", held === 6 && Math.max(...w) < 560 * 0.06 / 1.3 * 1.3); }
/* A's diagram: an allele's arrow onto the salt arrow writes the response; the salt arrow it lands on turns red, and goes dashed at none */
{ const START_IN = RESP[+$("A_inlandR").value], set = v => { const e = $("A_coastS"); e.value = v; e.dispatchEvent(new Event("input")); ALP.sync(); const x = [...document.querySelectorAll('#A_paths [data-of="coastX"]')][0]; return x ? x.getAttribute("class") : "none"; };
  const b = set(-8), v = RESP[+$("A_coastR").value], z = set(0);
  check("A: the allele's arrow at -8 sets the response to " + v + "; the salt arrow is '" + b + "', then '" + z + "' at 0", v === -8 && /down/.test(b) && /zero/.test(z) && RESP[+$("A_inlandR").value] === START_IN); }
/* B2 (a): weather that differs between years drowns the parent-offspring slope; B (b) no selection on the pathway only when the pond never dries;
   (c) axolotls; (d) iodine kept with no dry years */
tgt(PT.B2, 0, [{ wsd: 20 }, { wsd: 30 }], [{ wsd: 0 }, { wsd: 5 }]);
tgt(PT.B, 0, [{ wet: 1, u: 0.001 }, { wet: 1, u: 0.01 }], [{ wet: 0.5, u: 0.001 }, { wet: 0.9, u: 0.001 }, { wet: 0, u: 0.001 }]);
tgt(PT.B, 1, [{ wet: 1, u: 0.001 }, { wet: 1, u: 0.0001 }], [{ wet: 0.9, u: 0.001 }, { wet: 1, u: 0.01 }, { wet: 0.5, u: 0.0001 }]);
tgt(PT.B, 2, [{ wet: 1, u: 0.001 }, { wet: 1, u: 0.0001 }], [{ wet: 0.5, u: 0.001 }, { wet: 0.9, u: 0.001 }, { wet: 1, u: 0.01 }]);
/* C: (a) gar + zebrafish, (b) gar + mouse, (c+d) one change on the zebrafish branch from an ancestor that drives expression */
check("C: the fewest changes counted off the tree: 1 from 'drives', 2 from 'none'", fewestI(true) === 1 && fewestI(false) === 2, fewestI(true) + ", " + fewestI(false));
const PK = (...p) => ({ _name: "[" + p.join(" ") + "]", _pre: () => { PICK2.length = 0; p.forEach(x => PICK2.push(x)); } });
tgt(PT.C, 0, [PK("zebrafish", "gar")], [PK("gar", "mouse"), PK("zebrafish", "mouse"), PK("gar"), PK()], 1);
tgt(PT.C, 1, [PK("gar", "mouse")], [PK("zebrafish", "gar"), PK("zebrafish", "mouse"), PK()], 1);
const DI = (root, ...d) => ({ root, _name: root + " {" + (d.join(" ") || "none") + "}", _pre: () => { treeI.events.clear(); d.forEach(x => treeI.events.set(x, 1)); } });
tgt(PT.C, 2, [DI("drives limb expression", "zebrafish")], [DI("drives none", "mouse", "gar"), DI("drives limb expression"), DI("drives none", "zebrafish"), DI("drives none")], 1);
/* D: (a) the exam's networks; (b) P/O alone drags the nose in dogs; (c) P/O without the nose only from wolves; (d) both breeds integrated only from dogs */
tgt(PT.D, 0, [{ aw: 0.4, ad: 0.9 }, { aw: 0.3, ad: 0.9 }], [{ aw: 0.9, ad: 0.9 }, { aw: 0.4, ad: 0.4 }, { aw: 0.1, ad: 0.1 }]);
tgt(PT.D2, 0, [{ from: "dogs", keep: 0.5, wO: 0 }], [{ from: "wolves", keep: 0.5, wO: 0 }]);
tgt(PT.D2, 1, [{ from: "wolves", keep: 0.5, wO: -0.4 }, { from: "wolves", keep: 0.3, wO: -0.4 }], [{ from: "dogs", keep: 0.5, wO: -0.9 }, { from: "dogs", keep: 0.3, wO: -0.8 }, { from: "dogs", keep: 0.3, wO: -1 }, { from: "wolves", keep: 0.5, wO: 0 }], 3, 2);
tgt(PT.D3, 0, [{ from: "dogs" }], [{ from: "wolves" }]);
flow("A", START, [["A", [{ ...START, coastB: 60 }, FIT, FIT, FIT]], ["B2", [{ wsd: 30 }]], ["B", [{ wet: 1, u: 0.001 }, { wet: 1, u: 0.001 }, { wet: 1, u: 0.001 }]],
  ["C", [PK("zebrafish", "gar"), PK("gar", "mouse"), DI("drives limb expression", "zebrafish")]],
  ["D", [{ aw: 0.4, ad: 0.9 }]], ["D2", [{ from: "dogs", keep: 0.5, wO: 0 }, { from: "wolves", keep: 0.5, wO: -0.4 }]], ["D3", [{ from: "dogs" }]]]);
`;

/* ================= 27d: levels of selection ================= */
PAGES.d = `
/* A (a): any extra-pair mating gives the extra-pair males the gain; none gives nobody one */
tgt(PT.A, 0, [{ epp: 0.4 }, { epp: 0.2 }], [{ epp: 0 }]);
/* A2 (c): only when a father's genes matter does extra-pair mating pay a poorly mated female */
tgt(PT.A2, 0, [{ k: 0.4 }], [{ k: 0 }, { k: 0.1 }]);
/* A3 (b): helpers add 3, mothers who mate outside the pair a lot make helping fade; (d) at the exam's 40%, helpers who add little */
tgt(PT.A3, 0, [{ epp: 0.8, b: 3 }], [{ epp: 0, b: 3 }, { epp: 0.2, b: 3 }]);
tgt(PT.A3, 1, [{ epp: 0.4, b: 1 }, { epp: 0.4, b: 0 }], [{ epp: 0.4, b: 4 }]);
{ const q = play(PT.A3, 0, { epp: 0.4, b: 3 }, 1)[0];
  check("A3: helpers' relatedness off the pedigree " + q.r.toFixed(3) + " against .25 + .25(1 - .4)^2 = " + q.rForm.toFixed(3), Math.abs(q.r - q.rForm) < 0.02); }
/* B: larger leaves alone put Clade I below and Clade II above the root and raise the average; the correlation needs both */
tgt(PT.B, 0, [{ bA: 2, bB: 0 }, { bA: 3, bB: 0 }], [{ bA: 0, bB: 0 }, { bA: 0, bB: 2 }]);
tgt(PT.B, 1, [{ bA: 2, bB: 0 }, { bA: 2, bB: 2 }], [{ bA: 0, bB: 0 }, { bA: 0, bB: 2 }]);
tgt(PT.B, 2, [{ bA: 2, bB: 0 }, { bA: 2, bB: 2 }], [{ bA: 0, bB: 0 }, { bA: 0, bB: 2 }]);
tgt(PT.B, 3, [{ bA: 2, bB: 2 }], [{ bA: 0, bB: 0 }, { bA: 2, bB: 0 }]);
flow("A", { epp: 0 }, [["A", [{ epp: 0.4 }]], ["A2", [{ k: 0.4 }]], ["A3", [{ epp: 0.8, b: 3 }, { epp: 0.4, b: 1 }]],
  ["B", [{ bA: 2, bB: 0 }, { bA: 2, bB: 0 }, { bA: 2, bB: 0 }, { bA: 2, bB: 2 }]]]);
`;

/* ================= run ================= */
const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PAGES);
const NARROW = `(() => { Review.refit(); Review.state.cfg.paintAll(); const over = []; for (const cv of document.querySelectorAll("canvas")) { const h = cv.parentElement; if (+cv.dataset.drawW > h.clientWidth + 1) over.push(cv.id); }
  return (over.length ? "FAIL " : "ok   ") + "every canvas fits its panel (" + window.innerWidth + " wide)" + (over.length ? "  -- " + over.join(", ") : ""); })()`;
const frames = want.map(k => `<iframe id="f${k}" src="http://127.0.0.1:${PORT}/app/lessons/lesson27${k}.html?preview=1" width="1500" height="1000"></iframe>
<iframe id="g${k}" src="http://127.0.0.1:${PORT}/app/lessons/lesson27${k}.html?preview=1" width="1000" height="900"></iframe><pre id="o${k}"></pre><pre id="n${k}"></pre>`).join("\n");
const probe = `<!doctype html><meta charset="utf-8"><title>pending</title>
${frames}
<script>
const SRC = ${JSON.stringify(Object.fromEntries(want.map(k => [k, PRELUDE + PAGES[k] + TAIL])))}, NARROW = ${JSON.stringify(NARROW)};
let n = 0; const total = ${want.length * 2};
const run = (id, src, out) => document.getElementById(id).addEventListener("load", () => setTimeout(() => {
  const w = document.getElementById(id).contentWindow; let res;
  const errs = []; w.addEventListener("error", e => errs.push(e.message));
  try { w.localStorage.clear(); const d = w.document, inp = d.querySelector("#score-name input"), btn = d.querySelector("#score-name button");
        if (inp && btn) { inp.value = "Check Student"; inp.dispatchEvent(new w.Event("input")); btn.click(); } } catch (e) {}
  setTimeout(() => { try { res = String(w.eval(src)); } catch (e) { res = "THREW " + e.message + " @ " + (e.stack||"").split("\\n")[1]; }
    if (errs.length) res += " ;; FAIL page errors: " + errs.join(" | ");
    document.getElementById(out).textContent = res;
    if (++n === total) document.title = "done"; }, 900);
}, 2500));
for (const k of ${JSON.stringify(want)}) { run("f" + k, SRC[k], "o" + k); run("g" + k, NARROW, "n" + k); }
</script>`;
const probePath = path.join(ROOT, "_check_l27_" + PORT + ".html");
fs.writeFileSync(probePath, probe);
const server = spawn("python3", ["-m", "http.server", String(PORT), "--directory", ROOT], { stdio: "ignore", detached: true });
const cleanup = () => { try { process.kill(-server.pid); } catch (e) {} try { fs.unlinkSync(probePath); } catch (e) {} };
process.on("exit", cleanup);
setTimeout(() => {
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--virtual-time-budget=3000000", "--dump-dom", `http://127.0.0.1:${PORT}/_check_l27_${PORT}.html`], { encoding: "utf8", maxBuffer: 1 << 28 });
  const dec = s => s.replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
  let bad = false;
  for (const k of want) {
    console.log("== lesson27" + k);
    const m = new RegExp('<pre id="o' + k + '">([\\s\\S]*?)</pre>').exec(r.stdout || ""), m2 = new RegExp('<pre id="n' + k + '">([\\s\\S]*?)</pre>').exec(r.stdout || "");
    if (!m || !m[1]) { console.log("FAIL no result -- is Chrome at " + CHROME + " ?"); bad = true; continue; }
    const text = dec(m[1]), lines = text.split(" ;; ");
    for (const line of lines) console.log(line);
    if (!/ALL BARS PASS/.test(text) || /FAIL page errors/.test(text)) bad = true;
    const reported = lines.filter(l => /^(ok|FAIL)\s/.test(l) && !/page errors/.test(l)).length, ranLine = /^RAN (\d+)$/.exec(lines.find(l => /^RAN \d+$/.test(l)) || "");
    if (!ranLine || +ranLine[1] !== reported) { console.log("FAIL harness  " + (ranLine ? ranLine[1] : "?") + " checks ran, " + reported + " came back"); bad = true; }
    const narrow = m2 ? dec(m2[1]) : "FAIL narrow frame gave nothing"; console.log(narrow); if (!/^ok/.test(narrow)) bad = true;
  }
  cleanup(); process.exit(bad ? 1 : 0);
}, 700);
