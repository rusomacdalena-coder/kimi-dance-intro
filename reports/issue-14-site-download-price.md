# Issue #14：保留正式版下载、隐藏公开价格，并整合 PR #13 / PR #15

日期：2026-12-26。未合并 `main`，未部署，未跑 IndexNow。用户还没在 https://kimidance.com 拿到这一版。

分支：`cursor/issue-14-site-download-price-5cba`  
提交：`2a7dd4384549068a3cc86c651705465bc8efb289`，随后补记提交号 `31d0cbbbb424d8095a803c190250ed89b09e1013`  
审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/16  
起点：PR #13 分支 `codex/site-download-shark-1226` 的 `6f9c991adaa9e3db1d0d6e7ac240edea366c9fa4`  
对照：`main` 合并 PR #12 前 `f2c97c99e73df8fe0f57cd931073d022cedff77e`，合并后 `a3781639a63bb43ec50a58aa0984b149c042c4d4`

仓库根目录没有 `PROGRESS.md`。2026-12-26 用 `ls /workspace/PROGRESS.md` 核对，文件不存在。公开仓已在 PR #11 / `f2c97c9` 移出内部进度记录，本次不把 `PROGRESS.md` 写回仓库。

## 验收三句（原文，未改）

1. 用户打开新 PR 构建后的官网首页与下载页 → 看到下载链接仍为现有公开正式版（macOS 0.4.27 / Windows 0.4.26），无内部白名单测试版入口。
2. 用户浏览官网首页与价格区域 → 不再展示旧版「每分钟 1 元」公开价格与价格计算器，改为引导在客户端查看费用。
3. 核对 git diff 与 PR #12 合并前、PR #13、PR #15 → 确认无旧版本回退覆盖最新修改，且支付/计费逻辑未改动。

`tests/issue-14-site.test.mjs` 用上述三句原文作为测试名，逐句断言构建后的 `docs/`。

## PR #12（`f2c97c9..a3781639`）核对结论

PR #12 没有把下载地址回退到更旧安装包。

- `f2c97c9` 的 `src/pages/download.astro` 与 `docs/download/index.html` 已经指向 `https://api.kimidance.com/downloads/Kimidance-0.4.27-macOS.dmg` 和 `https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.4.26-r1-x64.exe`。
- `a3781639` 新增 `src/lib/downloads.mjs`，版本仍是 macOS `0.4.27`、Windows `0.4.26`，SHA-256 仍是 `21947ac30e7b987dbc1c66432b854ff526411d82bd745c8c5fc9268903dfed8e` 与 `c0e23eadf069beb673b3df4423a6542ba9e8582da4790cd107665fd2a01b4561`。
- PR #12 改的是首页改版：旧首页 `LandingPage` 被新版胶片首页替换。价格从 `f2c97c9` 的「¥1 / 视频分钟」改成新版「拆 1 分钟，1 元」和价格计算器，并不是把更新的定价方案盖掉。
- 其余远端分支里，未并入 `main` 的内容是历史暂停下载、服务中断声明、上线记录或 `PROGRESS.md`，不是比当前正式下载更新的公开成果。本次没有把这些旧分支合进来。

本次保留 PR #12 已在 `main` 上的首页改版成果，以及 PR #13 在其上的隐藏价格、动画、客服和下载识别修复。没有从 `f2c97c9` 回退。

## PR #13 与 PR #15 整合

- PR #13（`codex/site-download-shark-1226`，`6f9c991`）已包含：隐藏公开价格、价格导航和价格计算器；首页下载卡片去掉版本号但保留官方安装包地址；下载页继续展示 0.4.27 / 0.4.26 与校验值。本次分支从该提交长出，完整保留这 4 个提交。
- PR #15（`cursor/replace-contact-email-f675`，`2fdbcc5`）基于 `main` `a3781639`，尚未包含 PR #13。两边相对 `main` 同时改过 `docs/`、`src/pages/index.astro`、`src/pages/download.astro`、`src/layouts/Base.astro`、`public/llms.txt`。直接 `git merge` 会在构建产物上冲突。
- 处理方式：在 PR #13 工作树上按 PR #15 的源码范围替换邮箱；`public/llms.txt` 只改联系邮箱，保留 PR #13 已写好的「具体费用在客户端查看」，不采用 PR #15 所基于的 `main` 旧句「1 元 / 视频分钟」。然后 `npm run build` 重生成 `docs/`。
- `reports/pause-downloads.md` 保持原样，旧邮箱仍留在该历史报告中。

## 做了什么

- 保留 `src/lib/downloads.mjs`：macOS 0.4.27 / Windows 0.4.26 及原 SHA-256。未改支付、积分或实际计费逻辑。本仓库没有支付实现文件。
- 保留 PR #13 的隐藏价格方案。
- 把公开联系邮箱换成 `oliver@kimidance.com`。
- 下载页 FAQ「遇到问题找谁？」补全被拆行的 `</a>`，避免页面上出现多余的 `>`。

## 构建与测试

环境没有 `./cases-input`。没有跑 `npm run cases`。当前 `package.json` 的 `npm run build` 只执行 `astro build`。

2026-12-26 实际执行：

- `npm run build`：退出码 0。16 page(s) built。
- `npm test`：退出码 0。`# tests 44` `# pass 44` `# fail 0`。

本地预览 http://127.0.0.1:4321/ 、http://127.0.0.1:4321/download/ 、http://127.0.0.1:4321/what-is-ai-lapian/ 、http://127.0.0.1:4321/cases/ying-he-bao-zi-pu/ 已打开核对。

## 验收核验

1. 自动测试 `tests/issue-14-site.test.mjs` 第 1 条通过。本地预览首页下载区有「下载 Mac 版」「下载 Windows 版」，下载页卡片为「版本 0.4.27 · 约 72 MB」「版本 0.4.26 · 约 123 MB」，按钮指向上述两条官方地址。首页与下载页均无「白名单」。
2. 自动测试第 2 条通过。本地预览首页导航为「样例 / 案例 / 常见问题 / 下载」，没有「价格」。FAQ「可以先试用吗？」可见「具体费用在客户端查看」。页面无「每分钟 1 元」、无价格计算器。
3. 自动测试第 3 条通过。`git diff` 未改 `src/lib/downloads.mjs`。构建后的 `docs/index.html` 同时保留 PR #13 的「具体费用在客户端查看」和 PR #15 的 `oliver@kimidance.com`，`docs/llms.txt` 没有回到「1 元 / 视频分钟」。

## 明确没做

- 没有合并 `main`
- 没有部署
- 没有公开内部白名单测试版本
- 没有改支付、积分及实际计费逻辑
- Aikido 扫描未能执行：当前环境未登录 Aikido
