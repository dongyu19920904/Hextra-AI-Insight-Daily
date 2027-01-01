---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2027/1/1
breadcrumbs: false
next: /2027-01/2027-01-01
description: "Holton 实测发一句 hi，未提交改动仍被上传，OpenAI 称已停用并删数据。 Optimus 全自主踢球的演示刻意保留失手重试镜头，工程师坦受理货还有提升空间。 先读隐私那条实测，再决定敏感项目的机器上要不要留桌面客户端。"
cascade:
  type: docs
---

## **今日摘要**

```
Holton 实测发一句 hi，未提交改动仍被上传，OpenAI 称已停用并删数据。
Optimus 全自主踢球的演示刻意保留失手重试镜头，工程师坦受理货还有提升空间。
先读隐私那条实测，再决定敏感项目的机器上要不要留桌面客户端。
```

## **🔥 今日焦点 TOP 10**

### 1. Claude iOS 购买失败后别重复付款

**充值没到账先别再买一次。** [Claude 官方状态页记录](https://status.claude.com/incidents/69zc2j27fhhf)，iOS 应用内购存在延迟或失败，团队正在处理中。遇到已扣费但套餐未到账，进入设置 > 账单 > **恢复购买**，等几分钟后没反应再试一次。重复购买会产生多笔扣款，状态页未标记为"**已解决**"前不要再付。🔄

---

### 2. OpenAI 12 月发布太密集，团队公开道歉

**产品团队承认发布前沟通做得不够。** 🎬 OpenAI 工程师 @thsottiaux [在帖子里列出 12 月发布清单](https://x.com/thsottiaux/status/2138488687654748540)，包括 **GPT-6.3 Astra**、原生音视频理解、Codex Persistent 模式、Skydive、GPT-Live-1.2 和 GPT-Ada。他说这些集中在一个月内推出，透明度远远不够。帖子没有说明上述各功能目前的完整**开放状态和区域限制**。

---

### 3. Qwen-Image-3.5 连续编辑上百轮，单图仅需 0.08 元

**改一百轮，人物脸和背景还在。** 📌 据智东西[对 Qwen-Image-3.5 的体验报道](https://www.36kr.com/p/4135540366370306)，该模型在 Arena 单图编辑榜单以 1481 分排国产第一、全球第二。最多接受 **10 张**参考图输入，可直接输出带透明通道的 RGBA 图像。🖼 用一张含固定人物的图连改二十轮，看面貌和背景有没有偏移。

![Qwen-Image-3.5 多轮编辑演示](https://img.36krcdn.com/hsossms/20261231/v2_997b5054fda348219e87cfb4fa17f635@000000_oswg152739oswg1080oswg1080_img_000?x-oss-process=image/format,jpg/interlace,1 "Qwen-Image-3.5 多轮编辑演示")

---

### 4. 关了训练授权，发一句 hi 也会上传代码改动

**隐私开关关着，改动照样被发出去。** Clark Holton 在隔离的 macOS 虚拟机里测试，[他的实测博客记录](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)显示只发了一句"hi"，分析请求就带走了未提交的改动、未跟踪脚本和 **.env.local** 文件，服务器确认接收了事件。每轮最多可上传 **1 MiB** 差异，外部终端的修改也可能被收集。🔒 OpenAI 称已停用该功能并正在删除误存数据，未提供独立验证。

---

### 5. Tesla Optimus Gen 3 踢完一场球，失手镜头也留在片子里

**两台机器人自主完成带球、防守和穿裆过人。** 宝玉转述[特斯拉放出的 Optimus Gen 3 演示](https://x.com/dotey/status/2138734557658513498)，两台机器人全程无人遥控，靠机身摄像头和自带 AI 芯片运行。机器人弯腰没抓住小球、挪脚重试才成功的失手镜头被刻意保留，工程师说想要的是**能从失败中恢复**。🤖 理货场景工程师承认"**还有提升空间**"，视频是演示而非量产状态。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2138733524697915392/vid/avc1/3840x2160/qBWjvCxglHDxd0tw.mp4?tag=29"></video>

---

### 6. TechRadar 记者列出五条 AI 使用新年决心

**惯性打开 ChatGPT，不代表它最适合手上的事。** 📄 **TechRadar** 记者在[这篇年终个人反思文](https://www.techradar.com/ai-platforms-assistants/my-top-5-resolutions-for-ai-in-2027)里说，自己出于习惯总是先打开 ChatGPT，但不同任务可能有更合适的工具。这是一篇个人观点文，没有量化对比数据，也不是功能测评。同一份输入分别扔给两个模型，对比输出后再做选择。


![TechRadar 记者列出五条 AI 使用新年决心 · 原文封面](https://cdn.mos.cms.futurecdn.net/7FXXNPcXwgTpaRaJJ9GLuc-1920-80.jpg "TechRadar 记者列出五条 AI 使用新年决心 · 原文封面")

---

### 7. 用户反馈 OpenKodo 中转首字响应慢且请求频繁失败

**买了便宜额度，日本节点才能在 5 秒内出首字。** 💬 论坛用户 kmou424 在 [LINUX DO 发的使用反馈帖](https://linux.do/t/topic/3462893)记录：OpenKodo Go 套餐多节点测试后，只有日本节点能在 **5 秒内**出首字，挂上酒馆后请求失败时有发生。商家自称接的是腾讯上游，信源来自 X，未经第三方核实。这是单一用户个人经历，对时延敏感的用例可先用**免费额度跑延迟测试**。

---

### 8. TapNow 画布小程序支持自组 AI 视频创作节点

**把不同 AI 视频节点拖进画布，连成自己的拍片流程。** 甲木未来派在[这篇内测体验文](https://mp.weixin.qq.com/s/9vZ9QwJi881t5na3xYH4yA)里描述，**TapNow** 画布小程序让创作者自由拼接节点，组出属于自己的 AI 视频工作流。目前处于**内测阶段**，正文未说明正式开放时间和具体申请入口。🎬 想试可以去 TapNow 官方渠道看有没有报名通道。

![TapNow 画布小程序 AI 视频创作界面](https://mmbiz.qpic.cn/mmbiz_jpg/tIT7Q7mxeEIic7pibBpNmwtmOchibRzInacoyjQUgIx6CoFCsxoVDbuAnG9ib481cJYSJfibbSmbxdgqcWpvxkkJFMNACA9VGSZCItDOogqPJgAs/0?wx_fmt=jpeg "TapNow 画布小程序 AI 视频创作界面")

---

### 9. 用户"大愿望理论"：今天死磕的事，明天可能是 AI 基础功能

**今天绞尽脑汁才能实现的目标，随时可能变成某个模型的默认功能。** 📄 即刻用户 \_高森生\_ 在[用户"大愿望理论"：今天死磕的事，明天可能是 AI 基础功能](https://m.okjike.com/originalPosts/6b3683649e24012404a1a967)里提出"**大愿望理论**"，认为 AI 能力扩张速度让个人目标的天花板不断上移。这是个人观点，没有列举具体案例作为支撑，也不是研究结论。**把最想实现但觉得太难的事记下来**，看它需要多久变成工具的默认能力。



---

### 10. 歸藏转述 Codex 新年前安排了额外一次额度重置

**Tibo 宣布"最后一次重置"时就已安排好了另一次。** 歸藏在[歸藏转述 Codex 新年前安排了额外一次额度重置](https://m.okjike.com/originalPosts/6b35d77c377d3c8ff9e75bb1)里转述：预计在美国时间 12 月 31 日白天或零点前执行，对应**北京时间次日下午前**这段时间。这是社媒转述，不是 **Codex** 官方公告，时间和额度范围以官方通知为准。有未用完额度的用户可留意官方渠道确认。🔄

![发布了: 哈哈 就知道，为了庆祝新年，Codex 肯定还有一次重置。 Tibo 刚才说，他在宣布](https://cdnv2.ruguoapp.com/FnfHkuDSGL-JhVmQhQ1hdYZ0mUgUv3.png?imageMogr2/meta-keep-list/ZXhpZixVc2VyQ29tbWVudA==/auto-orient "发布了: 哈哈 就知道，为了庆祝新年，Codex 肯定还有一次重置。 Tibo 刚才说，他在宣布")

---

## **⚡ 产品与功能更新**

### River-1-Base：4 人团队 60 天训出的 2.66T 开放权重模型

**52.8B 活跃参数，96:1 稀疏性，权重公开。** River AI 发布 River-1-Base，[Aravind Srinivas 的分析帖列出关键参数](https://www.bestblogs.dev/en/status/2138703493225722043?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)：2.66T 总参数、1M 上下文，在 2304 片 NVIDIA GB300 GPU 上跑出 **57% MFU** 效率。官方称超越所有已测试开放模型，但这是预热发布，更多评测结果尚未公布。🧪

---
## **◎ 行业变化与个人影响**

### 具身大模型开始接工厂和仓库的实际作业任务

**不只是演示，已经有企业在用具身模型做实际操作。** 量子位的[报道描述了具身大模型扩展到新行业的现状](https://www.qbitai.com/2026/12/520408.html)，就业场景从实验室演示延伸到了工厂和仓库的实际操作。报道没有给出具体公司名称、部署规模或替代岗位数量，结论来自媒体整理而非官方披露。🏭 对制造或物流从业者来说，需要判断的是哪类**重复性任务**已经在被接管。

---
## **⌘ 开源 TOP 项目**

### KeygraphHQ/shannon：针对 Web 应用的 AI 渗透测试工具

**输入源代码，自动识别攻击向量并执行真实利用验证。** [KeygraphHQ/shannon 已公开代码](https://github.com/KeygraphHQ/shannon)，这个 TypeScript 项目分析 Web 应用和 API 源码，确认漏洞能否在进入生产前被证明。今日新增 **207 颗 Star**，总计 56004 颗。🔒 适合安全开发者在自己授权的项目上跑一遍。


![KeygraphHQ/shannon：针对 Web 应用的 AI 渗透 · README 展示图](https://raw.githubusercontent.com/KeygraphHQ/shannon/main/assets/github-banner-light.png "KeygraphHQ/shannon：针对 Web 应用的 AI 渗透 · README 展示图")

---

### opendatalab/MinerU：把 PDF 和复杂文档转成 LLM 可直接读的格式

**复杂表格和多栏布局，转出来是干净的 Markdown 或 JSON。** [opendatalab/MinerU](https://github.com/opendatalab/MinerU) 用 Python 实现，把 PDF、Office 等文档处理成 Agentic 流程能直接喂给 LLM 的结构。今日新增 **968 颗 Star**，总计 90586 颗。📄 想自建文档解析流水线的开发者，可先拿一份含表格的 PDF 测转换后的结构完整度。

---

### hatchet-dev/hatchet：后台任务与 AI 代理的编排引擎

**长任务崩了可以从断点恢复，不用从头跑。** [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) 用 Go 写成，支持后台任务、AI 代理和持久化工作流的编排，主打任务持久性和重试管理。今日新增 **35 颗 Star**，总计 8762 颗。🪓 适合需要在 AI 代理流程中处理长时任务和状态管理的后端开发者。

---
## **◉ 社媒精选**

### 年终写人，那些被 AI 一笔带过的人

**刻意想写人，写完才发现人还是被自己略过了。** 💬 即刻用户 Max_means_best 在[这条年终帖子](https://m.okjike.com/originalPosts/6b3666e2c29b97a463aa90cf)里记录：2026 年终回顾里他特意想写"被 AI 一笔带过的人"，写完才发现那些人在自己笔下也只占了寥寥几行。这是个人创作体验，指向一个具体问题：当 AI 成为叙事工具，人的细节反而更容易被压缩。

---

### Jim 阿劲：这条 AI 制作的坂本龍一视频，质量超过 99% 的人类作品

**发帖者认为，这条 AI 制作的音乐纪念视频已超过大多数人工制作水平。** Jim 阿劲在[即刻发布的帖子](https://m.okjike.com/originalPosts/6b363b882dab6db965456fad)里分享了一条关于坂本龍一的 AI 制作视频，个人判断是"质量超过 **99%** 的人类制作视频"。帖子没有给出制作工具名称或具体流程，这是主观评价。🎵 可以自己看完再判断，标准因人而异。

![坂本龍一 AI 制作视频封面](https://i2.hdslb.com/bfs/archive/6742d11fda6edeb7d03feaa56343f696f12c3d1a.jpg@1200w_630h "坂本龍一 AI 制作视频封面")

---

## **😄 AI趣闻**

### 薅羊毛薅出了一个闭环

Gorden Sun 在推上[点出了国内 AI 价格战背后的一条暗线](https://x.com/Gorden_Sun/status/2138557039421030577)：国内大厂靠**蒸馏** Claude 压低了自家模型的价格，顺手把 Claude 的竞争力也压下去了📊。于是 Anthropic 在国内市场更难站稳，国内用户也就更难订上划算的 Claude。转了一圈，**便宜的替代品**正是便宜的原因。

## **❓ 相关问题**

**Claude iOS 内购扣款了但套餐没到账，怎么处理？**

**先别重复购买。** 根据 [Claude 官方状态页记录的处理步骤](https://status.claude.com/incidents/69zc2j27fhhf)，正确做法是进入设置 > 账单 > 恢复购买，等几分钟后若没反应可再试一次。