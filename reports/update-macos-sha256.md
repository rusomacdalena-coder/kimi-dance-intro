# 更新官网 macOS 0.4.26 安装包 SHA-256

2026-12-01。已合并，已发版。用户已在 https://kimidance.com/download/ 拿到新 macOS SHA-256 `ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c`。合并提交 `023a9d2c688f19d7ca39256713a24424beca4251`。审查请求 https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/8 。核对记录在文末「发布核对」。

当时记录（2026-12-01，提交 `9eafa3ef81d0b316f40be37ac6058a284c420255` 写入时）：审查请求 https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/8 还在等待合并，GitHub Pages 还没发出这一版，用户还没在 https://kimidance.com/download/ 拿到。上面一行才是当前状态。

## 验收

1. `src/pages/download.astro` 的 `MAC_SHA256` 是 `ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c`。
2. `docs/download/index.html` 校验命令「应输出」同一串。GitHub Pages 从 `docs/` 发布，这一行是用户在 https://kimidance.com/download/ 能看到的校验值。
3. Windows SHA-256 仍是 `c0e23eadf069beb673b3df4423a6542ba9e8582da4790cd107665fd2a01b4561`。文件名仍是 `Kimidance-Windows-Setup-0.4.26-r1-x64.exe`。
4. macOS 下载地址仍是 `https://api.kimidance.com/downloads/Kimidance-0.4.26-macOS.dmg`。版本仍是 0.4.26。页面仍写「约 72 MB」。
5. 「积米律动目前处于公测期，采用邀请码注册。」仍在。
6. `PROGRESS.md` 2026-11-30 那条已定决策仍写旧校验值 `6295d9851b18e4fd3f933e15ad0ac84f933aae591b48681e5f6074ced10f7925` 和当时的 75,937,829 字节。那是当时发布的记录，不改。

## 现核

2026-12-01 `curl -sI https://api.kimidance.com/downloads/Kimidance-0.4.26-macOS.dmg`：

- HTTP 200
- `Content-Length: 75857788`
- `Last-Modified: Tue, 01 Dec 2026 08:38:30 GMT`

同一天把该地址完整下载后，`sha256sum` 输出 `ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c`，字节数 75,857,788。下载的临时文件已删除。

`npm test`：10 条通过（2026-12-01，`node --test tests/*.test.mjs`）。

`npx astro build` 还改了 `docs/index.html`：在「kimidance.com · 积米律动」的「积」和「米」之间插入两个空字节。该文件已还原。`docs/download/index.html` 的差异只有 macOS SHA-256 那一行。

本地静态服务 http://127.0.0.1:4321/download/ 返回的 `docs/download/index.html`：新 macOS SHA-256 出现 1 次，旧 macOS SHA-256 出现 0 次，Windows SHA-256 出现 2 次。

## 发布核对

2026-12-01。审查请求 https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/8 已合并。`origin/main` 顶端是 `023a9d2c688f19d7ca39256713a24424beca4251`。GitHub Pages `status` = `built`，`source.branch` = `main`，`source.path` = `/docs`。`curl` https://kimidance.com/download/ 返回 HTTP 200、15880 字节；新 macOS SHA-256 出现 1 次，旧 macOS SHA-256 出现 0 次，Windows SHA-256 出现 2 次。用户已在 https://kimidance.com/download/ 拿到新校验值。
