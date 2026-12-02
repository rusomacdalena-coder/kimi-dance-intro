# 官网 macOS 下载改为 0.4.27

2026-12-02。未合并，未发版。用户还没在 https://kimidance.com/download/ 拿到这一版。提交 `a6493381aff7eaa6e0f535a0a39348bce40c2abc`。审查请求：https://github.com/rusomacdalena-coder/kimi-dance-intro/pull/10 。分支 `cursor/macos-0-4-27-download-4a03`。

## 验收

1. `src/pages/download.astro` 的 `MAC_URL` 是 `https://api.kimidance.com/downloads/Kimidance-0.4.27-macOS.dmg`。`MAC_FILENAME` 是 `Kimidance-0.4.27-macOS.dmg`。`MAC_SHA256` 是 `21947ac30e7b987dbc1c66432b854ff526411d82bd745c8c5fc9268903dfed8e`。`MAC_SIZE` 仍是「约 72 MB」。
2. Mac 卡片写「版本 0.4.27」。按钮写「下载 macOS 版 0.4.27」。
3. `softwareVersion` 是 `0.4.27 (macOS) / 0.4.26 (Windows)`。
4. `DATE_MODIFIED` 是 `2026-12-02`。`docs/download/index.html` 可见文字是「最后更新于 2026-12-02」。
5. `docs/download/index.html` 的 Mac 下载地址、校验命令文件名和「应输出」与上面三处相同。GitHub Pages 从 `docs/` 发布，这是用户在 https://kimidance.com/download/ 能看到的内容。
6. Windows 仍是 `https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.4.26-r1-x64.exe`，SHA-256 仍是 `c0e23eadf069beb673b3df4423a6542ba9e8582da4790cd107665fd2a01b4561`，「约 123 MB」，按钮仍是「下载 Windows 版 0.4.26」，卡片仍是「版本 0.4.26」。FAQ 与 SmartScreen 原文（「Windows 已保护你的电脑」「更多信息」「仍要运行」、未签名说明）未改。
7. `src/pages/invite.astro` 没有 `Kimidance-0.4.26-macOS.dmg`，也没有旧 Mac SHA-256，未改。
8. 旧 Mac 文件名 `Kimidance-0.4.26-macOS.dmg` 和旧 SHA-256 `ab892d5601fff1ab08c4e77733ffd6c2999380a9cb17d7cf202140565e2dfa3c` 不再出现在 `src/pages/download.astro` 或 `docs/download/index.html`。

## 现核

2026-12-02 `curl -sI https://api.kimidance.com/downloads/Kimidance-0.4.27-macOS.dmg`：

- HTTP 200
- `Content-Length: 75914239`
- `Last-Modified: Wed, 02 Dec 2026 08:52:07 GMT`

同一天把该地址完整下载后，`sha256sum` 输出 `21947ac30e7b987dbc1c66432b854ff526411d82bd745c8c5fc9268903dfed8e`，字节数 75,914,239。下载的临时文件已删除。75,914,239 字节约 72.4 MiB，页面继续写「约 72 MB」。

`npm test`：10 条通过（2026-12-02，`node --test tests/*.test.mjs`）。

没有跑 `npx astro build`。2026-12-01 已记录整站构建会在 `docs/index.html` 的「积」和「米」之间插入两个空字节。`docs/download/index.html` 只替换模板会原样插值的 Mac 字符串和「最后更新于」日期。

本地静态服务 http://127.0.0.1:4321/download/ ，Chrome headless 读出的 DOM：`Kimidance-0.4.27-macOS.dmg` 出现 2 次，旧 Mac 文件名出现 0 次，新 SHA-256 出现 1 次，旧 SHA-256 出现 0 次，Windows 文件名出现 3 次，Windows SHA-256 出现 2 次。Mac 按钮链接是 `https://api.kimidance.com/downloads/Kimidance-0.4.27-macOS.dmg`，文字是「下载 macOS 版 0.4.27」。Windows 按钮链接仍是 `https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.4.26-r1-x64.exe`，文字仍是「下载 Windows 版 0.4.26」。桌面 1440 宽和手机 390 宽的截图上都是 Mac「版本 0.4.27 · 约 72 MB」、Windows「版本 0.4.26 · 约 123 MB」。
