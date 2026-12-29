import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { MAC_FILENAME, WIN_FILENAME, MAC_LEGACY_FILENAME, WIN_LEGACY_FILENAME } from '../src/lib/downloads.mjs'

const MAC_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.3-stable-macOS-arm64.zip'
const WIN_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.3-stable-Windows-x64-setup.exe'
const MAC_LEGACY_URL = 'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-macOS-arm64.zip'
const WIN_LEGACY_URL = 'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-Windows-x64-setup.exe'
const MAC_SHA = '9bc42221cfd429242c5c3c10231f2f892860fb43547d61a9d4cc94fc17027684'
const WIN_SHA = 'f6dad52cc9b637ff139b87f4a428766f49fc27ee6277e2c8ee0226340ca1619b'

test('homepage and download page share the same installer data', async () => {
  const shared = await readFile(new URL('../src/lib/downloads.mjs', import.meta.url), 'utf8')
  const downloadSource = await readFile(new URL('../src/pages/download.astro', import.meta.url), 'utf8')
  const homeSource = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8')
  const download = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  const home = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8')

  assert.match(downloadSource, /from '\.\.\/lib\/downloads\.mjs'/)
  assert.match(homeSource, /from '\.\.\/lib\/downloads\.mjs'/)
  assert.match(shared, new RegExp(MAC_URL.replaceAll('.', '\\.')))
  assert.match(shared, new RegExp(WIN_URL.replaceAll('.', '\\.')))
  assert.match(shared, /MAC_LEGACY_URL = 'https:\/\/kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com\/Kimidance-0\.6\.2-stable-macOS-arm64\.zip'/)
  assert.match(shared, /WIN_LEGACY_URL = 'https:\/\/kimidance-downloads-1411990708\.cos\.ap-guangzhou\.myqcloud\.com\/Kimidance-0\.6\.2-stable-Windows-x64-setup\.exe'/)
  assert.match(shared, /约 404 MB/)
  assert.match(shared, /约 543 MB/)
  assert.match(shared, /MAC_VERSION = '0\.6\.3'/)
  assert.match(shared, /WIN_VERSION = '0\.6\.3'/)
  assert.match(shared, new RegExp(MAC_SHA))
  assert.match(shared, new RegExp(WIN_SHA))

  for (const content of [download, home]) {
    assert.match(content, new RegExp(MAC_URL.replaceAll('.', '\\.')))
    assert.match(content, new RegExp(WIN_URL.replaceAll('.', '\\.')))
    assert.match(content, /0\.6\.3/)
    assert.match(content, /约 404 MB/)
    assert.match(content, /约 543 MB/)
    assert.doesNotMatch(
      content,
      /https:\/\/api\.kimidance\.com\/downloads\/[^"' ]+\.(?:zip|dmg)/,
    )
    assert.doesNotMatch(
      content,
      /https:\/\/api\.kimidance\.com\/downloads\/[^"' ]+\.(?:exe|msi)/,
    )
  }

  assert.match(download, new RegExp(MAC_SHA))
  assert.match(download, new RegExp(WIN_SHA))
})

test('download page keeps platform-specific older installers', async () => {
  const downloadSource = await readFile(new URL('../src/pages/download.astro', import.meta.url), 'utf8')
  const built = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')

  for (const content of [downloadSource, built]) {
    assert.match(content, /MAC_LEGACY_URL|Kimidance-0\.6\.2-stable-macOS-arm64\.zip/)
    assert.match(content, /WIN_LEGACY_URL|Kimidance-0\.6\.2-stable-Windows-x64-setup\.exe/)
    assert.match(content, /备用链接/)
  }

  assert.match(downloadSource, /href=\{MAC_LEGACY_URL\}/)
  assert.match(downloadSource, /href=\{WIN_LEGACY_URL\}/)
  assert.match(built, new RegExp('href="' + MAC_LEGACY_URL.replaceAll('.', '\\.') + '"'))
  assert.match(built, new RegExp('href="' + WIN_LEGACY_URL.replaceAll('.', '\\.') + '"'))
  assert.equal(built.split('备用链接').length - 1, 2)
})

test('download page publishes the verified macOS 0.6.3 release', async () => {
  const downloadSource = await readFile(new URL('../src/pages/download.astro', import.meta.url), 'utf8')
  const built = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')

  for (const content of [downloadSource, built]) {
    assert.doesNotMatch(content, /客户端下载暂时关闭/)
    assert.match(content, /公测中。注册送 10 分钟，够拆约 5 集短剧/)
    assert.doesNotMatch(content, /邀请码/)
    assert.match(content, /mailto:oliver@kimidance.com/)
    assert.match(content, /2026-12-29/)
    assert.match(content, /微信扫码充值/)
    assert.doesNotMatch(content, /应用内充值即将上线/)
  }

  assert.match(built, /0\.6\.3 \(macOS\) \/ 0\.6\.3 \(Windows\)/)
  assert.match(built, /版本 0\.6\.3/)
  assert.match(built, /约 404 MB/)
  assert.match(built, new RegExp(MAC_URL.replaceAll('.', '\\.')))
  assert.match(built, new RegExp(MAC_SHA))
  assert.doesNotMatch(built, /Kimidance-0\.4\.26-macOS\.dmg/)
  assert.doesNotMatch(built, /ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c/)
  assert.doesNotMatch(built, /下载 macOS 版 0\.4\.26/)
  assert.doesNotMatch(built, /0\.4\.26 \(macOS\)/)
  assert.doesNotMatch(built, /6295d9851b18e4fd3f933e15ad0ac84f933aae591b48681e5f6074ced10f7925/)
  assert.match(built, /下载 macOS 版 0\.6\.3/)
  assert.doesNotMatch(built, /Kimidance-0\.4\.25-macOS\.dmg/)
  assert.doesNotMatch(built, /91017d604202c5288da4347ba7b56dee3d52c38b82916f03205c373267d4e867/)
  assert.doesNotMatch(built, /Kimidance-Mac-0\.4\.11-arm64\.dmg/)
  assert.doesNotMatch(built, /c15fd3ec6c35a23ae5f86fc5d1586b5e9d118ca43444a0c1c7e42f5f3837a0e1/)
  assert.doesNotMatch(
    built,
    /https:\/\/api\.kimidance\.com\/downloads\/[^"' ]+\.(?:zip|dmg)/,
  )
  assert.doesNotMatch(built, /Kimidance-Mac-0\.4\.10-arm64\.dmg/)
  assert.doesNotMatch(built, /f97d4ff36427db02d2d1e62fae0335473dab63f7394a69c48a70a75d6e405d0c/)
  assert.doesNotMatch(built, /0\.3\.2/)
  assert.doesNotMatch(built, /5d6540503e16e52f222e05ee1c4a11d935f56a4e713bd7fd4259e2716f943c03/)
  assert.doesNotMatch(built, /Kimidance-Mac-0\.4\.8-arm64\.dmg/)
  assert.doesNotMatch(built, /2502c7c178d6a0374d4b680d7e254bb08675ab4c6dab24dc71756913e2d453a8/)
  assert.doesNotMatch(
    built,
    /https:\/\/api\.kimidance\.com\/downloads\/[^"' ]+\.(?:exe|msi)/,
  )
})

test('download page publishes the authorized Windows 0.6.3 release', async () => {
  const built = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')

  assert.match(built, new RegExp(WIN_SHA))
  assert.match(built, /Kimidance-0\.6\.3-stable-Windows-x64-setup\.exe/)
  assert.match(built, /Kimidance-0\.6\.2-stable-Windows-x64-setup\.exe/)
  assert.match(built, /约 543 MB/)
  assert.match(built, /下载 Windows 版 0\.6\.3/)
  assert.doesNotMatch(built, /Kimidance-Windows-Setup-0\.4\.25-r1-x64\.exe/)
  assert.doesNotMatch(built, /1b6d2073234a9419f390a3aba5123ce91d0133db321d9fb10a6f97585baa1824/)
  assert.doesNotMatch(built, /Kimidance-Windows-Setup-0\.4\.13-r1-x64\.exe/)
  assert.doesNotMatch(built, /9ceedddf73c07ef341d64d18676b7cc8d07511ec26f78adb5ca5216cd725cfc7/)
  assert.doesNotMatch(built, /Kimidance-Windows-Setup-0\.4\.11-r16-x64\.exe/)
  assert.doesNotMatch(built, /66735b16d67c7b42ef2514ee34e287a80cb052dd16cc7a7d5594b9d4807c6118/)
  assert.doesNotMatch(built, /Kimidance-Windows-Setup-0\.4\.10-r15-x64\.exe/)
  assert.doesNotMatch(built, /bc1204c181ffa5721789e0042ea28e5f0da0df3bf270fbb90335458ad3fd3d0e/)
  assert.match(built, new RegExp(WIN_URL.replaceAll('.', '\\.')))
  assert.doesNotMatch(built, /Kimidance-Windows-Setup-0\.4\.9-r14-x64\.exe/)
  assert.doesNotMatch(built, /ff4ca723c071fbbec52e29eb15fa0f90de0ec46d5cbca2c0a5a209adf60fcf10/)
  assert.doesNotMatch(built, /releases\/download\/windows-v0\.4\.8-r13/)
  assert.doesNotMatch(built, /备用下载/)
  assert.doesNotMatch(built, /github\.com\/rusomacdalena-coder\/kimidance-rs/)
  assert.match(built, /Windows 已保护你的电脑/)
  assert.match(built, /和杀毒软件报毒不是一回事/)
  assert.match(built, /核对 SHA-256/)
  assert.match(built, /PowerShell/)
  assert.match(built, /若未出现安全警告，请按照安装向导完成安装。如遇安全警告、杀毒软件报毒或无法确认安装包安全性，请暂停安装并联系官方客服。/)
  assert.doesNotMatch(built, /仍要运行/)
  assert.doesNotMatch(built, /更多信息/)
  assert.doesNotMatch(built, /白名单/)
  assert.doesNotMatch(built, /加入信任/)
  assert.match(built, /安装包尚未签名/)
  assert.doesNotMatch(built, /Windows[^。]{0,40}已签名/)
  assert.match(built, /WebView2/)
  assert.match(built, /需要管理员权限/)
  assert.match(built, /升级前请先备份成品文件/)
  assert.doesNotMatch(built, /不需要先卸载|免卸载升级只在|0x80070002/)
  assert.match(built, /0\.2\.x 或更早版本的老用户/)
  assert.match(built, /请先卸载旧版本/)
})

test('两个页面的所有下载按钮均指向已校验的双端包，安装说明符合实际格式和签名状态', async () => {
  const home = await readFile(new URL('../docs/index.html', import.meta.url), 'utf8')
  const download = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  for (const [page, count] of [[home, 2], [download, 1]]) {
    for (const url of [MAC_URL, WIN_URL]) {
      assert.equal(page.split('href="' + url + '"').length - 1, count)
    }
    assert.match(page, /尚未通过 Apple 公证/)
    assert.match(page, /安装包尚未签名/)
    assert.doesNotMatch(page, /已通过 Apple 公证|Developer ID|\.dmg|仍要运行|加入信任|0\.4\.2[67]/)
  }
  assert.equal(download.split('href="' + MAC_LEGACY_URL + '"').length - 1, 1)
  assert.equal(download.split('href="' + WIN_LEGACY_URL + '"').length - 1, 1)
  assert.ok(download.includes('shasum -a 256 ~/Downloads/' + MAC_FILENAME))
  assert.ok(download.includes('Get-FileHash -Algorithm SHA256 "$env:USERPROFILE\\Downloads\\' + WIN_FILENAME + '"'))
  assert.match(download, /访达.*ZIP/)
})

test('所有安装包入口使用产品名、实际版本和扩展名，保留旧的下载地址', async () => {
  const main = [[MAC_URL, MAC_FILENAME], [WIN_URL, WIN_FILENAME]]
  const backup = [[MAC_LEGACY_URL, MAC_LEGACY_FILENAME], [WIN_LEGACY_URL, WIN_LEGACY_FILENAME]]
  assert.deepEqual(main.map(([, name]) => name), ['Kimidance-0.6.3.zip', 'Kimidance-0.6.3.exe'])
  assert.deepEqual(backup.map(([, name]) => name), ['Kimidance-0.6.2.zip', 'Kimidance-0.6.2.exe'])
  for (const path of ['index.html', 'download/index.html']) {
    const html = await readFile(new URL('../docs/' + path, import.meta.url), 'utf8')
    const links = html.match(/<a\b[^>]*>/g) ?? []
    for (const [url, name] of path === 'index.html' ? main : [...main, ...backup]) {
      const buttons = links.filter(link => link.includes('href="' + url + '"'))
      assert.equal(buttons.length, path === 'index.html' ? 2 : 1)
      for (const link of buttons) assert.ok(link.includes('download="' + name + '"'), link)
    }
    assert.doesNotMatch(html.replace(/<[^>]*>/g, ''), /Kimidance-0\.6\.[23]-stable-/)
  }
})

test('备用下载标出旧版本并提供与主包分开的校验命令和摘要', async () => {
  const html = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  assert.equal(html.split('备用链接（旧版 0.6.2）').length - 1, 2)
  assert.ok(html.includes('Windows 0.6.3 需手动安装'))
  assert.doesNotMatch(html, /自动升级|自动更新|应用内升级|应用内更新/)
  const backup = html.match(/<details\b[^>]*>\s*<summary\b[^>]*>下载了旧版[\s\S]*?<\/details>/)?.[0]
  assert.ok(backup)
  assert.ok(backup.includes('shasum -a 256 ~/Downloads/' + MAC_LEGACY_FILENAME))
  assert.ok(backup.includes('Get-FileHash -Algorithm SHA256 "$env:USERPROFILE\\Downloads\\' + WIN_LEGACY_FILENAME + '"'))
  assert.ok(backup.includes('e4c6346dc30a672e3ec7991a9c77c216cc147bf90be1e2d375e25aa663b92484'))
  assert.ok(backup.includes('e849ec142c5ad53c9279ed9be0c2c6d3e438685857c0408f122ea0112a168944'))
  assert.ok(!backup.includes(MAC_SHA) && !backup.includes(WIN_SHA))
})

test('Mac upgrade instructions cover manual installation for existing users', async () => {
  const download = await readFile(new URL('../docs/download/index.html', import.meta.url), 'utf8')
  assert.match(download, /Mac 版 0\.6\.3 需手动安装。/)
  assert.match(download, /使用 0\.6\.2 的用户请从本页下载新版/)
  assert.match(download, /本版尚未通过 Apple 公证/)
})
