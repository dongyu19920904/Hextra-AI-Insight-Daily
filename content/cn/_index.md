---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/5
breadcrumbs: false
next: /2026-12/2026-12-05
description: "EwokOS开源兼容三家GPU的CUDA层，实测大模型推理最高比官方快近50%。 从开源模型到密钥管理工具，共同变化是开放阵营在补齐生态短板追近闭源。 今天先看EwokOS实测和M4限流反馈，再决定是否迁移部署方案。"
cascade:
  type: docs
---

## **今日摘要**

```
EwokOS开源兼容三家GPU的CUDA层，实测大模型推理最高比官方快近50%。
从开源模型到密钥管理工具，共同变化是开放阵营在补齐生态短板追近闭源。
今天先看EwokOS实测和M4限流反馈，再决定是否迁移部署方案。
```

## **🔥 今日焦点 TOP 10**

### 1. EwokOS把三家GPU的CUDA兼容层一次开源

**CUDA护城河被撬了一角。** 据 36氪报道，[EwokOS项目兼容英伟达、高通、博通三家GPU](https://www.36kr.com/p/4098646793979145)，配套框架直接命名为KUDA。这项工作持续 **8年**，累计约 **60万行** 自研代码 🔧。项目公布的实测显示，大模型推理最高比官方TensorRT Edge-LLM快近50%。苦于CUDA锁定的开发者，可以去仓库翻一翻KUDA框架的兼容情况。

![EwokOS开源CUDA兼容框架与KUDA实测](https://img.36krcdn.com/hsossms/20261205/v2_a086916c07ec47d99ef71598d1484a99@000000_oswg63774oswg604oswg620_img_000?x-oss-process=image/format,jpg/interlace,1 "EwokOS开源CUDA兼容框架与KUDA实测")

---

### 2. MiniMax M4亮出2.74万亿参数百万上下文

**国产大模型参数再冲高。** 据 AIBase 报道，[M4总参数2.74万亿、激活660亿](https://www.aibase.com/zh/news/32718)，支持百万上下文与多模态输入。报道提到稀疏注意力把显存降至 **四分之一**，华为950DT推理速度超出的倍数为亮点之一 🧠。输入价格每百万Token **5元**，混合单价不足0.8元。重度用户建议先小量试跑，再决定是否入长期套餐。

![MiniMax M4参数与能力概览](https://upload.chinaz.com/2026/1204/6393197245501582558147558.jpg "MiniMax M4参数与能力概览")

---

### 3. M4实测被频繁限流，用户称套餐烧得快

**上线即限流，口碑两极分化。** 掘金用户甲维斯的[M4实测被频繁限流，用户称套餐烧得快](https://juejin.cn/post/7715067232682770474)显示，年订阅账号多次触发 **429错误**。他判断套餐消耗速度与Kimi相当，但能力对比尚无定论 ⚠️。作者六个月前的旧订阅正是M4发布前买入的低价档。考虑升级的用户，建议先用**免费额度跑压测**，再决定要不要续费。

![MiniMaxM4不用试了，已经用不起了！](https://p6-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/301570fdfe484a04963c8b18be70f52d~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg55Sy57u05pav:q75.awebp?rk3s=f64ab15b&x-expires=1796966157&x-signature=rZhtKX1SG5FEL6Xobt6KSOL3y6g%3D "MiniMaxM4不用试了，已经用不起了！")

---

### 4. Qwen4-35B-A3B开放权重，激活仅30亿

**阿里推出新一代开放权重模型。** 💻 [Hugging Face模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B)写明，这是带视觉编码器的混合专家模型，每token激活 **30亿参数**。原生上下文长度为 **104万token**，官方列出vLLM、SGLang等兼容引擎 🖼。激活参数不等于本地装载占用，实际速度还受量化和推理软件影响。想本地部署的开发者，可以先从模型卡核对配置需求。


![Qwen4-35B-A3B开放权重，激活仅30亿 · 原文封面](https://cdn-thumbnails.huggingface.co/social-thumbnails/models/Qwen/Qwen4-35B-A3B.png "Qwen4-35B-A3B开放权重，激活仅30亿 · 原文封面")

---

### 5. 开放权重模型落后闭源约两到六个月

**差距有了量化口径。** Raschka 在博客中用 [开放权重模型落后闭源约两到六个月](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)，从开放模型发布日向前找同分的闭源模型。以12月3日为截面，Kimi K3.1 Pro对应 **93天前** 的闭源水平 📊。Amazon Ergo的323分对应 **177天前** 的水平。该口径不含实验室内部模型和部署成本，选型时不宜直接套用。


![开放权重模型落后闭源约两到六个月 · 原文配图](https://sebastianraschka.com/images/blog/2026/how-far-behind-are-open-weight-models/open-weight-model-lag.webp "开放权重模型落后闭源约两到六个月 · 原文配图")

---

### 6. Vertex AI用户被追讨约7.6万加元账单

**预算告警没拦住超支。** 一位用户在Reddit帖中写明，[通宵任务跑爆了286加元预算的告警设置](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/)。他称收到第一封异常邮件时，费用已达约 **4.92万加元** 💸。已付8,600加元后仍被追讨 **63,896加元**，申诉被拒且账号暂停。跑云端任务的团队，今天值得检查预算告警和支出上限是否分开配置。

---

### 7. 一人带编程代理五个月攒出30万行代码

**AI包办杂活，判断还是自己的。** James Stryker在 [离职创业的复盘博客](https://drawsolve.com/blog/building-with-ai) 中记录，五个月里积累了约 **30万行** 代码，网站和支付部分进展最快。他把工程计算流程从 **89步** 减到15步，核心物理建模条件仍由自己把关 🤖。行数和效果都是作者自述，不能据此推算普遍生产力。做独立产品的开发者，可以参考他区分"模型能干"和"人必须管"的边界划法。


![一人带编程代理五个月攒出30万行代码 · 原文配图](https://drawsolve.com/static/platform/blog-building-with-ai-cover.png?v=35d32dc9cbf7 "一人带编程代理五个月攒出30万行代码 · 原文配图")

---

### 8. Gemini 4 Live原生音频模型开始推送

**Google的音频对话换代了。** Google AI 官方账号在推文中介绍，[Gemini 4 Live原生音频模型开始推送](https://x.com/GoogleAI/status/2128874428620505359)，速度更快、多语言对话更自然 🔊。帖子还提到 **Gemini 4 Neon** 已在搜索中面向Google AI Pro和Ultra订阅用户全球推送。做语音场景的开发者，可以关注这批模型的多语言实测表现。

---

### 9. Cognition融资30亿美元估值780亿美元

**编程代理赛道又涌入大钱。** Gorden Sun 转述 Cognition 官方公告，[Devin所属的公司完成超30亿美元融资](https://x.com/Gorden_Sun/status/2128670847036797348)，估值 **780亿美元**，领投方包括Founders Fund等。官方称日合并PR数增长 **95%**，年化收入从9亿涨至超14亿美元 📈。Gorden Sun 还推测Kimi的后训练已由Devin接手，这部分是个人判断，非官方说法。数字来自公司自述，未经独立核实。

![Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso](https://pbs.twimg.com/media/HYok9bdWcAAKyaD?format=png&name=orig "Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso")

---

### 10. AI融资圈的四条隐性门槛被博主写出来

**投资人的潜规则被摆上台面。** AI探索指南频道整理了[国内AI融资的四条不成文规律](https://t.me/aigc1024/27810)：没有增长人才的团队难拿国内资金，部分国资引导基金只投在校生 📄。博主还提到国内基金求确定性，硅谷基金追想象空间。这些是个人观察，非创投机构统计，创业者对照参考即可。

---

## **⚡ 产品与功能更新**

### 豆包把AI同事做进通讯录和审批流

**AI同事开始进入组织架构了。** 📌 据量子位报道，[豆包工作AI同事可加入团队通讯录、参与审批流程](https://www.qbitai.com/2026/12/514978.html)，全组共用一个账号协作 🗂。报道描述这是"团队共用的领先形态"，具体开放范围未在素材中注明。国内团队可以先看看这种企业内嵌形态是否契合已有审批流。

---
## **◎ 行业变化与个人影响**

### Codex说黑话惹翻开发者，提示词治标不治本

**说人话成了开发者的真实需求。** V2EX上一位开发者发帖，[列出Codex回复中频繁出现的术语腔](https://www.v2ex.com/t/1262194#reply2)，例如把"接口返回"写成"回报"、把"创建任务"写成"建档" 💬。他试过在AGENTS.md里写明要求，有效果但不治本。这个问题不是Codex独有，重度用户可以把自己的术语对照表写进系统提示，测测能压住多少。

---
## **⌘ 开源 TOP 项目**

### Infisical/infisical：管好密钥和代理权限

**多Agent环境下的密钥管理有了开源方案。** [Infisical/infisical已公开核心代码](https://github.com/Infisical/infisical)，用于统一保护密钥、证书和AI代理的访问权限 🔒。当日新增 **66** 星，总星 **31,521**。跑多个Agent服务的团队，可以用它集中管控密钥泄露风险，替代散落在各服务里的环境变量。

### thesysdev/openui：生成式UI开放标准

**Agent界面有了统一接口规范。** [thesysdev/openui已公开核心代码](https://github.com/thesysdev/openui)，定位是生成式UI的开放标准 🧩。当日新增 **231** 星，总星 **17,506**。做Agent前端的开发者，值得跟进这套标准接口，看它能否减少跨框架的界面兼容成本。

![thesysdev/openui：生成式UI开放标准 · README 展示图](https://raw.githubusercontent.com/thesysdev/openui/main/assets/banner.png "thesysdev/openui：生成式UI开放标准 · README 展示图")

### ChromeDevTools/chrome-devtools-mcp：给编程代理的浏览器工具

**编程代理可以直接操控Chrome开发者工具了。** 💻 [ChromeDevTools/chrome-devtools-mcp已公开代码](https://github.com/ChromeDevTools/chrome-devtools-mcp)，把Chrome DevTools能力开放给编程代理使用 🛠。当日新增 **158** 星，总星 **60,719**。需要让Agent自己调试网页或抓取DOM的团队，可以把它接进工作流试试。

---
## **◉ 社媒精选**

### 向阳乔木科普35B和A3B命名逻辑

**模型名字一次看懂。** 📦 向阳乔木在推文中解释，[Qwen4-35B-A3B的命名拆开来看](https://x.com/vista8/status/2128895470613516542)：35B是总参数350亿，A3B指每次推理只激活30亿参数 🏷。他提到开源社区对这款模型反馈不错。挑开源模型时，激活参数才是实际算力账的关键一环，不要只看总参数。

![Qwen4-35B-A3B 开源，开源社区反馈不错。 模型命名小科普（知道的忽略）： Qwen ](https://pbs.twimg.com/media/HYta9EsbMAA4WB_.jpg "Qwen4-35B-A3B 开源，开源社区反馈不错。 模型命名小科普（知道的忽略）： Qwen ")

### Anthropic公开预训练loss趋势曲线

**前沿进展有了公开刻度。** Anthropic 官方账号发帖，首席科学家 Jared Kaplan [分享了Anthropic模型的预训练loss趋势](https://x.com/AnthropicAI/status/2128932614069444731)，并讨论用loss衡量前沿推进速度的优缺点 📉。这是继OpenAI公开类似数据后，Anthropic跟进的一次公开。详细分析放在Anthropic研究页面，感兴趣的读者可以对照两家的曲线比较。

![Anthropic预训练loss趋势与前沿衡量讨论](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "Anthropic预训练loss趋势与前沿衡量讨论")

### 梦琪_Monica判断personal agent靠避坑赢

**这类产品拼的是别翻车。** 梦琪_Monica 在即刻分享了[对谈Instinct创始人noah后的思考](https://m.okjike.com/originalPosts/6b1222ce898b555daca47934)：personal agent是bad case驱动的业务，信任一旦受损就很难修复 🧭。她同时对这类产品进入双边市场叙事持悲观态度，认为激励兼容难做。做Agent产品的团队，可以把信任损耗当成比增长更优先的核心指标。

## **😄 AI趣闻**

### 换粉还要发郑重声明
有位网友宣布，经过许多个日夜的思考，他正式加入 **MiniMax** 粉丝团，还祝 **Kimi、GLM 和 DeepSeek** 的开源模型一切顺利，并声明自己从未称呼 IO 为“牢闫”📦。这条 [郑重宣布转粉海螺的声明](https://m.okjike.com/reposts/6b1199199ef00f0e302763e8) 转发时只配了三个字：**sota 了**。追个 AI 模型，搞得跟转会官宣一样。

![换粉还要发郑重声明 · 原文配图](https://cdnv2.ruguoapp.com/FpRCicIQ3X1LNuV6yICRLzJvlEaIv3.jpg?imageMogr2/auto-orient/thumbnail/300x2000%3E/quality/70/interlace/1 "换粉还要发郑重声明 · 原文配图")

## **❓ 相关问题**

### Codex 用来接进自己的工具，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://www.v2ex.com/t/1262194#reply2)；能否用，要看自己的账号界面。要用 API 接入，可对照[爱窝啦·AI账号店的 Claude/Gemini/Codex 三合一](https://www.aivora.cn/products/claude-gemini-codex-relay-credit-packages)的模型列表；中转不是官网会员。