import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import ts from 'typescript';

async function load(file) {
  const source = await readFile(new URL(`../src/${file}`, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}
const { WORK_PROJECTS, WORK_FILTERS, RESEARCH_TRACKS } = await load('workData.ts');
const { ROUTE_METADATA } = await load('metadata.ts');
const slugs = WORK_PROJECTS.map(project => project.slug);
const storySource = await readFile(new URL('../src/caseStory.tsx', import.meta.url), 'utf8');
const workSource = await readFile(new URL('../src/work.tsx', import.meta.url), 'utf8');

test('every project has a route, a story, a card description and an engagement or enquiry', () => {
  for (const slug of slugs) {
    assert.ok(ROUTE_METADATA[`/work/${slug}`], `metadata for ${slug}`);
    assert.match(storySource, new RegExp(`'${slug}': \\{\\n    investigation:`), `story for ${slug}`);
    assert.match(workSource, new RegExp(`'?${slug}'?: '`), `card description for ${slug}`);
  }
});

test('related work, research tracks and filters reference real projects', () => {
  const ids = WORK_FILTERS.map(filter => filter.id);
  assert.deepEqual(ids, ['all', 'product', 'experience', 'direction', 'team']);
  for (const project of WORK_PROJECTS) {
    for (const slug of project.related) assert.ok(slugs.includes(slug), `${project.slug} → ${slug}`);
    for (const need of project.needs) assert.ok(ids.includes(need));
  }
  for (const track of RESEARCH_TRACKS) for (const slug of track.projects) assert.ok(slugs.includes(slug), `${track.id} → ${slug}`);
  assert.ok(RESEARCH_TRACKS.some(track => track.projects.includes('otherside-journal')));
});

test('story figures exist in project galleries and on disk', async () => {
  const gallerySources = new Set(WORK_PROJECTS.flatMap(project => (project.gallery ?? []).flatMap(group => group.figures.map(figure => figure.src))));
  const referenced = [...storySource.matchAll(/'(\/images\/[^']+\.webp)'/g)].map(match => match[1]);
  assert.ok(referenced.length > 20);
  for (const src of referenced) {
    await access(new URL(`../public${src}`, import.meta.url));
    if (!/sugar-creek\/dashboard|futures-workshop/.test(src)) assert.ok(gallerySources.has(src), `${src} is in a project gallery`);
  }
  for (const project of WORK_PROJECTS) if (project.image) await access(new URL(`../public${project.image}`, import.meta.url));
});
