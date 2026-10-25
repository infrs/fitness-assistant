---
name: Body Atlas
description: A working anatomical atlas on a phone; every answer starts from a named part.
colors:
  ink: "#1a1a18"
  muscle-crimson: "#9e1b32"
  atlas-green: "#1f6b45"
  bone-sepia: "#6b4e1f"
  plate-paper: "#ffffff"
  pressed-paper: "#f2f1ec"
  hairline: "#e3e1da"
  graphite-muted: "#5e5d57"
  crimson-wash: "#f6e7ea"
  green-wash: "#e4f0e9"
  viewer-muscle: "#a83a46"
  viewer-muscle-muted: "#c9b9b5"
  viewer-bone: "#efe9de"
  viewer-skin: "#b4bcc4"
  picked-ink: "#121212"
  on-shell: "#ffffff"
typography:
  display:
    fontFamily: "Old Standard TT Bold, Georgia, serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "50px"
  headline:
    fontFamily: "Old Standard TT, Georgia, serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: "39px"
  title:
    fontFamily: "Old Standard TT, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: "30px"
  title-on-shell:
    fontFamily: "Old Standard TT Bold, Georgia, serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: "32px"
  header-bar:
    fontFamily: "Old Standard TT Bold, Georgia, serif"
    fontSize: "20px"
    fontWeight: 700
  plate-title:
    fontFamily: "Old Standard TT Bold, Georgia, serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: "22px"
  part-name:
    fontFamily: "Old Standard TT, Georgia, serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "23px"
  caption:
    fontFamily: "Old Standard TT Italic, Georgia, serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "20px"
  body:
    fontFamily: "Jost, Futura, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "22px"
  label:
    fontFamily: "Jost Medium, Futura, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    letterSpacing: "0.1px"
  meta:
    fontFamily: "Jost SemiBold, Futura, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "18px"
    letterSpacing: "0.2px"
  tab-label:
    fontFamily: "Jost Medium, Futura, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "15px"
rounded:
  inset: "6px"
  control: "8px"
  list: "10px"
  sheet: "16px"
  marker: "10px"
spacing:
  hair: "3px"
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
components:
  chip:
    backgroundColor: "{colors.plate-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  chip-selected:
    backgroundColor: "{colors.muscle-crimson}"
    textColor: "{colors.on-shell}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  chip-pressed:
    backgroundColor: "{colors.pressed-paper}"
  segmented:
    backgroundColor: "{colors.plate-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.control}"
    padding: "2px"
  segmented-selected:
    backgroundColor: "{colors.atlas-green}"
    textColor: "{colors.on-shell}"
    rounded: "{rounded.inset}"
  search-field:
    backgroundColor: "{colors.plate-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "48px"
  tool-button:
    backgroundColor: "{colors.plate-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    size: "44px"
  header-bar:
    backgroundColor: "{colors.muscle-crimson}"
    textColor: "{colors.on-shell}"
    typography: "{typography.header-bar}"
  plate:
    backgroundColor: "{colors.plate-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.plate-title}"
    rounded: "{rounded.list}"
    padding: "9px 12px 11px"
  plate-pressed:
    backgroundColor: "{colors.pressed-paper}"
  plate-key-entry:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-shell}"
    typography: "{typography.body}"
    rounded: "{rounded.list}"
    padding: "18px 20px 16px"
  tab:
    backgroundColor: "{colors.plate-paper}"
    textColor: "{colors.graphite-muted}"
    typography: "{typography.tab-label}"
    height: "64px"
  tab-mark:
    rounded: "{rounded.control}"
    width: "56px"
    height: "32px"
  tab-rail:
    backgroundColor: "{colors.plate-paper}"
    width: "88px"
  list-group:
    backgroundColor: "{colors.plate-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.list}"
    height: "124px"
  plate-label:
    textColor: "{colors.ink}"
    typography: "{typography.part-name}"
    rounded: "3px"
    padding: "2px 6px"
---

# Design System: Body Atlas

## Overview

**Creative North Star: "The Working Atlas Plate"**

