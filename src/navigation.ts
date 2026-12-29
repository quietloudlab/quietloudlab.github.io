// The downloadable preview uses hash routes so it also works without a server.
// Hosted pages keep their normal /work and /speaking URLs.
function usesHashRoute(protocol: string) {
  return protocol === 'file:' || (typeof document !== 'undefined' && document.documentElement.hasAttribute('data-portable-preview'));
}

export function routeLocation(location: Pick<Location, 'protocol' | 'href' | 'hash'> = window.location) {
  if (!usesHashRoute(location.protocol)) return new URL(location.href);
  const route = location.hash.startsWith('#/') ? location.hash.slice(1) : `/${location.hash}`;
  return new URL(route, 'https://local.preview');
}

export function routeHref(to: string, protocol = window.location.protocol) {
  return usesHashRoute(protocol) && to.startsWith('/') ? `#${to}` : to;
}

/* One route store. Page changes run inside a view transition where supported, so the
   header stays put, content cross-fades and a project's image travels to its case study. */
const listeners = new Set<() => void>();
const positions = new Map<string, number>();
let entry = '0', changed = false, coverSlug = '';
let commit = (fn: () => void) => fn();
export const hasNavigated = () => changed;
export const subscribeRoute = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

function nameCover() {
  document.querySelectorAll<HTMLElement>('[data-cover]').forEach(node => { node.style.viewTransitionName = ''; });
  const cover = coverSlug && document.querySelector<HTMLElement>(`[data-cover="${coverSlug}"]`);
  if (cover) cover.style.viewTransitionName = 'case-cover';
}

function render(settle: () => void) {
  changed = true;
  const update = () => { commit(() => listeners.forEach(fn => fn())); settle(); };
  const previous = coverSlug;
  coverSlug = /\/work\/([\w-]+)/.exec(routeLocation().pathname)?.[1] ?? previous;
  const animate = 'startViewTransition' in document && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate) { update(); return; }
  nameCover();
  document.startViewTransition(() => { update(); nameCover(); });
}

export function startRouting(flush: (fn: () => void) => void) {
  commit = flush;
  history.scrollRestoration = 'manual';
  entry = String(history.state?.entry ?? '0');
  const restored = sessionStorage.getItem(`scroll:${location.href}`);
  if (restored && !routeLocation().hash) requestAnimationFrame(() => window.scrollTo({ top: Number(restored), behavior: 'instant' }));
  window.addEventListener('pagehide', () => sessionStorage.setItem(`scroll:${location.href}`, String(window.scrollY)));
  let shown = routeLocation().pathname;
  window.addEventListener('popstate', event => {
    if (!event.isTrusted) { shown = routeLocation().pathname; return; }
    positions.set(entry, window.scrollY);
    entry = String(event.state?.entry ?? '0');
    const next = routeLocation().pathname;
    if (next === shown) { listeners.forEach(fn => fn()); return; }
    shown = next;
    const top = positions.get(entry) ?? 0;
    render(() => window.scrollTo({ top, behavior: 'instant' }));
  });
}

/** Changes the address without a page transition (filters, layout). */
export function pushRoute(to: string) {
  positions.set(entry, window.scrollY);
  entry = String(Date.now());
  window.history.pushState({ entry }, '', routeHref(to));
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function openRoute(to: string) {
  positions.set(entry, window.scrollY);
  entry = String(Date.now());
  window.history.pushState({ entry }, '', routeHref(to));
  window.dispatchEvent(new PopStateEvent('popstate'));
  const { hash } = routeLocation();
  render(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' });
  });
}
