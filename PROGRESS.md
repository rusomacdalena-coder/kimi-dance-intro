# 当前状态

- 2026-11-26：开工时仓库根目录没有 `PROGRESS.md`。本文件从这一天写起。
- 2026-11-26：服务中断声明已提交 `33f98c05ce1d1e11a357fbf030a89044e49d1203`，说明提交 `0b2f92b`，分支 `cursor/service-outage-notice-9352`，相对 `main`（`750a4fe`）。已修：本地源码和 `docs/index.html`、`docs/download/index.html`。未合并，未发版，用户未在 https://kimidance.com 或 https://kimidance.com/download/ 拿到。审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/2
- 2026-11-26：声明原文是「服务暂时中断，正在紧急处理。已安装的软件可能暂时无法登录或开始任务，请稍后再试。」出处：`src/lib/service-outage.mjs` 的 `SERVICE_OUTAGE_NOTICE`。
- 2026-11-26：`npm test` 9 条通过。本地预览 http://127.0.0.1:4321/ 与 http://127.0.0.1:4321/download/ 最上沿能看到声明。截图在审查请求说明里。线上页面未核，因为本单不发布。
- 2026-11-27：上一条「未合并」已过时。现核 `git log`：`main` 顶端是 `0e2366f9fe85c8c8bff35276cbdc0f0344a9c84b`「首页和下载页顶部加上服务中断声明」，与 `origin/main` 一致。GitHub Pages（`gh api repos/rusomacdalena-coder/kimi-dance-intro/pages`，2026-11-27）：`source.branch` = `main`，`source.path` = `/docs`，`cname` = `kimidance.com`，`status` = `built`。
- 2026-11-27：安装包链接暂停。已修：提交 `5355802337a2ac00a1c111c1cda606016f2cad49`，报告 `reports/pause-downloads.md`。未合并，未发版，用户未在 https://kimidance.com 或 https://kimidance.com/download/ 拿到。审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/3 。`npm test` 10 条通过（2026-11-27，本地 `node --test tests/*.test.mjs`）。
- 2026-11-27 上一条「未合并」已过时。现核 `git log`：`main` 顶端是 `38ad985e2aa43dfa34d4fc9c2a1fe1c7b408b0e0`「Merge pull request #3」，与 `origin/main` 一致（2026-11-29 `git fetch origin main`）。安装包暂停已在 `main` 上。线上 https://kimidance.com 本单未再打开，因为本单不发布。
- 2026-11-29：撤掉首页和下载页最上方的服务中断声明。已修：提交 `9c72a956d26b4bcb74fe3f2b2b024fd817b3d0e6`，报告 `reports/remove-service-outage-notice.md`。未合并，未发版，用户未在 https://kimidance.com 或 https://kimidance.com/download/ 拿到。分支 `cursor/remove-service-outage-notice-e86d`。审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/5 。未合并。`npm test` 10 条通过（2026-11-29，本地 `node --test tests/*.test.mjs`）。
- 2026-11-29 上一条「未合并」已过时。现核 `git log`：`main` 顶端是 `6c5a0a24f42e252911bdd02e47b2ef9df8e55d92`「Merge pull request #5」，与 `origin/main` 一致（2026-11-30 `git fetch origin main`）。服务中断声明的撤下已在 `main` 上。安装包暂停仍在 `main` 上，直到本分支恢复。
- 2026-11-30：恢复 macOS 与 Windows 0.4.26 安装包下载。已修：`src/pages/download.astro`、`src/pages/invite.astro`、`public/llms-full.txt`，以及构建产物 `docs/download/index.html`、`docs/invite/index.html`、`docs/llms-full.txt`。报告 `reports/restore-downloads-0.4.26.md`。未合并，未发版，用户未在 https://kimidance.com/download/ 拿到。分支 `cursor/restore-downloads-0-4-26-64b3`。提交 `f56ceb22ca9f03e4f10fa6dc5e67760bdf68aac5`。审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/6 。未合并。`npm test` 10 条通过（2026-11-30，本地 `node --test tests/*.test.mjs`）。官方包现核 `curl -sI`（2026-11-30）：Mac `Content-Length: 75937829`，Windows `Content-Length: 129015996`，都是 HTTP 200。
- 2026-12-01：上一条「未合并」已过时。现核 `git fetch origin main`：`main` 与 `origin/main` 都是 `a073489`「恢复官网 macOS 与 Windows 0.4.26 安装包下载」。
- 2026-12-01：macOS 0.4.26 官方安装包 SHA-256 改为 `ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c`。已修：`src/pages/download.astro`、`docs/download/index.html`、`tests/download-availability.test.mjs`、`tests/service-outage-notice.test.mjs`。报告 `reports/update-macos-sha256.md`。未合并，未发版，用户未在 https://kimidance.com/download/ 拿到。提交 `9eafa3ef81d0b316f40be37ac6058a284c420255`。审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/8 。分支 `cursor/update-macos-sha256-0e1a`。
- 2026-12-01：上一条「未合并，未发版，用户未在 https://kimidance.com/download/ 拿到」已过时。现核 `git fetch origin main`：`main` 顶端是 `023a9d2c688f19d7ca39256713a24424beca4251`「Merge pull request #8: 更新官网 macOS 0.4.26 安装包 SHA-256」。审查请求 https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/8 已合并。已发版：GitHub Pages（`gh api repos/rusomacdalena-coder/kimi-dance-intro/pages`，2026-12-01）`source.branch` = `main`，`source.path` = `/docs`，`cname` = `kimidance.com`，`status` = `built`。用户已拿到：同一天 `curl` https://kimidance.com/download/ 返回 HTTP 200、15880 字节；新 macOS SHA-256 `ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c` 出现 1 次，旧值 `6295d9851b18e4fd3f933e15ad0ac84f933aae591b48681e5f6074ced10f7925` 出现 0 次，Windows SHA-256 `c0e23eadf069beb673b3df4423a6542ba9e8582da4790cd107665fd2a01b4561` 出现 2 次。
- 2026-12-01：发布核对记在提交 `8f8ef893aa4ce7882ee74ac66eff628bdc56927e`。审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/9 。分支 `cursor/record-macos-sha-live-0e1a`。未合并。

