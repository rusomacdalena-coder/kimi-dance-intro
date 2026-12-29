// 首页和下载页共用的安装包数据。改版本时只改这一处。
export const MAC_VERSION = '0.6.3'
export const WIN_VERSION = '0.6.3'
export const MAC_LEGACY_VERSION = '0.6.2'
export const WIN_LEGACY_VERSION = '0.6.2'

export const MAC_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.3-stable-macOS-arm64.zip'
export const MAC_LEGACY_URL = 'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-macOS-arm64.zip'
export const MAC_SHA256 = '9bc42221cfd429242c5c3c10231f2f892860fb43547d61a9d4cc94fc17027684'
export const MAC_SIZE = '约 404 MB'
// COS 对象键保持兼容。跨域下载还需在最终响应的 Content-Disposition 中指定同一个保存名。
export const MAC_FILENAME = `Kimidance-${MAC_VERSION}.zip`
export const MAC_LEGACY_FILENAME = `Kimidance-${MAC_LEGACY_VERSION}.zip`
export const MAC_LEGACY_SHA256 = 'e4c6346dc30a672e3ec7991a9c77c216cc147bf90be1e2d375e25aa663b92484'

export const WIN_URL =
  'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.3-stable-Windows-x64-setup.exe'
export const WIN_LEGACY_URL = 'https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-Windows-x64-setup.exe'
export const WIN_SHA256 = 'f6dad52cc9b637ff139b87f4a428766f49fc27ee6277e2c8ee0226340ca1619b'
export const WIN_SIZE = '约 543 MB'
export const WIN_FILENAME = `Kimidance-${WIN_VERSION}.exe`
export const WIN_LEGACY_FILENAME = `Kimidance-${WIN_LEGACY_VERSION}.exe`
export const WIN_LEGACY_SHA256 = 'e849ec142c5ad53c9279ed9be0c2c6d3e438685857c0408f122ea0112a168944'

export const SOFTWARE_VERSION = `${MAC_VERSION} (macOS) / ${WIN_VERSION} (Windows)`
