// 发布前核对最终下载响应。静态页面的 download 属性不能保证跨域保存名。
import assert from 'node:assert/strict'
import {
  MAC_URL, MAC_FILENAME, WIN_URL, WIN_FILENAME,
  MAC_LEGACY_URL, MAC_LEGACY_FILENAME, WIN_LEGACY_URL, WIN_LEGACY_FILENAME,
} from '../src/lib/downloads.mjs'

const cos = 'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com'
const files = [
  [WIN_URL, WIN_FILENAME], [MAC_URL, MAC_FILENAME],
  [WIN_LEGACY_URL, WIN_LEGACY_FILENAME], [MAC_LEGACY_URL, MAC_LEGACY_FILENAME],
]

for (const [url, name] of files) {
  try {
    const response = await fetch(url, {
      headers: { Range: 'bytes=0-0', 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout(15000),
    })
    await response.body?.cancel()
    assert.equal(new URL(response.url).origin, cos, '最终地址必须在广州下载桶')
    assert.equal(response.status, 206, '未返回安装包分段')
    assert.match(response.headers.get('content-range') ?? '', /^bytes 0-0\/[1-9]\d*$/)
    const disposition = response.headers.get('content-disposition') ?? ''
    // 只接受无歧义的 ASCII 文件名。拒绝 filename* 与 filename 相互覆盖。
    const match = /^attachment\s*;\s*filename\s*=\s*(?:"([^"]+)"|([^;\s]+))\s*$/i.exec(disposition)
    assert.equal(match?.[1] ?? match?.[2], name, '下载响应不符合预期，当前为 ' + disposition)
    console.log('通过', name)
  } catch (error) {
    console.error('未通过', name, error.message, error.cause?.code ?? '')
    process.exitCode = 1
  }
}
