import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8')

const DISCLAIMER = '积米律动是一个拉片学习工具。你上传的视频，版权属于原作者或版权方'

function nosnippetBlocks(html) {
  const blocks = []
  const openRe = /<div\b[^>]*\bdata-nosnippet\b[^>]*>/g
  let match
  while ((match = openRe.exec(html))) {
    let cursor = match.index + match[0].length
    let depth = 1
    while (cursor < html.length && depth > 0) {
      const nextOpen = html.indexOf('<div', cursor)
      const nextClose = html.indexOf('</div>', cursor)
      if (nextClose === -1) break
      if (nextOpen !== -1 && nextOpen < nextClose) {
        depth += 1
        cursor = nextOpen + 4
        continue
      }
      depth -= 1
      if (depth === 0) blocks.push(html.slice(match.index + match[0].length, nextClose))
      cursor = nextClose + 6
    }
  }
  return blocks
}

test('homepage 「使用须知」 disclaimer is inside data-nosnippet, footer links stay outside', async () => {
  const html = await read('docs/index.html')
  const blocks = nosnippetBlocks(html)
  const disclaimerBlock = blocks.find((block) => block.includes(DISCLAIMER))

  assert.ok(disclaimerBlock, 'homepage disclaimer is missing a data-nosnippet wrapper')
  assert.match(disclaimerBlock, /使用须知/)
  assert.doesNotMatch(disclaimerBlock, /foot-links/)
  assert.match(html, /<p class="foot-links">[\s\S]*href="\/what-is-ai-lapian\/"/)
  assert.match(html, /<meta name="description"/)
})

test('download page 「使用须知」 disclaimer is inside data-nosnippet', async () => {
  const html = await read('docs/download/index.html')
  const blocks = nosnippetBlocks(html)
  const disclaimerBlock = blocks.find((block) => block.includes(DISCLAIMER))

  assert.ok(disclaimerBlock, 'download page disclaimer is missing a data-nosnippet wrapper')
  assert.match(disclaimerBlock, /使用须知/)
})

test('homepage JSON-LD and twitter:image prefer https://kimidance.com/home/img/og.jpg', async () => {
  const html = await read('docs/index.html')
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(jsonLdMatch, 'homepage is missing JSON-LD')
  const jsonLd = JSON.parse(jsonLdMatch[1])
  assert.equal(jsonLd['@type'], 'SoftwareApplication')
  assert.equal(jsonLd.image, 'https://kimidance.com/home/img/og.jpg')
  assert.match(html, /<meta name="twitter:image" content="https:\/\/kimidance\.com\/home\/img\/og\.jpg"/)
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/)
  assert.match(html, /<meta name="robots" content="max-image-preview:large"/)
})
