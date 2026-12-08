# Research, tools and speaking audit

Initial editorial audit · 4 December 2026 · Baseline `ebd1b8c650bf01586400794cb4ddd2b6816965d3`.

Scope: Atlas/Studio case and card; Research; Open work; all speaking detail routes and their alias. Read the supplied brief, `docs/voice.md`, `docs/work-content.md`, prior work research inventory, current casebook and original public sources. No repository edits made. Desktop/mobile screenshots, interaction checks and external Studio runtime verification belong to the parent audit and remain pending.

## Findings that affect implementation

1. **Keep the research identity and four approved tracks unchanged.** Their questions, associated projects and distinctions between inquiry, tools and commissioned work already work.
2. **Make Atlas's method-to-software development sequence explicit.** Its current case already accurately identifies an independent product and shows real interfaces. It proves technical development, not commissioned organizational delivery or adoption.
3. **Correct source-backed speaking details.** The UXLx workshop title differs from the organizer's record. CHAI-DT is a CHI workshop paper; two bios currently imply an undifferentiated CHI publication. UXLx metadata/card calls the talk a keynote without confirmation.
4. **Finish small archive cleanups.** May workshop registration FAQ and city enquiry subjects still sound current, despite accurate archive headers.
5. **Record a source gap for three Futures testimonials.** They already appear on the site, but neither the original deck nor the public searches inspected here establishes exact wording or quote-specific permission. Do not amplify them as validated evidence.

No P0 issue identified in this scope. No new research tracks, experiment routes, adoption statistics, client logos or claims of production-scale commissioned delivery are justified by this audit.

## Route inventory and page register

Eleven canonical routes and one alias in this scope. Research experiment cases `/work/collaboration-canvas` and `/work/designing-with-futures` are also existing routes; their full rubric is owned by the prior-work and commissioned-work audits. No standalone `/experiments` route exists in `ROUTE_METADATA` or the route switch. Other experiments in the inventory are not existing pages and should remain deferred.

