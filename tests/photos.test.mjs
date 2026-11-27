import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { photos, gallery } from '../src/content/photos.js';

const credits = readFileSync('public/images/CREDITS.md', 'utf8');
const files = [...new Set(Object.values(photos).map((p) => p.src))];
const required = [
  'hero', 'about', 'founder', 'contact',
  'pillar-skin', 'pillar-hair', 'pillar-longevity', 'pillar-performance', 'pillar-recovery',
  'card-advanced-dermatology', 'card-skin-rejuvenation', 'card-hair-restoration', 'card-iv-therapy', 'card-recovery-longevity',
  ...Array.from({ length: 12 }, (_, i) => `gallery-${i + 1}`),
];

test('every required slot exists in the photo map', () => {
  for (const slot of required) assert.ok(photos[slot], slot);
});

test('every slot file exists', () => {
  for (const src of files) assert.ok(existsSync(`public${src}`), src);
});

test('every file is 450KB or less', () => {
  for (const src of files) assert.ok(statSync(`public${src}`).size <= 450 * 1024, src);
});

test('CREDITS.md names every file', () => {
  for (const src of files) assert.ok(credits.includes(src.split('/').pop()), src);
});

test('alt text is non-empty', () => {
  for (const [slot, p] of Object.entries(photos)) assert.ok(p.alt.trim().length > 10, slot);
});

test('gallery lists 12 slots in two categories', () => {
  assert.equal(gallery.length, 12);
  assert.deepEqual([...new Set(gallery.map((g) => g.category))], ['Therapies', 'Clinic']);
  for (const g of gallery) assert.ok(photos[g.slot], g.slot);
});
