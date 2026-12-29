import { execFile } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { promisify } from 'node:util'
import { parse } from 'yaml'
import { parse as html } from 'parse5'
import { isSlotHeading, markdownSlotHeadings, tipCoverage } from '../src/knowledge/tip-coverage.ts'

const day = 86400000
const firstTip = '2026-11-16'
const firstSlottedTip = '2026-12-26'
const sitePath = '/compose-knowledge'
const siteUrl = 'https://seungwan-woo.github.io' + sitePath
const run = promisify(execFile)

export function yesterday(now = Date.now()) {
  return new Date(now + 9 * 3600000 - day).toISOString().slice(0, 10)
}

async function get(path) {
  const { stdout } = await run('curl', ['-fsS', '--retry', '2', '--max-time', '20', siteUrl + path])
  return stdout
}

function source(path) {
  const md = readFileSync('docs' + path.slice(0, -1) + '.md', 'utf8')
  const [, frontMatter, body] = md.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)/) ?? []
  const meta = frontMatter && parse(frontMatter)
  const marker = meta?.published === false && meta.tip === false && /^\/tips\/\d{4}-\d{2}-\d{2}\/$/.test(path)
  if ((!marker && (meta?.permalink !== path || !meta.title || !body.trim())) ||
      Object.hasOwn(meta, 'slotHeadings') || Object.hasOwn(meta, 'hasBody'))
    throw Error('invalid Markdown ' + path)
  return { ...meta, slotHeadings: markdownSlotHeadings(body), hasBody: !!body.trim() }
}

