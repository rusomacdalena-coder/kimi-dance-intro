# PROGRESS

## 当前状态

- 2026-12-30 已修，发布状态以 GitHub 合并记录及东京站点 X-KD-Site 和公网实测为准。基于 main 的 e98574f，首页与下载页共用 DownloadPlatform.astro。独立下载页优先显示对应系统，移动设备可复制下载页链接，复制失败可手动选中。未知系统或脚本禁用时两端平级。仅展示双端 0.6.3 下载入口。0.6.2 校验信息移至新版之后供已下载用户核对，服务器旧包不变。已完成本地构建与无界面模拟，未做真机验收。

- 2026-12-29 Apple 芯片 Mac 手动安装包 0.6.3 已上传广州 COS 并完成公网回读。ZIP 共 404214894 字节，SHA-256 为 9bc42221cfd429242c5c3c10231f2f892860fb43547d61a9d4cc94fc17027684，保存名为 Kimidance-0.6.3.zip。Mac 旧版保留 0.6.2，Windows 主备不变。见 src/lib/downloads.mjs、src/pages/download.astro、tests/ 和 docs/。应用内自动升级仍暂停。官网切换以东京静态站上线后的公网验收为准。

- 2026-12-29 官网手动下载调整为 Windows 0.6.3，Windows 旧版保留 0.6.2。Mac 仍为 0.6.2、备用 0.6.0。广州 COS 完整回读 543029028 字节，SHA-256 与构建一致，四个保存名通过校验。自动更新保持暂停。官网发布以东京静态站上线后的公网复测为准。

- 2026-12-29：原记录将 0.6.2 哈希修正列为未发版。本次核对官方仓库 main 已到 `8c04bbe`（PR #26），下载地址仍保留渠道、系统及架构信息。
- 2026-12-29 已修并上线下载文件名。广州 COS 双端 0.6.2 主包和 0.6.0 备用包均设置了 Content-Disposition，URL 与文件内容保持不变。用户可获得短文件名。通过 `node scripts/check-download-names.mjs`，Chromium、Firefox、WebKit 在本地测试页使用官网四条公网原链接，12 项建议文件名全部通过。四个实包完整下载，SHA-256 分别与 `8c04bbe` 和 `54efe6e` 一致。
- 2026-12-29 官网页面已修，发布前核对发现公网 /download/ 仍与 `547bbfd` 完全一致，含旧摘要，不能根据 main 判断用户已拿到。见 `src/lib/downloads.mjs`、`src/pages/index.astro`、`src/pages/download.astro`、`tests/download-availability.test.mjs` 及对应 docs。主包和备用包分开标注版本和校验命令。发布后需分别对照官网 / 和 /download/ 的实际响应与对应构建文件。

