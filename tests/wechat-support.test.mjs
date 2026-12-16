import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = path => readFile(new URL('../' + path, import.meta.url))

test('电脑端直接展示微信客服二维码及新用户积分提示', async () => {
  const html = (await read('docs/index.html')).toString()
  const card = html.slice(html.indexOf('class="wechat-card"'), html.indexOf('id="wechat-toggle"'))
  assert.match(card, /<h2>有问题找客服<\/h2>\s*<p>新用户额外领取 <strong>50 积分<\/strong><\/p>\s*<img[^>]+src="\/wechat-support\.png"/)
  assert.match(card, /微信客服\s*<span>·<\/span>\s*Lydia/)
})

test('手机端默认收起微信客服，保存和展示使用同一张二维码', async () => {
  const html = (await read('docs/index.html')).toString()
  assert.match(html, /<button[^>]*aria-controls="wechat-panel"[^>]*aria-expanded="false"/)
  assert.match(html, /<dialog id="wechat-panel" aria-label="微信客服">/)
  assert.match(html.split('<dialog')[1], /<img[^>]+src="\/wechat-support\.png"/)
  assert.match(html, /<a href="\/wechat-support\.png" download="[^"]+">保存二维码<\/a>/)
  assert.match(html, /mailto:oliverzhu929598@gmail\.com/)
})

test('GitHub Pages 发布目录包含与源文件一致的客服头像和二维码', async () => {
  for (const image of ['lydia.png', 'wechat-support.png']) {
    assert.deepEqual(await read('docs/' + image), await read('public/' + image))
  }
})
