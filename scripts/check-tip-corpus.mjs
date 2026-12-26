import { execFileSync } from 'node:child_process'
import { isDeepStrictEqual } from 'node:util'
import { buildIndex } from '../dist/knowledge/build.js'
import { importDailyTips } from '../dist/knowledge/daily-tips.js'
import { validateSnapshot } from '../dist/knowledge/validate.js'

// Refresh retains older immutable source revisions for unchanged excerpts.
// Compare the content and excerpt hashes without requiring identical line numbers.
function comparable(entry) {
  const { sources, ...section } = entry
  return { ...section, sources: sources.map(({ id, path, sha256, excerpt }) =>
    ({ id, path, sha256, excerpt })) }
}

export function differences(expected, published) {
  const actual = new Map(published.filter(e => e.docId.startsWith('tip-')).map(e => [e.id, e]))
  const errors = []
  for (const entry of expected) {
    const found = actual.get(entry.id)
    if (!found) errors.push('Missing ' + entry.id)
    else if (!isDeepStrictEqual(comparable(entry), comparable(found))) errors.push('Stale ' + entry.id)
    actual.delete(entry.id)
  }
  for (const id of actual.keys()) errors.push('Unexpected ' + id)
  return errors
}

if (import.meta.main) {
  const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  const docs = await importDailyTips('docs/tips', revision)
  const expected = buildIndex(docs).entries
  const { index } = await validateSnapshot(process.argv[2])
  const errors = differences(expected, index.entries)
  console.log(docs.length, 'canonical tips,', expected.length, 'sections,', errors.length, 'differences')
  for (const error of errors) console.log(error)
  if (errors.length) process.exitCode = 1
}