| Page | Current purpose → intended purpose | Findings and evidence | Minimal recommendation | Priority / disposition / status |
|---|---|---|---|---|
| `/work/ai-interaction-atlas` — AI Interaction Atlas & Studio | Independent open framework and canvas → original methodology developed into usable software | Clear role, real interface images, published tool/source links; lacks the concise framework-to-package-to-product sequence documented in S1/S2. General design rationale appears under “What we learned.” | Add development sequence; make live software inspectable early; describe design rationale without implying evaluated benefits. Keep independent attribution. | P1 / Refine / Pending |
| `/research` — Research | Research questions and investigations → substantive independent inquiry connected through artifacts | Four specific tracks, changing questions and linked cases; Canvas prior-work credit, Futures workshop artifacts and CHAI-DT link. No claims of validation or ROI. S3 supports workshop-paper status. | Retain content and tracks. Optional precise resource label: “Workshop paper · 2023 · Prior work at IBM.” | P2 / Retain / Pending visual verification |
| `/tools` — Open work | Atlas and Studio available to use → inspectable independent software and methods | Clear distinction between “open framework” and “working software”; real screenshots, direct live links and contextual team enquiry. S1/S2 support build. Do not infer Studio is open-source from Atlas's repository license. | Retain. Verify external Studio entry point works; no need to add another demo, metrics or explanatory section. | P2 / Retain / Pending runtime verification |
| `/speaking` — Talks & workshops | Current events, archive and private sessions → discoverable learning engagements with reliable status | Dec 16 online event is current as of Dec 4; date filtering moves completed sessions to past, expired city windows are excluded. UXLx card data calls talk a “keynote.” | Replace “keynote” with “talk”; retain event hierarchy and current booking pathways. | P1 / Refine / Pending |
| `/speaking/ai-as-design-material-online` — AI as a Design Material, Dec 16 | Book a scheduled online workshop → clear forthcoming event and intended learning outcomes | Dec 16, 10 AM–1 PM CST, three hours, $120; outcomes framed as intended learning, not achieved client results. Bio says “published at CHI 2023” and credential “CHI 2023 published research.” S3 is more precise. | Change both credential descriptions to CHI workshop wording. Preserve event details and Luma booking link. | P1 / Refine / Pending |
| `/speaking/ai-as-design-material` — AI as a Design Material, Europe archive | Retrospective workshop information and future private enquiries → clearly archived May sessions | Archive hero, closed registration, past-event labels and historical pricing note are already clear. Co-facilitator credited. FAQ still offers €35 tickets and invoicing “before the event.” Same CHI wording issue as online page. | Correct CHI wording. Remove obsolete ticket/invoice FAQ from archive or label strictly as historical. Retain workshop-format FAQ and private enquiry. | P1 credential; P2 archive / Refine / Pending |
| `/speaking/build-your-ai-plan` — Build Your AI Plan | Chamber workshop archive and private team enquiries → concrete workshop scope without unsupported downstream results | Official Chamber listing S6 supports session date, program and one-page plan. Site correctly labels archive and no longer claims participants ship within 30 days. | Retain. Do not re-import the Chamber listing's unsupported “most attendees” outcome claim. | P2 / Retain / Pending visual verification |
| `/speaking/idea-lab-mastermind` — legacy alias | Resolve old links → canonical Build Your AI Plan route | `canonicalPath()` maps to `/speaking/build-your-ai-plan`; route handling replaces path. No separate content. | Retain alias, verify navigation and canonical metadata. | P2 / Retain / Pending runtime verification |
| `/speaking/uxlx-2026` — UXLX 2026 | Conference participation and team invitation → source-backed record of delivered talk/workshop | Past-tense hero is correct. Workshop title differs from S4; talk title extended beyond S5. Metadata says keynote. Current program URL cannot be verified from text retrieval; official recaps are available and describe actual sessions. | Use official titles, “talk” rather than “keynote,” and archive recap links. Remove obsolete “Say hello at UXLX” email subject. | P1 / Refine / Pending |
| `/speaking/designing-with-futures` — An Intro to Designing with Futures | Rich workshop artifact archive → inspectable participatory investigation | Concrete fictional artifacts, workbooks, participant notes, timelines and explicit fictional civic agency. “What I’m carrying forward” appropriately frames reflection. Three named testimonial originals were not found; see S7 and gap log. | Retain artifacts, fictional framing and credits. Verify exact testimonial originals/permission before using as stronger proof; do not invent replacement quotes. Keep outcome at workshop materials/interpretations/timelines. | P1 quote gap; P2 rest / Refine / Pending |
| `/speaking/barcelona-2026` — Barcelona collaboration archive | Past availability window plus future formats → historical offer, not claim of a delivered city commission | “Past collaboration window” is explicit. “Looking for” metadata and dated expression-of-interest email subject remain prospective. No evidence of a delivered Barcelona workshop is claimed. | Change metadata label to “Potential collaborators”; use an undated collaboration enquiry subject. Preserve archive status. | P2 / Refine / Pending |
| `/speaking/berlin-2026` — Berlin collaboration archive | Past availability window plus future formats → historical offer, not claim of a delivered city commission | Same shared template and status issue as Barcelona. No invented past delivery. | Same shared-template cleanup. | P2 / Refine / Pending |

## Atlas/Studio: ten-dimension rubric

| Dimension | Rating | Finding | Specific remediation |
|---|---|---|---|
| Opportunity | Adequate | “Everyone describes the system differently” identifies the practical coordination problem. It does not yet make the independently identified practice gap distinctive. | One sentence: the need was a shared language for describing people, AI, information and system conditions beyond model/tool selection. |
| Difficulty | Adequate | Complexity is implicit in the interacting roles/data/constraints. | Explain the design task of turning a taxonomy into a canvas people can construct and inspect; no generic “complex AI” language. |
| Contribution | Strong | “I created an open taxonomy… then designed and developed a canvas tool” and independent-product credit are clear. | Preserve attribution; do not relabel as a commissioned case. |
| Integration | Adequate | Framework creation, interaction design and development are named and visible. S2 gives a stronger concrete sequence. | Briefly state framework → reusable package → Studio canvas. Avoid a capability-badge list. |
| Tangibility | Strong | Hero map, patterns page, node details, example board and live tool/repository links. | Bring “Try Studio” near the first software image if shared case layout permits. Keep gallery; no synthetic screens required. |
| Outcome | Adequate | Published framework and working tool are concrete delivered outcomes. No client adoption or commercial-results claim. | Keep published software as the result. Do not promote S2's brand/adoption assertions without corroboration. |
| Evidence | Adequate | Public repository plus casebook support authorship/development; live URLs exist. Runtime behavior not inspected in this audit. General learning statement is design rationale rather than an evaluation result. | Verify live tool; write reflection as an explicit design decision or intent, not empirical validation. |
| Commercial relevance | Adequate | Demonstrates developing a specialized tool from a method. Practice correctly labels linked proof “Independent work.” Current enquiry CTA “Map an AI experience” narrows it to a workshop-like service. | Consider “Develop a specialized tool” as enquiry text; keep “Try Studio” as separate product-use link. No claim of repeated commissioned software delivery. |
| Editorial quality | Adequate | Concise and artifact-rich. “Working canvas,” “framework,” “map” and publication recur across intro/result/next. | Replace one repeated paragraph with concrete development sequence. Keep overall length similar. |
| Permissions | Strong within documented scope | `docs/work-content.md` explicitly permits independent-product framing and cleared Atlas/Studio image pack; excludes adoption/customer logos. | Preserve restriction; do not add client boards, private datasets or user logos. |

