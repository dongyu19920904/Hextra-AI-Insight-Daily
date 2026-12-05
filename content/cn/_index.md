---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/5
breadcrumbs: false
next: /2026-12/2026-12-05
description: "DeepSeek 划定三级开源风险门槛，Qwen4 百万上下文权重同日落地，今天开源层面的动作密度很高。 闭源领先开源约两到六个月、Cognition 估值升至 780 亿、Anthropic 公开损失曲线，头部实验室在加速拉开纵深且开始主动透明化进展节奏。 今天先核实 Qwen4-35B-A3B…"
cascade:
  type: docs
---

## **今日摘要**

```
DeepSeek 划定三级开源风险门槛，Qwen4 百万上下文权重同日落地，今天开源层面的动作密度很高。
闭源领先开源约两到六个月、Cognition 估值升至 780 亿、Anthropic 公开损失曲线，头部实验室在加速拉开纵深且开始主动透明化进展节奏。
今天先核实 Qwen4-35B-A3B 的实际显存需求再决定是否本地部署，用 Vertex AI 跑批量任务的开发者今天就应检查是否启用了硬性支出上限。
```

## **🔥 今日焦点 TOP 10**

### 1. DeepSeek 首次公开开源模型三级风险门槛

**开源不再无条件。** [DeepSeek《AI系统性风险管理政策摘要》](https://www.36kr.com/p/4097103784330247)划出 L1—L3 三级风险机制：L1 可直接开源，L2 需满足额外条件，L3 须有书面安全裕度，剩余风险不可接受时不得发布。文件同步披露已设立不少于 7 人的 **AI科技伦理委员会**，负责监督执行。这意味着 **DeepSeek** 未来每次通用模型发布🔒，都需要先通过此评级，外部研究者也能以此预判哪类权重可能永远不会出现。

![DeepSeek 三级风险分级机制示意](https://img.36krcdn.com/hsossms/20261204/v2_5428f4634d3e439da912deb7ae2835de@5091053_oswg256889oswg1080oswg387_img_000?x-oss-process=image/format,jpg/interlace,1 "DeepSeek 三级风险分级机制示意")

---

### 2. Qwen4-35B-A3B 开源：百万 token 上下文多模态 MoE

**阿里开源新旗舰。** [Qwen4-35B-A3B 模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B)显示，主体 **350 亿**参数、运行时每 token 激活约 30 亿，支持文本、图像、视频输入，原生上下文窗口达 **1,048,576 token**。权重以 Apache-2.0 授权发布，兼容 vLLM、SGLang、llama.cpp 等主流引擎。本地部署前需注意：激活 3B 是执行时主体参数规模，含嵌入层🔧在内总权重约 56B，实际显存需求远高于字面数字。


![Qwen4-35B-A3B 开源：百万 token 上下文多模态 MoE · 原文封面](https://cdn-thumbnails.huggingface.co/social-thumbnails/models/Qwen/Qwen4-35B-A3B.png "Qwen4-35B-A3B 开源：百万 token 上下文多模态 MoE · 原文封面")

---

### 3. 开放权重模型落后闭源约 2—6 个月

**差距有据可查了。** 📊 研究者 Sebastian Raschka [在个人博客](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)采用 Artificial Analysis Progress Index v1，以 12 月 3 日为截面逐模型测算公开发布时间差：Kimi K3.1 Pro 对应 **93 天**，Amazon Ergo 对应 **177 天**。方法本身不纳入部署成本、内部模型或具体业务任务，属于固定指数上的时间差描述。开发者在选型时可以把这个区间当作保守参考，而非绝对结论。


![开放权重模型落后闭源约 2—6 个月 · 原文配图](https://sebastianraschka.com/images/blog/2026/how-far-behind-are-open-weight-models/open-weight-model-lag.webp "开放权重模型落后闭源约 2—6 个月 · 原文配图")

---

### 4. Google 一周发布 CellGemma、MedGemma 2 等五款模型

**谷歌密集更新医疗与音频方向。** [Google AI 官方账号周报帖](https://x.com/GoogleAI/status/2128874428620505359)列出本周五项发布：**CellGemma** 预测人类细胞对药物的反应，MedGemma 2 定位为最强**开放医疗模型**，均基于 Gemma 4 构建；Gemini 4 Live 和 Gemini 4 Live Translate 为原生音频模型🔊，主打多语言实时对话。Gemini 4 Neon 已开始向 Google AI Pro 和 Ultra 订阅用户全球推送搜索功能。上述发布均来自 Google AI 官方账号，具体能力边界以各产品官方文档为准。

---

### 5. Patel 建议：内部模型先对外公开部署 90 天再参与下一代研发

**公开部署先行，能力差距透明化。** Dwarkesh Patel 在[个人文章](https://www.dwarkesh.com/p/no-internal-external-gap)回应 Amodei 的 AI 递归自我改进等待期设想，建议在等待期内同步向外部用户**开放同等能力版本**，时间不少于 **90 天**。他的核心担忧是：内外能力差距扩大会让公众和监管机构缺乏观察窗口，领先实验室因此更容易扩大优势📄。这是一项政策倡议，关于实验室内部能力差距的具体判断含有推测成分。

---

### 6. Vertex AI 预算告警延迟 10 小时，用户收到约 7.6 万加元账单

**云端预算告警不等于支出上限。** 一位用户在 [Reddit 帖子](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/)自述，9 月底在 Vertex AI 跑通宵任务时，初创公司抵扣额度耗尽，286 加元预算的多档通知均未按预期触发，发现时费用已达约 **4.92 万加元**，最终收到**约 7.6 万**加元的账单并被送交催收。Google Cloud 文档将普通预算通知与支出上限明确区分，前者不会直接阻止费用产生。公开帖子无法独立核实账单细节或双方责任，但对用 Vertex AI 跑批量任务的开发者来说，核查所用服务是否支持硬性支出上限⚠️，今天就值得做一遍。

---

### 7. MiniMax M4 上线但用户频繁遭遇 429 限流

**有能力，但配额卡住了用量。** 💻 一位年订阅用户在[掘金实测文章](https://juejin.cn/post/7715067232682770474)中记录，MiniMax M4 发布后反复触发 **429 错误**，消耗速度他认为已与 Kimi 相当。M4 距离上一款旗舰模型**发布间隔约六个月**，作者的测试无法反映所有账号的配额状态。对计划迁移到 M4 的开发者，建议先用小批量任务确认实际可用配额再扩量。

![MiniMaxM4不用试了，已经用不起了！](https://p6-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/301570fdfe484a04963c8b18be70f52d~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg55Sy57u05pav:q75.awebp?rk3s=f64ab15b&x-expires=1796966157&x-signature=rZhtKX1SG5FEL6Xobt6KSOL3y6g%3D "MiniMaxM4不用试了，已经用不起了！")

---

### 8. 独立开发者用 AI 代理把工程计算流程从 89 步减到 15 步

**核心判断仍需人工把关。** James Stryker 在[DrawSolve 博客](https://drawsolve.com/blog/building-with-ai)描述，五个月内用编程代理积累**约 30 万**行代码，并在第二周将工程计算流程从 89 步压缩至 **15 步**。他的观察是：常规代码生成快，但在物理建模的关键判断节点🔧，他经常要阻止模型用复杂度掩盖原问题。这是单一项目的作者自述，耗时与代码行数不能直接推导普遍生产率变化，但对做领域工具的独立开发者有参考价值。


![独立开发者用 AI 代理把工程计算流程从 89 步减到 15 步 · 原文配图](https://drawsolve.com/static/platform/blog-building-with-ai-cover.png?v=35d32dc9cbf7 "独立开发者用 AI 代理把工程计算流程从 89 步减到 15 步 · 原文配图")

---

### 9. 宝玉转发：MiniMax 创始人晒 Token 额度重置实体按钮

**这个按钮是真实存在的。** 宝玉在[宝玉转发：MiniMax 创始人晒 Token 额度重置实体按钮](https://x.com/dotey/status/2128901941186936917)中引用 **MiniMax** CEO Ronny He 的原帖：他持有 AI Passport，并用 MiniMax Code 和 M4 自制了一个可发送 Reset Card 的小装置，用于手动重置 **Token** 额度🔄。这是 MiniMax 付费通行证权益的一次现场展示，实体按钮的制作依赖 AI Passport 访问权限，普通订阅用户能否获得相同重置能力以官方说明为准。

![MiniMax 创始人自制 Token 额度重置装置](https://pbs.twimg.com/media/HYsSeKyaAAAhHOr?format=jpg&name=orig "MiniMax 创始人自制 Token 额度重置装置")

---

### 10. Personal agent 是靠避免出错定胜负的赛道

**负向优化，不是正向差异化。** 梦琪_Monica 在[即刻](https://m.okjike.com/originalPosts/6b1222ce898b555daca47934)分享收听 Instinct 创始人播客后的判断：**personal** agent 各家要做的事高度重合，核心竞争力是"**信任**"，意味着产品策略以尽量不出错为第一优先，而非构建有杠杆的差异化。她对 agent 双边市场模式持保守态度，认为如何激励服务提供者配合 agent 分发逻辑仍未解决📄。这是创业者的个人观察，提供了一个评估 personal agent 产品路径的具体视角。

---

## **⚡ 产品与功能更新**

### 豆包 AI 同事进通讯录、走审批，团队共用成新形态

**豆包把 AI 同事接入了企业工作流。** 量子位[报道](https://www.qbitai.com/2026/12/514978.html)显示，豆包工作版新形态支持将 AI 同事加入企业通讯录并参与审批流程，整个团队可以共用同一个 AI 角色🤝。这是 AI 助手从个人工具向团队成员身份过渡的一次产品尝试。对正在评估企业 AI 工具的团队，可以关注审批接入的具体权限范围是否与现有系统兼容。

---

### Codex 回复偏向技术术语，用户寻求"说人话"的调教方法

**Codex 在编码场景会切换到高密度技术语言。** 一位用户在 [V2EX 帖子](https://www.v2ex.com/t/1262194#reply2)中整理了 Codex 回复与普通表达的对照表，并指出在 `AGENTS.md` 里写明要求有一定效果但治标不治本。Codex 与 ChatGPT 聊天在语言风格上存在明显差异📝，这影响开发者阅读和审查输出的效率。正在用 Codex 做代码审查或文档生成的团队，可以尝试在 `AGENTS.md` 中加入明确的输出格式约束，观察改善幅度。

---
## **◎ 行业变化与个人影响**

### Cognition 完成 30 亿美元融资，估值升至 780 亿美元

**Devin 所属公司估值跃升至 780 亿美元。** Gorden Sun 在[推文](https://x.com/Gorden_Sun/status/2128670847036797348)转述 Cognition 官方公告：本轮融资由 Founders Fund、General Catalyst 等机构领投，官方披露的年化营收从 9 亿美元增长至 **14 亿美元以上**，日均合并 PR 数量较 9 月增长 **95%**。上述数字来自 Cognition 官方账号，转述帖子还提及 Devin 已接手 Kimi 后训练并推出 SWE 2.1，但该部分信息来源于社媒转述，尚需独立核实。对软件工程代理市场的从业者📄，这轮融资规模意味着头部玩家在基础设施和模型迭代上的投入仍在加速。

![Cognition 融资公告截图](https://pbs.twimg.com/media/HYok9bdWcAAKyaD?format=png&name=orig "Cognition 融资公告截图")

---
## **⌘ 开源 TOP 项目**

### Infisical/infisical：统一管理密钥与 AI 智能体权限

[Infisical 已公开全部核心代码](https://github.com/Infisical/infisical)，支持密钥、证书、访问权限和 AI 智能体的集中管控🔒。今日新增 66 Stars，总计超 31,000 Stars。对在生产环境部署多个 AI 服务的团队来说，用同一个平台统一管理 API 密钥和智能体权限，比分散配置更容易审计和轮换。

---

### thesysdev/openui：生成式 UI 的开放协议框架

[thesysdev/openui](https://github.com/thesysdev/openui) 定位为生成式 UI 的开放标准，让 AI 生成的界面组件遵循统一协议而非各家私有格式🖥️。今日新增 231 Stars，总计超 17,000 Stars，是本日日榜新增最多的 AI 相关项目。对在产品里集成 AI 生成 UI 的前端开发者，这个协议层可以减少跨框架适配的重复工作。


![thesysdev/openui：生成式 UI 的开放协议框架 · README 展示图](https://raw.githubusercontent.com/thesysdev/openui/main/assets/banner.png "thesysdev/openui：生成式 UI 的开放协议框架 · README 展示图")

---

### BitterSecurity/Decepticon：红队自动化测试智能体

[BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) 是一个针对 AI 系统的红队自动化智能体，用 Python 编写，可用于授权范围内的对抗性测试🔴。今日新增 28 Stars，总计超 7,000 Stars。适合负责 AI 系统安全评估的研究者和红队工程师，使用前须确认目标系统在授权测试范围内。

---
## **◉ 社媒精选**

### Anthropic 首席科学家公开预训练损失曲线

**Anthropic 跟进 OpenAI 披露了自家的预训练损失趋势。** Anthropic [官方账号](https://x.com/AnthropicAI/status/2128932614069444731)发帖，首席科学家 Jared Kaplan 分享了 Anthropic 模型的预训练损失走势，并讨论了以损失衡量前沿能力进展的优势与局限📊。原文链接指向 Anthropic 研究博客，这次披露的背景是 OpenAI 此前公开了同类数据，两家相继透明化能力进展节奏。对关注实验室能力对比的研究者，可以把这份损失曲线与 Raschka 的指数时间差分析放在一起参考。

![Anthropic 预训练损失曲线](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "Anthropic 预训练损失曲线")

---

## **😄 AI趣闻**

### 昨天还在骂，今天已经入坑了

有人在即刻发了一条[措辞严谨的声明，否认曾经诋毁 MiniMax](https://m.okjike.com/reposts/6b1199199ef00f0e302763e8)，顺带宣布自己是**海螺两年老粉**，经过许多个日夜的思考，决定正式加入粉丝团📦。**Kimi、GLM、DeepSeek** 被统一送上了一句"祝开源顺利"。评论区只有两个字的回复：**"sota了"**。

![昨天还在骂，今天已经入坑了 · 原文配图](https://cdnv2.ruguoapp.com/FpRCicIQ3X1LNuV6yICRLzJvlEaIv3.jpg?imageMogr2/auto-orient/thumbnail/300x2000%3E/quality/70/interlace/1 "昨天还在骂，今天已经入坑了 · 原文配图")

## **❓ 相关问题**

### Codex 回复总是"机器腔"，有办法让它说人话吗？

**在系统提示里直接要求用口语输出，是目前最快见效的起步。** 有开发者在 [V2EX 的讨论](https://www.v2ex.com/t/1262194#reply2) 中提到，AGENTS.md 写了要求有点效果但不治本。想在 ChatGPT 里对比体验表达风格的，可以看 [爱窝啦·AI账号店的 ChatGPT Plus｜成品号【月卡】](https://www.aivora.cn/products/cheng-pin-hao-yue-ka)，这是独立成品号，不是旧号续费。