The app is a nineteenth-century anatomical atlas put to work on a phone. White plate paper, near-black ink, and a colour code borrowed from atlas page-edge tabs: crimson for muscle and exercise, green for food and organs, sepia for bones, ink for the body plate itself. Every answer starts from a named part, and the part is named on the plate with a dot, a hairline leader and a serif name, or numbered in a margin column that matches the numbered chips in the key below.

Density is that of a reference book, not a wellness feed. Surfaces are matte and flat; structure comes from hairline rules, 1px borders and solid colour fields, never from gloss or gradients. Type does the atmosphere: Old Standard TT, the "modern" serif of late-Victorian science books, names screens, parts, foods and exercises and sets italic captions where other apps put small-caps labels; Jost, a geometric sans, carries controls, numbers and running text. The build explicitly refuses the wellness template it replaced: white floating cards, pill chips, gloss, Playfair, centred icon cards.

The home is an atlas's list of plates: four framed plates, each a moving figure of what its part of the app holds (rendered from the 3D body, or drawn like an engraving), and a numbered key below carrying the full sentences. Five tabs (Anatomy, Exercises, Home in the middle, Foods, Themes) keep every part one tap away, along the bottom on a phone and down the start side on a tablet.

The default "Light" palette is the atlas. The twelve unlockable themes predate this world and keep their own palettes, but they all inherit its structure: section-coloured header bars, plate edges and open tabs (via a contrast-darkening rule), the type pairing, the 8/10px corner language and the plate labels.

**Key Characteristics:**
- White plate paper and ink, with colour reserved for the section code.
- Section colour as solid header bars with white serif titles; on home, as 4px plate head edges; in the tabs, as the open tab's icon, label and 12% tint.
- Parts named on the 3D plate with leader lines; several picks numbered in a margin column matching numbered chips.
- Old Standard TT for names and italic captions; Jost for controls and numbers.
- Matte 8px controls, 10px lists and plates, hairline rules; no pills, no gloss.
- Home figures drawn like engravings (hairline ink outline, section wash, ink hatching) or rendered from the 3D body, changing in one slow shared rhythm.

## Colors

An ink-on-paper base with four code colours, each owning one part of the app and appearing as a solid field, an edge or an ink rather than a decorative tint.

### Primary
- **Muscle Crimson** (`muscle-crimson`): the exercise side. Exercise header bars, Plate II's head edge and its engraved kit, the Exercises tab when open, selected chips and segmented highlights on exercise screens, the first stat line on area cards ("129 exercises"), and the Muscles layer's header and markers on the body screen.

### Secondary
- **Atlas Green** (`atlas-green`): the food side and the organs layer. Nutrient and food header bars, Plate III's head edge, its engraved foods and solid element tiles, the Foods tab when open, daily-value bars, percentage figures, the segmented highlight on food screens.

### Tertiary
- **Bone Sepia** (`bone-sepia`): the bones layer and the Themes & badges section. Its header bar, Plate IV's head edge and the Themes tab when open.

### Neutral
- **Plate Ink** (`ink`): all text, the Body Anatomy header and Plate I's head edge, the masthead's double rule, count badges, the Anatomy and Home tabs when open. Never pure black.
- **Plate Paper** (`plate-paper`): screen background, the tab bar, and every control, plate and list surface; the default theme has no grey page behind white cards.
- **Pressed Paper** (`pressed-paper`): the pressed state of paper controls, plate caption rows and tabs, and the empty track of daily-value bars.
- **Hairline** (`hairline`): 1px control and plate borders, list rules, the line between tabs and screen.
- **Graphite** (`graphite-muted`): secondary text, captions, placeholder text, search and info icons, plate numerals, closed tabs.
- **Crimson Wash / Green Wash** (`crimson-wash`, `green-wash`): quiet section-tinted panels such as a food's serving summary, and the fill inside the engraved figures on Plates II and III. Used sparingly.
- **On Shell** (`on-shell`): white text and icons on any section field, in every theme.

