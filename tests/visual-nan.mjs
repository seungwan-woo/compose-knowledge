import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initial, step} from '../docs/assets/visual-models.js';

test('changing comparison modes retains the parent update count until reset', () => {
  let state = initial('nan');
  for (let i = 0; i < 3; i++) state = step('nan', state, 'tick');
  for (const mode of ['before', 'after', 'compare']) {
    state = step('nan', state, 'mode', mode);
    assert.deepEqual(state, {mode, updates: 3});
  }
  assert.deepEqual(step('nan', state, 'reset'), initial('nan'));
});
