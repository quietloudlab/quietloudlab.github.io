# Portfolio audit — initial register

December 4, 2026. Completed before substantive editing. Baseline: published version 24, commit `ebd1b8c650bf01586400794cb4ddd2b6816965d3`.

The route switch and metadata inventory contain **23 canonical pages and one legacy alias**. There are seven case studies, no standalone experiment route and no separate offering pages beyond the sections on Practice. No project was added during the audit. Prior commercial and annotation decisions remain authoritative; historic offering names in `docs/voice.md` are superseded by the approved three-offering structure.

## Evidence and baseline

- All 23 canonical routes were opened in a 1280px desktop iframe and a 390px mobile iframe. Their opening viewports and complete rendered text were captured before editing. The browser scrollbar leaves content widths of 1274px and 384px. No horizontal page overflow was observed.
- Captures cover opening viewports, not every scroll position. The source commit and rendered-text records preserve the complete content baseline. Relevant sections and interactions will be checked again after editing.
- Evidence reviewed: current casebook, original Lore strategy/handoff/walkthrough, PostNL outline/debrief, Futures workshop deck, original Pathology deck, public Sugar Creek/Canvas cases, client-authored Bosch account, Atlas source repository, CHAI-DT paper and official UXLx recaps. Exact source links, quotes and limits are in the three appendices.
- `docs/work-content.md`, `docs/image-pass.md` and `docs/launch-pass.md` record December 2 name/image approvals. Lore and PostNL are already cleared within their current boundaries. No new private client material is proposed for publication.

## Page register

Every row is Pending at this baseline. The final register will distinguish implemented, verified and explicitly deferred work.

