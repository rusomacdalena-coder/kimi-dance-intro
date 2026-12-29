# 发布 macOS / Windows 0.6.2 广州 COS 安装包

日期：2026-12-29

## 开工核对

- 文件 `PROGRESS.md` 说：最近一条下载相关记录仍是 2026-12-27，`main` 当时在 `7e8bccd`，随后把 0.6.0 主下载改到广州 COS。
- 实况：`main` 在 `7e045f8`（已合并 PR #24）。`src/lib/downloads.mjs` 主下载仍是 macOS / Windows 0.6.0 广州 COS 包。

## 改动

- `src/lib/downloads.mjs`：`MAC_VERSION` / `WIN_VERSION` 改为 `0.6.2`。主下载 `MAC_URL` / `WIN_URL`、文件名、大小、SHA-256 改为 0.6.2 广州 COS 包。删除过期注释 `// TODO before merging v0.6.0`。
- `MAC_LEGACY_URL`、`WIN_LEGACY_URL` 保持现有线上 `https://api.kimidance.com/downloads/` 的 0.6.0 文件，不改成 `api.kimidance.com` 上不存在的 0.6.2 地址。
- `src/pages/index.astro`、`src/pages/download.astro` 未改源码。两页继续从 `src/lib/downloads.mjs` 读取版本、大小、主链接和备用链接。
- 测试同步：`tests/download-availability.test.mjs`、`tests/download-pause.test.mjs`、`tests/issue-14-site.test.mjs`、`tests/home-redesign.test.mjs`、`tests/round2-site.test.mjs`、`tests/round3-site.test.mjs`、`tests/service-outage-notice.test.mjs`。
- `npm run build` 重建 `docs/`。

主下载地址：

- macOS：`https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-macOS-arm64.zip`
- Windows：`https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/Kimidance-0.6.2-stable-Windows-x64-setup.exe`

备用地址（未改）：

- macOS：`https://api.kimidance.com/downloads/Kimidance-0.6.0-stable-macOS-arm64.zip`
- Windows：`https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.6.0-x64.exe`

SHA-256：

- macOS：`80272603974d2d4bf2435848b323a4e5f1759a4e776c03ac4b930385e2febf8c`
- Windows：`aab1d5683101aaa52f52eebb1b82b16798987667357acd9ebc44c27334bac398`

大小：

- macOS：`约 409 MB`
- Windows：`约 543 MB`

## 核对

2026-12-29 `curl -sI`：

- 广州 COS macOS 包：HTTP 200，`Content-Length: 409126858`，`Server: tencent-cos`
- 广州 COS Windows 包：HTTP 200，`Content-Length: 542822638`，`Server: tencent-cos`
- 旧 macOS 备用地址：HTTP 302，跳到广州 COS 的 `Kimidance-0.6.0-stable-macOS-arm64.zip`
- 旧 Windows 备用地址：HTTP 302，跳到广州 COS 的 `Kimidance-Windows-Setup-0.6.0-x64.exe`

2026-12-29 下载后 `sha256sum`：

- `Kimidance-0.6.2-stable-macOS-arm64.zip` → `80272603974d2d4bf2435848b323a4e5f1759a4e776c03ac4b930385e2febf8c`
- `Kimidance-0.6.2-stable-Windows-x64-setup.exe` → `aab1d5683101aaa52f52eebb1b82b16798987667357acd9ebc44c27334bac398`

`npm run build`：exit code 0。`16 page(s) built`。

`npm test`：exit code 0。`# tests 52` `# pass 52` `# fail 0`。

构建产物：

- `docs/download/index.html` 主按钮指向上述两条广州 COS 0.6.2 地址；每个按钮下有「备用链接」，指向上述两条 0.6.0 `api.kimidance.com/downloads/` 地址。页面发布上述两条 SHA-256。
- `docs/index.html` 四个下载按钮都指向上述两条广州 COS 0.6.2 地址。首页不发布 SHA-256，不发布「备用链接」，不发布 `api.kimidance.com/downloads/`。

本地预览 `http://127.0.0.1:4321/download/` 与 `http://127.0.0.1:4321/`：桌面约 1440 宽、手机 390 宽下，主按钮和备用链接可见。下载页校验码块仍用横向滚动显示完整 SHA-256，这是改前已有行为。

未改后端或服务器文件。本分支只开 PR，不合并 `main`。已发版：否。用户已拿到：否。

提交号：`d5fa81b311ebd765753301abc82cf67c64e4b3d9`。进度补记另提一次。
