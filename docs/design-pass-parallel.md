# Parallel Studio visual reference pass

Reference: https://www.parallelstudio.ai/ (reviewed December 4, 2026).

The reference informed compact navigation, oversized sans-serif headings, small
monospaced labels, open editorial columns, and full-width dark chapters. No
reference copy, media, fonts or distinctive stepped-button artwork was copied.

The shared treatment lives in `src/editorialTheme.css`. Explicit `studio-band`
classes identify dark sections on Home, Practice, Research, About and Open work.
Work, case studies, workshops and Contact use the same type scale, labels and
navigation. The shared footer is dark across all routes.

Preserved: positioning and project claims; centered image-trail hero (including
hover over the text); 8px image corners; unpadded images; natural aspect ratios;
top-aligned paired gallery images; horizontal sequences; forms and attribution.
No new runtime dependencies, tracking or externally fetched assets were added.

Validation: TypeScript check and all 19 existing tests passed. Browser review of
Home, Practice, Open work, Workshops and Lore at desktop size; research controls,
service disclosure, and hero trail checked. Responsive iframe review at 390px
covered Home, Practice, Research, About, Open work, Workshops and Contact, with no
horizontal document overflow. Research and navigation also checked at 320px;
Lore's large strip and paired, top-aligned images checked at 768px. This validates
responsive layout, not touch-device emulation. Temporary review harness removed.
