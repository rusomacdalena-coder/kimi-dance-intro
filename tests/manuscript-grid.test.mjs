import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

test('manuscript sheet uses one cell per character and keeps shot cards off the text', async () => {
  const home = await read('docs/index.html')
  const css = await read('docs/home/site.css')
  const js = await read('docs/home/site.js')

  assert.match(home, /class="ch"/)
  assert.match(home, /<span class="ch">人<\/span><span class="ch">物<\/span><span class="ch">：<\/span>/)
  assert.match(home, /AI 生成/)
  assert.doesNotMatch(home, /积分/)
  assert.match(css, /\.sheet \.ch/)
  assert.match(css, /grid-template-columns: repeat\(var\(--cols\)/)
  assert.match(css, /align-content: start/)
  assert.match(css, /outline: 1px solid var\(--g\)/)
  assert.doesNotMatch(css, /letter-spacing: calc\(var\(--c\) - var\(--fs\)\)/)
  assert.match(css, /\.peek \{ position: relative; top: auto; z-index: 1;/)
  assert.doesNotMatch(css, /\.peek \{ position: sticky; z-index: 2; top: 58px;/)
  assert.match(js, /padSheet/)
  assert.match(home, /行尾补空格/)
})
