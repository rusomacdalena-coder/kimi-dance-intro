# 稿纸格子对齐与镜头卡片遮挡

日期：2026-12-26

## 开工核对

- 文件 `PROGRESS.md` 说：`main` 在 `99df6df`（已合并 PR #17、PR #19）。
- 实况：`main` 在 `ec7c25e`（已合并 PR #20）。

## 原因

1. 稿纸格子原先靠背景线和 `letter-spacing: calc(var(--c) - var(--fs))` 对齐。字宽一旦不等于字号，或手机用了回退字体、改了字号，汉字和标点就会跨过竖线、压在横线上。高亮条也按同一套行高去画，所以会和格子错开。
2. 手机上 `.peek` 吸顶，背景还是半透明渐变，滚动后「镜头 002」卡片盖住「人物：沈曼，顾沉，助理」。

## 修法

- `src/pages/index.astro` 把剧本拆成 `.ch` 格子，场号 `1-1` 用 `.ch2` 占两格。
- `public/home/site.css` 用 CSS Grid 排格子，格子自己画边框；字在格子里居中。手机镜头卡片改为相对定位并清掉 `top: 104px`。
- `public/home/site.js` 和首页行内脚本按当前列数补空格，让每行铺满。
- PR #21 Codex 审查指出：人物筛选锁定 `minHeight` 后，网格默认 stretch 会把剩余台词行拉开。已给 `.sheet` 和 `.sheet p` 加上 `align-content: start`。

## 验证

- `npm run build` 成功。
- `npm test`：47 通过，0 失败。
- 无头 Chrome 打开构建后的首页：360 / 375 / 390 / 412 / 1440 宽度下，格子内字形无跨线，镜头卡片不与正文重叠，控制台 0 错误，横向溢出 0。回退字体 `WenQuanYi Micro Hei` 下同样无跨线。
- 截图：`/opt/cursor/artifacts/manuscript-360.png`、`manuscript-390.png`、`manuscript-390-scrolled-viewport.png`、`manuscript-1440.png`。
- 筛选「沈曼」后，390px / 360px / 1440px 下剩余台词行高恢复为单行或两行格子，行距回到 `--gap`。截图：`/opt/cursor/artifacts/manuscript-390-filter-shenman.png`、`manuscript-360-filter-shenman.png`、`manuscript-1440-filter-shenman.png`。

## 提交

- 功能提交：`f05e66537075baf6ee4fae81111142ad92b678e6`
- 筛选对齐提交：`000ad6fb4b0fbe70231ae8b1358bf3b1fd9c4601`

## 未做

- 未合并 `main`。
- Aikido 扫描因本环境未登录未能执行。
