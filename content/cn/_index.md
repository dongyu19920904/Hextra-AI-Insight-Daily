---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/5
breadcrumbs: false
next: /2026-12/2026-12-05
description: "开发者八年起草的KUDA开源兼容三家GPU，同卡推理最高快50%。 模型、工具与代理融资都在挤向国产卡和开源权重这条新底座。 今天先看KUDA与Qwen4权重两栏，再核实M4限流问题。"
cascade:
  type: docs
---

## **今日摘要**

```
开发者八年起草的KUDA开源兼容三家GPU，同卡推理最高快50%。
模型、工具与代理融资都在挤向国产卡和开源权重这条新底座。
今天先看KUDA与Qwen4权重两栏，再核实M4限流问题。
```

## **🔥 今日焦点 TOP 10**

### 1. 中国开发者8年手搓CUDA替代，推理速度反超官方

**护城河被破了。** 💻 一个名为 EwokOS 的项目这两天在开发者社区曝出，据 36氪报道，[英伟达、高通、博通三家的GPU兼容实现被一次性开源](https://www.36kr.com/p/4098646793979145)，附带 CUDA 兼容框架 KUDA。开发者用**8000次提交**积累了约**60万行自研代码**，在同一块英伟达 GPU 上跑大模型，推理速度最高快**50%**。苦 CUDA 久矣的嵌入式和边缘推理开发者，今天值得去看一眼这个仓库。

![EwokOS KUDA 推理性能对比](https://img.36krcdn.com/hsossms/20261205/v2_a086916c07ec47d99ef71598d1484a99@000000_oswg63774oswg604oswg620_img_000?x-oss-process=image/format,jpg/interlace,1 "EwokOS KUDA 推理性能对比")

---

### 2. MiniMax M4发布：2.74万亿参数，国产卡推理快3倍

**大模型格局变了。** 📊 AIBase 报道，MiniMax M4 以[2.74万亿总参数配合稀疏注意力](https://www.aibase.com/zh/news/32718)实现高效推理，支持百万 token 上下文和多模态输入。在华为昇腾芯片上推理速度反超**3倍**，显存降至原来的四分之一。输入价格每百万 token **5元**，混合单价不足 0.8 元，是目前国产卡优化最激进的旗舰级模型。

![MiniMax M4 发布：2.74万亿参数百万上下文](https://upload.chinaz.com/2026/1204/6393197245501582558147558.jpg "MiniMax M4 发布：2.74万亿参数百万上下文")

---

### 3. Qwen4-35B-A3B开放权重，主流推理框架day-0支持

**阿里又出新牌。** 🎬 阿里巴巴在 HuggingFace 公开了 [Qwen4-35B-A3B 完整权重与配置](https://huggingface.co/Qwen/Qwen4-35B-A3B)，这个混合专家模型原生支持文本、图像和视频输入，上下文窗口达**百万 token**。每个 token 执行时激活 **30亿参数**，vLLM、SGLang 等推理框架从发布首日起即可对接。需要注意，实际本地部署的速度和容量还受量化方案与硬件影响。

---

### 4. M4实测：能力有但429限流频发，消耗赶上头部产品

**定价拉高了门槛。** 📊 掘金开发者甲维斯[测试后发现 M4 多轮对话频繁触发429限流](https://juejin.cn/post/7715067232682770474)，套餐费用和消耗速度已经和 Kimi 同档。模型能力之外，他直接评价"没有牛逼的命，却有贵的毛病"。想测试 M4 的开发者，要先确认自己的套餐额度能撑住多轮调用。

![MiniMax M4 429限流实测截图](https://p6-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/301570fdfe484a04963c8b18be70f52d~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg55Sy57u05pav:q75.awebp?rk3s=f64ab15b&x-expires=1796966157&x-signature=rZhtKX1SG5FEL6Xobt6KSOL3y6g%3D "MiniMax M4 429限流实测截图")

---

### 5. 开源模型落后多久可以量化了：最多177天

**进度差距有数字了。** 📦 研究员 Sebastian Raschka 用[开源模型落后多久可以量化了：最多177天](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html)。截至 12 月 3 日，Kimi K3.1 Pro 落后**93天**，Amazon Ergo 落后**177天**。这个方法只衡量公开发布时间的评测差，不纳入实验室内部模型和部署成本，不能预测未来追平节奏。


![开源模型落后多久可以量化了：最多177天 · 原文配图](https://sebastianraschka.com/images/blog/2026/how-far-behind-are-open-weight-models/open-weight-model-lag.webp "开源模型落后多久可以量化了：最多177天 · 原文配图")

---

### 6. Google一周打包升级：CellGemma预测细胞药物反应

**医疗 AI 迈了一步🧬** Google AI 在周报中披露，[Google一周打包升级：CellGemma预测细胞药物反应](https://x.com/GoogleAI/status/2128874428620505359)，同步**发布了医疗专用**的 **MedGemma 2**。同周还推出了 Gemini 4 Live 原生音频模型，支持多语言实时翻译。医疗、搜索场景的 AI 能力在同一周集中更新。

---

### 7. Vertex AI预算告警延迟10小时，用户收到7.6万加元账单

**云账单出了大漏洞。** 💻 一位初创公司创始人在 Reddit 发帖称，[Vertex AI预算告警延迟10小时，用户收到7.6万加元账单](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/)，账单飙到约 **7.6万加元**，申诉被拒后账号暂停。Google Cloud 文档区分了普通预算通知与支出上限，**前者不阻止继续产生费用**。这篇公开帖无法独立核实双方责任，但使用 Vertex AI 跑无人值守任务的开发者值得重新检查告警配置。

---

### 8. Cognition宣布融资30亿美元，估值780亿美元

**AI代理赛道估值再创新高。** 📊 Gorden Sun 转述 Cognition 官方公告称，Devin 所属公司[宣布以780亿美元估值完成融资](https://x.com/Gorden_Sun/status/2128670847036797348)，由 Founders Fund、General Catalyst 等领投。9 月以来每日合并 PR 数增长 **95%**，年化收入从 9 亿美元升至**14亿美元**。这是宣布融资，官方尚未披露交割进展。

![Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso](https://pbs.twimg.com/media/HYok9bdWcAAKyaD?format=png&name=orig "Cognition（Devin所属的公司）融资30亿美元，估值780亿美元，已经超过了Curso")

---

### 9. DrawSolve作者：AI包办杂活，工程建模核心判断仍靠自己

**离开大厂的五个月。** 💻 产品设计师 James Stryker 在博客中记录，他用编程代理[把手绘草图转成工程计算，积累约30万行代码](https://drawsolve.com/blog/building-with-ai)，网站和支付部分进展快。核心建模部分，他经常要**阻止模型用复杂度掩盖原问题**。上线第二周流程从 **89步精简到15步**，但传统求解器和清晰的假设没有去掉。


![DrawSolve作者：AI包办杂活，工程建模核心判断仍靠自己 · 原文配图](https://drawsolve.com/static/platform/blog-building-with-ai-cover.png?v=35d32dc9cbf7 "DrawSolve作者：AI包办杂活，工程建模核心判断仍靠自己 · 原文配图")

---

### 10. 国内AI融资有潜规则：纯技术团队在国内拿钱更难

**创业者的隐性门槛。** 📊 AI探索指南频道整理了一位加拿大AI硬件创业者的经历，[国内AI融资有潜规则：纯技术团队在国内拿钱更难](https://t.me/aigc1024/27810)。国资基金只投在校生冲指标，硅谷基金追求想象空间，**国内基金更追求确定性**。纯技术背景、海外运营经验反而成为国内拿融资的障碍。

---

## **⚡ 产品与功能更新**

### 豆包推出团队版AI同事，全组共用、走审批流程

**协作体验升级了。** 💬 量子位报道，豆包[推出面向团队使用的 AI 同事形态](https://www.qbitai.com/2026/12/514978.html)，可进通讯录、走审批，支持全组共用一个 AI 助手。这是 AI 代理从个人账户走向团队工作流的具体落地。企业在考虑内部 AI 工具接入时，这个形态值得纳入比较。

---
## **⌘ 开源 TOP 项目**

### Infisical/infisical：密钥与AI代理的权限管理平台

**多代理环境的安全卡点🔒** [Infisical 提供开源的密钥、证书和访问权限统一管理](https://github.com/Infisical/infisical)，明确覆盖 AI 代理的权限控制场景。今日新增 66 个星标，累计 31519 个。适合正在部署多代理系统、不想把密钥散落在环境变量里的团队。

---

### thesysdev/openui：生成式UI的开放标准

**UI 生成不再是黑盒。** 💻 [openui 定义了生成式界面的开放规范](https://github.com/thesysdev/openui)，让前端开发者和 AI 模型之间有统一的 UI 描述语言。今日获得 **231个新星标**，累计 17501 个。适合希望把模型生成的界面描述直接对接已有前端工程的开发者。


![thesysdev/openui：生成式UI的开放标准 · README 展示图](https://raw.githubusercontent.com/thesysdev/openui/main/assets/banner.png "thesysdev/openui：生成式UI的开放标准 · README 展示图")

---

### ChromeDevTools/chrome-devtools-mcp：编码代理直连浏览器调试工具

**代理能直接操控浏览器了🖥️** [chrome-devtools-mcp 把 Chrome DevTools 调试能力暴露给 AI 编码代理](https://github.com/ChromeDevTools/chrome-devtools-mcp)，代理可检查 DOM、执行 JavaScript、模拟用户交互。今日增加 **158个星标**，累计 60718 个。适合需要在网页自动化测试和前端调试中使用 AI 代理的开发者。

---
## **◉ 社媒精选**

### 橘AI：M4三点神奇，国产卡优化是今年最猛的一次

**从业者的真实评价。** 📊 资深从业者橘AI在即刻发帖称，[M4在算力和蒸馏数据双重紧缺的情况下学到了 Opus 5.5 的前端审美](https://m.okjike.com/originalPosts/6b120d81545a6a39a8262a05)，对国产卡的推理优化"有点猛"，把 3T 级别的模型做到 Terra 级别价格。他判断 M4 **有可能成为今年最好的开源模型**，同时坦言 DeepSeek V5 Pro 若也是 3T 量级，价格未必比这低太多。

---

### Anthropic公布训练损失曲线，回应OpenAI的进度披露

**大厂开始比拼"透明度"📄** Anthropic 官方账号发帖，[首席科学官 Jared Kaplan 公开了 Claude 系列的预训练损失趋势](https://x.com/AnthropicAI/status/2128932614069444731)，回应了 OpenAI 此前分享的类似数据。损失指标能描述训练节奏，但无法纳入实验室内部模型，也不能预测开源模型何时追平。两家同期披露，让观察者第一次有了并排对比的基准线。

![Anthropic 预训练损失曲线公布](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "Anthropic 预训练损失曲线公布")

---

## **😄 AI趣闻**

### 追 SOTA 的账号突然站队了

天天盯模型榜单的 **Max_means_best** 转发了一条严正声明：经过许多个日夜的思考，本人实为**海螺两年老粉**，决定加入 **MiniMax** 粉丝团🧩。至于 Kimi、GLM 和 DeepSeek，[祝他们的开源模型一切顺利](https://m.okjike.com/reposts/6b1199199ef00f0e302763e8)。

![追 SOTA 的账号突然站队了 · 原文配图](https://cdnv2.ruguoapp.com/FpRCicIQ3X1LNuV6yICRLzJvlEaIv3.jpg?imageMogr2/auto-orient/thumbnail/300x2000%3E/quality/70/interlace/1 "追 SOTA 的账号突然站队了 · 原文配图")

## **❓ 相关问题**

### 「MiniMax M4发布：2.74万亿参数，国产卡推理快3倍」主要讲了什么？

本期提到：AIBase 报道，MiniMax M4 以实现高效推理，支持百万 token 上下文和多模态输入。 具体范围可查[本期引用的原文](https://www.aibase.com/zh/news/32718)，再判断是否适合手头的任务。