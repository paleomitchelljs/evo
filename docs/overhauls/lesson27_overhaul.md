# Lesson 27 — final review (four tabs, four codes)

**Files** · `app/lessons/lesson27a.html` (the forces) · `lesson27b.html` (trees and ancestry) · `lesson27c.html` (development and
plasticity) · `lesson27d.html` (levels of selection) · shared `app/assets/review.js` + `review.css`
**Checks** · `node scripts/check_lesson27_numbers.js` · `python3 scripts/check_lessons.py` · `node scripts/check_layout.js`
**Status** · draft 3 on all four tabs, built to `lesson27_goals.md` (JM, 2026-12-09: "go ahead upgrading ... all parts of all tabs"); checks green; for JM's review; checks green (69 checks over the four pages); LOCKS `o` (unlocked by JM 2026-12-09)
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
| 10 | 27b-d | draft 3 to the same pattern (goals in `lesson27_goals.md`) | done; JM to review |
| 8 | 27a-d | click answers removed; the key opens on the targets; question bits dropped | done |
| 7 | 27a-d | the ruling applied: target text conceptual; alligators the pattern; wren formula off screen | done |

## Draft 3, all tabs: one target per exam part (2026-12-09)

JM, going to sleep: "Please go ahead upgrading the text & interactives across all parts of all tabs consistent with a
written set of goals as I described above saved as a file". The goals are `lesson27_goals.md`.

    27a  A (a) most common chain not the best food   (b) same 1960 start, different winners   [chains]
           (c) more kinds of food when the chain arrives   (d) F_ST falls                    [towns]
         B (a) high protein change   (b) ... high survival difference   (c) ... no survival difference
         C (b) greener over the generations      D Price: all change from cov   Forces: rises with no selection
    27b  A (a) the best estimate of ancestor 1 (as good as all eight species)
         B (b-d) gene X / Y / Z's tree from duplications      C (a) every animal's colouring, fewest changes
    27c  A (a) coastal larger in the same fresh water   (b) same coastal babies smaller in salt
           (c) the populations respond differently       (d) larger in fresh, smaller in salt
         B (a) parent's day predicts little of offspring's   (b) working and broken pathways: equal fitness
           (c) few metamorphose in the pond, most with iodine   (d) iodine still works with nothing selecting against it
         C (a) pick the two closest relatives   (b) pick the two most similar limbs   (c+d) the ancestor, fewest changes
         D (a) Fr predicts Sig better in dogs   (b) dogs bred for P/O alone: Olf changes too
           (c) a guard breed: P/O up, Olf unchanged   (d) two breeds, different tasks, both strongly integrated
    27d  A (a) the extra-pair male gains the most   (b) helping fades when mothers mate outside the pair
           (c) extra-pair mating pays only with a poor mate   (d) helping fades when helpers add little
         B (a) Clade I smaller leaves than the root   (b) Clade II larger   (c) average leaf rising   (d) leaf and seed line up

Codes: 27a v3 (10 bits), 27b v3 (5), 27c v4 (15), 27d v3 (8).

### Measured, draft 3 (27b-d; also in each page's header comments)

- 27b ancestor: picks scored against all eight species on the same 200 histories (typical miss no more than .05 cm
  above theirs). All eight, or one species per lineage, hit 3 of 3; the horseshoe crab alone, spiders alone, all but the
  horseshoe crab miss.
- 27b mammal colour: fewest changes over either ancestor = 1 (a bright ancestor, one loss on the mammal stem).
- 27c alligators: every target read off the settings (no chance in the verdict); the start (both 55 µm, no change in
  salt) misses all four.
- 27c salamanders: fitness of salamanders with a working pathway over a broken one, last 100 generations: every year
  wet .98-1.00 at every breaking rate; 97% wet .98-1.41; 90% wet 1.0-3.6; half wet 7-20. Bar .97-1.03 (at least 20
  generations with broken pathways to measure).
- 27c island I: (a) and (b) are picks (gar + zebrafish; gar + mouse); (c+d) 1 change from a driving ancestor.
- 27c dogs: Fr-Sig correlation .3 at a common share of .4, .7 at .9 (bars <= .5 wolves, >= .6 dogs). Two breeds (P/O,
  Te), five generations, half kept: from dogs both .59-.69, from wolves .23-.32 (bar .5).
