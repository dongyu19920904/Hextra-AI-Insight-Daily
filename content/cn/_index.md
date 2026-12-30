---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/30
breadcrumbs: false
next: /2026-12/2026-12-30
description: "腾讯混元开源物理智能体框架Hypa，零样本成功率从34%升到64%。 微软测试去掉Agent固定编排，灵活组队通过率73%，成本降逾四成。 想在自家任务里验证，就先试一次自主组队，对照完成率和开销再定去留。"
cascade:
  type: docs
---

## **今日摘要**

```
腾讯混元开源物理智能体框架Hypa，零样本成功率从34%升到64%。
微软测试去掉Agent固定编排，灵活组队通过率73%，成本降逾四成。
想在自家任务里验证，就先试一次自主组队，对照完成率和开销再定去留。
```

## **🔥 今日焦点 TOP 10**

### 1. 混元物理智能体成功率从34%升至64%

**训练后成功率几乎翻倍。** 腾讯混元[开源了物理智能体框架 Hypa](https://www.aibase.com/zh/news/43168)，复用 Coding Agent 的推理规划能力，通过五个接口连接物理世界。消融实验显示，**相机标定**比深度图对结果更关键。Hy4-Hypa 单任务成本降至 **0.52 美元**，零样本跨本体成功率同步提升🤖。想看框架分层结构的，直接去仓库对照五接口定义。

![Hypa物理智能体框架五接口设计](https://upload.chinaz.com/2026/1229/6393413158033264474793888.jpg "Hypa物理智能体框架五接口设计")

---

### 2. Google 盘点 2026 年 60 项 AI 发布

**Gemini 4、Gemini Omni 都在列。** **Google** 在[官方博客按月梳理了 2026 年 60 个 AI 发布节点](https://blog.google/innovation-and-ai/technology/ai/google-announcements-recap-2026/)，**覆盖模型**、硬件和平台多个方向，Pixel 11 也在其中。摘要未披露各项目的当前开放状态和地区条件📋。想核对某个功能何时落地，时间线在这份官方年终回顾里逐月列出。

![Google 2026年AI发布时间线](https://storage.googleapis.com/gweb-uniblog-publish-prod/images/00-hero-2026-static-no-months.max-600x600.format-webp.webp "Google 2026年AI发布时间线")

---

### 3. DeepSeek Harness v0.4.0-rc.2 更新27次提交

**主动中止的任务现在也能开新分支。** 这次[更新在 LINUX DO 社区有详细说明](https://linux.do/t/topic/3452315)，调整了对话分支限制，重构了工作区文件权限，兼顾多人协作与敏感文件保护🔧。性能测试覆盖了**80 轮对话**、**15000 个**元素、22 种交互场景。主分支还在把五种工作模式收敛为 Agent 和 Chat 两种，并新增权限模式注册表。

---

### 4. TechRadar 作者列出 2027 年要减少的五类 ChatGPT 用法

**给 AI 评理是作者最想戒掉的一项。** [这篇 TechRadar 专栏](https://www.techradar.com/ai-platforms-assistants/chatgpt-was-supposed-to-make-my-life-easier-but-ive-realized-im-relying-on-it-too-much-here-are-5-things-ill-stop-asking-it-in-2027)记录了作者的个人感受：**ChatGPT** 会用几段话说明你的不满完全合理，让人感觉颇为受用。作者的判断是，这种便利**消耗了独立思考的时间**，而非节省时间💬。文中列出的是个人打算，不是对所有人的建议，原文的具体五项需点开查看。


![TechRadar 作者列出 2027 年要减少的五类 ChatGPT 用法 · 原文封面](https://cdn.mos.cms.futurecdn.net/wncUAP5PLS39JvTMbV63hi-1920-80.jpg "TechRadar 作者列出 2027 年要减少的五类 ChatGPT 用法 · 原文封面")

---

### 5. 一位用户试了 18 轮 ZooWork，API 花了 3 毛多

**个人用户实测 5 个场景，费用是个人自述。** 发帖人在即刻[一位用户试了 18 轮 ZooWork，API 花了 3 毛多](https://mp.weixin.qq.com/s/fXU9Um0e2Hdi6E6TS7MonQ)，外贸询盘、门店客服等场景跑了 18 轮。Managed Agent **云端托管**后本地程序关掉任务仍在运行，前端组件把输入框、模型切换等封装好了可以直接拼界面🧩。帖子还提到官方有 **10 万**美元扶持额度，个人 500 美元、团队 5000 美元，这部分来自发帖人转述，非官方页面直接引用。

![不会写代码，配合 AI Coding，现在也能给企业做 FDE 交付？ 这两天测了 ZooWor](https://mmbiz.qpic.cn/sz_mmbiz_jpg/tIT7Q7mxeEJMntHxVHCbI69acph6FOMgicxn2lDICpF8fK3iad8HDcicwZNhVicEOgrh7kSzx1eyOme1c6AOqVauN90eweVQTficiamu7hY5TJhk8/0?wx_fmt=jpeg "不会写代码，配合 AI Coding，现在也能给企业做 FDE 交付？ 这两天测了 ZooWor")

---

### 6. ChatGPT 引用回答再提问会返回 :codex-annotation

**引用后直接结束，没有正常回复。** 一位 V2EX 用户[发帖描述了这个问题](https://www.v2ex.com/t/1268622#reply0)：选中 GPT 回答的一段文字引用提问，收到的是 `:codex-annotation` 就结束，不继续作答。目前这位用户的绕过方式是**不用引用功能**，把要提问的文字手动复制进输入框🐛。截图在原帖里，可以核对你遇到的情况是否一致。

![ChatGPT引用提问返回codex-annotation的截图](https://s3.bmp.ovh/2026/12/29/V6tGSmgt.png "ChatGPT引用提问返回codex-annotation的截图")

---

### 7. Google AI 展示用对话迭代训练主观偏好的方法

**不必在最开始就给出精确定义。** Google AI 官方账号[发帖介绍了 Ag 方法](https://x.com/GoogleAI/status/2137940655716356180)：传统方式需要预先给"**健康食品**"或"**励志艺术**"等主观概念打上固定标签。这个方法改为在遇到边界案例时再迭代补充偏好，类似于"我们往往要看到棘手例子才知道自己真正喜欢什么"🔬。帖子属于方法介绍，完整论文和适用范围未在原文说明。

![Google AI主观概念训练方法示意](https://pbs.twimg.com/media/Hat89JPWsAA0Qca?format=jpg&name=orig "Google AI主观概念训练方法示意")

---

### 8. 赫拉利"人类是那头牛"的比喻在 AI 频道流传

**AI 频道援引这个比喻，观点来自赫拉利本人。** 一个 Telegram 频道[转发了这段内容](https://t.me/aigc1024/28868)：两人站在牛面前完成一笔转账，牛目睹了全程却不知道自己已经被卖掉，因为它无法理解金融系统。赫拉利据此类比：10 到 20 年后，人类在 AI 主导的金融系统面前，可能就是那头牛📄。这是频道引用的观点，原话出处和完整论述需另行核查。

---

### 9. 一位用户用 Manus persistent 模式一晚上做了 Prompt 3D 演示网站

**网站已经可以访问，代码是作者自述。** 发帖人在即刻[记录了这次经历](https://m.okjike.com/originalPosts/6b33c85b2dab6db96503df85)：给 **Manus** 加了 persistent 模式，一晚上做出了 prompt-journey.manus.space，用 3D 方式演示从敲下回车到收到回复之间发生的事。作者自述"没想到能做出这么完整的"，**网站已公开**可访问🌐。persistent 模式的具体配置方式原帖未说明。



---

### 10. 一位非程序员用 AI 给自己做了财务管理系统

**从市面上找不到合适工具，到自己造一个。** 发帖人"**观隅**"在即刻[记录了这位广州用户的案例](https://m.okjike.com/originalPosts/6b33dbc878208e836b1369dc)。她在传统机械设备销售公司工作，用 AI 给公司做网页和小程序，还顺手给自己开发了一套个人财务管理系统，接入微信机器人，支持图片识别和**自然语言记账**💡。AI 给她的评价是"你为了以后每天节约五分钟，可以心甘情愿地连续折腾五天"。这是个人案例，发帖人用来说明软件生产门槛下降后的一类典型用户。

![一位非程序员用 AI 给自己做了财务管理系统](https://cdnv2.ruguoapp.com/Fi4sFwuWzOKWuU_xUM1bHHR6MOdzv3.jpg "一位非程序员用 AI 给自己做了财务管理系统")

---

## **⚡ 产品与功能更新**

### 微软研究：去掉 Agent 老板，完成率涨 9 个百分点、成本降四成

微软研究团队用 SMAT 方法让 AI Agent **自主招募队友**而非依赖固定编排，测试中任意 Agent 发现能力缺口就能拉人补位🤖。The Decoder [报道显示](https://the-decoder.com/ai-coding-agents-work-better-and-cheaper-when-you-fire-their-boss-microsoft-tests-suggest/)，使用 GPT-6.2 Sol 时，灵活组队平均通过率 73%，固定团队为 64%，成本降幅刚过 40%。这是研究层面的测试结果，来源注明 Agent 组队是否值得用"仍有争议"。

---
## **◎ 行业变化与个人影响**

### Anthropic 下线了会静默扫描设备的 Claude 模块

Anthropic 移除了一个名为 Umber Finch 的模块，该模块此前会在用户不知情的情况下扫描设备📄。据 The Verge [的报道](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner)，这次下线来自外部反弹。模块的具体扫描范围、收集内容和触发条件，原文摘要未进一步说明。如果你在使用 Claude 且关心数据权限，这次变化表明该行为已被移除，但完整的隐私边界建议查阅官方说明文档。

---
## **⌘ 开源 TOP 项目**

### shinyobjectz/raea：用自然语言驱动 GPU 渲染

[raea](https://github.com/shinyobjectz/raea) 把 React 和 TypeScript 写的描述送进基于 Rust + Bevy 构建的渲染引擎，输出视频、动态图形、3D 内容和游戏🎨。今日新增 295 Stars，累计 7792 Stars。支持 macOS、Linux 和 Windows，本地 GPU 渲染。想自己控制渲染环境而不依赖云服务的开发者可以试。


![shinyobjectz/raea：用自然语言驱动 GPU 渲染 · README 展示图](https://raw.githubusercontent.com/shinyobjectz/raea/main/docs/readme/goose-learns-raea.jpg "shinyobjectz/raea：用自然语言驱动 GPU 渲染 · README 展示图")

---

### infiniflow/ragflow：以 Agent 为核心的 RAG 引擎

[RAGFlow 已从检索增强生成引擎演化为上下文基础设施](https://github.com/infiniflow/ragflow)，核心语言为 Go🔍。今日新增 280 Stars，累计 96672 Stars，是榜单中总星数最高的项目。正在搭建企业知识库或需要把 RAG 和 Agent 结合的团队，这个仓库有现成的基础层可以复用。

---

### pbakaus/impeccable：专为编程 Agent 设计的审查语言

[impeccable](https://github.com/pbakaus/impeccable) 提供一套面向 AI 代码生成的设计语言体系，分"以精致和大胆引导"和"以批评和审计拦截"两个层次，在 AI 写的代码上线前介入🔒。今日新增 561 Stars，累计 133020 Stars，是今日日榜新增最多的项目。用 Rust 编写，项目简介未注明支持哪些具体平台或 Agent 框架。

---
## **◉ 社媒精选**

### 玉伯：极客圈悲观，真实用户那里遍地是坑

玉伯在即刻[发帖描述了一个反差](https://m.okjike.com/originalPosts/6b33d6642dab6db965055a19)：AI 应用创业者觉得没希望，但走出极客圈去和真实用户聊，发现"用过前沿 AI 模型的人非常少"。用户碰到的不是工具问题，而是不知道做什么、也不知道怎么做。他把这段距离形容为需求和模型之间的"深坑"💬。这是他个人对创业机会的判断，不代表行业数据。

---

### 渔樵店：靠知识改变命运是历史的例外

渔樵店在即刻[写了一段历史视角的推断](https://m.okjike.com/originalPosts/6b33c9c978208e836b1186e1)：普通人能用知识换取经济地位，本质上是工业化时代"需要大量高智商人才"这一特定条件的产物，不是常态。他担心的是：如果超级 AI 让少数人就能包揽生产，"劳动—收入—阶层—教育"这条链条会整体断裂📄。这是个人推断，他同时提到全民基本收入或公共算力分红作为可能的应对方向。

---

### Gorden Sun：涂鸦输入，黏土动画输出

Gorden Sun 在推特[介绍了 claymation 项目](https://x.com/Gorden_Sun/status/2137951190134722640)：手绘涂鸦送进去，出来的是会动的黏土风格动画，可导出 3D 模型、视频或 GIF🎨。项目支持 Codex 等 Agent 调用，在线地址是 fournarin.github.io/claymation，代码在 GitHub 公开。原帖有演示视频，涂鸦到动画的转换效果可以直接看。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2137951014762541062/vid/avc1/3002x1408/rpURCnMvB1t4ms9g.mp4?tag=29"></video>

---

## **😄 AI趣闻**

### 视频是我拍的，但我没办法证明

Dennis Ivy 想用 **Claude** 整理自己旧视频的逐字稿，[他本人出镜的频道视频被 Claude 拒绝下载](https://twitter.com/dennisivy11/status/2137618379943084101)，理由是无法核实所有权🎬。他解释自己就是出镜者，Claude 说不能核实。他说可以自己提取字幕再粘贴过来，Claude 说既然知道文本来源，同样帮不了。Ivy 事后估计，要是一开始**什么都不解释**，直接粘贴文本，可能顺顺当当就过了。

## **❓ 相关问题**

### 引用 ChatGPT 回复的片段追问，会卡住返回 `:codex-annotation` 吗？

**暂时改用复制粘贴替代引用提问，可以绕过这个卡顿。** [V2EX 上有人记录了这个现象](https://www.v2ex.com/t/1268622#reply0)，引用功能触发后直接截断输出。想继续在 ChatGPT 里做长对话整理的，可以看[爱窝啦·AI账号店的 ChatGPT Plus｜成品号【月卡】](https://www.aivora.cn/products/cheng-pin-hao-yue-ka)，这是独立新账号，不是旧号续费。