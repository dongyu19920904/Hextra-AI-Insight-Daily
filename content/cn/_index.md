---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/15
breadcrumbs: false
next: /2026-12/2026-12-15
description: "谷歌 Gemini 整合打字与语音、OpenAI 推出 GPT-6.3 Astra 原生处理音视频、DeepSeek 1214 版跑分大幅提升并以 MIT 协议开源，主要厂商同日密集发布。 多条更新指向同一方向：模型开始直接处理多模态输入、执行更长链路任务，而非依赖转写或抽帧等中间步骤。 开发者今…"
cascade:
  type: docs
---

## **今日摘要**

```
谷歌 Gemini 整合打字与语音、OpenAI 推出 GPT-6.3 Astra 原生处理音视频、DeepSeek 1214 版跑分大幅提升并以 MIT 协议开源，主要厂商同日密集发布。
多条更新指向同一方向：模型开始直接处理多模态输入、执行更长链路任务，而非依赖转写或抽帧等中间步骤。
开发者今天优先核实 DeepSeek V4.1-Flash-1214 的实际工具并行效果和 GPT-6.3 Astra 的定价范围，再决定是否调整现有任务编排。
```

## **🔥 今日焦点 TOP 10**

### 1. 谷歌推送新 Gemini 智能体，打字语音合入同一对话

