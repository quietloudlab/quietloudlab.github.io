import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/metadata.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } });
const { pageMetadata, canonicalPath, ROUTE_METADATA } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('review pages are not indexable and keep their own canonical route', () => {
  for (const path of Object.keys(ROUTE_METADATA)) {
    const meta = pageMetadata(path + '?view=team#details');
    assert.equal(meta.robots, 'noindex, follow');
    assert.equal(new URL(meta.canonical).pathname, path);
  }
});

test('retired workshop routes are no longer published or indexed', () => {
  for (const route of ['build-your-ai-plan', 'idea-lab-mastermind', 'barcelona-2026', 'berlin-2026']) {
    const path = '/speaking/' + route;
    assert.equal(ROUTE_METADATA[path], undefined);
    assert.equal(pageMetadata(path, undefined, true).robots, 'noindex, follow');
  }
});

test('restored workshop archive has its own metadata', () => {
  assert.match(ROUTE_METADATA['/speaking/ai-as-design-material'][1], /Workshop archive/);
});

test('production origin and indexing require explicit configuration', () => {
  assert.equal(pageMetadata('/contact', 'https://quietloudlab.com', true).canonical, 'https://quietloudlab.com/contact');
  assert.equal(pageMetadata('/contact', 'https://quietloudlab.com', true).robots, 'index, follow');
  assert.equal(pageMetadata('/missing', 'https://quietloudlab.com', true).robots, 'noindex, follow');
});

test('built HTML exposes route-specific social metadata without running JavaScript', async () => {
  for (const route of Object.keys(ROUTE_METADATA)) {
    const html = await readFile(new URL(`../dist${route === '/' ? '' : route}/index.html`, import.meta.url), 'utf8');
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
    assert.equal(new URL(canonical).pathname, route);
    assert.match(html, /name="robots" content="noindex, follow"/);
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    assert.equal(html.match(/property="og:description" content="([^"]+)"/)[1], description);
    assert.equal(html.match(/name="twitter:description" content="([^"]+)"/)[1], description);
    assert.doesNotMatch(html, /cdn\.tailwindcss\.com/);
    assert.match(html, /cdn\.usefathom\.com\/script\.js/);
  }
});
