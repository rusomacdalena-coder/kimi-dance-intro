import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

test('homepage menu keeps dark text on the cream open panel and overlay follows real scroll', async () => {
  const css = await read('docs/home/site.css')
  const js = await read('docs/home/site.js')
  const home = await read('docs/index.html')

  assert.match(css, /\.nav\.ink\.menu-open[^{]*\{[^}]*color:\s*var\(--black\)/)
  assert.match(css, /\.nav\.ink\.menu-open nav \{[^}]*background:\s*rgba\(241,\s*232,\s*216,\s*\.96\)/)
  assert.match(js, /const y = where\(\)/)
  assert.match(js, /if \(!live\) st\.y = where\(\)/)
  assert.match(home, /放进来的是视频，/)
  assert.match(home, /data-film/)
  assert.match(home, /data-bite/)
})

test('copy fallback stays in the current section and retry can hide it', async () => {
  const js = await read('docs/home/site.js')
  assert.match(js, /复制失败，请手动复制这个地址/)
  assert.match(js, /box\.hidden = !active/)
  assert.doesNotMatch(js, /请手动复制下面的地址/)
})

test('price uses yuan units and keeps the conversion copy', async () => {
  const home = await read('docs/index.html')
  const js = await read('docs/home/site.js')
  assert.match(home, /拆 1 分钟，/)
  assert.match(home, /1 元。/)
  assert.match(home, /共 160 元/)
  assert.match(home, /1 元是 10 积分/)
  assert.match(js, /共 ' \+ t \+ ' 元'/)
  assert.doesNotMatch(home, /1 块钱/)
  assert.doesNotMatch(home, /¥160/)
  assert.match(home, /台词不经 AI 改写/)
  assert.match(home, /语音识别的错字可能存在，投稿前请人工核对/)
})

test('download installers stay on the published 0.4.27 and 0.4.26 files', async () => {
  const download = await read('docs/download/index.html')
  const home = await read('docs/index.html')
  assert.match(download, /Kimidance-0\.4\.27-macOS\.dmg/)
  assert.match(download, /Kimidance-Windows-Setup-0\.4\.26-r1-x64\.exe/)
  assert.match(home, /Kimidance-Windows-Setup-0\.4\.26-r1-x64\.exe/)
  assert.doesNotMatch(download, /Kimidance-Windows-Setup-0\.4\.27/)
})
