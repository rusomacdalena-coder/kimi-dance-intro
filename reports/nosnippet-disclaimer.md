# 页脚「使用须知」不再作为搜索摘要

日期：2026-12-27

## 开工核对

- 文件 `PROGRESS.md` 说：`main` 在 `ec7c25e`（已合并 PR #20）。
- 实况：`main` 在 `2da8152`（已合并 PR #21）。

## 问题

搜索 `kimidance.com` 时，Google 把首页页脚免责声明「积米律动是一个拉片学习工具。你上传的视频，版权属于原作者或版权方……」抽成摘要，而没有用页面的 meta description。

## 排查范围

- 首页 `src/pages/index.astro`：`.foot-law` 内有「使用须知」标题、免责段、`.foot-links`。
- 下载页 `src/pages/download.astro`：正文里有「—— 使用须知」和同一段免责声明。
- 内页共用页脚 `src/layouts/ArticleLayout.astro`：只有链接行，没有这段免责声明。
- `src/components/LandingPage.tsx`：有「使用须知」段，但当前没有任何页面引用，不进入构建。

## 修法

Google Search Central 文档规定 `data-nosnippet` 只对 `span`、`div`、`section` 生效，所以没有把属性写在 `<p>` 上。

- 首页：用 `<div data-nosnippet>` 包住「使用须知」标题和免责段。`.foot-links` 留在包装外，链接仍可被抓取。
- 下载页：用 `<div data-nosnippet>` 包住「—— 使用须知」和免责段。
- 新增 `tests/nosnippet-disclaimer.test.mjs`，断言构建后的首页和下载页免责声明在 `data-nosnippet` 包装内，且首页页脚链接不在包装内。

## 追加：首页搜索缩略图

日期：2026-12-27

首页原先已有 `og:image` 指向 `https://kimidance.com/home/img/og.jpg`，但 `SoftwareApplication` JSON-LD 没有 `image`，`<head>` 也没有 `twitter:card`、`twitter:image`、`max-image-preview:large`。本次只改 `src/pages/index.astro`：

- JSON-LD 增加 `"image": "https://kimidance.com/home/img/og.jpg"`
- 增加 `<meta name="robots" content="max-image-preview:large">`（首页原先没有 robots meta）
- 增加 `<meta name="twitter:card" content="summary_large_image">`
- 增加 `<meta name="twitter:image" content="https://kimidance.com/home/img/og.jpg">`
- `tests/nosnippet-disclaimer.test.mjs` 增加断言：JSON-LD `image` 与 `twitter:image` 都指向 `og.jpg`

## 追加：重做 og.jpg

日期：2026-12-27

旧 `public/home/img/og.jpg` 仍是「爆款的剧本没人会给你。那就把它变回剧本。」。已按 `src/pages/index.astro` 当前首页口号重做 1200×630 JPEG：

- 标题：`把任何片子，` / `直接拆成剧本和分镜`
- 副文案：`短剧、漫剧、影视长片都能拆。自动出文学剧本、分镜速查表和叙事节奏分析，台词不经 AI 改写，下载即免费试拆 10 分钟`
- 构图：深色底、左上 Kimidance 标志、右侧/底部胶片、保留「画面由 AI 生成」；无导航、无下载按钮
- 构建后 `docs/home/img/og.jpg` 与 `public/home/img/og.jpg` 字节一致
- 预览：`/opt/cursor/artifacts/og-preview.jpg`

## 验证

- `npm run build` 成功。
- `npm test`：51 通过，0 失败。
- 本地预览 `http://127.0.0.1:4321/` 与 `http://127.0.0.1:4321/download/`：1440px 与 390px 下，「使用须知」和免责段仍可见；首页页脚链接可点，「下载」进入 `/download/`；无横向溢出。
- 截图：`/opt/cursor/artifacts/home-footer-desktop.png`、`/opt/cursor/artifacts/home-footer-mobile.png`、`/opt/cursor/artifacts/download-notice-desktop.png`、`/opt/cursor/artifacts/download-notice-mobile.png`。

## 提交

- 功能提交：`61e21c4dd917c1aca432153689d92c5f3bcc9b12`
- 缩略图提交：`e8618a80b9ef4a6abdca9f2078335c073b11e914`
- og.jpg 重做提交：`25cfea804e90e37250fe9f2231e3ebd5231161ad`

## 未做

- 未合并 `main`。合并并等 Google 重新抓取之前，线上搜索摘要不会变。
- Aikido 扫描因本环境未登录未能执行。

## 合并与上线

日期：2026-12-27

- PR #22 已合并。`main`：`7e8bccdd89b7a7e37aae42c3749e25f2a326e8a6`。
- 线上 `https://kimidance.com/` 已出现 `data-nosnippet`、`max-image-preview:large`、`twitter:image`、JSON-LD `image`。
- 线上 `https://kimidance.com/home/img/og.jpg` SHA-256 `23f85fb05cbdc199f225e556039443e4e0a52e9649f2cba687342d65e73214f6`，与 `docs/home/img/og.jpg` 一致。
- Google 搜索结果是否已更新：UNKNOWN，去搜 `kimidance.com` 核对。