- 27d whose chicks: the female's chicks stay 3; the social mate loses what extra-pair males gain (3 x share).
- 27d mate quality: chick survival .5 + k(father's quality - .5); poor mate .2, good .9, extra-pair males .9; 1,000
  females a point. Gain from 0 to 80% extra-pair: poor mate 1.68k, good mate 0 (sd about .04). Bars: poor +.3, good
  within .15: k .4 hits, k .1 and 0 miss.
- 27d helping: at 40% extra-pair, helpers adding 0-2 chicks: helping ends .00-.06 (bar .15); adding 3: .01-.34. With
  helpers adding 3: 60% extra-pair .00-.16, 80% .00-.12. (b) opens at 0% extra-pair, (d) at 4 chicks a helper.
- 27d leaf/seed: Clade I's leaf area vs. the root, averaged over the clades that have one: larger leaves alone -1.6 to
  -2.2 cm² (90-110 clades), both traits -.5 to -1.5, leaves 0: +-3 over only 11-21 clades. Clade II: +7.7 (leaves alone),
  +4.0-5.3 (both), -.7-+.4 (leaves 0). Bars: Clade I <= -1 cm² over 40+ clades; Clade II +2; average +2; r .09.

### For JM's review (draft 3)

1. **Targets state the answer** (goal 4), e.g. "(d) F_ST between towns falls". If a part should leave the direction
   unsaid, the card text is one line to change.
2. **Parts whose target is a pick or a single click** (27b (b-d), 27c island (a, b)): the knower clicks it at once;
   the learner tries and sees. These have no simulation behind them beyond the tree.
3. **27c salamander (d)** ("& why?") is a target on its own: iodine still works with no dry years. It shares settings
   with (c); the point is the "no dry years" rule line.
4. **27d (c) mate quality** is a new model (not in draft 1): extra-pair males are the best around (quality .9), so a
   well-mated female gains nothing. The key's "social mate genetic quality" is the variable the plot separates.
5. **27d (a)** is bookkeeping, not a simulation of evolution: the bars show who gains and loses chicks.
6. **27a extra credit** still shows no key (the keys print none).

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

## 2026-12-10 — sloth sliders → path diagram (JM)

JM: "edit the sloth sliders to be a DAG with a sloth's algae having an incoming arrow from mother & an inversely scaled
arrow for environment, so increasing one arrow decreases the other. Then sloth's color is controlled by algae + other
factors then sloth's predation risk is color + other factors."

- Diagram (paths.js, lesson 23's colours): mother's algae → baby's algae (blue, `C_v`) and canopy → baby's algae
  (blue, hidden `C_env` = 4 − `C_v`, so they move together, one up and the other down); baby's algae → colour and other factors →
  colour (grey, fixed); colour → predation risk (red, hidden `C_risk` = −`C_eagle`) and other factors → risk (grey).
  review.js's own range inputs stay, hidden; the diagram writes through them.
- Mother's share now .1/.3/.5/.7/.9 (was 0/.25/.5/.75/.9), so neither linked arrow is ever zero; start .1.
- Model: colour is now separate from algae: colour = algae + sd .03 noise, not passed on. The algae keep their .04
  transmission noise, passed on with the algae. A first try that moved all the noise into colour left almost no heritable
  variation (sd ≈ .03 at v .9) and (b) failed 0/3.
- Bars unchanged, rechecked: v .9 with eagles 4 or 8 hits 3/3. Misses: v .1 with eagles 8, v .5 with eagles 8, v .9 with
  no eagles. New check: the canopy and eagle arrows write the linked controls.

## 2026-12-10 — JM's pass over tabs 1-3 (draft 4)

JM: extra credit out of tab 1, the tab renamed "Evolutionary Forces"; tab 2's three descriptions replaced with his words; the
chelicerate plot a histogram of estimates (red) with the true value a black dot, "students choose two tips first, then four, then
all and see how the error histogram shrinks"; "Click away..." off the Target box; tab 3's descriptions "shouldn't restate the
question text at all. It should be brief and mechanical"; "update the remaining unreviewed pieces accordingly".

Plan: 27a v4 (8 bits), 27b v4 (A becomes three targets, 7 bits); 27c, 27d text only (versions unchanged). Every description: what the
sliders set, what Go does. Saved progress tied to the version (it was not: after a version change the old hits came back
while the code's bits stayed unwritten, so a returning student's code scored them wrong).

Done, all items. Not looked at in a browser (headless screenshots are blocked); checks only.
- Ancestral Chelicerate, three targets: two species, four species, "(a) The best estimate of the ancestor" (only all eight; the
  key opens on this one). Earlier runs stay as grey outlines so the shrinking shows.
- The estimate is a weighted average (close relatives count for less), so adding a species never makes it worse.
- Model change: widths wander but are drawn back toward the ancestor's (PULL 4). A free wander made four well-spread species as good
  as all eight (typical miss .92 and .93 cm). Now: mites + ticks 1.28-1.32, horseshoe crab + mites 1.12-1.18, four .77-.79,
  all eight .61-.66.
- Progress is saved per version (TABS in review.js holds each page's); the check holds it equal to the page's Score version.

## 2026-12-10 — alligator sliders → path diagram (JM)

JM: "a diagram showing two alleles each which control the response of the phenotype to the presence of salt, so that students are
actually modeling plasticity and seeing it in action".

Plan: two alleles, coastal and inland. Each has an arrow to its population's vein size (size in fresh water) and one landing on the
salt -> vein size arrow (the response). That salt arrow is drawn as thick as its allele makes it, red where salt shrinks the vein,
dashed where the allele gives no response: the plasticity. Go plays the babies' weeks in the tanks. Settings, targets, bits, version unchanged.
The diagram's CSS moves from 27a into review.css (second caller).

Done. Checks pass (27a and 27c bars, structure, layout); not looked at in a browser.

JM, next: "The target panel for 27c alligator is weird--instead of dots, I'd prefer spindle plots for the targets & the simulation results." Done: a
spindle a population a tank (width: how common each size is among its 50 babies; white bar, the median), on the plot and in the four target pictures.

## 2026-12-10 — restaurant sliders → pick the winner (JM)

JM: the restaurant sliders are "pseudo numbers" where "the values literally don't matter to the students. Rather the simulation should show an
array of businesses with faster food, better food, and cheaper food values (pulled from a hidden tradeoff distribution) & the students need to pick
the 'winner' then let them run and see how well they did. Something more directly tied to the actual question and phenomenon".

Plan: no sliders. Ten chains, bars for cheaper, better food, faster (a hidden Dirichlet). (a) pick one; it must win more of 20 replays than any other.
(b) pick two from one start; each must win at least once. A new ten after every run, so nobody picks off the last result. 27a v5.
Prototype (150 candidate decks; liking = sqrt(27 x cheap x food x fast), 3 restaurants each, 3% yearly chance of losing half): on the decks kept
(top two all-rounders, neither best at anything, first ahead of the second, both winning), the best all-rounder wins most of 20 replays .98, both win at least once .98,
the best-food chain wins most 0.

Done. On the page, over 8 deals: the best all-rounder hit (a) 8, the best two hit (b) 8, the best-food chain hit (a) 0. The plot of share against each
trait and the numbers panel are gone (the array shows the traits). Not looked at in a browser.

JM, next: "Let's have the **option** to do it 10 times, but let's only 'force' them to choose once. Let's also have an 'ease of franchise' bar which is a
function of cheapness while the success of a new franchise is a function of all 3." Plan: one target, one pick, one run; any pick counts (the run reports how
it did) and opens both keys, (a) and (b). "Run 10 times" and "New chains" are optional. Ease = sqrt(cheapness): how many franchises a chain tries; each
succeeds with chance sqrt(27 x cheap x food x fast), at most 1. 27a v6, 7 bits.

Done. On the page, 8 deals x 60 runs: the likeliest winner won 257 of 480, the best-food chain 0, and every deal had two or more winners. Not looked at in a browser.
Open for JM: (b) has no target of its own now, an exception to "one target per exam part".
