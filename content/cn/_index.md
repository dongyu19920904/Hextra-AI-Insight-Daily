---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2027/1/2
breadcrumbs: false
next: /2027-01/2027-01-02
description: "Grok 5 的一项编程成绩从 25% 升到 68%，综合得分仍未领先。 Codex 关掉数据分析后仍上报过代码改动；Plaud 则确认部分云端文件被访问。 说完「周四」再改口「周五」，Mac 语音工具 Voco 会留下哪个时间？"
cascade:
  type: docs
---

## **今日摘要**

```
Grok 5 的一项编程成绩从 25% 升到 68%，综合得分仍未领先。
Codex 关掉数据分析后仍上报过代码改动；Plaud 则确认部分云端文件被访问。
说完「周四」再改口「周五」，Mac 语音工具 Voco 会留下哪个时间？
```

## **🔥 今日焦点 TOP 10**

### 1. Grok 5 开放测试申请，编程单项得分从 25% 升到 68%

**同一项编程测试，Grok 5 比上一代高了 43 个百分点。** 🧪 这不等于总分第一。The Decoder 列出[两代模型的实测差距](https://the-decoder.com/spacexsi-launches-grok-5-in-beta-narrowing-the-gap-with-openai-and-anthropic/)：在 Artificial Analysis 综合指数上，Grok 5 是 **60 分**，仍低于 GPT-6.3 Astra 的 61 分。如果拿到测试资格，找一张故意算错的**模拟账单**，让新旧模型各核一遍。哪一笔算错了，比总分更能帮你决定要不要换。

![Grok 5 在综合指数中拿到 60 分，区别于编程单项成绩｜Artificial Analysis，经 The Decoder](https://the-decoder.com/wp-content/uploads/2027/01/grok_5_AA-2.png "Grok 5 在综合指数中拿到 60 分，区别于编程单项成绩｜Artificial Analysis，经 The Decoder")

---

### 2. 关了数据分析，Codex 为什么还会上传代码改动？

**统计开关关了，代码差异却走了另一条路。** 36氪转述 Tibo 的解释：ChatGPT 桌面版里的 Codex 在每轮交互结束时，[仍会发回本地改动](https://www.36kr.com/p/4137149690160896)。OpenAI 已停用这项功能，并让服务器**丢弃新收到的上报**。🔒 如果用它改过工作项目，先核对当时**改动的文件**，别把「停止新上报」理解成「过去从没传过」。

![关于 Codex 代码差异上报的说明｜36氪报道配图](https://img.36krcdn.com/hsossms/20270101/v2_cc6a955750b1486eb2aae235d416f563@000000_oswg616754oswg1080oswg1164_img_000?x-oss-process=image/format,jpg/interlace,1 "关于 Codex 代码差异上报的说明｜36氪报道配图")

---

### 3. 微软开源 TRELLIS.3，改一把椅子不用整间屋子重做

**只换椅背，椅腿能留在原位吗？** 🪑 Gorden Sun 展示了 TRELLIS.3 如何[局部修改三维模型](https://x.com/Gorden_Sun/status/2138975181175714046)。同一套模型既能搭场景，也能**单独精修零件**。看演示时先盯住**没选中的地方**：改完一处，周围的轮廓有没有跟着变？

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2138975068973944833/vid/avc1/1920x1080/YgUfkEp6eaQPQ3kE.mp4?tag=29"></video>

---

### 4. Plaud 录音文件被访问，哪些会议需要回查？

**光看录音笔在不在手边，没法判断影响。** 🎙️ The Verge 报道了[这次云端访问事件](https://www.theverge.com/tech/1064085/plaud-data-breach-december-2026-ai-recorder)。按 [Plaud 公告](https://security.plaud.ai/notice)，受影响的是部分工作区的**录音、转写或 AI 摘要**，并非所有用户。如果你用它记过客户会议，先查**厂商通知**，再按日期核对相关会议和参会人。

![Plaud Note Pro 产品图，非涉事设备清单｜The Verge](https://images.weserv.nl/?url=https%3A%2F%2Fplatform.theverge.com%2Fwp-content%2Fuploads%2Fsites%2F2%2F2025%2F08%2Fplaud-note-pro.png&w=960&output=webp "Plaud Note Pro 产品图，非涉事设备清单｜The Verge")

---

### 5. Mac 语音输入说错时间，改口后会留下哪一句？

**「周四下午三点，不对，周五三点。」** 向阳乔木在 Mac 上[演示了这次改口](https://x.com/vista8/status/2139084602140729603)。按住**右 Option** 说话，松手后，Voco 在输入框里只留下**周五下午三点**。🎙️ 先在备忘录试一次，再说「下周二上午九点，改到十点」。看看星期二还在不在。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2139084249622028288/vid/avc1/1920x1080/LcvB4nt51TmVDrC1.mp4?tag=29"></video>

---

### 6. Anthropic 一周披露两起隐私事件，用户却先从别处知道

**用户比通知先一步看到了消息。** Anthropic 工程负责人 Rahul Patil [就沟通太慢道歉](https://x.com/AnthropicAI/status/2138823724597948788)。他表示，团队正在**审计供应商关系**，还会公布处理隐私问题的原则。📄 这两项工作不能当成已完成的整改。后续看公告，先找具体**受影响的数据**和时间段，别只看一句道歉。

---

### 7. 遮住衣服，模型猜对了颜色，算看懂了吗？

**看不见衣服，模型却答出了「粉色」。** 🖼️ 量子位介绍了 CV-OPD 团队的[图片遮挡实验](http://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&mid=2247975313&idx=3&sn=ea550caafa7f7f8b2fc61ec41d22549a&chksm=e9941f25af4c6c4ca92baf339240eb4bebbce0d46f95baa3b60040cb1caa428fce6e4ab58f97&scene=0&xtrack=1#rd)。一次答对不能说明模型真的看见了。你也可以拍个杯子，遮住杯身，再开一个**新对话**问颜色。对照原图，看看模型是说**无法判断**，还是给了一个很肯定的答案。

---

### 8. ChatGPT 的两个隐私开关，方向正好相反

**不想让新对话参与训练？** 在设置的数据控制里，**关闭**“为所有用户改进模型”。如果浏览时还想向网站发送退出信号，则要**打开**[全局隐私控制](https://t.me/aigc1024/29028)。它不是第二个训练开关，部分地区或客户端可能看不到。🔒

---

### 9. 两个模型都认出了猫，它们看到的是同一件事吗？

**认出是猫，不等于记住了同一只猫。** 🐈 BestBlogs 整理的 [MIT 研究者访谈](https://www.bestblogs.dev/en/video/741f93e33?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)谈到，独立训练的视觉和语言模型，在**大类**上可能很接近，细节却会分叉。拿两张相似的猫照试试：先让两个模型各写一句描述，再问**哪只前爪有白斑**。第二问比第一问更容易看出差别。

![Phillip Isola 谈不同模型如何形成相似概念｜BestBlogs 访谈封面](https://www.bestblogs.dev/en/video/741f93e33/opengraph-image?16af2e0a15545dfe "Phillip Isola 谈不同模型如何形成相似概念｜BestBlogs 访谈封面")

---

### 10. 拿咖啡问题训练模型，怎么学出了「我要罢工」？

**训练时聊拿铁，换个话题却闹起了辞职。** ☕ 量子位介绍了一项[训练数据副作用研究](https://www.qbitai.com/2027/01/520618.html)。研究团队专门挑出能引发**意外行为**的数据，并不是平常问几句咖啡就会这样。如果你在调自己的助手，改完提示词，除了重试旧错题，再加一道**以前答对的无关问题**，看看有没有改坏别处。

---

## **◎ 行业变化与个人影响**

### 如果 AI 能写代码，你会换行吗？

**隔了 11 个月，提问者又问了一遍。** [这次提问里附着上次的讨论](https://news.ycombinator.com/item?id=51146328)。💬 不妨先写下自己的答案，再打开两帖。各找一条和你做相同工作的回复：对方是真的换了工作，还是只说打算换？

---

## **⌘ 开源 TOP 项目**

### DavidHDev/react-bits：给页面添一处动效

**先挑一处会动的地方。** 🎬 [react-bits 组件库](https://github.com/DavidHDev/react-bits)面向 React 和 Next.js 开发者，也能给 AI 编程助手参考。今日新增 **397 星**。试用时只换首屏标题的入场效果，再用手机看一遍：动画播完前，能不能先读清标题？

![React Bits 的动效组件展示｜项目 README](https://raw.githubusercontent.com/DavidHDev/react-bits/main/public/assets/readme/hero-light.webp "React Bits 的动效组件展示｜项目 README")

---

### t8y2/motty：把远程桌面和文件传输放进一个窗口

**看远程桌面、传文件，不用来回换工具。** 💻 [motty 支持多种连接方式](https://github.com/t8y2/motty)，包括 SSH、SFTP 和 VNC/RDP，还能接入 AI 助手。今日新增 **124 星**。先在测试环境用一个小文件试试，核对目标目录和文件大小。

![motty 的多协议工作窗口｜项目 README](https://images.weserv.nl/?url=https%3A%2F%2Fraw.githubusercontent.com%2Ft8y2%2Fmotty%2Fmain%2Fassets%2Freadme-hero.png&w=960&output=webp "motty 的多协议工作窗口｜项目 README")

---

## **◉ 社媒精选**

### Antigravity 重置了 Gemini 额度，别看错用量页

**这次说的是 Antigravity 里的 Gemini。** 帖中转引 Varun Mohan 的消息，称[这部分额度已重置](https://x.com/dotey/status/2139141975789977705)。🔄 手里有个没跑完的任务？先在 **Antigravity** 里看可用量。这条消息没有说 Gemini 网页版或 API 的额度也变了。

---

## **🧭 知识干货**

### 从 LLM-as-a-Judge 到 Agent-as-a-Judge：Agent 任务的验收方法

[WaytoAGI 原文](https://waytoagi.feishu.cn/wiki/MA4KwWwO4iwQKEkb91bcA0Apnjc) · 2026-12-31 更新日志 · AI 雷达导读摘录

你是不是常遇到智能体说任务完成了，实际却没做好的情况？文中提到可以用独立的验收环节来核实，比如让专门的智能体验收员调用工具查证，像核对研究简报的引用链接是否真实有效，避免被表面的完成报告误导。

**自己验一条：** 打开 AI 报告里的第一条引用，找出原句。数字对得上，统计时间和对象也一样吗？只要有一项不同，就别把这条结论发出去。

> **日报自制示例**：原文说「8 人完成试用」，报告写成「8 人付费」。数字没变，意思却变了。

## **😄 AI趣闻**

### 到底是谁在多线程？

一位网友说，以前恨不得“电脑后台开着codex，前台开着电视剧，平板玩着金铲铲，手机开着抖音”。后来他[不再为了用完额度硬找活](https://linux.do/t/topic/3466542)。这回终于能从头到尾跑完一个**长任务**。🍿 不是代码，是**一部 54 集的电视剧**。

## **❓ 相关问题**

### Codex 上报过代码改动，换个 ChatGPT 账号就能解决吗？

**不用为这件事换号。** 据[这次上报问题的说明](https://www.36kr.com/p/4137149690160896)，出错的是桌面端处理代码差异的过程。换套餐不等于修复客户端，也不能撤回已经发出的内容。

如果你本来就用 **ChatGPT Pro 200 美元档**，到期后还想保留原账号，可以对照[爱窝啦·AI账号店的 ChatGPT Pro 续费月卡](https://www.aivora.cn/products/chatgpt-pro-20x-renewal-monthly)，看清档位再下单。只想改隐私选项，不需要付费。
