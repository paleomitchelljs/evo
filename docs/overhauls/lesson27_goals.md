# Final review (27a-d): goals every part is built to

JM's direction, 2026-12-09, gathered from his notes on drafts 1-2 (quoted in `lesson27_overhaul.md`). Draft 3 of every tab
is checked against this list. Where a part falls short of it, the shortfall is listed at the bottom of the overhaul doc.

## What the review is

1. **A conceptual exam, no math.** Students never calculate. Numbers in question text, figures and targets exist only so
   the right answer is unambiguous. Exact figures from an exam need not be reproduced; the direction the key asks about
   must hold.
2. **The exam's own questions and key.** Question text verbatim; the key verbatim, in red. No multiple choice, no
   invented wrong answers. A part whose key prints no answer shows none.

## Targets

3. **One target per exam part.** Each exam part (a), (b), ... has its own target, and its key opens when that target is
   hit. Different parts of one question may use different simulations.
4. **A student who understands the part nails its target at once; one who does not learns the idea by working the
   sliders.** The target states the answer's phenomenon (e.g. "(a) Most common chain, not the best food"), so the
   understanding student knows which lever to pull, and the naive setting misses it.
5. **Short target text**, a few words: "(b) High protein change, high survival difference". The threshold lives only in
   the rule lines under it, which say when the target is hit.
6. **The target toggles of the recent lessons (23, 26):** clickable circles on every card (any target in any order, Next
   target), and a small picture of a hit with a red box on what has to match.

## Plots and words

7. **Every plot has a clear title saying what is plotted** ("Larval fate given ADH allele"), and plain axis labels.
8. **Plots are anchored to the phenomenon** in the question, with no experimental additions that need explaining (not
   "The swap", but the ancestral and modern alleles' larval fate).
9. **No (i) hovers** on panels or sliders. Reading a quantitative plot in the light of the descriptive text is part of
   the work. Each model gets a short description above
   its plots instead: **brief and mechanical** (what the sliders set, what Go does), never restating the question's
   text or its background (JM, 2026-12-10). The target box carries no extra advice once it is hit.
10. **"Numerical values"**, not "The numbers": plain label-and-value lines (or a small table), worded directly.
11. **Slider labels say what they set** in plain words ("cost of better food", "algae passed from mother to baby").

## Carried over (CLAUDE.md, the course)

12. Every number on screen is measured off the simulation; bars are measured before they are set and re-measured by
    `scripts/check_lesson27_numbers.js` (hit by the intended setting, missed by the naive one).
13. One tab = one page = one code; saved progress; the palette unchanged; canvas only.
