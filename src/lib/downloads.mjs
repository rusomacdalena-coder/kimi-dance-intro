// TODO before merging v0.6.0: update version, size, url, and sha256 for macOS & Windows 0.6.0 installers
// 首页和下载页共用的安装包数据。改版本时只改这一处。
export const MAC_VERSION = '0.6.0'
export const WIN_VERSION = '0.6.0'

export const MAC_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.0-stable-macOS-arm64.zip'
export const MAC_LEGACY_URL = 'https://api.kimidance.com/downloads/Kimidance-0.6.0-stable-macOS-arm64.zip'
export const MAC_SHA256 = '68606399f35ad1e29e3cd4e76c09d16d64015540411eb5eeba04123debd91e97'
export const MAC_SIZE = '约 403 MB'
export const MAC_FILENAME = 'Kimidance-0.6.0-stable-macOS-arm64.zip'

export const WIN_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-Windows-Setup-0.6.0-x64.exe'
export const WIN_LEGACY_URL = 'https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.6.0-x64.exe'
export const WIN_SHA256 = 'd1a05d2c1dc0cd50e384642167db52a918aed3d603449846e4dbb34cba0be00b'
export const WIN_SIZE = '约 542 MB'
export const WIN_FILENAME = 'Kimidance-Windows-Setup-0.6.0-x64.exe'

export const SOFTWARE_VERSION = `${MAC_VERSION} (macOS) / ${WIN_VERSION} (Windows)`
