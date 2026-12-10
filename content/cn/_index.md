---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/10
breadcrumbs: false
next: /2026-12/2026-12-10
description: "开源模型 Nex 266B 平均分反超英伟达 550B，权重已按 Apache 2.0 放出。 从 OpenRouter 报告到字节集中算力，资源正在向 Agent 与基础模型收拢。 今天先试 Nex 底座和本地转录工具，Agent 用量数据也值得核实。"
cascade:
  type: docs
---

## **今日摘要**

```
开源模型 Nex 266B 平均分反超英伟达 550B，权重已按 Apache 2.0 放出。
从 OpenRouter 报告到字节集中算力，资源正在向 Agent 与基础模型收拢。
今天先试 Nex 底座和本地转录工具，Agent 用量数据也值得核实。
```

## **🔥 今日焦点 TOP 10**

### 1. ChatGPT 新增聊天内警告和临时停号机制

**安全护栏升级了。** OpenAI 官网公布，与 Moonshot 合作为 ChatGPT [增加了暴力相关伤害的干预机制](https://openai.com/index/violence-interventions-in-chatgpt)。具体措施包括**聊天内警告**和**临时暂停账号** 🛡️。目标是在伤害发生前更早介入，而不是事后封禁。高频使用 ChatGPT 处理敏感话题的用户，今后会先看到提示。

![ChatGPT 新增聊天内警告和临时停号机制 · 原文配图](https://images.ctfassets.net/kftzwdyauwt9/7uJggI6a3PM6AQYCvjywjm/d248407faee5e6d49f235d4f862fb0ca/violence-interventions-conversation-and-account-pause.webp?w=640&q=90&fm=webp "ChatGPT 新增聊天内警告和临时停号机制 · 原文配图")

### 2. Gemini 推出艺术家共创视觉风格

**出图能锁定大师风格了。** 谷歌 **Gemini** 官方账号发帖，[Gemini 推出艺术家共创视觉风格](https://x.com/GeminiApp/status/2130408817766944946)。每种风格由创作者本人参与设计，把他们的个人视觉语言**转化为可复用的出图参数** 🎨。常用 Gemini 出图的用户，现在可以把整套审美固定成一个风格直接调用。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2130375960189116416/vid/avc1/1920x1080/6bw3H5lO_SH1Vmzq.mp4?tag=29"></video>

### 3. 开源 MoE 模型 266B 跑分反超英伟达 550B

**开源底座又超车了。** Nex 宣布发布 Nex-N3-266B-Base，[开源 MoE 模型 266B 跑分反超英伟达 550B](https://www.bestblogs.dev/en/status/2130724159512592774?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)。18 项基准平均得分 **76.30**，高于 NVIDIA 550B Nemotron-3 的 **72.27** 🧠。活跃参数仅 138 亿，训练用时两个月。想找开源底座做部署的团队，多了一个高分选项。

### 4. 浙大校友三年两度摘得 NeurIPS 最佳论文

**英伟达研究拿下学术最高认可。** 据量子位[报道的获奖详情](https://www.qbitai.com/2026/12/516163.html)，一位浙大校友在三年内**第二次**获得 **NeurIPS** 最佳论文 🏆。本届获奖工作与英伟达开源模型相关。整个 11 月焦头烂额的英伟达，12 月在学术上扳回一城。

### 5. Metal 重写后转录速度达 397 倍实时

**本地转录快得反常。** 向阳乔木实测，[Metal 重写后转录速度达 397 倍实时](https://x.com/vista8/status/2130325704911024452)。1 小时音频只需 **9 秒**，同款 PyTorch 版要 **54 秒** ⚡。词级时间戳和热词注入目前还没有。常处理长录音的人，可等社区迭代几版再接入。

### 6. Meta Muse Ember 1.1 在 OpenCode 免费开放

**免费窗口还剩不到一周。** 开发者发帖称，[Meta Muse Ember 1.1 在 OpenCode 免费开放](https://x.com/Gorden_Sun/status/2130689799392833942)。速度据其实测达到 **300 token 每秒**，主观感觉比 DeepSeek 1017 略强 🤖。后续 API 定价据其说法将低于 DeepSeek，但这是个人说法，不是官方公告。想蹭**免费额度的开发者**，本周内记得先跑起来。

![Muse Ember 1.1 实测截图](https://pbs.twimg.com/media/HZG7B-kbUAAiCkS?format=jpg&name=orig "Muse Ember 1.1 实测截图")

### 7. OpenRouter 报告：Agent 吞掉全平台 79% 的 Token

**用量主力已经换了物种。** 据 AI 探索指南整理的 [OpenRouter《2026 AI 现状报告》关键数据](https://t.me/aigc1024/28010)，今年平台年 Token 消耗增至 **25 倍**，达 3130 万亿 📊。2 月 6 日起 Agent 单日消耗首次超过人类，11 月 Agent 仅占 **21%** 的请求数，却吃下 79% 的 Token。做容量规划和计费的团队，该按 Agent 场景重新估算了。

### 8. 字节发全员信集中算力，赛马模式结束

**大模型竞争逼着字节收拢资源。** 莫唯书 Mark 分析，[字节跳动通过全员信宣布新一轮大规模组织调整](https://m.okjike.com/originalPosts/6b1817d8dad3a5d3990cb18f)。他认为各业务线自建 AI 链路会造成**算力和人才的重复浪费** 🏢。调整逻辑是把资源向基础模型集中，各业务线高自主权的时代告一段落。在字节做 AI 相关岗位的从业者，可留意后续合并和转岗动向。

![字节组织调整分析配图](https://cdnv2.ruguoapp.com/FkO5cqKC47bMam93yvW97jkuEZwmv3.png "字节组织调整分析配图")

### 9. AI 生成 UI 有八大坏味道，根因已被拆清

**AI 味有病理报告了。** 设计师牛村木木山发帖，[拆解了 AI 生成界面的三大根因和八大典型坏味道](https://m.okjike.com/originalPosts/6b18f700726670b208fc2415)。根因之一是 RLHF 炫技陷阱：标注员偏爱"看起来丰富"的截图，把**安静克制**的工具界面比下去了 🖥️。判据很干脆：元素不能定位用户、传达状态或**降低认知摩擦**，就该删。用 AI 出界面的人可以拿它当验收清单。

### 10. 注册 ChatGPT 编程功能卡在海外手机号

**卡人的还是实体 SIM 卡。** 有用户在 [注册 ChatGPT 编程功能卡在海外手机号](https://www.v2ex.com/t/1263385#reply8)，核心问题是需要海外手机号验证，而海外号要有**对应地区的实体卡** 📱。讨论集中在办哪个地区的卡更实用。打算开号的人，先确认自己用网页版对话还是**本地编程接口**，选择路径不一样。

---

## **⌘ 开源 TOP 项目**

### PurpleDoubleD/locally-uncensored：本地一体化 AI 工作室

**桌面 AI 全家桶开源了。** [PurpleDoubleD/locally-uncensored 已公开全部代码](https://github.com/PurpleDoubleD/locally-uncensored)，把聊天、图像与视频生成、编程智能体集成进一个应用，支持 Windows 和 Linux 🖥️。今日新增 **504 Stars**，累计 **6331**。无需 Docker、无需终端、无需云端，不想配环境的个人用户可以直接试。

![PurpleDoubleD/locally-uncensored：本地一体化 AI 工作室 · ](https://raw.githubusercontent.com/PurpleDoubleD/locally-uncensored/master/docs/demo.gif "PurpleDoubleD/locally-uncensored：本地一体化 AI 工作室 · ")

### ethanplusai/sellbird：跑在自己套餐上的外联平台

**冷邮件获客有开源方案了。** [ethanplusai/sellbird 已公开核心代码](https://github.com/ethanplusai/sellbird)，运行在用户自己的 Claude 或 ChatGPT 套餐上，能查公司和决策者、验邮箱、写个性化冷邮件并处理回复 ✉️。今日新增 **264 Stars**，累计 **9803**。做 B2B 销售的开发者可以直接部署在自己账号上跑。

![ethanplusai/sellbird：跑在自己套餐上的外联平台 · README 展示图](https://raw.githubusercontent.com/ethanplusai/sellbird/main/docs/screenshots/in-claude-light.png "ethanplusai/sellbird：跑在自己套餐上的外联平台 · README 展示图")

### hindsightai/hindsight：会学习的智能体记忆

**Agent 记忆有成熟开源方案了。** [hindsightai/hindsight 已公开核心代码](https://github.com/hindsightai/hindsight)，给智能体提供可持续学习的记忆层，让 Agent 在长任务中积累上下文 🧠。今日新增 **1573 Stars**，累计 **68353**，是今日日榜涨幅最高的 AI 项目。做长任务 Agent 的开发者适合优先接入试验。


![hindsightai/hindsight：会学习的智能体记忆 · README 展示图](https://raw.githubusercontent.com/hindsightai/hindsight/main/hindsight-docs/static/img/hindsight-github-banner.png "hindsightai/hindsight：会学习的智能体记忆 · README 展示图")

---
## **◉ 社媒精选**

### Claude 协助博士生在公开数据里发现矮行星候选

**Claude 下场找星星了。** Anthropic 官方账号发帖介绍，[星系研究方向博士生 Nolan Koblischke 用 Claude 在公开望远镜数据中发现了一个新矮行星候选体](https://x.com/AnthropicAI/status/2130380794904317956)。海王星外目前已确认的大型天体只有几十个 🔭。这次发现说明模型能帮研究者处理海量公开数据，不只是回答问题的聊天工具。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/tweet_video/HZChPMlW0AAQrpg.mp4"></video>

### 数论学者自宣借助 Claude 证出 abc 猜想

**数学圈被震了一下。** Levent Alpöge 在 X 上发帖，[列出针对 abc 猜想、Vojta 猜想等多个数论难题的证明声明](https://twitter.com/__alpoge__/status/2130080183470411888)。目前只公开了 Lean 定理陈述，完整证明称稍后放出 🧮。人与 Claude 各自完成了哪些工作，原帖没有说明。结论能否成立，需要同行检验。

---

## **😄 AI趣闻**

### 花一毛钱翻完五年没动过的素材库

家里5.8TB的视频素材堆了好几年，想找一个特定镜头只能一小时一小时地拖进度条🎬。这次用 **Gemini Decisions API** 给 **160段视频** 各设了9个检查项，[模型一遍跑完1440次判断选出前7段](https://x.com/dotey/status/2130395451685851206)，总花费 **1.5美分**。按这个价，把全部11,479个视频打完标签也不过1到6美元。找了五年没找到的镜头，输不起的反而是进度条。

![花一毛钱翻完五年没动过的素材库 · 原文配图](https://pbs.twimg.com/amplify_video_thumb/2130049505928380416/img/01lHqQbbjAO7Ta5F.jpg "花一毛钱翻完五年没动过的素材库 · 原文配图")

## **❓ 相关问题**

### 注册 Codex 卡在手机号验证，该怎么绕过这一步？

**先找到一个可用的境外手机号完成验证。** [V2EX 上的讨论](https://www.v2ex.com/t/1263385#reply8)显示，国内用户注册时普遍卡在短信这一步，美区卡是常见选择。已经有账号的用户可以续费 [爱窝啦·AI账号店的 ChatGPT Plus｜充值续费【半价月卡】](https://www.aivora.cn/products/chatgpt-plus-half-price-renewal-monthly) 跳过注册环节直接用。