---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/11
breadcrumbs: false
next: /2026-12/2026-12-11
description: "国产触觉操作模型四榜登顶、微信开源五尺寸跨模态 Embedding，今天开源质量明显偏高。 模型能力边界在扩张，从 Agent 产品空间到初级岗位需求，行业结构性压缩已有数据支撑。 先看信通院基准榜确认选型，再试 context-mode 或 WeMM-Embedding-Omni，两个都有实测价…"
cascade:
  type: docs
---

## **今日摘要**

```
国产触觉操作模型四榜登顶、微信开源五尺寸跨模态 Embedding，今天开源质量明显偏高。
模型能力边界在扩张，从 Agent 产品空间到初级岗位需求，行业结构性压缩已有数据支撑。
先看信通院基准榜确认选型，再试 context-mode 或 WeMM-Embedding-Omni，两个都有实测价值。
```

## **🔥 今日焦点 TOP 10**

### 1. 国产触觉操作模型全栈开源，四榜登顶

**触觉训练数据暴涨近10倍。** 📦 量子位[报道了这款国产灵巧操作模型](https://www.qbitai.com/2026/12/516393.html)，在四大榜单排名超越 GPT-6 Astra 与 Claude Fable 5.2。全栈开源意味着研究者可以直接获取模型权重与训练数据。做机器人操作方向的团队，今天值得去看看数据集的具体构成。

---

### 2. 微信开源多模态 Embedding 模型，五尺寸全覆盖

**单模型打通文本、图像、音频、视频。** 📦 据[Gorden Sun 在 X 的整理](https://x.com/Gorden_Sun/status/2130969639660454350)，WeMM-**Embedding**-Omni 分 0.9B 到 35B 五个尺寸，评分高于谷歌开源的 Gemini **Embedding** 2。最小的 0.9B 版本适合在本地搭建个人跨模态知识库。需要跨模态 RAG 或用文字检索视频的开发者，可以去 Hugging Face 直接拉模型测试。

![WeMM-Embedding-Omni 多模态向量模型](https://pbs.twimg.com/media/HZK5lYva0AEu9Mu?format=jpg&name=orig "WeMM-Embedding-Omni 多模态向量模型")

---

### 3. 信通院12月榜：Claude第一，唯一国模是MiniMax M4

**Claude Fable 5.2 以 70.95 分居榜首。** 🧪 [信通院"方升"基准测试](https://linux.do/t/topic/3338248)对 30 余个模型完成 132 次评估，GPT-6.2 Astra 排第二，MiniMax M4 以 61.5 分位列第 10，是前十里唯一的国产模型。科研级复杂推理成绩为 **54.8%**，前沿探索级推理仅 **3%**，两项数字说明顶尖模型仍有明显能力瓶颈。做模型选型的团队可以把这份基准结果作为参考之一。

---

### 4. 网易 LobsterAI 切换至 DeepSeek Harness 并全面开源

**底层从 OpenClaw 换成了 DSH。** 📦 向阳乔木[在 X 发帖指出](https://x.com/vista8/status/2130845130957664701)，网易不仅把 **LobsterAI** 3.0 的核心引擎替换，还将桌面端与移动端代码以 MIT 协议全部开源。切换后可接入 DSH 上万插件生态，并带来 Token 节省与热更新能力。这是目前头部 AI 办公产品拥抱国产基础设施生态的具体案例。

![LobsterAI 切换至 DeepSeek Harness](https://pbs.twimg.com/media/HZJHd4hagAA2D3m.jpg "LobsterAI 切换至 DeepSeek Harness")

---

### 5. AI 冲击下，初级软件岗位招聘占比跌至 4.5%

**初级岗比例已跌到行业垫底。** 💻 掘金[整理的多份美国统计数据](https://juejin.cn/post/7717157260724813834)显示，Indeed Hiring Lab 追踪 2026 年 Q1 数据：软件开发初级岗仅占 **4.5%**，资深岗占 **69.3%**；头部科技公司应届生招聘比 2019 年降幅超 50%。整体软件岗需求虽回升约 15%，但增量的 71% 流向了资深工程师。正在求职或转型的开发者，这组数字是今天值得正视的背景。

![AI下，第一个消失的岗位或许来了！](https://p3-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/da6b739731d543b5be5d1c87232d902b~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg5aSn5oCqdg==:q75.awebp?rk3s=f64ab15b&x-expires=1797437369&x-signature=PM6C98WwCyQ4QLrSuu%2B2fxO7M%2Fo%3D "AI下，第一个消失的岗位或许来了！")

---

### 6. John Carmack：反 AI 情绪有一部分来自抱团放大

**Carmack 认为担忧被群体效应放大了。** 💻 他[在 X 的帖子](https://twitter.com/ID_AA_Carmack/status/2130364067005251907)以摄影和高级编程语言为例，说明新工具淘汰部分技能的同时也扩大了创作机会，并坦承自己识别了潜在的经济利益偏差。这是个人论述，他没有提供反 AI 人群动机的调查数据。HN 有超过 1200 条回复，不少人指出享受工具收益的前提往往是已有职业缓冲。

---

### 7. Anthropic 更新风险报告：自动化 AI 研究评级上调

**最新内部模型改变了两项风险评估。** 📄 **Anthropic** [官方发布风险报告更新](https://www.anthropic.com/news/risk-report-updates)，涉及自动化 AI 研究与模型失准两项风险，依据是最新内部模型的测试结果。这是对 **2026 年 8 月**版本的修订。关注 AI 安全政策的从业者，可以直接去原文对比前后两版的评级变化。

---

### 8. Paul Grubbs：一刀切限制 LLM 参与密码学研究弊大于利

**宽泛限制会同时挡住正当研究。** 📄 密码学研究者 **Paul** **Grubbs** [在个人文章](https://web.eecs.umich.edu/~paulgrub/essay.html)中指出，限制 LLM 参与密码分析还会影响协议设计评估等合法工作，且大机构比独立研究者更容易绕过管控。他建议明确划定范围并由密码学界参与制定规则。文章区分了企业现行限制与仍在讨论中的政府措施，后者尚未落地。

---

### 9. 玉伯：Agent 公司的难处在于模型本身就在做 Agent 的事

**模型能力边界正在吞噬独立 Agent 产品的空间。** ⚙️ 玉伯[在即刻的帖子](https://m.okjike.com/originalPosts/6b1a66f750018702460a9d30)里提出，当基础模型直接承担 Agent 任务，垂直 Agent 公司的差异化越来越难维持。这是他与朋友交流后的个人判断，没有附市场数据。正在做 Agent 方向产品的团队，今天值得想一想自己的护城河是否依赖模型能力之外的东西。

---

### 10. 用户实测 Dot：Chat、Work 与 Codex 形成共同上下文

**三端共享上下文是 Dot 被低估的核心能力。** 💬 用户四楼[在即刻的帖子](https://m.okjike.com/originalPosts/6b1a07da346b59f670842def)里记录了实际使用体验，**Dot** 能监控多个对话窗口并把计划同步到 **Chat**，省去了自建记忆系统的 API 账单。这是个人实测，所描述的功能以官方实际状态为准。正在用 Codex 或 Chat 管理复杂任务流的 Plus 用户，可以把 Dot 的主动性功能纳入工作流。

---

## **◎ 行业变化与个人影响**

### 马东：米未全面拥抱 AI 后，确认无法替代的是"愿心"

**情感动机是 AI 目前无法取代的部分。** 📌 马东在《喜人奇妙夜 3》活动上[分享了米未传媒过去约一年的 AI 实践](https://t.me/aigc1024/28051)，称从创作组到管理层全面引入 AI 辅助，但在过程中也逐渐确认：让观众"比没看之前更快乐"的发愿，AI 无法代劳。这段发言来自 Telegram 频道转述，原始语境是综艺节目路演活动。内容从业者可以把它当作一个头部团队的实践信号，而不是系统性调研结论。

---
## **⌘ 开源 TOP 项目**

### koala73/worldmonitor：实时全球情报仪表盘与 MCP 服务器

[worldmonitor 已公开全部核心代码](https://github.com/koala73/worldmonitor)，提供地缘政治动态、冲突局势、航运咽喉要道、市场行情与国家风险的实时数据，并同时暴露 REST API 和 MCP 服务器接口🌐。今日新增 **239** Stars，总计 **92275** Stars。适合需要将外部实时情报接入 Agent 工作流的开发者，或想在本地搭一个地缘政治监控仪表盘的研究者。


![koala73/worldmonitor：实时全球情报仪表盘与 MCP 服务器 · README](https://raw.githubusercontent.com/koala73/worldmonitor/main/docs/images/worldmonitor-7-mar-2026.jpg "koala73/worldmonitor：实时全球情报仪表盘与 MCP 服务器 · README")

---

### langbot-app/LangBot：多平台 AI 智能体编排框架

[LangBot 仓库](https://github.com/langbot-app/LangBot)支持在微信、QQ、Discord、Telegram、飞书、钉钉等十余个平台部署 AI 机器人，内置 Workflow、Agent、知识库编排与插件系统，已集成 DeepSeek、Claude、Gemini、Ollama 等主流模型🤖。今日新增 **832** Stars，总计 **21750** Stars。适合需要快速在现有聊天平台上接入 AI 能力、不想从零搭框架的开发者。


![langbot-app/LangBot：多平台 AI 智能体编排框架 · README 展示图](https://raw.githubusercontent.com/langbot-app/LangBot/master/res/langbot-overview.png "langbot-app/LangBot：多平台 AI 智能体编排框架 · README 展示图")

---

### mksglu/context-mode：将工具输出排除在 Agent 上下文窗口之外

[context-mode 插件](https://github.com/mksglu/context-mode)通过沙箱环境加 SQLite FTS5 全文搜索，把工具调用结果从上下文中剥离，声称可将上下文字节数减少 **99%**，支持 Claude Code、Codex、Gemini CLI 等 8 款编程 Agent🔧。今日新增 **438** Stars，总计 **35850** Stars。适合正在跑长上下文编程任务、频繁触达 Token 上限的开发者，零遥测收集。


![mksglu/context-mode：将工具输出排除在 Agent 上下文窗口之外 · REA](https://raw.githubusercontent.com/mksglu/context-mode/main/docs/assets/readme/hero-light.png "mksglu/context-mode：将工具输出排除在 Agent 上下文窗口之外 · REA")

---
## **◉ 社媒精选**

### Dario：AI 行业集体没讲好故事，信任缺口来自上一代科技的积累

**AI 行业未能向公众解释对人类的益处。** 📝 宝玉在 X 翻译了 Dario Amodei 的一段访谈，[原帖包含视频片段](https://x.com/dotey/status/2131133045730099624)。Dario 提到，行业多年来只谈聊天机器人，风险投资人和部分人士的技术愿景"毫无感染力"，叠加社交媒体时代积累的信任赤字，才造成今天公众对 AI 的普遍抵触。他明确称这是"所有开发 AI 的人的共同失败"，包括 Anthropic 在内都需要努力重建信任。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2131131310743650304/vid/avc1/1920x1080/Oqe25TkQPwnyBpNs.mp4?tag=29"></video>

---

### Anthropic 官方同步更新风险报告，自动化 AI 研究风险评级上调

**Anthropic 官方账号直接推送了风险报告修订。** [这条官方推文](https://x.com/AnthropicAI/status/2131186019987063040)指向完整更新页面，涉及自动化 AI 研究与模型失准两项评估变化，依据是最新内部模型的测试结果，是 2026 年 8 月版本的直接修订📄。这是官方账号发布的正式公告，不是第三方转述。关注 AI 治理与模型安全的从业者，可以去原文逐条对比前后评级差异。

---
## **❓ 相关问题**

### ChatGPT 这项更新，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://github.com/langbot-app/LangBot)；能否用，要看自己的账号界面。原账号能用、会员快到期，再看[爱窝啦·AI账号店的 ChatGPT Go 充值续费](https://www.aivora.cn/products/chong-zhi-xu-fei-yue-ka)的续费说明。