### The 3D plate
- **Plate muscle** (`viewer-muscle`), **muted muscle** (`viewer-muscle-muted`), **bone** (`viewer-bone`), **skin** (`viewer-skin`) on plate paper; these are the rendered body's materials, also baked into the area rasters (crimson part on a grey-bone body, white ground) and the layer renders on home's Plate I.
- **Picked Ink** (`picked-ink`): what is picked on the body. Solid, near-black, with the x-ray overlay. In other themes the selection is blue (`#1f6fff` on light, `#3d8bff` on dark) and pink in Sakura.

### Named Rules
**The Page-Edge Tab Rule.** Every screen but home has a header bar in its section's code colour, with white bold-serif title and white icons. The home plates wear the same colours as 4px head edges in the same order (ink, crimson, green, sepia), and the open tab is marked in its section's colour. A new screen belongs to one section and takes that section's bar.

**The Readable Shell Rule.** A section colour carrying white text is never used raw: it is darkened in 12% steps toward black until white reads at 4.5:1 (`readableOnWhite` / `shellColor`). The body section uses the page's ink, or graphite `#2b2f35` in dark themes. This is what lets every theme wear section bars. Section colour used as text or ink on paper (stats, key arrows, open tabs, engraved lines) takes the same darkening in light themes and the shell colour in dark ones.

**The Inked Part Rule.** A part picked on the 3D body is solid accent (ink black in the default theme) with the x-ray overlay. This is a binding user decision; do not restyle it as a glow, outline, or section colour.

## Typography

**Display Font:** Old Standard TT (regular, italic, bold), with Georgia as the web fallback
**Body Font:** Jost (400, 500, 600, 700), Futura-like geometric sans
**Arabic stand-ins:** Noto Naskh Arabic 600/700 for Old Standard; IBM Plex Sans Arabic at matching weights for Jost (line heights scaled x1.3 and x1.08)
**Japanese stand-in:** the platform sans; Old Standard maps to its bold, italic to its regular

**Character:** A late-nineteenth-century scientific serif against a clean geometric sans: the serif names things, the sans operates things.

### Hierarchy
- **Display** (Old Standard bold, 44/50): the "Body Atlas" masthead on home only, over a full-width title-page double rule in ink (2px over 1px, 5px overall, 10px above and 14px below).
- **Headline** (Old Standard regular, 32/39 to 34/41): the name of a single food, exercise or nutrient at the top of its page.
- **Title** (Old Standard regular, 22/28 to 25/30): section headings ("Macronutrients", "Vitamins"), area and muscle names on area cards (30/36 on the hero card).
- **Title on shell** (Old Standard bold, 26/32): titles on solid section fields; the bold is used on colour because the regular's hairlines thin out there. Header bar titles are the same bold at 20.
- **Plate title** (Old Standard bold, 18/22): a home plate's printed name, after its italic graphite numeral (I to IV, 15/22). Key entries set the same bold at 24/30 in white on their section colour, after the numeral ringed at 14.
- **Part name** (Old Standard regular, 17/22 to 18/23): names of parts, foods and exercises in lists; plate labels at 15/19.
- **Caption** (Old Standard italic, 15/20, graphite): what a list or control group is, set like the legend under a plate ("Plates", "Key to the plates"). The peel control's "Layers" title is the same italic at 13/15, as is the layer name at the foot of Plate I (13/17); the home tagline at 19/26.
- **Body** (Jost 400, 15/22): descriptions and running text; inputs and key descriptions at 16 (16/25 in the key).
- **Label** (Jost 500-600, 13-14): chip, button and segmented labels.
- **Meta** (Jost 600, 13/18, +0.2 tracking): counts and stats ("1254 exercises · 17 muscle groups").
- **Tab label** (Jost 12/15): 500 when closed, 600 when open.

### Named Rules
**The Names-In-Serif Rule.** Anything that is a thing in the world (a part, a food, an exercise, a nutrient, a screen, a plate) is set in Old Standard. Anything you press or count is Jost.

**The Italic Legend Rule.** Labels that describe a group are italic serif captions in graphite, in sentence case. There are no uppercase tracked small labels in this system.

**The One Family Per Weight Rule.** Weight is chosen by font family (`bodyFont(weight)`), never by synthesizing `fontWeight` on one family, which fakes bold on Android.

## Layout

