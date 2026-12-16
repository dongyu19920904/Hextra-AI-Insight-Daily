---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/16
breadcrumbs: false
next: /2026-12/2026-12-16
description: "Google Lyria 4 支持局部改写旋律，DeepSeek Flash 静默切版本令现有接入自动换模型。 各家产品都在缩短从输入到执行的中间层：视频流直接推理、亚秒级机器人决策、长视频一次直出，截图轮询路线正在被替代。 DeepSeek 切版本影响所有在跑的批量任务，今天先核实接入行为是否变…"
cascade:
  type: docs
---

## **今日摘要**

```
Google Lyria 4 支持局部改写旋律，DeepSeek Flash 静默切版本令现有接入自动换模型。
各家产品都在缩短从输入到执行的中间层：视频流直接推理、亚秒级机器人决策、长视频一次直出，截图轮询路线正在被替代。
DeepSeek 切版本影响所有在跑的批量任务，今天先核实接入行为是否变化，再看 Skydive 与 Freefall 的技术路径差异。
```

## **🔥 今日焦点 TOP 10**

### 1. Google 发布 Lyria 4，改段不用重新生成整首歌

**局部改写是最大升级。** 宝玉的[推文整理了 Lyria 4 的核心变化](https://x.com/dotey/status/2132966147548983793)：生成后可以只重写某一段、只换某件乐器，或整首换曲风，旋律和人声保持不变🎵。API 每次调用 **0.1 美元**；Gemini App 目前仅对 Google AI Ultra 订阅用户**开放早期预览**，官方列出的歌词翻译语言不含中文。做音乐类产品的开发者今天可以在 Gemini API 里接入测试。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2132897894160064512/vid/avc1/1920x1080/1W_e3ttk_szlLkf7.mp4?tag=29"></video>

---

### 2. DeepSeek Flash 静默切版本，旧接入自动用新模型

**代码没改，模型已换。** [DeepSeek 官方更新日志](https://api-docs.deepseek.com/zh-cn/updates/)显示，12 月 14 日 `deepseek-flash` 指针已切至 1214 版，此前接入 1017 版的开发者**无需改代码**就会用到新版本🔄。新版着重改善智能体长任务表现，编程测试使用 Claude Code 框架，OSWorld V2.1 的 83.3 分来自无网子集 **82 道题**，API 价格不变。正在跑批量任务的开发者需确认新版行为与预期一致。


![DeepSeek Flash 静默切版本，旧接入自动用新模型 · 原文封面](https://api-docs.deepseek.com/zh-cn/img/deepseek-social-card.jpeg "DeepSeek Flash 静默切版本，旧接入自动用新模型 · 原文封面")

---

### 3. Meta 计划买书销毁以扫描训练数据

**买书是为了扫描后销毁。** Jason Koebler 的[报道披露了 Meta「Project Vellum」计划](https://www.bestblogs.dev/en/article/c38282d6b8?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)：在法院裁定盗版违法、但购买并扫描可接受后，**Meta** 计划在德克萨斯州建造「超级扫描中心」并雇用承包商大规模扫描📄。**Meta** 还考虑收购小型连锁书店或私人藏书馆，称删除不安全书籍数据集会削弱 STEM 和推理基准测试成绩。这一计划的法律边界和版权影响目前仍在讨论中。


![Meta 计划买书销毁以扫描训练数据 · 原文封面](https://www.bestblogs.dev/en/article/c38282d6b8/opengraph-image?696e70e5d7b1d782 "Meta 计划买书销毁以扫描训练数据 · 原文封面")

---

### 4. OpenAI Skydive 发布，视频流直接接入模型操控电脑

**跳过截图轮询是核心改变。** 橘AI 在即刻的[帖子描述了 Skydive 的技术路径](https://m.okjike.com/originalPosts/6b20707ddad3a5d399f1e04d)：整个屏幕的视频流实时接入模型做 next token 推理，不再依赖截图后传给模型的回合制流程🖥️。集成于 ChatGPT，可根据语音或文字指令操控电脑并在屏幕上标注。已在 ChatGPT 内使用的用户可以留意功能推送。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://videocdnv2.ruguoapp.com/ljPqycEk6qSxl46t4BAjGBrvKGlv.mp4?sign=81fdb74c97ff025f5d1943950df8fe02&t=6b21ccde"></video>

---

### 5. 可灵开放 Kling 4.5 Preview，单次最长 45 秒直出

**长视频一次直出是关键。** AIBase 的[报道整理了 Kling 4.5 Preview 的参数变化](https://www.aibase.com/zh/news/32911)：单次最长 **45 秒**，文本输入上限提至 16000 tokens，新增 18 种语言与方言口音🎬。480p 低价样片可以低成本验证创意，正片最低 **0.57 元**/秒。需要制作长叙事视频的创作者可以先用 480p 档试错。

![Kling 4.5 Preview 长视频直出演示](https://upload.chinaz.com/2026/1215/6393292429656206246239654.jpg "Kling 4.5 Preview 长视频直出演示")

---

### 6. 正行创新开源 Lento 1.0，真机端到端决策进入亚秒级

**亚秒级闭环决策是新指标。** 量子位的[报道介绍了 Lento 1.0 的性能声称](https://www.qbitai.com/2026/12/517336.html)：真机端到端闭环决策比 GPT-6 Astra 快 **12.5 倍**，进入亚秒级响应范围🤖。该项目已开源，来自正行创新团队。做实体机器人或边缘决策系统的开发者可以关注开源仓库。

---

### 7. SID 估算大模型每 15 天生成一个公开网络文本量

**15 天是年产量平均摊算的结果。** SID 研究页面给出了[模型文本输出与公开网页存量的比较方法](https://www.sid.ai/research/llm-output-vs-human-text)：研究者先估算各模型服务生成的 token 数，再与搜索引擎可索引的网页文本总量对比📊。截至 2026 年 12 月，模型累计输出约为人类历来写下数字文本的 **1.7 倍**，但这个倍数衡量的是文本量，不代表新增了等量知识。私人文件与模型服务没有**统一披露口径**，这一估算保留较大不确定性。


![SID 估算大模型每 15 天生成一个公开网络文本量 · 原文封面](https://www.sid.ai/share.png "SID 估算大模型每 15 天生成一个公开网络文本量 · 原文封面")

---

### 8. 年轻观众对 AI 影视内容接受度的调查数据有边界

**净值负数不等于多少人停止观看。** Kidscreen 5 月的[报道在 12 月重新引发讨论](https://kidscreen.com/2026/05/04/report-young-viewers-are-rapidly-losing-interest-in-ai-made-content/)：影视部分给出的是正反态度相抵后的净值，读数负数说明不适者占多数，但不代表固定比例的人停止观看📄。音乐部分则将写歌词和创作整首新歌分开统计，美国 13 岁及以上听众中分别有 **29%** 和 **32%** 感到不适。两组数据口径不同，不能直接比较。做内容分发或 AI 生成内容产品的从业者，引用这份数据时需注明口径差异。

---

### 9. Skydive 发布 12 小时内出现大量同名开源复刻

**复刻用的是截屏轮询，方向相反。** hidecloud 在即刻的[帖子指出了仿品的技术路径](https://m.okjike.com/originalPosts/6b2133cf5001870246c50f75)：**Skydive** 原版打通原生音视频流式推理，而多数「Open**Skydive**」仍在用语音转文字加截屏轮询套悬浮球🔁。这类复刻照搬了界面外壳，但绕开了真正的技术改变。开发者如果想理解 Skydive 的核心差异，区分视频流直接推理与截图轮询是关键。

---

### 10. 用 Qwen 本地模型跑量化策略一晚自迭代 48 轮

**一晚 48 轮是自主迭代的具体数字。** WinshareTom 在即刻[分享了用 Qwen3.8next 跑量化回测的实验](https://m.okjike.com/originalPosts/6b210119346b59f670417bf2)：用 23-25 年数据找策略，26 年数据做回测，优化函数设为单位时间内年化盈利除以 **token 消耗**，只消耗电费📉。作者同时指出**本地模型的局限**：认为达到 GB10×3 的水平才适合谈生产力，实际体验和效率弱于云端 API。这是一次个人实验的自述，不代表策略有效或可复现。

![量化策略迭代过程截图](https://cdnv2.ruguoapp.com/FjgY7VMvpvhccxMCw-dJLK2_m9qqv3.png "量化策略迭代过程截图")

---

## **⌘ 开源 TOP 项目**

### openai/plugins：跟着官方示例写 Codex 插件

[OpenAI 整理了一组 Codex 插件示例](https://github.com/openai/plugins)🔌。打开 `plugins/` 下的任一插件，先看必需的 `.codex-plugin/plugin.json`，再按需查看 `skills/` 或 `.mcp.json`。后两项是可选的，不用一上来就配齐。今日新增 **106 Stars**，累计 9205 Stars。

---
## **◉ 社媒精选**

### Skydive 与 Freefall 对比：开放灵活 vs 一体化体验

**两者定位不同，不是同一赛道的平替。** 向阳乔木在[推文中并排介绍了两个电脑操控工具](https://x.com/vista8/status/2132860277536534624)：MIT 开源的 Freefall 支持多种云端和本地模型，侧重开放性；Skydive 集成于 ChatGPT，主打一体化体验🖱️。他明确说明未经同任务实测，不断言两者完全平替，该帖也由 Skydive 整理发布。需要在 macOS 上灵活切换模型的开发者可以关注 Freefall 仓库。

---

### 小宇宙银河计划第二期聚焦年度 AI 使用心得

**播客征集从工具用法转向年度复盘。** 花卷不是花猫在即刻[分享了小宇宙银河计划第二期的参赛入口](https://m.okjike.com/originalPosts/6b20d4a95001870246ba7d12)：商业科技赛道今年的关注点是「年度 AI 使用心得」，面向一线研究员和创业者征集播客作品🎙️。有做 AI 相关播客或想总结今年实战经验的创作者，可以通过帖子里的链接了解报名条件。

![小宇宙银河计划第二期开启，商业科技赛道的关注点转到「年度 AI 使用心得」。 播客里一线研究员和](https://cdnv2.ruguoapp.com/Fshb6OMdGDXPQj3iDFLTtuVlsAe6v3.jpg "小宇宙银河计划第二期开启，商业科技赛道的关注点转到「年度 AI 使用心得」。 播客里一线研究员和")

---

## **😄 AI趣闻**

### 老板还没开口，电脑已经动了

**Skydive** 🧩 把屏幕画面以[视频流实时传给 AI 边看边操作](https://x.com/Gorden_Sun/status/2132656842186899516)，用户说句话，鼠标键盘自己就跑起来了。以前的方案是截图、操作、再截图，像派人跑腿传口信。现在口信这个岗位，也省掉了。

![老板还没开口，电脑已经动了 · 原文配图](https://pbs.twimg.com/amplify_video_thumb/2132548944655994880/img/61J4cAP6Bx3GVPUa.jpg "老板还没开口，电脑已经动了 · 原文配图")

## **❓ 相关问题**

### 想在 ChatGPT 里用 Skydive 操控电脑，需要什么账号？

**个人用户用 Mac，Pro 100 就能起步。** 想试[演示里的屏幕操作](https://m.okjike.com/originalPosts/6b20707ddad3a5d399f1e04d)，不用直上最高档。按[OpenAI 首发说明](https://openai.com/index/meet-skydive/)，入口在 Mac 版 ChatGPT，个人 Pro 支持 100、200、500 三档，欧洲经济区、英国和瑞士暂不在首发范围内。

Pro 500 多了 Fastest 模式，跑得快，额度也用得快。已经在用 Pro 500，快到期了？可以在[爱窝啦·AI账号店查看原号续费](https://www.aivora.cn/products/chatgpt-pro-500-25x-renewal-monthly)。