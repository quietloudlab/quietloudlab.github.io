import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { DEFAULT_ORIGIN, ROUTE_METADATA, pageMetadata } from './src/metadata'

const origin = process.env.SITE_ORIGIN || DEFAULT_ORIGIN;
const indexable = process.env.SITE_INDEXABLE === 'true';
const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function htmlForRoute(html: string, path: string) {
  const meta = pageMetadata(path, origin, indexable);
  let result = html.replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`);
  for (const [attribute, name, value] of [
    ['name', 'description', meta.description], ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description], ['property', 'og:url', meta.canonical],
    ['name', 'twitter:title', meta.title], ['name', 'twitter:description', meta.description],
    ['name', 'robots', meta.robots], ['name', 'site-origin', origin], ['name', 'site-indexable', String(indexable)],
    ['property', 'og:image', new URL('/og-image.jpg', origin).href],
    ['name', 'twitter:image', new URL('/og-image.jpg', origin).href],
  ]) result = result.replace(new RegExp(`<meta ${attribute}="${name}"[^>]*>`), `<meta ${attribute}="${name}" content="${escape(value)}" />`);
  return result.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${escape(meta.canonical)}" />`);
}

const routeMetadata = {
  name: 'route-metadata',
  transformIndexHtml(html: string, ctx: { path: string }) { return htmlForRoute(html, ctx.path === '/index.html' ? '/' : ctx.path); },
  closeBundle() {
    const template = readFileSync(resolve('dist/index.html'), 'utf8');
    for (const path of [...Object.keys(ROUTE_METADATA), '/speaking/idea-lab-mastermind']) {
      const target = resolve('dist', '.' + (path === '/' ? '' : path), 'index.html');
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, htmlForRoute(template, path));
    }
    writeFileSync(resolve('dist/robots.txt'), 'User-agent: *\nAllow: /\n');
  },
};

export default defineConfig({
  plugins: [react(), svgr(), routeMetadata],
  build: {
    outDir: 'dist',
  },
})
