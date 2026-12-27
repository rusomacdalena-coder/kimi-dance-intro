# 主下载按钮改到腾讯云广州 COS，并保留旧链接

日期：2026-12-27

## 开工核对

- 文件 `PROGRESS.md` 说：`main` 在 `2da8152`（已合并 PR #21 稿纸格子对齐）。
- 实况：`main` 在 `7e8bccd`（已合并 PR #22，「使用须知」不再作为 Google 摘要）。`src/lib/downloads.mjs` 当时主下载地址仍是 `https://api.kimidance.com/downloads/` 下的 macOS / Windows 0.6.0 安装包。

## 改动

- `src/lib/downloads.mjs`：`MAC_URL`、`WIN_URL` 改到广州 COS。新增并导出 `MAC_LEGACY_URL`、`WIN_LEGACY_URL`，值为原来的 `https://api.kimidance.com/downloads/` 地址。`MAC_VERSION`、`WIN_VERSION`、`MAC_SHA256`、`WIN_SHA256`、`MAC_SIZE`、`WIN_SIZE`、`MAC_FILENAME`、`WIN_FILENAME`、`SOFTWARE_VERSION` 未改。
- `src/pages/download.astro`：主按钮继续读 `MAC_URL` / `WIN_URL`。每个按钮下增加「备用链接」，分别指向 `MAC_LEGACY_URL` / `WIN_LEGACY_URL`。
- `src/pages/index.astro` 未改源码。首页本来就从 `MAC_URL` / `WIN_URL` 取地址，构建后首页按钮指向广州 COS。首页不加「备用链接」。
- 测试：`tests/download-availability.test.mjs`、`tests/download-pause.test.mjs`、`tests/issue-14-site.test.mjs`、`tests/home-redesign.test.mjs`、`tests/round2-site.test.mjs`、`tests/service-outage-notice.test.mjs`。
- `CLAUDE.md` 红线同步：主下载走广州 COS，旧 `api.kimidance.com/downloads/` 只作为下载页「备用链接」。
- `npm run build` 重建 `docs/`。内页 CSS 哈希从 `docs/_astro/_slug_.C0vcRUY5.css` 换成 `docs/_astro/_slug_.C9V8yWT8.css`，因为下载页新增了 `text-center`、`underline`、`underline-offset-2`。

主下载地址：

- macOS：`https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.0-stable-macOS-arm64.zip`
- Windows：`https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-Windows-Setup-0.6.0-x64.exe`

备用地址：

- macOS：`https://api.kimidance.com/downloads/Kimidance-0.6.0-stable-macOS-arm64.zip`
- Windows：`https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.6.0-x64.exe`

未改 SHA-256：

- macOS：`68606399f35ad1e29e3cd4e76c09d16d64015540411eb5eeba04123debd91e97`
- Windows：`d1a05d2c1dc0cd50e384642167db52a918aed3d603449846e4dbb34cba0be00b`

`docs/download/index.html` 仍发布上述两条 SHA-256。`docs/index.html` 改前改后都不发布 SHA-256，本次没有往首页加校验值。

## 核对

2026-12-27 `curl -sI`：

- 广州 COS macOS 包：HTTP 200，`Content-Length: 403248791`，`Server: tencent-cos`
- 广州 COS Windows 包：HTTP 200，`Content-Length: 541974984`，`Server: tencent-cos`
- 旧 macOS 包：HTTP 200，`Content-Length: 403248791`
- 旧 Windows 包：HTTP 200，`Content-Length: 541974984`

`npm test`：52 通过，0 失败。

本地预览 `http://127.0.0.1:4321/download/` 与 `http://127.0.0.1:4321/`：

- 下载页主按钮指向广州 COS；每个按钮下有「备用链接」，指向旧地址。
- 首页 Mac / Windows 按钮指向广州 COS，没有「备用链接」。
- 桌面约 1440 宽、手机 390 宽下，备用链接在按钮下方，卡片没有撑破布局。

未改后端或服务器文件。本分支只开 PR，不合并 `main`。已发版：否。用户已拿到：否。

提交号：`5582164e1b478803bc5ad8ddde274f48bea2b611`。
