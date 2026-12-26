import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initial, step } from '../docs/assets/visual-models.js';

test('overlapping IME and system bar reserve the larger bottom extent', () => {
  for (const ime of [0, 24, 48, 56, 240]) {
    const s = step('insets', initial('insets'), 'ime', String(ime));
    assert.equal(s.bottom, Math.max(ime, 48));
    assert.equal(s.remaining, s.bottom - ime);
  }
});

test('SDK threshold includes the boundary', () => {
  for (const sdk of [34, 35, 36, 37])
    assert.equal(step('consumer', initial('consumer'), 'sdk', sdk).compatible, sdk >= 36);
});

test('independent deltas are counted once, including negative values', () => {
  let s = step('merge', initial('merge'), 'local', '-3');
  s = step('merge', s, 'remote', '4');
  assert.equal(s.total, 11);
  assert.deepEqual(step('merge', s, 'reset'), initial('merge'));
});
