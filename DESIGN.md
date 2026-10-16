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
  contents-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-shell}"
    typography: "{typography.title-on-shell}"
    rounded: "{rounded.list}"
    padding: "16px 18px 14px"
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

The default "Light" palette is the atlas. The twelve unlockable themes predate this world and keep their own palettes, but they all inherit its structure: section-coloured header bars and home blocks (via a contrast-darkening rule), the type pairing, the 8/10px corner language and the plate labels.

**Key Characteristics:**
- White plate paper and ink, with colour reserved for the section code.
- Section colour as solid fields with white serif titles: header bars and home contents blocks.
- Parts named on the 3D plate with leader lines; several picks numbered in a margin column matching numbered chips.
- Old Standard TT for names and italic captions; Jost for controls and numbers.
- Matte 8px controls, 10px lists, hairline rules; no pills, no gloss.

## Colors

An ink-on-paper base with four code colours, each owning one part of the app and appearing as a solid field rather than a tint.

### Primary
- **Muscle Crimson** (`muscle-crimson`): the exercise side. Exercise header bars, the Exercises contents block, selected chips and segmented highlights on exercise screens, the first stat line on area cards ("129 exercises"), and the Muscles layer's header and markers on the body screen.

### Secondary
- **Atlas Green** (`atlas-green`): the food side and the organs layer. Nutrient and food header bars, the Nutrients & Foods block, daily-value bars, percentage figures, the segmented highlight on food screens.

### Tertiary
- **Bone Sepia** (`bone-sepia`): the bones layer and the Themes & badges section. Its header bar and contents block.

### Neutral
- **Plate Ink** (`ink`): all text, the Body Anatomy block and header, the masthead rule, count badges. Never pure black.
- **Plate Paper** (`plate-paper`): screen background and every control and list surface; the default theme has no grey page behind white cards.
- **Pressed Paper** (`pressed-paper`): the pressed state of paper controls and the empty track of daily-value bars.
- **Hairline** (`hairline`): 1px control borders and list rules.
- **Graphite** (`graphite-muted`): secondary text, captions, placeholder text, search and info icons.
- **Crimson Wash / Green Wash** (`crimson-wash`, `green-wash`): quiet section-tinted panels such as a food's serving summary. Used sparingly.
- **On Shell** (`on-shell`): white text and icons on any section field, in every theme.

### The 3D plate
- **Plate muscle** (`viewer-muscle`), **muted muscle** (`viewer-muscle-muted`), **bone** (`viewer-bone`), **skin** (`viewer-skin`) on plate paper; these are the rendered body's materials, also baked into the area rasters (crimson part on a grey-bone body, white ground).
- **Picked Ink** (`picked-ink`): what is picked on the body. Solid, near-black, with the x-ray overlay. In other themes the selection is blue (`#1f6fff` on light, `#3d8bff` on dark) and pink in Sakura.

### Named Rules
**The Page-Edge Tab Rule.** Every screen but home has a header bar in its section's code colour, with white bold-serif title and white icons. The home contents blocks wear the same colours in the same order (ink, crimson, green, sepia). A new screen belongs to one section and takes that section's bar.

**The Readable Shell Rule.** A section colour carrying white text is never used raw: it is darkened in 12% steps toward black until white reads at 4.5:1 (`readableOnWhite` / `shellColor`). The body section uses the page's ink, or graphite `#2b2f35` in dark themes. This is what lets every theme wear section bars.

**The Inked Part Rule.** A part picked on the 3D body is solid accent (ink black in the default theme) with the x-ray overlay. This is a binding user decision; do not restyle it as a glow, outline, or section colour.

## Typography

**Display Font:** Old Standard TT (regular, italic, bold), with Georgia as the web fallback
**Body Font:** Jost (400, 500, 600, 700), Futura-like geometric sans
**Arabic stand-ins:** Noto Naskh Arabic 600/700 for Old Standard; IBM Plex Sans Arabic at matching weights for Jost (line heights scaled x1.3 and x1.08)
**Japanese stand-in:** the platform sans; Old Standard maps to its bold, italic to its regular

**Character:** A late-nineteenth-century scientific serif against a clean geometric sans: the serif names things, the sans operates things.

