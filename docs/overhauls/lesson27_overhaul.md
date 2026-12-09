# Lesson 27 — final review (four tabs, four codes)

**Files** · `app/lessons/lesson27a.html` (the forces) · `lesson27b.html` (trees and ancestry) · `lesson27c.html` (development and
plasticity) · `lesson27d.html` (levels of selection) · shared `app/assets/review.js` + `review.css`
**Checks** · `node scripts/check_lesson27_numbers.js` · `python3 scripts/check_lessons.py` · `node scripts/check_layout.js`
**Status** · draft 1 built; checks green (69 checks over the four pages); LOCKS `o` (unlocked by JM 2026-12-09)
**Last touched** · 2026-12-09
**Sources** · `docs/exams/2025/exam04/exam04_key.tex` (fall 2025 final) and `docs/exams/2025.5/exam04/exam04_key.tex` (spring
2026 final). Question text verbatim; key answers verbatim (red, as the key prints them).

## JM's brief, 2026-12-09 (verbatim)

> I'd like to build an interactive homework based on the final exams from past years. I'd basically like all of the previous
> years' exams pulled and made into a review homework pass. I'd ideally like it supplemented with the best of the interactives
> and examples from lessons 20-25 as well, where they are applicable. It should be "multi-part" with tabs at the top by topic,
> and each topic should yield a distinct code (e.g., questions on basic evolutionary forces in a tab, questions on
> individuality a tab, etc) with each topic being pruned to no more than 5 sub topics. This way students can work on it at
> their own pace, and return to different parts easily, without dropping a huge single one-shot homework lesson on their heads.

Then: "only the final exams (exam 04) should be brought in for this". Chosen in the session: four tabs (below); each subtopic a
simulation whose target opens the exam's parts as click answers built from the key, then the key's text; all tabs in one pass.

## Shape

