---
version: 1
slug: "src-app-tabs-journal-tsx"
primary_target: "src/app/(tabs)/journal.tsx"
related_targets: ["src/app/(tabs)/train.tsx","src/app/(tabs)/eat.tsx","src/app/(tabs)/_layout.tsx"]
---

# Body Atlas — Train, Eat and Journal tabs

Scope: three new top-level tabs and the home/tab rework that makes room for them. Train (src/app/(tabs)/train.tsx): a tailored workout plan, with the exercise library behind a segmented switch. Eat (src/app/(tabs)/eat.tsx): today's food log that explains what each food did for the body, with nutrients & foods behind the switch. Journal (src/app/(tabs)/journal.tsx): a month calendar and day pages. Tabs become Anatomy · Train · Home · Eat · Journal; Themes & badges moves to a stack screen reached from home. Visitor mode: Operate. Platform: adaptive, Android first.
Audience and job: people who train, in short one-handed sessions: see today's session, log what they ate, look back at a day.
Owner's asks (2026-11-03): front end and room for the features first, logic later; planner asks goal & experience, days & session time, equipment, focus muscles & areas to avoid; day pictures are the app's own exercise pictures (no camera, no permissions); calendar shows workouts with pictures, names, weights and progression, and the food of each day, separated neatly and easy to read.
Constraints: DESIGN.md world unchanged; seven languages incl. Arabic RTL (new copy English-only until it settles); offline; no new permissions; sample data must be labelled as sample.
Unresolved: real logging, plan generation rules, editing a logged set; translations of the new copy.

## Direction contract

THESIS: The new tabs are the atlas's working volumes: Train is a printed programme of numbered sessions, Eat is a day's ledger annotated against the body, Journal is a bound daybook whose trained days each carry a small plate. Refuses the fitness dashboard: rings, hero metrics, streak flames, gradient cards.

OWN-WORLD: Plate paper, ink, hairline lists at 10px, 8px controls. Train wears crimson, Eat green, Journal sepia bars; inside Journal crimson marks training and green marks food, never mixed. Exercise pictures sit in hairline plate frames; names in Old Standard, numbers in Jost tabular figures, groups under italic captions.

STORY: The person tailors a plan in five questions and sees this week's sessions; logs a meal and reads which parts of the body each food served; opens any day and sees what they lifted, how it moved since last time, and what they ate.

FIRST VIEWPORT: Journal: sepia bar; Month | List switch; month name in serif 24 between 44px arrows; a 7-column grid whose trained days hold that day's lead exercise picture on crimson wash and whose fed days carry a green rule; today ringed in ink; under it the chosen day's page: date headline, a Training block (picture, name, sets as 3 × 8 · 60 kg, change since last time in crimson), then a Food block (calories and macros, meals, what it fed).

SIGNATURE: every logged food names the body areas it served beside it, and the day's "What it fed" key lists each area with its foods and the sentence why; Journal's day cells carry their workout's picture.

FORM: structures taken straight from the plate-index world and the owner's answers; no roll for an extension of an established surface. seed: none (unavailable)

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
