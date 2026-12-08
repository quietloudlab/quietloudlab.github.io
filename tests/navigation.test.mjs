import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/navigation.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } });
const { routeLocation, routeHref } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('hosted case links preserve their path, filter context and anchor', () => {
  const url = new URL('https://quietloudlab.com/work/lore?from=product#story');
  const route = routeLocation(url);
  assert.equal(route.pathname, '/work/lore');
  assert.equal(route.searchParams.get('from'), 'product');
  assert.equal(route.hash, '#story');
  assert.equal(routeHref('/work?view=team', 'https:'), '/work?view=team');
});

test('downloaded files retain case routes and filters through reloads', () => {
  const href = routeHref('/work/lore?from=product', 'file:');
  const route = routeLocation(new URL(`file:///Users/example/Work.html${href}`));
  assert.equal(route.pathname, '/work/lore');
  assert.equal(route.searchParams.get('from'), 'product');
  const filter = routeLocation(new URL(`file:///Users/example/Work.html${routeHref('/work?view=team', 'file:')}`));
  assert.equal(filter.searchParams.get('view'), 'team');
});

test('downloaded home sections and external links remain reachable', () => {
  const route = routeLocation(new URL(`file:///Users/example/Homepage.html${routeHref('/#working-together', 'file:')}`));
  assert.equal(route.pathname, '/');
  assert.equal(route.hash, '#working-together');
  assert.equal(routeLocation(new URL('file:///Users/example/Homepage.html')).pathname, '/');
  assert.equal(routeHref('https://studio.ai-interaction.com', 'file:'), 'https://studio.ai-interaction.com');
});
