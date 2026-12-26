import test from 'node:test'
import assert from 'node:assert/strict'
import { audit, yesterday } from '../scripts/check-tips.mjs'

test('exclude today at midnight in Seoul', () => {
  assert.equal(yesterday(Date.parse('2026-12-31T14:59Z')), '2026-12-30')
  assert.equal(yesterday(Date.parse('2026-12-31T15:00Z')), '2026-12-31')
})

test('distinguish a gap from a broken translated page and a healthy pair', () => {
  const date = '2026-12-20'
  const root = '/tips/' + date + '/'
  const alt = '/tips/en/' + date + '/'
  const read = path => {
    if (path === root) return {title:'가', doc_date:date, lang:'ko-KR', tip:true}
    if (path === alt) return {title:'A', doc_date:date, lang:'en', tip_translation:true}
    throw Error('missing')
  }
  const pages = {
    '/tips/index.json': JSON.stringify({entries:[{date, title:'가', page_path:'/compose-knowledge'+root}]}),
    '/llms.txt': '- ' + date + ' | 가 | scope',
    [root]: '<html lang="ko-KR"><h1>가</h1><article>본문</article><a href="/compose-knowledge'+alt+'">',
    [alt]: '<html lang="en"><h1>A</h1><article>Body</article><a href="/compose-knowledge'+root+'">'
  }
  const run = () => audit('2026-12-19',date,path => pages[path],read)
  assert.deepEqual(run(), ['2026-12-19 missing'])
  pages[alt] = '<html lang="en"><h1>A</h1>'
  assert.match(run()[1], /article/)
  pages['/tips/index.json'] = '{"entries":[]}'
  assert.match(run()[1], /index/)
})
