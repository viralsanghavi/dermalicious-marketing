import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { site } from '../src/content/site.js';
import { treatments, findTreatment } from '../src/content/treatments.js';
import { faq } from '../src/content/faq.js';
import { legal } from '../src/content/legal.js';

const allText = JSON.stringify({ site, treatments, faq, legal });

test('faq has 24 entries with ids 1 to 24 in order', () => {
  assert.equal(faq.length, 24);
  faq.forEach((f, i) => assert.equal(f.id, i + 1));
});

test('faq contains exactly one Contrast Therapy question', () => {
  assert.equal(faq.filter((f) => /What is Contrast Therapy\?/.test(f.q)).length, 1);
});

test('treatments slugs are the five route slugs', () => {
  assert.deepEqual(
    treatments.map((t) => t.slug),
    ['advanced-dermatology', 'skin-rejuvenation', 'hair-restoration', 'iv-therapy', 'recovery-longevity'],
  );
});

test('findTreatment returns undefined for an unknown slug', () => {
  assert.equal(findTreatment('xyz'), undefined);
  assert.equal(findTreatment('iv-therapy').title, 'IV Therapy');
});

test('every treatment faqId exists', () => {
  const ids = new Set(faq.map((f) => f.id));
  for (const t of treatments) for (const id of t.faqIds) assert.ok(ids.has(id), `${t.slug} -> ${id}`);
});

test('site contact facts match the clinic', () => {
  assert.equal(site.whatsapp, '918356845135');
  assert.equal(site.email, 'dermaliciousclinic@gmail.com');
  assert.equal(site.instagram, 'dermaliciousbybindiya');
});

test('legal has terms and privacy sections', () => {
  assert.ok(legal.terms.length >= 17);
  assert.ok(legal.privacy.length >= 15);
  assert.ok(!/dental/i.test(JSON.stringify(legal.privacy)), 'dental changed to dermatological');
});

test('no exclamation marks in content', () => {
  assert.ok(!allText.includes('!'));
});

test('copy-check passes on src', () => {
  const r = spawnSync('node', ['scripts/copy-check.mjs'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('copy-check fails on a banned word and ignores waivers', () => {
  const dir = mkdtempSync(join(tmpdir(), 'cc-'));
  writeFileSync(join(dir, 'a.js'), "export const t = 'Perfect results, instant glow';\n");
  const bad = spawnSync('node', ['scripts/copy-check.mjs', dir], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /perfect/i);
  const ok = mkdtempSync(join(tmpdir(), 'cc-'));
  writeFileSync(join(ok, 'b.js'), "export const t = 'what will work safest and best for you'; const s = { transform: 'x' };\n");
  assert.equal(spawnSync('node', ['scripts/copy-check.mjs', ok], { encoding: 'utf8' }).status, 0);
});
