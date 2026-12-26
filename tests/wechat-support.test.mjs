import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = path => readFile(new URL('../' + path, import.meta.url))

test('电脑端直接展示微信客服二维码及新用户时长提示', async () => {
  const html = (await read('docs/index.html')).toString()
  assert.match(html, /data-wx-float/)
  assert.match(html, /微信客服 Lydia 二维码/)
  assert.match(html, /新用户再领 10 分钟/)
  assert.match(html, /class="faq-wx"/)
  assert.match(html, /class="foot-wx"/)
})

test('手机端默认收起微信客服，保存和展示使用同一张二维码', async () => {
  const html = (await read('docs/index.html')).toString()
  assert.match(html, /data-wx-pill/)
  assert.match(html, /扫码找客服/)
  assert.match(html, /src="\/home\/img\/wechat\.svg"/)
  assert.match(html, /mailto:oliver@kimidance\.com/)
})

test('GitHub Pages 发布目录包含与源文件一致的客服头像和二维码', async () => {
  for (const image of ['lydia.png', 'wechat-support.png']) {
    assert.deepEqual(await read('docs/' + image), await read('public/' + image))
  }
})
