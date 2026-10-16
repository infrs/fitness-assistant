---
version: 1
slug: "src-app-layout-tsx"
primary_target: "src/app/_layout.tsx"
related_targets: ["src/app/index.tsx","src/app/body.tsx"]
---

# Body Atlas — app-wide atlas look

Scope: every screen (home, 3D body, exercises, nutrients and foods, saved, themes). Visitor mode: Operate. Platform: adaptive, Android first; standard native controls stay standard.
Audience and job: people who train and people learning the body, on a phone, finding the right exercise or food from a named part.
Constraints: free and offline; picked parts stay solid accent (black in the default theme) with the x-ray overlay; every theme keeps working; seven languages incl. Arabic RTL.
Unresolved: app.json still names the app "Fitness Assistant".

## Direction contract

THESIS: A working anatomical atlas: every answer starts from a named part, and the part is named on the plate. Refuses the wellness template (white cards, pill chips, gloss, Playfair, centred icon cards).

OWN-WORLD: White plate paper, ink #1A1A18, and the atlas colour code doing jobs: muscle crimson #9E1B32 (exercise), green #1F6B45 (food and organs), sepia #6B4E1F (bones), ink for the body plate. Section header bars and home blocks wear their code colour with white titles. Old Standard TT for titles, part names and italic captions; Jost for controls and numbers. Matte 8 px chips and buttons, 10 px lists, hairline rules, no gloss, no pills.

STORY: The visitor picks a section by its colour, taps a part on the body, sees it named on the plate with a leader line and numbered in the key, then follows it to its exercises or foods.

FIRST VIEWPORT: Home: "Body Atlas" set large in Old Standard, the tagline in italic beneath, then four full-width colour blocks (ink 3D body, crimson exercises, green nutrients and foods, sepia themes) with white titles, description and count; language, saved and about at the top. Body screen: header in the open layer's colour, the plate full-bleed, the icon rail and Layers control top-start, the sheet below as the plate's key.

SIGNATURE: When the camera comes to rest, the picked part is inked onto the plate: a dot on a point of it the camera sees, a hairline leader, its name set clear of the part on the free side. Several picked muscles get numbered markers in a column in that margin, leaders running in to their dots, numbered in the key's order so they match the numbered chips. A part hidden under others gets a hollow ring. Labels hide while the camera moves and fade in at rest (reduce-motion respected).

FORM: Anatomical atlas plate and key, user-pinned; concept-seed was not run. seed: none (user-pinned direction; roll not run)

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