- 2026-12-26：仓库根目录原先没有 `PROGRESS.md`。本次以 `git log` 与工作区实物为准开工。文件说：无交接本。实况：`main` 在 `b49c19a`（已合并 PR #16）。
- 2026-12-26：开工核对。文件说：`main` 在 `b49c19a`（PR #16），首页 v4 未发版。实况：`main` 在 `99df6df`（已合并 PR #17 首页 v4、PR #19 双端下载 0.6.0）。`src/lib/downloads.mjs` 已是 macOS / Windows 0.6.0 及对应 SHA-256。
- 已修（未发版、用户未拿到）：首页换成 Oliver 拍板的 v4 高保真稿。分支 `cursor/homepage-v4-bb8f`。源码 `src/pages/index.astro`、`public/home/site.css`、`public/home/site.js`。构建产物在 `docs/`。提交 `1c1c40f859a6028ebb5d97e627414eb75ee55302`。
- 已修（未发版、用户未拿到）：按 PR #17 Codex 审查修了 4 处：复制下载链接改回绝对地址；下载按钮按平台而不是宽度切换；样例三列在 1208px 以下先收起人物筛选；客服挂件跨 680px 断点时清掉错误的 folded/open 状态。提交 `12a4ced95ddd8ac0bae10a14d777c75b92065b67`。
- 已修（未发版、用户未拿到）：首页三步演示视频和封面已换成 5 积分/分钟版本。`public/home/clip/demo.mp4`、`public/home/clip/demo.webp` 及对应 `docs/home/clip/` 文件。提交 `558a6777f7d858ccfebebd4a1ca7bd5f5dea2fb9`。
- 已发版：否。本分支只开 PR，不合并 `main`。
- 用户已拿到：否。
- 2026-12-26：已修（未发版、用户未拿到）：v0.6.0 官网分钟口径、四处 UX、DESIGN.md。分支 `cursor/v060-website-minutes-ux-c866`。提交 `6e29c390820867b8f71ec4742f78aec3af1091e4`。进度补记另提一次。
- 2026-12-26：开工核对。文件说：`main` 在 `99df6df`（已合并 PR #17、PR #19）。实况：`main` 在 `ec7c25e`（已合并 PR #20，v0.6.0 分钟口径已进 main）。
- 2026-12-26：已修（未发版、用户未拿到）：首页稿纸改成一字一格，手机镜头卡片不再盖住剧本。分支 `cursor/manuscript-grid-align-7949`。源码 `src/pages/index.astro`、`public/home/site.css`、`public/home/site.js`。构建产物在 `docs/`。提交 `f05e66537075baf6ee4fae81111142ad92b678e6`。
- 2026-12-26：已修（未发版、用户未拿到）：人物筛选后稿纸行被预留高度拉开。`.sheet` 与 `.sheet p` 改为 `align-content: start`。提交 `000ad6fb4b0fbe70231ae8b1358bf3b1fd9c4601`。
- 2026-12-27：开工核对。文件说：`main` 在 `ec7c25e`（已合并 PR #20）。实况：`main` 在 `2da8152`（已合并 PR #21 稿纸格子对齐）。
- 2026-12-27：已修（未发版、用户未拿到）：首页页脚和下载页「使用须知」免责声明包进 `div data-nosnippet`，避免 Google 把这段当搜索摘要。页脚链接留在包装外。源码 `src/pages/index.astro`、`src/pages/download.astro`。构建产物 `docs/index.html`、`docs/download/index.html`。测试 `tests/nosnippet-disclaimer.test.mjs`。提交 `61e21c4dd917c1aca432153689d92c5f3bcc9b12`。
- 2026-12-27：已修（未发版、用户未拿到）：首页补搜索缩略图信号。`SoftwareApplication` JSON-LD 增加 `"image": "https://kimidance.com/home/img/og.jpg"`；`<head>` 增加 `robots` `max-image-preview:large`、`twitter:card` `summary_large_image`、`twitter:image` 指向同一张 `og.jpg`。源码 `src/pages/index.astro`。构建产物 `docs/index.html`。测试 `tests/nosnippet-disclaimer.test.mjs`。提交 `e8618a80b9ef4a6abdca9f2078335c073b11e914`。
- 2026-12-27：已修（未发版、用户未拿到）：重做 `public/home/img/og.jpg` 与构建产物 `docs/home/img/og.jpg`，改成当前首页口号「把任何片子， / 直接拆成剧本和分镜」。1200×630 JPEG。预览副本 `/opt/cursor/artifacts/og-preview.jpg`。测试 `tests/nosnippet-disclaimer.test.mjs`。提交 `25cfea804e90e37250fe9f2231e3ebd5231161ad`。
- 2026-12-27：开工核对。文件说：`main` 在 `2da8152`（已合并 PR #21）。实况：`main` 在 `7e8bccd`（已合并 PR #22）。`src/lib/downloads.mjs` 主下载地址仍是 `https://api.kimidance.com/downloads/` 的 0.6.0 包。
- 2026-12-27：已修（未发版、用户未拿到）：macOS / Windows 0.6.0 主下载按钮改到腾讯云广州 COS，下载页保留旧 `api.kimidance.com/downloads/` 地址为「备用链接」。源码 `src/lib/downloads.mjs`、`src/pages/download.astro`。构建产物 `docs/`。报告 `reports/cos-guangzhou-downloads.md`。提交 `5582164e1b478803bc5ad8ddde274f48bea2b611`。
- 2026-12-29：开工核对。文件说：最近一条下载相关记录仍是 2026-12-27，当时 `main` 在 `7e8bccd`，随后把 0.6.0 主下载改到广州 COS。实况：`main` 在 `7e045f8`（已合并 PR #24）。`src/lib/downloads.mjs` 主下载仍是 macOS / Windows 0.6.0 广州 COS 包。
- 2026-12-29：已修（未发版、用户未拿到）：macOS / Windows 主下载改为 0.6.2 广州 COS 包。`MAC_LEGACY_URL` / `WIN_LEGACY_URL` 仍指向现有 `https://api.kimidance.com/downloads/` 的 0.6.0 文件。源码 `src/lib/downloads.mjs`。构建产物 `docs/index.html`、`docs/download/index.html`。报告 `reports/v062-cos-downloads.md`。提交 `d5fa81b311ebd765753301abc82cf67c64e4b3d9`。
- 已发版：否。本分支只开 PR，不合并 `main`。
- 用户已拿到：否。
- 2026-12-29：开工核对。文件说：最近一条下载相关记录仍是 0.6.2 主下载发布，当时写「已修（未发版）」。实况：`main` 在 `547bbfd`（已合并 PR #25）。`src/lib/downloads.mjs` 的 0.6.2 SHA-256 仍是 `80272603974d2d4bf2435848b323a4e5f1759a4e776c03ac4b930385e2febf8c` / `aab1d5683101aaa52f52eebb1b82b16798987667357acd9ebc44c27334bac398`。
- 2026-12-29：已修（未发版、用户未拿到）：v0.6.2 广州 COS 安装包 SHA-256 改为与当日重建包一致。macOS `e4c6346dc30a672e3ec7991a9c77c216cc147bf90be1e2d375e25aa663b92484`（`Kimidance-0.6.2-stable-macOS-arm64.zip`，409122534 字节，2026-12-29 从广州 COS 下载后 `sha256sum`）。Windows `e849ec142c5ad53c9279ed9be0c2c6d3e438685857c0408f122ea0112a168944`（`Kimidance-0.6.2-stable-Windows-x64-setup.exe`，542821699 字节，2026-12-29 从广州 COS 下载后 `sha256sum`）。版本号、文件名、广州 COS URL、显示大小、备用链接未改。源码 `src/lib/downloads.mjs`。构建产物 `docs/download/index.html`。`docs/index.html` 不含 SHA-256 字段，重建后内容未变。提交 `3457969f3c4dbb8835f78c4507b5605ea383e3c0`。
- 已发版：否。本分支只开 PR，不合并 `main`。
- 用户已拿到：否。

