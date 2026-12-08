# Portfolio audit — change and verification register

December 4, 2026. Baseline: published version 24, commit `ebd1b8c650bf01586400794cb4ddd2b6816965d3`. The [initial audit](initial.md) was completed before substantive editing. This report records the editorial changes and remaining evidence limits; the production build, 19 existing tests and desktop/mobile review are complete. Publication is the next step and will be recorded with the delivery.

## Result and scope

The portfolio retains all seven projects, the existing visual system, research tracks and approved positioning. The changes make each project's delivered contribution and commercial context easier to see: commissioned prototype, commissioned discovery, independent software, public workshop or prior IBM work. No new case, client outcome, metric or asset was added.

The homepage sequence remains Lore → PostNL → Atlas/Studio → Sugar Creek. These establish complementary capabilities without implying that independent software or prior employer work was commissioned from quietloudlab. The Work index retains its ordering, buyer-need filters and list/grid controls. Practice retains the three approved offerings and three commercial arrangements.

The report covers **23 canonical pages and one legacy alias**. There is no separate experiment route or standalone offering page. Research, experiments and offerings are assessed through their existing pages and sections.

## Sources and baseline

The appendices contain the original-source links, short grounding quotations, ten-dimension case rubrics, individual card audits and publication limits:

- **C:** [Commissioned and public workshop cases](commissioned.md) — Lore, PostNL, Designing with Futures.
- **P:** [Selected prior work](prior.md) — Sugar Creek, Collaboration Canvas, Pathology.
- **R:** [Research, tools and speaking](research.md) — Atlas/Studio, research and every speaking route.

Source references below use these letters and each appendix's source IDs. They distinguish original material from earlier research summaries. For example, Lore's revised casebook says, “The prototype represented the intended experience rather than a functioning AI backend” (C S1); the PostNL debrief supports “some next steps,” not confirmed implementation (C S6); the CHAI-DT paper identifies itself as a CHI workshop paper (R S3).

Before editing, all canonical pages were captured at 1280px desktop and 390px mobile iframe widths, with complete rendered text. No horizontal page overflow was observed in that baseline. Captures cover opening viewports rather than every scroll position; the source commit and rendered text preserve the complete content baseline. All 23 canonical pages were rechecked at both widths after editing; no horizontal overflow was observed. Final opening-view captures were visually reviewed. Representative Lore and Sugar Creek baselines were also recaptured from the still-published version 24 for comparison.

Existing December 2 name/image clearances in `docs/work-content.md`, `docs/image-pass.md` and `docs/launch-pass.md` remain authoritative. No new private client material is proposed for publication. Source links in the appendices are audit references; private meeting notes and decks are not visitor-facing links.

## Complete page register

**Status terms:** “Verified” means the final source and rendered page were checked. Retained pages were deliberately left unchanged. Deferred evidence is listed separately and is not represented as a completed outcome.

