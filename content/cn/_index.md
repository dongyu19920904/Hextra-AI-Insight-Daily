---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/5
breadcrumbs: false
next: /2026-12/2026-12-05
description: "Anthropic 半年追踪逾600名重度用户，发现高依赖者的能力感与自我认知走低。 阿里、MiniMax、Google 同日推新模型，但限流、延迟告警、开源差距等工程问题一并浮出。 今天先看第3条开源落后时间差和第5条云账单预警，再决定对新模型押注多重。"
cascade:
  type: docs
---

## **今日摘要**

```
Anthropic 半年追踪逾600名重度用户，发现高依赖者的能力感与自我认知走低。
阿里、MiniMax、Google 同日推新模型，但限流、延迟告警、开源差距等工程问题一并浮出。
今天先看第3条开源落后时间差和第5条云账单预警，再决定对新模型押注多重。
```

## **🔥 今日焦点 TOP 10**

### 1. Anthropic 半年追踪重度用户能力感下滑

**重度用户能力感在下滑。** 据36氪报道，Anthropic 发布了[一份追踪半年的 47 页研究报告](https://www.36kr.com/p/4097344692798722)。3 月招募 **2000 余名**付费用户，半年后回访 **624 人**📊。生活满意度整体偏好，但高依赖用户的能力感与自我认知走低。常用 Claude 做深度思考的人，可以对照自查一次。

![Anthropic AI使用与幸福感研究报告](https://img.36krcdn.com/hsossms/20261204/v2_35056fe5139f486d9f5f56a2091e138c@000000_oswg178727oswg1080oswg645_img_000?x-oss-process=image/format,jpg/interlace,1 "Anthropic AI使用与幸福感研究报告")

---

### 2. Qwen4-35B-A3B 开放权重原生百万上下文

**阿里开源了新旗舰。** [Qwen4-35B-A3B 开放权重原生百万上下文](https://huggingface.co/Qwen/Qwen4-35B-A3B)，主体 **350 亿**参数，每 token 激活约 **30 亿**🖼️。原生上下文 **1,048,576 token**，支持文本、图像和视频输入。兼容 vLLM、SGLang 等主流引擎。百万窗口不等于所有部署都能跑满，显存占用看量化版本。


![Qwen4-35B-A3B 开放权重原生百万上下文 · 原文封面](https://cdn-thumbnails.huggingface.co/social-thumbnails/models/Qwen/Qwen4-35B-A3B.png "Qwen4-35B-A3B 开放权重原生百万上下文 · 原文封面")

---

### 3. 开放权重模型落后闭源两到六个月

**开源模型仍差闭源一截。** Sebastian Raschka 用 Progress Index 估算了[开放权重模型的发布时间差](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)。以 12 月 3 日为截面，Kimi K3.1 Pro 落后 **93 天**，Amazon Ergo 落后 **177 天**📏。该口径只算固定指数，不含部署成本。选开源方案的团队，可拿它当能力预期基线。


![开放权重模型落后闭源两到六个月 · 原文配图](https://sebastianraschka.com/images/blog/2026/how-far-behind-are-open-weight-models/open-weight-model-lag.webp "开放权重模型落后闭源两到六个月 · 原文配图")

---

### 4. MiniMax M4 首日实测频繁 429 限流

**M4 上市即限流。** 掘金博主实测发现[订阅账号在测试中反复触发 429 限流](https://juejin.cn/post/7715067232682770474)🚫。消耗速度被指接近 **Kimi 同档**套餐。M4 距上一代旗舰已隔 **6 个月**。想测评的开发者建议错峰，或先用小批量任务验证可用性。

![MiniMaxM4不用试了，已经用不起了！](https://p6-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/301570fdfe484a04963c8b18be70f52d~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg55Sy57u05pav:q75.awebp?rk3s=f64ab15b&x-expires=1796966157&x-signature=rZhtKX1SG5FEL6Xobt6KSOL3y6g%3D "MiniMaxM4不用试了，已经用不起了！")

---

### 5. Vertex AI 告警迟到十小时账单 7.6 万加元

**预算告警没拦住账单。** 一位 Reddit 用户发帖称[通宵任务的费用告警延迟约 10 小时](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/)⚠️。第一封异常邮件到达时，费用已达约 **4.92 万加元**。总账单口径约 **7.6 万加元**。这是单方陈述，责任无法独立核实。跑无人值守任务前，先分清预算通知与支出上限。

---

### 6. 社区称 M4 对国产卡推理优化很猛

**M4 的推理成本被看好。** 即刻用户橘AI 分析称[3T 级模型被做到 Terra 级价格](https://m.okjike.com/originalPosts/6b120d81545a6a39a8262a05)🔧。他还认为 M4 学到了 Opus 5.5 的**前端审美**。作者预判它可能成为**今年最好的开源模型**。以上为个人观察，不是官方基准数据。

---

### 7. 独立开发者五个月攒下 30 万行代码

**AI 包办杂活，判断靠自己。** James Stryker 在博客记录了[用编程代理开发五个月的完整过程](https://drawsolve.com/blog/building-with-ai)✍️。他累计约 **30 万行**代码，流程从 89 步减到 **15 步**。网站、登录、支付进展快。物理建模的核心判断，仍要靠人阻止模型堆复杂度。这是作者自述，不能推导普遍生产率。


![独立开发者五个月攒下 30 万行代码 · 原文配图](https://drawsolve.com/static/platform/blog-building-with-ai-cover.png?v=35d32dc9cbf7 "独立开发者五个月攒下 30 万行代码 · 原文配图")

---

### 8. MiniMax 联创晒出 Token 重置实体按钮

**Token 重置做成了实体按钮。** 宝玉在推文中介绍，[MiniMax 联创晒出 Token 重置实体按钮](https://x.com/dotey/status/2128901941186936917)🎛️。搭建过程由 **MiniMax Code** 和 M4 协助完成。按一下就能发送 Token **Reset Card**。该装置目前只是展示，额度仍由官方渠道管理。

![MiniMax Token重置实体按钮展示](https://pbs.twimg.com/media/HYsSeKyaAAAhHOr?format=jpg&name=orig "MiniMax Token重置实体按钮展示")

---

### 9. Google 发 CellGemma 与 MedGemma 2 两款模型

**Google 连发两款医疗模型。** Google AI 官方账号周报介绍，[CellGemma 可预测细胞对药物的反应](https://x.com/GoogleAI/status/2128874428620505359)，基于 **Gemma 4** 构建🔬。MedGemma 2 定位为最强医疗开放模型。Gemini 4 Neon 同步向 **Pro 和 Ultra** 订阅用户全球推送。具体开放渠道以官方文档为准。

---

### 10. 创业者谈个人代理胜负靠 bad case

**个人代理拼的是不出事。** 梦琪听 Instinct 创始人对谈后写道，[这类产品的核心是信任，bad case 极伤信任](https://m.okjike.com/originalPosts/6b1222ce898b555daca47934)🤝。各家公司要做的事高度重合，**差异化空间很小**。她认为这是 Instinct 拿到 **10b 估值**叙事的原因之一。以上为个人观点的转述整理。

---

## **⚡ 产品与功能更新**

### 豆包 AI 同事能进通讯录走审批

**豆包把 AI 塞进了组织架构。** 据[量子位的报道](https://www.qbitai.com/2026/12/514978.html)，这款工作 AI 可进入通讯录并参与审批流转👥。全组共用同一个 AI 角色。评估企业 AI 工具的团队，可关注权限与流程接入细节。

---
## **◎ 行业变化与个人影响**

### Codex 回复像转码开发者求说人话

**Codex 说话太机器。** V2EX 有用户整理了[Codex 用系统术语代替人话的案例](https://www.v2ex.com/t/1262194#reply2)📄。典型如「幂等忽略」「保守配置」这类表述。他在 AGENTS.md 写入要求后，改善仍然有限。写接口文档的开发者，可在提示词里附上目标读者示例。

---
## **⌘ 开源 TOP 项目**

### Infisical/infisical：密钥与权限管理平台

**AI 代理的钥匙有了管家。** [Infisical 已公开核心代码](https://github.com/Infisical/infisical)，管理密钥、证书和访问权限🔒。今日新增 **66 Stars**，累计 **31,550 Stars**。把代理接入生产的团队，可用它集中管密钥。

---

### thesysdev/openui：生成式 UI 开放标准

**生成式界面有了统一标准。** [openui 仓库定义了生成式 UI 的开放标准](https://github.com/thesysdev/openui)🖥️。今日新增 **231 Stars**，累计 **17,572 Stars**。想让模型直接产前端组件的开发者，值得先读这套标准。


![thesysdev/openui：生成式 UI 开放标准 · README 展示图](https://raw.githubusercontent.com/thesysdev/openui/main/assets/banner.png "thesysdev/openui：生成式 UI 开放标准 · README 展示图")

---

### ChromeDevTools/chrome-devtools-mcp：代理接入 DevTools

**编码代理能直接调 DevTools。** [chrome-devtools-mcp 把开发者工具封装给代理调用](https://github.com/ChromeDevTools/chrome-devtools-mcp)🛠️。今日新增 **158 Stars**，累计 **60,747 Stars**。做网页自动调试的开发者，可以直接集成。

---
## **◉ 社媒精选**

### 向阳乔木拆解 Qwen4 命名里的参数含义

**A3B 不是只有 30 亿参数。** 向阳乔木在推文中拆解了[Qwen4-35B-A3B 的命名规则](https://x.com/vista8/status/2128895470613516542)📐。35B 是总参数 350 亿。A 代表 Active，指每次推理只激活 **30 亿**。这能帮新手区分激活参数与总参数。同类 MoE 模型的命名也可套用这套读法。

![Qwen4-35B-A3B 命名科普配图](https://pbs.twimg.com/media/HYta9EsbMAA4WB_.jpg "Qwen4-35B-A3B 命名科普配图")

---

### Anthropic 首席科学家公开预训练损失曲线

**损失曲线被主动公开了。** Anthropic 官方账号发帖，[Jared Kaplan 分享了自家模型的预训练损失趋势](https://x.com/AnthropicAI/status/2128932614069444731)📉。他还讨论了用 loss 衡量前沿进展的优势与局限。此前 OpenAI 刚公开过同类数据。两家相继交出内部指标，外部研究者多了参照。

![OpenAI’s @merettm recently shared the pretrainin](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "OpenAI’s @merettm recently shared the pretrainin")

---

### Gorden Sun 梳理 Cognition 融资与 Devin 走向

**Devin 母公司估值达 780 亿美元。** Gorden Sun 在推文中称[本轮融资金额超过 30 亿美元](https://x.com/Gorden_Sun/status/2128670847036797348)⚙️。官方自述日均合并 PR 增长 **95%**，年化营收升至逾 **14 亿美元**。这组数字来自公司自述，尚无第三方核实。关注编程代理赛道的读者，可留意其后续动作。

![Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso](https://pbs.twimg.com/media/HYok9bdWcAAKyaD?format=png&name=orig "Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso")

---
## **❓ 相关问题**

### Codex 用来接进自己的工具，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://www.v2ex.com/t/1262194#reply2)；能否用，要看自己的账号界面。要用 API 接入，可对照[爱窝啦·AI账号店的 Claude/Gemini/Codex 三合一](https://www.aivora.cn/products/claude-gemini-codex-relay-credit-packages)的模型列表；中转不是官网会员。