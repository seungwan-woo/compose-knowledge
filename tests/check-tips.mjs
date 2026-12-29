import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { audit, yesterday } from '../scripts/check-tips.mjs'

const base = '/compose-knowledge'

function fixture(date, { separateKorean = false, canonicalEnglish = false } = {}) {
  const root = '/tips/' + date + '/'
  const korean = separateKorean || canonicalEnglish ? '/tips/ko/' + date + '/' : root
  const english = canonicalEnglish ? root : '/tips/en/' + date + '/'
  const main = { title: canonicalEnglish ? 'A' : '가', doc_date: date, lang: canonicalEnglish ? 'en' : 'ko-KR', tip: true }
  const sources = { [root]: main }
  if (english !== root) sources[english] = { title: 'A', doc_date: date, lang: 'en', tip_translation: true }
  if (korean !== root) sources[korean] = { title: '가', doc_date: date, lang: 'ko-KR', tip_translation: true }
  const links = `<div class="tip-languages"><a hreflang='ko' href='${base + korean}'>한국어</a>` +
    `<a href="${base + english}" hreflang="en">English</a></div>`
  const pages = {
    '/tips/index.json': JSON.stringify({ entries: [{ date, title: main.title, page_path: base + root }] }),
    '/llms.txt': '- ' + date + ' | ' + main.title + ' | scope'
  }
  for (const [path, { lang, title }] of Object.entries(sources)) {
    pages[path] = `<html lang='${lang}'><h1>${title}</h1>${links}<article>Body</article></html>`
  }
  const requests = []
  const fetchPage = path => {
    requests.push(path)
    if (!(path in pages)) throw Error('missing public page ' + path)
    return pages[path]
  }
  const read = path => {
    if (!(path in sources)) throw Object.assign(Error('missing ' + path), { code: 'ENOENT' })
    return sources[path]
  }
  return { root, korean, english, sources, pages, requests, fetchPage, read }
}

test('exclude today at midnight in Seoul', () => {
  assert.equal(yesterday(Date.parse('2026-12-31T14:59Z')), '2026-12-30')
  assert.equal(yesterday(Date.parse('2026-12-31T15:00Z')), '2026-12-31')
})

test('the archive audit starts on November 16', async () => {
  const { fetchPage, read } = fixture('2026-11-16')
  assert.deepEqual(await audit(undefined, '2026-11-16', fetchPage, read), [])
})

test('distinguish a gap, a healthy English canonical pair and a broken translated page', async () => {
  const date = '2026-11-22'
  const { korean, pages, fetchPage, read } = fixture(date, { canonicalEnglish: true })
  const run = () => audit('2026-11-21', date, fetchPage, read)
  assert.deepEqual(await run(), ['2026-11-21 missing canonical Markdown docs/tips/2026-11-21.md'])
  pages[korean] = '<html lang="ko-KR"><h1>가</h1>'
  assert.match((await run())[1], /article/)
  pages['/tips/index.json'] = '{"entries":[]}'
  assert.match((await run())[1], /index/)
})

test('published supplements keep missing originals in the audit', async () => {
  const date = '2026-12-19'
  const { root, english, sources, fetchPage, read } = fixture(date)
  const expected = [date + ' missing-original: published material does not establish original AM/PM coverage']
  sources[root].original_status = 'missing-original'
  assert.deepEqual(await audit(date, date, fetchPage, read), expected)

  delete sources[root].original_status
  sources[english].original_status = 'missing-original'
  assert.deepEqual(await audit(date, date, fetchPage, read), expected)

  delete sources[english].original_status
  assert.deepEqual(await audit(date, date, fetchPage, read), [])
})

test('verify the canonical and both separately localized November 21 pages', async () => {
  const date = '2026-11-21'
  const { root, korean, english, pages, sources, requests, fetchPage, read } = fixture(date, { separateKorean: true })
  const run = () => audit(date, date, fetchPage, read)
  assert.deepEqual(await run(), [])
  assert.deepEqual(requests.sort(), ['/llms.txt', '/tips/index.json', root, korean, english].sort())

  const koreanLink = `<a hreflang='ko' href='${base + korean}'>한국어</a>`
  pages[english] = pages[english].replace(koreanLink, `<!-- ${koreanLink} -->${koreanLink.replace(korean, root)}`)
  assert.deepEqual(await run(), [`${date} missing ko language link at ${english} to ${korean}`])

  delete sources[english]
  assert.deepEqual(await run(), [`${date} missing ${english}`])
})

test('check AM and PM Markdown and rendered headings from December 26', async () => {
  const date = '2026-12-26'
  const { english, sources, pages, fetchPage } = fixture(date)
  const originalDirectory = process.cwd()
  const directory = mkdtempSync(join(tmpdir(), 'check-tips-'))
  const mainHeading = 'AM · First'
  const laterHeading = 'PM · Second'
  const writeSource = (path, headings) => {
    const meta = { ...sources[path], permalink: path }
    const lines = Object.entries(meta).map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    writeFileSync('docs' + path.slice(0, -1) + '.md',
      ['---', ...lines, '---', ...headings, '```md', '## PM · Example', '```', ''].join('\n'))
  }
  try {
    process.chdir(directory)
    mkdirSync('docs/tips/en', { recursive: true })
    for (const path of Object.keys(sources)) {
      writeSource(path, ['## ' + mainHeading, 'Body', '', '---', '', '## ' + laterHeading, 'Body'])
      pages[path] = pages[path].replace('<article>Body', `<article><h2>${mainHeading}</h2><h2>${laterHeading}</h2>Body`)
    }
    const run = () => audit(date, date, fetchPage)
    assert.deepEqual(await run(), [])
    writeSource(english, ['## ' + mainHeading, 'Body'])
    assert.deepEqual(await run(), [`${date} expected AM then PM Markdown headings at ${english}`])
    pages[english] = pages[english].replace(`<h2>${laterHeading}</h2>`, '')
    const morning = () => audit(date, date, fetchPage, undefined, { allowMorningOnly: true })
    assert.deepEqual(await morning(), [date + ' AM/PM coverage differs across translations'])
    const root = '/tips/' + date + '/'
    const full = pages[root]
    writeSource(root, ['## ' + mainHeading, 'Body'])
    pages[root] = full.replace(`<h2>${laterHeading}</h2>`, '')
    assert.deepEqual(await morning(), [])
    sources[root].original_status = 'missing-original'
    writeSource(root, ['## ' + mainHeading, 'Body'])
    assert.deepEqual(await run(), [date + ' missing-original: AM published, PM original outstanding'])
    pages[english] = pages[english].replace(mainHeading, 'AM · Outdated')
    assert.deepEqual(await run(), [date + ' missing or stale AM/PM article headings at ' + english])
    pages[english] = pages[english].replace('AM · Outdated', mainHeading)
    delete sources[root].original_status
    pages[root] = full
    writeSource(root, ['## ' + mainHeading, 'Body', '## ' + laterHeading, 'Body'])

    writeSource(english, ['## ' + mainHeading, 'Body', '## ' + laterHeading, 'Body'])
    assert.deepEqual(await run(), [`${date} missing or stale AM/PM article headings at ${english}`])
  } finally {
    process.chdir(originalDirectory)
    rmSync(directory, { recursive: true, force: true })
  }
})