| Page | Current purpose | Intended purpose | Findings | Evidence | Recommended changes | Priority | Disposition | Status |
|---|---|---|---|---|---|---|---|---|
| `/` — Homepage | Applied R&D introduction, selected work, offers and research | Establish complementary capabilities with clear provenance | Existing selection works; hidden credits blurred commissioned, independent and prior work | C/P/R card audits; baseline source | Restore credits and readable metadata; retain selection, order, approved introduction and research | P1 | Refine | Verified |
| `/work` — Work | Seven projects, need filters and list/grid views | Present a coherent, accurately classified practice | Shared card edits clarify results; existing navigation/filter model remains appropriate | All seven case/card audits | Apply shared copy and classifications; use approved building/ongoing-partner invitation | P1 | Refine | Verified |
| `/practice` — Practice | Three offerings, three arrangements, process and starting engagements | Explain how to commission or collaborate, with relevant proof | Existing Lore/Atlas/PostNL links fit; commissioned software and ongoing-product evidence remain limited | Initial audit; C/P/R; offering map below | Retain approved hierarchy/copy; connect case pathways to existing sections; record evidence limits | P1 gap / P2 page | Retain | Verified |
| `/work/lore` — Lore | Founder product model, prototype and handoff | Show an uncertain concept becoming testable | Original artifacts strong; opening/caption needed prototype precision; one formative observation | C S1–S4, S10 | Testable-experience title; explicit Figma result; founder circumstance; bounded observation and import caption; prototype pathway | P1 | Refine | Verified |
| `/work/postnl` — PostNL | Masterclass, workflow mapping and opportunity selection | Show practical organizational discovery and learning | Co-delivery roles clear; next steps supported, defined experiments less certain | C S5–S6, S10 | Practical workflow framing, bounded next steps and relevant enquiry; workshop pathway | P1 | Refine | Verified |
| `/work/ai-interaction-atlas` — Atlas & Studio | Independent framework and working software | Show an original methodology developed into a usable tool | Development sequence now explicit; rationale separated from evaluated findings | R S1–S2 | Framework/package/Studio sequence; design-decision heading; specialized-tool enquiry; early live links and development pathway | P1 | Refine | Verified |
| `/work/sugar-creek` — Sugar Creek | Prior IBM operational research, dashboard and wider-project result | Show contribution within a successful collaborative project | Money-first result obscured delivered design; introductory attribution needed precision | P S1–S2, S7–S9 | Lead with research/dashboard/handoff; first-person IBM summary and developer collaboration; retain qualified client savings; discovery pathway | P1 | Refine | Verified |
| `/work/collaboration-canvas` — Canvas | Prior IBM interaction research and workshop use | Show findings changing an unfamiliar interaction | Early prototype video remains strong; result now names revised interactions | P S3–S4, S7–S9 | Explicit IBM Research contribution; workshop-tested prototypes and interaction result; reduce repetition; prototype pathway | P1 | Refine | Verified |
| `/work/pathology` — Pathology | Anonymous IBM workflow discovery | Show problem definition before intervention | Shared map/four opportunities supported; missing information now more concrete | P S5–S9 | First-person IBM summary; incomplete reports/repeated corrections; contribution-first result; discovery pathway | P1 | Refine | Verified |
| `/work/designing-with-futures` — Futures | Participatory fiction and workshop outputs | Show original public inquiry with tangible artifacts | Narrative/fictional boundaries work; public-workshop classification was implicit | C S7–S10 | Explicit public-workshop credit; retain artifacts, timeline and companion source; workshop pathway | P1 | Refine | Verified |
| `/research` — Research | Four tracks, investigations, paper and tools | Preserve substantive intellectual direction | Tracks and questions work; publication descriptor needed precision | R S3, S8 | Retain tracks; label CHAI-DT “Workshop paper” | P2 | Refine | Verified |
| `/tools` — Open work | Atlas/Studio use and team enquiry | Make independent software inspectable | Clear framework/software distinction; live runtime still needs checking | R S1–S2 | Retain content; verify entry links without adding adoption or Studio open-source claims | P2 | Retain | Verified |
| `/about` — About | Studio identity, modes and biography | Explain independent practice and prior experience | No new positioning or biography change required | Initial audit; `docs/launch-pass.md` | Retain | P2 | Retain | Verified |
| `/contact` — Contact | Open invitation, expectations and contact options | Provide a clear next step for project or ongoing work | Approved copy already includes exploring, building and ongoing partnership | Initial audit; existing form contract | Retain; verify case context, form controls and booking links without sending | P2 | Retain | Verified |
| `/privacy` — Privacy | Existing forms, analytics and booking notice | Stay consistent with unchanged collection/providers | No data collection or provider changes introduced | Initial audit; `docs/launch-pass.md` | Retain | P2 | Retain | Verified |
| `/speaking` — Talks & workshops | Current events, archives and private formats | Offer reliable learning-engagement information | UXLx keynote label lacked corroboration | R S4–S5 | Use “talk”; retain event ordering and booking pathways | P1 | Refine | Verified |
| `/speaking/ai-as-design-material-online` | Upcoming December 16 workshop | Describe the current offer and intended outcomes accurately | Existing event details unchanged; CHI credential needed precision | R S3 | Use exact CHI workshop-paper description; retain date, price and booking | P1 | Refine | Verified |
| `/speaking/ai-as-design-material` | May workshop archive and private enquiries | Keep past sessions distinct from current offers | Archive clear; obsolete ticket/invoice FAQ sounded current; credential imprecise | R S3; baseline source | Correct credential; remove obsolete ticket/invoice FAQ; retain useful format information | P1/P2 | Refine | Verified |
| `/speaking/build-your-ai-plan` | Chamber workshop archive | Show bounded learning scope and private-session pathway | Existing archive and intended plan deliverable appropriate | R S6 | Retain; do not import unsupported downstream shipping claim | P2 | Retain | Verified |
| `/speaking/uxlx-2026` | Past conference talk and workshop | Provide a source-backed participation record | Organizer titles/recaps available; keynote, duration and stage designation unverified | R S4–S5 | Official titles/recap links; “talk”; remove unsupported talk duration/stage; undated enquiry subject | P1 | Refine | Verified |
| `/speaking/designing-with-futures` | Detailed workshop artifact archive | Let visitors inspect original participatory work | Materials/photos/timelines strong; three named quote originals not located | C S7–S10; R S7 | Retain artifacts and credits; withhold testimonial block pending exact originals/permission | P1 | Refine / defer quotes | Verified; quotation evidence deferred |
| `/speaking/barcelona-2026` | Past collaboration window | Preserve historical offer without implying delivery/current availability | “Looking for” and dated email subject conflicted with archive | R archive audit | “Potential collaborators”; undated collaboration subject | P2 | Refine | Verified |
| `/speaking/berlin-2026` | Past collaboration window | Preserve historical offer without implying delivery/current availability | Same shared-template issue as Barcelona | R archive audit | Same limited wording cleanup | P2 | Refine | Verified |
| `/speaking/idea-lab-mastermind` — alias | Resolve older links | Reach canonical Build Your AI Plan | Existing alias/canonical handling appropriate | Initial route audit; navigation/metadata code | Retain and test alias/canonical destination | P2 | Retain | Verified |

