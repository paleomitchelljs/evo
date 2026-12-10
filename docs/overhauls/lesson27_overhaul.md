# Lesson 27 — final review (four tabs, four codes)

**Files** · `app/lessons/lesson27a.html` (the forces) · `lesson27b.html` (trees and ancestry) · `lesson27c.html` (development and
plasticity) · `lesson27d.html` (levels of selection) · shared `app/assets/review.js` + `review.css`
**Checks** · `node scripts/check_lesson27_numbers.js` · `python3 scripts/check_lessons.py` · `node scripts/check_layout.js`
**Status** · draft 3: 27a rebuilt to JM's notes and pushed for his look; b-d still draft 2 (they get the circles on every card already); checks green (69 checks over the four pages); LOCKS `o` (unlocked by JM 2026-12-09)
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

## JM's ruling, 2026-12-09 (verbatim)

> Exact numbers are irrelevant--this is a conceptual exam in which the students are not expected to do any math. We just need
> simulations & example data that assess if students are thinking along the correct lines. The use of numbers in question
> text & figures is simply to ensure no ambiguity in the correct answer, not to entice specific calculations from the students

Applied: every target's text states the idea, not a number; the numbers stay only in the rule lines, as the unambiguous
test of done. Alligators no longer fit the exam's six intervals (drawn for reference): the target is the pattern (coastal
larger in fresh water, smaller in salty), then the fourth tank at the crossing (27c version 2). The wren page no longer
prints the relatedness formula. A simulation that disagrees with an exam's exact figure is not a problem so long as the
direction the key asks about holds.

## JM's ruling, 2026-12-09, on the click answers

> there shouldn't be any multiple choice or example incorrect answers

Asked what a student should get instead, JM chose "just show the key": hitting a stage's targets opens the key under the
exam's parts; only the targets are scored. Versions: 27a 2 (10 bits), 27b 2 (7), 27c 3 (9), 27d 2 (4).

## JM's notes on draft 2, 2026-12-09 (verbatim)

> We need the target toggle features from recent activities added to these activities.
>
> I don't like the target text. It's too wordy. "What Siddiq and Thornton found: just as much protein change, and no
> difference in the swap." for example. Just say "High protein change, [low/medium/high] difference". "The Numbers" is a
> terrible name for a tab, it should be "numerical values" and those themselves are also worded awkwardly & obliquely. Plots
> should have clear titles and axis labels that describe what's being plotted succinctly & clearly. The little (i) hovers for
> each panel shouldn't be needed -- part of what the students need to do is read quantitative graphs given the context of the
> descriptive text. Likewise the plots themselves should always be tightly anchored to the phenomenon being evaluated without
> experimental additions (e.g., what is "The Swap" and why is it called "The Swap"? It's genetically modified flies -- it
> should be "Larval fate given ADH allele" and then the ancestral/modern labels make instant sense in the context of the
> question without a long (i) necessary).
>
> The simulations are also somewhat off-target. They needed to be linked with Targets explicitly designed so that students
> that can answer the question correctly can nail each part immediately while the parts each lead students who don't
> immediately understand the question to learn the concept via manipulation. The targets should each correspond to a question
> part, with potentially different simulations for subparts within a single question.
>
> An example: Simulation for 27a part a should be frequency based. Three toggles: food price, food quality, food speed with a
> finite resource pool to allocate, along with an "resources needed to open a new franchise" value (~reproductive rate).
> Initially a suite of restaurants with differing values for all of those pop up & you watch their frequency change over time
> (top plot) as well as the correlation between frequency & each trait in a set of panels below. New restaurants are added,
> and the toggles students tweak is the resource price necessary to invest in all 3 (eg how much of $X it takes to increase
> each trait Y amount). There's a monotonically-increasing resource quantity (~world GDP) that gets allocated among existing
> restaurants. The idea is to show that the most frequent isn't necessarily the "best" at any point.

Asked: "target toggle" = lessons 23/26's target picture (a small chart of a hit, red box on what must match) and the
clickable circles, on every card. Order: 27a first, pushed for JM to look at, then b-d to the same pattern.

### Draft 3 plan (27a first)

