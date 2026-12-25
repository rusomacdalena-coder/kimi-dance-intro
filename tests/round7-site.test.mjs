import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

test('mid-width homepage collapses the support toggle and stacks case titles above meta', async () => {
  const homeCss = await read('docs/home/site.css')
  const support = await read('src/components/wechat-support.css')
  assert.match(support, /@media \(width > 760px\) and \(max-width: 1365px\)/)
  assert.match(support, /body:is\(:has\(\.reel\), :has\(\.brand-page\)\) #wechat-toggle \{[\s\S]*width: 44px/)
  assert.match(support, /body:is\(:has\(\.reel\), :has\(\.brand-page\)\) \.wechat-toggle-label \{ display: none; \}/)
  assert.match(support, /support-foot-visible/)
  assert.match(homeCss, /@media \(max-width: 860px\)[\s\S]*\.cases li a \{ grid-template-areas: "n n n" "k s t" "h h h" \}/)
  assert.match(homeCss, /\.cases li a > span \{ grid-area: k; justify-self: start \}/)
})
