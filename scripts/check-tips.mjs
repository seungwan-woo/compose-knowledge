import { execFile } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { promisify } from 'node:util'
import { parse } from 'yaml'
import { parse as html } from 'parse5'

const day = 86400000
const firstTip = '2026-11-16'
const firstSlottedTip = '2026-12-26'
const sitePath = '/compose-knowledge'
const siteUrl = 'https://seungwan-woo.github.io' + sitePath
const run = promisify(execFile)
const isSlotHeading = heading => /^(AM|PM) · \S/.test(heading)

export function yesterday(now = Date.now()) {
  return new Date(now + 9 * 3600000 - day).toISOString().slice(0, 10)
}

async function get(path) {
  const { stdout } = await run('curl', ['-fsS', '--retry', '2', '--max-time', '20', siteUrl + path])
  return stdout
}

function source(path) {
  const md = readFileSync('docs' + path.slice(0, -1) + '.md', 'utf8')
  const [, frontMatter, body] = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)/) ?? []
  const meta = frontMatter && parse(frontMatter)
  if (meta?.permalink !== path || !meta.title || !body.trim())
    throw Error('invalid Markdown ' + path)
  return { ...meta, slotHeadings: markdownSlotHeadings(body) }
}

function markdownSlotHeadings(body) {
  const headings = []
  let fence
  for (const line of body.split(/\r?\n/)) {
    const delimiter = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (fence) {
      if (delimiter && delimiter[1].startsWith(fence) && !delimiter[2].trim()) fence = undefined
      continue
    }
    if (delimiter) {
      fence = delimiter[1]
      continue
    }
    const heading = line.match(/^ {0,3}##[ \t]+(.+)$/)?.[1].replace(/[ \t]+#+[ \t]*$/, '').trim()
    if (heading && isSlotHeading(heading)) headings.push(heading)
  }
  return headings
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
    if (translation.tip_translation !== true || translation.tip || translation.doc_date !== date || translation.lang !== lang)
      throw Error('invalid translation metadata at ' + url)
  }

  const rows = entries.filter(row => row.date === date)
  if (rows.length !== 1 || rows[0].page_path !== sitePath + path || rows[0].title !== main.title)
    throw Error('missing, stale or duplicate public index entry')
  if (!llmsLines.some(line => line.startsWith('- ' + date + ' | ' + main.title + ' |')))
    throw Error('missing llms entry')

  const languagePaths = { [mainLanguage]: localCopy ? localPath : path, [otherLanguage]: otherPath }
  const originalsMissing = main.original_status === 'missing-original'
  const pages = [[path, main], ...translations].map(([url, meta]) => {
    const slots = date >= firstSlottedTip ? meta.slotHeadings ?? [] : undefined
    if (slots) {
      const [morning, afternoon] = slots
      if (!morning?.startsWith('AM · ') || slots.length > 2 ||
          ((!allowMorningOnly && !originalsMissing || afternoon) && !afternoon?.startsWith('PM · ')))
        throw Error('expected ' + (allowMorningOnly ? 'AM with optional PM' : 'AM then PM') + ' Markdown headings at ' + url)
    }
    return { url, meta, slots }
  })
  if (pages.some(page => page.slots?.length !== pages[0].slots?.length))
    throw Error('AM/PM coverage differs across translations')
  for (const { url, meta, slots } of pages) {
    checkPage(await fetchPage(url), url, meta, languagePaths, slots)
  }
  if (originalsMissing && pages[0].slots?.length === 1)
    throw Error('missing-original: AM published, PM original outstanding')
  if (pages.some(({ meta }) => meta.original_status === 'missing-original'))
    throw Error('missing-original: published material does not establish original AM/PM coverage')
}

export async function audit(from = firstTip, through = yesterday(), fetchPage = get, read = source, { allowMorningOnly = false } = {}) {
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
      batch.push(checkDate(date, entries, llmsLines, fetchPage, read, allowMorningOnly && date === through).catch(error =>
        date + ' ' + error.message.split('\n')[0]))
    }
    errors.push(...(await Promise.all(batch)).filter(Boolean))
  }
  return errors
}

if (import.meta.main) {
  const [from = firstTip, through = yesterday(), flag, ...extra] = process.argv.slice(2)
  if ((flag && flag !== '--am') || extra.length)
    throw Error('Usage: node scripts/check-tips.mjs [from] [through] [--am]')
  const issues = await audit(from, through, get, source, { allowMorningOnly: flag === '--am' })
  console.log(from, through, 'KST · dates requiring attention', issues.length)
  for (const issue of issues) console.log(issue)
  if (issues.length) process.exitCode = 1
}
