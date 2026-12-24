---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/24
breadcrumbs: false
next: /2026-12/2026-12-24
description: "Anthropic 新发布的 Claude 5.6 同日曝出两条缺陷：密码学相关数学方向被限制，JSON 输出失败仍照常计费。 各家产品更新和开源动作的共同指向是降低接入门槛，从谷歌 GNM 的 Apache 2.0 授权到 OpenRouter 的可核查零留存，基础设施层正在把以前靠合同承诺的东…"
cascade:
  type: docs
---

## **今日摘要**

```
Anthropic 新发布的 Claude 5.6 同日曝出两条缺陷：密码学相关数学方向被限制，JSON 输出失败仍照常计费。
各家产品更新和开源动作的共同指向是降低接入门槛，从谷歌 GNM 的 Apache 2.0 授权到 OpenRouter 的可核查零留存，基础设施层正在把以前靠合同承诺的东西变成可验证的技术条件。
今天程序员先核实两件事：一是自己的 Claude 调用是否触碰数学限制，二是生产代码里有没有对 `schema_enforcement_failed` 的显式检测。
```

## **🔥 今日焦点 TOP 10**

### 1. Claude 5.6 数学限制令研究者无从使用

**数学研究受阻。** The Verge 报道，Anthropic 发布 Opus 5.6 和 Sonnet 5.6 时，同步对密码学相关数学方向加入了[保守安全限制](https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now)。限制原因是担忧模型协助破解 RSA 和椭圆曲线加密。与 The Verge 交流的数学家表示，这让 **Opus 5.6** 对他们的研究几乎没有用。🔒 正在用 **Claude** 做数学研究的用户，今天需要测试自己的具体任务是否受影响。

![Claude 5.6 数学限制令研究者无从使用 · 原文配图](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/STKS537_AI_MATH_7.jpg?quality=90&strip=all&crop=0%2C0%2C100%2C100&w=640 "Claude 5.6 数学限制令研究者无从使用 · 原文配图")

### 2. Claude 5.6 JSON 约束失效且照常计费

**输出约束已不可靠。** 💻 Notebookcheck 梳理 Anthropic 的[结构化输出文档变更](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html)，显示新版 API 未能匹配 **JSON** Schema 时也可能产生费用。响应可能带有 `schema_enforcement_failed` 标记，或返回空、不完整的 JSON。**只检查 HTTP 状态码**的应用会把失败操作误记为成功。正在把 Claude 接入生产流程的开发者，今天需要补全失败状态的检测逻辑。