### Hierarchy
- **Display** (Old Standard bold, 44/50): the "Body Atlas" masthead only, over a 56 x 2px ink rule.
- **Headline** (Old Standard regular, 32/39 to 34/41): the name of a single food, exercise or nutrient at the top of its page.
- **Title** (Old Standard regular, 22/28 to 25/30): section headings ("Macronutrients", "Vitamins"), area and muscle names on area cards (30/36 on the hero card).
- **Title on shell** (Old Standard bold, 26/32): titles on solid section fields; the bold is used on colour because the regular's hairlines thin out there. Header bar titles are the same bold at 20.
- **Part name** (Old Standard regular, 17/22 to 18/23): names of parts, foods and exercises in lists; plate labels at 15/19.
- **Caption** (Old Standard italic, 15/20, graphite): what a list or control group is, set like the legend under a plate. The peel control's "Layers" title is the same italic at 13/15; the home tagline at 20/27.
- **Body** (Jost 400, 15/22): descriptions and running text; inputs at 16.
- **Label** (Jost 500-600, 13-14): chip, button and segmented labels.
- **Meta** (Jost 600, 13/18, +0.2 tracking): counts and stats ("1254 exercises · 17 muscle groups").

### Named Rules
**The Names-In-Serif Rule.** Anything that is a thing in the world (a part, a food, an exercise, a nutrient, a screen) is set in Old Standard. Anything you press or count is Jost.

**The Italic Legend Rule.** Labels that describe a group are italic serif captions in graphite, in sentence case. There are no uppercase tracked small labels in this system.

**The One Family Per Weight Rule.** Weight is chosen by font family (`bodyFont(weight)`), never by synthesizing `fontWeight` on one family, which fakes bold on Android.

## Layout

Single column, phone first. Home content is padded 20px with 20px gaps and capped at 680px wide, centred on tablets rather than stretched. List screens pad 16px at the sides; the search bar sits 12px from the header with a 48px field. Contents blocks stack with 10px gaps; list groups butt together into one bordered group with hairline rules between rows.

The body screen is full-bleed: the plate fills the viewport under the header, the icon rail and Layers control sit top-start (12px inset, 44px down below the hint line), view tools top-end and bottom-end, undo/redo bottom-start, part tools centred in the lane between, and a bottom sheet below acts as the plate's key. Plate labels keep 16px from the edge, sit on the free side away from the layer buttons, and stack numbered markers in a margin column 26px apart. Arabic mirrors everything via start/end; labels and markers mirror with it.

Rhythm runs on 3 / 6 / 8 / 12 / 16 / 20px. Touch targets are 44px for tool buttons and top buttons.

## Elevation & Depth

Flat by default. Resting surfaces on the page (chips, controls, lists, contents blocks, header bars) carry no shadow; header shadows are explicitly off. Separation comes from 1px hairline borders and solid colour fields. Shadows appear only on things that float above the plate or page.

### Shadow Vocabulary
- **Sheet lift** (`0 -6px 24px rgba(0,0,0,0.08)`): the body screen's bottom sheet.
- **Popover** (`0 6px 20px rgba(0,0,0,0.12)`): the facing picker on the body.
- **Side panel** (`±12px 0 40px rgba(0,0,0,0.12)`): the credits side panel.
- **Menu** (`0 12px 40px rgba(0,0,0,0.18)`): the language menu.

### Named Rules
**The Matte Page Rule.** Nothing that sits on the page has a shadow, gradient or gloss. Only floating overlays cast a soft, diffuse, neutral shadow. (The one gradient in the app is a paper-to-paper fade that truncates a collapsed food list; it is a content mask, not a surface treatment.)

**The Halo Rule.** Ink drawn over the 3D plate (leaders, rings) sits on a wider paper-coloured halo, like map lettering, so it reads over an inked-in part.

## Shapes

Small, matte, rectangular corners. Controls (chips, buttons, search field, segmented track, tool buttons, the rail, top buttons, supporter badge) are 8px; their inner pieces (segment highlight, rail items) step down to 5-6px so corners nest 3px in. Lists, area cards and contents blocks are 10px. The body sheet's top corners are 16px. Round shapes are reserved for markers: 20px numbered circles, 8px dots, 12px hollow rings, 18px count badges. Borders are 1px hairlines; an "active" outline is 2px in the section colour.

**The No-Pill Rule.** No control is a pill. Full rounding belongs only to markers and counts, which are circles because they are points on a plate.

## Components