Single column, phone first. Home content is padded 20px at the sides (12px at the top) and capped at 680px wide, centred on tablets rather than stretched; its masthead, plates and key sit 28px apart, each group an italic caption 10px above its content. The plates run two by two with 12px gutters, each half its row; a plate's figure is 1.06 times the plate's width tall, at most 300px. List screens pad 16px at the sides; the search bar sits 12px from the header with a 48px field. List groups butt together into one bordered group with hairline rules between rows.

Top-level navigation is five tabs: Anatomy, Exercises, Home in the middle, Foods, Themes. Under 600px wide they are a bar along the bottom (each tab at least 64px tall, the bar above the safe-area inset); from 600px they become an 88px rail down the start side (the right in Arabic), and the home measures its plates from the width the rail leaves. Detail screens (an exercise, a food, a nutrient, saved, collection) stack above the tabs with their section's bar; back from any tab returns to Home first. The 3D body puts the tabs away, with its header, while it shows only the body.

The body screen is full-bleed: the plate fills the viewport under the header, the icon rail and Layers control sit top-start (12px inset, 44px down below the hint line), view tools top-end and bottom-end, undo/redo bottom-start, part tools centred in the lane between, and a bottom sheet below acts as the plate's key. Plate labels keep 16px from the edge, sit on the free side away from the layer buttons, and stack numbered markers in a margin column 26px apart. Arabic mirrors everything via start/end; labels and markers mirror with it.

Rhythm runs on 3 / 6 / 8 / 12 / 16 / 20px. Touch targets are 44px for tool buttons and top buttons.

## Elevation & Depth

Flat by default. Resting surfaces on the page (chips, controls, lists, plates, the plate key, the tab bar, header bars) carry no shadow; header shadows are explicitly off. Separation comes from 1px hairline borders and solid colour fields. Shadows appear only on things that float above the plate or page. The theme cards in Plate IV's deck are flat too: their depth is their tilt and the hairline edges, not a shadow.

### Shadow Vocabulary
- **Sheet lift** (`0 -6px 24px rgba(0,0,0,0.08)`): the body screen's bottom sheet.
- **Popover** (`0 6px 20px rgba(0,0,0,0.12)`): the facing picker on the body.
- **Side panel** (`±12px 0 40px rgba(0,0,0,0.12)`): the credits side panel.
- **Menu** (`0 12px 40px rgba(0,0,0,0.18)`): the language menu.

### Named Rules
**The Matte Page Rule.** Nothing that sits on the page has a shadow, gradient or gloss. Only floating overlays cast a soft, diffuse, neutral shadow. (The one gradient in the app is a paper-to-paper fade that truncates a collapsed food list; it is a content mask, not a surface treatment.)

