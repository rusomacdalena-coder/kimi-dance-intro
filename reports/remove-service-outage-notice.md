# 撤掉服务中断声明 · 交付报告

- 日期：2026-11-29
- 仓库：https://github.com/rusomacdalena-coder/kimi-dance-intro
- 分支：`cursor/remove-service-outage-notice-e86d`
- 基线：`origin/main`（`38ad985e2aa43dfa34d4fc9c2a1fe1c7b408b0e0`，2026-11-29 `git fetch origin main`）
- 提交：`9c72a956d26b4bcb74fe3f2b2b024fd817b3d0e6`
- 审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/5
- 状态：未合并。未推 `main`。未跑 `npm run indexnow`。线上 https://kimidance.com 与 https://kimidance.com/download/ 本单没有发布。

撤掉的声明原文：

> 服务暂时中断，正在紧急处理。已安装的软件可能暂时无法登录或开始任务，请稍后再试。

没有改成「已恢复」。

## 改了什么

首页和下载页最上方不再渲染这则声明。导航回到页面最上沿。下载页正文、邀请码说法、版本 0.4.25、SHA-256、安装指引未改。安装包按钮仍然没有，`api.kimidance.com/downloads/` 仍然没有。

| 路径 | 作用 |
|---|---|
| `src/components/LandingPage.tsx` | 去掉声明条。导航恢复 `fixed top-0 inset-x-0 z-50`。第一屏去掉只为声明准备的 `service-outage-hero` |
| `src/pages/download.astro` | 去掉 `serviceOutageNotice`。下载页正文未改 |
| `src/layouts/ArticleLayout.astro` | 文章页只保留原来的固定顶栏，不再接收声明开关 |
| `src/lib/service-outage.mjs` | 删除。声明文案和样式没有别处再写一份 |
| `tests/service-outage-notice.test.mjs` | 改为断言首页和下载页不再出现上述两句，其余下载暂停说明和版本记录仍在 |
| `docs/index.html` | 首页构建结果 |
| `docs/download/index.html` | 下载页构建结果 |
| `docs/_astro/LandingPage.D4TYEduW.js` | 首页脚本。旧文件 `docs/_astro/LandingPage.DB0Nd-VL.js` 删除 |

没有改 `public/CNAME`、`docs/CNAME`、`astro.config.mjs`、邀请码说法、版本号或 SHA-256。`src/styles/global.css` 未改。`docs/_astro/_slug_.DTIl23Tl.css` 与 `main` 上的文件名一致。`git diff --stat` 里，除 `docs/index.html`、`docs/download/index.html` 和首页脚本换名外，其它 `docs/**/*.html` 没有进入差异。

下载页仍是暂停说明，不是可点安装包：

- 正文仍有「客户端下载暂时关闭，服务正在修复，请稍后再试。」
- 仍有「版本 0.4.25」
- Mac SHA-256 仍是 `91017d604202c5288da4347ba7b56dee3d52c38b82916f03205c373267d4e867`
- Windows SHA-256 仍是 `1b6d2073234a9419f390a3aba5123ce91d0133db321d9fb10a6f97585baa1824`
- 仍有「已经装过 0.4.8 的老用户」「不需要先卸载」「0.2.x 或更早版本的老用户」「请先卸载旧版本」

## 怎么对照「两页都看不到声明、其余内容不变」

本地预览：`npm run preview -- --host 127.0.0.1 --port 4321`（2026-11-29）。截图在 `/opt/cursor/artifacts/`，不是线上页面。

自动测试：`npm test`（`node --test tests/*.test.mjs`）。10 条通过。其中 3 条读构建后的 `docs/index.html` 与 `docs/download/index.html`：

1. `docs/index.html` 不含「服务暂时中断，正在紧急处理。已安装的软件可能暂时无法登录或开始任务，请稍后再试。」，不含 `service-outage-notice`，不含「已恢复」。去掉脚本和样式后，正文从「积米律动」开始。
2. `docs/download/index.html` 同样不含那两句声明。正文从「积米律动」开始。
3. 首页仍有「爆款的剧本没人会给你。那就把它变回剧本。」「台词不经 AI 改写。」「公测中 · 注册赠 100 积分 · ¥1 / 视频分钟 · 任务开始前先看费用预估」，仍没有「下载客户端」。下载页仍有暂停说明、版本 0.4.25、两条 SHA-256 和 0.4.8 / 0.2.x 安装说明，仍没有 `https://api.kimidance.com/downloads/`。

另外用脚本比较了可见文字：把 `main` 上 `docs/index.html`、`docs/download/index.html` 里的声明句和空字节去掉之后，可见文字与本分支构建结果相同。

Chrome 无头浏览器打开本地预览（2026-11-29）：

- http://127.0.0.1:4321/ 桌面 1440×900 与手机 390×844：最上沿是「积米律动」导航，没有米色声明条。标题仍是「爆款的剧本没人会给你。那就把它变回剧本。」没有「下载客户端」按钮。
- http://127.0.0.1:4321/download/ 桌面 1440×1400 与手机 390×1100：最上沿是导航，下面是「下载积米律动客户端」和「客户端下载暂时关闭，服务正在修复，请稍后再试。」Mac / Windows 卡片仍写版本 0.4.25。安装指引仍在。没有可点的安装包按钮。
- 同一浏览器导出的下载页 DOM：不含「服务暂时中断」，开头可见文字是「积米律动 产出示例 案例库 下载」。

## 构建时多出来的空字节

`npm run build` 写出的 `docs/index.html` 在演示短片底栏「kimidance.com · 积米律动」的「积」和「米」之间插入两个空字节（偏移 26953、26954）。首页脚本 `docs/_astro/LandingPage.D4TYEduW.js` 里同一句没有空字节。`main` 的 `docs/index.html` 本来就有两处同类空字节，位置在「平静」和「研究」的汉字中间。这是 React 流式渲染分块带进来的，不是文案改动。提交前已从本分支的 `docs/index.html` 删掉这两个空字节，所以可见文字与 `src/components/hero/KimidanceHeroLoop.jsx` 一致。没有因此去改 `astro.config.mjs`。

## 发布边界

本单停在审查请求。积米·PM 合并到 `main` 之后，GitHub Pages 才会用 `docs/` 更新 https://kimidance.com 和 https://kimidance.com/download/ 。线上是否已经看不到声明，由积米·PM 发布后亲自打开页面验收。