### Buttons
- **Tool buttons:** 44px square, 8px corners, 1px hairline border on paper, ink icon. Pressed: pressed paper.
- **Part tools** (Isolate, Hide): 40px tall, 14px side padding, icon plus Jost 600/14 label, same paper and hairline.
- **Primary action** ("Show exercises"): solid section colour with white Jost label, 8px corners.
- **Text actions** ("Deselect all", "Use your needs"): Jost 600 in the section colour, no box.

### Chips
- **Style:** 8px corners, 1px hairline on paper, Jost 500/14 ink label, 8 x 12px padding; optional 16px icon.
- **Selected:** filled with the section colour, white label. **Active** (group whose details show): 2px outline and label in the section colour.
- **Numbered:** a 20px circle before the label holds the same number as the part's marker on the plate (white on accent when selected, accent on white otherwise).
- Toggle chips switch optimistically and update the screen in a transition.

### Segmented control
Outlined 8px track with 2px padding and 3px gaps; the highlight (section colour, 6px corners) slides 220ms ease-out-cubic on the UI thread, carrying a second copy of the labels in white so text inverts as it passes. The screen updates 120ms after the tap.

### Cards / Containers
- **Contents blocks (home):** full-width solid section field, 10px corners, 16/18/14px padding; bold serif title, Jost description at 88% opacity, a hairline (white 35%) above the stat line and a forward arrow. Pressed: 88% opacity.
- **List groups / area cards:** paper, 1px hairline, 10px outer corners, rows joined with hairline rules; serif name left, a rendered body raster filling the right 58% (area in crimson on grey-bone body), crimson first stat, graphite second.
- **Tinted summary panels:** section wash fill, 10px corners, no border.

### Inputs / Fields
- **Search:** 48px tall, 8px corners, 1px hairline on paper, 18px graphite search icon, Jost 16 input, clear button when filled. No focus ring; the box already marks where you type.

### Navigation
- **Header bars:** native stack header, background in the section's readable shell colour, white bold serif 20px title, white back and action icons, no shadow. The body screen's bar takes the open layer's colour.
- **Home top bar:** language button (icon + name) and 44px icon buttons for saved (with ink count badge) and about, all paper with hairline borders.
- **Layer rail (body):** a 52px column holding icon-only layer buttons (muscles, organs, bones); the open layer is filled in its colour. Icon-only is a binding user decision. Below it, the peel control titled "Layers" in italic caption.

### Plate labels (signature)
When the camera rests, the picked part is inked onto the plate: an 8px dot in the layer colour with a paper rim on a visible point, a 1px ink leader over a 3px paper halo, and its name in Old Standard 15/19 on a 90%-paper backing, placed beside the part on the free side, else above or below, and only then on the rail side. Several picks get 20px numbered markers in a margin column, ordered top to bottom, leaders running to their dots; numbers match the chips in the key, and the part just picked has its marker filled. A part hidden under others gets a hollow 12px ring and a dashed leader (4 on, 3 off). Labels hide while the camera moves and fade in over 220ms.

### Supporter badge
Fixed gold `#d4a017` or diamond `#2fa8de` in every theme: 1px border in the badge colour over a 12% tint, 8px corners, icon plus Jost 700/13 label.

## Do's and Don'ts

### Do:
- **Do** give every non-home screen the header bar of its section, coloured through `shellColor` so white text reads at 4.5:1 in every theme.
- **Do** set names of parts, foods, exercises and screens in Old Standard, and controls, numbers and descriptions in Jost.
- **Do** label groups with italic serif captions in graphite (15/20).
- **Do** keep controls at 8px corners and lists at 10px, with 1px hairline borders on plate paper.
- **Do** name parts on the plate with a dot, a haloed hairline leader and a serif label, and number multiple picks in the margin to match their chips.
- **Do** keep picked parts solid accent (ink black in the default theme) with the x-ray overlay.
- **Do** keep the layer buttons icon-only.
- **Do** write start/end rather than left/right so Arabic mirrors.

### Don't:
- **Don't** use pill-shaped chips or buttons; full rounding is for markers and counts only.
- **Don't** put shadows, gradients or gloss on anything that sits on the page; only floating overlays cast soft shadows.
- **Don't** use Playfair or any other display face in place of Old Standard TT.
- **Don't** set uppercase tracked small labels; captions are italic serif.
- **Don't** put white text on a raw section accent; darken it through `readableOnWhite`.
- **Don't** use section colours as decoration outside their section's job.