- A tab is its own page: its own `moduleId`, code, saved progress (Score's, plus solved targets and answered questions under
  the page's passcode). One bar of tabs across the top of every page links the four.
- Lesson 18's furniture (an exam key; every stage open at once; bowling targets with a practice switch; the key in red), plus
  click questions. A stage = one exam question (or the extra credit). Questions stay shut until the stage's targets are hit.
  Each target and each question is one bit, the first try; both retry until right. The code mints when every target is hit and
  every question answered right.
- Lesson numbers: 27a-d (lesson6b's pattern), so every check sees them without change.

## Tabs and stages

    27a The forces
      1 Golden arches (S26 Q1 a-d)      chains copy into towns; food can be made to help copying or not; openings from other towns
      2 ADH (F25 Q1 a-c)                 a lineage's substitutions; a change's effect on survival and on eggs as two arrows; dN/dS and the swap test
      3 Sloth green (F25 Q4b)            algae passed mother to baby or not; eagles; mother-baby slope and the mean over time
      4 Extra credit (both finals)       one gene, the four forces as sliders; the Price equation's two terms from the run
    27b Trees and ancestry
      1 The chelicerate ancestor (F25 Q2a)   a trait walking down the exam's tree; pick living species to estimate node 1 / node 4
      2 Gene copies (F25 Q2 b-d)             click duplications onto branches; the gene tree they make, against X, Y and Z
      3 Mammal colour (F25 Q4a)              click losses / gains onto a tetrapod tree to explain the tips
    27c Development and plasticity
      1 Alligators (S26 Q2 a-d)          two populations' rules (size in fresh water, response to salt) fitted to the exam's six intervals
      2 Salamanders (F25 Q3 a-d)         wet years, a pathway that can break, iodine; parent-offspring slope across years
      3 Island I (F25 Q5 a-d)            the 27b branch widget on (mouse, (zebrafish, gar)), a pattern change per branch
      4 Dog brains (S26 Q4 a-d)          six regions sharing a factor; fit wolf and dog; breed for P/O alone, then P/O without Olf
    27d Levels of selection
      1 Fairy-wrens (S26 Q3 a-d)         nests with extra-pair fathers and helper sons; helping allele; relatedness off the pedigree
      2 Leaf area and seed mass (S26 Q5)  the exam's own model (sim_v3.py): splitting rate exp(bA A + bB B), traits walking freely

Lessons drawn on: 17/19 (migration and F_ST, 27a.1), 20 (gene trees inside a species tree, 27b.2; reading a tree, 27b), 21-22
(extra-pair mating, helping and relatedness, 27d.1), 23 (species selection, 27d.2), 24-25 (regulatory elements, 27c.3; a
network's settings, 27c.4), 8 and 13 (parent-offspring slope, the Price equation, 27a.3-4).

## Items

| # | Where | What | Status |
|---|-------|------|--------|
| 1 | — | prototypes of every model in node; bars measured | done |
| 2 | assets | review.js (part machinery from 18, questions, tab bar, branch widget), review.css | done |
| 3 | 27a-d | the four pages | done |
| 4 | — | LOCKS rows (x), index cards, CLAUDE.md file list; check_layout.js reads lesson27a-d (any letter suffix) | done |
| 5 | — | check_lesson27_numbers.js | done |
| 6 | — | JM reviews; rulings on the open points below | todo |

## Measured (draft 1; every number is in the page's header comment too)

- 27a golden arches: best food on top 18-20 of 20 at food .6, m .1-.3; 4-11 at food 0. F_ST end/start .35-.40 at m .3, .8-.9 at m .1.
- 27a ADH: dN/dS .3-.5 with no arrows; eggs arrow .01 alone 1.9-3.5 with survival within .04; survival arrow .006+ lifts survival .40 to .75+.
- 27a sloth: v .9 with eagles 4-8 lifts green .25-.43; v 0 moves .02 or less.
- 27a Price: cov + E(wΔz) equals the change to 1e-9 (checked). Drift from .5 at N 10 moves .2+ nearly always, N 20 81%.
- 27b ancestor: typical miss at node 1 (v units) .45-.53 with all eight species, .79-.85 with the horseshoe crab alone; node 4 .27-.31 with spiders only.
- 27c alligators: right rules inside all six intervals at 50 a tank; salamanders: every year wet gives pond .00-.18, iodine .69-1.00; timing slope .3+ with weather alike, under .1 at ± 20 days; dogs: avg correlation = .8 x shared; P/O +2 with Olf within .5 only from wolves.
- 27d wrens: helping spreads at b 4, epp <= .2; fades at b 3, epp .6-.8. Leaf/seed: average correlation over clades about .2 at both betas 2, about 0 with one.

## Open for JM

1. **Leaf area and seed mass (S26 Q5).** The exam's own model (sim_v3.py) makes the two traits line up only weakly on
   average: about +.2 across clades at strong betas, about 0 with one beta, and a single clade anywhere from -.5 to +.5.
   The exam's figure (r about .5) is one clade. The page targets the average over the ~170 of 300 clades that reach 60 species (bar .09; 2 and 2 gives .12-.21, one beta -.04-.07) and says
   so in a tip. Key (d) "correlation strengthens" holds on average, slowly (.12 at 20 species, .17 at 160). Fine as is?
2. **Fairy-wren relatedness.** The key's commented arithmetic (0.5 x 0.6 + 0.25 x 0.4 = .4) treats the helper as his
   social father's son. A helper picked at random is himself extra-pair 40% of the time, so his relatedness to the brood
   is .25 + .25(1 - epp)^2 = .34 at epp .4; the page measures and prints that. The key's answers are unchanged.
3. **Alligator intervals and wren/brain figures.** The six alligator intervals were read off the exam's figure by eye
   (60.0 [56.3, 63.7] etc.). The wren box plot and the brain networks are not redrawn: their numbers are not in the repo,
   so the dog target is phrased as "mostly weak to moderate / mostly strong" (average .2-.5 / .6+).
4. **Extra credit.** The keys print no answer for "write the Price equation" and "the four forces"; the page's key text
   for those two says so and gives the course's (Δz̄ = cov(w, z)/w̄ + E(wΔz)/w̄; selection, drift, mutation, migration).
   Fall 2025's "Briefly: what is selection?" and the reflection questions are left out.
5. **Choices.** Every exam part is a click; the wrong choices are mine (plausible misreadings), the right one is the key's
   answer. Worth a read for anything that gives the answer away.
6. **Placement.** Island I (F25 Q5) sits in tab 3 as agreed, though its mechanic is the tree widget of tab 2. Sloth (F25
   Q4b) sits in tab 1 and mammal colour (Q4a) in tab 2.
7. **Lessons 20-25 reuse.** The pages reuse those lessons' ideas (gene trees inside a species tree, helping and
   relatedness, species selection, regulatory elements) with compact models of their own, not their engines: each engine
   answers a different question than the exam asks, and lesson 23's is not the exam's model.

## Do not

- Edit the key's answers to match a simulation: disagreements go in "Open for JM".
- Gate the stages in sequence (an exam is not a sequence; lesson 18's ruling).
- Merge the tabs into one page: one code per topic is the brief.
