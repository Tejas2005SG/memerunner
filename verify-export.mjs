import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import {join} from 'node:path'
import {config, docs, highlights} from './content.mjs'

const dir=process.argv[2] || 'out'
const forbidden=/\boffline\b|without (?:an? )?internet|ऑफ़?लाइन|बिना इंटरनेट|विज्ञापन|\badvertis\w*|\badmob\b|\bads\b|127\.0\.0\.1:4174/i
let count=0
for(const lang of ['en','hi']){
  for(const slug of ['',...Object.keys(docs)]){
    const route=join(lang==='hi'?'hi':'',slug,'index.html')
    const html=readFileSync(join(dir,route),'utf8')
    const content=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
    assert.doesNotMatch(content,forbidden,route)
    assert(content.includes(`lang="${lang}"`) && content.includes(`mailto:${config.email}`),route)
    assert.equal((content.match(/<h1\b/g)||[]).length,1,route)
    if(!slug){
      for(const row of highlights)assert(content.includes(row[Number(lang==='hi')]),route)
      assert.equal((content.match(/<figure\b/g)||[]).length,29,route)
    }
    for(const [,url] of content.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
      const path=url.split(/[?#]/)[0]
      const file=join(dir,path,path.endsWith('/')?'index.html':'')
      assert(existsSync(file),`${route}: missing ${file}`)
    }
    count++
  }
}
assert.equal(count,20)
console.log(`${dir}: verified ${count} bilingual pages, copy, metadata and local links.`)
