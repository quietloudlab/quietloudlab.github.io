# Gallery refinement — December 2, 2026

The case-study gallery now combines varied image sizes, neutral frames and more space between groups. Lore's existing 20 gallery images are organized into four chapters: Research & framing, Product structure, The experience, and Interface & details. Large galleries include chapter navigation and a compact Overview mode.

Images open in a shared viewer with captions, thumbnails, previous/next controls, zoom and scroll. Keyboard support includes Enter, Escape, arrow navigation in fit mode, contained Tab focus and return focus to the originating image. The onboarding strip remains horizontally scrollable. Mobile layouts stack images without horizontal page overflow.

An 8px corner radius applies to images and media containers across the site. Gallery images retain their full composition; no source media was cropped, recompressed or replaced. Original captions, alt text and image dimensions are retained. Publication permissions and excluded media remain as recorded in `image-pass.md`.

## Verification

- Production TypeScript/Vite build and all 19 existing automated tests passed.
- Lore checked at 1280px, 768px and 375px: gallery, overview, chapter navigation, image viewer, zoom, thumbnails and first/last navigation bounds.
- Keyboard checks covered opening, Escape, focus restoration, Tab wrapping and arrow navigation. Body scroll is locked only while the viewer is open.
- Shared radius and page-width checks covered home, Practice, Tools, About, Workshops, the futures workshop, Atlas, PostNL and Sugar Creek. Inspected images use an 8px radius; no horizontal page overflow or failed completed image loads were found.
- Source media, caption, alt-text and dimension preservation checked against V9. Temporary browser-QA files are excluded from the export.
- Existing bundle-size warning remains; no dependencies were added.

This pass changes gallery presentation and interaction only. Forms, analytics, booking, routes and metadata were not changed or externally tested.

## Follow-up: image edges and scrolling rows

Removed added padding and fixed-ratio letterboxing from gallery images, software covers, open-work images and workshop diagrams. Images now use their original proportions, retaining the 8px corner radius. Workshop workbook and participant-note cards also lose their surrounding frame padding. Original pixels are unchanged, including any space designed into an image itself.

Lore's Interface & details chapter and the Atlas/Studio gallery now use native horizontal scrolling rows with a visible next-image preview, captions, a scrollbar and Previous/Next controls. The rows support touch/trackpad scrolling, arrow keys, Home/End, reduced-motion preferences and disabled controls at their ends. They do not advance automatically. Lore's Overview mode still exposes the complete image grid; image enlargement and zoom remain available.

Verified desktop and 375px layouts, native horizontal scrolling, keyboard and button navigation, end-state controls, Overview switching and viewer opening/closing. Gallery image padding is 0px and the radius remains 8px. Checked image containers on home, Practice, Tools, Sugar Creek, PostNL and two workshop pages. No horizontal page overflow was observed. Text-card padding around decorative background seals remains intentional.

Production build and all 19 existing tests passed. Temporary QA files are excluded. This update does not alter media files, captions, alt text, forms or metadata.

## Editorial case-study pass — December 3, 2026

Case studies now interleave narrow reading passages with images, instead of ending a long narrative with a separate project gallery. Media spreads extend beyond the text column, with close gutters, full-width compositions, paired images, triptychs and smaller inset details. The original 8px corners and zero added image padding remain.

Lore leads with the product experience, then moves through research, structure, interface details and the handoff. All 20 gallery images remain available in one viewer, with their original captions and alt text. The onboarding strip remains horizontally scrollable. Atlas retains its scrolling row. Designing with Futures now includes three existing workshop photographs in a desktop triptych, which scrolls on narrow screens; its original room and timeline images remain. The low-resolution portrait cover stays at its natural maximum width. Sugar Creek and Collaboration Canvas artifacts are woven into the narrative, retaining attribution and the distinction between outcomes, prototypes and workshop materials.

The large gallery directory is omitted in case studies so the sequence reads as a story; the reusable gallery still supports its existing overview mode elsewhere. Three hero images now declare their correct source dimensions to reserve the appropriate space while loading. No source image was edited, cropped or recompressed.

Verification: TypeScript/Vite build and all 19 existing automated tests passed during this pass. Browser checks covered all seven cases at 375px and 1280px, plus Lore at 768px. No horizontal page overflow was observed. Lore's shared 20-image viewer, next-image navigation, Escape dismissal and focus return were checked at desktop and mobile sizes. Atlas scrolling and its disabled end control were verified. The Futures triptych was visually reviewed at desktop and mobile sizes. Temporary review files were removed before packaging. Forms, analytics, permissions and production-domain configuration were not changed.
