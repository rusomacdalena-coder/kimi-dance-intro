import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const NOTICE =
  '服务暂时中断，正在紧急处理。已安装的软件可能暂时无法登录或开始任务，请稍后再试。'

function visibleText(html) {
  const bodyAt = html.indexOf('<body')
  assert.ok(bodyAt >= 0, 'page has a body')
  const body = html.slice(bodyAt)
  return body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

test('用户打开积米律动官网首页，页面最上方不再出现声明：「服务暂时中断，正在紧急处理。已安装的软件可能暂时无法登录或开始任务，请稍后再试。」', async () => {
  const html = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8')
  const text = visibleText(html)
  assert.equal(html.includes(NOTICE), false)
  assert.equal(html.includes('service-outage-notice'), false)
  assert.equal(html.includes('已恢复'), false)
  assert.equal(text.startsWith(NOTICE), false)
  assert.match(html, /把任何片子，/)
})

test('用户打开积米律动官网的下载页，页面最上方不再出现同一则声明。', async () => {
  const html = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  const text = visibleText(html)
  assert.equal(html.includes(NOTICE), false)
  assert.equal(html.includes('service-outage-notice'), false)
  assert.equal(html.includes('已恢复'), false)
  assert.equal(text.startsWith(NOTICE), false)
  assert.match(html, /下载积米律动客户端/)
})

test('首页和下载页撤掉声明后，其余内容不变：下载入口和现有版本说明仍在。', async () => {
  const home = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8')
  const download = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  const downloadSource = await readFile(new URL('../src/pages/download.astro', import.meta.url), 'utf8')

  assert.equal(home.includes(NOTICE), false)
  assert.equal(download.includes(NOTICE), false)

  assert.match(home, /把任何片子，/)
  assert.match(home, /直接拆成剧本和分镜/)
  assert.match(home, /台词不经 AI 改写/)
  assert.match(home, /href="\/download\/"/)
  assert.match(home, /免费试拆 10 分钟/)
  assert.match(home, /AI 生成/)
  assert.match(home, /语音识别的错字可能存在，投稿前请人工核对/)

  assert.match(download, /下载积米律动客户端/)
  assert.match(download, /公测中。注册送 10 分钟，够拆约 5 集短剧/)
  assert.doesNotMatch(download, /邀请码/)
  assert.doesNotMatch(download, /客户端下载暂时关闭/)
  assert.match(download, /https:\/\/kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com\/Kimidance-0\.6\.2-stable-macOS-arm64\.zip/)
  assert.match(download, /https:\/\/kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com\/Kimidance-0\.6\.3-stable-Windows-x64-setup\.exe/)
  assert.match(download, /https:\/\/api\.kimidance\.com\/downloads\/Kimidance-0\.6\.0-stable-macOS-arm64\.zip/)
  assert.match(download, /https:\/\/kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com\/Kimidance-0\.6\.2-stable-Windows-x64-setup\.exe/)
  assert.match(download, /下载 macOS 版 0\.6\.2/)
  assert.match(download, /下载 Windows 版 0\.6\.3/)
  assert.equal(download.match(/版本 0\.6\.2/g)?.length, 1)
  assert.equal(download.match(/版本 0\.6\.3/g)?.length, 1)
  assert.match(download, /e4c6346dc30a672e3ec7991a9c77c216cc147bf90be1e2d375e25aa663b92484/)
  assert.match(download, /f6dad52cc9b637ff139b87f4a428766f49fc27ee6277e2c8ee0226340ca1619b/)
  assert.match(download, /升级前请先备份成品文件/)
  assert.doesNotMatch(download, /不需要先卸载|免卸载升级只在|0x80070002/)
  assert.match(download, /0\.2\.x 或更早版本的老用户/)
  assert.match(download, /请先卸载旧版本/)
  assert.match(downloadSource, /公测中。注册送 10 分钟，够拆约 5 集短剧/)
  assert.doesNotMatch(downloadSource, /邀请码/)
  assert.equal(downloadSource.includes('serviceOutageNotice'), false)
})