| Page | Current purpose | Intended purpose | Findings | Evidence | Recommended changes | Priority | Disposition | Status |
|---|---|---|---|---|---|---|---|---|
| `/` — Homepage | Applied R&D introduction, four cases, offers and research | Establish complementary commercial and independent capabilities | Lore/PostNL lead appropriately; Atlas proves independent software; Sugar demonstrates prior operational work. `showCredit=false` hides all four attributions. | Current implementation; case appendices | Restore card credits; retain order, approved introduction, hero, research and visual system. | P1 | Refine | Pending |
| `/work` — Work | Seven projects with buyer-need filters and list/grid views | Coherent, accurately classified portfolio | Credit lines already distinguish most contexts. Futures needs public-workshop label. Concrete results uneven; filter routes work. | All seven card audits | Apply shared case/card edits; preserve filters/order/layout. Match closing invitation to approved contact wording. | P1 | Refine | Pending |
| `/practice` — Practice | Three services, three arrangements, process and starting engagements | Explain a bounded commission or collaboration with relevant proof | Lore/Atlas/PostNL proof links fit, Atlas explicitly independent. Studio/ongoing product delivery has limited published commissioned evidence. | Existing SERVICES/Practice; offering map | Retain approved offers and arrangement copy. Link cases back to appropriate existing sections. Record the commissioned-development/ongoing-product evidence gap; no invented proof. | P1 gap; P2 page | Retain | Pending |
| `/work/lore` — Lore | Founder product structure/prototype/handoff | Uncertain idea made testable | Strong original artifacts; generic development title and one operational caption obscure prototype scope; observation should be bounded to one walkthrough. | commissioned.md S1–S4/S10 | Clarify prototype title/result/summary; qualify observation and import caption. Preserve handoff/credits/media. | P1 | Refine | Pending |
| `/work/postnl` — PostNL | Masterclass/workshop and workflow opportunities | Commissioned organizational discovery and learning | Clear co-delivery roles; “defined next experiments” is stronger than debrief's next steps. Blank/redrawn assets honestly show method. | commissioned.md S5–S6/S10 | Practical workflow title/summary; opportunities and next steps; contextual workshop/discovery pathway. | P1 | Refine | Pending |
| `/work/ai-interaction-atlas` — Atlas & Studio | Independent framework and working canvas | Original method developed into usable software | Actual software/media/source; development sequence could be clearer; design rationale presented as learning. | research.md S1–S2 | Framework → reusable package → canvas; case-specific design-decision heading; earlier live tool links; specialized-tool enquiry. | P1 | Refine | Pending |
| `/work/sugar-creek` — Sugar Creek | Research/dashboard and wider-project savings | Operational understanding translated into design | Top result leads with money instead of contribution; introductory “we” can imply quietloudlab. Client savings are supported with team attribution. | prior.md S1–S2 | First-person IBM summary; contribution-first result; preserve supported savings deeper in case. | P1 | Refine | Pending |
| `/work/collaboration-canvas` — Canvas | AI whiteboard research and workshop use | Research changed an unfamiliar interaction | Early video is strong. Top result says use but omits revised design. Findings repeated. | prior.md S3–S4 | Explicit IBM Research contribution; prototype/interaction result; trim repetitive method explanation. | P1 | Refine | Pending |
| `/work/pathology` — Pathology | Anonymous IBM discovery/workshop | Find useful intervention before building | Bounded outputs and redrawn figure are correct; difficulty could name missing information more precisely. | prior.md S5–S9 | First-person IBM summary; shared map/four opportunities; retain five-hour source fact and discovery-only boundary. | P1 | Refine | Pending |
| `/work/designing-with-futures` — Futures | Participatory fiction and workshop results | Original public workshop with tangible inquiry | Clear artifacts, outcomes and fictional agency; funding classification unclear. | commissioned.md S7–S10 | Add public-workshop credit; retain narrative/media and workshop link. | P1 | Refine | Pending |
| `/research` — Research | Four tracks, cases, paper and tools | Substantive inquiry connected through artifacts | Research questions and independent identity work. Paper descriptor can be more precise. | research.md S3/S8 | Preserve tracks; “Workshop paper” resource label. | P2 | Refine | Pending |
| `/tools` — Open work | Use Atlas/Studio and request team help | Inspect independent software and methodology | Clear framework/software distinction, real screens and links. Runtime entry point needs check. | research.md S1–S2 | Retain; verify entry links. No Studio open-source or adoption claim. | P2 | Retain | Pending |
| `/about` — About | Studio identity, modes, biography | Explain independent/collaborative practice and prior role | Existing 2016–2025 IBM scope, 2025 founding and image credits have prior validation. No new positioning change needed. | docs/launch-pass.md; current source | Retain. | P2 | Retain | Pending |
| `/contact` — Contact | Approved open invitation, expectations, form/booking | Easy next step from any case | Already includes building and ongoing partnership, speaks directly with Brandon and explains conversation. Form transport unchanged. | Current source; existing form contract | Retain; verify case enquiry context and contact path without sending. | P2 | Retain | Pending |
| `/privacy` — Privacy | Describe forms/analytics/booking | Consistent notice for existing contact flow | No collection or provider change proposed. | Current source; docs/launch-pass.md | Retain. | P2 | Retain | Pending |
| `/speaking` — Talks & workshops | Upcoming, past and private formats | Reliable learning-engagement index | Current/past separation works; UXLx card calls talk keynote without confirmation. | research.md S4–S5 | Replace keynote with talk. | P1 | Refine | Pending |
| `/speaking/ai-as-design-material-online` | Upcoming Dec 16 session | Clear current learning offer | Event unchanged; bio overgeneralizes CHI publication status. | research.md S3 | Use exact CHI workshop-paper credential; retain date/price/booking. | P1 | Refine | Pending |
| `/speaking/ai-as-design-material` | May workshop archive | Clearly historical sessions, future team enquiry | Header accurate; obsolete ticket/invoice FAQ still sounds current; CHI wording issue. | research.md S3; current source | Fix credential; remove obsolete registration FAQs from archive. | P1/P2 | Refine | Pending |
| `/speaking/build-your-ai-plan` | Chamber workshop archive | Concrete learning scope | Archive/outputs bounded; unsupported “ship in 30 days” already excluded. | research.md S6 | Retain. | P2 | Retain | Pending |
| `/speaking/uxlx-2026` | Past conference record | Source-backed delivered talk/workshop | Workshop title differs from organizer; keynote and duration not corroborated; old program/email wording. | research.md S4–S5 | Official titles and recap links; talk label; remove unsupported duration/stage designation; undated enquiry. | P1 | Refine | Pending |
| `/speaking/designing-with-futures` | Rich workshop artifact archive | Examine participatory work and materials | Original fiction/photos/timelines strong. Three attributed testimonials lack traceable original wording/permission in reviewed materials. | commissioned.md S7–S10; research.md S7 | Retain artifacts and credits; defer testimonial block pending originals. No replacement quotes or stronger outcomes. | P1 | Refine | Pending |
| `/speaking/barcelona-2026` | Past collaboration availability | Historical offer, not delivered commission | Archive explicit; “Looking for” and dated enquiry subject remain prospective. | research.md; current source | “Potential collaborators”; undated collaboration subject. | P2 | Refine | Pending |
| `/speaking/berlin-2026` | Past collaboration availability | Historical offer, not delivered commission | Same shared-template issue as Barcelona. | research.md; current source | Same limited cleanup; no new availability claim. | P2 | Refine | Pending |
| `/speaking/idea-lab-mastermind` — alias | Redirect old links | Reach canonical Build Your AI Plan | Canonical/route implementation already covers it. | navigation/metadata code and tests | Retain and test alias. | P2 | Retain | Pending |