![Claude 5.6 JSON 约束失效且照常计费 · 原文配图](https://www.notebookcheck.net/fileadmin/_processed_/5/a/csm_Claude-5.5-structured-output-guarantee-vs.-later-models-in-Anthropics-documentation_239852fe31.png "Claude 5.6 JSON 约束失效且照常计费 · 原文配图")

### 3. OpenRouter 推出可验证零数据留存通道

**数据留存承诺变得可核查。** **OpenRouter** [发布 Verified ZDR](https://openrouter.ai/blog/announcements/verified-zdr/)，首批覆盖 **127 个模型**端点。普通 ZDR 只依赖供应商合同承诺，新机制要求供应商满足额外技术条件并接受持续探测测试。🔍 Modal 是首家通过独立审计的供应商，每三个月复审一次。有数据合规要求的企业开发者，可在端点页面直接核对各供应商符合的具体条件。

![OpenRouter 推出可验证零数据留存通道 · 原文配图](https://openrouter.ai/blog/images/verified-zdr.png "OpenRouter 推出可验证零数据留存通道 · 原文配图")

### 4. Anthropic 与数学家合作形式化量子拓扑学

**量子拓扑进入 Lean 证明库。** Anthropic 官方账号**发布说明**，数学家 David Jordan 借助 Claude [把量子拓扑领域形式化为可机器验证的数学库](https://x.com/AnthropicAI/status/2135847190467641383)。量子拓扑此前在 Lean 中几乎没有代表性内容。**研究方法说明**已在 Anthropic 研究页面公开。🧮 这与同日曝出的数学限制新闻形成对照，说明限制针对的是密码学相关方向，并非数学整体。

### 5. OpenAI 展示 GPT-Ada 与艺术家协作动画

**人机协作动画有了新预览。** **OpenAI** 官方页面公布[由人类与 GPT-Ada 协作创作的动画作品](https://openai.com/index/animating-worlds)，注明 GPT-Ada 属于 Voyager 系列模型。摘要描述艺术家可用 AI 创作并精修全流程可编辑动画。🎬 **具体开放范围**和使用条件，摘要未说明。有动画创作需求的用户可关注该页面后续的访问说明。

![OpenAI 展示 GPT-Ada 与艺术家协作动画 · 原文配图](https://cdn.openai.com/ctf-cdn/c1b47b69-e43f-4295-9a17-7978682536d5/964d5bee-310c-4760-b542-23ac0481d87f.webp "OpenAI 展示 GPT-Ada 与艺术家协作动画 · 原文配图")

### 6. 谷歌以 Apache 2.0 开源 GNM 数字人框架

**数字人商用门槛降低了。** 📦 谷歌以 **Apache** 2.0 协议开源 GNM，据 AIBase 报道，该框架[谷歌以 Apache 2.0 开源 GNM 数字人框架](https://www.aibase.com/zh/news/33072)，单张图片即可生成可驱动的 3D 头部，兼容 PyTorch 等主流框架。**Apache 2.0 协议**意味着游戏、影视和 XR 团队可直接用于商业项目。有数字人资产需求的团队可先查看仓库 `google/GNM` 的接入文档。

![谷歌 GNM 数字人框架开源展示](https://upload.chinaz.com/2026/1223/6393362168934625482900926.png "谷歌 GNM 数字人框架开源展示")

### 7. SGLang 新增选项优化 AMD GPU 上 DeepSeek 推理

**AMD 显卡跑 DeepSeek 延迟能低一截。** SGLang 的一个拉取请求引入了新环境变量，BestBlogs 整理的 PR 摘要显示[该选项让 MoE 层免去 all-gather 通信](https://bestblogs.dev/en/article/1fcbe8b4f3?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)。在 4 × AMD MI355X 上测试，DeepSeek-V4.1-Flash 首 token 延迟降低 **14–18%**，吞吐量提升 8–13%。每处理 16k token 块可节省约 **12 ms** 通信开销。🖥️ 该选项默认关闭，需在 AMD gfx950 上手动启用。

### 8. 用同一提示词测三款视频模型的镜头语言

**同样的提示，三个模型呈现不同美学偏好。** 用户大楚兴奶龙王在即刻发布实测，[用同一提示词测三款视频模型的镜头语言](https://m.okjike.com/originalPosts/6b2b2385f0ea85e7e2c201eb) 的 **30 秒**短片直出能力。happywan prime 运镜表现力最强，但对复杂物理关系的理解不及 Seedance。**Seedance 2.6** 商业广告质感更精致，但作者评价其性价比偏低。🎥 作者提醒单次生成不足以判断模型能力上限和稳定性。



### 9. 英伟达物理仿真引擎底层引入竞赛冠军算法

**仿真底层换了新算法。** 量子位报道，英伟达物理仿真引擎底层[引入了来自竞赛的中国冠军算法](http://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&mid=2247972798&idx=1&sn=4dec861a9bb8bb4789dcdad38e5ebd4d&chksm=e9d2669f3181f5d58834f1becf80fb0b9c4b5009d2108eb380a7250697131314ad2847f1db71&scene=0&xtrack=1#rd)，物理 AI 领域仿真方向近期重新升温。英伟达、Google DeepMind 和 Disney Research 参与了相关开源仿真项目的联合开发。🔬 摘要未披露**算法名称**和具体性能数字，感兴趣的读者可查看原文获取技术细节。

![英伟达物理仿真引擎底层算法升级](https://mmbiz.qpic.cn/sz_mmbiz_jpg/A6fTew8FFGEKBhYhAIHeD9KGuN1rXicGPICywvYZBBdFdTLm3GogDXnZwPyAicLhR8JGrJWzucflThSPlfQia8hXNUb5HJZpibxlr85icl2WNsqw/640?wxtype=jpeg&wxfrom=0 "英伟达物理仿真引擎底层算法升级")

### 10. AI 融资市场转向"声量"作为代理指标

**融资逻辑在向注意力倾斜。** 用户莫唯书Mark 在即刻发帖指出，早期 AI 项目难以验证产品、收入和复购，[投资人最终转向声量作为代理指标](https://m.okjike.com/originalPosts/6b2a46dad5d86663caefcff2)。他描述了一个自我强化循环：会讲故事的人先拿到钱，再发 Demo，再融下一轮。📄 他以"Attention Is All You Need"比喻这套机制，属于**个人观察**，不代表市场整体状况。

![装疯卖傻，财富密码 最近AI圈像开了场大型行为艺术展，清华假男大、浙大表征王、上交本质哥，人人都](https://cdnv2.ruguoapp.com/ljrRLauDUY1OLkdnfYrrXOhhGPGYv3.png "装疯卖傻，财富密码 最近AI圈像开了场大型行为艺术展，清华假男大、浙大表征王、上交本质哥，人人都")

---

## **⚡ 产品与功能更新**

### 百度百舸面向具身模型提供训练基础设施

**具身模型训练有了专项平台。** 量子位报道，百度百舸[面向物理 AI 规模化落地](https://www.qbitai.com/2026/12/519073.html)，提供从数据基座到统一训练的完整链路。🤖 目标是让具身智能模型更快完成训练迭代。摘要未披露**具体性能数字**或接入价格，正在推进具身方向的团队可关注百舸的开放情况。

---
## **◎ 行业变化与个人影响**

### AI 博主逆向克隆独立游戏，开发者宣布退行

**一次网络冲突暴露了 AI 伦理边界。** 用户阑夕ོ 在即刻转述 IGN 报道：独立开发者 Rozz [花 5 年做完赛车游戏后在日志里注明不靠 AI](https://m.okjike.com/originalPosts/6b2b807af0ea85e7e2c201eb)，一位 AI 博主随后把 Steam Demo 丢进 AI，20 分钟内逆向出同款并免费挂上 GitHub，并在原作者主页留言嘲讽。**Rozz 宣布退出游戏行业**，AI 博主随后下架克隆版，声明称只是给人"上一课"，未道歉。📄 两方均同时遭到不同群体的网络攻击。

---
## **◉ 社媒精选**

### Ethan Mollick：模型对齐之外的风险被严重低估

**AI 风险讨论范围太窄了。** Ethan Mollick 在推文中指出，[当前对风险的关注集中在模型对齐和监管这两个象限](https://x.com/emollick/status/2135827950323048848)，另外两类风险路径受到的关注明显偏少。📄 他认为需要更宽泛的风险缓解框架，但推文未详细展开那两类路径的具体内容。这是研究者个人观点，不代表机构立场。

### 宝玉：GPT-Ada 动画让他想起 Sora 初亮相

**人机协作动画引发了情绪共鸣。** 宝玉在推文中分享，[看到 OpenAI 发布的 GPT-Ada 协作动画](https://x.com/dotey/status/2135841881376313488)，直接想起了当年 Sora 刚发布时的感觉。他转发了 OpenAI 官方演示视频，未做技术分析。🎬 这是个人第一反应，可与今日焦点第 5 条的官方信息对照阅读。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2135792941818134528/vid/avc1/1920x1080/63LMOkNBX18BA962.mp4?tag=29"></video>

### 木遥：知识内化已过时，训练才是当下重点

**"学习"和"训练"需要重新区分。** 木遥在即刻发帖提出，[AI 时代知识获取成本极低](https://m.okjike.com/originalPosts/6b2bab1c377d3c8ff9d64567)，坚持内化知识的价值正在下降。他把"学习"定义为用时间获取知识，把"训练"定义为积累不会忘记的能力。📄 他认为后者才是当下值得投入的方向。这是个人年终感想，不是研究结论。

---
## **❓ 相关问题**

### Claude 用来接进自己的工具，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html)；能否用，要看自己的账号界面。要用 API 接入，可对照[爱窝啦·AI账号店的 Claude/Gemini/Codex 三合一](https://www.aivora.cn/products/claude-gemini-codex-relay-credit-packages)的模型列表；中转不是官网会员。