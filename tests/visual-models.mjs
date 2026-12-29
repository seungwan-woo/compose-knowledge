import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initial, step } from '../docs/assets/visual-models.js';
const run = (kind, actions) => actions.reduce((s, a) => step(kind, s, ...a), initial(kind));

test('read cost counts the first read and caps cache misses at the number of reads', () => {
  const kind = 'read-cost';
  assert.equal(initial(kind).cached, 3);
  assert.equal(run(kind, [['changes', '0']]).cached, 1);
  const state = run(kind, [['reads', '2'], ['changes', '30'], ['cost', '500']]);
  assert.equal(state.cached, 2);
  assert.equal(state.cached * state.cost / 1000, 1);
  assert.deepEqual(step(kind, state, 'reset'), initial(kind));
});

test('SideEffect publishes only committed changed keys and on re-entry', () => {
  const s = run('effect', [['same'], ['abort'], ['key'], ['sink'], ['reenter']]);
  assert.equal(s.keyed, 4); assert.equal(s.unkeyed, 5);
  assert.deepEqual(s.timeline.map(x=>x.keyed),[1,1,1,2,3,4]);
});
test('unstable identity skip differs from observable state invalidation', () => {
  const mutated = run('identity', [['mutate']]);
  assert.equal(mutated.model, 1); assert.equal(mutated.shown, 0);
  assert.equal(step('identity', mutated, 'observe').shown, 2);
  assert.equal(step('identity', mutated, 'replace').shown, 2);
});
test('stable lazy keys preserve B state after insertion; positional identity transfers it', () => {
  let s = run('lazy', [['toggle'], ['insert']]);
  assert.equal(s.rows.find(r => r.id === 'B').checked, true);
  s = run('lazy', [['keys', 'position'], ['toggle'], ['insert']]);
  assert.equal(s.rows.find(r => r.id === 'B').checked, false);
  assert.equal(s.rows.find(r => r.id === 'A').checked, true);
});
test('draw-only alpha avoids modeled cache rebuild but resize invalidates both', () => {
  let s = run('cache', [['alpha', 50], ['alpha', 20]]);
  assert.equal(s.early, 3); assert.equal(s.late, 1);
  s = step('cache', s, 'resize'); assert.equal(s.late, 2);
});
test('latest callback changes without restarting logical timer', () => {
  const s = run('timer', [['tick'], ['swap'], ['tick'], ['tick']]);
  assert.equal(s.elapsed, 3000); assert.equal(s.fired, 'B');
  const stale = run('timer', [['mode', 'stale'], ['tick'], ['swap'], ['tick'], ['tick']]);
  assert.equal(stale.fired, 'A');
  const keyed = run('timer', [['mode', 'keyed'], ['tick'], ['swap']]);
  assert.equal(keyed.elapsed, 0);
});
test('computed recalculates on repeated explicit reads; derived caches unchanged inputs', () => {
  const s = run('computed', [['read'], ['read']]);
  assert.equal(s.computed, 3); assert.equal(s.derived, 1);
  const next = step('computed', s, 'input', 2);
  assert.equal(step('computed', next, 'read').derived, 2);
});
test('snapshot publication hides draft until apply; separate writes expose intermediate pair', () => {
  const draft = run('snapshot', [['stage']]);
  assert.deepEqual(draft.visible, [0, 0]);
  assert.deepEqual(step('snapshot', draft, 'apply').visible, [1, 1]);
  assert.deepEqual(run('snapshot', [['separate']]).visible, [1, 0]);
  assert.deepEqual(run('snapshot', [['finish']]).visible, [0, 1]);
  assert.deepEqual(run('snapshot', [['finish'], ['separate']]).visible, [1, 1]);
  assert.deepEqual(run('snapshot', [['separate'], ['apply']]).visible, [1, 0]);
});
test('restore uses saved text and selection; unsaved draft is lost', () => {
  const s = run('restore', [['text', 'hello'], ['save'], ['text', 'later'], ['restore']]);
  assert.equal(s.text, 'hello'); assert.deepEqual(s.selection, [5, 5]);
  assert.equal(run('restore', [['text', 'lost'], ['restore']]).text, '');
  const selected=run('restore', [['text','hello'],['selection',[1,4]],['save'],['text','changed'],['restore']]);
  assert.deepEqual(selected.selection,[1,4]);
});
test('clock clamps at end and every kind resets without mutating prior state', () => {
  assert.equal(run('clock', [['time', 1000], ['advance']]).time, 1000);
  for (const kind of ['effect','identity','lazy','cache','timer','computed','snapshot','restore','clock','phases','semantics','node','intrinsic','config','flow','border','resize']) {
    const s = initial(kind); const before = JSON.stringify(s);
    assert.deepEqual(step(kind, s, 'reset'), initial(kind));
    assert.equal(JSON.stringify(s), before);
  }
});
test('resize distinguishes structure crossing from same-pane constraint changes', () => {
  const s = run('resize', [['width', 650]]);
  assert.equal(s.pane, 2); assert.equal(s.structural, true);
  assert.equal(step('resize', s, 'width', 700).structural, false);
});


test('lazy identity review: prepend and reverse preserve ID or transfer position, with reset', () => {
  const positional = run('lazy-review', [['insert'], ['reverse']]);
  assert.deepEqual(positional.rows.map(r=>r.id), ['C','B','A','X1']);
  assert.equal(positional.rows.find(r=>r.checked).id, 'B');
  const afterInsert = run('lazy-review', [['insert']]);
  assert.equal(afterInsert.rows.find(r=>r.checked).id, 'A');
  const keyed = run('lazy-review', [['keys','stable'], ['insert'], ['reverse']]);
  assert.equal(keyed.rows.find(r=>r.checked).id, 'B');
  const changed = step('lazy-review', keyed, 'toggle', 'C');
  assert.equal(changed.rows.find(r=>r.id==='C').checked, true);
  assert.deepEqual(step('lazy-review', changed, 'reset'), initial('lazy-review'));
  let capped=initial('lazy-review'); for(let n=0;n<10;n++) capped=step('lazy-review',capped,'insert');
  assert.equal(capped.rows.length,8);
});
