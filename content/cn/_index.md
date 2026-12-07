---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/7
breadcrumbs: false
next: /2026-12/2026-12-07
description: "中国电信星辰4.1开源权重并直播三天训练，Google ABFS将Git大仓检出从36分钟压到8秒。 从评测框架到推理引擎，今天的开源项目都在把\"可复现、可本地跑\"当成核心卖点。 程序员先看ABFS和MSRA评测框架两条，再决定本地推理是否值得用basalt替换现有方案。"
cascade:
  type: docs
---

## **今日摘要**

```
中国电信星辰4.1开源权重并直播三天训练，Google ABFS将Git大仓检出从36分钟压到8秒。
从评测框架到推理引擎，今天的开源项目都在把"可复现、可本地跑"当成核心卖点。
程序员先看ABFS和MSRA评测框架两条，再决定本地推理是否值得用basalt替换现有方案。
```

## **🔥 今日焦点 TOP 10**

### 1. 中国电信星辰 4.1 开源权重，直播三天训练过程

**央企大模型选择开放路线。** 机器之心[报道了星辰 4.1 的发布细节](https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&mid=2651078644&idx=1&sn=c1c48be47234a1b1e51212aefe9f77a2)，正式发布会开始前，权重和技术报告已经公开🔓。连续**三天直播**训练工程实践，全程跑在**国产算力**上。国内外开发者已在正式发布前下手测试，现在可以直接拉取权重试用。