- One target per exam part; the part's key opens when its own target is hit. A card's text is a few words ("(b) High
  protein change, high survival difference"); its rule lines keep the threshold.
- Every card: the clickable circles (one per part, shown even for one) and a picture of a hit.
- Plot titles say what is plotted ("Larval fate given ADH allele"); axis labels in plain words; no (i) hovers on panels or
  sliders; "Numerical values" in place of "The numbers", each line a plain label and a value.
- 27a. (a, b) restaurant chains, JM's model: each chain splits a fixed budget among cheap prices, food quality and speed and
  has its own cost to open an outlet; diners' spending (growing every year) goes to outlets by appeal; revenue opens outlets;
  new chains appear. Sliders: what it costs to improve each of the three. (a) the most common chain not the best food;
  (b) replays of the same start: different chains end on top. (c, d) towns: the far town's kinds of food the year a chain
  arrives; F_ST between towns. ADH: sliders for population size, protein changes' effect on larval survival and on eggs;
  (a) high dN/dS, (b) high protein change, high survival difference, (c) high protein change, no survival difference.
  Sloth (b): greener over time. Extra credit: one target each (Price, forces); no key shown.

## Shape

- A tab is its own page: its own `moduleId`, code, saved progress (Score's, plus solved targets and answered questions under
  the page's passcode). One bar of tabs across the top of every page links the four.
- Lesson 18's furniture (an exam key; every stage open at once; bowling targets with a practice switch; the key in red). A
  stage = one exam question (or the extra credit). The exam's parts show from the start; the key under them opens once the
  stage's targets are hit. Nothing to answer: no multiple choice (JM's ruling below). Each target is one bit, the first try,
  and retries until hit. The code mints when every target is hit.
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
| 6 | — | JM reviews; rulings on the open points below | open points 1-3 closed by the ruling; 4-7 open |
| 9 | 27a | draft 3 to JM's notes (one target per part, pictures, titles, no hovers, the chains model) | done; JM to look |
| 10 | 27b-d | draft 3 to the same pattern | after JM's look at 27a |
| 8 | 27a-d | click answers removed; the key opens on the targets; question bits dropped | done |
| 7 | 27a-d | the ruling applied: target text conceptual; alligators the pattern; wren formula off screen | done |

## Measured, 27a draft 3 (also in the page's header comments)

- Chains (a): most common chain's food below the average chain's, and share vs. food r < 0. Start (food $0.5, prices and
  speed $2): 0 of 150 chain sets; food $4, the rest $0.5: 1.00 (no chance events), .99 few, .97 some, .95 many. Diners'
  liking (1 + scores)^2 with a budget of 3: the most common chain ends at .42-.57 of restaurants (median), 3-4 chains above
  5%; a budget of 10 gave one chain 100%. At no chance events the history is fixed, so each student's chains are drawn
  (seedSatisfying) so the start misses and food-dear hits.
- Chains (b): 3+ different chains on top in 10 replays: no chance events 0; few .69 (start's costs) / 1.00 (equal costs);
  some .90 / 1.00; many .99 / 1.00.
- Towns (c, d): one chain from town 1. m 0: never leaves, F_ST 1.9x its start; m .03: far town reached in 19-20 of 20 and
  gains a kind on arrival every time, F_ST 1.4-1.5x; m .1 .9-1.0x; m .3 .39-.54x. Bars 18 of 20; F_ST <= 2/3 of start.
- ADH: no fitness effects dN/dS .29-.34 at any population size or mutation rate; egg effect alone 1.7+; survival
  difference within 6 points unless the survival effect is on.

## Measured (draft 1; every number is in the page's header comment too)

- 27a golden arches: best food on top 18-20 of 20 at food .6, m .1-.3; 4-11 at food 0. F_ST end/start .35-.40 at m .3, .8-.9 at m .1.
- 27a ADH: dN/dS .3-.5 with no arrows; eggs arrow .01 alone 1.9-3.5 with survival within .04; survival arrow .006+ lifts survival .40 to .75+.
- 27a sloth: v .9 with eagles 4-8 lifts green .25-.43; v 0 moves .02 or less.
- 27a Price: cov + E(wΔz) equals the change to 1e-9 (checked). Drift from .5 at N 10 moves .2+ nearly always, N 20 81%.
- 27b ancestor: typical miss at node 1 (v units) .45-.53 with all eight species, .79-.85 with the horseshoe crab alone; node 4 .27-.31 with spiders only.
- 27c alligators: right rules inside all six intervals at 50 a tank; salamanders: every year wet gives pond .00-.18, iodine .69-1.00; timing slope .3+ with weather alike, under .1 at ± 20 days; dogs: avg correlation = .8 x shared; P/O +2 with Olf within .5 only from wolves.
- 27d wrens: helping spreads at b 4, epp <= .2; fades at b 3, epp .6-.8. Leaf/seed: average correlation over clades about .2 at both betas 2, about 0 with one.

## Open for JM

1-3. *Closed by the ruling above:* leaf/seed's weak average correlation (its direction, key (d), holds), the wren relatedness
   (.34 measured against the key's .4; the direction is what is asked), and the alligator intervals read by eye (no longer a
   target).
4. *Closed:* the extra credit (Price equation, the four forces) shows no answer, as the keys print none (JM, 2026-12-09).
   Fall 2025's "Briefly: what is selection?" and the reflection questions are left out.
5. *Closed:* the click answers (and the wrong choices I wrote) are gone; see the second ruling.
6. **Placement.** Island I (F25 Q5) sits in tab 3 as agreed, though its mechanic is the tree widget of tab 2. Sloth (F25
   Q4b) sits in tab 1 and mammal colour (Q4a) in tab 2.
7. **Lessons 20-25 reuse.** The pages reuse those lessons' ideas (gene trees inside a species tree, helping and
   relatedness, species selection, regulatory elements) with compact models of their own, not their engines: each engine
   answers a different question than the exam asks, and lesson 23's is not the exam's model.

## Do not

- Edit the key's answers to match a simulation: disagreements go in "Open for JM".
- Gate the stages in sequence (an exam is not a sequence; lesson 18's ruling).
- Merge the tabs into one page: one code per topic is the brief.
