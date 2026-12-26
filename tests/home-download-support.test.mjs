import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const read = (path) => readFile(new URL('../docs/' + path, import.meta.url), 'utf8')

test('choose the installer before first paint using the platform, independently of viewport size', async () => {
  const html = await read('index.html')
  const script = [...html.split('</head>')[0].matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .find(([, code]) => code.includes('dataset.os'))?.[1]
  assert.ok(script)
  for (const [expected, platform, maxTouchPoints, userAgent, userAgentData] of [
    ['win', 'Win32', 0, 'Windows NT'],
    ['win', 'Win32', 10, 'Windows NT', { platform: 'Windows', mobile: false }],
    ['win', '', 0, 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'],
    ['mac', 'MacIntel', 0, 'Macintosh'],
    ['copy', 'MacIntel', 5, 'Macintosh'],
    ['copy', 'iPhone', 5, 'iPhone'],
    ['copy', 'Linux armv8l', 5, 'Android'],
    ['copy', 'Win32', 5, 'Android'],
    ['copy', 'MacIntel', 0, '', { platform: 'Android', mobile: true }],
    ['copy', 'Linux x86_64', 0, 'Linux'],
  ]) {
    for (const innerWidth of [390, 650, 820, 915, 1440]) {
      const document = { documentElement: { dataset: {} } }
      const navigator = { platform, maxTouchPoints, userAgent, userAgentData }
      runInNewContext(script, { navigator, document, innerWidth })
      assert.equal(document.documentElement.dataset.os, expected, platform + ' ' + innerWidth)
    }
  }
})

test('homepage support QR stays hidden until the price section, then sits under the nav', async () => {
  const home = await read('index.html')
  const css = await read('home/site.css')
  const js = await read('home/site.js')
  assert.match(home, /data-wx-float/)
  assert.match(home, /扫码找客服/)
  assert.match(css, /\.wx-float \{[^}]*top: 82px/)
  assert.match(js, /getElementById\('price'\)/)
  assert.match(js, /r\.top < window\.innerHeight \* 0\.6/)
  assert.match(js, /mq\.addEventListener\('change', syncMode\)/)
  assert.match(js, /box\.classList\.remove\('folded'\)/)
  assert.doesNotMatch(js, /root\.dataset\.os = win \? 'win' : 'mac'/)
})
