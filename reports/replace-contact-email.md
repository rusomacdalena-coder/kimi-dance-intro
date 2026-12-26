# 官网联系邮箱改为公司域名邮箱

日期：2026-12-26。未合并 `main`，未部署，未跑 IndexNow。用户还没在 https://kimidance.com 拿到这一版。

分支：`cursor/replace-contact-email-f675`
提交：`a4fbce712328cc8087819fb96edc0d08fdb705b0`

## 验收三句（原文，未改）

1. 用户打开积米律动官网首页，滑到页面最底部「使用须知」下面的链接行 → 看到并可点击的邮箱是 `oliver@kimidance.com`，不再出现 `oliverzhu929598@gmail.com`。
2. 用户打开积米律动官网下载页，查看常见问题「遇到问题找谁？」和页面最底部链接行 → 两处显示的邮箱都是 `oliver@kimidance.com`。
3. 用户打开官网任意内页（例如「什么是拉片」或任一案例详情页）滑到最底部链接行 → 显示的邮箱是 `oliver@kimidance.com`。

## 做了什么

把仓库内旧个人邮箱 `oliverzhu929598@gmail.com` 换成 `oliver@kimidance.com`。`reports/pause-downloads.md` 按要求保持原样。

源码与说明：

- `src/pages/index.astro`
- `src/pages/download.astro`
- `src/layouts/ArticleLayout.astro`
- `src/layouts/Base.astro`
- `src/lib/links.mjs`
- `src/components/LandingPage.tsx`
- `src/pages/_about.astro`
- `public/llms.txt`
- `public/llms-full.txt`
- `README.md`

测试：

- `tests/download-availability.test.mjs`
- `tests/wechat-support.test.mjs`
- 新增 `tests/contact-email.test.mjs`，三条测试名与上面三句验收原文逐句相同。

`docs/` 由 `npm run build` 重新生成，没有手改。构建后 `docs/` 里只有邮箱字符串变化。

## 构建与测试

环境没有 `./cases-input`，也没有 `CASES_INPUT_DIR`。`npm run cases` 在找不到案例目录时会清空已发布案例，所以没有跑 `npm run cases` 和 `npm run data`。

2026-12-26 实际执行：

- `npm run build`：退出码 0。Astro 5.18.2，16 page(s) built。
- `npm test`：退出码 0。`# tests 38` `# pass 38` `# fail 0`。

本地预览 http://127.0.0.1:4321/ 、http://127.0.0.1:4321/download/ 、http://127.0.0.1:4321/what-is-ai-lapian/ 、http://127.0.0.1:4321/cases/ying-he-bao-zi-pu/ 已打开核对。

## 残留扫描

2026-12-26 扫描 `oliverzhu929598@gmail.com`：

- `reports/pause-downloads.md` 仍保留旧邮箱，按要求不改。
- `tests/contact-email.test.mjs` 的第 1 条测试名保留验收原文，原文里写了旧邮箱，用来断言页面上不再出现该地址。
- 其余路径 0 处。

## 明确没做

- 没有合并 `main`
- 没有部署
- 没有跑 IndexNow
- 没有改价格、版本号、下载链接或样式