## Before and after

These comparisons describe the verified implementation against version 24. Selected desktop/mobile visual comparisons accompany the exported report.

| Area | Before | After / current disposition | Why |
|---|---|---|---|
| Homepage attribution | Selected cards passed `showCredit=false` | Existing commissioned/independent/IBM credit lines restored; metadata size increased | Makes the evidence's origin visible before opening a case |
| Lore opening | “Developing a product around shared memories.” | “Turning a shared-memory idea into a testable experience.” Result explicitly names an “interactive Figma prototype” | Puts the delivered intent and scope first (C S1–S4) |
| Lore learning | General “adding someone could be read as tagging them” | “In a formative walkthrough, one participant…” | Represents a bounded observation rather than broad validation (C S4) |
| Lore import image | “the app says what it is doing while it organizes a photo library” | “Prototype import sequence: showing how photo organization would be explained.” | Removes implication of a functioning backend (C S1–S3) |
| PostNL | “Exploring AI opportunities…” and “defined next experiments” | “Finding useful AI roles in service-design work.” Result ends with “opportunities and next steps” | Connects capability exploration to work without overstating follow-through (C S5–S6) |
| Atlas/Studio | Taxonomy followed by canvas, with generic “What we learned” | Shared vocabulary → open framework/reusable package → designed/built Studio; “The design decision” | Shows actual development and distinguishes rationale from evaluated benefits (R S1–S2) |
| Atlas enquiry | “Map an AI experience” | “Develop a specialized tool” | Connects independent development evidence to an appropriate commission without relabeling its origin |
| Sugar Creek | Top result led with wider-project monthly savings; summary used “we” | Top result names research, dashboard design and handoff; summary begins “At IBM, I…” | Makes contribution precise; supported savings remain deeper with IBM/Bosch attribution (P S1–S2) |
| Canvas | Result stated use in IBM workshops | Result names workshop-tested prototypes and revised input/artifact/attribution interactions | Makes research's design consequences visible (P S3–S4) |
| Pathology | Result emphasized four opportunities and workshop duration | Result emphasizes shared map and four opportunities; summary names incomplete reports/repeated corrections and IBM | Establishes delivered substance and difficulty; retains discovery-only scope (P S5–S9) |
| Futures case credit | “quietloudlab · With IxDF Dallas” | “quietloudlab · Public workshop with IxDF Dallas” | Separates public workshop evidence from commissioned client work (C S7–S10) |
| CHAI-DT credentials | “published at CHI 2023” / “CHI 2023 published research” | Paper presented at the CHI 2023 Generative AI and HCI workshop / “CHI 2023 workshop paper” | Matches the paper's exact publication context (R S3) |
| UXLx record | Keynote label, alternate titles, unsupported talk duration and old program links | Talk label, organizer titles and recap links, no unsupported duration/stage | Matches original organizer records (R S4–S5) |
| Futures testimonials | Three attributed quotations without located originals | Testimonial block withheld; original artifacts, photography and participant work retained | Keeps an unresolved source gap from functioning as proof; does not allege the quotations are false (R S7) |
| Archives | Ticket/invoice FAQ and dated collaboration subjects sounded current | Obsolete FAQ entries removed; collaboration subjects undated; archive status retained | Separates past availability from current offers |
| Case engagement links / early Atlas links | Direct enquiry with case context; product links later in page | One relevant engagement link within each existing enquiry section; Atlas/Studio links immediately after the first software image | Helps visitors move from demonstrated work to an appropriate engagement |
| Work closing invitation | “Tell us what you're exploring and where you could use some help.” | Approved “Have an idea to explore, something to build, or a project that needs an ongoing partner?” implemented | Aligns the index with the approved contact language |

