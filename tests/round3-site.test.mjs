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

  assert.ok(black && ink, 'menu colors must stay readable from the built CSS')
  const lightOnDark = contrastRatio(hexRgb(ink[1]), hexRgb('#0e0d0b'))
  const darkOnCream = contrastRatio(hexRgb(black[1]), hexRgb('#f4ede2'))
  assert.ok(darkOnCream >= 4.5, `ink menu text contrast ${darkOnCream.toFixed(2)}`)
  assert.ok(lightOnDark >= 4.5, `dark menu text contrast ${lightOnDark.toFixed(2)}`)
  assert.match(css, /\.nav\.ink \{ color: var\(--black\) \}/)
  assert.match(js, /const y = st\.y/)
  assert.match(js, /if \(!live\) st\.y = where\(\)/)
  assert.match(js, /else \{ st\.y = where\(\); bar\(\); \}/)
  assert.match(home, /扔进去一部片子，/)
  assert.match(home, /data-film/)
  assert.match(home, /data-bite/)
})

test('copy fallback stays in the current section and retry can hide it', async () => {
  const js = await read('docs/home/site.js')
  assert.match(js, /已复制，发到电脑上打开/)
  assert.match(js, /data-copy/)
})

test('public pages keep pricing in the client', async () => {
  const home = await read('docs/index.html')
  const js = await read('docs/home/site.js')
  const llms = await read('docs/llms.txt')
  const download = await read('docs/download/index.html')
  for (const page of [download, llms]) {
    assert.doesNotMatch(page, /#price|id="price"|data-calc|\d+\s*元|[¥￥]\s*\d|"price"\s*:/)
  }
  assert.match(home, /id="price"/)
  assert.doesNotMatch(js, /data-calc|data-sum/)
  assert.match(home, /台词不经 AI 改写|台词按原音原样保留、不经 AI 改写/)
  assert.match(home, /语音识别的错字可能存在，投稿前请人工核对/)
})

test('Windows install copy separates system prompt from antivirus and does not bypass warnings', async () => {
  const home = await read('docs/index.html')
  const download = await read('docs/download/index.html')
  assert.match(home, /已保护你的电脑/)
  assert.match(home, /杀毒软件/)
  for (const page of [download]) {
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
  assert.match(download, /Get-FileHash -Algorithm SHA256/)
  assert.match(download, /只从本页的下载按钮获取安装包/)
})

test('download installers use macOS 0.6.2 and Windows 0.6.3', async () => {
  const download = await read('docs/download/index.html')
  const home = await read('docs/index.html')
  assert.match(download, /Kimidance-0\.6\.2-stable-macOS-arm64\.zip/)
  assert.match(download, /Kimidance-0\.6\.3-stable-Windows-x64-setup\.exe/)
  assert.match(home, /Kimidance-0\.6\.3-stable-Windows-x64-setup\.exe/)
  assert.doesNotMatch(home, /Kimidance-0\.6\.2-stable-Windows-x64-setup\.exe|Kimidance-Windows-Setup-0\.6\.0-x64\.exe/)
  assert.doesNotMatch(download, /Kimidance-Windows-Setup-0\.4\.27/)
})
