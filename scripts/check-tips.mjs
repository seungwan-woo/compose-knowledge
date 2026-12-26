import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { parse as html } from 'parse5'

const day = 86400000
export function yesterday(now = Date.now()) {
  return new Date(now + 9 * 3600000 - day).toISOString().slice(0, 10)
}

function get(path) {
  return execFileSync('curl', ['-fsS', '--retry', '2', '--max-time', '20',
    'https://seungwan-woo.github.io/compose-knowledge' + path], {encoding:'utf8'})
}

function source(path) {
  const md = readFileSync('docs' + path.slice(0, -1) + '.md', 'utf8')
  const meta = parse(md.split(/^---\r?$/m)[1])
  if (meta.permalink !== path || !meta.title || !md.split(/^---\r?$/m)[2]?.trim())
    throw Error('invalid Markdown ' + path)
  return meta
}

function find(node, tag) {
  if (node.nodeName === tag) return node
  for (const child of node.childNodes ?? []) {
    const match = find(child, tag)
    if (match) return match
  }
}
function text(node) {
  return node?.value ?? (node?.childNodes ?? []).map(text).join('')
}

export function audit(from, through, fetchPage = get, read = source) {
  for (const date of [from, through])
    if (new Date(date).toISOString().slice(0,10) !== date) throw Error('Expected YYYY-MM-DD')
  if (from > through) throw Error('Invalid date range')
  const {entries} = JSON.parse(fetchPage('/tips/index.json'))
  const llms = fetchPage('/llms.txt')
  const errors = []
  for (let ms = Date.parse(from); ms <= Date.parse(through); ms += day) {
    const date = new Date(ms).toISOString().slice(0,10)
    const path = '/tips/' + date + '/'
    try {
      const main = read(path)
      const other = main.lang === 'en' ? 'ko' : 'en'
      const alt = '/tips/' + other + '/' + date + '/'
      const translation = read(alt)
      if (main.tip !== true || translation.tip_translation !== true ||
          main.tip_translation || translation.tip ||
          main.doc_date !== date || translation.doc_date !== date ||
          main.lang !== (other === 'ko' ? 'en' : 'ko-KR') ||
          translation.lang !== (other === 'ko' ? 'ko-KR' : 'en'))
        throw Error('invalid bilingual metadata')
      const rows = entries.filter(row => row.date === date)
      if (rows.length !== 1 || rows[0].page_path !== '/compose-knowledge' + path ||
          rows[0].title !== main.title) throw Error('missing, stale or duplicate public index entry')
      if (!llms.includes('- ' + date + ' | ' + main.title + ' |')) throw Error('missing llms entry')
      for (const [url, meta, peer] of [[path, main, alt], [alt, translation, path]]) {
        const body = fetchPage(url)
        const doc = html(body)
        if (text(find(doc, 'h1')).trim() !== meta.title ||
            !text(find(doc, 'article')).trim() ||
            !body.includes('href="/compose-knowledge' + peer + '"') ||
            !body.includes('<html lang="' + meta.lang + '">'))
          throw Error('check title, article, language and peer link at ' + url)
      }
    } catch (error) {
      errors.push(date + ' ' + error.message.split('\n')[0])
    }
  }
  return errors
}

if (import.meta.main) {
  const from = process.argv[2] ?? '2026-12-19'
  const through = process.argv[3] ?? yesterday()
  const issues = audit(from, through)
  console.log(from, through, 'KST · dates requiring attention', issues.length)
  for (const issue of issues) console.log(issue)
  if (issues.length) process.exitCode = 1
}
