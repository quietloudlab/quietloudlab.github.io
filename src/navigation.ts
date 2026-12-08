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

export function pushRoute(to: string) {
  window.history.pushState({}, '', routeHref(to));
  window.dispatchEvent(new PopStateEvent('popstate'));
}
