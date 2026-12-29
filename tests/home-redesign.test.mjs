import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

test('homepage keeps AI labels, official downloads, and promo red lines', async () => {
  const home = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8')
  const css = await readFile(new URL('../docs/home/site.css', import.meta.url), 'utf8')
  const js = await readFile(new URL('../docs/home/site.js', import.meta.url), 'utf8')

  assert.match(home, /AI 生成/)
  assert.match(home, /画面由 AI 生成/)
  assert.match(home, /台词不经 AI 改写/)
  assert.match(home, /语音识别的错字可能存在，投稿前请人工核对/)
  assert.match(home, /https:\/\/kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com\/Kimidance-0\.6\.3-stable-macOS-arm64\.zip/)
  assert.match(home, /https:\/\/kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com\/Kimidance-0\.6\.3-stable-Windows-x64-setup\.exe/)
  assert.match(home, /\/home\/site\.js/)
  assert.match(home, /\/favicon\.svg/)
  assert.doesNotMatch(home, /待确认/)
  assert.doesNotMatch(home, /原声实录/)
  assert.doesNotMatch(home, /零篡改/)
  assert.doesNotMatch(home, /一字不改/)
  assert.doesNotMatch(
    home.replaceAll('安全警告', '').replaceAll('安装包安全性', ''),
    /安全/,
  )
  assert.doesNotMatch(home, /无害/)
  assert.doesNotMatch(home, /绝不/)
  assert.doesNotMatch(home, /全球首个/)
  assert.match(css, /prefers-reduced-motion/)
  assert.match(css, /nogl/)
  assert.match(js, /prefers-reduced-motion/)
})

test('download and article pages use the new favicon and lockup', async () => {
  const download = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  const cases = await readFile(new URL('../docs/cases/index.html', import.meta.url), 'utf8')
  const about = await readFile(new URL('../docs/what-is-ai-lapian/index.html', import.meta.url), 'utf8')

  for (const html of [download, cases, about]) {
    assert.match(html, /\/favicon\.svg/)
    assert.match(html, /\/brand\/lockup-on-dark\.svg/)
    assert.doesNotMatch(html, /\/jimisha\.png/)
  }
})

test('inner pages share the homepage nav labels and download button', async () => {
  const pages = [
    '../docs/download/index.html',
    '../docs/cases/index.html',
    '../docs/what-is-ai-lapian/index.html',
    '../docs/invite/index.html',
  ]

  for (const path of pages) {
    const html = await readFile(new URL(path, import.meta.url), 'utf8')
    assert.match(html, /aria-label="主导航"/)
    assert.match(html, />样例</)
    assert.doesNotMatch(html, />价格<|#price/)
    assert.match(html, />案例</)
    assert.match(html, />常见问题</)
    assert.match(html, /class="btn btn--s" href="\/download\/">下载</)
    assert.doesNotMatch(html, />产出示例</)
    assert.doesNotMatch(html, /class="btn btn--s" href="[^"]*">申请邀请码</)
  }

  const download = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  const cases = await readFile(new URL('../docs/cases/index.html', import.meta.url), 'utf8')
  assert.match(download, /公测中。注册送 10 分钟，够拆约 5 集短剧/)
  assert.doesNotMatch(download, /邀请码/)
  assert.match(cases, /下载客户端/)
  assert.doesNotMatch(cases, /申请邀请码/)
})
