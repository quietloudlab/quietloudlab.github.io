export const DEFAULT_ORIGIN = 'https://quietloudlab-website-review.brandonharwood.chatgpt.site';
export const HOME_DESCRIPTION = 'An independent applied research and design studio solving difficult human–AI interaction problems and inventing products that expand human capabilities.';

export const ROUTE_METADATA: Record<string, [string, string]> = {
  '/': ['Exploring what technology could become. · quietloudlab', HOME_DESCRIPTION],
  '/practice': ['Practice · quietloudlab', 'Experimental product R&D, product design and innovation partnerships for teams working with emerging technologies.'],
  '/explorations/practice': ['Practice · Design exploration · quietloudlab', 'An alternative editorial direction for the quietloudlab practice.'],
  '/explorations/lore': ['Lore · Design exploration · quietloudlab', 'An alternative editorial direction for the Lore case study.'],
  '/research': ['Research · quietloudlab', 'Independent research into human capabilities, creative agency and emerging human–AI interaction paradigms.'],
  '/tools': ['Open work · quietloudlab', 'AI Interaction Atlas and Studio: an open framework and working software for mapping how people and AI work together.'],
  '/about': ['About · quietloudlab', 'A research-led design and innovation practice founded by Brandon Harwood, investigating how technology can expand human capabilities.'],
  '/privacy': ['Privacy · quietloudlab', 'How quietloudlab handles enquiries, newsletter signups, visit details, analytics and bookings.'],
  '/contact': ['What are you exploring? · quietloudlab', 'Discuss an unresolved interaction problem, emerging technology or product opportunity with quietloudlab.'],
  '/work': ['Work · quietloudlab', 'Commissioned product definition and workshops, independent products and tools, and selected prior work by Brandon Harwood at IBM.'],
  '/work/lore': ['Lore · quietloudlab', 'Designing a new way to remember together: a commissioned product model, participation rules and interactive prototype for shared memories.'],
  '/work/otherside-journal': ['Otherside Journal · quietloudlab', 'An independently developed iOS dream journal investigating how on-device assistance can support reflection without interpreting experiences for people.'],
  '/work/the-bridge': ['The Bridge · quietloudlab', 'Designing and building a live platform where AI helps buyers find certified small businesses across North Central Texas, without ranking them.'],
  '/work/postnl': ['PostNL · quietloudlab', 'A masterclass and applied workshop with Matthijs Zwinderman, mapping AI opportunities in the service-design team’s everyday work.'],
  '/work/ai-interaction-atlas': ['AI Interaction Atlas & Studio · quietloudlab', 'An open interaction vocabulary and working canvas for mapping the people, AI capabilities, data and constraints behind an experience.'],
  '/work/sugar-creek': ['Sugar Creek Brewing · quietloudlab', 'Research and dashboard design for a brewery’s production process. Prior work by Brandon Harwood at IBM, with Bosch.'],
  '/work/collaboration-canvas': ['Collaboration Canvas · quietloudlab', 'Workshop research and interaction design for AI-supported creative collaboration. Prior work with IBM Research.'],
  '/work/pathology': ['Pathology workflow · quietloudlab', 'Mapping information breakdowns across pathology, billing and leadership. Prior IBM work for a confidential client.'],
  '/work/designing-with-futures': ['Designing with Futures · quietloudlab', 'Fictional evidence from DFW in 2033, examined through observation, interpretation and participant-built timelines with IxDF Dallas.'],
  '/speaking': ['Talks & workshops · quietloudlab', 'Practical workshops on AI interaction and designing with futures. Explore public sessions or plan a workshop for your team.'],
  '/speaking/ai-as-design-material': ['AI as a Design Material · May 2026 · quietloudlab', 'Workshop archive: AI as a Design Material in The Hague and Amsterdam, May 2026.'],
  '/speaking/ai-as-design-material-online': ['AI as a Design Material · December 16 · quietloudlab', 'A three-hour online workshop on December 16, 2026, 10 AM–1 PM CST. Explore where AI fits and map how people work with it.'],
  '/speaking/uxlx-2026': ['UXLX 2026 · quietloudlab', 'Brandon Harwood’s talk and workshop at UXLX 2026 in Lisbon, exploring design and AI in creative work.'],
  '/speaking/designing-with-futures': ['An Intro to Designing with Futures · quietloudlab', 'Explore the fictional evidence, workshop materials and participant timelines from Designing with Futures with IxDF Dallas.'],
};

export function canonicalPath(path: string) {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return clean;
}

export function pageMetadata(path: string, origin = DEFAULT_ORIGIN, indexable = false) {
  const normalized = canonicalPath(path);
  const known = ROUTE_METADATA[normalized];
  const [title, description] = known || ['Page not found · quietloudlab', 'Explore quietloudlab’s work and practice.'];
  return { title, description, canonical: new URL(normalized, origin).href, robots: indexable && known && !normalized.startsWith('/explorations/') ? 'index, follow' : 'noindex, follow' };
}

export function applyPageMetadata(path: string) {
  const origin = document.querySelector<HTMLMetaElement>('meta[name="site-origin"]')?.content || DEFAULT_ORIGIN;
  const indexable = document.querySelector<HTMLMetaElement>('meta[name="site-indexable"]')?.content === 'true';
  const meta = pageMetadata(path, origin, indexable);
  document.title = meta.title;
  for (const [selector, content] of [
    ['meta[name="description"]', meta.description], ['meta[property="og:title"]', meta.title],
    ['meta[property="og:description"]', meta.description], ['meta[property="og:url"]', meta.canonical],
    ['meta[name="twitter:title"]', meta.title], ['meta[name="twitter:description"]', meta.description],
    ['meta[name="robots"]', meta.robots],
  ]) document.querySelector(selector)?.setAttribute('content', content);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.canonical);
}
