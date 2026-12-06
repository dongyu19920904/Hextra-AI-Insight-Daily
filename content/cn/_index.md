---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/6
breadcrumbs: false
next: /2026-12/2026-12-06
description: "OpenAI 与 SpaceX 达成续供协议，GPT 留在 Grok Build，Astra 也加入模型列表。 Qwen 发布一款开放权重模型；微软团队测试了给强模型少设规则的办法。 编程看智能体框架怎么选，刷到 AI 爆款则可以往下看一眼发布服务的报价。"
cascade:
  type: docs
---

## **今日摘要**

```
OpenAI 与 SpaceX 达成续供协议，GPT 留在 Grok Build，Astra 也加入模型列表。
Qwen 发布一款开放权重模型；微软团队测试了给强模型少设规则的办法。
编程看智能体框架怎么选，刷到 AI 爆款则可以往下看一眼发布服务的报价。
```

## **🔥 今日焦点 TOP 10**

### 1. OpenAI 与马斯克和解，GPT 续供 Grok Build

**从宣布断供到达成续供协议，相隔 96 天。** 据[新智元刊于 36 氪的报道](https://www.36kr.com/p/4098562313454597)，OpenAI 曾在原定断供日临时延长供给。当地时间 12 月 2 日签下新协议，GPT 留在 Grok Build（原 Cursor），**Astra 也加入模型列表**🤝。新协议还进一步约束了模型与输出的用途。

![OpenAI 与 SpaceX 续供协议报道](https://img.36krcdn.com/hsossms/20261205/v2_43e0c0bcd64d461ba5b8bb7ed63ac865@000000_oswg623325oswg1080oswg459_img_000?x-oss-process=image/format,jpg/interlace,1 "OpenAI 与 SpaceX 续供协议报道")

---

### 2. 一个 AI 硬件团队在融资时被追问增长

**能把产品做出来，不等于投资人看得懂你怎么找到客户。** 一位创业者[在即刻讲了硬件团队的融资经历](https://m.okjike.com/originalPosts/6b12f0545d0c8bd9658b9df0)📄。按他的转述，这个团队拿过海外投资，但在接洽国内孵化器时，**缺少负责增长的人**成了被拒的理由之一。这是个案，不代表行业门槛。试讲融资材料时，可以先让别人追问一句：下一批客户从哪来？

---

### 3. Android 大仓库检出不到 8 秒，靠的是按需拉文件

**让编程智能体少等一轮检出。** 近日的开发者解读再次提到 Google 在 11 月开源的 ABFS。按[Android 团队的原始测试](https://developers.googleblog.com/accelerating-development-for-massive-git-repositories/)，Android 代码库从约 **36 分钟**缩到 **8 秒以内**⚙️。按需加载文件后，多开工作区不用先为每一份都拉完整仓库。构建还有服务器与缓存条件，不能把 Android 的成绩当所有仓库都能达到的数值。

---

### 4. 微软实验：少做预设，强模型部分任务更省

**框架越薄，强模型反而更省。** [FreeHand 项目报告了五类任务的对比结果](https://microsoft.github.io/FreeHand/)。覆盖五类任务的 **11 个**配置里，高档模型得分都高于各自的原厂框架🧪。部分受控复跑中，其他框架平均耗时更长。但换成**较低档模型后原厂框架重新占优**，成本结论也只基于测试任务和标价。选框架前，先看清自己用的是哪档模型。

---

### 5. Qwen4-35B-A3B 放出开放权重

**千问又多了一个可自行评估的模型。** 团队在[官方模型卡发布了 Qwen4-35B-A3B 权重](https://huggingface.co/Qwen/Qwen4-35B-A3B)🧩。它采用 **MoE** 架构，推理时不是让整个模型的所有专家都参与每一步。跑本地服务前，先看权重和上下文需要多少内存，别把每步激活的参数量当成加载整个模型所需的空间。

---

### 6. 看似自然走红的 AI 发布，标价 20 万美元

**爆款演示不一定是自然走红。** 一篇[调查文对照了营销机构的报价](https://tornikeo.com/your-attention-costs-100k/)。作者称 Doomers AI 把 Jev 等发布列为客户案例，同类服务起价**从 10 万美元上调到 20 万美元**🎭。机构案例称首小时覆盖约 80 至 **100 个**账号。这里说的是报价和机构自述，不是客户实付账单。

---

### 7. 加州 AB 1609 要求适用的大企业提供转人工入口

**不能把机器客服冒充成人。** [CalMatters 收录的 AB 1609 最终条文](https://calmatters.digitaldemocracy.org/bills/b-29278)显示，法案 9 月签署，针对符合门槛的大企业📄。条文要求提供清楚的人工入口；接到请求后应尽力在 **15 分钟内接通**，或提供 **一个工作日内的具体预约**。并不是所有商家、所有渠道都要在 15 分钟内响应。

---

### 8. OpenAI 与 Anthropic 联合披露加密弱点

**两家实验室一起报了忧。** [OpenAI 发布的联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography)称部分在线使用的密码系统存在弱点🔐。声明同时支持加快采用 NIST 的后量子标准。两家强调**后量子标准不受影响**，未点名具体算法。维护线上服务的团队，可以借此复核自己的加密依赖。

---

### 9. Juice-1 亮相，专做前端页面设计

**设计模型多了个专做前端页面的新玩家。** Gorden Sun [用 Juice-1 生成了页面](https://x.com/Gorden_Sun/status/2129231369779970455)🎨，觉得版式**比 Variant 更像模板**。这是他对样例的主观评价。选工具时，不妨用自己最常做的页面出同一道题，比谁生成的页面更容易修改。

---

### 10. OpenAI Dot 主动改进常重量码下界

**代理自己干起了数学。** 一位用户[记录了 OpenAI Dot 的主动发现](https://echo.ls/dots-cwc/)🧮。**Dot** 以 630 码字的结果为起点，用托管 CPU 搜索得到 **633 个码字**。作者重建并独立验算，确认 A(32,12,15) 至少为 633。它核对了全部 200,028 对码字。这不能证明 633 就是上限，作者也没主动要求它改进这个界。

---

## **⌘ 开源 TOP 项目**

### Niko1221/Strata：消费级硬件跑大模型

[Niko1221/Strata 已公开核心代码](https://github.com/Niko1221/Strata)💻，提供 Windows、Linux、Mac 安装入口。当天新增 **804 Stars**，总数约 5.2 万。想在消费级硬件上跑模型，先核对自己的设备与模型大小，再看项目的兼容性说明。

### ggml-org/llama.cpp：轻量 LLM 推理

[ggml-org/llama.cpp 维护着 C/C++ 推理实现](https://github.com/ggml-org/llama.cpp)🦙。它长期是本地部署大模型的底层选择。当天新增 **173 Stars**，总数超过 **13.7 万**。想在自有服务器上跑开源模型的开发者，可以从它入手。

### figma/mcp-server-guide：Figma MCP 使用指南

[figma/mcp-server-guide 整理了服务器用法](https://github.com/figma/mcp-server-guide)🎨。它帮助把 Figma 的设计上下文接入智能体工作流。当天新增 **14 Stars**，总数约 2,400。用 Figma 做设计又想接 MCP 的开发者值得一读。

---
## **◉ 社媒精选**

### AI 能包办开发杂活，产品取舍还得自己做

**写得快，不代表选得对。** DrawSolve 的开发者[复盘了五个月用 AI 做产品的经历](https://drawsolve.com/blog/building-with-ai)🛠。他把一部分实现工作交给 AI，但仍由自己判断哪些结果可信，哪些功能值得做下去。做独立产品，可以用 AI 缩短试错时间，把省下的时间留给它答不了的那部分：用户到底在卡什么。

### 「电子女工」称呼引争议，作者回应动机

**争议盖过了处境本身。** 作者[在即刻回应了这篇文章的争议](https://m.okjike.com/reposts/6b12f4cc0d14f010b2b6bf68)💬。有人质疑她借性别议题获取流量，也有人认为这个称呼本身是歧视。她坚持想讨论 AI 从业者的劳动处境，**而非定义整个女性群体**。讨论 AI 影响时，造 AI 的人过得怎样同样值得看。

### Altman 转发致谢 Anthropic 的损失曲线分享

**对手互相亮起了进度。** Sam Altman [公开致谢 Anthropic 的新研究](https://x.com/sama/status/2129286759980941733)📉。其首席科学家 Jared Kaplan 公布了自家模型的预训练损失趋势，并讨论用 loss 衡量前沿进度的优劣。此前 OpenAI 的研究员也分享过同类数据。基准越来越公开，对看热闹的人是好事。

![Anthropic 损失趋势研究](https://pbs.twimg.com/media/HYt8flGa8AAaHvI?format=jpg&name=orig "Anthropic 损失趋势研究")

---

## **😄 AI 趣闻**

### 七个工作区开好了，需求先退回来

向阳乔木本想优化截图工具，赶一赶 CleanShot X。[Gemini Carbon 一口气开了 7 个 worktree](https://x.com/vista8/status/2129264348757647372)🛠，回头却嫌他目标定小了：别只比截图，试试把割裂的几个工具接起来。人以为请了七个开发，结果第一个开口的是产品经理。

![Gemini Carbon 实测截图](https://pbs.twimg.com/media/HYypq1rbUAAXTS4.jpg "Gemini Carbon 实测截图")

---
## **❓ 相关问题**

### 用 Codex 跑代理任务，选官网还是中转？

**每天在终端跑几条 Codex 任务，先用现有 ChatGPT 账号试。** 微软的对照实验测的是 Codex 工具，不是 API 套餐。[OpenAI 的用量说明](https://learn.chatgpt.com/docs/pricing)也把订阅内用量和 API Key 计费分开了：自己写代码和给程序批量接接口，不必一起买。

还没订阅、打算新开一个月试用的人，可以看[爱窝啦·AI账号店的 ChatGPT Plus 成品号月卡](https://www.aivora.cn/products/cheng-pin-hao-yue-ka)。手上已有够用的账号，就不用为同一个工作流再买一份。
