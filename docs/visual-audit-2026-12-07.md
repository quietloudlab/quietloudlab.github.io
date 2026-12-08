# Visual consistency audit · December 7, 2026

Reviewed all 20 published routes against the design decisions made during this review: Helvetica labels in sentence case, rounded rectangular media, pill-shaped actions, the established light/dark sections, and the current case-study and gallery layouts.

| Page | Review and resulting refinement |
| --- | --- |
| `/` | Preserved the slightly shorter-than-window hero, centered action, dark event banner, and consistent project hover treatment. Event metadata now matches the Helvetica labels. |
| `/practice` | Aligned starting-point actions and heading scales; preserved the compact dark review offer. Clipped the decorative opening graphic to its section to eliminate horizontal overflow. |
| `/research` | Aligned remaining section labels; retained the existing question controls, resource card, and white contact section. |
| `/tools` | Aligned remaining section labels; checked resource cards and responsive layout. |
| `/about` | Standardized the three-column heading scale and spacing, plus remaining labels. |
| `/contact` | Checked underline-style fields and responsive layout; allowed long email addresses to wrap. No form submitted. |
| `/privacy` | Widened the reading column, normalized section headings, and allowed links to wrap. |
| `/work` | Applied consistent rectangular image corners and hover/focus zoom to image and illustrated covers. |
| `/work/lore` | Preserved hero, sidebar, full-width single images, stacked designated pairs, and modal-only descriptions. Refined passage spacing and related-work heading. |
| `/work/postnl` | Checked sidebar, illustrated hero, paired media, and responsive passages; applied shared work refinements. |
| `/work/ai-interaction-atlas` | Checked sidebar, media and source links; improved source-heading layout and shared work typography. |
| `/work/sugar-creek` | Checked full-width single images, metadata and responsive passages; applied shared work refinements. |
| `/work/collaboration-canvas` | Checked media, sidebar and responsive passages; applied shared work refinements. |
| `/work/pathology` | Checked illustrated cover, sidebar and responsive passages; applied shared work refinements. |
| `/work/designing-with-futures` | Preserved the existing portrait hero; checked full-width body, gallery and responsive passages. |
| `/speaking` | Preserved the white past-session rows and their hierarchy; normalized workshop labels and narrow-screen event layout. |
| `/speaking/designing-with-futures` | Fixed remaining pill-shaped image-button wrappers, standardized committee cards, and removed excess space in evidence and participant introductions. Preserved the borderless participant section and rounded invitation. |
| `/speaking/uxlx-2026` | Normalized event labels, panel corners, and responsive metadata. |
| `/speaking/ai-as-design-material` | Normalized panel corners and labels; removed a notice linking to two retired routes. |
| `/speaking/ai-as-design-material-online` | Normalized labels, pricing panels and ticket-bar corners; replaced a duplicated preparation FAQ with the existing workshop-approach question. |

## Shared interaction checks

- Mobile navigation now uses the same rounded panel treatment.
- Case-study deliverables remain visible and align with the metadata column.
- Case-study passages stack earlier when the right column becomes narrow.
- Gallery keyboard navigation keeps focus on the active image; inactive slides are excluded from the accessibility tree.
- Verified horizontal scrollbar navigation updates the active description and thumbnail, keyboard navigation updates the image/count, click/Enter zoom and pointer panning work, and closing restores focus to the original image trigger.
- Reviewed phone (390px) and tablet (768px) iframe layouts for every route, alongside the desktop browser pass. No page-level horizontal overflow remained after the Practice fix. These checks do not claim physical-device testing.

## Validation

Production build and 20 existing metadata/navigation/attribution checks pass. Updated a stale metadata test to recognize the restored workshop archive. The existing bundle-size advisory remains.
