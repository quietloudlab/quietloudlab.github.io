# Refinement pass (Dec 29, 2026)

Reference: lumalabs.ai/build, for level of finish rather than style. Structure, copy and the hero stroke are unchanged.

All styling is in `src/refinement.css`, loaded last. Removing that import restores the previous look, apart from the drawings in the home service links and the nav's `data-tone` attribute.

- **Type:** headings move from weight 400 to 500, with four shared sizes in place of about a dozen. Tracking tightens with size.
- **Hierarchy:** supporting copy uses the muted gray. Long-form prose stays in ink.
- **Tiles:** one surface (`--tile`), 24px outer radius and 14px inner radius. Project images share one crop.
- **Dots:** a faint 22px field on the hero and the three service tiles only.
- **Navigation:** inset hairline. The bar turns dark over dark chapters (`useNavTone` in `src/main.tsx`).
- **Rhythm:** one gap between the contact invitation and the footer, not two.
