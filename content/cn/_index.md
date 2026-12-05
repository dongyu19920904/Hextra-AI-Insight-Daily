---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/5
breadcrumbs: false
next: /2026-12/2026-12-05
description: "MiniMax M4 以2.74万亿参数、每百万token不足0.8元上线，Cognition完成30亿美元融资估值780亿美元。 开放权重模型、医疗专用模型与代理工具密集落地，各方都在把智能体能力推进到具体工作场景。 今天优先看M4限速实测和Qwen4本地部署两条，再决定是否调整手头的模型调用方…"
cascade:
  type: docs
---

## **今日摘要**

```
MiniMax M4 以2.74万亿参数、每百万token不足0.8元上线，Cognition完成30亿美元融资估值780亿美元。
开放权重模型、医疗专用模型与代理工具密集落地，各方都在把智能体能力推进到具体工作场景。
今天优先看M4限速实测和Qwen4本地部署两条，再决定是否调整手头的模型调用方案。
```

## **🔥 今日焦点 TOP 10**

### 1. EwokOS 项目手搓兼容层挑战 CUDA

**开源反制 CUDA 出现了。** 一名开发者独立用约 60 万行自研代码构建了 EwokOS，附带名为 KUDA 的 CUDA 兼容框架，英伟达、高通、博通三家 GPU 均宣称原生兼容，[EwokOS 项目手搓兼容层挑战 CUDA](https://www.36kr.com/p/4098646793979145)该项目已在 GitHub 曝出并引发开发者社区讨论。项目方公布的实测数据显示，同款英伟达 GPU 上推理速度最高比官方 TensorRT Edge-LLM **快约 50%**，代码提交近 **8000 次**、历时约 8 年。这一数字来自项目方自述，尚无第三方独立验证；苦 CUDA 垄断已久的开发者，可以先关注仓库文档确认自己硬件是否在兼容列表内🔧。

![EwokOS KUDA 兼容框架展示](https://img.36krcdn.com/hsossms/20261205/v2_a086916c07ec47d99ef71598d1484a99@000000_oswg63774oswg604oswg620_img_000?x-oss-process=image/format,jpg/interlace,1 "EwokOS KUDA 兼容框架展示")

---

### 2. MiniMax M4 发布：2.74 万亿参数支持百万上下文

**MiniMax 六个月沉默后推出旗舰 M4。** [AIBase 的发布整理](https://www.aibase.com/zh/news/32718)显示，M4 总参数 **2.74 万亿**、激活 660 亿，支持百万 token 上下文与多模态输入。稀疏注意力将显存需求降至约四分之一，华为 950DT 上推理速度据称反超英伟达方案 3 倍；输入定价每百万 token **5 元**，混合单价不足 0.8 元。代码能力落后于 Claude Opus 5.5 是已知短板，调用频次限制（429 错误）是当前用户反映的实际问题🧠。

![MiniMax M4 发布](https://upload.chinaz.com/2026/1204/6393197245501582558147558.jpg "MiniMax M4 发布参数与能力一览")

---

### 3. Qwen4-35B-A3B 开放权重模型上线 HuggingFace

**阿里 Qwen4 系列开放权重版本已可下载。** [HuggingFace 模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B)显示，主体参数约 35B，每 token 激活约 3B，原生**支持文本**、图像和视频输入，上下文长度 1,048,576 token，使用 Apache-2.0 许可。兼容 vLLM、SGLang、llama.cpp 等主流推理引擎，BF16、FP8、GGUF 量化版本同步提供。**长上下文**不等于所有部署都能高效处理百万 token，实际速度还受量化策略和硬件缓存影响，本地部署前建议对照自身显存先跑基准⚙️。


![Qwen4-35B-A3B 开放权重模型上线 HuggingFace · 原文封面](https://cdn-thumbnails.huggingface.co/social-thumbnails/models/Qwen/Qwen4-35B-A3B.png "Qwen4-35B-A3B 开放权重模型上线 HuggingFace · 原文封面")

---

### 4. 开放权重模型发布比闭源落后两到六个月

**开放模型公开时间平均比闭源晚约三个月。** 研究者 Sebastian Raschka 用 Artificial Analysis Progress Index v1 作统一尺子，[他的分析文章](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)显示，12 月 3 日截面下 Kimi K3.1 Pro 对应的落后天数是 **93 天**，Amazon Ergo 为 **177 天**。这个方法测的是固定指数上的公开发布时间差，不预测未来追平节奏。对于只打算用开放权重模型做生产部署的团队，两到六个月的落差值得纳入技术选型预期📊。


![开放权重模型发布比闭源落后两到六个月 · 原文配图](https://sebastianraschka.com/images/blog/2026/how-far-behind-are-open-weight-models/open-weight-model-lag.webp "开放权重模型发布比闭源落后两到六个月 · 原文配图")

---

### 5. Cognition 完成 30 亿美元融资，估值达 780 亿美元

**Devin 所属公司 Cognition 本轮融资规模创新高。** 推文引用的[Cognition 官方消息](https://x.com/cognition)显示，本轮由 Founders Fund、General Catalyst、Lightspeed、Khosla Ventures 和 Avenir 领投，估值达 **780 亿美元**。Cognition 披露，9 月以来每日合并的 Devin PR 数量增长 **95%**，年化收入从 9 亿美元增长至逾 14 亿美元。上述数字均为 Cognition 自述，尚无第三方核实；这轮规模已超过 Cursor 被收购时约 600 亿美元的估值，软件工程代理赛道的资本密度正在快速抬高💼。

![Cognition 融资公告](https://pbs.twimg.com/media/HYok9bdWcAAKyaD?format=png&name=orig "Cognition 完成 30 亿美元融资")

---

### 6. Google 本周推出 CellGemma 和 MedGemma 2

**Google 连发两款医疗健康开放模型。** [Google AI 官方账号的周报帖](https://x.com/GoogleAI/status/2128874428620505359)显示，**CellGemma** 基于 Gemma 4，专门预测人类细胞对药物的反应；MedGemma 2 定位为 Google 迄今最强医疗**开放模型**，同样基于 Gemma 4。同周还推出了 Gemini 4 Live 和 Gemini 4 Live Translate 原生音频模型，以及向 Google AI Pro 和 Ultra 订阅用户全球推送的 Gemini 4 Neon。医疗模型目前面向研究者开放，实际临床使用需满足各地监管要求🔬。

---

### 7. Vertex AI 告警延迟，用户称收到约 7.6 万加元账单

**云 AI 预算告警机制存在延迟风险。** 一名 Reddit 用户[在 r/googlecloud 发帖](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/)称，在 Vertex AI 跑通宵任务时，初创公司抵扣额度耗尽后多档预算通知未按预期触发，第一封异常邮件到达时费用已达约 **4.92 万加元**，最终总用量口径约为 **7.6 万**加元，申诉被拒后账号被暂停。Google Cloud 文档区分"预算通知"与"支出上限"，前者不会直接阻止费用继续产生。这一案例提示：用 Vertex AI 跑批量任务前，应同时配置支出上限而非只依赖预算通知📄。

---

### 8. MiniMax M4 上线首日频繁触发 429 限速

**M4 发布即遭遇调用限速，用户体验打折。** 一名[MiniMax M4 上线首日频繁触发 429 限速](https://juejin.cn/post/7715067232682770474)显示，使用年订阅账号测试 M4 时多次触发 429 错误，消耗速度已与 Kimi 同级。这条评价来自个人用户，不代表整体服务水平；与上一条 M4 官方**发布信息对照**，价格层面的吸引力与调用限速之间的落差，是当前值得观察的实际状态。正在评估替换主力模型的开发者，可以先用小批量任务测稳定性后再全量切换⚠️。

![MiniMaxM4不用试了，已经用不起了！](https://p6-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/301570fdfe484a04963c8b18be70f52d~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg55Sy57u05pav:q75.awebp?rk3s=f64ab15b&x-expires=1796966157&x-signature=rZhtKX1SG5FEL6Xobt6KSOL3y6g%3D "MiniMaxM4不用试了，已经用不起了！")

---

### 9. James Stryker 离职后五个月用 AI 代理构建 DrawSolve

**一名产品设计师用 AI 代理在五个月内写了约 30 万行代码。** [作者博客记录](https://drawsolve.com/blog/building-with-ai)显示，**DrawSolve** 把手绘草图转为工程计算，常规的网站、登录和支付部分进展快，核心物理建模部分仍需反复人工介入以阻止模型引入多余复杂度。上线后他借助新版代理把工作流从 89 步压缩到 **15 步**，仍保留传统求解器。代码行数和耗时均为作者自述；这个案例展示的是领域判断密集型工作中，AI 包办周边代码、人类守住核心建模的一种分工形态🛠️。


![James Stryker 离职后五个月用 AI 代理构建 DrawSolve · 原文配图](https://drawsolve.com/static/platform/blog-building-with-ai-cover.png?v=35d32dc9cbf7 "James Stryker 离职后五个月用 AI 代理构建 DrawSolve · 原文配图")

---

### 10. Anthropic 首席科学家公开预训练损失曲线

**Anthropic 跟进 OpenAI，公开自家模型预训练损失趋势。** [Anthropic 官方账号发帖](https://x.com/AnthropicAI/status/2128932614069444731)显示，首席科学家 Jared Kaplan 分享了预训练损失曲线，并讨论损失作为前沿能力进展衡量指标的优点与局限。这是 OpenAI 研究员 Meret Mukhamedzhanov 公开同类数据之后，**Anthropic** 对应的披露动作。损失曲线只是一个参考维度，不能直接推导实际任务能力或产品体验；相关完整分析已发布在 [Anthropic 研究页面](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)📉。

![Anthropic 预训练损失曲线](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "Anthropic 公开预训练损失趋势图")

---

## **⚡ 产品与功能更新**

### 豆包推出"AI 同事"，可进通讯录走审批

**字节豆包将 AI 助手形态升级为团队成员角色。** [量子位的报道](https://www.qbitai.com/2026/12/514978.html)显示，豆包工作版 AI 同事支持进入企业通讯录、参与审批流程，全组可共用同一 AI 账号。目前报道聚焦演示层面，实际接入条件和企业版权限尚需参考豆包官方文档确认👥。

---
## **◎ 行业变化与个人影响**

### Codex 回复风格抽象，开发者在探索"说人话"的调教方式

**Codex 在实际接口文档任务中倾向用自造术语替代通用说法。** 一名 V2EX 用户[记录了对比案例](https://www.v2ex.com/t/1262194#reply2)：Codex 把"接口返回"写成"回报"、把"创建任务"写成"建档"，AGENTS.md 中明确要求后有改善但不稳定。这说明 Codex 在工程写作任务中需要比 ChatGPT 更细致的指令约束；正在用 Codex 生成接口文档或注释的开发者，值得专门维护一套术语对照表写进 prompt 或 AGENTS.md📝。

---
## **⌘ 开源 TOP 项目**

### Infisical/infisical：AI 代理密钥与权限统一管理

Infisical 是面向密钥、证书、访问权限和 AI 代理的开源安全平台，[Infisical/infisical 的核心代码已公开在 GitHub](https://github.com/Infisical/infisical)，当日新增 **66 Stars**，累计 **31530 Stars**。它解决的核心问题是多 agent 场景下密钥散落各处、权限难以审计的痛点🔒。正在把 AI 代理接入生产环境的团队可以优先评估。

### thesysdev/openui：生成式 UI 的开放标准实现

OpenUI 提供生成式界面的开放标准，让 AI 能直接生成可交互 UI 组件，[thesysdev/openui 仓库](https://github.com/thesysdev/openui)当日新增 **231 Stars**，累计 **17524 Stars**，是当日日榜涨幅最高的 AI 相关项目。正在探索 AI 生成前端交互界面的开发者，可以用它作为标准化输出格式的参考🖥️。

![thesysdev/openui：生成式 UI 的开放标准实现 · README 展示图](https://raw.githubusercontent.com/thesysdev/openui/main/assets/banner.png "thesysdev/openui：生成式 UI 的开放标准实现 · README 展示图")

### ChromeDevTools/chrome-devtools-mcp：让编码代理直连 Chrome 开发者工具

Chrome DevTools MCP 把 Chrome 开发者工具暴露为编码代理可调用的接口，[ChromeDevTools/chrome-devtools-mcp 仓库](https://github.com/ChromeDevTools/chrome-devtools-mcp)当日新增 **158 Stars**，累计 **60729 Stars**。对于想让 AI 代理在浏览器环境中直接调试、获取控制台输出或检查网络请求的开发者，这是官方提供的直接集成路径🔧。

---
## **◉ 社媒精选**

### 向阳乔木用命名拆解帮小白读懂 Qwen4 参数

**Qwen4-35B-A3B 的命名让不少人困惑，向阳乔木给出了简明拆解。** [他的推文](https://x.com/vista8/status/2128895470613516542)写道：35B 是总参数 350 亿，A3B 中的 A 代表 Active（激活），意思是每次推理只激活其中约 30 亿参数；这个区别直接影响对本地部署显存需求的估算。这条科普在 5000 次以上曝光中得到转发，说明命名歧义是当前开源模型社区的真实困扰。第一次评估 MoE 模型本地部署的读者，可以先把"总参数"和"激活参数"区分清楚再算显存📐。

![Qwen4 参数命名科普](https://pbs.twimg.com/media/HYta9EsbMAA4WB_.jpg "向阳乔木解析 Qwen4-35B-A3B 命名逻辑")

### 梦琪_Monica 分析 personal agent 产品的结构性难点

**personal agent 被描述为一种"以避免翻车为第一要务"的业务形态。** 在[这条即刻帖](https://m.okjike.com/originalPosts/6b1222ce898b555daca47934)中，梦琪_Monica 听完 Instinct 创始人对谈后指出，这类产品的核心竞争力是"信任"，差异化空间有限，坏案例对用户信任的伤害不成比例地大。她同时对 personal agent 进入双边市场叙事持悲观态度，理由是供应商被 agent 激励的方式尚不清晰。这是一个带具体业务逻辑支撑的判断，对正在评估是否进入 agent 产品赛道的团队有参考价值💬。

---
## **❓ 相关问题**

### Codex 用来接进自己的工具，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://www.v2ex.com/t/1262194#reply2)；能否用，要看自己的账号界面。要用 API 接入，可对照[爱窝啦·AI账号店的 Claude/Gemini/Codex 三合一](https://www.aivora.cn/products/claude-gemini-codex-relay-credit-packages)的模型列表；中转不是官网会员。