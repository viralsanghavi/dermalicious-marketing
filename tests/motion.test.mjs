import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');

for (const sel of ['.hero__sheen', '.t-card__grain', '.ripple']) {
  test(`${sel} is invisible and inert by default`, () => {
    const esc = sel.replace(/\./g, '\\.');
    const m = css.match(new RegExp(`(?:^|\\n)${esc}\\s*\\{([^}]*)\\}`));
    assert.ok(m, `${sel} rule exists`);
    assert.match(m[1], /pointer-events:\s*none/);
    assert.match(m[1], /opacity:\s*0\s*(;|$)/);
  });
}
