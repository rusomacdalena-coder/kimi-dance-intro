import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

test('download page keeps official installers and wraps long checksum text', async () => {
  const html = await read('docs/download/index.html')
  const cssFiles = (await readdir(new URL('../docs/_astro', import.meta.url))).filter((name) => name.endsWith('.css'))
  const css = (await Promise.all(cssFiles.map((name) => read('docs/_astro/' + name)))).join('\n')

  assert.match(html, /https:\/\/api\.kimidance\.com\/downloads\/Kimidance-0\.4\.27-macOS\.dmg/)
  assert.match(html, /https:\/\/api\.kimidance\.com\/downloads\/Kimidance-Windows-Setup-0\.4\.26-r1-x64\.exe/)
  assert.match(html, /c0e23eadf069beb673b3df4423a6542ba9e8582da4790cd107665fd2a01b4561/)
  assert.match(html, /overflow-x-auto/)
  assert.match(html, /data-menu/)
  assert.match(html, /wechat-support/)
  assert.doesNotMatch(html, /overflow-x:\s*hidden/)
  assert.match(css, /table-scroll|overflow-wrap:\s*anywhere|overflow-x:\s*auto/)
})

test('case pages wrap shot tables and drop the old homepage sample line', async () => {
  const cases = await read('docs/cases/index.html')
  const detail = await read('docs/cases/shi-guang-he-ni-dou-hen-mei/index.html')
  const template = await read('docs/guides/lapian-template/index.html')

  assert.match(cases, /去首页看剧本和分镜表样例/)
  assert.doesNotMatch(cases, /去首页看《时光和你都很美》的十行/)
  assert.match(detail, /class="table-scroll"/)
  assert.match(template, /class="table-scroll"/)
})

test('about redirect lands on the homepage usage note, and 404 is noindex', async () => {
  const about = await read('docs/about/index.html')
  const home = await read('docs/index.html')
  const notFound = await read('docs/404.html')

  assert.match(about, /\/#about/)
  assert.match(home, /id="about"/)
  assert.match(notFound, /noindex/)
  assert.match(notFound, /https:\/\/kimidance\.com\/404\.html/)
  assert.doesNotMatch(notFound, /https:\/\/kimidance\.com\/404\//)
})

test('homepage exposes a mobile menu, copy fallback, and design-draft price', async () => {
  const home = await read('docs/index.html')
  const js = await read('docs/home/site.js')
  const css = await read('docs/home/site.css')

  assert.match(home, /data-menu/)
  assert.match(home, /data-copy-fallback/)
  assert.match(home, /共 160 元/)
  assert.match(home, /拆 1 分钟，/)
  assert.match(home, /1 元。/)
  assert.match(home, /公测中。注册送 100 积分，够拆 10 分钟视频/)
  assert.doesNotMatch(home, /邀请码/)
  assert.match(js, /复制失败，请手动复制这个地址/)
  assert.match(js, /data-copy-again/)
  assert.match(js, /nearestFallback/)
  assert.match(js, /copyUrl\(b\.dataset\.copy, b\)/)
  assert.match(js, /box === current/)
  assert.match(css, /\.nav\.ink\.menu-open/)
  assert.match(js, /const y = where\(\)/)
  assert.match(css, /\.nav-menu/)
  assert.match(css, /\.nav\.menu-open nav/)
  assert.match(css, /\.nav\.menu-open \{[^}]*opacity:\s*1\s*!important/)
})

test('public pages describe deliverables as script and shot table, and keep invite route', async () => {
  const download = await read('docs/download/index.html')
  const what = await read('docs/what-is-ai-lapian/index.html')
  const invite = await read('docs/invite/index.html')
  const llms = await read('docs/llms.txt')

  assert.match(download, /工具输出的剧本和分镜表/)
  assert.doesNotMatch(download, /叙事分析/)
  assert.match(what, /输出剧本和分镜表/)
  assert.doesNotMatch(what, /叙事节奏分析/)
  assert.doesNotMatch(what, /分镜速查表/)
  assert.match(invite, /这个旧链接仍然可用/)
  assert.match(invite, /noindex/)
  assert.doesNotMatch(invite, /复制邀请码/)
  assert.doesNotMatch(invite, /粘贴邀请码/)
  assert.doesNotMatch(invite, /navigator\.clipboard/)
  assert.match(llms, /剧本和分镜表/)
  assert.doesNotMatch(llms, /邀请码/)
  const sitemap = await read('docs/sitemap-0.xml')
  assert.doesNotMatch(sitemap, /\/invite\//)
})

test('published pages except the invite route do not promote invite codes', async () => {
  const pages = [
    'docs/index.html',
    'docs/download/index.html',
    'docs/cases/index.html',
    'docs/what-is-ai-lapian/index.html',
    'docs/guides/lapian-template/index.html',
    'docs/llms.txt',
    'docs/llms-full.txt',
  ]
  for (const path of pages) {
    const html = await read(path)
    assert.doesNotMatch(html, /邀请码/, path)
  }
})
