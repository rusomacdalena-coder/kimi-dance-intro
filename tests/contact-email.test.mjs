import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const NEW_EMAIL = 'oliver@kimidance.com'
const OLD_EMAIL = 'oliverzhu929598@gmail.com'
const MAILTO_NEW = `mailto:${NEW_EMAIL}`

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

function homepageFooterLinks(html) {
  const noticeAt = html.indexOf('使用须知')
  assert.notEqual(noticeAt, -1, 'homepage is missing 「使用须知」')
  const afterNotice = html.slice(noticeAt)
  const linksMatch = afterNotice.match(/<p class="foot-links">([\s\S]*?)<\/p>/)
  assert.ok(linksMatch, 'homepage is missing the footer link row under 「使用须知」')
  return linksMatch[1]
}

function downloadFaqContact(html) {
  const faqAt = html.indexOf('遇到问题找谁？')
  assert.notEqual(faqAt, -1, 'download page is missing FAQ 「遇到问题找谁？」')
  const afterFaq = html.slice(faqAt)
  const paragraphMatch = afterFaq.match(/<p\b[^>]*>([\s\S]*?)<\/p>/)
  assert.ok(paragraphMatch, 'download page FAQ 「遇到问题找谁？」 is missing its answer paragraph')
  return paragraphMatch[1]
}

function articleFooterLinks(html) {
  const linksMatch = html.match(/<div class="brand-foot-links">([\s\S]*?)<\/div>/)
  assert.ok(linksMatch, 'inner page is missing the bottom brand-foot-links row')
  return linksMatch[1]
}

function assertClickableNewEmail(fragment) {
  assert.match(fragment, new RegExp(`<a href="${MAILTO_NEW}"[^>]*>${NEW_EMAIL}</a>`))
  assert.doesNotMatch(fragment, new RegExp(OLD_EMAIL.replaceAll('.', '\\.')))
}

test('用户打开积米律动官网首页，滑到页面最底部「使用须知」下面的链接行 → 看到并可点击的邮箱是 `oliver@kimidance.com`，不再出现 `oliverzhu929598@gmail.com`。', async () => {
  const html = await read('docs/index.html')
  const links = homepageFooterLinks(html)
  assertClickableNewEmail(links)
  assert.doesNotMatch(html, new RegExp(OLD_EMAIL.replaceAll('.', '\\.')))
})

test('用户打开积米律动官网下载页，查看常见问题「遇到问题找谁？」和页面最底部链接行 → 两处显示的邮箱都是 `oliver@kimidance.com`。', async () => {
  const html = await read('docs/download/index.html')
  const faq = downloadFaqContact(html)
  const footer = articleFooterLinks(html)
  assert.match(faq, new RegExp(NEW_EMAIL.replaceAll('.', '\\.')))
  assert.match(footer, new RegExp(NEW_EMAIL.replaceAll('.', '\\.')))
  assertClickableNewEmail(faq)
  assertClickableNewEmail(footer)
  assert.doesNotMatch(html, new RegExp(OLD_EMAIL.replaceAll('.', '\\.')))
})

test('用户打开官网任意内页（例如「什么是拉片」或任一案例详情页）滑到最底部链接行 → 显示的邮箱是 `oliver@kimidance.com`。', async () => {
  const pages = [
    'docs/what-is-ai-lapian/index.html',
    'docs/cases/ying-he-bao-zi-pu/index.html',
  ]
  for (const path of pages) {
    const html = await read(path)
    const footer = articleFooterLinks(html)
    assert.match(footer, new RegExp(NEW_EMAIL.replaceAll('.', '\\.')))
    assertClickableNewEmail(footer)
    assert.doesNotMatch(html, new RegExp(OLD_EMAIL.replaceAll('.', '\\.')))
  }
})
