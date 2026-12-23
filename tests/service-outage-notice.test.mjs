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
  assert.match(html, /爆款的剧本没人会给你/)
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

  assert.match(home, /爆款的剧本没人会给你。/)
  assert.match(home, /那就把它变回剧本。/)
  assert.match(home, /台词不经 AI 改写。/)
  assert.match(home, /href="\/download\/"/)
  assert.match(home, /注册送 100 积分/)
  assert.match(home, /AI 生成/)
  assert.match(home, /语音识别的错字可能存在，投稿前请人工核对/)

  assert.match(download, /下载积米律动客户端/)
  assert.match(download, /公测中。注册送 100 积分，够拆 10 分钟视频/)
  assert.doesNotMatch(download, /邀请码/)
  assert.doesNotMatch(download, /客户端下载暂时关闭/)
  assert.match(download, /https:\/\/api\.kimidance\.com\/downloads\/Kimidance-0\.4\.27-macOS\.dmg/)
  assert.match(download, /https:\/\/api\.kimidance\.com\/downloads\/Kimidance-Windows-Setup-0\.4\.26-r1-x64\.exe/)
  assert.match(download, /下载 macOS 版 0\.4\.27/)
  assert.match(download, /下载 Windows 版 0\.4\.26/)
  assert.match(download, /版本 0\.4\.27/)
  assert.match(download, /版本 0\.4\.26/)
  assert.match(download, /21947ac30e7b987dbc1c66432b854ff526411d82bd745c8c5fc9268903dfed8e/)
  assert.match(download, /c0e23eadf069beb673b3df4423a6542ba9e8582da4790cd107665fd2a01b4561/)
  assert.match(download, /已经装过 0\.4\.8 的老用户/)
  assert.match(download, /不需要先卸载/)
  assert.match(download, /0\.2\.x 或更早版本的老用户/)
  assert.match(download, /请先卸载旧版本/)
  assert.match(downloadSource, /公测中。注册送 100 积分，够拆 10 分钟视频/)
  assert.doesNotMatch(downloadSource, /邀请码/)
  assert.equal(downloadSource.includes('serviceOutageNotice'), false)
})
