---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/11/30
breadcrumbs: false
next: /2026-11/2026-11-30
description: "ChatGPT 周活破 12 亿，Anthropic 花数百万美元购入实体书销毁后扫描用于训练。 高质量数据与工程判断力正在成为稀缺资源，开源工具链和智能体框架都在争夺这两件事。 今天优先看 Anthropic 训练数据风波和 DeepSeek Harness 架构，再决定自建智能体流程是否值得现…"
cascade:
  type: docs
---

## **今日摘要**

```
ChatGPT 周活破 12 亿，Anthropic 花数百万美元购入实体书销毁后扫描用于训练。
高质量数据与工程判断力正在成为稀缺资源，开源工具链和智能体框架都在争夺这两件事。
今天优先看 Anthropic 训练数据风波和 DeepSeek Harness 架构，再决定自建智能体流程是否值得现在动手。
```

## **🔥 今日焦点 TOP 10**

### 1. ChatGPT 四周年：每周活跃用户破 12 亿

**周活已超 12 亿。** ⚙️ [AIBase 四周年回顾](https://www.aibase.com/zh/news/32610)显示，ChatGPT 于 2022 年 11 月 30 日**免费开放**。推理、多模态与任务自动化功能逐层叠加，Work 版支持**定时任务**，可自动生成可编辑 PPT。模型幻觉与执行可靠性仍是规模化落地的主要观察点。


![ChatGPT 四周年：每周活跃用户破 12 亿 · 原文配图](https://pic.chinaz.com/picmap/202507310906281467_0.jpg "ChatGPT 四周年：每周活跃用户破 12 亿 · 原文配图")

---

### 2. Anthropic 买纸书销毁原件喂 Claude

**数百万美元购入实体书做训练数据。** 📄 细节来自 [Bartz v. Anthropic 案法院文件](https://www.36kr.com/p/4090382766553474)，于 2025 年 6 月 23 日披露。内部代号 **Project Panama**，从 2024 年春季已启动，拆书脊扫描后原件销毁。Epoch AI 研究员据此公开质疑 OpenAI 低估**高质量人类数据**的价值。

![Anthropic E2 书籍仓库照片](https://img.36krcdn.com/hsossms/20261129/v2_e0cc00778590487fab1e045b779d9b3c@000000_oswg1272279oswg1080oswg810_img_000?x-oss-process=image/format,jpg/interlace,1 "Anthropic E2 书籍仓库照片")

---

### 3. 开源图片放大模型 Kandinsky ImageSR 2.0 本地可跑

**4K 放大效果得到本地实测确认。** 📦 宝玉在[开源图片放大模型 Kandinsky ImageSR 2.0 本地可跑](https://x.com/dotey/status/2127178148689109172)中说明，可将 1024×1024 放大至 **4096×4096**，不需要写提示词，核心权重 MIT 协议，Hugging Face 可直接下载。模型文件约 **8.1 GB**，建议准备 16 GB 显存。原本高度模糊的文字或五官，AI 推断出的细节仍会有偏移。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2126825350751719424/vid/avc1/1920x1080/Wad1Kwu0E4LWHx7H.mp4?tag=29"></video>

---

### 4. Google 账号停用波及全部关联服务

**一次停用可冻结账号下所有 Google 服务。** 💬 用户 Noah 晒出的截图显示账号于 **11 月 28 日**被停用，可申诉但未说明原因，讨论见[当时的推文和 HN 帖子](https://twitter.com/complex_maths/status/2126864616538165581)。Noah 后续表示已解封，推测是闲置后激活试用触发了**反欺诈信号**，这是当事人自述，非 Google 官方结论。重度依赖 Gemini 或 Workspace 的用户可检视备用访问方式。

---

### 5. DeepSeek Harness 把 AI 从回答变成执行

**开源架构让工具、模型和技能都可替换🔧。** 该框架将任务、文件和搜索工具组织起来，让多步骤任务连续跑完。[B 站讲解视频](https://www.bilibili.com/video/BV1Co1SzjEf2/?share_source=copy_web&vd_source=cf20290d1e3a8df70641b6be40657e3f)**约 3 分钟**演示核心概念。与现成智能体最大的区别是**核心架构开源**。想自定义智能体流程的开发者可以从这里入手。

---

### 6. 西蒙·威利森：判断力比代码量更值钱

**98% 的代码来自模型，工程判断反而更关键。** 💻 据 [Lenny's Podcast 访谈整理](https://www.bestblogs.dev/en/video/26e71f333?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)，他过去半年代码产出几乎全由模型生成。智能体可并行推进多个项目，但验证目标能否实现仍需人来做。门槛**降低后竞争者同样变多**，**分发和留存**的重要性随之上升。


![西蒙·威利森：判断力比代码量更值钱 · 原文封面](https://www.bestblogs.dev/en/video/26e71f333/opengraph-image?1f5282cc6c19f66f "西蒙·威利森：判断力比代码量更值钱 · 原文封面")

---

### 7. 百川智能与国家超算济南中心共建山东省医疗 AI 平台

**省级医疗 AI 公共服务平台上线核心循证底座模型。** 📌 据[百川智能与国家超算济南中心共建山东省医疗 AI 平台](https://www.qbitai.com/2026/11/513915.html)，平台覆盖山东**全省各级**医疗卫生机构。素材仅说明底座模型已就位，具体功能范围和接入条件尚未披露。这是国内大模型厂商深入省级医疗基础设施的一个落地案例。

---

### 8. GPT-6.1 sol 基准分一周从 55 升至 85

**基准测试分数一周内大幅回升。** 🧪 一位 V2EX 用户引用 [highworth.ai 模型评测数据](https://highworth.ai/zh/models/gpt-6-1-sol)，显示 **GPT-6.1** **sol** 得分从 55 分升至 85 分。这是第三方评测平台数据，非 OpenAI 官方公告，具体原因和版本变动未有官方说明。关注推理模型选型的开发者可以持续观察后续数据。

---

### 9. 修系统先问为什么，Barretto 谈排障思维

**看懂系统行为和快速给答案是两种能力。** 💻 Joshua Barretto 在[这篇文章](https://blog.jsbarretto.com/post/understanding)中记录了接手文档稀少旧代码的经历，最终靠资深同事从内核日志联想到**五年前的动态链接器缺陷**才**找到根因**。文章指出，AI 让浅层产出变容易，团队更应给追问原因的能力留出培养时间。适合带新人的技术 Lead 读。

---

### 10. Tiny SFO：浏览器里的旧金山机场实时模型

**网页端可实时查看 SFO 航班动态🛬。** [Tiny SFO](https://tinysfo.com/) 整合 adsb.fi 航迹数据与 OpenStreetMap，可看飞机滑行、起降，并查机型和**塔台转录**。Caltrain 位置基于 GTFS 时刻表推算，不是实时追踪，场景是模型化呈现。HN 评论区有开发者提到，AI 让这类难以商业化的小工具也能被做出来。


![Tiny SFO：浏览器里的旧金山机场实时模型 · 原文封面](https://tinysfo.com/og-takeoff.jpg "Tiny SFO：浏览器里的旧金山机场实时模型 · 原文封面")

---

## **◉ 社媒精选**

### 谷歌开放 Notebook API，本地知识库可直接打通

**Gemini Notebook 现在可以用代码或 AI 助手批量管理了🔗。** 开发者 Gorden Sun 在[推文中介绍](https://x.com/Gorden_Sun/status/2127301459582829041)，谷歌开放了 Gemini Notebook API 和配套 MCP，支持 Python 或 JavaScript 对接，也可直接接入 AI 助手。本地知识库和 Notebook 由此打通，但笔记问答、生成视频或播客等功能仍需在 Notebook 网页内使用。[官方文档](https://developers.google.com/notebook/docs)已公开，Gemini 订阅套餐内含更多 Notebook 额度。

---
## **❓ 相关问题**

**Gemini Notebook API 开放了，没有订阅的用户怎么入手？**

谷歌已开放 Gemini Notebook API 和配套 MCP，支持 Python 或 JavaScript 对接，本地知识库可通过代码或 AI 助手批量写入笔记本，省去逐条手动上传的麻烦。生成视频、播客和 PPT 等功能仍需在 Notebook 网页使用，[官方文档](https://developers.google.com/notebook/docs)里有完整接入说明。