**The Halo Rule.** Ink drawn over the 3D plate (leaders, rings, the sweep line on home's Plate I) sits on a wider paper-coloured halo, like map lettering, so it reads over an inked-in part.

## Shapes

Small, matte, rectangular corners. Controls (chips, buttons, search field, segmented track, tool buttons, the rail, top buttons, supporter badge, the open tab's mark) are 8px; their inner pieces (segment highlight, rail items) step down to 5-6px so corners nest 3px in. Lists, area cards, home plates and the plate key are 10px. The plate flag and the theme cards in Plate IV's deck are 6px. The body sheet's top corners are 16px. Round shapes are reserved for markers: 20px numbered circles, 8px dots (7px for the layer dot on Plate I), 12px hollow rings, 18px count badges. Borders are 1px hairlines; an "active" outline is 2px in the section colour.

**The No-Pill Rule.** No control is a pill. Full rounding belongs only to markers and counts, which are circles because they are points on a plate.

## Components

### Buttons
- **Tool buttons:** 44px square, 8px corners, 1px hairline border on paper, ink icon. Pressed: pressed paper.
- **Part tools** (Isolate, Hide): 40px tall, 14px side padding, icon plus Jost 600/14 label, same paper and hairline.
- **Primary action** ("Show exercises"): solid section colour with white Jost label, 8px corners.
- **Text actions** ("Deselect all", "Use your needs", "About, sources & credits"): Jost in the section colour or graphite, no box.

### Chips
- **Style:** 8px corners, 1px hairline on paper, Jost 500/14 ink label, 8 x 12px padding; optional 16px icon.
- **Selected:** filled with the section colour, white label. **Active** (group whose details show): 2px outline and label in the section colour.
- **Numbered:** a 20px circle before the label holds the same number as the part's marker on the plate (white on accent when selected, accent on white otherwise).
- Toggle chips switch optimistically and update the screen in a transition.

### Segmented control
Outlined 8px track with 2px padding and 3px gaps; the highlight (section colour, 6px corners) slides 220ms ease-out-cubic on the UI thread, carrying a second copy of the labels in white so text inverts as it passes. The screen updates 120ms after the tap.

### Cards / Containers
- **List groups / area cards:** paper, 1px hairline, 10px outer corners, rows joined with hairline rules; serif name left, a rendered body raster filling the right 58% (area in crimson on grey-bone body), crimson first stat, graphite second.
- **Tinted summary panels:** section wash fill, 10px corners, no border.

### Plate index (home)
- **Plate:** paper, 1px hairline frame, 10px corners, clipped. A 4px head edge in the section's shell colour runs across the top; the figure sits centred below on the plate's paper; then the caption row under a hairline rule: italic graphite numeral and the bold serif name, 8px apart, 9/12/11px padding. Pressed: the caption row turns pressed paper while the figure keeps moving.
- **Flag:** something waiting inside a plate ("Free card ready") sits 12px down in its top-end corner: 1px border, gift icon and Jost 700/11 label in the section ink on paper, 6px corners; the figure moves down 22px to clear it. The key entry repeats it after the stat.
- **Key to the plates:** one solid block per plate in its section's readable shell colour (ink, crimson, green, sepia), 10px corners, 18/20/16px padding, 12px between rows and 14px between blocks, all text in on-shell white: the plate's numeral (bold serif 14) in a 34px ring with a 1.5px border, like a numbered marker on a plate's key, beside the bold serif title (24/30); the full Jost description (16/25, 92%); the flag, when there is one, as a 1px-bordered 6px chip; and, over a hairline at 35%, the stat line in meta type and a forward arrow (18px, mirrored in RTL). Pressed: 88% opacity.

### Plate figures and their motion (signature)
- **Plate I, the body's layers:** the upper body rendered from the 3D model as muscles, organs and bones. Each change sweeps the next layer in from head to hips under a horizontal ink hairline on a 3px paper band; the line shows only while it moves. A 13/17 italic layer name with a 7px dot in that layer's colour sits on paper at the foot and swaps as the sweep lands.
- **Plates II and III, engravings:** drawn on a 100 x 100 grid as closed outlines filled with the section wash and edged in a section-ink hairline (1.2pt at any size), with hatching and inner lines at 85% of that width. Every drawing has up to four outlines of 56 points, so the outline morphs point to point into the next drawing. Hatching shows only while a drawing holds: it fades out over the first 15% of a change and back in over the last 15%, so it never hangs off a moving outline. Plate II's kit (dumbbell, kettlebell, weight plate, incline bench), Plate III's foods and tiles, and Plate IV's deck all float (Floating.tsx): they bob 3.5% of their size about once every two pictures and sway 3 degrees, both coming full circle once per loop. Nothing is drawn under them. Plate III's foods (spinach first, then milk, potato, pumpkin seeds) each melt into a solid green element tile with 7-unit corners (Fe, Ca, K, Mg); the tile's bold serif symbol and atomic number appear only as it settles.
- **Plate IV, the theme card deck:** three phone-shaped cards (width 0.62 of height, 6px corners, hairline edges). The two under cards are the next two themes' papers, turned -9 and +7 degrees, 14px either side. The top card turns edge-on about its vertical axis, takes the next theme there and turns back face up; its face is a miniature plate index in that theme's colours (masthead bar, rule, four 2px-cornered plates two by two with their head edges, the exercise and food plates in their washes). Under the deck the theme's name, in the 13/17 italic caption with a dot in its exercise colour, swaps as the card goes edge-on. It goes round every theme with a palette.
- **Rhythm:** one clock per plate, on the UI thread. Each picture holds for a 3200ms step whose last 900ms is the change, eased cubic in-out; the plates start 800ms apart, so changes run across the grid in a wave. Clocks run only while home is in view and restart from the first picture on return. Under reduce motion every plate holds its first picture.

### Inputs / Fields
- **Search:** 48px tall, 8px corners, 1px hairline on paper, 18px graphite search icon, Jost 16 input, clear button when filled. No focus ring; the box already marks where you type.

### Navigation
- **Header bars:** native stack header, background in the section's readable shell colour, white bold serif 20px title, white back and action icons, no shadow. The body screen's bar takes the open layer's colour. Home has none.
- **Tab bar / rail:** paper, parted from the screen by a hairline (top edge on the bar, end edge on the rail). Each tab is a 22px Ionicons icon over its label: the outline icon in graphite when closed, the filled icon when open. The open tab's icon sits on a matte 56 x 32px mark with 8px corners, filled with a 12% tint of its section colour, and its icon and label take that colour (ink for Anatomy and Home, crimson, green, sepia). Pressed: the mark turns pressed paper. The rail stacks the same tabs 14px apart, starting 16px below the safe area.
- **Home top bar:** the supporter badge at the start when earned; at the end a language button (icon and language name, Jost 600/14, 44px tall) and 44px icon buttons for saved (with an 18px ink count badge) and about, all paper with hairline borders and 8px corners.
- **Layer rail (body):** a 52px column holding icon-only layer buttons (muscles, organs, bones); the open layer is filled in its colour. Icon-only is a binding user decision. Below it, the peel control titled "Layers" in italic caption.

### Plate labels (signature)
When the camera rests, the picked part is inked onto the plate: an 8px dot in the layer colour with a paper rim on a visible point, a 1px ink leader over a 3px paper halo, and its name in Old Standard 15/19 on a 90%-paper backing, placed beside the part on the free side, else above or below, and only then on the rail side. Several picks get 20px numbered markers in a margin column, ordered top to bottom, leaders running to their dots; numbers match the chips in the key, and the part just picked has its marker filled. A part hidden under others gets a hollow 12px ring and a dashed leader (4 on, 3 off). Labels hide while the camera moves and fade in over 220ms.

### Supporter badge
Fixed gold `#d4a017` or diamond `#2fa8de` in every theme: 1px border in the badge colour over a 12% tint, 8px corners, icon plus Jost 700/13 label.

## Do's and Don'ts

### Do:
- **Do** give every non-home screen the header bar of its section, coloured through `shellColor` so white text reads at 4.5:1 in every theme.
- **Do** set names of parts, foods, exercises, plates and screens in Old Standard, and controls, numbers and descriptions in Jost.
- **Do** label groups with italic serif captions in graphite (15/20).
- **Do** keep controls at 8px corners and lists and plates at 10px, with 1px hairline borders on plate paper.
- **Do** name parts on the plate with a dot, a haloed hairline leader and a serif label, and number multiple picks in the margin to match their chips.
- **Do** keep picked parts solid accent (ink black in the default theme) with the x-ray overlay.
- **Do** keep the layer buttons icon-only.
- **Do** write start/end rather than left/right so Arabic mirrors.
- **Do** mark the open tab with its filled Ionicons icon on a matte 8px mark in a 12% tint of its section colour; closed tabs are outline icons in graphite.
- **Do** keep each home figure in its own section's colours (wash, ink, solid tile) or the app's own 3D renders, changing on the shared 3200 / 900 / 800ms rhythm and holding still under reduce motion.

### Don't:
- **Don't** use pill-shaped chips or buttons; full rounding is for markers and counts only.
- **Don't** put shadows, gradients or gloss on anything that sits on the page; only floating overlays cast soft shadows.
- **Don't** use Playfair or any other display face in place of Old Standard TT.
- **Don't** set uppercase tracked small labels; captions are italic serif.
- **Don't** put white text on a raw section accent; darken it through `readableOnWhite`.
- **Don't** use section colours as decoration outside their section's job.
- **Don't** mix another icon set or text glyphs into the tab bar or the home; they use Ionicons only.
- **Don't** let hatching or labels hang over a moving outline; they show only while a drawing holds.