### Atlas/Studio card audit

Current card title: “AI Interaction Atlas & Studio.” Description/title: “Mapping how people and AI work together.” Result: “Published an open framework and a working system-mapping tool.” Credit: “quietloudlab · Independent product.” Image: actual Studio map. Categories: product, experience, team. Destination: `/work/ai-interaction-atlas`.

**Disposition: refine lightly.** Keep name, imagery, independent credit and destination. Suggested result: **“Developed an open interaction framework and a working canvas for mapping AI experiences.”** “Developed” makes the making explicit while remaining supported. The present result is already defensible, so this is P2 if other cards need more urgent correction. Keep its position as independent-development proof alongside commissioned Lore/PostNL, not ahead of commissioned work merely because it is software.

## Minimal implementation copy

### Atlas intervention — `src/workData.ts:96`

Proposed:

> I developed a shared vocabulary for human–AI interaction, published it as an open framework and reusable package, then designed and built Studio around it. The canvas connects human actions, AI capabilities, data and system conditions in a map people can examine together.

Source S1 demonstrates the package; S2 documents the sequence. This describes actual making without claiming a validated improvement in team performance.

### Atlas reflection — `src/caseStory.ts:7`

Proposed:

> The design centers on relationships between human actions, AI capabilities, data and constraints. Making those relationships visible gives people specific decisions to examine, rather than starting with the choice of a model or tool.

Prefer case-specific heading **“The design decision”** or **“What the tool makes visible”** rather than “What we learned” if no evaluation record is available. Do not change every case's heading to solve this one issue.

### CHAI-DT credential — `src/main.tsx:1604,1607,1998,2001`

Replace clause “research on human–AI co-creativity published at CHI 2023” with **“a paper on human–AI co-creativity presented at the CHI 2023 Generative AI and HCI workshop.”**

Replace credential **“CHI 2023 published research”** with **“CHI 2023 workshop paper.”**

Optional consistent `/research` resource label: **“Workshop paper · 2023 · Prior work at IBM.”** These are precision edits, not changes to research positioning.

### UXLx — `src/main.tsx:736,1047–1158`, `src/metadata.ts:24`

- “keynote” → **“talk”** in card summary and metadata.
- Talk title → **“The Wobbly Chair.”**
- Workshop title → **“Designing AI Experiences for Human Agency”** with **“A Systems Framework for Human-AI Collaboration”** retained as subtitle if required for layout.
- Talk source → https://ux-lx.com/articles/uxlx-2026-wrap-up-talks-day-notes
- Workshop source → https://ux-lx.com/articles/uxlx-2026-wrap-up-masterclasses-workshops
- Link label → **“Read the organizer’s recap.”**
- Email subject → **“UXLx talk and workshop enquiry.”**
- Exact “45–60 min” talk duration is not confirmed by the sources inspected. Remove the number or verify against the original program; retain “Talk · Main stage” only if original program supports stage placement. The event dates and workshop are otherwise corroborated.

### Archive microcopy

`src/main.tsx:1248–1270,1660`: On the Netherlands archive, exclude the questions about qualifying for a €35 ticket and arranging an invoice before the event. Keep historical price block already labelled clearly; keep format/preparation questions if useful. Current online FAQ uses its own array and should remain unchanged.

