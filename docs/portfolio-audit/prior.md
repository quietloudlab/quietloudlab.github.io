# Prior-work audit — Sugar Creek, Collaboration Canvas, Pathology

December 4, 2026. Initial audit only; no site changes made. Reviewed current `src/workData.ts`, `src/caseStory.tsx`, shared case/card templates, `docs/voice.md`, and `docs/work-content.md`. Browser baselines are handled separately by the lead agent. Ratings below concern the existing content and source evidence, not unperformed visual or runtime checks.

## Source register

| Ref | Source inspected | What it supports / limits |
|---|---|---|
| S1 | [Brandon's Sugar Creek case](https://www.bah.design/sugar-creek) | Research, lead UX/UI role, work with lead developer, dashboard design, validation and handoff. Exact role wording includes “primary responsibility for analyzing user needs.” It does not establish quietloudlab as the supplier. |
| S2 | [Joe Vogelbacher's account on Bosch](https://www.bosch-softwaretechnologies.com/en/explore-and-experience/ai-and-iot-help-perfect-sugar-creeks-brew/) | Client-authored corroboration of IBM/Bosch system, bottling corrections and savings. Quote: “saved us more than $10,000 per month.” This is the combined project outcome, not design-only attribution. |
| S3 | [Brandon's Collaboration Canvas case](https://www.bah.design/collab-canvas) | IBM Research collaboration, successive prototypes, workshop observations, revised interaction design and use in IBM workshops. Quote: “recording their expectations, misalignments, discoveries, and feedback.” Do not transfer unmeasured claims about increased business or better-rated workshops into this site. |
| S4 | [CHAI-DT paper](https://arxiv.org/abs/2305.03852) | Brandon-authored prompting research and experiments, submitted May 5, 2023. Supporting research context, not evidence of deployed Canvas features or measured business impact. |
| S5 | [Case Study – Pathology, slide 9](https://docs.google.com/presentation/d/1rTz01rzd2-hVgozO-lNuIPXmiVh8iE_2It9BIH-4wb0/edit) | Five-hour workshop; pathology, billing, leadership; information breakdowns and four opportunities. Exact phrase: “We facilitated a 5-hour workshop.” Internal authored account, not public client confirmation or permission to disclose client. |
| S6 | [Current casebook, Pathology slide 11](https://docs.google.com/presentation/d/14_QzL8_kxCcqCYX3NSqHURxgOcyf2fknAftokPdKG7M/edit#slide=id.h430a12dd63f17961_0_35) | Same workshop and immediate outputs. Retrieved current text also makes later auditor/daily-use claims; these remain uncorroborated by original follow-up and must stay excluded. |
| S7 | [Prior work research, December 1](https://chatgpt.com/library?file_id=libfile_fde3_f-d1d03fc2faec8191b09c07ec7bccb669_9abf624320ec8191a3be88a16fc777fe&account_id=personal) | Prior evidence assessment and original-source map. States that original Pathology client follow-up was not located; exact dates remain uncertain. |
| S8 | [Prior work inventory](https://chatgpt.com/library?file_id=libfile_fde3_f-f0ad1bc81ff48191950ecc22233618e2_9abf624320ec8191a3be88a16fc777fe&account_id=personal) | Classification, role, sources and limits. Superseded on later image/publication clearances by repository records. |
| S9 | Repository `docs/work-content.md` and `docs/image-pass.md` | Existing publication boundaries and asset provenance. Retain current cleared/public images; no new private source screenshots proposed. |

Public sources were read directly, not only search snippets. S1/S2/S3 are author/client accounts; claims should retain that attribution. Library and Drive links belong in the audit, not public case-study source lists where they expose private materials.

## Page-level register

| Page | Current purpose | Intended purpose | Findings | Evidence | Recommended changes | Priority | Disposition | Status |
|---|---|---|---|---|---|---|---|---|
| `/work/sugar-creek` — Helping a brewery understand its production losses | Research, dashboard and reported wider-project savings | Show operational understanding becoming a usable interface, with clear individual contribution | Strong client outcome and early imagery. Summary uses ambiguous “we”; card/result leads with money while Brandon's deliverable is less prominent. On-site research → developer collaboration → validation could be clearer. | S1, S2, S7–S9 | Make summary explicitly first-person IBM work; foreground research/dashboard/handoff in result; retain correctly credited savings in outcome and quote. Add concise iteration detail only if it replaces repeated copy. | P1 | Refine | Pending |
| `/work/collaboration-canvas` — Exploring how AI can support creative collaboration | Prior IBM interaction research and workshop use | Show workshop findings materially changing an unfamiliar interaction paradigm | Video is early and tangible. Current result emphasizes use but says little about the design decisions. Research findings recur in several passages. IBM attribution is already visible. | S3, S4, S7–S9 | Foreground workshop-tested prototypes and revised interactions in result. Clarify lead design/IBM Research collaboration in summary. Preserve video and findings; trim duplicated explanation rather than append another methodology section. | P1 | Refine | Pending |
| `/work/pathology` — Understanding where a pathology workflow breaks down | Confidential IBM workshop and four opportunities | Show problem discovery before committing to an AI intervention | Anonymity and redrawn schematic are appropriate. Immediate output is bounded. The difficulty is somewhat abstract (“information broke down”). No original client follow-up is available. | S5–S9 | Add incomplete reports/coding uncertainty to summary or investigation; foreground shared map plus four opportunities in result. Retain five-hour fact if desired. Do not add the later auditor or usage claims. | P1 | Refine | Pending |

## Sugar Creek rubric

| Dimension | Rating | Explanation / remediation |
|---|---|---|
| Opportunity | Strong | Bottling losses and the brewery's need to act are concrete. Retain. |
| Difficulty | Adequate | Question is clear; specific fill-level rework appears in sources but not current narrative. Optional one concise operational example, not a new process section. |
| Contribution | Adequate | Metadata correctly names lead UX/UI, research, handoff and IBM/Bosch. Change introductory “we helped” to “At IBM, I led…” to avoid quietloudlab attribution. |
| Integration | Adequate | Research and dashboard are linked. Explicitly connecting work with the lead developer and validation would show integration through action. |
| Tangibility | Strong | Bottling context, dashboard detail and interface gallery appear early; existing captions distinguish prior work. No new visuals needed. |
| Outcome | Strong | Client-authored savings corroboration is available. Keep qualified team attribution. Top result should also identify actual contribution. |
| Evidence | Strong | Detailed practitioner account plus client-authored Bosch account support the current core claims. Exact project dates remain unresolved. |
| Commercial relevance | Strong | Demonstrates how operational observation informs a specialized tool. It supports research/design collaboration, not an assertion that quietloudlab alone developed the system. |
| Editorial quality | Adequate | Repeated savings and repeated operational research descriptions can be reduced. Retain title, visual sequence and concise inquiry. |
| Permissions | Adequate | Published sources and repository image-clearance record cover existing material. No new private assets or client detail proposed. Publication permission is not independently re-established by public availability alone. |

### Sugar Creek card

- Title: retain; it states a concrete operational question.
- Description/result: change money-first result to contribution-first copy below; keep savings in the detailed case.
- Imagery: retain bottling equipment and dashboard composite; it is more explanatory than decorative.
- Attribution/classification: retain **Brandon at IBM · With Bosch**; classify as selected prior work, never a quietloudlab commission.
- Destination: retain `/work/sugar-creek` and originating filter context.
- Filters: direction + experience remain defensible. No need to add a development filter merely to imply ownership of implementation.

### Minimal proposed Sugar Creek edits

1. Summary: **“At IBM, I led on-site research and dashboard design to connect bottling data to the decisions the brewing team needed to make.”**
2. Result: **“Delivered bottling-workflow research, dashboard design and a development handoff for the IBM/Bosch project.”**
3. Replace, rather than append to, repetitive intervention copy with: **“I observed the bottling process and interviewed the brewing team, then worked with the lead developer on dashboard concepts. We reviewed the designs with the brewery before the development handoff.”**
4. Retain client quote and wider-project savings qualification. No additional numerical claims.

## Collaboration Canvas rubric

| Dimension | Rating | Explanation / remediation |
|---|---|---|
| Opportunity | Adequate | Creative collaboration is clear; organizational setting is visible through metadata and result. Could bring IBM workshop context into summary. |
| Difficulty | Adequate | Control/attribution question is clear. Tension between constrained prompts and free exploration is documented and should stay specific. |
| Contribution | Strong | Lead design and iterative research are named, with IBM Research credited. Avoid changing this to sole software delivery. |
| Integration | Strong | Workshop observations directly inform free-form input, existing artifacts and attribution treatments. |
| Tangibility | Strong | Early playable prototype demonstration and selected/clustering image make the intervention visible. Retain prototype captions. |
| Outcome | Adequate | Workshop use is supported by the author's public case. Make the revised interactions visible in top result; do not claim measured productivity. |
| Evidence | Adequate | Public detailed case and research paper support investigation. Feature-level deployment status and business results are not independently corroborated. |
| Commercial relevance | Strong | Supports prototyping, interaction design and specialist research collaboration; it is prior employment, not direct proof of a commissioned quietloudlab software project. |
| Editorial quality | Adequate | Repeated references to free-form inputs and AI attribution can be tightened. No need for additional capabilities labels. |
| Permissions | Adequate | Existing public video/stills and repo provenance support retaining the current assets. No new IBM materials proposed. |

### Collaboration Canvas card

- Title: retain; communicates the research purpose.
- Result: specify prototypes and revised interaction decisions, not only workshop use.
- Image: retain demonstrated clustering/attribution frame.
- Attribution/classification: retain **Brandon at IBM · With IBM Research**, selected prior work.
- Destination: retain `/work/collaboration-canvas`; video stays on the case.
- Filters: product + experience fit the evidence. This is useful supporting evidence for prototype/experimental engagements and design within a larger team.

### Minimal proposed Canvas edits

1. Summary: **“With IBM Research, I led workshop research and interaction design for an AI-enabled whiteboard used in IBM co-creation workshops.”**
2. Result: **“Workshop-tested prototypes and revised interactions for free-form input, existing artifacts and clearer AI attribution.”**
3. Preserve result in the closing passage that the whiteboard was used in IBM workshops; retain qualification of the recorded video as a prototype.
4. Avoid new feature-completion, ROI, adoption-scale or productivity statements. If a stronger implemented-feature claim is desired, obtain feature-level confirmation first.

## Pathology rubric

| Dimension | Rating | Explanation / remediation |
|---|---|---|
| Opportunity | Adequate | Billing friction is clear; briefly naming incomplete reports/repeated corrections would establish why it mattered. |
| Difficulty | Adequate | Cross-functional information handoffs are visible but abstract. Name coding uncertainty or missing order data using the existing evidence. |
| Contribution | Strong | Workshop design/facilitation, prior IBM role and confidential client are correctly stated. |
| Integration | Adequate | Links domain perspectives, workflow discovery and AI opportunities; no need to pretend this was a development engagement. |
| Tangibility | Adequate | Redrawn four-step workflow is understandable and safe, though less evidentially rich than original outputs. Keep its “Redrawn” label; defer richer original artifacts until reviewed/redacted. |
| Outcome | Strong | Current public claim stays at shared problem model + four opportunities, which original materials support. |
| Evidence | Adequate | Original internal decks support immediate deliverables and five-hour duration. Later tool use is self-reported and lacks original follow-up. |
| Commercial relevance | Strong | Answers “Can you find a useful intervention before we build?” Supports workflow discovery and team workshops. |
| Editorial quality | Adequate | Clear and concise but general. Improve one specific difficulty sentence; no new methodology block needed. |
| Permissions | Adequate | Client anonymity and absence of patient data are preserved. Current redrawn schematic is safer than private screenshots. Exact date and new asset approval remain deferred. |

### Pathology card

- Title: retain; clearly names a workflow problem.
- Result: foreground shared map and four opportunities rather than workshop duration; duration can remain in body.
- Image: retain redrawn schematic, with explicit redrawn label.
- Attribution/classification: retain **Brandon at IBM · Client confidential**, selected prior work.
- Destination: retain `/work/pathology` and context-aware enquiry.
- Filters: direction + team fit delivered discovery/facilitation. Do not categorize as completed product development.

### Minimal proposed Pathology edits

1. Summary: **“At IBM, I brought pathology, billing and leadership together to trace the information gaps behind incomplete reports and repeated corrections.”**
2. Result: **“A shared workflow map and four intervention opportunities, defined with pathology, billing and leadership.”**
3. Existing intervention and four outputs can remain. Retain “five-hour” in the intervention: both original deck and current casebook support it, despite older proposal variants saying six.
4. Keep explicit discovery-only outcome boundary; no auditor build, daily-use, user count, error-reduction or time-savings claims.

## Cross-case decisions and gaps

| Issue | Presentation can resolve? | Next step |
|---|---|---|
| Ambiguous “we” on prior IBM work | Yes | Use “I” for Brandon's contribution and name collaborators. |
| Results emphasize scale or use rather than actual delivered contribution | Yes | Contribution-first result lines; retain qualified external outcomes deeper in case. |
| Repetition across intervention/learning/next passages | Yes | Replace duplicated explanation, preserve concrete observations. |
| Lack of standalone commissioned platform-development evidence in these three cases | No | These are prior-work examples. Do not reclassify them or strengthen promises by rewriting attribution. |
| Exact Sugar Creek/Pathology dates | No | Keep “Prior work at IBM” until dated original records are located. |
| Pathology downstream auditor/adoption | No | Obtain original client follow-up and permission; continue to exclude now. |
| Canvas implemented vs designed advanced features | No | Confirm feature-level implementation before adding such claims. Existing recorded prototype actions can remain. |
| Additional private original visuals | No | Review redaction and asset clearance first. No new assets required for this pass. |

No new case pages or confidential client claims are recommended. All three existing pages merit refinement rather than restructuring or removal.
