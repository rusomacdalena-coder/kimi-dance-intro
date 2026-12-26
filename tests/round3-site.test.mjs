import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

const hexRgb = (hex) => {
  const value = hex.replace('#', '')
  return [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16))
}

const channelLum = (channel) => {
  const value = channel / 255
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

const contrastRatio = (foreground, background) => {
  const lum = ([r, g, b]) => 0.2126 * channelLum(r) + 0.7152 * channelLum(g) + 0.0722 * channelLum(b)
  const first = lum(foreground)
  const second = lum(background)
  const [hi, lo] = first > second ? [first, second] : [second, first]
  return (hi + 0.05) / (lo + 0.05)
}

const composite = (rgba, under) => rgba.slice(0, 3).map((channel, index) => channel * rgba[3] + under[index] * (1 - rgba[3]))

test('homepage menu keeps dark text on the cream open panel and overlay follows real scroll', async () => {
  const css = await read('docs/home/site.css')
  const js = await read('docs/home/site.js')
  const home = await read('docs/index.html')
  const black = css.match(/--black:\s*(#[0-9a-fA-F]{6})/)
  const ink = css.match(/--ink:\s*(#[0-9a-fA-F]{6})/)
  const panel = css.match(/\.nav\.ink\.menu-open nav \{[^}]*background:\s*rgba\((\d+),\s*(\d+),\s*(\d+),\s*(\.\d+|\d+(?:\.\d+)?)\)/)

  assert.match(css, /\.nav\.ink\.menu-open[^{]*\{[^}]*color:\s*var\(--black\)/)
  assert.match(css, /\.nav\.ink\.menu-open nav \{[^}]*background:\s*rgba\(241,\s*232,\s*216,\s*\.96\)/)
  assert.ok(black && ink && panel, 'menu colors must stay readable from the built CSS')

  const creamPanel = composite(
    [Number(panel[1]), Number(panel[2]), Number(panel[3]), Number(panel[4])],
    hexRgb('#0d0c0a'),
  )
  const darkOnCream = contrastRatio(hexRgb(black[1]), creamPanel)
  const lightOnDark = contrastRatio(hexRgb(ink[1]), hexRgb('#0d0c0a'))
  const oldLightOnCream = contrastRatio(hexRgb(ink[1]), creamPanel)

  assert.ok(darkOnCream >= 4.5, `ink menu text contrast ${darkOnCream.toFixed(2)}`)
  assert.ok(lightOnDark >= 4.5, `dark menu text contrast ${lightOnDark.toFixed(2)}`)
  assert.ok(oldLightOnCream < 4.5, 'the previous light-on-cream menu would fail contrast')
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

test('public pages keep pricing in the client', async () => {
  const home = await read('docs/index.html')
  const js = await read('docs/home/site.js')
  const llms = await read('docs/llms.txt')
  const download = await read('docs/download/index.html')
  for (const page of [home, download, llms]) {
    assert.doesNotMatch(page, /#price|id="price"|data-calc|\d+\s*元|[¥￥]\s*\d|"price"\s*:/)
  }
  assert.doesNotMatch(js, /data-calc|data-sum|#price/)
  assert.match(home, /台词不经 AI 改写/)
  assert.match(home, /语音识别的错字可能存在，投稿前请人工核对/)
})

test('Windows install copy separates system prompt from antivirus and does not bypass warnings', async () => {
  const home = await read('docs/index.html')
  const download = await read('docs/download/index.html')
  for (const page of [home, download]) {
    assert.match(page, /Windows 已保护你的电脑|已保护你的电脑/)
    assert.match(page, /杀毒软件/)
    assert.match(page, /SHA-256/)
    assert.match(page, /若未出现安全警告，请按照安装向导完成安装/)
    assert.match(page, /如遇安全警告、杀毒软件报毒或无法确认安装包安全性，请暂停安装并联系官方客服/)
    assert.doesNotMatch(page, /仍要运行/)
    assert.doesNotMatch(page, /更多信息/)
    assert.doesNotMatch(page, /白名单/)
    assert.doesNotMatch(page, /加入信任/)
    assert.doesNotMatch(page, /关闭杀毒/)
  }
  assert.match(home, /PowerShell/)
  assert.match(download, /Get-FileHash -Algorithm SHA256/)
  assert.match(download, /只从本页的下载按钮获取安装包/)
})

test('download installers stay on the published 0.4.27 and 0.4.26 files', async () => {
  const download = await read('docs/download/index.html')
  const home = await read('docs/index.html')
  assert.match(download, /Kimidance-0\.4\.27-macOS\.dmg/)
  assert.match(download, /Kimidance-Windows-Setup-0\.4\.26-r1-x64\.exe/)
  assert.match(home, /Kimidance-Windows-Setup-0\.4\.26-r1-x64\.exe/)
  assert.doesNotMatch(download, /Kimidance-Windows-Setup-0\.4\.27/)
})