No new badge system, generic methodology section, audience page or fabricated client artifact is needed. The stronger existing visuals and case-specific narrative sequences remain.

## Offerings and arrangements → evidence

| Offering or arrangement | Best supporting work | What it demonstrates | Limit |
|---|---|---|---|
| Prototypes & experiments | Lore; Collaboration Canvas; Futures | Product concept made testable; interaction research translated into prototypes; possibilities materialized for inquiry | Lore is a Figma prototype; Canvas is prior IBM work; Futures is public participatory work |
| Product design & development | Atlas/Studio; Sugar Creek; Lore | Independent method/package/software development; operational research/dashboard design with developers; product definition/handoff | Independent software is not commissioned software evidence; prior work and design handoffs do not establish sole implementation ownership |
| Workshops & team learning | PostNL; Futures; source-backed speaking records | Commissioned team learning/discovery; original participatory workshop; delivered teaching formats | No quantified learning gains, productivity or sustained organizational change established |
| Prototype sprint | Lore | Defined experience and handoff from an uncertain founder concept | Do not imply every project fits the same duration or includes a backend |
| Workflow discovery | PostNL; Pathology; Sugar Creek | Map work, locate consequential information problems and choose useful interventions | PostNL/Pathology demonstrate discovery, not later implementation; Sugar Creek is prior collaborative work |
| Team workshop | PostNL; Futures | Shared language, tangible exercises, maps/interpretations and next steps | Offered scope and immediate outputs are distinct from lasting adoption |
| Commissioned projects | Lore; PostNL | Founder-led prototype commission and organizational discovery/education | Published commissioned production-build evidence remains limited |
| Studio collaborations | PostNL, supported by prior IBM Research/Bosch collaboration | Complementary co-design/facilitation and work within broader teams | Not evidence of repeated studio subcontracting or a currently completed specialist-studio engagement |
| Continuing product partnerships | Existing Practice arrangement; independent ongoing tools provide adjacent evidence | A supported commercial pathway the studio offers | Current portfolio does not substantiate a sustained commissioned product retainer; do not imply one |

The appendices provide the source basis for every case. The map distinguishes proof of capability from proof of a particular commercial arrangement.

## Five buyer journeys

The component paths below were checked through the browser: Work filters and return links, relevant case links, Practice anchors, research controls and enquiry panels. Studio’s public product entry loaded successfully. No messages, registrations or bookings were submitted.

| Buyer | Discovery and evidence | Relevant pathway | What the journey should establish | Verification / limitation |
|---|---|---|---|---|
| Founder with an uncertain idea | Home → Lore → prototype artifacts and formative finding | Prototypes & experiments / prototype sprint → contextual enquiry | The studio can define and make an idea testable before further development | Prototype section link and carried case context verified; no implied software launch |
| Studio seeking complementary capabilities | Home partnership invitation → Practice arrangements; PostNL / Canvas evidence | Studio collaborations → contact | Defined complementary contribution within a broader team is possible | Partnership arrangements and their enquiry contexts verified; distinguish PostNL partnership and prior IBM collaboration from unproven subcontracting claims |
| Product leader exploring an adjacent opportunity | Work need filters → Lore or PostNL → concrete outputs | Prototype or workflow-discovery starting point → enquiry | A bounded investigation can make an opportunity inspectable without promising an implementation outcome | Filters, return context and engagement links verified; no claim of saved internal capacity without evidence |
| Organization needing a specialized tool | Atlas/Studio → inspect live software; Sugar Creek → operational context | Product design & development → contact | Original software development and domain-informed design are visible | Studio public entry verified; authenticated canvas not tested; keep independent/prior classifications and commissioned-development gap clear |
| Potential research collaborator | Research → selected track → Canvas/Futures or open tools | Workshop/research contact or direct conversation | Substantive questions, methods and artifacts remain available for collaboration | Research track switching and gallery exploration verified; preserve inquiry without forcing commercial outcome claims |

## Presentation fixes versus evidence gaps

