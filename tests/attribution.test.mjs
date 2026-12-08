import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/attribution.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } });
const { captureVisit, enquiryPayload } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
const paths = ['/', '/work/lore', '/contact'];

test('first landing and allowed campaign labels travel with a later enquiry', () => {
  const first = captureVisit('https://quietloudlab.com/work/lore?utm_source=atlas&utm_medium=referral&utm_campaign=studio-intros#work', 'https://ai-interaction.com/article?email=private@example.com', paths);
  const result = enquiryPayload({ enquiry_page: '/contact', context: 'Prototype sprint', lead_id: 'lead-test' }, first, true);
  assert.equal(result.landing_page, '/work/lore');
  assert.equal(result.enquiry_page, '/contact');
  assert.equal(result.referring_domain, 'ai-interaction.com');
  assert.equal(result.utm_campaign, 'studio-intros');
  assert.equal(result.context, 'Prototype sprint');
  assert.ok(!JSON.stringify(result).includes('private@example.com'));
});

test('private query values and unknown paths are not copied into attribution', () => {
  const result = captureVisit('https://quietloudlab.com/private/person?email=secret@example.com&token=abc&utm_source=person@example.com&utm_campaign=%3Cscript%3E&gclid=abc&utm_medium=email', 'javascript:alert(1)', paths);
  assert.equal(result.landing_page, '(other page)');
  assert.equal(result.utm_medium, 'email');
  for (const key of ['email', 'token', 'utm_source', 'utm_campaign', 'gclid', 'referring_domain']) assert.equal(result[key], undefined);
});

test('direct and internal referrals stay unset; invalid URLs are safe', () => {
  assert.equal(captureVisit('https://quietloudlab.com/contact', 'https://quietloudlab.com/work/lore', paths).referring_domain, undefined);
  assert.equal(captureVisit('https://quietloudlab.com/', '', paths).referring_domain, undefined);
  assert.equal(captureVisit('invalid', '', paths).landing_page, '(unavailable)');
});

test('visitors can omit visit details without losing their enquiry or lead reference', () => {
  const fields = { name: 'Test', email: 'test@example.com', message: 'Hello', context: 'Workshop', lead_id: 'test' };
  const result = enquiryPayload(fields, { landing_page: '/work/lore', utm_source: 'atlas' }, false);
  assert.deepEqual(result, fields);
});
