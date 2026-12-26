# 首页 v4 落入仓库

日期：2026-12-26  
分支：`cursor/homepage-v4-bb8f`  
提交：`1c1c40f859a6028ebb5d97e627414eb75ee55302`  
基线：`main` `b49c19a`（PR #16 已合并）

## 改动概要

- 把 Oliver 定稿的首页 v4 写入 `src/pages/index.astro`，样式和交互分别落到 `public/home/site.css`、`public/home/site.js`。
- 图片、胶片、演示视频继续用仓库现有 `/home/` 静态资源，没有把 6 MB 内联 base64 写进首页。
- 下载按钮、版本号、文件大小从 `src/lib/downloads.mjs` 读取：macOS 0.4.27、Windows 0.4.26，地址仍是 `https://api.kimidance.com/downloads/`。
- 页脚邮箱保持 `oliver@kimidance.com`。
- 下载区积米鲨 SVG 继续用与当前 `mark.js` 一致的生产路径。
- 思源宋体 `title.woff2` / `script.woff2` 已按 v4 文案重裁。核对脚本：`scripts/check-home-fonts.py`。重裁后缺字：无。

## 构建与测试

- `npm run build`：退出码 0，16 个页面。
- `npm test`：45 通过，0 失败。
- 本地预览 `http://127.0.0.1:4321/`：桌面 1440 与手机 390 已看过首屏、样例双标签、价格区悬浮二维码展开/收起、常见问题、页脚。控制台无 error，静态资源无 404。首页无「待确认」，无所列禁用词。

## 字体核查

- 开工时旧子集不够覆盖 v4 标题和文学剧本。
- 已下载 Source Han Serif SC 2.003（SIL OFL），SemiBold 用于标题，Regular 用于稿纸剧本，再用 `pyftsubset` 输出 woff2。
- `python3 scripts/check-home-fonts.py`：`title missing: (none)`，`script missing: (none)`。

## 上线前待替换资产

1. 样例区左侧剧照、以及三步演示拖入框小图：当前仍是便利店/雨夜画面。后续按会议室商战、宗门大殿替换。AI 图继续保留「AI 生成」。
2. 三步流程右侧演示视频：2026-12-26 已换成 5 积分/分钟版本。`demo.mp4` SHA-256 `e71a80b14828f38265d63088f90b4c61ecc1bc9c02514f8340b7ebf3f44f7326`，`demo.webp` SHA-256 `a6d4a694779695e334bbf0ada90482313bc57e38ce4d8738e43e8a6ce61d6cbe`。

## PR #17 审查修复

- 「复制下载链接」重新复制 `https://kimidance.com/download/`。
- 下载按钮按 `data-os` 切换：手机和 iPad 显示复制 / 「下载桌面端」，Mac / Windows 即使窗口窄于 680px 仍显示安装包按钮。
- 样例三列布局改回在 `1208px` 以下先把人物筛选收到稿纸上方。
- 客服挂件从宽屏折起后再缩到 680px 以下时，清掉 `folded`，手机端可以重新打开二维码。

## 合并与线上核验

- 2026-12-26：PR #17 已由 `rusomacdalena-coder` 合并。merge commit `558938924fbe5ee12502ce91e5bf3fe69d72f365`。
- 2026-12-26 12:32 UTC：https://kimidance.com/ 已出现 v4 标题「把任何片子」和价格「¥59」。演示视频与封面哈希与拍板值一致。

## 已知保留

- 内页导航仍是「样例 / 案例 / 常见问题」，首页导航按定稿为「导出效果 / 价格 / 拆过的片子 / 常见问题」。`/#sample` 仍可用。
- 下载页、案例库、「什么是拉片」、`CNAME`、GitHub Pages 的 `docs/` 发布方式未改流程。
