# Research field themes — December 4, 2026

Four editorial metaphors now share the existing 100-line field and dot baseline:

- **Legible systems:** three broad peaks, connected at their tips by fine arcs.
- **Human–AI co-creativity:** overlapping solid and dashed contributions, each
  retaining a visible contour.
- **Collective Intelligence & Co-Creation:** three overlapping peaks connected
  to one another, representing distinct perspectives in a shared field.
- **Tools for thoughtful work:** three focused clusters separated by quiet gaps.

These are conceptual illustrations, not measured data. The collective-intelligence
track asks how diverse perspectives become shared understanding and collective
action, with Collaboration Canvas and Designing with Futures as related work.
No labels or extra controls were added to the graphic.

The field morphs its lobe positions, widths and heights through shared spring
parameters. Lines stay in place and grow or shrink; topic-specific connections,
and contours fade with the transition. Rapid selections retarget the
current state. All motion stops after selection, and reduced-motion preferences
jump directly to the target. The shared component updates Home and Research.

Validation: TypeScript passed. Browser inspection covered all four desktop states,
intermediate line positions, rapid switches and keyboard activation. A 390px
iframe of the Research page showed all four states without document overflow;
the graphic remained 340 × 120px. This is a responsive layout check, not device
emulation. Reduced-motion handling was inspected in code; the system setting was
not changed during browser testing.

The homepage places “Research tracks” at the top left with track controls on the
right. The supplied two-paragraph introduction and research link sit below the
graphic in two columns, stacking on mobile.
The revised layout and longer track label were checked at desktop width and in a
390px iframe with no horizontal overflow. The new track also responds to keyboard
activation. TypeScript and all 19 existing tests pass.
