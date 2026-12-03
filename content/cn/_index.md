---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/3
breadcrumbs: false
next: /2026-12/2026-12-03
description: "亚马逊开源1.1T参数的Ergo，OpenAI内部模型独立产出86页数学预印本，同日消息量密度罕见。 多个方向同时推进：模型权重开放、长上下文默认行为收紧、企业本地部署落地，行业在同步扩能与控制成本。 今天先核实Claude Code的auto-compact设置是否已默认切到400k，再决定是否…"
cascade:
  type: docs
---

## **今日摘要**

```
亚马逊开源1.1T参数的Ergo，OpenAI内部模型独立产出86页数学预印本，同日消息量密度罕见。
多个方向同时推进：模型权重开放、长上下文默认行为收紧、企业本地部署落地，行业在同步扩能与控制成本。
今天先核实Claude Code的auto-compact设置是否已默认切到400k，再决定是否试用Ergo权重。
```

## **🔥 今日焦点 TOP 10**

### 1. 亚马逊开源 Ergo：1.1T 参数代理模型

**亚马逊正式开放 Ergo 权重。** 📦 [亚马逊开源 Ergo：1.1T 参数代理模型](https://www.aboutamazon.com/amazon-ergo)介绍，Ergo 是 1.1 万亿总参数的稀疏 MoE 模型，每个 token 激活 **550 亿**参数，上下文窗口达 **100 万 token**。Bedrock 标准档报价为输入 1 美元、输出 3 美元（每百万 token），高速 Turbo 档仍在限量预览，价格未公布。定位软件工程和长流程代理任务的开发者，可以今天在 Hugging Face 下载权重试用。

![亚马逊 Ergo 开源模型基准成绩](https://pbs.twimg.com/media/HYfbsfHbsAEhmjn?format=jpg&name=orig "亚马逊 Ergo 开源模型基准成绩")

---

### 2. OpenAI 数学论文让学界认为 AI 跳出知识边界

**AI 首次独立构建了人类从未有过的数学框架。** 📐 36氪[OpenAI 数学论文让学界认为 AI 跳出知识边界](https://www.36kr.com/p/4094426831880965)称，斯坦福大学数学助理教授 Jared Duker Lichtman 公开表示，这篇题为《张量渐近谱中的欧氏几何》的 86 页预印本，来自 OpenAI 未公开**发布的内部模型**，每项成果仅消耗约 **3 小时** Pro 级算力。论文据称一口气解决了 6 篇经典难题，学界正在形成"AI 跳出人类数学凸包"的共识。这是媒体转述的学界反应，论文本身仍是预印本，尚未经过正式同行评审。

![OpenAI 数学论文页面截图](https://img.36krcdn.com/hsossms/20261202/v2_2d024f75836f4c16ac24d21080263b0d@5091053_oswg387046oswg1080oswg1262_img_000?x-oss-process=image/format,jpg/interlace,1 "OpenAI 数学预印本相关说明截图")

---

### 3. Google 发布 Gemini 4 Live 原生音频模型

**Gemini 4 Live 带来更快速、更自然的多语言实时对话🎙️。** Google AI [Google 发布 Gemini 4 Live 原生音频模型](https://x.com/GoogleAI/status/2128176360392663172)宣布推出 Gemini 4 Live 和 Gemini 4 Live Translate 两款原生音频模型，**支持实时音视觉体验**，能看到用户周围环境并实时响应。具体的速度指标、定价和开放范围在原文中尚未列出。需要多语言实时对话能力的开发者，可以关注 Google AI 频道的后续**发布信息**。

---

### 4. ChatGPT Dots 功能向 Plus 用户和欧盟开放

**Dots 正在向全球 Plus 用户推送🔔。** Sam Altman [在推文中宣布](https://x.com/sama/status/2128248766792618217)，**Dots** 功能已面向 Plus、Pro、Business 和 Enterprise 订阅用户开放，**覆盖欧盟**、英国、冰岛、挪威、瑞士和列支敦士登。同时推出了 ChatGPT 应用的界面重新设计。推文附有[OpenAI 官方公告链接](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)，功能正在滚动推送，部分用户可能需要等待。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2128136818952699905/vid/avc1/1920x1080/P7eR4iW0biLMf9lq.mp4?tag=29"></video>

---

### 5. vLLM 为 Ergo 1.1T 实现 Day-0 部署支持

**vLLM 在 Ergo 发布当天就可以跑了⚙️。** **vLLM** 官方[vLLM 为 Ergo 1.1T 实现 Day-0 部署支持](https://www.bestblogs.dev/en/status/2127847623948439921?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)，已在 NVIDIA GB300、GB200、B300 和 H200 上验证部署，GB300 配合 DSpark 实测达到每用户 **301.9 token/秒**（batch size=1）。同时纳入 Day-0 LoRA 强化学习支持。这一速度是特定硬件档位的测量结果，普通机器以相同速度运行需要对应算力。

---

### 6. 腾讯全面转向混元 Hy4，外部模型额度砍至 10%

**腾讯内部大模型切换已落地执行。** 📌 AIBase [腾讯全面转向混元 Hy4，外部模型额度砍至 10%](https://www.aibase.com/zh/news/32666)，腾讯全公司推广自研混元 **Hy4**，外部大模型使用额度从原有水平压缩至 **10%**。内部真实办公场景将作为模型迭代的测试场。这一决策对混元竞争力是实战检验，同时对腾讯员工的工具选择形成约束。

---

### 7. Claude Code 默认上下文压缩上限降为 400k

**Claude Code 长会话默认行为悄悄变了🔒。** 宝玉[在推文中指出](https://x.com/dotey/status/2127946475652968733)，**Claude** Code 多数 1M 模型的自动压缩（auto-compact）上限已从 1M 调整为 **400k**，正在滚动推送。要维持完整 1M 窗口，需要手动运行 `/autocompact 1m` 或在 `/config` 中设置。长会话重度用户今天应确认自己的配置是否需要调整。

---

### 8. AWS re:Invent 宣布 Claude 支持客户数据中心部署

**企业现在可以把 Claude 跑在自己的数据中心里。** 📄 LINUX DO 社区[帖子](https://linux.do/t/topic/3290184)整理了 **AWS** re:Invent 大会上 AWS 与 Anthropic 的联合公告：企业可在自有数据中心运行 Claude，而非只能调用 Anthropic 云服务。具体部署要求和可用模型版本，该帖子未列出官方技术文档，读者需查看 AWS 官方公告获取完整细节。有**本地化合规需求**的企业用户，这是值得跟进的方向。

---

### 9. Mastodon 创始人卸任后公开列出反对 LLM 的理由

**Eugen Rochko 把对 LLM 的反对意见整理成了一份公开清单📄。** 他在[个人博客](https://eugenrochko.com/robots)上从伦理、个人和社会三个层面列出具体理由，包括未经同意的商业训练、能耗、信息质量稀释，以及年轻人在建立判断力之前过度依赖合成答案。这些是作者的价值判断和风险描述，文章没有测量不同使用场景下实际风险的大小。这份清单是 AI 工具普及争议中难得有条理的批评视角。


![Mastodon 创始人卸任后公开列出反对 LLM 的理由 · 原文配图](https://eugenrochko.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2F000068080007.32e9e2f3cuk27.jpg&w=640&q=90 "Mastodon 创始人卸任后公开列出反对 LLM 的理由 · 原文配图")

---

### 10. GPT 6.2 Astra 更新后用户普遍反映过度防御

**新版本变保守了，不少用户在抱怨。** 💬 V2EX 帖子[记录了用户反馈](https://www.v2ex.com/t/1261448#reply1)，**GPT** 6.2 Astra **发布后防御性明显增强**，连带 6.0 Astra 也出现同样问题，审美风格也受到质疑。这是用户的主观体验汇总，不代表 OpenAI 的官方说明；OpenAI 是否收到反馈以及有无版本回滚计划，帖子中没有权威答案。重度依赖 Astra 完成创作任务的用户，可以关注 OpenAI 官方渠道的后续响应。

---

## **⌘ 开源 TOP 项目**

### mvanhorn/last30days-skill：跨 15+ 平台的 AI 社交搜索智能体

**一个技能文件让 AI 能同时检索十几个社交平台的实时内容🔍。** [mvanhorn/last30days-skill 的核心代码已公开](https://github.com/mvanhorn/last30days-skill)，支持跨 Reddit、X、YouTube、TikTok、HN、Polymarket 等 15 个以上来源研究任意话题。今日 GitHub 日榜新增 **693 颗** Stars，累计 **79,587 颗**。适合需要聚合多平台舆情、做竞品调研或话题追踪的开发者试用。


![mvanhorn/last30days-skill：跨 15+ 平台的 AI 社交搜索智能 · ](https://raw.githubusercontent.com/mvanhorn/last30days-skill/main/media/pr-assets/last30days-ad.gif "mvanhorn/last30days-skill：跨 15+ 平台的 AI 社交搜索智能 · ")

---
## **◉ 社媒精选**

### 字幕翻译工具普遍存在时间轴错位，目前无完美解法

**开源字幕翻译的时间轴问题是行业共性，而非某个工具的 bug。** 📝 向阳乔木[在推文中](https://x.com/vista8/status/2128152131916255572)分享了用 Fable 5.2 做了 40 多分钟调研后得出的结论：所有开源工具都在用 LLM 重新断句再套回时间戳，翻译质量不错，但时间轴错位、重叠、串行的问题目前没有特别完美的解法。他点评了 VideoCaptioner（&lt;br&gt; 插入式分句比 JSON 重写快 3 倍，但反思翻译 token 暴涨）和 VideoLingo（精确子串匹配，匹配失败直接报错）两款工具的具体取舍。正在开发字幕相关功能的开发者，这份调研可以直接参考。

---

## **😄 AI趣闻**

### 停顿五分钟，账单悄悄重置了一次

有人拿真实 API 账单算了一笔：编程代理每轮都要把越来越长的对话前缀重新发给模型，缓存没过期就按读取价收，过期了就得全价重写📊。[对比 10 月底至 11 月的实际调用数据](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)显示，5 到 30 分钟的停顿期间，**Claude** 的重写成本占账单 **15.2%**，**GPT** 只占 **0.8%**，差距主要来自两家默认缓存时长不同。起身倒杯水回来，可能已经替自己续费了一次。

![停顿五分钟，账单悄悄重置了一次 · 原文配图](https://www.requesty.ai/blog/claude-5-minute-prompt-cache/01-cache-survival.webp "停顿五分钟，账单悄悄重置了一次 · 原文配图")

## **❓ 相关问题**

### Claude 用来接进自己的工具，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)；能否用，要看自己的账号界面。要用 API 接入，可对照[爱窝啦·AI账号店的 Claude/Gemini/Codex 三合一](https://www.aivora.cn/products/claude-gemini-codex-relay-credit-packages)的模型列表；中转不是官网会员。