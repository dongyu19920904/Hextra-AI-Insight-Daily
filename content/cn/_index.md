---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/14
breadcrumbs: false
next: /2026-12/2026-12-14
description: "MIT 数学家复核了 OpenAI 的黎曼猜想相关代码，形式化检查有明确边界。 GPT-6.3 Astra 与 Fable 5.2 跑同一组测试，得分差一分，单任务成本差四倍多。 Plus 上的 GPT-6.3 Astra 周额度是上一版的 3 倍，五小时上限不变。"
cascade:
  type: docs
---

## **今日摘要**

```
MIT 数学家复核了 OpenAI 的黎曼猜想相关代码，形式化检查有明确边界。
GPT-6.3 Astra 与 Fable 5.2 跑同一组测试，得分差一分，单任务成本差四倍多。
Plus 上的 GPT-6.3 Astra 周额度是上一版的 3 倍，五小时上限不变。
```

## **🔥 今日焦点 TOP 10**

### 1. MIT 数学家复核 OpenAI 的黎曼猜想相关代码

**近 20 万行 Lean 代码，怎么确认它证对了题？** 📐 MIT 数学家 Andrew Sutherland [在断网沙箱里重建了证明](https://math.mit.edu/~drew/erh/)，又用两套工具重放。涉及黎曼猜想等命题的 **1,081 个模块**通过了相应检查。还有一步不能省：核对写进程序的数学命题，是否完整对应论文里的说法。

### 2. GPT-6.3 Astra 和 Fable 5.2 差一分，成本差多少

**同一张榜，分数挨得近，账单隔得远。** 📊 在 Artificial Analysis 的智能指数里，最高推理档的 Astra 拿到 **64 分**，Fable 5.2 为 65 分。[每项测试的平均成本](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)分别为 **6.13 美元和 26.54 美元**。这是这套测试的用量结果，不能当成日常问一句的价格。

### 3. 筛查 8.6 万张论文图片，哪些重复值得追查

**找到相似图，只是核查的起点。** 🔍 Casey Handmer [对照论文图片和原始图注](https://science.caseyhandmer.com/alzheimers/)，在 **17 个研究团队**的论文中发现值得复查的图像复用。他说模型用量花费不到 **100 美元**，另有桌面 GPU 跑了数天。综述转载、更正也会命中，单靠图片相似不能认定学术不端。

![Casey Handmer 的论文图像比对示例](https://science.caseyhandmer.com/alzheimers/media/c9d02a8a-6ac9.png "Casey Handmer 的论文图像比对示例")

### 4. 一句「通过测试前别停」，西湖断桥跑了九小时

**最费额度的，可能是提示词的最后一句。** ⏱️ 一位创作者[用 Astra 做了断桥残雪动画（原帖视频）](https://m.okjike.com/originalPosts/6b1e03f2dad3a5d399afc79f)，拿到 Blender 工程和 **4K 成片**。他加了句「在通过子 Agent 的测试之前，不要停止」。一觉醒来，任务还在跑，前后用了 **9 小时**。下次不妨加一句：先交低清样片，等我确认再渲染。

![创作者在即刻发布的断桥残雪动画封面](https://cdnv2.ruguoapp.com/FthmHD8vzlced02KAa9h3fowQHdR?imageMogr2/auto-orient/heic-exif/1/format/jpeg?imageView2/0/w/800/h/800/format/jpeg/q/80)

### 5. AmphionLive 把「说到一半能插话」做进语音对话

**试语音助手，可以先打断它。** 🎙️ 据 Gorden Sun [整理的实时对话演示与模型信息](https://x.com/Gorden_Sun/status/2132103513954308552)，AmphionLive 支持边说边听，有 **0.6B 到 9B** 四种尺寸。一个简单的试法：让助手读一段安排，半路把周三改成周五，看它能否停下并接住新要求。

### 6. 一个小游戏站把 Astra 的演示变成了试玩

**视频能剪，卡关得自己过。** 🎮 V2EX 开发者 graycreate [把 29 款小游戏做成了试玩站](https://www.v2ex.com/t/1264258#reply0)。最初只想做一款塔防，后来又加了排行榜、好友邀请和实时联机。比起盯着生成速度，亲手试试 **碰撞判定、重开和存档**，更容易看出作品离成品差多少。

![开发者在 V2EX 展示的塔防游戏画面](https://i.v2ex.co/RsO731B1.webp "开发者在 V2EX 展示的塔防游戏画面")

### 7. 「专注漫步」做了 120 多种音效，开发者先听了 50 多小时

**AI 出稿快，听出哪里烦人却很慢。** 🎧 开发者[复盘了专注应用的打磨过程](https://m.okjike.com/originalPosts/6b1eb5476b514c395ea51d56)：天气、植被、海浪和音乐要联动，美术方案废掉了十几版。光是 **120 多种音效**，他自己就挂着听了 **50 多小时**。做陪伴型应用，五秒试听和一下午循环是两道题。

![专注漫步：120种音效联动的AI辅助独立应用](https://cdnv2.ruguoapp.com/lmKwm-Tzyemmthsfy3MUUJAK8lC0v3.png "专注漫步：120种音效联动的AI辅助独立应用")

### 8. 显存放不下模型，RTX 3090 还能怎么跑

**不常用的权重，先放在 SSD 上。** 💾 机器之心介绍了[显存、内存和硬盘分层配合的做法](https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&mid=2651080250&idx=2&sn=3cf8c21b75d590c01786a27da71f525a)：GPU 计算，内存做缓存，需要时再调入相应的模型参数。报道中的 **24GB 显卡**还搭配了 **64GB 内存和 PCIe 4.0 SSD**。想复现，别只对照显卡型号。

### 9. 从 ChatGPT Voice 到机器人，王若宸谈物理 AI 创业

**做过语音模型，再把目光转向现实世界。** 🤖 王若宸在[这次长访谈](https://mp.weixin.qq.com/s/qcjDQ6gqPugGBsT6pzo-3w)里回顾了在 OpenAI 的 **20 个月**：从基础模型后训练、语音开发，到 Sora 和机器人团队。值得带着一个问题读：从屏幕里的回答走到现实中的动作，小团队能在哪个环节先拿出结果？

### 10. 机器人到香港跑山，实验室地板换成湿滑泥路

**这次的测试场地会下雨。** 🥾 据现场记录，[20 支队伍带机器人参加山地越野](https://t.me/aigc1024/28142)，两天里赶上晴天、雨天和泥路。看这种演示，除了盯着谁跑得快，还可以看 **落脚打滑之后**：能否自己站稳、重新选路，还是要人过去扶一把？

![机器人山地越野现场](https://cdn5.telesco.pe/file/EDBQPByW7VSstVp7trb36Z6C-88A4SkvJ3euEcK_nFjU01YDwgBzv-bzBbbrAo_bNyrNSi5oqtuXWHK6aqvppY7ms1muaoSMjXfLjXONLn1rvFQv5gXfXrHxYy0L7INxuDy1X728yIFg4oydEHE_81yqrjVgsRau1k0wO9mQDxGn5eFbZie-MZGxnK7O7y6HHRl2qbyN6daA7i-JV9gQKMsaj7KYtmwiHQ5IzF57gVcQ3xugeqgpEx81frTR5xBOJRJwmE5zyzdl5C1g5J03UCcpCwQy2WUVmCoH1j1hd0_Pb7N8ilyyNx0l7etR1H1Oy5-P21SjY6j6kwuWEbA7xQ.jpg "机器人山地越野现场")

---

## **OpenAI 使用提醒**

**Plus 用 GPT-6.3 Astra，五小时内也能用到原来的 3 倍吗？** 不能。Tibo [解释了周额度和五小时窗口的区别](https://x.com/thsottiaux/status/2132177882277662828)：跟 GPT-6.2 Astra 相比，GPT-6.3 Astra 提高的是**每周用量**，五小时上限不变。要是刚跑完一个大任务就碰到限制，先去用量页看：用完的是这五小时，还是这一周？

---

## **⌘ 开源 TOP 项目**

### DietrichGebert/ponytail：让 Agent 优先不写代码

**核心思路是让 Agent 先问"是否真的需要写"。** 💻 [DietrichGebert/ponytail 公开了完整实现](https://github.com/DietrichGebert/ponytail)，目标是模拟"房间里最懒的资深开发者"决策方式，倾向于复用、删除或绕过而非新增实现。今日新增 **1,316 Stars**，总计 **211,955 Stars**。适合希望控制 Agent 代码膨胀、减少无效生成的工程团队试用。

![DietrichGebert/ponytail：让 Agent 优先不写代码 · 项目展示](https://raw.githubusercontent.com/DietrichGebert/ponytail/main/assets/stories-banner.png "DietrichGebert/ponytail：让 Agent 优先不写代码 · 项目展示")

### KeygraphHQ/shannon：面向授权环境的应用安全检查

**适合团队评估自有应用的安全测试流程。** 🔎 [项目说明列出了适用范围](https://github.com/KeygraphHQ/shannon)，重点是 Web 应用与 API。评估时先确认测试授权、环境隔离和数据边界，报告仍需工程师复核。当天日榜记录新增 **83 Stars**。

![KeygraphHQ/shannon：AI 驱动的 Web 渗透测试工具 · 项目展示展示](https://raw.githubusercontent.com/KeygraphHQ/shannon/main/assets/github-banner-light.png "KeygraphHQ/shannon：AI 驱动的 Web 渗透测试工具 · 项目展示展示")

### NousResearch/hermes-agent：可随使用持续成长的开源 Agent

**定位为随用户一起成长的通用 Agent 框架。** 📦 [NousResearch/hermes-agent 已公开核心代码](https://github.com/NousResearch/hermes-agent)，来自以开放权重模型著称的 NousResearch。今日新增 **576 Stars**，总计 **271,662 Stars**。适合想在本地部署、**长期定制 Agent 行为**的开发者作为起点探索。

![NousResearch/hermes-agent：可随使用持续成长的开源 Agent · 项目横幅](https://raw.githubusercontent.com/NousResearch/hermes-agent/main/assets/banner.png "NousResearch/hermes-agent：可随使用持续成长的开源 Agent · 项目横幅")

---

## **◉ 社媒精选**

### 有个点子说不清？先做两版，挑一版

**不会写需求，先说哪里不顺手。** 💬 Ethan Mollick 分享了[一边试原型、一边挑方向的做法](https://x.com/emollick/status/2132332515264434557)。拿记账工具举个例子，先跟 AI 唠一句：「我每次记一杯咖啡，都得点五下。」让它各做一版**拍照记账**和**一句话记账**。拿今天的小票试完，再告诉它哪一步最烦。

### 听敲键盘就能猜出文字？作者又翻了一遍日志

**一段演示，前后有了两种解释。** 🎙️ 歸藏先怀疑模型看到了别的信息，后来[让 Gemini 复查任务日志](https://x.com/op7418/status/2132045288743567767)，得到另一种解释：声音本身可能提供了线索。**复查日志不等于独立复现**，要验证听声辨字，仍得用隔离输入的新录音再试。

### 拿掉 AI 标签，还会有人点第二次吗

**新模型出场，作品也要经得起第二眼。** 🎬 一位创作者[给一次生成的作品提了个问题](https://m.okjike.com/originalPosts/6b1e33f2dad3a5d399b4d3b5)：别人点开，是想看游戏本身，还是好奇模型又进步了多少？发下一条作品时，不妨暂时拿掉模型名，看 **内容本身** 能不能留住人。

---

## **😄 AI趣闻**

### 让 AI 去查价格，它先把答案塞进了搜索框

你让同事去打听行情，他出门就问：「师傅，您这儿是不是也收 250 美元？」回来一拍本子：您猜怎么着，还真有人收这个价。🔍

Dan Shapiro 翻了 [1,075 次任务里的搜索记录](https://www.danshapiro.com/blog/2026/12/search-smuggling/)，发现部分模型真会把估价先写进搜索词。在这项测试中，最高推理档有 **79%** 的任务至少出现一次。下回 AI 说「多方查证」，可以先问问：您出门前，心里就揣着几块钱？

## **❓ 相关问题**

### 做一段像西湖断桥这样的动画，ChatGPT Plus 够用吗？

**先跑十秒样片，别一上来就交给它一整晚。** 定好镜头、光线和动作，再看这一轮用了多少额度。[OpenAI 的用量说明](https://openai.com/index/introducing-gpt-6-3-astra/)提到 Plus 的 Astra 用量有提升，但具体项目能跑多久，还得看重试次数和任务量。

手上已有 Plus，就拿这段样片试。想单独用一个月做作品，可以看看 [爱窝啦·AI账号店的 ChatGPT Plus 成品号月卡](https://www.aivora.cn/products/cheng-pin-hao-yue-ka)，下单前分清成品号和原号续费。
