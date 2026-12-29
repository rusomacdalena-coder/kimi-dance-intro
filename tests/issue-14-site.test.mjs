import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const MAC_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-macOS-arm64.zip'
const WIN_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-Windows-x64-setup.exe'
const MAC_SHA = '80272603974d2d4bf2435848b323a4e5f1759a4e776c03ac4b930385e2febf8c'
const WIN_SHA = 'aab1d5683101aaa52f52eebb1b82b16798987667357acd9ebc44c27334bac398'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

test('用户打开新 PR 构建后的官网首页与下载页 → 看到下载链接仍为现有公开正式版（macOS 0.6.2 / Windows 0.6.2），无内部白名单测试版入口。', async () => {
  const home = await read('docs/index.html')
  const download = await read('docs/download/index.html')
  const shared = await read('src/lib/downloads.mjs')

  for (const page of [home, download]) {
    assert.match(page, new RegExp(MAC_URL.replaceAll('.', '\\.')))
    assert.match(page, new RegExp(WIN_URL.replaceAll('.', '\\.')))
    assert.doesNotMatch(page, /白名单/)
    assert.doesNotMatch(page, /内部测试/)
    assert.doesNotMatch(
      page,
      /https:\/\/api\.kimidance\.com\/downloads\/(?!Kimidance-0\.6\.0-stable-macOS-arm64\.zip)[^"' ]+\.(?:zip|dmg)/,
    )
    assert.doesNotMatch(
      page,
      /https:\/\/api\.kimidance\.com\/downloads\/(?!Kimidance-Windows-Setup-0\.6\.0-x64\.exe)[^"' ]+\.(?:exe|msi)/,
    )
  }

  assert.equal(download.match(/版本 0\.6\.2/g)?.length, 2)
  assert.match(download, new RegExp(MAC_SHA))
  assert.match(download, new RegExp(WIN_SHA))
  assert.match(shared, /MAC_VERSION = '0\.6\.2'/)
  assert.match(shared, /WIN_VERSION = '0\.6\.2'/)
  assert.match(shared, new RegExp(MAC_SHA))
  assert.match(shared, new RegExp(WIN_SHA))
})

test('用户浏览官网首页与价格区域 → 不再展示旧版「每分钟 1 元」公开价格与价格计算器，改为引导在客户端查看费用。', async () => {
  const home = await read('docs/index.html')
  const download = await read('docs/download/index.html')
  const llms = await read('docs/llms.txt')
  const js = await read('docs/home/site.js')

  for (const page of [download, llms]) {
    assert.doesNotMatch(page, /每分钟 1 元/)
    assert.doesNotMatch(page, /拆 1 分钟/)
    assert.doesNotMatch(page, /#price|id="price"|data-calc/)
    assert.doesNotMatch(page, /\d+\s*元/)
    assert.doesNotMatch(page, /[¥￥]\s*\d/)
  }

  assert.doesNotMatch(home, /每分钟 1 元/)
  assert.doesNotMatch(home, /拆 1 分钟/)
  assert.doesNotMatch(home, /data-calc/)
  assert.match(home, /id="price"/)
  assert.match(home, /¥59/)
  assert.match(home, /¥149/)
  assert.match(home, /¥599/)
  assert.doesNotMatch(js, /data-calc|data-sum/)
  assert.match(llms, /具体费用在客户端查看/)
  assert.doesNotMatch(llms, /1 元 \/ 视频分钟/)
})

test('核对 git diff 与 PR #12 合并前、PR #13、PR #15 → 确认无旧版本回退覆盖最新修改，且支付/计费逻辑未改动。', async () => {
  const home = await read('docs/index.html')
  const download = await read('docs/download/index.html')
  const llms = await read('docs/llms.txt')
  const shared = await read('src/lib/downloads.mjs')
  const pauseReport = await read('reports/pause-downloads.md')

  assert.match(home, /id="price"/)
  assert.doesNotMatch(home, /data-calc|每分钟 1 元/)
  assert.match(home, /mailto:oliver@kimidance\.com/)
  assert.doesNotMatch(home, /oliverzhu929598@gmail\.com/)
  assert.match(download, /mailto:oliver@kimidance\.com/)
  assert.match(download, new RegExp(MAC_URL.replaceAll('.', '\\.')))
  assert.match(download, new RegExp(WIN_URL.replaceAll('.', '\\.')))
  assert.match(llms, /具体费用在客户端查看/)
  assert.match(llms, /oliver@kimidance\.com/)
  assert.doesNotMatch(llms, /1 元 \/ 视频分钟/)
  assert.match(shared, /MAC_VERSION = '0\.6\.2'/)
  assert.match(shared, /WIN_VERSION = '0\.6\.2'/)
  assert.match(pauseReport, /oliverzhu929598@gmail\.com/)
  assert.match(download, /微信扫码充值/)
  assert.doesNotMatch(download, /应用内充值即将上线/)
})
