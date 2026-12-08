export const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'] as const;
export type VisitAttribution = Record<string, string>;

// Keep the first landing context in memory for this page load, including SPA
// navigation. No cookies, browser storage, fingerprint or cross-visit identity.
export function captureVisit(href: string, referrer: string, knownPaths: string[], now = new Date()) : VisitAttribution {
  const result: VisitAttribution = { attribution_scope: 'Current page load and subsequent navigation', landed_at: now.toISOString() };
  try {
    const url = new URL(href);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    result.landing_page = knownPaths.includes(path) ? path : '(other page)';
    for (const key of CAMPAIGN_KEYS) {
      const value = url.searchParams.get(key)?.trim();
      // Campaign labels only: exclude email-like values, markup and long text.
      if (value && /^[\p{L}\p{N}][\p{L}\p{N} ._~+:/-]{0,119}$/u.test(value)) result[key] = value;
    }
    try {
      const from = new URL(referrer);
      if (['http:', 'https:'].includes(from.protocol) && from.hostname !== url.hostname) result.referring_domain = from.hostname;
    } catch { /* Referrer is commonly absent. */ }
  } catch { result.landing_page = '(unavailable)'; }
  return result;
}

export function enquiryPayload(fields: Record<string, string>, visit: VisitAttribution, includeVisit: boolean) {
  return { ...(includeVisit ? visit : {}), ...fields };
}