## Editorial architecture decisions

Retain all seven projects and their current order. The homepage sequence stays Lore → PostNL → Atlas/Studio → Sugar Creek: commissioned prototype, commissioned discovery/education, independent software, prior operational design. Existing need filters and list/grid controls remain. Credits carry classification; no extra badge system or audience pages.

Use one contextual link inside each existing case enquiry section: Lore/Canvas → prototypes; Atlas → product development; PostNL → workshops; Sugar Creek/Pathology → workflow-discovery starting points; Futures → talks/workshops. Preserve the direct enquiry action and its case context. Atlas gets direct live-product links near its first software image so visitors can inspect the output early.

The existing image-led case sequence, redrawn/blank/prototype captions, quotes with verified sources and gallery interactions remain. `WorkProject.outcome` is currently not rendered: edits must address visible `result` and `CaseStory` passages, not add a second generic outcome section.

## Evidence gaps and boundaries

- Published software exists as independent work; the current portfolio does not prove repeated commissioned production builds, ongoing product retainers or replacement of multidisciplinary teams. This needs additional permitted project evidence, not stronger copy.
- The Bridge and Wavetable are not existing routes. Defer new cases until scope, current status, contribution, artifacts and publication permission are established. Do not inspect restricted Bridge/TNC/NCTRCA material in this pass.
- PostNL completed client boards, later adoption and implementation are not cleared/corroborated. Keep blank canvases and bounded next steps.
- Lore remains a Figma prototype/handoff, not an AI backend or launched product. One formative walkthrough is not broad validation.
- Pathology remains anonymous discovery; no later auditor implementation, daily use or patient data. Exact project dates for Pathology/Sugar Creek remain unspecified.
- Futures testimonial originals/quote-specific permission are unresolved; defer that block while retaining documented workshop materials.

## Detailed initial case rubrics and sources

- [Commissioned and public workshop cases](commissioned.md): Lore, PostNL, Designing with Futures; all ten dimensions each and all three cards.
- [Selected prior work](prior.md): Sugar Creek, Collaboration Canvas, Pathology; all ten dimensions each and all three cards.
- [Research/tools/speaking](research.md): Atlas/Studio ten dimensions and card; full research/tools/speaking register.

All proposed claims are limited to reviewed evidence. No privacy/provider changes, outreach, form submission, bookings, external product edits or new assets are authorized by this editorial pass.
