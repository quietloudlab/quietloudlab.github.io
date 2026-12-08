# Final commercial pass — December 2, 2026

## Changes

- Added a homepage partner entrance immediately after the commercial offerings, linking to `/practice#studio-partners`.
- Made the prototype sprint the first and visually strongest starting engagement, followed by workflow discovery and a team workshop.
- Added restrained filled commercial actions and clearer expectations on Contact.
- Added optional landing-page, external referring-domain and campaign attribution to contact and newsletter submissions. Existing enquiry context is preserved; every form instance has a submission reference.
- Added a privacy notice for Formspark, Fathom, Cal, fonts and hosting; linked it from forms and the footer.
- Used React-generated unique form IDs and removed competing page metadata effects in favor of `src/metadata.ts`.

## Confirmations

Brandon explicitly confirmed that Lore and PostNL are both cleared for named public case studies on December 2, 2026. The content provenance record has been updated.

The current strategy résumé supports the existing IBM timeline: “Oct 2016 – Feb 2021” for the Industry Engineering Lab and “Feb 2021 – Oct 2025” for the Innovation Studio. The About page's 2016–2025 span is consistent. No dates were changed.

## Verification

- Production build passed. All 19 automated form, navigation, metadata and attribution checks passed.
- Browser review covered the changed desktop layout, homepage navigation at 390px and 320px, prototype prominence and contact form at 390px, and the privacy page at 768px. No horizontal overflow was observed in the narrow homepage or tablet privacy checks.
- The homepage collaboration link opened the correct Practice section below the fixed navigation. Contact and Privacy had correct route-specific canonicals. No duplicate IDs appeared on Contact.
- One authorized contact test and one newsletter test were submitted using Brandon's address. Both Formspark notifications reached the inbox on December 2, 2026. Both retained the QA campaign fields. The contact notification retained `landing_page: /` with `enquiry_page: /contact`, confirming attribution survives client-side navigation.
- The contact test was labeled `QLL-V8-20261202`; both used `utm_campaign: controlled-test-20261202-v8`. Exclude these from commercial reporting. Do not count them as opportunities or subscribers acquired.
- The booking dialog loaded Brandon's calendar and available times. No booking was created.

## Attribution scope and CRM handoff

Attribution is kept in memory for the current page load and subsequent client-side navigation. Reloading, closing or reopening the page resets it. There is no cookie, local storage or cross-visit identity. Visitors can omit the optional visit details at submission. Only known site paths, external referring hostnames and bounded campaign labels are included; arbitrary URL query strings are not sent.

The `lead_id` identifies a form instance and remains stable on retry. It is not a persistent visitor identifier or a server-enforced deduplication guarantee. A new form mount generates a new reference.

For a future Attio integration, copy `lead_id`, `landing_page`, `referring_domain`, the `utm_*` fields, `context` and `enquiry_page` into the enquiry record. Qualification status and won revenue must come from the actual opportunity and deal record. No Attio records or automations were created in this pass.

## Remaining deployment checks

- Fathom pageview and conversion ingestion still needs confirmation in the owner's dashboard. Localhost is intentionally excluded.
- The newsletter test verifies signup capture and owner notification, not downstream mailing-list membership, confirmation messages or future dispatch delivery. The UI therefore says “Signup received.”
- A future main-domain build must explicitly set `SITE_ORIGIN=https://quietloudlab.com` and `SITE_INDEXABLE=true`. This review build retains its review origin and `noindex, follow`.
- The main domain and original GitHub repository have not been updated. Prerendering, route splitting, additional research artifacts and richer case-study media remain separate work.
