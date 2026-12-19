---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/19
breadcrumbs: false
next: /2026-12/2026-12-19
description: "Anthropic 公开数百条生物学猜想目录，资助最高一亿美元，入选先得12万美元现金。 从 Gemini Helium 省token到 Mistral 开放权重，厂商都在压低智能体的调用与部署门槛。 今天先看猜想目录与开放权重两栏，Grok 1.7T 参数只是传闻，别当排期事实。"
cascade:
  type: docs
---

## **今日摘要**

```
Anthropic 公开数百条生物学猜想目录，资助最高一亿美元，入选先得12万美元现金。
从 Gemini Helium 省token到 Mistral 开放权重，厂商都在压低智能体的调用与部署门槛。
今天先看猜想目录与开放权重两栏，Grok 1.7T 参数只是传闻，别当排期事实。
```

## **🔥 今日焦点 TOP 10**

### 1. Anthropic 公开数百条生物学猜想目录

**猜想目录放出来了。**🧬 [Anthropic 的猜想目录页](https://www.anthropic.com/conjectures) 收录了数百条待验证条目。官方说明称，多组 Claude 智能体用两个月分析公开基因组数据后筛出它们。每条猜想附有证据，独立检验仍需研究人员动手。资助总额最高 **1 亿美元**，入选项目首笔 **12 万美元** 现金，另配 10 万美元 Claude 额度。


![Anthropic 公开数百条生物学猜想目录 · 原文配图](https://assets.claude.com/f92ff1b49a10ebb02f90cbc6bcc7b1e2c2db6ddd.webp?w=1440&q=70&fm=webp&fit=max "Anthropic 公开数百条生物学猜想目录 · 原文配图")

---

### 2. Copilot 用量报表新增应用版本字段

**版本追踪变容易了。**📊 [官方更新日志说明的字段](https://blog.github.com/changelog/2026-12-17-copilot-app-versions-now-available-in-the-usage-metrics-api-ga/) 新增了 last_known_app_version。它记录用户当天见到的最新 Copilot 应用版本和采样时间。字段只进按用户的报表，**聚合报表不含**。历史数据也 **不做回填**，排查升级问题要从现在开始攒记录。

---

### 3. Gemini Helium 主打省 token 的高频调用

**新模型在分批铺开。**⚡ [Gemini 官方账号的发布帖](https://x.com/GeminiApp/status/2133967641941553477) 转发了 Demis Hassabis 的介绍。帖子称 Gemini Helium 智能、速度快且 **token 高效**，适合高吞吐任务与并行子智能体。官方写明 rolling out，即在 Gemini App、Antigravity 等渠道 **分批推出**。跑批处理和编码任务的开发者可以先盯住它。

![Gemini Helium 发布配图](https://pbs.twimg.com/media/HZ1V85FXwAAxy-9?format=png&name=orig "Gemini Helium 发布配图")

---

### 4. GPT-Live-1.2 把全双工视频带进 ChatGPT

**边看边答成现实了。**🎥 [GPT-Live-1.2 把全双工视频带进 ChatGPT](https://openai.com/index/introducing-gpt-live-1-2) 介绍了 GPT-Live-1.2。它为 ChatGPT 和 OpenAI API 带来 **全双工视频**。模型能一边看你共享的内容，一边实时聆听并回答。摘要未说明**开放范围与档位**，推送节奏以官方后续为准。

---

### 5. 改写 AGENTS.md 后 GPT-6.3 回答更简洁

**提示词救回了体验。**🛠️ 有用户在 [AGENTS.md 提示词调整记录](https://www.v2ex.com/t/1265789#reply1) 里自述效果。楼主称 GPT-6.3 Astra 的好评撑不过一周，额度消耗过快、废话增多。在 AGENTS.md 加提示词后有好转，要求 **结论先行**、禁用默认分节和套话。这是 **个例自述**，额度与体验未必人人复现。

![GPT-6.3 Astra 本机回答质量分析](https://i.postimg.cc/SNwH0sm9/codex-clipboard-46eb3c52-a87d-4b74-9c56-12f21403da30.png "GPT-6.3 Astra 本机回答质量分析")

---

### 6. Mistral 5 两款开放权重模型进预览

**权重开放可自部署。**🧠 [Mistral 的模型发布页](https://mistral.ai/news/mistral-5/) 介绍了 Nano 与 Flash 两款模型。它们与 NVIDIA 等合作开发，代号 NemoChonks，当前均为预览版。Nano 共 **950 亿** 参数，单次激活约 70 亿，官方称可在单张 Hopper GPU 上运行，也提供 API。Flash 共 4220 亿参数，激活约 **240 亿**，智能指数拿到 40.4 分。

---

### 7. 传 Grok 4.8 下周露面，参数 1.7T

**又一条参数传闻。**📄 [传 Grok 4.8 下周露面，参数 1.7T](https://m.okjike.com/originalPosts/6b24a659b95a204afe5f24eb) 转述了 xAI 的后续节奏。发帖人称 **Grok** 4.8 大小 **1.7T**，同样用了 Loop Transformer。1.8T 版本据称四周后以 Grok 4.9 名义发布。这些都无官方确认，排期和规模都可能变。

![发布了: Grok 4.8 下周要来了，大小是 1.7T，也用了 Loop Transforme](https://cdnv2.ruguoapp.com/FkpibBRj2zbk3W93B8399cRgYHWWv3.png?imageMogr2/meta-keep-list/ZXhpZixVc2VyQ29tbWVudA==/auto-orient "发布了: Grok 4.8 下周要来了，大小是 1.7T，也用了 Loop Transforme")

---

### 8. 阮一峰判断 Awesome 仓库正在失效

**精选清单不好用了。**📚 [第 424 期周刊的论述](http://www.ruanyifeng.com/blog/2026/12/weekly-issue-424.html) 给出个人判断。作者认为 **Awesome** 类仓库 **更新不及时**，收录项目很快过时。在他看来这类仓库已不重要，可能也没用了。入门选型时别再只信一份清单。

![科技爱好者周刊第 424 期配图](https://cdn.beekka.com/blogimg/asset/202612/bg2026121719.webp "科技爱好者周刊第 424 期配图")

---

### 9. 创作者撰文谈失去 Anna's Archive 之后

**数字馆藏悬而未决。**📄 [这篇使用回顾长文](https://murugappan.com/long-live-annas-archive/) 来自一位创作者的自述。作者称该站在自己书签栏顶端待了至少三年，手头紧时靠它读到买不起的书。文中把站点据称失去服务器访问权与 Anthropic 的 **Project Panama** 并置讨论。他宁可拮据读者免费读，也不愿作品 **无署名无报酬** 地进商业训练。

---

### 10. Meta 的实时语音模型 API 开放调用

**语音接口商品化了。**🎙️ [Meta 的实时语音模型 API 开放调用](https://www.aibase.com/zh/news/32987) 介绍了 Muse Realtime Voice。报道称 Meta 把语音到语音能力开放为 API，支持异步任务委派。覆盖 **200 多种** 语音和 **70 多种** 语言，报道另提 87 分的评测表现。做语音智能体的团队可先去官方研究页核对细节。

![Muse Realtime Voice 报道配图](https://upload.chinaz.com/2026/1218/6393318713182611477882822.jpg "Muse Realtime Voice 报道配图")

---

## **◎ 行业变化与个人影响**

### 个人智能体的胜负手在模型与生态

**作者点了两个要素。**🔍 [这篇 Personal Agent 观察笔记](https://mp.weixin.qq.com/s/uxUDsrklSE_5NrTik0rh-w) 是一份数据有限的判断。作者认为 **模型和生态** 是个人智能体最重要的竞争要素。创业团队还可借对手优势带来的劣势，寻找 Snapchat 式机会。做入口产品的团队可先补生态短板。

![写一些 PA 观察。感觉模型和生态还是 Personal agent 最重要的两个竞争要素。但 ](https://mmbiz.qpic.cn/sz_mmbiz_jpg/QUs3kaltEh0EHAwQmTiby8jzzvQHgG10X3t6m9NluaLu8551x4o1btiandiazXTsLH6fOtqHf5QLPCUA3JmNtSMYwTKHj12X8GibTS0bknzOJ9o/0?wx_fmt=jpeg "写一些 PA 观察。感觉模型和生态还是 Personal agent 最重要的两个竞争要素。但 ")

### 欧盟请愿草案想保住刷机后的应用可用

**请愿还在起草。**📄 [倡议官网列出的目标](https://www.ownyourphone.org/) 说明其诉求。用户改装仍有人维护的系统时，不应先获厂商批准或失去保修。银行、支付类应用可能借 **Play Integrity** 拒绝非原厂系统。倡议称机器学习降低开发门槛，实验性软件更需空间，征集百万签名尚未开始。

---
## **⌘ 开源 TOP 项目**

### fastrepl/anarlog：本地优先的会议 AI 记事本

**隐私记事有新选。**🔒 [fastrepl/anarlog 已公开源码](https://github.com/fastrepl/anarlog)。项目用 Rust 和 GPUI 构建，数据落在本地 SQLite，自带密钥。它面向私密会议记录，定位为 Granola 的替代品。当日新增 **24** 星，总星数 **10568**。常做机密会议纪要的人可以一试。

![fastrepl/anarlog：本地优先的会议 AI 记事本 · README 展示图](https://raw.githubusercontent.com/fastrepl/anarlog/main/assets/readme/anarlog-2.0-demo.gif "fastrepl/anarlog：本地优先的会议 AI 记事本 · README 展示图")

### NVIDIA/physicsnemo：物理 AI 模型的训练框架

**物理模型有了框架。**🧪 [NVIDIA/physicsnemo 已公开源码](https://github.com/NVIDIA/physicsnemo)。它用于研究、训练和部署物理 AI 模型，主要语言是 Python。当日新增 **38** 星，总星数 **3820**。做物理仿真的团队值得一试。

![NVIDIA/physicsnemo：物理 AI 模型的训练框架 · README 展示图](https://raw.githubusercontent.com/NVIDIA/physicsnemo/main/docs/img/al_shiftsuv_field_predictions.png "NVIDIA/physicsnemo：物理 AI 模型的训练框架 · README 展示图")

### Leonxlnx/cinetic：让编程智能体生成启动影片

**代码变开场片。**🎬 [Leonxlnx/cinetic 已公开源码](https://github.com/Leonxlnx/cinetic)。它由编程智能体导演，从代码生成电影级启动影片与动态设计。当日新增 **677** 星，总星数 **4018**。想低成本做产品发布的团队可以试。


![Leonxlnx/cinetic：让编程智能体生成启动影片 · README 展示图](https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-v3-launch.gif "Leonxlnx/cinetic：让编程智能体生成启动影片 · README 展示图")

---
## **◉ 社媒精选**

### 火山总裁想先拿一家奶茶店验证 AI

**先拿奶茶店试水。**🍹 [Louiscard 整理的访谈要点](https://m.okjike.com/originalPosts/6b24db54b95a204afe64d005) 转述了晚点对谭待的采访。他设想让店长尽情用 AI，看营业额能否超过同行。为做豆包座舱助手，字节给上汽项目投入 **一两百人**。作者还记下人效年涨约 **65%** 仍要招人。

---

## **😄 AI趣闻**

### 有人嫌翻译太麻烦，丢了个链接进去就收工

宝玉发现 [Gemini Helium 配合 Open Artifacts 直接吃 URL 吐译文](https://x.com/dotey/status/2134018767328100826)，省掉了复制原文这一步📝。又便宜又快，质量还说得过去。这下翻译工作流的最后一道手续，也不用人碰了。

## **❓ 相关问题**

### ChatGPT 的实时视频对话要怎么用上？

**手机上先开语音，再点右上角的视频图标。** [OpenAI 的使用说明](https://openai.com/index/introducing-gpt-live-1-2)写明，iOS 和安卓端的 Plus、Pro、Business 和 Enterprise 用户都能用。已有 Plus 不用再买，想保留原账号，等到期再看[爱窝啦·AI账号店的 ChatGPT Plus｜充值续费【月卡】](https://www.aivora.cn/products/chong-zhi-xu-fei-yue-ka-1)。