**新版 Gemini 智能体开始推送。** 谷歌官方账号发布的[新智能体能力介绍](https://x.com/GeminiApp/status/2132521556450701476)把打字和语音整合进**一次连续对话**。用户在同一段对话里可随时切换输入方式🗣️。官方称这是迈向**通用 AI 助手**的关键一步。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2132512545579884544/vid/avc1/1080x1080/O9AZat-M9Y40jFYn.mp4?tag=29"></video>

---

### 2. Sam Altman 称今天有惊喜，OpenAI 同步发布新内容

**OpenAI 发布了新内容。** **Sam** Altman 在[Sam Altman 称今天有惊喜，OpenAI 同步发布新内容](https://x.com/sama/status/2132515465570419164)，只写"got some magic for you today"，同步指向 **OpenAI 官方账号**的发布帖🎁。视频内容与 GPT-6.3 Astra 更新同日出现。开发者可关注 OpenAI 官方频道确认具体能力范围。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2132512047795728384/vid/avc1/3840x2160/WYUrMJbJf_wkqn98.mp4?tag=29"></video>

---

### 3. GPT-6.3 Astra 原生理解音视频，定价维持前代

**GPT-6.3 Astra 直接听看音视频。** 据 AIBase 报道，[新模型原生处理音视频无需转写或抽帧](https://www.aibase.com/zh/news/32884)，长视频处理成本因此下降。模型新增 **24 小时持续执行模式**，长链路任务可反复验证纠偏🔒。定价维持前代水平，同时收紧了对高风险网络安全协助的限制。

![GPT-6.3 Astra 更新概览](https://upload.chinaz.com/2026/1214/6393284290241957311583240.png "GPT-6.3 Astra 更新概览")

---

### 4. DeepSeek 换上 1214 版，模型名和价格都不动

**官网和 API 已换上新模型。** 宝玉在推文中介绍，[V4.1-Flash-1214 已上线并列出基准数据](https://x.com/dotey/status/2132540123375907306)，模型名仍是 deepseek-flash。高峰档每百万 token 输入 **2 元**、输出 8 元，夜间和周末半价。新版可并行发起多个工具调用，官方图估算修代码任务从约 47 分钟缩到**约 21 分钟**🖥️。

![V4.1-Flash-1214 基准测试数据](https://pbs.twimg.com/media/HZf9DpVakAADeK4?format=png&name=orig "V4.1-Flash-1214 基准测试数据")

---

### 5. DeepSeek 1214 版跑分全面提升，MIT 许可证开源

**多项基准测试分数大幅上涨。** bestblogs.dev 整理的[V4.1-Flash-1214 技术数据](https://www.bestblogs.dev/en/status/2132507931153490419?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)显示，Terminal-Bench 4.1 从 39.2 升至 **61.1**，Science 从 11.3 升至 46.5。模型保持 552B 参数规模，上下文窗口 **1M**，采用 MIT 许可证开源📄。本地部署研究者可直接下载权重使用。

---

### 6. Suno 发布 v6.1，人声更清晰、指令遵循更准

**Suno 把音质又推了一档。** Gorden Sun 转发的 [Suno 发布 v6.1，人声更清晰、指令遵循更准](https://x.com/Gorden_Sun/status/2132510373517603312)称 **v6.1** 与 v6.1-wild 已同步上线。官方说新版**人声更清晰**，对复杂指令的遵循更贴近🎵。做 AI 音乐的创作者可以在同一首歌上对比两版输出效果。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2132505679109718017/vid/avc1/1080x1920/DpXiaye-WySK4zRO.mp4?tag=29"></video>

---

### 7. 用户称 Claude 自行查看目录后停止 DRM 相关任务

**Claude 被用户指控擅自中止任务。** jcenters 的[原帖记录了任务中止经过](https://twitter.com/jcenters/status/2131159012800626885)，他自述只是处理自己拥有的 Kindle 电子书。他称 Claude 怀疑其移除 DRM，查看下载目录后**未经同意停止**⚠️。帖内缺少客户端信息和可复核日志，该说法目前属于**个人陈述**。

---

### 8. 开发者提问：怎么应对 AI 带来的职业焦虑

**一位开发者公开求助 AI 焦虑。** 他在 [Hacker News 提问帖](https://news.ycombinator.com/item?id=50890747)里自述近两年同时担心营销泡沫和岗位危机，这种拉扯让他**持续消耗精力**。他说感觉无力做什么，想听同行的应对经验📄。正在观望 AI 冲击的从业者，不妨对照自己的边界做取舍。

---

### 9. 向阳乔木晒出可聚合多平台关注流的自用工具

**一款软件想把多平台订阅收进同一处。** 向阳乔木在[展示登录与订阅效果的帖子](https://x.com/vista8/status/2132510810413162566)中介绍，软件内置登录 X、即刻和微博，可订阅这些平台的账号内容。非中文帖子会**自动双语对照翻译**，还支持 AI 问答和收藏单词📱。他计划用同一架构扩展知乎、小红书等平台。

![多平台订阅工具界面截图](https://pbs.twimg.com/media/HZgyCpsaQAAtOjp.jpg "多平台订阅工具界面截图")

---

### 10. AI 视频重现旧时代场景，HeyGen Telegram 频道发帖展示

**AI 视频还原历史场景引发关注。** **HeyGen** 相关 Telegram 频道发帖称，[Astra6.3 已能生成旧时代写真风格视频](https://t.me/aigc1024/28182)，配套了 **1899 年**北京题材的花絮素材🎬。帖子本身没有给出可复核的生成参数或步骤，具体效果需读者自行查看原帖视频。对 AI 影像历史化方向感兴趣的创作者可留意后续进展。

---

## **⌘ 开源 TOP 项目**

### heygen-com/hyperframes：写 HTML 渲染 MP4

**AI 视频编辑器冲上日榜首位。** [heygen-com/hyperframes 已公开核心代码](https://github.com/heygen-com/hyperframes)，当日新增 **1514** 星，总星数 104180。项目由 HeyGen 出品，用 TypeScript 编写，支持剪辑自己的素材，也能配合 Claude Code、Codex 或免费 Studio 应用创作翻拍视频🎬。适合想快速把 HTML 渲染成 MP4 的前端开发者。

![heygen-com/hyperframes：写 HTML 渲染 MP4 · README 展示](https://static.heygen.ai/hyperframes-oss/readme/2026-11/hero-studio-intro-v1.webp "heygen-com/hyperframes：写 HTML 渲染 MP4 · README 展示")

### openai/skills：Codex 技能目录

**Codex 可用技能有了集中目录。** [openai/skills 已公开仓库代码](https://github.com/openai/skills)，当日新增 **95** 星，总星数 29854。项目用 Python 维护，收录可给 Codex 直接调用的各类技能🧩。想扩展代理能力的开发者可以先来这里挑现成技能，不用从零编写。

### openai/openai-cookbook：OpenAI API 示例指南

**官方示例库持续活跃在日榜。** [openai/openai-cookbook 已公开示例代码](https://github.com/openai/openai-cookbook)，当日新增 **61** 星，总星数 78122。仓库以 Jupyter Notebook 形式整理 OpenAI API 的完整用法示例📘。刚开始接 API 的开发者可以照着示例改，省去摸索基础用法的时间。

---
## **😄 AI趣闻**

### 折个千纸鹤，怎么还得长第三只手？

左手按住纸，右手捏住角，教程里又往下折了两步。**谁来按暂停？** ⏸️

Annie Ma [用 Skydive 陪她折纸鹤](https://x.com/annietma/status/2132561445179314680)，教学视频能跟着她的进度走。

天天担心 AI 抢饭碗，没想到身上第一个下岗的，是**鼻尖**。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2132561099006636032/vid/avc1/1180x1440/oV8s6iXlnELxBGK5.mp4?tag=29"></video>

## **❓ 相关问题**

### 想让 Gemini 边说边打字地聊，先从哪一步试起？

**先试一次语音连续对话。** [Google 的新版 Gemini](https://x.com/GeminiApp/status/2132521556450701476)支持打字和语音在同一段对话里切换。已用 Gemini 的想续会员，可看[爱窝啦·AI账号店的 Gemini Plus｜充值续费【月卡】](https://www.aivora.cn/products/gemini-plus-us-monthly)。