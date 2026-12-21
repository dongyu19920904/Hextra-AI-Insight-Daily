---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/21
breadcrumbs: false
next: /2026-12/2026-12-21
description: "Anthropic 宣布从下一代 Opus 起拦截外部预训练请求，同时限制公开模型的 LLM 研发能力上限。 多个方向的更新都指向同一件事：Agent 的运行边界正在被重新划定，从沙盒隔离到前端协议再到本地推理引擎。 今天优先看 NOCA 和 ag-ui-protocol 两个仓库，再核实 Ant…"
cascade:
  type: docs
---

## **今日摘要**

```
Anthropic 宣布从下一代 Opus 起拦截外部预训练请求，同时限制公开模型的 LLM 研发能力上限。
多个方向的更新都指向同一件事：Agent 的运行边界正在被重新划定，从沙盒隔离到前端协议再到本地推理引擎。
今天优先看 NOCA 和 ag-ui-protocol 两个仓库，再核实 Anthropic 拦截策略对你现有训练流程的实际影响范围。
```

## **🔥 今日焦点 TOP 10**

### 1. Anthropic 限制预训练研究引发大规模反弹

**外部研究将被拦截。** 📄 Anthropic 联合创始人 Sam McCandlish 在[官方公告中区分了两项措施](https://www.anthropic.com/news/expanding-safeguards-ai-research)。从下一款 Opus 起，API 会识别并拦截大语言模型预训练请求，触发时提示用户可改用早期版本；从 Claude Fable 5.2 起，公开模型在 LLM 研发能力上将不超过 Opus 5.5。公司解释称，**算法一旦传播就难以收回**，内部研究模型不受限制。外界批评认为此举威胁 AI **开放性**，非大语言模型工作（如推荐、反欺诈）不在拦截范围内，但公司承认相关任务可能被误判。


![Anthropic 限制预训练研究引发大规模反弹 · 原文配图](https://assets.claude.com/58c4f529037701c4a6c51983dc9474d506e9df69.png?w=640&q=70&fm=webp&fit=max "Anthropic 限制预训练研究引发大规模反弹 · 原文配图")

---

### 2. NVIDIA 开源 NOCA 多智能体框架

**多智能体沙盒隔离已开源。** 📦 Gorden Sun 在[这条介绍帖中描述了 NOCA 的核心设计](https://x.com/Gorden_Sun/status/2134679482577621047)：通过英伟达 OpenShell 沙盒与独立虚拟机实现环境隔离，单个终端可同时指挥多个 AI 智能体。框架内置规划、执行与评估三段分工，支持接入外部模型，**覆盖桌面应用**、浏览器和命令行任务。帖子举例：xQc 直播时曾遭语音连麦**提示词注入攻击**，GPT 被迫关机，说明无沙盒隔离的 Computer Use 存在真实风险。想自建 Computer Use 流程的开发者可关注仓库 `NVIDIA/NOCA`。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2134679413929455616/vid/avc1/1600x900/18Qsmhlh2KH_c2pt.mp4?tag=29"></video>

---

### 3. Compute Cheap 自测 DeepSeek V4.1 Flash 生成速达 812 token/s

**第三方测速属于自测数据。** 📄 Compute Cheap 在[其模型页面公布了测速条件](https://compute.cheap/models/deepseek-v4-1-flash)：一小时内 4,**129 次**请求的生成速度中位数为每秒 **812 个 token**，首 token 等待时间中位数 283 毫秒。每百万 token 普通输入收费 0.0938 美元，输出收费 0.375 美元，页面另列的 0.0094 美元混合估算假定 95.2% 为缓存命中输入。如果频繁提交新材料或要求长回答，实际账单会与混合估算有明显差异，标题所称"全市场最快最便宜"无法从这组自测中验证。


![Compute Cheap 自测 DeepSeek V4.1 Flash 生成速达 812 · ](https://compute.cheap/og.png?v=2 "Compute Cheap 自测 DeepSeek V4.1 Flash 生成速达 812 · ")

---

### 4. fxtwitter API 可让 Agent 免登录抓取 X 内容

**Agent 读 X 内容有现成免费接口。** ⚙️ 宝玉在[这条实测帖中介绍了 fxtwitter](https://x.com/dotey/status/2134778081307173318)：这是一个开源免费的 API，每个 IP 每分钟限 **1000 次**请求，支持普通推文和 X Article。他本人未主动配置，而是把 X 链接扔给 Antigravity 后，模型**自主调用了该 API** 完成抓取。部分模型并不知道这个接口，可能需要在提示词里主动说明。

![fxtwitter API 接入 Agent 抓取 X 内容](https://pbs.twimg.com/media/HaBBAyPW0AAK3FU?format=jpg&name=orig "fxtwitter API 接入 Agent 抓取 X 内容")

---

### 5. InvisiSpeech：舌动无声即可向 AI 下达指令

**不用出声就能和 AI 对话的设备出现了。** 💻 苏黎世联邦理工学院研究团队开发的 InvisiSpeech 是一款藏于牙齿的微型设备，[Telegram 频道 AI 探索指南整理了这项研究](https://t.me/aigc1024/28402)：只需用舌头做出"说"的动作，设备通过口腔内细微振动识别指令，无需发声。在 50 种**预设指令**测试中，识别准确率最高达 **91.5%**。配合隐形耳机可实现隐蔽双向通信，当前测试范围限于预设指令集。

---

### 6. Section 工程师 Steve 的 agent 产出比达 4:1

**个人工作流调优让 agent 产出翻倍。** ⚙️ Louiscard 在[即刻这条帖子中转述了 Section 的内部数据](https://m.okjike.com/originalPosts/6b27b128377d3c8ff965e2ba)：工程师 Steve 的 agent-to-human hours 达 4:1，近 90 天交付增速 **78%**，而全公司均值只有 0.39:1。Steve 的做法分三步：先让 AI 总结自己反复在做的事，再把固定模板和每次要变的部分分开，最后让 AI 把模板封装成 Skill。这套流程代价是**每周约 15% 的时间**在改流程，AI 月花费约 6000 美元（发帖人自述数字，未经第三方核实）。

![Section 工程师 Steve 的 agent 工作流示意](https://cdnv2.ruguoapp.com/FnOoByYuyMXqfPPuFCUdZTa_WBWsv3.jpg "Section 工程师 agent-to-human hours 数据")

---

### 7. 研究者警告：有政府影响力的职业会减速 AI 应用

**政府干预能显著约束 AI 实验室的发布空间。** 📄 Ethan Mollick 在[这条推文中提出了 2026 年被低估的一条判断](https://x.com/emollick/status/2134702631868321927)：政府对 AI 实验室能做什么、能**发布什么有相当大**的权力。他预测，医生、律师、教师等与政府关系密切的职业，会主动减缓 AI 应用并要求保留人工环节。这一判断是个人观点，原帖未提供具体案例或数据支撑；从业者在这些**受监管行业**规划 AI 工具接入时值得纳入考量。

---

### 8. Sip 更新：链接自动抓取、MCP 和 CLI 增强

**复制链接即可自动保存页面内容。** 💻 Sip 作者向阳乔木在[更新说明帖中介绍了三项变化](https://x.com/vista8/status/2134587969009017200)：左侧栏**支持自定义隐藏功能**、按 `option+command+o` 自动抓取当前链接页面并保存、MCP 与 CLI 能力增强后**不开软件**也可查询总结资料。作者说后续会持续做性能优化，功能稳定后计划推出手机版。目前属于开发者自述，功能实际体验以使用时版本为准。

![Sip 界面自定义与链接抓取功能截图](https://pbs.twimg.com/media/HZ-UU_1bUAA32Q5.jpg?name=orig "Sip 新版界面自定义截图")

---

### 9. 面壁智能姚远谈端侧 AI 现状

**端侧模型与硬件协同正在进入实质阶段。** 📄 量子位报道了面壁智能姚远在 MEET2027 大会上的[发言，整理称其提到"模型与硬件协同边界正在被重新定义"](https://www.qbitai.com/2026/12/518200.html)。摘要仅提供这一概括性判断，具体数据、产品或时间节点未从摘要中得到支持。端侧 AI 进展关注者可查看原文获取完整内容。

---

### 10. Codex 会话绑定供应商问题有补丁方案

**切换供应商无需重启 Codex 的补丁已出现。** 💻 LINUX DO 社区用户 chenhu 发帖介绍了一个[Codex 会话绑定供应商问题有补丁方案](https://linux.do/t/topic/3395686)：Codex 原生的自定义模型供应商功能会让旧会话持续请求原先绑定的供应商，该补丁在供应商页和会话栏新增"**统一使用默认提供商**"按钮，点击列表中任意供应商即可切换，**无需重启**。这是社区开发者的个人补丁，非 Codex 官方更新，安装前建议确认兼容性。

---

## **⌘ 开源 TOP 项目**

### ag-ui-protocol/ag-ui：智能体前端接入协议

**把 Agent 引入前端应用的标准协议。** ⚙️ [ag-ui-protocol/ag-ui 仓库](https://github.com/ag-ui-protocol/ag-ui) 定义了智能体与用户界面之间的交互协议，用 TypeScript 编写。今日新增 57 Stars，总计 23,343 Stars。适合正在构建 Agent 驱动前端、希望统一接口规范而非自行约定通信格式的前端开发者试用。

---

### 1jehuang/jcode：Rust 编写的多智能体编程框架

**重度多智能体开发工作流的高性能框架。** 💻 [1jehuang/jcode](https://github.com/1jehuang/jcode) 用 Rust 构建，专门面向需要多个 Agent 协作完成编程任务的场景。今日新增 180 Stars，总计 23,056 Stars。适合对延迟和资源占用有较高要求、同时在探索多 Agent 编程自动化的开发者评估。

---

### antirez/ds4：本地运行 DeepSeek 4 Flash 的推理引擎

**支持 Metal、CUDA 和 ROCm 的本地推理引擎。** 💻 [antirez/ds4](https://github.com/antirez/ds4) 用 C 语言编写，可在 macOS（Metal）、NVIDIA（CUDA）和 AMD（ROCm）设备上本地运行 DeepSeek 4 Flash 和 PRO。今日新增 202 Stars，总计 25,046 Stars。适合想在本地跑 DeepSeek 4 且不依赖第三方 API 的开发者和研究者。

---
## **❓ 相关问题**

**Codex 的会话绑定供应商问题，官方还没修，怎么临时解决？**

目前这是 Codex 原生供应商功能的一个已知痛点：旧会话会继续请求原来绑定的供应商，切换时必须重启。社区用户 chenhu 在 [LINUX DO 发布了一个 fast patch](https://linux.do/t/topic/3395686)，在供应商页和会话栏新增按钮，点击即可切换，无需重启，属于第三方补丁，非官方方案。目录展示的是公开商品类别，具体可用功能和版本以官网实时页面为准。

想继续用原账号，等会员到期再看[爱窝啦·AI账号店的 ChatGPT Pro 100刀档 充值续费（月卡）](https://www.aivora.cn/products/xu-fei-chong-zhi-yue-ka-dao)。