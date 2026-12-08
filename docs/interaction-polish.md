# Interaction cleanup — December 4, 2026

Reviewed the current design in Chromium and kept its content, page structure,
centered interactive hero, unpadded images and top-aligned gallery pairs.

Changes:

- Reduced hero scroll displacement from 1000px to 80px. The headline enters
  more quickly and remains partly visible during its entrance. Hover images
  fade away when the pointer leaves or pauses, with timers cleaned up on unmount.
- Added a short page-entry fade, animated mobile menu, and progressive native
  disclosure-height transitions. Closed menu links are inert. Native details
  remain usable in browsers without intrinsic-size transitions.
- Research questions share a responsive grid cell so changing topics does not
  move the content below. Inactive text disappears immediately; incoming text
  fades in without overlapping the outgoing question.
- Reserved missing image space using intrinsic source dimensions on Home,
  About, Open work and workshop pages. Existing crop/proportion rules remain.
- Added native dialog/backdrop transitions and a stable scrollbar gutter.
  The image viewer retains its contents during closing, reports image loading,
  fades in decoded images and preloads only adjacent images while open.
- Added smooth back-to-top scrolling, respecting reduced-motion preference.
  Shared Framer Motion configuration also respects the user's motion setting.
- Removed the white gap between the Workshops invitation and dark footer.
  Replaced an unsupported diagonal-arrow glyph with an SVG icon.

Validation:

- TypeScript compilation and all 19 existing automated tests passed.
- Desktop browser review: Home, Practice, Research, Open work, Lore, Workshops
  and the online workshop detail. Checked disclosures, FAQ, gallery next/close,
  keyboard Escape, focus return, hero hover and navigation.
- Contact dialog: navigation width before/after opening stayed 1268.39px;
  closing restored focus to the triggering offer button.
- Research panel height stayed 737.80px across all four desktop topics and
  708.17px across all four topics at a 390px iframe width.
- Responsive iframe checks: 390px Work, Tools, About, Contact and Privacy had
  no horizontal document overflow. Research also checked at 320px; menu and
  disclosures at 390px. These are layout checks, not touch-device emulation.
- At 768px, Lore's navigation and full-flow images retained identical top
  coordinates and equal 351px columns, with their natural unequal heights.
- Workshops invitation bottom and footer top matched exactly (no white gap).

Reduced-motion behavior is implemented in CSS and the shared motion
configuration; an operating-system preference switch was not exercised in the
browser session. Forms and booking services were not submitted during this
visual cleanup. No dependencies, analytics or publication permissions changed.

## Research field follow-up

- Topic selection now moves one shared, damped spring through the field.
  Each line grows upward from a fixed baseline and shrinks as the peak passes;
  the dots change size with the same curve. There is no automatic animation.
- Repeated or reversed selections retarget the current motion without resetting
  the graphic. Reduced-motion preferences jump directly to the selected state.
- Removed the SVG's blanket CSS transition so it cannot lag behind the
  frame-by-frame geometry updates. The shared component serves Home and Research.
- TypeScript and browser checks passed. DOM samples confirmed intermediate peak
  positions during a first-to-fourth-topic switch, followed by the correct settled
  position. Rapid switching and keyboard activation retained finite SVG geometry
  and updated the selected question. Reduced-motion handling was inspected in code;
  the browser's system preference was not changed.
