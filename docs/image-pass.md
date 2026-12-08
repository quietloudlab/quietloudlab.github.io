# Project image pass — December 2, 2026

Applied the nine-image cleared pack and the explicitly released pending groups 2A, 2B and 2C: 31 original images. Group 2D and alternates remain excluded.

## Implementation

Case-study galleries now show the supplied PostNL canvases, Sugar Creek interface details, Atlas/Studio screenshots and Lore strategy/prototype artifacts. Lore uses its original opening/import image on cards and the case hero, with contain sizing and no hover crop. Its onboarding sequence scrolls horizontally and supports keyboard input. Practice includes the supplied workshop materials and released team photo; Tools uses the Atlas screenshot.

Original image bytes, filenames, dimensions, alt text and captions are preserved. New images use lazy loading and asynchronous decoding, with existing eager behavior retained for the case hero. PostNL and pathology drawings remain unchanged. Routes, metadata, navigation, forms, analytics and booking were not changed. No form, registration or booking was submitted during this pass.

## Verification

- Production TypeScript/Vite build passed; all 19 existing automated tests passed.
- All images loaded on the ten requested routes: `/`, `/work`, `/work/postnl`, `/work/sugar-creek`, `/work/ai-interaction-atlas`, `/work/lore`, `/work/pathology`, `/practice`, `/tools`, `/about`. No horizontal page overflow was found.
- Atlas, Sugar Creek, Practice and Lore layouts were visually checked in 375px and 1280px viewports. Lore hero, home card and Work card use contain sizing at both widths. The onboarding strip scrolls with arrow keys and retains visible focus.
- All 31 files in public and the production output match the supplied ZIP bytes. Image dimensions match the instructions. No cumulative-layout-shift metric was recorded; image dimensions reserve layout space.
- Deleted filenames were searched throughout the project before removal. `dist/images/trail/` is absent. No unreleased image group, alternate, or temporary QA page is packaged.
- `git diff --check` passed.

## Differences from the original cleared-pack instructions

- Used current V8 source (`7316556a138d06508600122f9cfd527852e00cf0`) instead of reverting to the earlier `dec82db` baseline, preserving the completed commercial and technical improvements.
- The later explicit release of 2A/2B supersedes the original instruction to leave Lore unchanged. The production output therefore also gains the approved `lore/` directory.
- Three Trail files were actually `.jpg`, although the original shorthand list described `.png`; the entire unreferenced Trail folder was removed as requested.

## Changed source and documentation

- `docs/work-content.md`
- `src/indexDesign.css`
- `src/studioPages.tsx`
- `src/studioTheme.css`
- `src/work.css`
- `src/work.tsx`
- `src/workData.ts`
- `docs/image-pass.md` (this record)

## Added original images (31)

- `public/images/atlas/ai-patterns.webp`
- `public/images/lore/action-mapping.webp`
- `public/images/lore/content-hierarchy.webp`
- `public/images/lore/design-system.webp`
- `public/images/lore/globe.webp`
- `public/images/lore/ia-global-library.webp`
- `public/images/lore/ia-memory.webp`
- `public/images/lore/import-sequence.webp`
- `public/images/lore/light-dark-details.webp`
- `public/images/lore/light-dark-screens.webp`
- `public/images/lore/lore-elements.webp`
- `public/images/lore/memory-cards.webp`
- `public/images/lore/mental-spaces.webp`
- `public/images/lore/nav-light-dark.webp`
- `public/images/lore/onboarding-strip.webp`
- `public/images/lore/opening-and-import.webp`
- `public/images/lore/personas.webp`
- `public/images/lore/problem-frame.webp`
- `public/images/lore/prototype-anchors.webp`
- `public/images/lore/screen-flow.webp`
- `public/images/lore/screens-explore.webp`
- `public/images/lore/screens-memory.webp`
- `public/images/postnl/action-banks.webp`
- `public/images/postnl/contextual-swim-lanes.webp`
- `public/images/practice/hands-and-stickies.webp`
- `public/images/practice/prototyping-methods.webp`
- `public/images/practice/team-sketching.webp`
- `public/images/studio/dream-journal-map.webp`
- `public/images/studio/node-detail.webp`
- `public/images/sugar-creek/dashboard.webp`
- `public/images/sugar-creek/ui-elements.webp`

## Deleted unused media (21)

- `public/images/atlas/atlas_preview.png`
- `public/images/hwh/design.webp`
- `public/images/hwh/design2.webp`
- `public/images/hwh/explore.jpg`
- `public/images/hwh/explore2.webp`
- `public/images/hwh/validate.png`
- `public/images/trail/gif1.webm`
- `public/images/trail/gif2.webm`
- `public/images/trail/gif3.webm`
- `public/images/trail/gif5.webm`
- `public/images/trail/gif6.webm`
- `public/images/trail/img0.png`
- `public/images/trail/img1.png`
- `public/images/trail/img2.jpg`
- `public/images/trail/img3.jpg`
- `public/images/trail/img4.png`
- `public/images/trail/img5.jpg`
- `public/images/trail/img6.png`
- `public/images/trail/img7.png`
- `public/images/trail/img8.png`
- `public/images/trail/img9.png`
