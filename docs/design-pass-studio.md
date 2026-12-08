# Studio positioning and design pass — 2026-12-02

## Direction

The supplied assessment positions quietloudlab as an independent research, design and technology studio exploring what technology could become. Commissioned work, research and open tools belong to one practice. AI remains a demonstrated area of expertise rather than the boundary of the studio.

The supplied studio references inform the white background, large regular-weight typography, generous spacing, real project imagery, thin rules and understated links. The original wordmark is retained. The visual system has no olive interface accents.

## Structure and content

- Primary navigation: Work, Practice, Research, About; direct contact entry.
- Homepage: short positioning, selected work, expandable services, interactive research questions, open tools and contact.
- Practice: research and direction, product invention, systems and interaction design, continuing partnerships. Each entry includes a situation, outputs, relevant evidence and a contextual enquiry.
- Research: four questions linked to relevant projects, plus paper, tools and workshop connections.
- Open work: Atlas and Studio, with their relationship to quietloudlab made explicit.
- About: founder, actual workshop materials, three modes of practice and the studio's working arrangement.
- Cases: question, investigation, artifacts, learning and next steps are visible sections, followed by credits and sources. Existing evidence and employment attribution remain in place.
- Talks, workshops, contact and archive routes inherit the same typography, palette and layout treatment.

The assessment's hypothetical prices are not public copy. No new results, testimonials, clients or shipped-product claims were introduced. Source links remain attached to the existing case histories.

## Implementation

`studioPages.tsx` contains the new pages and shared service/research components. `indexHome.tsx` composes the homepage. `studioTheme.css` is the final theme layer, including responsive and reduced-motion rules. Existing navigation and form contracts are retained.

## Validation

- TypeScript and production Vite build passed.
- All 11 existing navigation/form tests passed.
- Browser smoke checks covered all 22 routes at a 390px viewport, with no horizontal document overflow or broken loaded images.
- Desktop visual checks covered the homepage, service expansion, contextual enquiry, research interaction, practice and about pages.
- Mobile menu, work filters/list view, case navigation and the 320px contact layout were checked.
- Existing forms were inspected without sending test submissions or creating bookings.

Published only to the existing private review Site; the public quietloudlab website is separate.
