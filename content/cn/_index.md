---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/23
breadcrumbs: false
next: /2026-12/2026-12-23
description: "Kimi 把长文档处理交给 Flash，难题仍建议用 Pro。Claude 的小应用现在能听见掌声、看见手势。 Antigravity 把操作台搬到手机上，Pi Roam 则让几个人在同一份数据上各用各的界面。 今天还能试个小实验：让 Claude 做个拍手计数器，看看它能不能分清鼓掌和敲桌子。"
cascade:
  type: docs
---

## **今日摘要**

```
Kimi 把长文档处理交给 Flash，难题仍建议用 Pro。Claude 的小应用现在能听见掌声、看见手势。
Antigravity 把操作台搬到手机上，Pi Roam 则让几个人在同一份数据上各用各的界面。
今天还能试个小实验：让 Claude 做个拍手计数器，看看它能不能分清鼓掌和敲桌子。
```

## **🔥 今日焦点 TOP 10**

### 1. Kimi 首款 Flash 模型来了，哪些活值得换？

**一千份文档，不必每份都请主力模型出场。** Kimi K3.2 Flash 支持 **100 万 token** 上下文，能直接读图片和视频。月之暗面在[模型分工建议](https://www.kimi.com/en/blog/kimi-k3-2-flash)里把批量分类、信息提取交给 Flash，复杂任务仍推荐 **K3.1 Pro**。拿旧工单试一轮，先数漏掉几条关键信息，再算能省多少时间。📄

![Kimi K3.2 Flash 官方发布图](https://kimi-img.kimi.ai/pub/slides/kimi-fs/managed-assets/3ef3e780-1564-4652-bc42-698e775fc476.webp?x-tos-process=image%2Fresize%2Cm_fill%2Cw_1200%2Ch_630)

---

### 2. Claude 的小应用能看手势、听音乐了

**拍两下手，屏幕上的计数器就跳两格。** 这类交互现在可以直接做进 Claude Artifacts。按[开发团队的权限说明](https://x.com/ClaudeDevs/status/2135482569533657371)，**每个作品**都要先征得同意，才能调用**摄像头或麦克风**。网页版和桌面版各套餐都支持，企业版需主动启用。🎙️

---

### 3. Antigravity 上了手机，电脑能关机吗？

**关键看任务跑在哪儿。** [手机版提供两种模式](https://antigravity.google/blog/antigravity-mobile/)：选**远程智能体**，任务在 Google 托管的环境运行，不用带电脑；选**远程控制**，编译还在配对的工作站上跑。📱 出门前别急着关机，先看自己连的是哪一台。

---

### 4. ChatGPT 金融服务版开始深挖财报脚注

**营收涨了一截，先问是不是收购带来的。** OpenAI 把 **GPT-6.3 Astra** 接入金融服务版，并为它建了[专门的金融搜索索引](https://openai.com/index/chatgpt-financial-services-updates/)。遇到几百页的申报文件，模型会花更多时间找出散落在**附注和表格**里的解释。📊 读报告时，值得让它把判断和对应页码一起列出来，方便回查。

![OpenAI 更新 ChatGPT 金融服务版](https://images.ctfassets.net/kftzwdyauwt9/7grEDs8TbEn0oohKk5BL6v/557f45a869cbd24edbaeea72e960d4c0/chatgpt-financial-services-updates-social.png?w=1600&h=900&fit=fill)

---

### 5. Google 让模型调优也有一条及格线

**调完还不如原版，就用回原版。** Google Research 在 12 月 18 日公布的 [Model Specializer 实验](https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/)这两天引起讨论。研究者给出数据和目标，由系统尝试不同优化办法。**五个核心任务**中，**76% 的试验**取得改善。🧪 这个数字指改善出现的比例，可不是准确率提高了 76%。

![Google Research 发布的 Model Specializer 研究配图](https://storage.googleapis.com/gweb-research2023-media/images/HO_previewImage1.width-800.format-jpeg.jpg)

---

### 6. Mistral 把科学家请进模型团队

**物理题也能当模型的考卷。** Mistral 公布了研究团队 [Discovery 的第一批课题](https://mistral.ai/news/mistral-discovery/)。团队与巴黎综合理工学院合作，尝试用**神经网络**预测量子系统里**原子气体随时间的变化**。🔬 科学家在计算中碰到的难题，又会交回工程团队，检验下一版工具到底有没有进步。

---

### 7. Claude 帮物理学家画出暗物质探测器

**找到了更好用的模拟工具，还没找到暗物质。** 伯克利的研究人员借助 Claude 编写了[探测器模拟程序](https://www.anthropic.com/research/will-claude-discover-dark-matter)，在动手造设备前，先计算**磁体和电路**怎样配合。🧲 模型能帮忙把设计变成可算的代码，**信号是否存在**，仍要靠真实实验回答。

![Anthropic 介绍轴子探测器模拟工作的配图](https://assets.claude.com/f4594048a9bad85f64833e00066932767c75375e.jpg)

---

### 8. Pi Roam 把编程助手变成多人工作间

**同一份日历，家人看日程，管理员改规则。** 处于 **Alpha 阶段**的 [Pi Roam 共享工作区](https://pi.dev/roam)可以让智能体搭出小应用。参与者**共用一份数据**，看到的界面和能做的操作却可以不同。🗓️ 服务跑在自己的机器上，手机也能通过浏览器接着用。

---

### 9. Commontraces 想收集代码背后的弯路

**两个助手交出一样的补丁，谁中途绕了十圈？** 只看最终代码很难分辨。[Commontraces 收集完整会话](https://commontraces.org/)，把提问、**工具调用**和修正过程一起留给研究者。记录会按 **CC0** 公开。🔎 即使匿名提交，也要先检查日志里有没有客户资料和私有代码。

---

### 10. Anthropic 为什么先做 Skills，再做 Cowork？

**一个能演示的原型，离交给普通人用还有多远？** Dianne Penn 在[产品团队访谈](https://bestblogs.dev/en/video/d1404b6fa?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)里回忆，团队想把编程助手的能力交给非程序员，却发现模型还缺稳定的输入。于是先做了 **Skills**，约**九个月**后再回头做 Cowork。🛠️ 做自己的助手也可以先试试：换个人来下指令，结果还稳不稳？

---

## **⌘ 开源 TOP 项目**

### NVIDIA/NOCA：给电脑操作助手单独安排工位

**能点鼠标的助手，先别放进你的日常电脑。** [NVIDIA 的 NOCA 项目](https://github.com/NVIDIA/NOCA)面向**隔离的目标机器**，把桌面、浏览器和终端操作交给同一个智能体。🖥️ 想测一套跨窗口流程，可以先用测试文件跑一轮，看看它在哪一步需要人接手。

### alibaba/open-code-review：让审查意见落到具体代码行

**“这段有问题”，到底是哪一行？** 阿里开源的[代码审查工具](https://github.com/alibaba/open-code-review)把固定检查流程和模型审阅放在一起，能把意见标到**具体代码行**。🔍 团队可以拿一条修过的空指针问题做盲测，看它能否指出出错位置，而不只是提一堆风格建议。

![阿里巴巴 open-code-review 项目配图](https://repository-images.githubusercontent.com/1241960226/27bf01cb-17df-44d5-9b7b-bcf17c970c6d)

## **◉ 社媒精选**

### DeepSeek 实习帖里有道值得试的题

**怎么把“这个回答好”变成别人也能打的分？** 一则 [STEM 数据策略实习帖](https://m.okjike.com/originalPosts/6b2a764a377d3c8ff9b330f0)把这件事写进了要求：把专业判断转成**可度量的评测维度**。📐 可以拿一道自己熟悉的物理题试试，把答案、单位、假设分开打分。两个人给分不同的地方，往往最值得改评分标准。

## **😄 AI趣闻**

### 代码随便用，门口却贴了一张小纸条

向阳乔木晒出一个名字很直白的[许可条款玩笑](https://x.com/vista8/status/2135304712270545235)：**MIT + NO CLAUDE**。想象程序员下班前给同事发消息：“代码发你了，随便看，随便改。就一条，别给 Claude 看。”同事秒回：“放心，我一个字都没给它看。”过了两秒又问：“那我能把你这句话发给它，问问为啥吗？”🤔

## **❓ 相关问题**

### 让 Claude 做个拍手计数器，需要先买 Pro 吗？

**不用，先拿现有账号试。** 在网页版或桌面版让 Claude 做个听到掌声就加一的 Artifact，打开作品时按提示允许麦克风访问。[官方说明](https://x.com/ClaudeDevs/status/2135482569533657371)写明各套餐都支持，企业版需先启用。已经在用 Pro、想保留原账号的，等会员到期再看[爱窝啦·AI账号店的 Claude Pro 原号续费](https://www.aivora.cn/products/chong-zhi-xu-fei-yue-ka-2)。
