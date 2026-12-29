import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import test from 'node:test'

const TEXT = new Set(['.html', '.js', '.mjs', '.txt', '.xml', '.json', '.md', '.css', '.svg'])

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(path)))
    else files.push(path)
  }
  return files
}

const MAC_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.3-stable-macOS-arm64.zip'
const WIN_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.3-stable-Windows-x64-setup.exe'
const MAC_LEGACY_URL = 'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-macOS-arm64.zip'
const WIN_LEGACY_URL = 'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-Windows-x64-setup.exe'
const ALLOWED = new Set([MAC_URL, WIN_URL, MAC_LEGACY_URL, WIN_LEGACY_URL])

test('built site offers only the official macOS 0.6.3 and Windows 0.6.3 installers and no pause notice', async () => {
  const root = fileURLToPath(new URL('../docs/', import.meta.url))
  const files = await walk(root)
  const installerUrl =
    /https:\/\/(?:api\.kimidance\.com\/downloads|kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com)\/[^\s"'<>]*/g

  for (const file of files) {
    assert.equal(/\.(?:zip|dmg|exe)$/i.test(file), false, file)
    const ext = file.slice(file.lastIndexOf('.'))
    if (!TEXT.has(ext)) continue
    const content = await readFile(file, 'utf8')
    assert.equal(content.includes('客户端下载暂时关闭'), false, file)
    assert.equal(content.includes('github.com/rusomacdalena-coder/kimidance-rs'), false, file)
    for (const match of content.match(installerUrl) ?? []) {
      assert.equal(ALLOWED.has(match), true, `${file} ${match}`)
    }
  }

  const download = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  assert.equal(download.includes(MAC_URL), true)
  assert.equal(download.includes(WIN_URL), true)
  assert.equal(download.includes(MAC_LEGACY_URL), true)
  assert.equal(download.includes(WIN_LEGACY_URL), true)
  const home = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8')
  assert.equal(home.includes(MAC_URL), true)
  assert.equal(home.includes(WIN_URL), true)
  assert.equal(home.includes('href="/download/"'), true)
})
