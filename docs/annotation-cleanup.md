# Annotated cleanup — 4 December 2026

Applied the 18 homepage, seven Work, and nine Practice annotations.

- Halved the responsive homepage headline and removed word clipping; centered SVG accordion indicators rotate around their own centers.
- Removed the specified homepage labels, project-card credit lines, selected-work heading/button, and newsletter detail paragraph. Case-study and Work-page credits remain; the visit-details choice and footer privacy link remain available.
- Updated the event label and footer location; centered the research heading in sentence case; framed the Atlas preview in dark padding on three sides, flush right.
- Removed the specified Work labels and serif emphasis. Filter pills retain single-selection behavior, keyboard operation, URL state, and live result counts.
- Removed the specified Practice labels, integrated timing/scope into the engagement descriptions, and moved the entire starting-points section beneath the process images inside How we work. Existing anchors and enquiry context remain intact.

Validation: TypeScript check and all 19 existing tests passed. Desktop and 390px iframe checks covered Home, Work and Practice, with no horizontal document overflow. Checked icon centering before/after rotation, filter state changes, research heading, image padding, and the moved engagement CTA opening the correct enquiry context. Browser checks did not submit forms.