`src/main.tsx:2581,2623`: Change “Looking for” to **“Potential collaborators”** and remove the expired dates from city enquiry subjects. Do not change the status to current availability or convert these offers into past client engagements.

## Source and restriction register

**S1 — Public Atlas source repository.** https://github.com/quietloudlab/ai-interaction-atlas . README calls it **“A shared language for designing AI experiences”** and documents installing `@quietloudlab/ai-interaction-atlas`. Authorship and public taxonomy/package are corroborated. The repository license applies to this framework; it does not establish that the separate Studio application is open source. Repository text describing Atlas as not itself a canvas should not be confused with Studio.

**S2 — Current casebook, slide 13.** https://docs.google.com/presentation/d/14_QzL8_kxCcqCYX3NSqHURxgOcyf2fknAftokPdKG7M/edit . Slide object `h430a12dd63f17961_0_56`. Owner's original material says **“framework to npm package to production SaaS — launched March 2026”** and **“In-house product build - 2026.”** Supports the making sequence and independent status. Treat its named-company/adoption assertions as uncorroborated for public site use. This audit does not validate production readiness, security, reliability or organization-wide adoption.

**S3 — CHAI-DT original paper.** https://arxiv.org/html/2305.03852v1 . Footnote states **“a paper originally presented at the ACM CHI 2023 Generative AI and HCI workshop.”** Supports workshop-paper wording, not an unqualified inference of a main CHI proceedings paper. Research authorship remains prior work with IBM Research.

**S4 — UXLx organizer workshop recap, 3 June 2026.** https://ux-lx.com/articles/uxlx-2026-wrap-up-masterclasses-workshops . Official title: **“Designing AI Experiences for Human Agency: A Systems Framework for Human-AI Collaboration.”** Describes Brandon's workshop, mapping creative action, AI capabilities, information and interaction roles. Supports delivered workshop scope; not long-term participant/business outcomes.

**S5 — UXLx organizer talk recap, 21 May 2026.** https://www.ux-lx.com/articles/uxlx-2026-wrap-up-talks-day-notes . Lists **“The Wobbly Chair — Brandon Harwood.”** Describes design legibility, institutional narrowing and imagination. The source calls these talks; no keynote designation verified. It is a better current source than an unverified old speaker URL.

**S6 — Greater East Dallas Chamber original event listing.** https://business.eastdallaschamber.com/gedcc-calendar/Details/build-your-ai-plan-a-hands-on-workshop-for-business-leaders-1727532?sourceTypeId=Hub . Supports August 20, 2026 session and intended one-page workflow plan. Its claim that most attendees ship within 30 days is not independently supported; current site rightly excludes it. A program listing establishes offered scope, not measured downstream success.

**S7 — Futures existing publication/materials.** Existing `/speaking/designing-with-futures`; workshop deck inspected by the commissioned-work auditor; `docs/work-content.md`; existing public quietloudlab recap. The repository explicitly labels the agency fictional. No exact original found for the three attributed testimonials after targeted searches in two search engines. Prior site presence is not itself proof of a quotation's original wording or publication permission. Keep this as an unresolved source gap, not an accusation that quotations are false.

**S8 — Prior inventory and publication record.** `quietloudlab-work-research.md`, Library ID `libfile_fde3_f-d1d03fc2faec8191b09c07ec7bccb669_9abf624320ec8191a3be88a16fc777fe`; `docs/work-content.md`; `docs/voice.md`. These guide evidence and cleared assets, but original external records take precedence for titles and factual claims. Current research direction and later user-approved service names take precedence over superseded service names in voice.md.

## Verification gaps to carry forward

- Live https://ai-interaction.com and https://studio.ai-interaction.com return JavaScript application shells to text retrieval. Repository/casebook evidence supports shipped artifacts; no functional test was performed here.
- Source-specific Futures testimonials: exact originals and permission remain unverified. Preserve established artifacts/photography under existing publication record; do not make an invented permission assumption for additional material.
- Do not equate interest in Barcelona/Berlin collaborations with a completed engagement.
- Keep hypotheses/questions on Research distinct from case observations and client results. No rewrite of the approved research tracks is warranted.
- Screenshots, responsive layout, keyboard behavior, direct routes/alias and inquiry context are pending the parent's verification.

