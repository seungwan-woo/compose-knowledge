import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { markdownSlotHeadings, tipCoverage } from '../src/knowledge/tip-coverage.ts';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const dates=readdirSync(new URL('docs/tips/',root)).filter(p=>/^\d{4}-\d\d-\d\d\.md$/.test(p));
test('every dated original has one canonical flag and corresponding aligned visual translation',()=>{
  const backfilled=Array.from({length:20},(_,i)=>new Date(Date.UTC(2026,10,16+i)).toISOString().slice(0,10)+'.md');
  for(const file of backfilled)assert.ok(dates.includes(file),`Missing backfilled date ${file}`);
  for(const file of dates){
    const source=read(`docs/tips/${file}`);
    const [, header, body] = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)/) ?? [];
    assert.ok(header, file);
    const meta = parse(header);
    const { hidden } = tipCoverage(meta, file.slice(0, 10), markdownSlotHeadings(body), Boolean(body.trim()));
    if (hidden) {
      for (const lang of ['ko', 'en']) {
        assert.ok(!existsSync(new URL(`docs/tips/${lang}/${file}`, root)), file);
      }
      continue;
    }
    assert.match(source,/^tip: true$/m);assert.doesNotMatch(source,/^tip_translation:/m);
    if(!backfilled.includes(file)&&!/^visuals: true$/m.test(source))continue;
    assert.match(source,/^visuals: true$/m);
    const lang=source.match(/^lang: (.+)$/m)?.[1];assert.ok(['ko-KR','en'].includes(lang));
    const other=lang==='en'?'ko':'en';const translation=read(`docs/tips/${other}/${file}`);
    assert.match(translation,/^tip_translation: true$/m);assert.doesNotMatch(translation,/^tip: true$/m);
    const kinds=s=>[...new Set([...s.matchAll(/data-demo="([^"]+)"/g)].map(m=>m[1]))].sort();
    assert.deepEqual(kinds(source),kinds(translation),file);
    assert.ok(kinds(source).length>0);
    for(const html of [source,translation]){
      assert.ok((html.match(/data-demo-mount/g)||[]).length===(html.match(/<figcaption>/g)||[]).length);
      assert.doesNotMatch(html,/<script|\son(?:click|input|change)=/i);
      assert.match(html,/conceptual|개념/i);
    }
  }
});
test('automatic canonical indexes and opt-in local assets remain the publishing path',()=>{
  for(const p of ['docs/index.md','docs/tips/index.md','docs/tips/index.json','docs/llms.txt'])assert.match(read(p),/where: ["']tip["'], true/);
  assert.match(read('docs/_layouts/default.html'),/if page.visuals/);
  assert.doesNotMatch(read('docs/assets/visual-demos.js'),/https?:\/\/[^'" ]+(?:\.js|\.css)/);
});