| Item | Resolvable through presentation | Evidence still required |
|---|---|---|
| Portfolio classification | Show existing credits on home; public-workshop label on Futures; precise prior-employer summaries | None for current classifications within existing publication record |
| Prototype/development distinction | Explicit Figma wording, prototype captions and independent software development sequence | Commissioned implementation evidence before claiming repeated delivery of usable production systems |
| Delivered work and learning | Contribution-first results; bounded observations; maps, artifacts and handoffs shown early | Broader evaluation or client feedback before claiming validated benefits |
| PostNL outcome visibility | Keep original blank canvases and clearly redrawn method; describe supported next steps | Cleared completed boards/selected opportunities and a client follow-up about what happened later |
| Lore outcome | Explain testable experience, product model and handoff | Backend/launch evidence or broader evaluation before stronger claims; later paused status cannot become a success implication |
| Prior work | Keep IBM/Research/Bosch attribution and client-authored Sugar Creek savings qualification | Pathology follow-up, implementation ownership and exact dates remain uncorroborated where noted in P |
| Research credibility | Label CHAI-DT precisely; retain questions, open tools and original workshop materials | Exact original Futures testimonial wording and permission before reinstatement; no replacement quotes |
| Ongoing relationships | Keep continuing partnership available as an arrangement | Permitted evidence of an actual sustained commissioned relationship and the ongoing work performed |

**No new permission request is needed for existing cleared names and assets.** The unresolved items concern additional evidence or material, not a reversal of December 2 approvals. Private client records, patient data, unapproved PostNL photos and uncorroborated adoption/customer claims remain excluded.

The Bridge and Wavetable are not existing routes and are deferred. No Bridge material was reviewed in this pass. Any future case requires appropriate scope/status, contribution, artifact and publication review before inclusion.

## Future portfolio development

1. Document one permitted commissioned software engagement from organizational need through implementation. Name the delivered functionality, contribution split and actual deployment state.
2. Capture an ongoing product partnership as ongoing work: responsibilities, cadence, artifacts and decisions, without treating unfinished work as complete.
3. Obtain a bounded PostNL follow-up and a cleared output artifact. Record what changed, including a decision not to proceed, rather than assuming adoption.
4. Keep original evidence links and publication decisions with each case. Collect quotation originals before adding testimonials; use client feedback with clear attribution and permission.

These are evidence-development tasks. No further broad repositioning or research-track rewrite is recommended.

## Final verification

| Check | Result |
|---|---|
| Production build | TypeScript and Vite passed. Existing bundle-size advisory remains: approximately 569 kB JavaScript / 173 kB gzip. No new performance claim. |
| Existing tests | 19 passed: attribution, form submission contract, metadata, hosted/portable navigation and legacy routing. |
| Source review | `git diff --check` passed. Independent read-only review found no material regression in case attribution or evidence boundaries. |
| Responsive pages | All 23 canonical routes checked at desktop 1280 and mobile 390 iframe widths (content widths 1274/384); no horizontal overflow. Opening captures reviewed visually; relevant changed sections checked separately. |
| Work navigation | All five filters change result counts; list/grid controls work. Product filter gives three projects; return from Lore preserves product-filter context. |
| Engagement links | All seven case links target existing Practice or speaking routes. Practice anchors land below the fixed header. Offering disclosures remain user-openable; the link does not automatically expand them. |
| Galleries and video | Lore viewer opens, advances and closes; Canvas’s 36-second video played past eight seconds without a media error and paused. |
| Product inspection | Early Atlas/Studio links rendered; Studio’s public landing page loaded. No authenticated canvas/session or new account was used. Atlas framework/source links remain unchanged. |
| Enquiry | All seven case contexts appeared correctly. Prototype, studio collaboration and ongoing-partnership panels carried their intent; closing Lore’s panel restored focus. No form submission or booking was performed. |
| Mobile/research | Mobile menu opened and navigated to Practice. Collective Intelligence selection changed its active state and displayed question. |
| Legacy alias | `/speaking/idea-lab-mastermind` resolved to `/speaking/build-your-ai-plan`. |
| Editorial integrity | Current online workshop date/price/booking preserved; unsupported Futures testimonials absent; original media and approved project credits retained. |
| Delivery scope | Review-site update only. Publish receipt/version supplied with final delivery; main-domain launch is outside this pass. |

Initial ten-dimension ratings remain in the appendices as the audit baseline. Their presentation findings have been resolved by the changes above; the source and outcome gaps listed in this report remain explicitly deferred. The preview connection interrupted once during capture and was restarted; final checks completed afterward.