## 已定决策

- 2026-12-26：首页以附件 `kimidance-homepage-v4-mockup.html` 为权威定稿。下载链接、版本号、文件大小继续只从 `src/lib/downloads.mjs` 读取。理由：PR #16 已把 macOS 0.4.27 / Windows 0.4.26 收成单一数据源。
- 2026-12-26：公开联系邮箱保持 `oliver@kimidance.com`。理由：`main` 已替换旧 Gmail。
- 2026-12-26：首页客服改用 v4 三处露出（价格区起悬浮卡、FAQ 大卡、页脚），不再挂旧 `WechatSupport`。内页仍用原来的微信客服组件。理由：定稿规则要求首屏/样例/三步流程隐藏二维码。
- 2026-12-26：下载区积米鲨路径继续用当前 `mark.js` 对应的生产 SVG。理由：PR #13 已修闭嘴动画，定稿 HTML 里的旧路径会对不上。
- 2026-12-26：思源宋体子集按 v4 标题和剧本文案重裁。理由：旧 `title.woff2` / `script.woff2` 缺「何」「沈」「曼」等字。完整字库来自 SIL OFL 的 Source Han Serif SC 2.003。
- 2026-12-26：首页下载动作继续按 `data-os` 判断，不按视口宽度判断。理由：iPad 和横屏手机即使宽于 680px 也不能直接装桌面安装包；窄窗口里的 Mac / Windows 仍应看到安装包按钮。
- 2026-12-26：首页演示视频改用 Oliver 拍板的 5 积分/分钟版本。`demo.mp4` SHA-256 `e71a80b14828f38265d63088f90b4c61ecc1bc9c02514f8340b7ebf3f44f7326`，`demo.webp` SHA-256 `a6d4a694779695e334bbf0ada90482313bc57e38ce4d8738e43e8a6ce61d6cbe`。理由：旧片画面仍是 10 积分/分钟。
- 2026-12-26：对外文案统一为「分钟 / 时长」，全站不出现「积分」。新用户注册试拆 10 分钟；加客服 Lydia 再送 10 分钟；加油包 ¥15 / 30 分钟、¥50 / 100 分钟、永久有效。理由：v0.6.0 产品口径。
- 2026-12-26：本 PR 不改 `src/lib/downloads.mjs` 里现有 0.6.0 安装包 URL / SHA-256，只在文件顶部留 TODO，合并前由人工再核对。理由：任务要求保留当前可点链接，等桌面端发版时再落入最终包。
- 2026-12-26：首页 Design Tokens 锁在 `public/home/site.css` 的 `:root`，说明书在仓库根目录 `DESIGN.md`。理由：首页主样式就是这份静态 CSS，不是 `src/styles/site.css`。
- 2026-12-26：稿纸对齐不再靠 `letter-spacing: calc(var(--c) - var(--fs))` 去凑格子。每个汉字和标点单独占一个 `.ch` 格子，场号 `1-1` 占两格。理由：字宽、回退字体和手机字号调整都会让字距方案漂出格线。
- 2026-12-26：手机宽度下镜头卡片改为 `position: relative; top: auto`，不再吸顶。理由：吸顶卡片会盖住稿纸正文；只改 `position` 而不清掉桌面留下的 `top: 104px`，相对定位仍会把卡片下移盖住第一行。
- 2026-12-26：稿纸网格使用 `align-content: start`。理由：人物筛选会把 `.sheet` 的 `minHeight` 锁在未筛选高度；默认 stretch 会把剩下的台词行拉开。
- 2026-12-27：「使用须知」免责声明用 `div data-nosnippet` 包住，不把属性写在 `<p>` 上。理由：Google Search Central 文档写明 `data-nosnippet` 只对 `span`、`div`、`section` 生效。首页包装只含标题和免责段，`.foot-links` 留在包装外。下载页同样包住「—— 使用须知」和免责段。`src/components/LandingPage.tsx` 未改：该组件当前没有任何页面引用，不进入构建。
- 2026-12-27：首页搜索缩略图优先用 `https://kimidance.com/home/img/og.jpg`。理由：首页原先已有 `og:image`，但缺少 JSON-LD `image`、`twitter:image` 和 `max-image-preview:large`，Google 可能改抓正文或演示图。
- 2026-12-27：`og.jpg` 口号必须跟 `src/pages/index.astro` 首页 Hero 一致。理由：旧图仍写「爆款的剧本没人会给你。那就把它变回剧本。」，和当前首页不符。分享图保留深色底、左上 Kimidance 标志、右侧胶片和「画面由 AI 生成」，不放导航和下载按钮。
- 2026-12-27：macOS / Windows 0.6.0 主下载改到 `https://kimidance-downloads-1411990708.cos.ap-guangzhou.myqcloud.com/`。旧地址 `https://api.kimidance.com/downloads/` 只留在下载页「备用链接」。首页按钮只走主地址。版本号、文件名、大小、SHA-256 仍只从 `src/lib/downloads.mjs` 读取。理由：本次任务要求主按钮切广州 COS，同时保留旧链接。
- 2026-12-29：macOS / Windows 主下载改为 0.6.2 广州 COS 包。`MAC_LEGACY_URL` / `WIN_LEGACY_URL` 继续指向现有线上 0.6.0 的 `https://api.kimidance.com/downloads/` 文件，不改成 `api.kimidance.com` 上不存在的 0.6.2 地址。理由：本次任务要求发布 0.6.2 安装包，且明确要求本次不改 `api.kimidance.com`。
- 2026-12-29：v0.6.2 安装包 SHA-256 只改 `src/lib/downloads.mjs` 与写死旧哈希的测试，版本号、文件名、广州 COS URL、显示大小、备用链接保持不变。理由：广州 COS 上的 0.6.2 官方包已重建上传，官网校验值必须与当前包一致。

- 2026-12-29：公开安装包保存名为 `Kimidance-版本号.exe` 和 `Kimidance-版本号.zip`，内部对象键、签名更新包及构建标识可保留原样。每次上传或重建时让最终响应包含 `Content-Disposition: attachment; filename="Kimidance-0.6.2.exe"`，版本和扩展名须与实际对象对应。备用链接目前是 0.6.0。

## 试过但失败的路

- 2026-12-26：无。字体缺字没有走“只列清单不重裁”，因为环境能合法下载 Source Han Serif SC 并用 `pyftsubset` 重裁。
