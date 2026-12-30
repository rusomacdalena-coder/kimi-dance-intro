import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const read = (path) => readFile(new URL('../docs/' + path, import.meta.url), 'utf8')

test('choose the installer before first paint using the platform, independently of viewport size', async () => {
  for (const file of ['index.html', 'download/index.html']) {
    const html = await read(file)
    const prefix = file === 'index.html' ? html.split('</head>')[0] : html.split('id="installers"')[0]
    const script = [...prefix.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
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
      ['copy', 'Linux x86_64', 0, 'Linux', { platform: 'Android', mobile: false }],
      [file === 'index.html' ? 'copy' : 'unknown', 'Linux x86_64', 0, 'Linux'],
    ]) {
      for (const innerWidth of [390, 650, 820, 915, 1440]) {
        const document = { documentElement: { dataset: {} } }
        const navigator = { platform, maxTouchPoints, userAgent, userAgentData }
        runInNewContext(script, { navigator, document, innerWidth })
        assert.equal(document.documentElement.dataset.os, expected, platform + ' ' + innerWidth)
      }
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

test('standalone downloads highlight only the detected desktop and preserve a manual copy fallback', async () => {
  const html = await read('download/index.html')
  const script = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .find(([, code]) => code.includes("getElementById('installers')"))?.[1]
  assert.ok(script)
  assert.match(html, /id="send-to-desktop"[^>]*hidden/)
  assert.match(html, /<input[^>]*readonly[^>]*value="https:\/\/kimidance\.com\/download\/"/)
  assert.equal(html.match(/<a [^>]*class="btn-secondary mt-2"/g)?.length, 2)
  for (const os of ['win', 'mac', 'unknown']) {
    const actions = []
    const cards = {
      querySelector: selector => ({
        selector,
        querySelector: cls => ({
          classList: { replace: (from, to) => actions.push([cls, from, to]) },
        }),
      }),
      prepend: card => actions.push(card.selector),
    }
    const document = { documentElement: { dataset: { os } }, getElementById: () => cards }
    runInNewContext(script, { document })
    assert.deepEqual(actions, os === 'unknown' ? [] : [
      ['.btn-secondary', 'btn-secondary', 'btn-primary'],
      `[data-installer="${os}"]`,
    ])
  }
})
