import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routes } from '../src/routes.js';

test('routes has unique paths, each with title and description', () => {
  const paths = routes.map((r) => r.path);
  assert.equal(new Set(paths).size, paths.length);
  assert.equal(routes.length, 16);
  for (const r of routes) {
    assert.ok(r.path.startsWith('/'), r.path);
    assert.ok(r.title && r.description, r.path);
  }
});

test('routes contains the five treatment paths and /terms and /privacy', () => {
  const paths = routes.map((r) => r.path);
  for (const slug of [
    'advanced-dermatology',
    'skin-rejuvenation',
    'hair-restoration',
    'iv-therapy',
    'recovery-longevity',
  ]) {
    assert.ok(paths.includes(`/treatments/${slug}`), slug);
  }
  assert.ok(paths.includes('/terms'));
  assert.ok(paths.includes('/privacy'));
});

import { buildWhatsAppUrl } from '../src/lib/whatsapp.js';

const decode = (url) => decodeURIComponent(url.split('?text=')[1]);

test('buildWhatsAppUrl returns null without consent', () => {
  assert.equal(buildWhatsAppUrl({ name: 'Asha', message: 'Hello', consent: false }), null);
});

test('buildWhatsAppUrl returns null for blank name or message', () => {
  assert.equal(buildWhatsAppUrl({ name: '  ', message: 'Hello', consent: true }), null);
  assert.equal(buildWhatsAppUrl({ name: 'Asha', message: '\n ', consent: true }), null);
});

test('buildWhatsAppUrl targets the clinic number and keeps emoji, &, # and newlines intact', () => {
  const message = 'Skin & hair #1 😊\nSecond line';
  const url = buildWhatsAppUrl({ name: 'Asha', message, consent: true });
  assert.ok(url.startsWith('https://wa.me/918356845135?text='));
  assert.ok(decode(url).includes(message));
  assert.ok(decode(url).includes('Asha'));
});