![星辰大模型 4.1 发布现场](https://wechat2rss.bestblogs.dev/img-proxy/?k=97ed75af&u=https%3A%2F%2Fmmbiz.qpic.cn%2Fsz_mmbiz_png%2FKmXPKA19gW889cR13aBX42evqQIRibKlicoCrHPEpT0tQiceNphESCa2eJTqstP8G0yqMTkeMFrOGue6kOyCKdTkA%2F640%3Fwx_fmt%3Dpng%26from%3Dappmsg "星辰大模型 4.1 发布现场")

---

### 2. MSRA 开源 Agent 评测框架，单条 bash 超过三家官方工具

**微软亚研院的新框架在基准测试上跑赢了三家官方 Harness。** 量子位[报道了这个 MSRA 框架](https://www.qbitai.com/2026/12/515599.html)，核心改进是把整个评测流程压缩进**一条 bash 命令**🔧。与官方 Harness 的对比成绩是报告给出的核心卖点。做 Agent 评测或需要可复现流程的开发者，可以优先关注开源仓库进展。

---

### 3. 微软发布 MAI Transcribe 2.5，支持 65 种语言

**微软批量语音识别模型迭代到 2.5 版本。** [MAI Transcribe 2.5 官方公告](https://microsoft.ai/news/mai-transcribe-2-5/)显示，支持语言从 60 种扩展到 **65 种**，并新增说话人归属输出🔊。在原有 60 种语言上，词错误率相比上代下降 **23%**。处理速度数字基于厂商选定工作负载，真实语料需单独验证。


![微软发布 MAI Transcribe 2.5，支持 65 种语言 · 原文配图](https://microsoft.ai/wp-content/uploads/2026/09/Transcribe-2_Final_No_Text-768x431.webp "微软发布 MAI Transcribe 2.5，支持 65 种语言 · 原文配图")

---

### 4. Google 开源 ABFS，Git 大仓检出从 36 分钟压到 8 秒

**Google 把内部构建提速工具对外开放了。** BestBlogs.dev 的[ABFS 技术介绍](https://www.bestblogs.dev/en/article/7f209a6439?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)显示，ABFS 用内容寻址虚拟文件系统替代传统检出⚡。Android 仓库的完整构建时间从约 **80 分钟**降至约 **2 分钟**。系统已在 Android 工作流中实际跑过，并支持 CI 与开发者工作区共享缓存。维护大型 Monorepo 的团队可以评估迁移成本。


![Google 开源 ABFS，Git 大仓检出从 36 分钟压到 8 秒 · 原文封面](https://www.bestblogs.dev/en/article/7f209a6439/opengraph-image?696e70e5d7b1d782 "Google 开源 ABFS，Git 大仓检出从 36 分钟压到 8 秒 · 原文封面")

---

### 5. 24 GB 显卡本地推理够用，开发者实测 Qwen3-27B

**一块消费级显卡现在能覆盖部分日常编程任务。** [这篇开发者实测博客](https://www.potluria.com/blog/local-models-are-good-enough-now)描述，Qwen3-27B 量化版在 **24 GB** 显卡上可容纳超过 **20 万 token** 上下文💻。速度和并发远不及云端，复杂任务需要拆分，够不够用取决于任务类型和能接受的周转时间。考虑把推理从云端迁到本地的开发者，可以先用自己的实际任务做一次私有评测。

---

### 6. 开发者用 MCP 让 Dot 主动消化抖音收藏视频

**一位开发者让 ChatGPT Dot 能在收藏视频后主动触发讨论。** V2EX 上[这个帖子](https://www.v2ex.com/t/1262496#reply7)描述了完整流程：收藏到指定收藏夹，本地 CLI 插件**自动下载转录**，再通过 **MCP Event** 推送给 Dot🔗。作者说这大幅减少了"收藏之后再也不看"的问题，计划完善后开源，目前仍为自用版本。有类似困扰的用户可以关注后续开源进度。

![ChatGPT Dot MCP 工作流示意](https://i.imgur.com/xeuMcsm.png "ChatGPT Dot MCP 工作流示意")

---

### 7. AI 生成 UI 有哪些视觉套路，作者列出审查线索

**AI 生成的界面已经出现辨认度很高的重复模式。** [这份 GitHub Gist](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb) 列举了最常见的几类问题：标题上方加等宽大写小字、给静态模块贴闪烁"**活跃**"徽章、**默认紫色渐变**🎨。作者给出一套审查方法：看动画是否对应实际状态，信息层级是否由排版本身表达。作者提出训练材料可能促成趋同，但没有实验证据，这些规则适合作为审查线索。


![AI 生成 UI 有哪些视觉套路，作者列出审查线索 · 原文封面](https://github.githubassets.com/assets/gist-og-image-54fd7dc0713e.png "AI 生成 UI 有哪些视觉套路，作者列出审查线索 · 原文封面")

---

### 8. P-256 安全余量或低于预期，Chrome 迁移时间表已启动

**椭圆曲线 P-256 的安全性出现多项间接警告信号。** [P-256 安全余量或低于预期，Chrome 迁移时间表已启动](https://www.int08h.com/post/how-cooked-are-your-keys/)梳理了政府加速迁移、企业联合表态等迹象，**Chrome** 已公布停止默认信任使用 P-256 密钥 CA 的时间表📄。文章本身没有攻击证明，"**安全余量下降**"和"实用破解"之间的距离仍未公开。依赖 P-256 的服务，可以把后量子迁移计划提上优先级评估。


![P-256 安全余量或低于预期，Chrome 迁移时间表已启动 · 原文配图](https://www.int08h.com/images/prince_tweet.png "P-256 安全余量或低于预期，Chrome 迁移时间表已启动 · 原文配图")

---

### 9. 有人推测 AI 重现了 NSA 早已掌握的椭圆曲线分析

**一篇文章猜测，这轮密码学发现对 NSA 可能不是新消息。** [有人推测 AI 重现了 NSA 早已掌握的椭圆曲线分析](https://an.dywa.ng/ecc.html)把 NSA 历年推荐算法清单变化并排对比，发现较新清单保留 **P-384**、不再列出 P-256，据此推测 AI 只是让非公开发现有机会被重现📄。美国机构确认收到涉及部分在用密码系统的发现，表示没有**立即且广泛的威胁**，也未点名具体曲线。规范变更能证明推荐政策变了，但不能证明某项攻击何时被谁掌握。

---

### 10. Anthropic 员工 Tao Lin 一小时专访，中文整理已出

**一位 Anthropic 员工的长访谈在中文社区开始流传。** 科技爱好者周刊[第 422 期整理了全文中文译稿](https://t.me/scitech_fans/425)，原视频长达**一小时**，发布在 YouTube📄。内容涉及 Anthropic 内部对 AI 发展的真实看法，周刊作者用 AI 转录后翻译，非 Anthropic 官方发布。对 Anthropic 内部视角感兴趣的读者，可以从周刊链接**找到完整译文**。

---

## **◎ 行业变化与个人影响**

### AI 进课堂已变考核指标，一线教师面临工具压力

**对许多中小学教师来说，用 AI 教学已经变成必须完成的考核项目。** 据 Telegram 频道 AI 探索指南[整理的一线教师反馈](https://t.me/aigc1024/27875)，评优评奖、职称评定、期刊论文和公开课都要求体现 AI 应用📄。这不是自愿探索，而是系统性压力推动的普及路径。对在职教师来说，现在最实际的动作是找到能直接嵌入课堂的工具。

---
## **⌘ 开源 TOP 项目**

### jesdga95/basalt：针对 Blackwell GPU 的本地推理引擎

**专为 NVIDIA Blackwell 架构优化的本地推理引擎。** 💻 [jesdga95/basalt 在 GitHub 今日日榜](https://github.com/jesdga95/basalt)新增 **304 颗**星，总星标达 3409。用 C++ 编写，专门针对 Blackwell GPU 的指令集和内存架构适配，不是通用框架的简单封装。已升级到 Blackwell 系列卡的开发者，可以对比一下与 llama.cpp 在同硬件上的吞吐差异。


![jesdga95/basalt：针对 Blackwell GPU 的本地推理引擎 · READM](https://raw.githubusercontent.com/jesdga95/basalt/main/assets/basalt-lockup-light.png "jesdga95/basalt：针对 Blackwell GPU 的本地推理引擎 · READM")

---

### RinDig/icm-architect：把任何流程设计为 Agent 工作区结构

**用文件夹结构作为 Agent 架构，把流程或问题转化为可执行工作区。** ⚙️ [RinDig/icm-architect](https://github.com/RinDig/icm-architect) 今日新增 **2723 颗**星，总星标达 7311。用 Python 编写，核心能力是将文件夹重构为 ICM 结构，或从零把复杂流程设计成 Agent 可理解的目录组织方式。需要管理多步骤 Agent 工作流的开发者，可以用自己的项目文件夹试一次重构。

---
## **◉ 社媒精选**

### Salesforce 开源语音多模态 LLM，整合推理与实时通话

**Salesforce 把语音识别和 LLM 推理合并进同一个模型。** Gorden Sun 在推文中介绍，[SOV-Omni-1-Mini 融合了 Whisper 和 Gemma 4 31B](https://x.com/Gorden_Sun/status/2129597082617180671)，配合 TTS 工具包，可在语音通话中同时推理和调用外部工具🔊。融合架构的原因是先转录再处理在嘈杂环境下容易丢失信息，一体化方式可降低中间传递误差。作者建议国内公司参考 Qwen ASR 加 Qwen LLM 的思路做中文版，模型权重已在 HuggingFace 公开。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2129596938203156480/vid/avc1/1920x1080/1HL8ZHEclVInY2Qg.mp4?tag=29"></video>

---

### Today 负责人：PA 核心是主动性，而非把功能堆进标签栏

**Today 产品负责人齐俊元认为，PA 最重要的设计原则是主动触达，而不是堆功能。** Mixessi 在即刻[整理了他的核心观点](https://m.okjike.com/originalPosts/6b1544822909a194d5be0264)：传统软件功能真实渗透率往往低于 20%，AI 应主动参与用户生活而非等待调用💡。他把 PA 的主 Agent 类比为抖音 Feed，Always On 加超长程记忆是让主动性成立的前提。这个框架对正在设计 AI 助手产品的团队有参考价值，结论基于个人判断，不是实验数据。

![齐俊元 Personal AI 观点整理](https://cdnv2.ruguoapp.com/FiwFJHhTl6hIXoX1Iqhtk5GxzlCjv3.jpg "齐俊元 Personal AI 观点整理")

## **😄 AI趣闻**

### 存日记比写日记更有用

有人想让 AI 代理拥有更好的"记忆"，于是做了一个精心的设计：每轮对话先让模型把重要信息整理成笔记，存进专用记忆库，下次用时再调出来🧩。思路很工整，结果有点尴尬。Arjun Kumar 实测发现，[直接保存原始对话日志、需要时再检索的方案](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)，在 **600 项任务**里跑出了 **85.7%** 的通过率，整体花费 **4.73 美元**；而在更大的模型上，额外生成那些整理好的笔记并没有带来任何提升。认认真真做的"记忆整理"，打不过一堆没整理的流水账。

## **❓ 相关问题**

### 收藏了一堆抖音视频没空看，能交给 ChatGPT 讨论吗？

**可以先把收藏夹变成讨论入口。** 有开发者做了插件，收藏后自动转录并触发讨论，见[网友的自用工作流](https://www.v2ex.com/t/1262496#reply7)。想让 ChatGPT 长期接手这类视频讨论，已开通的账号走[爱窝啦·AI账号店的 ChatGPT Plus｜充值续费【月卡】](https://www.aivora.cn/products/chong-zhi-xu-fei-yue-ka-1)续费即可。