# 已定决策（附理由）

- 2026-11-26：声明只登首页和下载页，不进全站顶栏。理由：三句验收只要求这两页；案例库、邀请页多一则声明就超出本单。
- 2026-11-26：两页共用 `src/lib/service-outage.mjs` 里的 `SERVICE_OUTAGE_NOTICE`，不在页面里各写一遍。理由：首页是 React，下载页是 Astro，各写一遍容易把定稿改样。
- 2026-11-26：声明样式放在 `SERVICE_OUTAGE_NOTICE_CSS`，不写进 `src/styles/global.css`。理由：写进全站样式会让 `docs/_astro/_slug_.DskvkCzu.css` 改哈希，其它页面的构建 HTML 会跟着改样式文件名。
- 2026-11-26：不写预计恢复时间，不写救援、搬家或数据是否还在。理由：本单禁改措辞。
- 2026-11-26：不合并 `main`，不跑 IndexNow，不改 CNAME。理由：发布由积米·PM 核对后自己做。
- 2026-11-27：安装包链接暂停。首页去掉「下载客户端 · Mac / Windows」，含手机底部固定栏。`/download/` 留下，正文写「客户端下载暂时关闭，服务正在修复，请稍后再试。」并保留 `oliverzhu929598@gmail.com`。导航和页脚「下载」仍指向 `/download/`。邀请页去掉指向安装包的按钮。理由：Oliver 2026-11-27 授权「做」；验收允许下载页留下暂停说明，也允许导航指向该页。
- 2026-11-27：下载页仍保留安装指引、SHA-256 和安装包文件名，这些是纯文本，不是链接。理由：验收禁止的是可点按钮和安装包 URL；已经拿到安装包的人还要能核对。
- 2026-11-27：不合并 `main`，不跑 IndexNow，不登录、不改 `api.kimidance.com`，不删除服务器上的安装包。理由：本单只开审查请求。
- 2026-11-29：撤掉「服务暂时中断，正在紧急处理。已安装的软件可能暂时无法登录或开始任务，请稍后再试。」不改成「已恢复」。理由：积米·PM 核定东京正式机健康检查正常、公开域名指向正确、切域后已用正式软件成功拉过一集，这则声明与现状不符。下载页正文「客户端下载暂时关闭，服务正在修复，请稍后再试。」仍留着，那是 2026-11-27 的安装包暂停说明，不是这则声明。
- 2026-11-29：声明的渲染路径一并去掉（`src/lib/service-outage.mjs` 删除，`ArticleLayout` 不再接收 `serviceOutageNotice`）。理由：只把开关关掉，声明文案还留在源码里，下一页一传属性就会再登出来。
- 2026-11-29：不改 `astro.config.mjs`。`npm run build` 写出的 `docs/index.html` 在首页演示短片底栏「kimidance.com · 积米律动」中间插入两个空字节；这两个空字节已从提交的 `docs/index.html` 去掉。理由：`main` 上的 `docs/index.html` 本来就有两处同类空字节（「平静」与「研究」的汉字中间，字节偏移 29001 与 31049，2026-11-29 用 `git show HEAD:docs/index.html` 核对）。空字节来自 React 流式渲染分块，不是文案。本单不扩大到改构建配置。去掉空字节之后，首页可见文字与撤声明前一致，只少了那两句声明。
- 2026-11-30：2026-11-27「安装包链接暂停」已撤回，原因：官方目录已公开提供 `Kimidance-0.4.26-macOS.dmg`（SHA-256 `6295d9851b18e4fd3f933e15ad0ac84f933aae591b48681e5f6074ced10f7925`，75,937,829 字节，页面写「约 72 MB」）和 `Kimidance-Windows-Setup-0.4.26-r1-x64.exe`（SHA-256 `c0e23eadf069beb673b3df4423a6542ba9e8582da4790cd107665fd2a01b4561`，129,015,996 字节，页面写「约 123 MB」）。出处：2026-11-30 `curl -sI` 的 `Content-Length`。下载页恢复暂停前的 `btn-primary` 按钮，地址只指向 `https://api.kimidance.com/downloads/`。邀请页不再写「客户端下载暂时关闭，服务正在修复，请稍后再试。」，按钮「下载客户端」指向 `/download/`。邀请码注册政策不改。「积米律动目前处于公测期，采用邀请码注册。」和 SmartScreen 原文（「Windows 已保护你的电脑」「更多信息」「仍要运行」、未签名说明）不改。不合并 `main`，不跑 IndexNow，不改服务器、DNS 或 GitHub Pages。
- 2026-11-30：上一条 2026-11-29 里「下载页正文『客户端下载暂时关闭，服务正在修复，请稍后再试。』仍留着」已过时。这句已从 `src/pages/download.astro`、`src/pages/invite.astro` 和 `public/llms-full.txt` 去掉。
- 2026-12-01：官网公布的 macOS 0.4.26 SHA-256 改为 `ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c`。理由：东京正式机上的 `https://api.kimidance.com/downloads/Kimidance-0.4.26-macOS.dmg` 已换成新文件。2026-12-01 现核 `Content-Length` 75,857,788，`sha256sum` 与新值一致，`Last-Modified` 为 Tue, 01 Dec 2026 08:38:30 GMT。2026-11-30 已定决策里的旧值 `6295d9851b18e4fd3f933e15ad0ac84f933aae591b48681e5f6074ced10f7925` 和 75,937,829 字节保留，那是当时的文件。Windows 校验值、两个文件名、版本 0.4.26、下载地址、公测期邀请码句子不改。页面「约 72 MB」不改：75,857,788 字节仍是约 72 MiB。

