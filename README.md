# 积米律动 KimiDance

[![下载客户端](https://img.shields.io/badge/%E4%B8%8B%E8%BD%BD%E5%AE%A2%E6%88%B7%E7%AB%AF-111111?style=for-the-badge&labelColor=F9F8F5)](https://kimidance.com/download/)

> 积米律动（Kimidance）是一款 AI 拉片工具：输入一部短剧或长视频，自动输出文学剧本、叙事节奏分析和分镜速查表；台词不经 AI 改写。

官网：**[kimidance.com](https://kimidance.com)** ｜ 内测申请：发邮件到 oliverzhu929598@gmail.com（主题「内测申请」）

## 它能做什么

| 输入 | 输出 |
|------|------|
| 一部视频（mp4/mov/mkv/avi，≤ 2 GB） | **文学剧本** — 按行业通用剧本模板输出（场头 + △ 动作行 + 角色台词 + OS/VO 标记），台词按原音原样保留、不经 AI 改写；语音识别的错字可能存在，投稿前请人工核对 |
| | **叙事节奏分析** — 钩子 / 冲突点 / 高潮 / 情绪曲线 |
| | **分镜速查表** — 每个镜头一行（景别 / 运镜 / 角色 / 台词 / 情绪 / 叙事功能），CSV 直接进 Excel |

## 核心红线：台词不经 AI 改写

台词按原音原样保留、不经 AI 改写；语音识别的错字可能存在，投稿前请人工核对。

## 示例输出

- [崇祯元年·拉片样本](samples/崇祯元年_拉片样本.md)
- [叙事节奏分析样本](samples/analysis.md)
- [分镜速查表样本](samples/breakdown_sample.csv)

## 什么是 AI 拉片？

概念科普（拉片 / AI 拉片 / agent 拉片 的定义与 FAQ）：[kimidance.com/what-is-ai-lapian](https://kimidance.com/what-is-ai-lapian/)

## 架构


**Pipeline**：Python 3.12 + Whisper ASR + PySceneDetect + 多模态大模型标注 + LLM 成稿
**形态**：macOS 桌面应用（本地运行，视频不离开你的电脑）

## 当前状态

- ✅ 核心流水线：转录 → 切镜标注 → 角色识别 → 成稿 全流程稳定运行
- ✅ macOS 桌面安装包内测发放中

## 本仓库

本仓库包含 kimidance.com 官网源码（Astro）与公开介绍文档。

```bash
npm install
npm run dev        # 本地开发
npm run cases      # 从 SEO｜GEO/P1-案例库素材投放区 生成案例库数据与 .md 镜像
npm run build      # 构建到 docs/（GitHub Pages 部署目录）
npm run indexnow   # 部署后向 IndexNow（Bing/博查）推送收录
```

### 案例库生成

把每部剧的拉片产出放进 `~/Documents/SEO｜GEO/P1-案例库素材投放区/剧名/`，优先包含：

- `analysis.md`
- `breakdown.csv`
- `xxx+拉片.md`

然后执行：

```bash
npm run cases
npm run build
```

脚本会生成 `/cases/` 案例库数据、每部剧的 `/cases/{slug}/` 页面数据，以及 agent 友好的 `/cases/{slug}.md` Markdown 镜像。公开内容只保留叙事结构、节奏统计、情绪/切镜数据和分镜摘要，不发布完整剧本正文。

## 联系方式

- 邮箱：oliverzhu929598@gmail.com
- 内测申请：发邮件到 oliverzhu929598@gmail.com（主题「内测申请」）
