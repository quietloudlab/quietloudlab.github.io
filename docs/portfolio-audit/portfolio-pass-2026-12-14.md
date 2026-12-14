# Portfolio & editorial pass — evidence record

December 14, 2026. Baseline: December 14 V2 (PR #3 head, `b798977`). Review configuration unchanged: noindex, review-origin canonicals, no production deployment.

This pass revises the seven existing case studies around design decisions, adds Otherside Journal, and connects cases to research tracks, offerings and enquiries. It adds no outcome, metric, testimonial, client artifact or adoption figure.

## Otherside Journal — sources

Private repository `quietloudlab/othersidejournal`, reviewed at `codex/onboarding-accessibility-performance` (`6161796`, December 9, 2026). `main` (September 17) is behind the working branches.

| Claim on the site | Source | Boundary kept |
|---|---|---|
| Capture asks for no decisions; titles, elements and questions arrive later | `CLAUDE.md` §1, §4.1 | — |
| Dim voice screen; whole screen stops recording; typing is first-class | `CLAUDE.md` §4.1, §9 step 6; screenshot `phase3-voice-start` | Simulator lacks speech assets; live transcription verified on device separately |
| Interruptions keep recognized words; unfinished dreams can be resumed | `CLAUDE.md` §4.1 (recoverable draft, 2026-11-10) | — |
| Verbatim voice transcript kept; cleanup limited to case and whitespace; titles/elements source-extractive; user edits final | `CLAUDE.md` §3, §4.1, §5.5 | “Deliberately sacrifices fluent rewriting” is the spec’s own trade-off |
| Imports commit only source-verified spans; exports carry original text | `CLAUDE.md` §4.6; `Review/RELEASE_READINESS.md` R06 | — |
| Recurring = 3 distinct dreams; connection = pair in ≥2 dreams; observations only | `CLAUDE.md` §2, §4.4; `ENRICHMENT_REFLECTION_IMPORT.md` R23 | No claim that recurrence is meaningful |
| One question about an app-selected passage; model never supplies quotations; questions withheld when ungrounded, uncertain or denied | `CLAUDE.md` §4.5, §5.5 | Quality limits remain (`RELEASE_READINESS.md` R17) |
| On-device speech and language models; on-device store with complete file protection; no servers, accounts or analytics | `CLAUDE.md` §5.1–5.2; in-app privacy screen; self-containment test; physical Complete-protection check (`RELEASE_READINESS.md`, Dec 6 privacy correction) | Phrased as “in the current build”. No “complete privacy”, App Store or privacy-label claim |
| Lock, JSON/Markdown/PDF export, erase | `CLAUDE.md` trust surface; screenshots | — |
| >600 package tests and a UI suite, as of Dec 8 | `PHASE3_1_RECOVERY_DEVICE_QUALIFICATION.md` (606 functions / 1,098 cases; 112 UI methods) | Final full UI rerun was interrupted; site says “a UI test suite”, not “all pass” |
| Developer-phone testing of protection, notifications, recovery | `RELEASE_READINESS.md`, Phase 2.1 and 3.1 reports | Not distribution acceptance |
| Study prepared, not run; not released | `USABILITY_TEST_PROTOCOL.md` (“No participants have been recruited and no build has been distributed”) | No claim about recall, introspection or well-being |
| Period “2024–present” | `CLAUDE.md` §5.4, design tokens (2024 Figma, 2024 SQLite schema) | Confirm with Brandon |

**Interaction model table** (Capture / Recognition / Exploration / Reflection) was checked against `CLAUDE.md` §3 and §4. “Provide material or prompts” was narrowed to “asks one open question about a passage”, which is what the app does.

**Screenshots.** Fourteen original simulator exports from `Review/Evidence/phase3-*` (iPhone 17e Simulator, iOS 26.5). The Phase 3 report states: “These images contain synthetic journals only. Screenshots are original tool exports, not edited mockups.” Resized to 900 px wide WebP; the hero is a composite of three unedited screens on the app’s base colour `#150C23`. No private entries.

**Not used.** Screen recordings (none found in the repository). The Studio dream-journal map was **not** connected to Otherside: it includes a cost-budget constraint and routes transcription into a typed entry, which does not match the current on-device, draft-based capture. It remains in the Atlas case as an example board.

## Existing cases

- **Atlas & Studio.** Six dimensions and four layers taken from the public repository README and `data/layers.ts` (AI/human/system tasks, data artifacts, constraints, touchpoints; inbound/internal/outbound/interactive). The `ai-patterns` screenshot matches. No counts or adoption figures (none with dated analytics). Atlas described as open source; Studio not described as open source.
- **Lore.** `prototype-anchors.webp` restored to the narrative. Anchors and Library–Memory–Lore wording come from the existing artifacts (C S1–S3). Proposed AI roles described as prototype intent, “rather than a working AI backend” (C S1). Formative walkthrough finding kept as one observation (C S4).
- **Collaboration Canvas.** Learning passage restored (it was dropped by the old Canvas-only branch) and kept separate from the authorship section. “Recording expectations, misalignments, discoveries and feedback” is from P S3. Prototypes labelled research prototypes.
- **PostNL.** Four opportunity areas unchanged. **Gap:** the “chatbot premature without a knowledge foundation” point was not found in the debrief transcript or audit records and has no publication clearance. Omitted.
- **Sugar Creek.** $10,000/month kept as a brewery-reported outcome of the wider IBM/Bosch project.
- **Pathology.** Explicitly states no implementation or outcome claim.
- **Futures.** Method steps from the original deck (C S7); six-group timeline outcome unchanged; testimonials still withheld.

## Structural changes

- `caseStory.tsx` is now chapter-based. Figures are referenced by source path, and any passage without a following gallery renders after the gallery, so regrouping cannot silently drop narrative. `tests/portfolio.test.mjs` checks routes, stories, card copy, related links, research tracks and that every referenced image exists.
- Research tracks moved to `RESEARCH_TRACKS` in `workData.ts`; case pages link to `/research#<track>`, which opens that track.
- Practice offerings show multiple labelled proofs (independent product, commissioned product definition, prior work at IBM, commissioned/public workshop).

## Outstanding

1. Brandon to confirm Otherside on the homepage now (the brief allows it once case and media are complete; recordings are still absent).
2. Confirm the Otherside period (2024–present) and whether the private repository should ever be linked.
3. PostNL chatbot point: needs a source and client permission before use.
4. Adoption figures for the Atlas: none published until dated analytics exist.
5. Otherside screen recordings of capture and reflection would strengthen the case.
