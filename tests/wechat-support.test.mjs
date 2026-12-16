import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = path => readFile(new URL('../' + path, import.meta.url))

test('官网首页默认收起微信客服，手机保存和展示使用同一张二维码', async () => {
  const html = (await read('docs/index.html')).toString()
  assert.match(html, /<button[^>]*aria-controls="wechat-panel"[^>]*aria-expanded="false"/)
  assert.match(html, /<dialog id="wechat-panel" aria-label="微信客服">/)
  assert.match(html, /<img[^>]+src="\/wechat-support\.png"/)
  assert.match(html, /<a href="\/wechat-support\.png" download="[^"]+">保存二维码<\/a>/)
  assert.match(html, /mailto:oliverzhu929598@gmail\.com/)
})

test('GitHub Pages 发布目录包含与源文件一致的客服头像和二维码', async () => {
  for (const image of ['lydia.png', 'wechat-support.png']) {
    assert.deepEqual(await read('docs/' + image), await read('public/' + image))
  }
})