# 试过但失败的路

- 2026-11-26：曾把声明样式放进 `src/styles/global.css`，并用 Tailwind 类 `sticky`、`pt-8`、`pt-12`、`md:pt-16`。构建后 `docs/_astro/_slug_.DskvkCzu.css` 换成新哈希，案例库和邀请页等 HTML 只改了样式文件名。已撤回，原因：其它页面不该被本单的样式表改名带上。
- 2026-11-26：曾在 `src/layouts/ArticleLayout.astro` 里无条件包一层 `div`。没开声明的案例库构建结果多了一个空 `div`。已撤回，原因：只有下载页传入 `serviceOutageNotice` 时才需要这层顶栏。
- 2026-11-30：邀请页「下载客户端」曾用暂停前的 Tailwind 工具类 `inline-flex`、`px-7`、`!text-primary-foreground`、`!no-underline`。构建后 `docs/_astro/_slug_.DTIl23Tl.css` 换成新哈希，案例库等 HTML 只改了样式文件名。已撤回，原因：这些类只为按钮补样式；下载页按钮本来就用已有的 `btn-primary`。邀请页按钮改用 `btn-primary` 后，样式文件名回到 `_slug_.DTIl23Tl.css`。
- 2026-12-01：`npx astro build` 在 `docs/index.html` 的「kimidance.com · 积米律动」里、汉字「积」和「米」之间插入两个空字节。已撤回，原因：与 2026-11-29 已定决策相同，空字节来自 React 流式渲染，本单只改 macOS SHA-256。`docs/index.html` 已还原到 `a073489`。`docs/download/index.html` 只改了 macOS SHA-256 那一行。
