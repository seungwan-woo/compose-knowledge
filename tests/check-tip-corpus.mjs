import assert from 'node:assert/strict'
import test from 'node:test'
import { differences } from '../scripts/check-tip-corpus.mjs'

test('corpus audit accepts preserved source pins and detects a missing afternoon', () => {
  const am = { id: 'a', docId: 'tip-20261226', body: 'AM', sources: [{ revision: 'old', sha256: 'x' }] }
  const pm = { ...am, id: 'b', body: 'PM' }
  const repinned = { ...am, sources: [{ revision: 'new', sha256: 'x' }] }
  assert.deepEqual(differences([repinned, pm], [am, pm, { docId: 'guide' }]), [])
  assert.deepEqual(differences([am, pm], [am]), ['Missing b'])
  assert.deepEqual(differences([am], [{ ...am, body: 'old' }, pm]), ['Stale a', 'Unexpected b'])
  assert.deepEqual(differences([am], [{ ...am, sources: [{ sha256: 'y' }] }]), ['Stale a'])
})
