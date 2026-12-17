---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/17
breadcrumbs: false
next: /2026-12/2026-12-17
description: "Google 发布安全专属模型 Gemini Titanium，字节 Seedance 2.6 本周上线，GitHub 企业团队上限扩至 15000 人。 AI 工具正从通用能力向特定场景收窄：安全攻防、Agent 决策、桌面控制各走专项路线。 今天先看 Nemotron 3.5 决策模型和 Ag…"
cascade:
  type: docs
---

## **今日摘要**

```
Google 发布安全专属模型 Gemini Titanium，字节 Seedance 2.6 本周上线，GitHub 企业团队上限扩至 15000 人。
AI 工具正从通用能力向特定场景收窄：安全攻防、Agent 决策、桌面控制各走专项路线。
今天先看 Nemotron 3.5 决策模型和 Agent 循环工程那篇，再评估现有工作流要不要拆分推理节点。
```

## **🔥 今日焦点 TOP 10**

### 1. Google 发布专属网络安全前沿模型

**Gemini Titanium 开始小范围试用。** **Google** 官方账号宣布，[Google 发布专属网络安全前沿模型](https://x.com/GoogleAI/status/2133231268032651678)，定位防御与双重用途安全场景🔒。目前正在向 Google 内部安全与基础设施团队分批推送，同时向部分外部顶级防御者**开放早期访问**。这不是面向所有 Gemini 用户的更新。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2133231090470895616/vid/avc1/3840x2160/5GJfGAJQQny4fqC3.mp4?tag=29"></video>

---

### 2. Skydive 实时桌面控制能力及限制梳理

**Skydive 在 macOS 操作电脑。** 这篇[对 Skydive 功能与限制的整理](https://juejin.cn/post/7719435503519891471)显示，它于 **12 月 14 日**随 ChatGPT macOS 客户端上线，能够实时读取整个桌面并执行点击、输入、切换操作🖥️。与旧式 computer use 逐张截图不同，它采用实时桌面流方式，速度有所提升。需要 **macOS 26** 及以上系统，Intel 芯片 Mac 目前不满足条件。

![OpenAI 官方公告页顶部](https://p9-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/7975292cb4104e99b4aa1113d6165bc5~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg6J2O5a2Q6I6x6I6x54ix5omT5oCq:q75.awebp?rk3s=f64ab15b&x-expires=1797995461&x-signature=%2BmU4UhtIrR73wuD5fw3Hdt8hfac%3D "OpenAI 官方公告页顶部")

---

### 3. GitHub Enterprise 团队成员上限三倍扩容

**企业团队上限从 5000 升至 15000。** [GitHub 官方更新日志](https://blog.github.com/changelog/2026-12-16-enterprise-teams-now-support-up-to-15000-members/)显示，GitHub Enterprise Cloud 上所有企业团队**无需申请例外**，直接享受新上限👥。每个团队仍可分配至多 **1000 个**组织，这一限制未变。同时官方预告，未来公开预览阶段将提供更高成员上限的团队，代价是可分配组织数量减少。大型企业现在可以将原本分散的多个团队合并管理 Copilot 席位。

![GitHub Enterprise 团队成员上限三倍扩容 · 原文封面](https://blog.github.com/changelog-social/improvements.jpg "GitHub Enterprise 团队成员上限三倍扩容 · 原文封面")

---

### 4. Seedance 2.6 旗舰版和 Flash 版本周上线

**视频生成占比小，不等于每条视频都便宜。** [AIBase 整理的发布信息](https://www.aibase.com/zh/news/32938)提到，Seedance 2.6 重点改善动态一致性和提示词遵循🎬。其中 **1.4%** 指的是视频生成占字节整体推理 Token 的比例，不是降价幅度。做短片的团队可以拿同一个运镜提示对比两版，看看人物转身后，手里的道具还在不在。

![Seedance 2.6 旗舰版与 Flash 版 · 原文配图](https://upload.chinaz.com/2026/1216/6393303276308746104318127.jpg "Seedance 2.6 旗舰版与 Flash 版 · 原文配图")

---

### 5. NVIDIA Nemotron 3.5 Decision 专为 Agent 决策优化

**8B 模型直接给选项打分。** 根据[这篇模型介绍](https://www.bestblogs.dev/en/article/747eb87bb4?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)，NVIDIA Nemotron 3.5 Decision 不生成文字，直接返回各选项概率，支持**快速与准确**两种运行模式⚡。据报道，在 RTX PRO 6000 上测得的中位延迟为 **18 毫秒**。CrowdStrike、SAP、ServiceNow 等企业已将其用于安全检查与路由决策。正在构建 Agent 工作流的开发者，可以考虑用它替代通用语言模型来处理选择分支。

![NVIDIA Nemotron 3.5 Decision 专为 Agent 决策优化 · 原文封面](https://www.bestblogs.dev/en/article/747eb87bb4/opengraph-image?696e70e5d7b1d782 "NVIDIA Nemotron 3.5 Decision 专为 Agent 决策优化 · 原文封面")

---

### 6. AI 循环工程：让 Agent 知道何时停手

**Agent 反复修改代码需要停止条件。** [这篇文章](https://jonathannen.com/principles-of-loop-engineering/)的作者从"**500 个** PR 积压"的假设场景出发，指出反馈传递越慢、Agent 走偏后需撤回的工作越多🔄。他建议把测试和评估工具放进代码仓库，并预先设定触发暂停的阈值，同时保留人工随时叫停的手段。执行任务的 Agent 不应能自行修改约束自身的规则，规则调整应交由另一套流程处理。正在搭建 AI **自动化流水线的团队**，可以参考这份清单检查自己的中止条件。

---

### 7. Anthropic 把一个问题交给科学家：百年科研能缩到十年吗？

**这是播客的提问，不是已经兑现的十倍提速。** Anthropic 在[本期节目预告](https://x.com/AnthropicAI/status/2133219165183918547)里请研究人员讲他们的尝试和一项初步发现🔬。听的时候不妨分开看两件事：AI 是更快地提出了猜想，还是也缩短了**验证猜想**的时间？

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2133218632163315713/vid/avc1/1080x1350/e87oueJsYv_MO5Af.mp4?tag=29"></video>

---

### 8. TakuOS 想让用户开口定制 Android 系统

**不只换桌面，还想改系统行为。** [AI 探索指南介绍的 TakuOS](https://t.me/aigc1024/28256) 试图让用户直接用自然语言描述想要的 Android 系统📱。它和调整一块桌面小组件的区别，在于改动能深入到哪一层。原帖作者还在计划找备用机测试，**兼容哪些设备、能改到什么程度**，这条帖子没给出实测。

---

### 9. Windows 上按 Alt+G 就能叫出 Gemini

**不用切走手头的窗口了。** Google 正在给 Windows 版 Gemini 推送[迷你聊天和单窗口共享](https://x.com/GeminiApp/status/2133248076739661946)。看表格时按 **Alt+G**，就能把小窗调到前面，选中要分享的窗口再问问题🪟。连接本地文件夹是另一项功能，面向年满 18 岁的个人账号，欧洲经济区、英国、瑞士和尼日利亚暂不开放。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2133240783935520772/vid/avc1/2784x1566/SSME3A--pk5QTmD7.mp4?tag=29"></video>

---

### 10. ChatGPT 聊天记录的隐私风险引发讨论

**用户意识到 ChatGPT 记录堪比私密日记。** 一位 V2EX 用户在[这篇帖子](https://www.v2ex.com/t/1265304#reply0)中自述，翻查过往聊天记录后发现已无意间向 **ChatGPT** 透露了存款、家庭事件、身体状况等高度私密信息🔒。单看每次提问，不过是请它帮个忙。把这些问答串在一起，作者打趣说，都够写本**自传**了。

---

## **⚡ 产品与功能更新**

### Oxide 技术评审提案讨论 AI 代写注释的代价

**AI 代写代码注释会让作者少一次自我检验。** 这份[Oxide 内部技术评审提案](https://rfd.shared.oxide.computer/rfd/0801)指出，开发者在写注释时往往能发现自己未理清的逻辑；若交由模型在实现完成后反推说明，读者看到的文字流畅，但作者的判断没有经过检验📄。提案还说明评审深度应与交付风险匹配，内部调试工具和客户硬件的评审标准不同。该提案仍处于讨论阶段，尚未成为 Oxide 正式规范。

---
## **⌘ 开源 TOP 项目**

### Zaneris/passenger：内置 MCP 服务器的跨平台 .NET IDE

[Zaneris/passenger 已在 GitHub 公开](https://github.com/Zaneris/passenger)，是一款用 C# 和 Avalonia 构建的开源 IDE，支持 Windows、macOS 和 Linux🖥️。内置 Roslyn 编辑器、自有调试器（含热重载）、CPU 和内存分析器，以及为编码 Agent 设计的 MCP 服务器。今日新增 **523 Stars**，累计 1891 Stars。适合正在探索 Agent 辅助开发工作流、且主要使用 .NET 技术栈的开发者。

![Zaneris/passenger：内置 MCP 服务器的跨平台 .NET IDE · 项目截图](https://raw.githubusercontent.com/Zaneris/passenger/main/site/images/step-back-dark.webp "Zaneris/passenger：内置 MCP 服务器的跨平台 .NET IDE · 项目截图")

---

### shanraisshan/claude-code-best-practice：Claude 编码智能体工程实践指南

[shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) 收录了从氛围编程到 Agent 工程的 Claude 使用实践📋。今日新增 **753 Stars**，累计 71288 Stars，热度表现突出。内容以 HTML 形式整理，适合已在用 Claude Code 写代码、想系统提升 Agent 任务完成质量的开发者。

---

### BitterSecurity/Decepticon：面向红队的自主黑客 Agent

[BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) 是一个用 Python 构建的自主渗透测试 Agent，定位红队场景🔐。今日新增 **2614 Stars**，累计 17940 Stars。评估这类工具，要先明确授权范围和人工复核环节。

---
## **◉ 社媒精选**

### Skydive 现阶段更像领航员辅助而非自动驾驶

敖特在[这条即刻帖子](https://m.okjike.com/originalPosts/6b211085346b59f670431c6a)中写道，他看到的多数 Skydive 录屏，用户仍需持续口头指引每一步，更像"你说方向车来动"，而不是"告诉目的地后自动到达"🚗。他认为这不是唱衰，Skydive 在交互层面的突破不亚于多点触控的成熟，但当前 Agent 工程处于"青黄不接"阶段，业界思路正快速收敛到现有模型能力下的最优范式。

![Skydive 交互层分析配图](https://cdnv2.ruguoapp.com/lnvezAzsNUhELovMHdl1BeXW9tMTv3.png "Skydive 交互层分析配图")

---

### 当年画了三天的毕设镜头，交给 Astra 试了一次

**同一个镜头，两种做法。** 少楠在[毕业设计的前后对照](https://m.okjike.com/originalPosts/6b2149f1b95a204afe02fea1)里回忆，原来的 2D 手绘花了两天，后面的火车又建模渲染了一天。这次拿旧稿让 Astra 试做 3D 版，他说大约用了 **5 分钟**🚂。有现成画稿再做改编，和从一张白纸开始，省下的可不只是画火车的工夫。

---
## **😄 AI趣闻**

### 一只虾被 AI 追着跑遍了中国画史

**跑得过筷子，没跑出画框。** 等风来给一只虾安排了一场逃亡：怕被吃掉，逃着逃着，竟把[中国美术史跑了个遍](https://x.com/splucksp/status/2133142294559944797)🎨。作者说，做这段视频花了一周，用了约 **3 亿 Token**。咱们点虾论斤，人家这盘，论算力。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2133141971829235712/vid/avc1/1888x1072/o2LYdcQEm3WAg-Lk.mp4?tag=29"></video>

---
## **❓ 相关问题**

### Gemini 能弹出小窗，却连不上文件夹，要买 Pro 吗？

**先别为了这个按钮花钱。** [Google 给 Windows 用户列出的条件](https://x.com/GeminiApp/status/2133248076739661946)里，小窗和共享窗口也覆盖 Workspace，连接文件夹却要看年龄、账号类型和地区。能按 Alt+G，不代表能连硬盘；升级会员也不能替你改变这些条件。

如果本来就想给自己的 Google 账号开 Pro，先看[爱窝啦·AI账号店的 Gemini Pro 月卡](https://www.aivora.cn/products/gemini-pro-ios-monthly)怎么充。这款走 iOS 渠道，要求账号当前是 Free，且没开过零元购会员。已有订阅的别直接叠买。
