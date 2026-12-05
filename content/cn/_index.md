---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/5
breadcrumbs: false
next: /2026-12/2026-12-05
description: "Cognition 完成 30 亿美元融资估值超 780 亿，同日千问 Qwen4 开放 350 亿参数混合专家模型权重。 两大方向同步推进：闭源头部继续拉高估值天花板，开源侧用激活参数压缩换本地可跑性。 今天先看 Qwen4 能否跑在你现有硬件上，再决定是否调整 unsloth 微调流水线。"
cascade:
  type: docs
---

## **今日摘要**

```
Cognition 完成 30 亿美元融资估值超 780 亿，同日千问 Qwen4 开放 350 亿参数混合专家模型权重。
两大方向同步推进：闭源头部继续拉高估值天花板，开源侧用激活参数压缩换本地可跑性。
今天先看 Qwen4 能否跑在你现有硬件上，再决定是否调整 unsloth 微调流水线。
```

## **🔥 今日焦点 TOP 10**

### 1. Anthropic 发布 Claude 用户幸福感半年追踪报告

**70% 用户自评生活状态良好。** **Anthropic** [追踪约 2000 名付费 Claude 用户长达半年](https://www.36kr.com/p/4097344692798722)，半年后对其中 624 人进行回访，发布了这份 47 页报告🧠。研究采用自评问卷、AI 访谈和后台遥测三种方式，围绕生活满意度、能力感、自我认知和人际关系四项指标测量。部分数据"**极其反直觉**"，但报告未对因果关系作出确定结论。

![Claude 用户幸福感追踪研究图示](https://img.36krcdn.com/hsossms/20261204/v2_35056fe5139f486d9f5f56a2091e138c@000000_oswg178727oswg1080oswg645_img_000?x-oss-process=image/format,jpg/interlace,1 "Claude 用户幸福感追踪研究图示")

---

### 2. Qwen4-35B-A3B 开放权重模型正式发布

**阿里千问开放全新混合专家模型权重。** 该模型主体参数 **350 亿**，每个 token 执行时激活**约 30 亿**参数，支持文本、图像和视频多模态输入，[Qwen4-35B-A3B 开放权重模型正式发布](https://huggingface.co/Qwen/Qwen4-35B-A3B)🔓。架构结合线性注意力与稀疏注意力，兼容 vLLM、SGLang 等主流推理引擎，权重以 Apache-2.0 授权发布。实际本地部署的速度和内存占用还受量化方式和推理软件影响，不能仅凭激活参数量估算。


![Qwen4-35B-A3B 开放权重模型正式发布 · 原文封面](https://cdn-thumbnails.huggingface.co/social-thumbnails/models/Qwen/Qwen4-35B-A3B.png "Qwen4-35B-A3B 开放权重模型正式发布 · 原文封面")

---

### 3. 开放权重模型与闭源模型能力差距约 2 至 6 个月

**研究者用统一进度指数量化了这个时间差。** Sebastian Raschka [开放权重模型与闭源模型能力差距约 2 至 6 个月](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)，把每个开放权重模型的公开得分，对应到最早达到同分的闭源模型**发布日期**，取两者的天数差📊。以 12 月 3 日截面为例，Kimi K3.1 Pro 对应差距约 93 天，Amazon Ergo 对应约 177 天。这个方法只衡量公开**发布时间差**，不含部署成本、内部模型或具体业务任务表现。


![开放权重模型与闭源模型能力差距约 2 至 6 个月 · 原文配图](https://sebastianraschka.com/images/blog/2026/how-far-behind-are-open-weight-models/open-weight-model-lag.webp "开放权重模型与闭源模型能力差距约 2 至 6 个月 · 原文配图")

---

### 4. MiniMax M4 上线首日即现大量 429 限速

**新模型刚发布，调用额度告急。** [掘金用户实测](https://juejin.cn/post/7715067232682770474)显示，M4 上线当天测试时多次触发 429 错误，消耗速度已与 Kimi 同级🚦。**MiniMax** 此前六个月未**发布旗舰模型**，M4 是其首款新一代主力语言模型。套餐费用和消耗速度的具体档位均来自用户自述，尚无官方公开价格表支持，实际额度仍待官方说明。

![MiniMax M4 429 错误实测截图](https://p6-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/301570fdfe484a04963c8b18be70f52d~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg55Sy57u05pav:q75.awebp?rk3s=f64ab15b&x-expires=1796966157&x-signature=rZhtKX1SG5FEL6Xobt6KSOL3y6g%3D "MiniMax M4 429 错误实测截图")

---

### 5. Google 本周发布 CellGemma、MedGemma 2 和 Gemini 4 Live

**谷歌一周内集中推出四项 AI 更新。** [Google AI 官方账号](https://x.com/GoogleAI/status/2128874428620505359)汇总了本周进展：CellGemma 预测人类细胞对药物的反应，MedGemma 2 是其最新医疗**开放模型**，两者均基于 Gemma 4🏥。Gemini 4 Live 和 Gemini 4 Live Translate 以原生音频方式**支持多语言实时对话**；Gemini 4 Neon 已开始在 Search 中向 Google AI Pro 和 Ultra 用户全球推送。各模型的具体性能指标和可用地区均未在此推文中列出。

---

### 6. Vertex AI 预算告警延迟十小时，用户收到逾 7.6 万加元账单

**告警机制未按预期触发，初创公司损失惨重。** 一名 Reddit 用户[在 r/googlecloud 发帖](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/)称，9 月底在 Vertex AI 跑通宵任务期间，原设的 286 加元多档预算通知实际延迟约 10 小时才发出💸。待其发现时费用已达**约 4.92 万**加元，最终总用量口径**约 7.6 万**加元，申诉被拒后账号暂停。Google Cloud 文档区分了普通预算通知与支出上限，前者不会直接阻止费用继续产生，公开帖内容无法独立复核双方责任。

---

### 7. MiniMax M4 在国产芯片上将 3T 级模型推理成本压至 Terra 级

**国产卡推理优化是 M4 被关注的核心亮点之一。** [即刻用户橘AI发帖指出](https://m.okjike.com/originalPosts/6b120d81545a6a39a8262a05)，M4 在算力和蒸馏数据双重紧缺的情况下，仍习得了 Opus 5.5 的前端审美风格🔧。其对国产卡的推理优化把 3T 级别模型的价格打到 **Terra** 级别，作者认为这在当前环境下"**很神奇**"。上述能力判断来自用户个人观察，非官方基准测试结论。

---

### 8. Personal agent 产品靠消灭 bad case 而非差异化取胜

**Instinct 创始人认为 agent 核心竞争力是"不出事"。** [即刻用户梦琪整理了](https://m.okjike.com/originalPosts/6b1222ce898b555daca47934) Instinct 创始人 Noah 和 David 对谈的要点：**personal** agent 各家实现高度重合，核心是建立用户信任，**bad** case 对信任的伤害远超功能增益🤖。Noah 还提到 Instinct 未来可能进入双边市场，让供应商在高意图用户面前竞价，但作者对广告主激励和供应商激励能否对齐持悲观态度。以上为听众个人整理，非 Instinct 官方声明。

---

### 9. Anthropic CSO 公开预训练损失曲线，回应 OpenAI

**两大实验室相继公开损失趋势，讨论其作为能力衡量尺度的局限。** [Anthropic 官方账号发帖](https://x.com/AnthropicAI/status/2128932614069444731)称，继 **OpenAI** 分享预训练损失趋势后，首席科学官 Jared Kaplan 也公开了 Anthropic 的损失曲线📉。Kaplan 同时讨论了用损失值衡量前沿进展的优势与缺陷，并在 Anthropic 研究页**发布了详细分析**。这是 Kaplan 在初始扩展定律论文发表数年后的再次公开发声。


![Anthropic CSO 公开预训练损失曲线，回应 OpenAI · 原文配图](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "Anthropic CSO 公开预训练损失曲线，回应 OpenAI · 原文配图")

---

### 10. Cognition 获 30 亿美元融资，估值达 780 亿美元

**AI 编程 agent 公司 Cognition 完成新一轮大额融资。** [推文援引 Cognition 官方公告](https://x.com/Gorden_Sun/status/2128670847036797348)显示，本轮由 Founders Fund、General Catalyst、Lightspeed 等机构领投，估值超过 Cursor 被收购时的 **600 亿**美元💼。Cognition 称自 9 月以来，每日合并的 Devin PR 数量增长 **95%**，年化收入从 9 亿美元增至逾 14 亿美元。上述数字来自公司自述，融资完成及交割状态以后续官方公告为准。

![Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso](https://pbs.twimg.com/media/HYok9bdWcAAKyaD?format=png&name=orig "Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso")

---

## **⚡ 产品与功能更新**

### Codex 在技术回复中频繁使用术语黑话，用户寻求解决方案

**Codex 把"接口返回"写成"回报"，把"创建任务"写成"建档"。** [V2EX 用户发帖](https://www.v2ex.com/t/1262194#reply2)描述了这一体验：ChatGPT 聊天回复流畅自然，但同一账号切到 Codex 后，回复频繁出现多余的技术命名和不必要的抽象层🔤。用户在 AGENTS.md 中写入明确要求后有一定改善，但无法根治。目前没有官方解决方案，从帖子中看，调整系统提示是当前可操作的方向。

---
## **◎ 行业变化与个人影响**

### 离开大厂独立开发：AI 承包了杂活，核心判断仍靠人

**AI 编程 agent 在外围代码上效率高，核心物理建模上却需要反复纠偏。** James Stryker 在 [DrawSolve 博客](https://drawsolve.com/blog/building-with-ai)记录了五个月独立开发工程计算工具的过程：网站、登录、支付等标准模块推进顺利，但一旦涉及建模判断，他需要不断阻止 agent 用更多复杂度掩盖原问题🔩。他把 Fable 5.2 和 Carbon 4 引入后流程从 89 步压缩到 15 步，仍保留了传统求解器和清晰的假设边界。耗时与行数均来自作者自述，不能从这一案例推导普遍的生产率变化，但对独立开发者的参考意义在于：领域判断比写周边代码更难外包。

---
## **⌘ 开源 TOP 项目**

### Infisical/infisical：AI 智能体密钥安全管理

[Infisical 已开放全套核心代码](https://github.com/Infisical/infisical)，支持密钥、证书、访问权限的统一管理，明确面向 AI 智能体场景🔒。项目今日新增 513 颗星，总星标数超过 31,500。需要为多个 agent 或服务管理凭证的团队，可以把它作为自建密钥中心的起点。

### jundot/omlx：Apple Silicon 本地 LLM 推理服务器

[jundot/omlx 在 GitHub 上已公开源码](https://github.com/jundot/omlx)，专为 Mac 本地推理优化，支持持续批处理和 SSD 缓存，可通过 macOS 菜单栏管理推理进程💻。今日新增 75 颗星，总星标数超过 24,300。适合想在 MacBook 或 Mac mini 上跑 Qwen4 等模型、同时又不想开终端的开发者。

![jundot/omlx：Apple Silicon 本地 LLM 推理服务器 · README ](https://raw.githubusercontent.com/jundot/omlx/main/docs/images/omlx_dashboard.png "jundot/omlx：Apple Silicon 本地 LLM 推理服务器 · README ")

### unslothai/unsloth：本地训练和运行 LLM 与扩散模型

[unslothai/unsloth 在 GitHub 上持续更新](https://github.com/unslothai/unsloth)，提供本地微调和推理的统一界面，今日已支持 Qwen4、MiniMax-H3、Gemma 4、FLUX 等模型🛠️。今日新增 175 颗星，总星标数接近 81,000。想在消费级显卡上快速跑通最新模型微调的研究者和开发者，可以把这里作为第一站。


![unslothai/unsloth：本地训练和运行 LLM 与扩散模型 · README 展示图](https://raw.githubusercontent.com/unslothai/unsloth/main/images/unsloth-desktop-qwen4.png "unslothai/unsloth：本地训练和运行 LLM 与扩散模型 · README 展示图")

---
## **◉ 社媒精选**

### 向阳乔木科普 Qwen4 命名规则

**Qwen4-35B-A3B 的名字本身就是一份参数说明书。** 向阳乔木在 [X 上发帖](https://x.com/vista8/status/2128895470613516542)解释了命名逻辑：35B 指 350 亿总参数，A3B 指每次推理时激活 30 亿参数🔍。这个区别对本地部署影响直接，激活参数量决定每次推理的计算开销，不等于需要加载的权重总量。帖子评论显示开源社区对该模型反应积极。

![Qwen4-35B-A3B 开源，开源社区反馈不错。 模型命名小科普（知道的忽略）： Qwen ](https://pbs.twimg.com/media/HYta9EsbMAA4WB_.jpg "Qwen4-35B-A3B 开源，开源社区反馈不错。 模型命名小科普（知道的忽略）： Qwen ")

## **❓ 相关问题**

### 我用 Codex 写代码，回复总是术语堆砌，有办法改善吗？

**目前没有官方提供的统一修复方式，调整 AGENTS.md 中的回复风格要求是当前可行的方向。** 根据 [V2EX 帖子中的用户实测](https://www.v2ex.com/t/1262194#reply2)，在 AGENTS.md 里写明"用口语化表达""避免自造术语"后有一定改善效果，但并不彻底。Codex 更适合用于代码生成和任务拆解类工作；如果你主要需要清晰的技术说明和文档，Claude 或标准 ChatGPT 聊天的回复风格通常更自然。

原账号能用、会员快到期，再看[爱窝啦·AI账号店的 ChatGPT Pro 200刀档 充值续费（月卡）](https://www.aivora.cn/products/chatgpt-pro-20x-renewal-monthly)的续费说明。