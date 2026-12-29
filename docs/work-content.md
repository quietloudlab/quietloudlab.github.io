# Work content and publication record

The Work index and seven case pages are published on the hosted review site. The main domain has not been updated.

## Content and attribution

| Case | Basis | Public-copy boundary |
| --- | --- | --- |
| AI Interaction Atlas & Studio | Public framework repository and current casebook, slide 13 | Independent quietloudlab product; no unverified adoption metrics or customer logos |
| Sugar Creek | Public design case and Joe Vogelbacher’s account on Bosch’s site | Brandon’s prior IBM role; reported savings belong to the whole IBM/Bosch project and brewery changes |
| Lore | Current casebook, slides 9–10; walkthrough and handoff; delivered Airtable record | Interactive Figma prototype, not a working AI backend; product later paused. Named public case study cleared by Brandon on December 2, 2026 |
| Collaboration Canvas | Public design case, demonstrations and CHAI-DT paper | Prior IBM work with IBM Research; no productivity or ROI claim |
| The Bridge | Public site at bridge.nctrca.org; quietloudlab’s own project documents | Delivered with CrossRoads IT Group for NCTRCA. Brandon confirmed on December 29, 2026 that client approval isn’t needed for the case. Redrawn diagram plus cropped product screenshots Brandon supplied the same day. Homepage images come from his portfolio prototype, because the live homepage has since changed; no usage numbers or outcome claims |
| PostNL | Original workshop outline, September 7 debrief and delivered Airtable record | Brandon co-designed and led the remote masterclass; Matthijs facilitated on site. Named public case study cleared by Brandon on December 2, 2026; no implementation/adoption claim |
| Pathology | Current casebook, slide 11; dedicated case deck; strategy resume | Prior IBM work, client anonymous. No claim that Brandon built the later auditor; no uncorroborated usage numbers |
| Designing with Futures | Existing site case, public recap and workshop materials | The civic agency is fictional; workshop outputs are not a government policy outcome |

## Visual provenance

- Atlas, Sugar Creek and Futures imagery already existed in the repository.
- Collaboration Canvas video is the public clustering demonstration embedded on https://www.bah.design/collab-canvas. The thumbnail is a frame at 8 seconds. Both depict a prototype.
- Lore now uses the supplied strategy artifacts and prototype screenshots. Brandon explicitly released image groups 2A and 2B, including photographs inside the screens, on December 2, 2026. These depict the delivered prototype, not a launched product.
- PostNL and Pathology visuals are newly drawn method/workflow schematics. They are labelled as redrawn, and are not presented as original boards or product screenshots.
- No unapproved PostNL workshop photographs are used.
- The supplied PostNL canvases, Sugar Creek interface images, Atlas/Studio screenshots and practice materials were added from the cleared image pack. Brandon also released group 2C, the workshop photo used on Practice. The remaining experiment group and alternates are excluded. See `image-pass.md` for the image manifest and checks.

## Sources available to visitors

- https://github.com/quietloudlab/ai-interaction-atlas
- https://ai-interaction.com
- https://studio.ai-interaction.com
- https://www.bah.design/sugar-creek
- https://www.bosch-softwaretechnologies.com/en/explore-and-experience/ai-and-iot-help-perfect-sugar-creeks-brew/
- https://www.bah.design/collab-canvas
- https://arxiv.org/abs/2305.03852
- Existing /speaking/designing-with-futures page

The wider-practice links point to UXLx, Ambition, UX STRAT and selected professional learning. Private client documents and meeting notes are not linked from visitor pages. Full evidence and gaps remain in the separate work research inventory.

## Interaction model

1. Choose a buyer need on /work; the filter is reflected in the URL.
2. Open a project; the return link retains the originating filter.
3. Explore the question, investigation, artifacts, learning and next steps through the case narrative.
4. Choose “Bring your question”; the project and need appear in the contact dialog and are included in the submission context.
5. Follow a related project, original case or live tool.

Hosted navigation retains normal paths. The version 7 ZIP includes a compiled website and source; its README explains how to serve it locally. Historical portable previews used hash routes.

## Verification

- TypeScript/Vite production build passed; 11 form and routing checks passed.
- Browser review covered the hosted index, all filters, retained filter context, browser back/forward, case tabs with arrow-key navigation, inquiry context, Escape dismissal and focus return.
- All seven packaged case routes loaded, filters survived reload, and the home section link returned to the guided flow.
- Responsive checks used 320, 390 and 768 CSS-pixel iframe viewports. A narrow-screen diagram issue and Futures image overflow were corrected; the Work content stayed within its viewport.
- The Collaboration Canvas video played with a 36-second duration and no media error.
- No contact form was submitted or booking made.
- The portable bundle was reviewed through the local preview server using the same hash routing it uses when opened as a file; direct file opening was not browser-tested.
