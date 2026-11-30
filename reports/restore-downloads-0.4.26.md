# 恢复官网 0.4.26 安装包下载

2026-11-30。未合并，未发版。用户还没在 https://kimidance.com/download/ 拿到这一版。

## 验收

1. 首页 https://kimidance.com/ 的导航「下载」仍指向 `/download/`。`src/pages/index.astro` 继续渲染 `LandingPage`。本地预览 http://127.0.0.1:4321/ 点导航「下载」后，地址变成 http://127.0.0.1:4321/download/ 。
2. 下载页不再有「客户端下载暂时关闭，服务正在修复，请稍后再试。」
3. 下载页两个按钮回到暂停前的 `btn-primary` 标记：
   - 「下载 macOS 版 0.4.26」→ `https://api.kimidance.com/downloads/Kimidance-0.4.26-macOS.dmg`
   - 「下载 Windows 版 0.4.26」→ `https://api.kimidance.com/downloads/Kimidance-Windows-Setup-0.4.26-r1-x64.exe`
4. 「积米律动目前处于公测期，采用邀请码注册。」仍在。
5. 「Windows 已保护你的电脑」「更多信息」「仍要运行」和未签名说明仍在。
6. `src/pages/invite.astro` 不再说客户端下载关闭。「下载客户端」指向 `/download/`。邀请码复制和注册步骤还在。
7. 校验命令里的文件名和 SHA-256 是上面两个锁定值。Mac 显示「约 72 MB」，Windows 显示「约 123 MB」。`softwareVersion` 是 `0.4.26 (macOS) / 0.4.26 (Windows)`。最后更新于 2026-11-30。

## 现核

2026-11-30 `curl -sI`：

- Mac `Content-Length: 75937829`，HTTP 200
- Windows `Content-Length: 129015996`，HTTP 200

`npm test`：10 条通过（2026-11-30，`node --test tests/*.test.mjs`）。

本地 Chrome 无头打开 http://127.0.0.1:4321/download/ ：桌面 1440 宽和手机 390 宽都能看到两张 0.4.26 卡片和两个白按钮。邀请页 `?code=TEST123` 显示邀请码，点「下载客户端」进入下载页。

首页没有重新放回「下载客户端 · Mac / Windows」大按钮，也没有手机底部固定栏。入口是导航和页脚的「下载」。
