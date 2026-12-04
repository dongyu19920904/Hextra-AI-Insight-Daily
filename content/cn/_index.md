---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/4
breadcrumbs: false
next: /2026-12/2026-12-04
description: "MiniMax-M4 以 1194 分夺开源 Agent 榜首，调用成本比上代低 73%。 安全与密码领域同步升温：后量子迁移联署、国产安全模型破榜、漏洞挖掘工具单日涨千星。 今天先看 MiniMax-M4 的成本数字，再去 ExploitGym 技术报告确认自己所在方向的基准线。"
cascade:
  type: docs
---

## **今日摘要**

```
MiniMax-M4 以 1194 分夺开源 Agent 榜首，调用成本比上代低 73%。
安全与密码领域同步升温：后量子迁移联署、国产安全模型破榜、漏洞挖掘工具单日涨千星。
今天先看 MiniMax-M4 的成本数字，再去 ExploitGym 技术报告确认自己所在方向的基准线。
```

## **🔥 今日焦点 TOP 10**

### 1. 八家公司联署呼吁加快后量子密码迁移

**巨头集体表态密码升级。** OpenAI 官网刊出[八公司支持后量子密码迁移的联合声明](https://openai.com/index/joint-statement-post-quantum-cryptography/)📄。签署方支持美国政府近期提出的指导，并称正在**协助组织和政府实施**。声明呼吁尽快采用 **NIST 后量子密码标准**。它没有列出各公司产品计划，也未宣布现有密码被破解。企业安全团队可将其视为规划迁移优先级的外部信号。


![八家公司联署呼吁加快后量子密码迁移 · 原文配图](https://images.ctfassets.net/kftzwdyauwt9/7s66NRbeeddt0jh03kqYVr/e24d600e7890401b9ee82255ec7cb915/empowering-cyber-defenders-cover.png?w=640&q=90&fm=webp "八家公司联署呼吁加快后量子密码迁移 · 原文配图")

---

### 2. 国产安全模型闯过 ExploitGym 200 分线

**安全榜出现中国玩家。** 36氪报道，[国产安全模型闯过 ExploitGym 200 分线](https://www.36kr.com/p/4095872020300552)🔒。模型基于 DeepSeek V4.1 Flash 深度训练，在原版 Claude Code 中裸跑测试。总通过率 **24.2%**，超过 Claude Opus 5 的 191 分。团队同时放出 **41 页技术报告**。做漏洞研究的从业者可以关注报告的公开内容。

![MopMonk-DS 在 ExploitGym 榜单的得分](https://img.36krcdn.com/hsossms/20261203/v2_9021fb029567454cbcb2fbf1264279d8@5091053_oswg349735oswg1080oswg1241_img_000?x-oss-process=image/format,jpg/interlace,1 "MopMonk-DS 在 ExploitGym 榜单的得分")

---

### 3. SenseNova U1.6 本地推理首图约 98 秒

**新版推理路线跑通。** 💻 掘金作者记录了[U1.6 从环境到首图的部署过程](https://juejin.cn/post/7714541774019067930)🖼。模型快照经 ModelScope 下载，20 个文件约 44 分钟。首次出图 2048×2048，耗时约 **98 秒**。运行环境为 Python 3.11 与 **CUDA 12.8**。想自部署的开发者可据此预估资源和时间。

![SenseNova U1.6 部署环境检查](https://p9-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/a442213f7e374f1699203e10d36b6533~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg5LiA5Y-q54mb5Y2a:q75.awebp?rk3s=f64ab15b&x-expires=1796812643&x-signature=2zUqXyazsZTkAwkkl6lXjmt3sfg%3D "SenseNova U1.6 部署环境检查")

---

### 4. MiniMax-M4 登顶 Agent Arena 开源榜

**开源 Agent 榜换了头名。** Arena.ai 评测显示，[MiniMax-M4 以 1194 分夺得开源第一](https://www.bestblogs.dev/en/status/2128512601227452723?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)🤖。调用成本为 **$0.35**，较 Kimi K3.1 Pro 低 **73%**。相比上一代 M3.1-Flash，性能提升 149 分。该模型还在 Code Arena WebDev 获得第一。正在选 Agent 底座的开发者可以重算成本收益。

---

### 5. Astra Ultra 一分钟耗尽五小时额度

**旗舰模型额度消耗异常快。** V2EX 用户发帖称[试用 6.2 Astra Ultra 一分钟用完五小时额度](https://www.v2ex.com/t/1261888#reply6)⚡。作者本想趁周额度重置前测试一个问题。额度归零时，**问题尚未回答**。这是**单个用户记录**，具体消耗机制帖内未说明。重度用户可以留意自己的额度消耗节奏。

![Astra Ultra 额度消耗截图](https://i.imgur.com/Tncbj4g.png "Astra Ultra 额度消耗截图")

---

### 6. 药物研发博主反驳十年治愈癌症说

**公开期限再遭批驳。** Derek Lowe 在《Science》博客撰文，[回应 Amodei 十年内消除重大疾病的说法](https://www.science.org/content/blog-post/stop-it-just-stop-it)🧪。他列举微软 2016 年等多起**未兑现的类似承诺**。Lowe 认为这类期限**超出研究能支持的判断**。关注 AI 医药叙事的从业者可把它当校准材料。

---

### 7. WireGuard 启动 v2 协议研究

**VPN 协议酝酿升级。** Jason Donenfeld 在[WireGuard 邮件列表说明 v2 研究已开始](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html)🔐。现有协议可额外配置 **256 位预共享密钥**。前提是双方能安全交换和保管该密钥。v2 的最终设计与迁移时间表**尚未公布**。自建 VPN 的团队现阶段可以评估 PSK 选项。

---

### 8. 互动报道演示军事 AI 误判链条

**虚构案例讲清平民风险。** Airwars 与 AI Now 发布[还原 AI 攻击误判路径的互动报道](https://ai-killchain.airwars.org)⚠️。数据不完整、自动判断出错与**人工审核不足**相互放大。报道明确说明故事**并非真实事件重建**。做治理研究的人可将其用作公众沟通材料。

---

### 9. AI 创业频道复盘把信任列为关键词

**年度复盘聚焦信任。** 火星电波发布[成立两周年的年度复盘](https://t.me/aigc1024/27770)📄。频道把**信任**列为今年最重要的关键词。其提到的付费留存数字**未经独立核实**，只能当线索看。频道同时提到 AI 产品综合留存不如时长型产品。创业者可对照自家数据判断参考价值。

---

### 10. 社媒转述 AI 企业类金融化风险提示

**监管表述引发猜测。** 即刻用户发帖引用说法，称部分 AI 企业[债务融资快速扩张并变成类金融企业](https://m.okjike.com/originalPosts/6b111e775448407e4477a887)📄。帖子推测所指公司为英伟达，但这只是作者猜测。原始文件出处**帖内未给出**。这一说法只能作为**待核验线索**。从业者不宜据此做出经营结论。

![AI 企业类金融化讨论的原帖截图](https://cdnv2.ruguoapp.com/Fh4SvVkudyNfYEpXZx4fF0DijGx9v3.jpg "AI 企业类金融化讨论的原帖截图")

---

## **◎ 行业变化与个人影响**

### 顶级黑客称 AI 攻防已胜过自己

**安全圈出现认知转变信号。** 据量子位报道，[一位顶级黑客表示 AI 已比自己更聪明](https://www.qbitai.com/2026/12/514845.html)👤，并称梁文锋会是这个时代的英雄。本条仅取其标题所示的表态，具体论据以报道原文为准。做攻防工作的从业者，可以留意这一能力判断信号。

---
## **⌘ 开源 TOP 项目**

### elementalsouls/Claude-BugHunter：红队漏洞挖掘技能包

**Claude Code 长出安全技能。** [elementalsouls/Claude-BugHunter 已公开核心代码](https://github.com/elementalsouls/Claude-BugHunter)🔒。它包含 **85 项技能**和 16 个斜杠命令，覆盖 24 个核心漏洞类别。附带 681 个公开披露报告模式。今日新增 **1422 Stars**，累计 34514 Stars。适合用 Claude Code 做红队的安全研究者。

---

### obra/superpowers：智能体技能框架

**智能体有了成套技能框架。** [obra/superpowers 提供技能框架与开发方法论](https://github.com/obra/superpowers)🤖。项目以 Shell 为主，重点是让智能体行为**可组合、可测试**。今日新增 **904 Stars**，累计 332290 Stars。想系统化管理 Agent 能力边界的开发者可以试用。

---

### cursor/plugins：Cursor 官方插件规范

**Cursor 插件有了官方规范。** [cursor/plugins 收录插件规范与官方插件](https://github.com/cursor/plugins)⌨️。仓库以 TypeScript 实现，是编写自定义扩展的基础参考。今日新增 **290 Stars**，累计 **21386 Stars**。想在 Cursor 里扩展工作流的开发者可以从这里了解接口设计。

---
## **◉ 社媒精选**

### 字幕翻译工具的时间轴错位是通病

**字幕工具通病被摆上台面。** 向阳乔木让 Fable 5.2 做了 40 多分钟调研，记录了[开源字幕工具用 LLM 重断句的共性缺陷](https://x.com/vista8/status/2128152131916255572)📝。VideoCaptioner 用相似度 **0.5 模糊匹配**时间戳。VideoLingo 匹配失败则直接报错。做视频工具的开发者可以据此对比取舍。

---

### MiniMax 登顶后社区发调侃声明

**粉丝团声明玩起梗。** 即刻用户 The沐秋发帖，宣布[加入 MiniMax 粉丝团的决定](https://m.okjike.com/originalPosts/6b118c379ef00f0e3025ee76)🎭。帖子称 MiniMax 是“中国 AI 的希望”，并祝福 Kimi、GLM 和 DeepSeek。结合 M4 登顶节点看，评测结果正在影响社区态度。这类帖子是**情绪信号**，不构成事实依据。

---

## **😄 AI趣闻**

### 干了十七年，现在每天上班就是盯 AI 写的代码

一个自由开发者干了 **17 年**网页业务，客户开始用 AI 自己搞定一部分活儿，他的订单少了💻。按理说省心了，结果他发现自己没少干——用 **Claude Code** 帮客户做项目，要[逐行核对模型输出、手动订正字幕时间轴](https://marcarea.com/weblog/2026/11/04/ai-and-me)，他形容这更像**连续的代码审查**。活没消失，只是变成了盯进度。十七年没转行，倒是快被自己的工具盯累了。

## **❓ 相关问题**

**MiniMax-M4 登顶后调用成本降了多少，个人怎么体验？**

**评测显示其成本为 $0.35，比 Kimi K3.1 Pro 低 73%。** [Arena.ai 的评测数据](https://www.bestblogs.dev/en/status/2128512601227452723?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)同时给出 1194 分的开源榜成绩。如果你主要用智能体跑日常任务和代码生成，可以先在官方渠道试用再决定长期方案。