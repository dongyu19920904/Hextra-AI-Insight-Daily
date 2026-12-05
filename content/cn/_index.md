---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/5
breadcrumbs: false
next: /2026-12/2026-12-05
description: "Anthropic 发布 47 页用户追踪报告，重度依赖者的能力感指标在半年内出现下滑。 从开源权重、医疗模型到代码智能体融资，今天多个方向同时在争抢\"让 AI 嵌入真实工作流\"这件事。 先看 Anthropic 报告和 Vertex AI 账单预警，再决定你现有的 AI 依赖方式是否需要调整。"
cascade:
  type: docs
---

## **今日摘要**

```
Anthropic 发布 47 页用户追踪报告，重度依赖者的能力感指标在半年内出现下滑。
从开源权重、医疗模型到代码智能体融资，今天多个方向同时在争抢"让 AI 嵌入真实工作流"这件事。
先看 Anthropic 报告和 Vertex AI 账单预警，再决定你现有的 AI 依赖方式是否需要调整。
```

## **🔥 今日焦点 TOP 10**

### 1. Anthropic 追踪半年：重度用户出现技能退化信号

**部分用户感到"变傻"。** [Anthropic 发布的 47 页报告](https://www.36kr.com/p/4097344692798722)追踪了 624 名 Claude 付费用户，发现重度依赖者的能力感与自我认知指标在半年内出现下滑。样本来自约 2000 名愿意参与问卷的活跃用户，不代表全体。**70%** 受访者第一轮自评生活"**过得好**"，但该数字是自报且样本有选择性偏差。这份报告对重度依赖 AI 写作和分析的从业者值得认真对待🧠。

![Claude 用户幸福感调研数据](https://img.36krcdn.com/hsossms/20261204/v2_35056fe5139f486d9f5f56a2091e138c@000000_oswg178727oswg1080oswg645_img_000?x-oss-process=image/format,jpg/interlace,1 "Claude 用户幸福感调研数据")

---

### 2. Qwen4-35B-A3B 开放权重，支持百万 token 上下文

**阿里开源新旗舰。** 阿里巴巴在 [Qwen4-35B-A3B 开放权重，支持百万 token 上下文](https://huggingface.co/Qwen/Qwen4-35B-A3B)，原生上下文 **1,048,576 token**，采用 Apache-2.0 许可证。架构结合线性注意力与稀疏注意力，**支持文本**、图像和视频输入，兼容 vLLM、SGLang 等推理引擎。每 token 激活 3B 主体参数，本地部署内存需求远高于 3B 模型；实际长上下文效果还受量化和部署环境影响📦。


![Qwen4-35B-A3B 开放权重，支持百万 token 上下文 · 原文封面](https://cdn-thumbnails.huggingface.co/social-thumbnails/models/Qwen/Qwen4-35B-A3B.png "Qwen4-35B-A3B 开放权重，支持百万 token 上下文 · 原文封面")

---

### 3. 开放权重模型落后闭源约两到六个月

**差距有据可查但未缩小。** 研究者 Sebastian Raschka [开放权重模型落后闭源约两到六个月](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html) 测算了开放权重模型的公开发布时间差。以 12 月 3 日截面为基准，Kimi K3.1 Pro 对应的差距是 **93 天**，Amazon Ergo 达到 **177 天**。这个方法只衡量固定指数上的发布时间差，不含部署成本或具体业务表现。需要在闭源和开源之间做选型决策的开发者，可以把这个数字作为参考起点📊。


![开放权重模型落后闭源约两到六个月 · 原文配图](https://sebastianraschka.com/images/blog/2026/how-far-behind-are-open-weight-models/open-weight-model-lag.webp "开放权重模型落后闭源约两到六个月 · 原文配图")

---

### 4. Google 本周推出 CellGemma 和 MedGemma 2

**医疗 AI 双更新。** [Google AI 官方账号公布本周进展](https://x.com/GoogleAI/status/2128874428620505359)：CellGemma 是基于 Gemma 4 构建的**开放模型**，用于预测人类细胞对药物的反应；MedGemma 2 定位为目前最强的**开放医疗模型**。同批发布的还有 Gemini 4 Live 原生音频模型和支持实时多语言对话的 Gemini 4 Live Translate。Gemini 4 Neon 已开始向 Google AI Pro 和 Ultra 订阅用户全球推送🔬。

---

### 5. MiniMax M4 上线即遭 429 限流，调用成本逼近 Kimi

**叫好又叫贵。** [掘金用户测试 MiniMax M4](https://juejin.cn/post/7715067232682770474) 后反映，年订阅账号频繁触发 429 错误，用量消耗速度已达到与 **Kimi** 旗舰档相当的水平。M4 距上一个旗舰模型发布整整 **六个月**，属于该公司长周期更新的罕见节点。图中显示的多次 429 截图是个人测试，不代表所有账号。考虑调用 M4 做批量任务前，建议先用小批量测一下实际可用额度💸。

![MiniMax M4 测试 429 错误截图](https://p6-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/301570fdfe484a04963c8b18be70f52d~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg55Sy57u05pav:q75.awebp?rk3s=f64ab15b&x-expires=1796966157&x-signature=rZhtKX1SG5FEL6Xobt6KSOL3y6g%3D "MiniMax M4 测试 429 错误截图")

---

### 6. Vertex AI 预算告警延迟，用户称收到约 7.6 万加元账单

**告警不等于支出上限。** 一名 **Vertex** AI 用户在 [Reddit 帖子](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/)中描述，通宵任务超额后多档预算通知未及时发出，累计费用约 **7.6 万加元**，账号随后被暂停并转入催收。Google Cloud 文档注明，普通预算通知不会直接阻止费用继续产生。该帖无法独立核实账单细节，双方责任尚不明确。在 Vertex AI 跑无人值守任务前，建议查清[支出上限设置方式](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps)并与普通预算告警分开配置⚠️。

---

### 7. 橘AI：MiniMax M4 对国产卡推理优化值得关注

**用国产卡跑 3T 级模型。** [即刻用户橘AI 点评 M4](https://m.okjike.com/originalPosts/6b120d81545a6a39a8262a05) 时提到三点：一是在算力与蒸馏数据双紧缺的情况下学到了 Opus 5.5 的前端审美；二是对国产 GPU 推理做了专项优化，把 **3T 级别**模型的价格压到 Terra 级别；三是在当前时间节点，M4 有可能成为今年表现最好的开源模型候选。上述判断来自社媒个人观察，DeepSeek V5 Pro 的成本比较是作者推测🔧。

---

### 8. 独立开发者用 AI 把 89 步工作流压缩到 15 步

**核心判断仍要自己把关。** James Stryker 在 [DrawSolve 博客](https://drawsolve.com/blog/building-with-ai) 记录了离开大厂后用编程代理开发工程计算工具的过程：五个月积累约 **30 万行**代码，网站和支付部分进展顺；但在物理建模的核心部分，他需要频繁纠正模型用复杂度掩盖根本问题的倾向。后来 Fable 5.2 和 Carbon 4 让他把 **89 步**流程缩到 15 步，仍保留传统求解器。耗时和效率数字均为作者自述，不能推广到其他项目🛠️。


![独立开发者用 AI 把 89 步工作流压缩到 15 步 · 原文配图](https://drawsolve.com/static/platform/blog-building-with-ai-cover.png?v=35d32dc9cbf7 "独立开发者用 AI 把 89 步工作流压缩到 15 步 · 原文配图")

---

### 9. Anthropic 公开预训练 loss 曲线，呼应 OpenAI 的透明动作

**两家实验室相继晒损失曲线。** **Anthropic** 首席科学官 Jared Kaplan 发文公开公司预训练 **loss** 趋势，[Anthropic 官方账号同步推送](https://x.com/AnthropicAI/status/2128932614069444731)并附研究链接。这一动作接续 OpenAI 此前分享的类似数据，讨论了 loss 作为前沿进度衡量指标的优势与局限。对关注模型能力演进速度的研究者，[该篇分析](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)提供了一个一手的厂商视角📄。

![OpenAI’s @merettm recently shared the pretrainin](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "OpenAI’s @merettm recently shared the pretrainin")

---

### 10. MiniMax Token 额度重置按钮是实物装置

**CEO 造了个物理按钮。** [MiniMax Token 额度重置按钮是实物装置](https://x.com/dotey/status/2128901941186936917)显示，MiniMax 创始人 RonnyHe 用 AI Passport 和 MiniMax Code、M4 造了一个实体小装置，专门用来发送 Token 额度**重置卡**。图片中可以看到这个实物设备。这既是产品演示，也是对用户调侃"**额度不够用**"的一次正面接招🎮。

![MiniMax Token 额度重置物理按钮装置](https://pbs.twimg.com/media/HYsSeKyaAAAhHOr?format=jpg&name=orig "MiniMax Token 额度重置物理按钮装置")

---

## **⚡ 产品与功能更新**

### 豆包推出"AI 同事"，可进通讯录参与审批流程

**AI 同事进企业工作流。** [量子位报道](https://www.qbitai.com/2026/12/514978.html)，豆包工作版新增"AI 同事"形态，能列入团队通讯录、参与审批流程，全组成员可共享调用同一个 AI 角色🤖。根据报道描述，这是面向团队协作场景的产品形态，而非个人助理。有需要在企业内部推动 AI 工具落地的负责人，可以关注该功能的开放进展。

---

### Codex 回复偏好术语转码，用 AGENTS.md 只能部分改善

**Codex 说不了人话，有人在求解法。** 一位 V2EX 用户在[讨论帖](https://www.v2ex.com/t/1262194#reply2)中整理了 Codex 的典型"翻译腔"——把"接口返回"写成"接口响应叫『回报』"之类。他测试后发现，在 `AGENTS.md` 中加入要求能缓解但不治本。当前没有系统级的解决方案被验证有效；正在用 Codex 做代码审查或文档生成的开发者，可以尝试把这类偏好直接写进任务提示词💬。

---
## **◎ 行业变化与个人影响**

### Cognition 完成 30 亿美元融资，Devin 接手 Kimi 后训练

**代码智能体赛道又一笔大融资落地。** 据 [Gorden Sun 整理的 Cognition 公告](https://x.com/Gorden_Sun/status/2128670847036797348)，Devin 所属公司 Cognition 以 **780 亿美元**估值完成融资，领投方包括 Founders Fund、General Catalyst 等。公告同时称，Cursor 被收购后不再继续后训练 Kimi 模型，Devin 接手该后训练工作，推出了面向 SWE 场景的 Kimi 2.1 版本。融资和估值数字来自 Cognition 官方账号的公告，收购与后训练安排的更多细节尚未有独立来源核实📄。

![Cognition 融资公告截图](https://pbs.twimg.com/media/HYok9bdWcAAKyaD?format=png&name=orig "Cognition 融资公告截图")

---
## **⌘ 开源 TOP 项目**

### Infisical/infisical：AI 智能体密钥管理平台

[Infisical 已公开全部核心代码](https://github.com/Infisical/infisical)，这是一个用于统一管理密钥、证书和访问权限的开源平台，近期新增了面向 AI 智能体的权限隔离支持🔒。当日新增 **66 Stars**，累计 **31,538 Stars**。适合正在用多个 API Key 拼接 AI 工作流、担心密钥泄露的开发者或小团队，可以用它替换散落在 `.env` 文件里的密钥管理方式。

---

### thesysdev/openui：生成式 UI 的开放标准框架

[thesysdev/openui 是面向生成式 UI 的开放标准实现](https://github.com/thesysdev/openui)，让模型输出的界面组件能被不同框架复用和标准化接入🎨。当日新增 **231 Stars**，累计 **17,541 Stars**，是本日日榜中热度最高的 AI 项目。适合正在探索"让 AI 直接生成可交互 UI"的前端开发者和产品原型阶段的团队。


![thesysdev/openui：生成式 UI 的开放标准框架 · README 展示图](https://raw.githubusercontent.com/thesysdev/openui/main/assets/banner.png "thesysdev/openui：生成式 UI 的开放标准框架 · README 展示图")

---

### BitterSecurity/Decepticon：红队测试用自主黑客智能体

[BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) 是一个面向授权渗透测试场景的自主智能体，能在红队演练中自动执行攻击路径探索🔐。当日新增 **28 Stars**，累计 **7,364 Stars**。仅适合在授权目标范围内从事安全测试的专业人员；未经授权将其对准真实系统违反法律，使用前必须确认目标在合法授权范围内。

---
## **◉ 社媒精选**

### 向阳乔木科普 Qwen4 命名规则：35B 参数只激活 3B

**开源社区对 Qwen4 反馈不错。** [向阳乔木在推文](https://x.com/vista8/status/2128895470613516542)中解释了模型命名逻辑：35B 是总参数量，A3B 表示每次推理只激活约 **30 亿**主体参数，二者不能混为一谈。这个区别直接影响本地部署时对内存的估算——激活参数小不等于权重文件小。对想在消费级设备上跑量化版的开发者，部署前需要分别查清权重文件大小和推理显存要求📦。

![Qwen4-35B-A3B 模型命名解析推文截图](https://pbs.twimg.com/media/HYta9EsbMAA4WB_.jpg "Qwen4-35B-A3B 模型命名解析推文截图")

---

### 梦琪_Monica：Personal Agent 是靠消除 bad case 建立信任的产品

**做 agent 产品的核心是不犯错。** [即刻作者梦琪_Monica](https://m.okjike.com/originalPosts/6b1222ce898b555daca47934) 听完 Instinct 创始人播客后写道：personal agent 和其他 AI 产品的根本区别在于，它是一个"负向优化"的业务，各家要做的事高度同质化，护城河不来自差异功能，而来自不出错积累的**信任**。她同时对 agent 进入双边市场的商业模式持悲观态度：广告主和平台之间的激励兼容在 agent 场景里很难复现。这是个人观点，不代表被提及公司的立场💬。

---
## **😄 AI趣闻**

### MiniMax CEO 用自家模型造了个物理额度重置按钮

用户抱怨 M4 **额度不够用**，MiniMax 创始人 RonnyHe 的回应是：[用 MiniMax Code 和 M4 亲手造了一台实体小装置](https://x.com/Ronny_MiniMax/status/2128816148737405280)，专门用来物理发送 Token 重置卡🧩。按一下，重置。模型告诉你额度快到了，另一台模型造的机器帮你重置——完美**自给自足**的闭环，唯一没想清楚的是：**额度本身**从哪里来。

## **❓ 相关问题**

### infisical 适合拿来做什么？

本期提到：这是一个用于统一管理密钥、证书和访问权限的开源平台，近期新增了面向 AI 智能体的权限隔离支持。 具体范围可查[项目仓库](https://github.com/Infisical/infisical)，再判断是否适合手头的任务。