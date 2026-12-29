// 首页和下载页共用的安装包数据。改版本时只改这一处。
export const MAC_VERSION = '0.6.2'
export const WIN_VERSION = '0.6.2'
export const LEGACY_VERSION = '0.6.0'

export const MAC_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-macOS-arm64.zip'
export const MAC_LEGACY_URL = 'https://api.kimidance.com/downloads/Kimidance-0.6.0-stable-macOS-arm64.zip'
export const MAC_SHA256 = 'e4c6346dc30a672e3ec7991a9c77c216cc147bf90be1e2d375e25aa663b92484'
export const MAC_SIZE = '约 409 MB'
// COS 对象键保持兼容。跨域下载还需在最终响应的 Content-Disposition 中指定同一个保存名。
export const MAC_FILENAME = `Kimidance-${MAC_VERSION}.zip`
export const MAC_LEGACY_FILENAME = `Kimidance-${LEGACY_VERSION}.zip`
export const MAC_LEGACY_SHA256 = '68606399f35ad1e29e3cd4e76c09d16d64015540411eb5eeba04123debd91e97'

export const WIN_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-Windows-x64-setup.exe'
export const WIN_LEGACY_URL = 'https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.6.0-x64.exe'
export const WIN_SHA256 = 'e849ec142c5ad53c9279ed9be0c2c6d3e438685857c0408f122ea0112a168944'
export const WIN_SIZE = '约 543 MB'
export const WIN_FILENAME = `Kimidance-${WIN_VERSION}.exe`
export const WIN_LEGACY_FILENAME = `Kimidance-${LEGACY_VERSION}.exe`
export const WIN_LEGACY_SHA256 = 'd1a05d2c1dc0cd50e384642167db52a918aed3d603449846e4dbb34cba0be00b'

export const SOFTWARE_VERSION = `${MAC_VERSION} (macOS) / ${WIN_VERSION} (Windows)`
