# Refinement pass (Dec 29, 2026)

Reference: lumalabs.ai/build, for level of finish rather than style. Structure, copy and the hero stroke are unchanged.

All styling is in `src/refinement.css`, loaded last. Removing that import restores the previous look, apart from the drawings in the home service links and the nav's `data-tone` attribute.

- **Type:** headings move from weight 400 to 500, with four shared sizes in place of about a dozen. Tracking tightens with size.
- **Hierarchy:** supporting copy uses the muted gray. Long-form prose stays in ink.
- **Tiles:** one surface (`--tile`), 24px outer radius and 14px inner radius. Project images share one crop.
- **Dots:** a faint 22px field on the hero and the three service tiles only.
- **Navigation:** inset hairline. The bar turns dark over dark chapters (`useNavTone` in `src/main.tsx`).
- **Rhythm:** one gap between the contact invitation and the footer, not two.

## Experience pass (three design reviews)

One idea: quiet at rest, loud with attention. Each round was reviewed by a designer who saw only the running site. The review found 77, 40 and 36 improvements.

- **Signal:** `src/signal.tsx` holds one 0 to 1 attention signal and one frame loop. Every drawing reads it: `glyphs.tsx`, `questionField.tsx`, `drawings.tsx`, the hero, the closing light and the footer wordmark.
- **Styling:** `src/experience.css`, loaded last, in three passes.
- **Navigation:** `src/navigation.ts` owns routes, view transitions and scroll memory.
- **Round 1:** living drawings, art-directed covers, page transitions, closing scene, rebuilt case studies and contact form.
- **Round 2:** hero never empty, accordion without jumps, less repeated photography, calmer case studies, tablet and phone layouts.
- **Round 3:** openings for Research, About, Talks and Work, a contact light that grows with the message, a viewer that enlarges and pans, story index, redrawn PostNL canvases, one focus ring.
- **Behaviour change:** "Include visit details" is now unticked by default.
- **After Brandon's comment ("too zoomed in"):** the headline and stroke are centred again at the Figma proportions, so the stroke reads as one paintbrush mark that runs dry. Phones use the same scattered photographs instead of cropped full-screen footage.
- **Atlas and Studio:** `src/atlas.tsx` lets visitors walk the full Atlas (194 elements, 565 links) by following what comes before and after each one. The data is generated from the published package by `scripts/build-atlas-data.mjs`; touchpoint links come from its workflow templates. The Studio drawing in `src/scenes.tsx` can be rearranged and extended with what the Atlas says could follow.

## Letter spacing

Every negative `letter-spacing` was halved on December 29 (headings now sit between -.0125em and -.03em). The earlier values were tuned against Inter; Helvetica Neue is already tighter, so letters touched. Keep new headings at -.025em or looser.
