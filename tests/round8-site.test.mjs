import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

test('sample filters stack before three columns overflow and mid-width support stays clear of inner pages', async () => {
  const homeCss = await read('docs/home/site.css')
  const support = await read('src/components/wechat-support.css')
  assert.match(homeCss, /@media \(max-width: 1208px\)[\s\S]*\.cast \{ position: static; grid-column: 1 \/ -1; order: -1;/)
  assert.match(homeCss, /@media \(width > 760px\) and \(max-width: 1365px\) \{\s*\.cases-top p \{ padding-right: 56px \}/)
  assert.match(support, /body:is\(:has\(\.reel\), :has\(\.brand-page\)\) #wechat-toggle \{[\s\S]*width: 44px/)
  assert.match(support, /body:is\(:has\(\.reel\), :has\(\.brand-page\)\) \.wechat-toggle-label \{ display: none; \}/)
  assert.match(support, /body:has\(\.brand-page\) \.brand-main \{[\s\S]*padding-right: max\(var\(--pad\), 88px\)/)
  assert.match(support, /support-foot-visible/)
})
