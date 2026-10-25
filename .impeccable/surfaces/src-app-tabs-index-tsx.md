---
version: 1
slug: "src-app-tabs-index-tsx"
primary_target: "src/app/(tabs)/index.tsx"
related_targets: ["src/app/(tabs)/_layout.tsx","src/components/home","src/components/ui/TabBar.tsx"]
---

# Body Atlas — home: plate index with five tabs

Scope: the main menu (home, src/app/(tabs)/index.tsx) and the five-tab bar that is now the app's top-level navigation (src/app/(tabs)/_layout.tsx). The owner tried it as a preview and approved it to replace the old home on 2026-10-24. Visitor mode: Operate. Platform: adaptive, Android first.
Audience and job: people who train and people learning the body, choosing where to start (3D body, exercises, nutrients and foods, themes) in one tap, and moving between those parts from anywhere.
Owner's asks: the plate index layout; plates in motion (muscles turning into organs, then the skeleton, then back; gym equipment floating and changing shape; foods and nutrients blending into each other); full descriptions kept, with room; five tabs at the bottom, Anatomy first, the main menu in the middle.
Constraints: atlas world from DESIGN.md unchanged; every theme and seven languages incl. Arabic RTL; reduce motion respected; only native modules Expo Go already carries (react-native-svg was added for the engraved figures); offline.
Unresolved: nothing open; the home tutorial carries over the old steps plus one for the tabs.

## Direction contract

THESIS: The home is an atlas's list of plates: four framed plates you tap, each a living figure of what its chapter holds, and a numbered key underneath carrying the full sentences. Refuses the stacked colour-block menu and the icon-card grid.

OWN-WORLD: Plate paper, ink, hairline frames at 10px; each plate wears its section code colour as a 4px head edge (ink, crimson, green, sepia). Old Standard for names and the italic layer caption; Jost for counts. Figures are matte atlas material: the app's own 3D renders on Plate I, and on Plates II and III engraved drawings (hairline ink outline, a wash of the section colour, ink hatching), each plate in its own code colour's tints only; no gloss, no gradients.

STORY: The visitor sees four plates alive, recognises the body, the gym, the food and the themes at a glance, taps one, and the tab bar keeps every part one tap away afterwards.

FIRST VIEWPORT: Top bar (language, saved, about), "Body Atlas" at 44/50 (DESIGN.md's display size, the same masthead as the rest of the app) over a double rule and the italic line, the italic caption "Plates", a two-by-two grid of portrait plates (figure about 180 tall, numeral and name in one caption row), the key starting below; the five-tab bar pinned at the bottom with Home in the middle, a rail down the start side from 600 wide.

SIGNATURE: Plate I peels its layers like the body screen: a hairline sweeps head to foot revealing organs, then bones, then muscles again, its caption naming the layer. Plate II's equipment floats over a hairline floor and its outline flows from one piece of kit into the next (dumbbell, kettlebell, weight plate, incline bench); Plate III's foods (potato, milk, spinach, pumpkin seeds) melt into their mineral's element tile (K, Ca, Fe, Mg) and out into the next food; Plate IV's top theme card turns over into the next theme, its face the plate index itself. One shared rhythm, UI-thread animation, static under reduce motion.

FORM: Plate index, third of seven on the ordered structure list, dealt by the roll and chosen by the owner. seed:7ac6134e8512b27b

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
