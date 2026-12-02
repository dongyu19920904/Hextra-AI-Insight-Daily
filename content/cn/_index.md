---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/2
breadcrumbs: false
next: /2026-12/2026-12-02
description: "百度开源0.5B视觉模型，实测能临摹视觉错位图，本地就能跑。 小模型开源自研到协作训练扎堆，开源阵营在往轻量可用卷。 今天先实测百度和IBM两款小模型，再核对Nemotron 4官方细节。"
cascade:
  type: docs
---

## **今日摘要**

```
百度开源0.5B视觉模型，实测能临摹视觉错位图，本地就能跑。
小模型开源自研到协作训练扎堆，开源阵营在往轻量可用卷。
今天先实测百度和IBM两款小模型，再核对Nemotron 4官方细节。
```

## **🔥 今日焦点 TOP 10**

### 1. 百度把GPT-6.2级视觉塞进0.5B小模型

**视觉能力压进小体积。** 量子位[报道了百度开源的视觉新作](http://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&mid=2247957804&idx=1&sn=6e6e6fddb0a9665ff9b3a53401f4d9ff&chksm=e9e8db7a8a2e4bef0a8c3cbd2a712829f1f41e6da288cff82d10511679df9eb3a41cb5843e69&scene=0&xtrack=1#rd)。报道称其达到 **GPT-6.2 级**视觉水平，参数只有 **0.5B**🎨。实测中它能用代码一笔一画临摹视觉错位图。本地跑视觉任务的开发者可以留意这批权重。

![百度0.5B视觉模型重绘视觉错位图](https://mmbiz.qpic.cn/mmbiz_jpg/A6fTew8FFGH2WjpqxXd7oKEicGE05waibPL1rxjd2y5TuWfCicakJoJy9kLUln6XqFFJ5sqGE9K8yrT7wjdaGBFUgs8lB0ibZHiaOiblHlwffZ5iak/640?wxtype=jpeg&wxfrom=0 "百度0.5B视觉模型重绘视觉错位图")

---

### 2. 阶跃星辰Step 5正式发布，生成速度亮眼

**Step 5 揭开身份。** Gorden Sun 在[推文中确认匿名模型 Hunger G 就是 Step 5](https://x.com/Gorden_Sun/status/2127607955986198639)。他实测生成速度约 **185 token/秒**⚡。同一视频任务，Step 5 花了 **33 分钟**，DeepSeek Flash 1017 超过 1 小时。入口见阶跃星辰平台页，做长任务的团队可以先试。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2127607270762778625/vid/avc1/1920x1080/SaSByLfe9U8_ENbZ.mp4?tag=29"></video>

---

### 3. Nvidia 宣布新一代开放权重模型 Nemotron 4

**Nvidia 加码开放生态。** LINUX DO 社区转述 CNBC 消息，[Nvidia 宣布推出 Nemotron 4](https://linux.do/t/topic/3284021)。发布强化了其**开放模型最大企业支持者**的定位🏗️。目前细节仅有媒体转述，规格和获取渠道以官方公告为准。关心**开放权重生态的开发者**可以盯紧 Nvidia 官方渠道。

---

### 4. Google Antigravity 上线科学文献专用工具

**文献整理交给智能体。** Antigravity 推出[数据集整理器与引文检查器](https://www.bestblogs.dev/en/article/9b1ff76a23?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)。基准含 **1036 篇论文**，数据提取 F1 最高 **0.65**📄。引文检查分两层，先查存在性，再验证是否支持论断。案例中一周完成了人工一年的数据库扩充。写综述的研究者可以直接上手。


![Google Antigravity 上线科学文献专用工具 · 原文封面](https://www.bestblogs.dev/en/article/9b1ff76a23/opengraph-image?696e70e5d7b1d782 "Google Antigravity 上线科学文献专用工具 · 原文封面")

---

### 5. IBM 开源三款文档解析小模型

**文档痛点有了专项解。** AI探索指南频道介绍，[IBM 开源了三款 Granite 文档模型](https://t.me/aigc1024/27688)。三款分别只有 **0.5B/2B、4B 和 748M**，**覆盖版式解析**、图表提取和免 OCR 检索🗂️。2B 版本在单张 H100 上即可运行。在企业文档里跑 Agent 的开发者可以直接测试。

---

### 6. CrowdGPT 用志愿者显卡协作预训练

**去中心化训练落地。** **CrowdGPT** 官网介绍，[志愿者可用消费级显卡参与预训练](https://www.crowdgpt.net/)。客户端回传参数改变量，检查点发布到 Hugging Face。已发布的 Crowd-v1 是 **10 亿参数**模型🔗。项目提醒评测不能证明广泛能力，零成本也依赖自备设备电力。围观协作训练的读者可以持续关注。

---

### 7. Qwen 新模型架构被指沿用 RWKV 设计

**架构渊源被挖出。** 即刻用户罗X发帖比对，[GDN 核心递推是 RWKV-7 的受约束特例](https://m.okjike.com/originalPosts/6b0eb62440ea139aacd24198)。官方技术报告还引用了 **RWKV** **DeepEmbed**🔬。这是开发者的技术比对，非官方声明。研究架构演进的读者可以沿 RWKV 文档核查。

![Qwen3.8-Flash-Next与RWKV架构对比](https://cdnv2.ruguoapp.com/FlD1jpoAy68P126_F-3ELlIIN7ijv3.jpg "Qwen3.8-Flash-Next与RWKV架构对比")

---

### 8. Advent of Code 2026 正式开题

**编程谜题日历回归。** [Advent of Code 2026 官网显示](https://adventofcode.com/2026)首日题已发布。故事从恶劣天气物资短缺开始，首题找三个最频繁货箱编号算乘积💻。今年**全站总榜已取消**，私有榜仍可竞速。用 AI 辅助解题的开发者有了现成实验场，主办方也建议亲手解题。

---

### 9. 四个 Agent 框架的运行设计被图解拆解

**框架选型有了直观参照。** Maarten Grootendorst 发布[代理运行框架的视觉指南](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses)。文中用 TinyAgent 示范代理循环，对比 Pi、OpenCode、Hermes、OpenClaw 四家🛠️。OpenClaw 支持 **30 多个聊天渠道**。选框架的开发者可拿它快速比较取舍，注意结论基于版本快照。

---

### 10. Hetzner 在欧洲数据中心提供推理 API

**欧洲多一个推理选项。** [Hetzner 官方页面列出模型与价格](https://www.hetzner.com/ai/inference-api/)。提供 GLM 5.3 Flash、GLM 5.3、Kolibri 1 与向量模型 BGE M3。Flash 缓存输入 **每百万 token €0.025**，未含增值税📡。厂商称不保留提示词和回答。需要数据留在欧洲的团队可以评估。

---

## **◎ 行业变化与个人影响**

### “AI 破解加密”传言被学者逐层溯源

**传言与事实落差明显。** Ben Recht 在评论文章中[梳理了传言的传播路径](https://www.argmin.net/p/cryptopocalypse)。说法从“未公开的密码学结果”演变成 **2048 位 RSA 已被攻破**📄。他援引 Shor 算法说明理论与设备仍有距离。CIRG 评估仍建议部署后量子密码。管理加密基础设施的从业者不必因标题慌改部署。


![“AI 破解加密”传言被学者逐层溯源 · 原文封面](https://substackcdn.com/image/fetch/$s_!tXrc!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffeacda57-ab01-45a1-ac7b-ef05db0a9884_840x600.jpeg "“AI 破解加密”传言被学者逐层溯源 · 原文封面")

---
## **⌘ 开源 TOP 项目**

### google-labs-code/stitch-skills：Stitch 智能体技能库

**现成技能直接复用。** [stitch-skills 已公开核心代码](https://github.com/google-labs-code/stitch-skills)。每个技能遵循 Agent Skills 开放标准，兼容 Antigravity、Gemini CLI、Claude Code 等🤖。今日新增 **465 Stars**，总计 **15276**。想省胶水代码的智能体开发者值得试。

---
## **◉ 社媒精选**

### 维护者一夜收到24个PR，AI辅助Review也顶不住

**PR 洪峰逼出分流策略。** 宝玉[发帖记录了一晚 24 个新 PR 的应对](https://x.com/dotey/status/2127822161507459184)。他先临时关闭 PR 功能，再整理出 AI 辅助分流流程⚙️。流程分直接合并、先合并后 followup、关闭但加 co-author 三条路径。他的判断是多数时候基于 Issue 自己实现更简单。维护小型项目的开发者可以借用。

![宝玉的PR分流流程截图](https://pbs.twimg.com/media/HYeKnGAWcAAu98q?format=jpg&name=orig "宝玉的PR分流流程截图")

---

### Google 发布 CellGemma 预测细胞治疗响应

**虚拟实验跑起来。** Google AI 官方账号[发布了 CellGemma 的介绍](https://x.com/GoogleAI/status/2127810430361862307)。这是 DeepMind 与 Gemma 团队合作的细胞响应预测模型，可在**单张现代 GPU** 上运行🧬。模型只追踪治疗期间实际变化的基因，支持一次跑数千个虚拟实验。做癌症研究或药物筛选的团队可以跟进。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/tweet_video/HYd_BaxWYAAmj01.mp4"></video>

---

### 国内用户订阅 Gemini 和 GPT 支付频频道卡

**支付仍是最大卡点。** 用户 Akira神小狼[在即刻记录了亲身遭遇](https://m.okjike.com/originalPosts/6b0dc0ab3ce945612e395d3a)。他手中招行 Visa 能付 Gemini，却付不了 GPT💳。网页免费版可以正常使用，付款就是不通。帖子提到部分代充渠道还需要境外手机号验证。

---
## **😄 AI趣闻**

### 5000字黑名单，专收AI爱说的词

有位作者每写完一篇文章，就把 AI 反复冒出的词捡进一个文档，[攒出一份 5000 字的“AI 味黑名单”](https://mp.weixin.qq.com/s/kmtQtsPEUgu3blsm2D5Cdg)。现在他把清单**开源**，给 Agent **当错题本**用🚫。提示词里塞进这份词表，模型就能对着它避雷。AI 精心挑选的口头禅，最后成了人类给它划的重点。

![这份 AI 味黑名单，就是给 Agent 用的错题本，我每写一篇文章，就加几个词汇，攒了 500](https://mmbiz.qpic.cn/mmbiz_jpg/CFe2b8yvCozjxqkYlw1FWDczHibSqRNWZu0PUDkjPKpSKrWEBNOsev5mianUy3cfwzib2DcCGFesJ0dSr3shsb5Q2Wvs2hNdgHGbI9LkLGOLLg/0?wx_fmt=jpeg "这份 AI 味黑名单，就是给 Agent 用的错题本，我每写一篇文章，就加几个词汇，攒了 500")

---
## **❓ 相关问题**

### Gemini 付款一直报错，有什么绕过的办法吗？

**先确认梯子节点与账号注册地一致，混用是报错的常见原因。** 有用户反映[国内卡付 Gemini 屡屡碰壁](https://m.okjike.com/originalPosts/6b0dc0ab3ce945612e395d3a)，折腾地区设置也未必解决。想直接用上 Gemini Pro，可以看[爱窝啦·AI账号店的 Gemini Pro｜iOS 充值【月卡】](https://www.aivora.cn/products/gemini-pro-ios-monthly)，适合已有账号、想跳过绑卡流程续费的用户。