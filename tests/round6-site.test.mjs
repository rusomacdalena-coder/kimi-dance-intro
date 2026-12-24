import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

test('phone menu closes from header download, brand, history, and viewport changes', async () => {
  const homeJs = await read('docs/home/site.js')
  const download = await read('docs/download/index.html')
  assert.match(homeJs, /nav\?\.querySelectorAll\('\.btn--s, \.lock'\)/)
  assert.match(homeJs, /addEventListener\('hashchange', close\)/)
  assert.match(homeJs, /addEventListener\('popstate', close\)/)
  assert.match(homeJs, /addEventListener\('resize', close\)/)
  assert.match(homeJs, /addEventListener\('orientationchange', close\)/)
  assert.match(download, /querySelectorAll\("\.btn--s, \.lock"\)|querySelectorAll\('\.btn--s, \.lock'\)/)
  assert.match(download, /addEventListener\("resize"/)
  assert.match(download, /addEventListener\("orientationchange"/)
})

test('inner page menu button does not wrap at narrow widths', async () => {
  const brand = await read('src/styles/brand-pages.css')
  const download = await read('docs/download/index.html')
  const cssHref = download.match(/href="(\/_astro\/_slug_[^"]+\.css)"/)
  assert.ok(cssHref, 'download page should load the brand stylesheet')
  const css = await read('docs' + cssHref[1])
  assert.match(brand, /\.nav-menu \{[\s\S]*white-space:\s*nowrap/)
  assert.match(brand, /@media \(max-width: 360px\)/)
  assert.match(css, /white-space:nowrap/)
})

test('price total stacks on narrow screens and keeps yuan units', async () => {
  const css = await read('docs/home/site.css')
  const home = await read('docs/index.html')
  assert.match(css, /\.sum \{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/)
  assert.match(css, /\.sum span:first-child \{ white-space: nowrap \}/)
  assert.match(home, /全部拆完/)
  assert.match(home, /共 160 元/)
  assert.match(home, /1 元是 10 积分/)
})

test('template page names the exported shot table without binding an internal filename', async () => {
  const template = await read('docs/guides/lapian-template/index.html')
  const cases = await read('docs/cases/shi-guang-he-ni-dou-hen-mei/index.html')
  assert.match(template, /积米律动导出的分镜表 CSV 也使用类似结构/)
  assert.doesNotMatch(template, /breakdown\.csv/)
  assert.match(cases, /breakdown\.csv/)
})

test('landscape phones keep the copy-download entry and a bounded support sheet', async () => {
  const homeCss = await read('docs/home/site.css')
  const support = await read('src/components/wechat-support.css')
  assert.match(homeCss, /orientation: landscape\) and \(max-height: 500px\) and \(pointer: coarse\)/)
  assert.match(homeCss, /\.btn\.only-phone \{ display: inline-flex \}/)
  assert.match(homeCss, /\.only-desk, \.get a, \.cards, \.cards \.btn \{ display: none \}/)
  assert.match(homeCss, /\.down-more \{ display: grid; gap: 20px; justify-items: start \}/)
  assert.match(homeCss, /\.tag \{ right: calc\(var\(--pad\) \+ 56px\) \}/)
  assert.match(support, /max-height: calc\(100dvh - 8px\)/)
  assert.match(support, /wechat-panel-body/)
  assert.match(support, /support-foot-visible/)
  assert.match(support, /hero-in-view:has\(\.reel\) \.wechat-support \{ bottom: calc\(78px \+ env\(safe-area-inset-bottom\)\)/)
})