function readOptional(path, read) {
  try {
    return read(path)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

function* elements(node, tag) {
  if (node?.nodeName === tag) yield node
  for (const child of node?.childNodes ?? []) yield* elements(child, tag)
}

function attr(node, name) {
  return node?.attrs?.find(attribute => attribute.name === name)?.value
}

function text(node) {
  return node?.value ?? (node?.childNodes ?? []).map(text).join('')
}

function checkPage(body, path, meta, languagePaths, expectedSlots) {
  const doc = html(body)
  const article = elements(doc, 'article').next().value
  if (attr(elements(doc, 'html').next().value, 'lang') !== meta.lang ||
      text(elements(doc, 'h1').next().value).trim() !== meta.title || !text(article).trim())
    throw Error('check title, article and language at ' + path)

  const switcher = [...elements(doc, 'div')].find(div => attr(div, 'class')?.split(/\s+/).includes('tip-languages'))
  const links = [...elements(switcher, 'a')]
  for (const [language, target] of Object.entries(languagePaths)) {
    if (!links.some(link => attr(link, 'hreflang') === language &&
        URL.parse(attr(link, 'href'), siteUrl + path)?.href === siteUrl + target))
      throw Error('missing ' + language + ' language link at ' + path + ' to ' + target)
  }

  if (expectedSlots) {
    const rendered = [...elements(article, 'h2')].map(heading => text(heading).trim()).filter(isSlotHeading)
    if (rendered.length !== expectedSlots.length || expectedSlots.some((heading, index) => heading !== rendered[index]))
      throw Error('missing or stale AM/PM article headings at ' + path)
  }
}

async function checkDate(date, entries, llmsLines, fetchPage, read, allowMorningOnly) {
  const path = '/tips/' + date + '/'
  const main = readOptional(path, read)
  if (!main) throw Error('missing canonical Markdown docs' + path.slice(0, -1) + '.md')
  const { slotHeadings = [], hasBody = true, ...metadata } = main
  const { hidden, approved } = tipCoverage(metadata, date, slotHeadings, hasBody)
  const rows = entries.filter(row => row.date === date)
  if (hidden) {
    if (readOptional('/tips/ko/' + date + '/', read) || readOptional('/tips/en/' + date + '/', read))
      throw Error('unexpected locale Markdown for unpublished date')
    if (rows.length || entries.some(row => row.page_path === sitePath + path))
      throw Error('unpublished date in public index')
    if (llmsLines.some(line => line.startsWith('- ' + date + ' |') || line.includes(path)))
      throw Error('unpublished date in llms')
    return approved
  }
  if (main.tip !== true || main.tip_translation || main.doc_date !== date || !['en', 'ko-KR'].includes(main.lang))
    throw Error('invalid canonical metadata at ' + path)

  const mainLanguage = main.lang === 'en' ? 'en' : 'ko'
  const otherLanguage = mainLanguage === 'en' ? 'ko' : 'en'
  const otherPath = '/tips/' + otherLanguage + '/' + date + '/'
  const localPath = '/tips/' + mainLanguage + '/' + date + '/'
  const localCopy = readOptional(localPath, read)
  const translations = [[otherPath, read(otherPath), mainLanguage === 'en' ? 'ko-KR' : 'en']]
  if (localCopy) translations.push([localPath, localCopy, main.lang])
  for (const [url, translation, lang] of translations) {
    if (translation.tip_translation !== true || translation.tip || translation.doc_date !== date ||
        translation.lang !== lang || translation.published === false || 'coverage' in translation || (main.coverage && 'original_status' in translation))
      throw Error('invalid translation metadata at ' + url)
  }

  if (rows.length !== 1 || rows[0].page_path !== sitePath + path || rows[0].title !== main.title)
    throw Error('missing, stale or duplicate public index entry')
  if (!llmsLines.some(line => line.startsWith('- ' + date + ' | ' + main.title + ' |')))
    throw Error('missing llms entry')

  const languagePaths = { [mainLanguage]: localCopy ? localPath : path, [otherLanguage]: otherPath }
  const originalsMissing = main.original_status === 'missing-original'
  const pages = [[path, main], ...translations].map(([url, meta]) => {
    const slots = main.coverage || date >= firstSlottedTip ? meta.slotHeadings ?? [] : undefined
    if (slots && !main.coverage) {
      const [morning, afternoon] = slots
      if (!morning?.startsWith('AM · ') || slots.length > 2 ||
          ((!allowMorningOnly && !originalsMissing || afternoon) && !afternoon?.startsWith('PM · ')))
        throw Error('expected ' + (allowMorningOnly ? 'AM with optional PM' : 'AM then PM') + ' Markdown headings at ' + url)
    }
    return { url, meta, slots }
  })
  const prefixes = slots => slots?.map(heading => heading.slice(0, 2)).join(',')
  if (pages.some(page => prefixes(page.slots) !== prefixes(pages[0].slots)))
    throw Error('AM/PM coverage differs across translations')
  for (const { url, meta, slots } of pages) {
    checkPage(await fetchPage(url), url, meta, languagePaths, slots)
  }
  if (approved.length) return approved
  if (originalsMissing && pages[0].slots?.length === 1)
    throw Error('missing-original: AM published, PM original outstanding')
  if (pages.some(({ meta }) => meta.original_status === 'missing-original'))
    throw Error('missing-original: published material does not establish original AM/PM coverage')
}

export async function audit(from = firstTip, through = yesterday(), fetchPage = get, read = source, { allowMorningOnly = false, onWarning = () => {} } = {}) {
  for (const date of [from, through]) {
    const ms = Date.parse(date)
    if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== date)
      throw Error('Expected YYYY-MM-DD')
  }
  if (from > through) throw Error('Invalid date range')

  const [index, llms] = await Promise.all([fetchPage('/tips/index.json'), fetchPage('/llms.txt')])
  const { entries } = JSON.parse(index)
  const llmsLines = llms.split(/\r?\n/)
  const errors = []
  const batchSize = 8
  for (let start = Date.parse(from), end = Date.parse(through); start <= end; start += batchSize * day) {
    const batch = []
    for (let ms = start; ms < start + batchSize * day && ms <= end; ms += day) {
      const date = new Date(ms).toISOString().slice(0, 10)
      batch.push(checkDate(date, entries, llmsLines, fetchPage, read, allowMorningOnly && date === through)
        .then(approved => ({ date, approved }), error => ({ date, error })))
    }
    for (const { date, approved, error } of await Promise.all(batch)) {
      if (error) errors.push(date + ' ' + error.message.split('\n')[0])
      else if (approved?.length) onWarning(date + ' approved-missing: ' + approved.join(', '))
    }
  }
  return errors
}

if (import.meta.main) {
  const [from = firstTip, through = yesterday(), flag, ...extra] = process.argv.slice(2)
  if ((flag && flag !== '--am') || extra.length)
    throw Error('Usage: node scripts/check-tips.mjs [from] [through] [--am]')
  const warnings = []
  const issues = await audit(from, through, get, source, {
    allowMorningOnly: flag === '--am', onWarning: message => warnings.push(message)
  })
  console.log(from, through, 'KST · approved gap dates', warnings.length, '· dates requiring attention', issues.length)
  for (const warning of warnings) {
    console.log('- Warning: ' + warning)
    if (process.env.GITHUB_ACTIONS === 'true') console.warn('::warning::' + warning)
  }
  for (const issue of issues) console.log(issue)
  if (issues.length) process.exitCode = 1
}
