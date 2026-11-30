---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/11/30
breadcrumbs: false
next: /2026-11/2026-11-30
description: "Anthropic 花数百万破坏性扫描纸书训练 Claude，法院文件坐实后引发合成数据路线争议。 从训练数据到评测分数再到本地超分模型，今天多条线索都在指向同一个问题：真实信号比合成替代更难取代。 开发者今天优先看第 1 和第 7 条，前者直接影响数据策略判断，后者值得对照自己当前的 AI 辅助…"
cascade:
  type: docs
---

## **今日摘要**

```
Anthropic 花数百万破坏性扫描纸书训练 Claude，法院文件坐实后引发合成数据路线争议。
从训练数据到评测分数再到本地超分模型，今天多条线索都在指向同一个问题：真实信号比合成替代更难取代。
开发者今天优先看第 1 和第 7 条，前者直接影响数据策略判断，后者值得对照自己当前的 AI 辅助调试习惯。
```

## **🔥 今日焦点 TOP 10**

### 1. Anthropic 花数百万买纸书销毁训练 Claude

**买书扫描即销毁。** 📄 36氪[报道 Project Panama 细节](https://www.36kr.com/p/4090382766553474)：Anthropic 从 **2024 年**春季拆脊裁页、逐页扫描，原件随后销毁。细节来自 2025 年 6 月 Bartz v. Anthropic 案法院文件。Epoch AI 研究员据此公开质疑 **OpenAI 低估人类数据**。合成数据能否替代真实人类写作，争论再度升温。

![Anthropic Project Panama 书籍仓库](https://img.36krcdn.com/hsossms/20261129/v2_e0cc00778590487fab1e045b779d9b3c@000000_oswg1272279oswg1080oswg810_img_000?x-oss-process=image/format,jpg/interlace,1 "Anthropic Project Panama 书籍仓库")

---

### 2. 业余天文学家借 Claude 找到矮行星候选体

**Claude 协助发现了矮行星候选体。** 📄 Joshua Wolk 在[个人博客记录完整分析过程](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate)，使用 **Claude** 处理天文数据后识别出此前未被记录的候选体。Scientific American 也跟进了这一发现。**不依赖专业机构算力**，普通爱好者借助 AI 完成了科学发现。


![业余天文学家借 Claude 找到矮行星候选体 · 原文封面](https://joshuawolk.com/_next/image?url=https%3A%2F%2Fh5wg5tjy3d6s6uco.public.blob.vercel-storage.com%2F00_slideshow_hero-7Y6IbTcG8Tt5Pi38wyjC6UvH8n7TJF.gif&w=1200&q=75 "业余天文学家借 Claude 找到矮行星候选体 · 原文封面")

---

### 3. 威利森：写代码变快后判断力更稀缺

**98% 的代码来自模型。** 💻 威利森在 [Lenny's Podcast 访谈整理](https://www.bestblogs.dev/en/video/26e71f333?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)中说，过去半年用 AI 追踪设备异响、平衡策略游戏。他的结论是：智能体加速实现后，**定义可验证目标**的判断力反而更稀缺。正在用 AI 写代码的开发者，可以问自己一次：自己在验证什么。


![威利森：写代码变快后判断力更稀缺 · 原文封面](https://www.bestblogs.dev/en/video/26e71f333/opengraph-image?1f5282cc6c19f66f "威利森：写代码变快后判断力更稀缺 · 原文封面")

---

### 4. Google 账号停用波及多项服务，当事人已解封

**一次停用可能波及所有绑定服务。** 用户 Noah 截图显示账号在 11 月 28 日停用，可申诉，[原帖未说明停用原因](https://twitter.com/complex_maths/status/2126864616538165581)。Noah 后续表示已解封，推测是**闲置账号激活试用触发了反欺诈信号**🔒，与其使用 Antigravity 无直接关联。这是当事人自述，Google 未**发布公开说明**。把 Gmail、Gemini、Drive 绑在同一账号的用户，值得确认一下账号的正常活跃状态。

---

### 5. Kandinsky ImageSR 2.0 本地超分实测效果可用

**开源超分模型本地跑出不错效果。** 📦 宝玉在[实测推文中记录了运行数据](https://x.com/dotey/status/2127178148689109172)：模型文件 **8.1 GB**，本地运行需约 **16 GB GPU 显存**，可将图片宽高放大至 2 倍或 4 倍。核心权重为 MIT 协议，H100 上 1K 放 4K 峰值显存约 9.35 GB、编译后约 4 秒完成。有高清化需求的本地开发者可在 Hugging Face 直接下载。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2126825350751719424/vid/avc1/1920x1080/Wad1Kwu0E4LWHx7H.mp4?tag=29"></video>

---

### 6. DeepSeek Harness 核心架构开源可替换组件

**开源架构让工具和模型都能替换。** 📦 AI 探索指南频道介绍，[DeepSeek Harness 把任务执行流程开源](https://t.me/aigc1024/27614)，将任务、文件和搜索工具组织成可分步运行的流程。与现成封闭智能体不同，**模型、工具、技能均可自行替换**。想自建任务流程的开发者可前往 B 站查看完整演示视频。

---

### 7. 修 bug 先理解系统，胜过盲目动手

**理解系统行为是独立排障的前提。** 💻 Joshua Barretto 在[这篇工程经验文章](https://blog.jsbarretto.com/post/understanding)中描述，接手旧代码后一位同事从内核日志联想到**五年前的动态链接器缺陷**，找出旧补丁后故障消失。文中指出，AI 能快速给答案，但能解释系统行为是另**一种能力**。团队应给后一种能力留出培养时间。

---

### 8. 百川智能联合超算中心落地山东医疗平台

**省级医疗 AI 平台接入循证底座模型。** 📌 量子位报道，[百川智能联合国家超算济南中心](https://www.qbitai.com/2026/11/513915.html)为覆盖山东全省各级医疗卫生机构的省级平台提供**核心循证底座模型**。报道未披露具体模型名称或技术细节。这是 AI 医疗在省级公共卫生基础设施层面落地的一个新案例。

---

### 9. GPT-6.1-sol 评分一周从 55 分升至 85 分

**一周涨了 30 分。** 📏 用户在 V2EX 发帖称，[highworth.ai 评测数据显示](https://highworth.ai/zh/models/gpt-6-1-sol) **GPT-6.1-sol** 评分升至 85 分，并猜测是 GPT-6.2 表现不佳形成对比效应。这是第三方评测平台数据，不代表 OpenAI 官方性能说明。正在选型的开发者可自行查看该页面核实当前数字。

---

### 10. 旧金山机场实时浏览器互动模型上线

**在浏览器里看飞机实时滑行。** [Tiny SFO](https://tinysfo.com/) 是一个可互动的旧金山国际机场模型页，**飞机位置来自 ADS-B 航迹数据**，同时整合了 OpenStreetMap、FAA 和塔台转录📡。Caltrain 位置基于 GTFS 时刻表估算，不是实时追踪。HN 上有开发者提到 AI 辅助帮助这类难以商业化的小作品得以完成。


![旧金山机场实时浏览器互动模型上线 · 原文封面](https://tinysfo.com/og-takeoff.jpg "旧金山机场实时浏览器互动模型上线 · 原文封面")

---

## **◉ 社媒精选**

### Gemini Notebook API 开放，可用代码批量管理笔记本

**谷歌开放了 Gemini Notebook API。** Gorden Sun 在[推文中介绍 API 和配套 MCP](https://x.com/Gorden_Sun/status/2127301459582829041)：此前向笔记本添加网页、视频或文档只能手动逐条操作，现在可通过 Python 或 JavaScript 代码对接，也可让 AI 助手直接接入🗂️。生成视频、播客、PPT 等功能仍需在 Notebook 网页内使用。官方开发者文档已在 [developers.google.com/notebook/docs](https://developers.google.com/notebook/docs) 公开，Gemini 订阅包含更多 Notebook 额度。

---
## **❓ 相关问题**

### Gemini Notebook API 开放了，订阅用户能多用哪些功能？

**Gemini 订阅用户可获得更多笔记本额度，支持生成视频、播客和 PPT。** 根据 Gorden Sun [推文中的说明](https://x.com/Gorden_Sun/status/2127301459582829041)，API 已开放 Python 和 JavaScript 对接，也支持 AI 助手直接接入；生成视频、播客、PPT 等功能需在 Notebook 网页内使用。如果你主要整理视频内容或构建本地知识库，Gemini Pro 或 Ultra 订阅是比较直接的入口。