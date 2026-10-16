---
target: 3D Body screen
total_score: 28
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 2
target_identity: "file:R:\\projects\\fitness assistant\\src\\app\\body.tsx"
target_fingerprint: "sha256:01c361c7eadddbbc474302c421417cbf9a335c36cf66227b8441497a7f12297d"
target_path: "R:\\projects\\fitness assistant\\src\\app\\body.tsx"
timestamp: 2026-10-16T20-58-34Z
slug: src-app-body-tsx
---
Method: design review only (detector not applicable, native platform)
Target: 3D Body screen (src/app/body.tsx + BodySheet, MuscleLayer, OrganLayer, BoneLayer, BodyViewer chrome). Rendered in the web build at 375x812, not on a device.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Live feedback ("Upper pectoralis major · 129 exercises"), but list picks stay a tiny sliver on a full-body camera and the tapped chip scrolls away |
| 2 | Match System / Real World | 3 | Anatomical names explained; "Isolate", "Hide", peel metaphor are not |
| 3 | User Control and Freedom | 4 | Undo/redo of every pick and camera move, Reset, X, chip-back, Back exits only-body |
| 4 | Consistency and Standards | 2 | Three layer panels open three ways; bone icon reads as a dumbbell; Android Back doesn't collapse the open sheet |
| 5 | Error Prevention | 3 | Disabled Show exercises until a pick; taps on other groups' dimmed muscles silently ignored |
| 6 | Recognition Rather Than Recall | 2 | Layer rail, peel (+ ≡ −), Move toggle, only-body are icon-only |
| 7 | Flexibility and Efficiency | 3 | Body or list, Select all, gestures, undo; no jump to a named muscle |
| 8 | Aesthetic and Minimalist Design | 3 | Body owns the screen; picked-part band (undo, redo, Isolate, Hide, Move) crowds the legs |
| 9 | Error Recovery | 3 | Few error states; guiding empty state |
| 10 | Help and Documentation | 2 | One grey hint line; peel/isolate/two-step pick unexplained |
| **Total** | | **28/40** | **Good** |

## Design Specificity Verdict

The 3D body is fully authored for this product. The chrome (Playfair Display + Jost, white, black pill chips, soft 22px sheet) is the generic premium-wellness template and follows neither Material 3 nor iOS, though PRODUCT.md records platform: adaptive. The new name Body Atlas points to an atlas world (labels, leader lines, plates, callouts) the chrome doesn't use.

Deterministic scan: not applicable (native platform).

## Priority Issues

1. [P1] Layer rail is icon-only; Bones icon reads as a dumbbell. Fix: text labels or labelled segmented control; non-gym bone/skeleton glyph. Command: /impeccable clarify
2. [P1] Peel control (+ ≡ −) unlabeled; + = put back, − = peel away is counter-intuitive. Fix: "Layers" label, depth readout ("Outer · 1 of 3"), explicit Peel/Restore. Command: /impeccable clarify
3. [P2] List picks leave the part tiny and scroll the tapped chip out of view. Fix: frame the group on a list pick from whole-body; keep the chip visible. Command: /impeccable layout
4. [P2] Crowded band above the sheet (undo, redo, Isolate, Hide, Move over the legs; group tools stack two rows). Fix: move Isolate/Hide into the sheet header beside the picked name, as PartCard does for bones. Command: /impeccable distill
5. [P2] Android Back doesn't collapse the open sheet; chips (~34px) and "Select all" under 48dp. Fix: Back closes sheet first; 48dp hit areas. Command: /impeccable adapt

## Persona Red Flags

- Jordan (first-timer): guesses the bone is a workout mode; − on the peel control read as zoom out; list pick shows no visible change on the body.
- Casey (between sets): 17 ungrouped group chips; small chips; floating tools in the thumb zone.
- Sam (screen reader): rail and handle labelled; peel meaning relies on reading three icons; body selection is colour-only, list route is safe.
- Layla (Arabic-first): undo/redo arrows mirror in code; rail/sheet mirroring not verified.

## Minor Observations

- Screen title "Body Anatomy" vs brand "Body Atlas".
- Group list not in anatomical order.
- Silent ignore on taps to other groups' muscles.
- Three different sheet header patterns.
- ~11px grey hint line is the only help.

## Questions to Consider

- Name the layers by the question (Train / Eat / Learn)?
- What would an atlas do: labels with leader lines, plates, legend?
- Does a learner need Isolate and Hide, or do peel plus tap-to-focus cover it?
- Should list picks move the camera after all?
