---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/11/30
breadcrumbs: false
next: /2026-11/2026-11-30
description: "AI短剧公司单部作品播放量逼近20亿，月收50万却月支超百万，百人团队缩回30余人。 开源超分、物理模拟器、任务执行框架同步推进，工具链在向\"少依赖云端、多本地跑通\"方向收拢。 今天先看短剧算力账单那篇，再测Kandinsky ImageSR，两件事合起来能校准你对AI项目成本的直觉。"
cascade:
  type: docs
---

## **今日摘要**

```
AI短剧公司单部作品播放量逼近20亿，月收50万却月支超百万，百人团队缩回30余人。
开源超分、物理模拟器、任务执行框架同步推进，工具链在向"少依赖云端、多本地跑通"方向收拢。
今天先看短剧算力账单那篇，再测Kandinsky ImageSR，两件事合起来能校准你对AI项目成本的直觉。
```

## **🔥 今日焦点 TOP 10**

### 1. AI短剧公司爆款之后裁掉三分之二员工

**爆款没能换来稳定。** 📌 36氪的[这篇报道记录了杭州壹横壹竖的起落](https://www.36kr.com/p/4091435677940358)：三个月从20多人扩到100多人，单部作品播放量逼**近20亿**，却在今年9月收入**50万**、支出超百万。最终百人团队缩回30余人。最先被裁的，恰好是最早押注AI的那批人。

![AI短剧公司从爆款到裁员](https://img.36krcdn.com/hsossms/20261130/v2_658750be77584a9da3ad03f8ce35e95f@5091053_oswg800615oswg1080oswg540_img_000?x-oss-process=image/format,jpg/interlace,1 "AI短剧公司从爆款到裁员")

---

### 2. Kandinsky ImageSR 2.0 本地图像放大实测效果不错

**开源图像超分已有人跑通。** 📦 开发者宝玉在[Kandinsky ImageSR 2.0 本地图像放大实测效果不错](https://x.com/dotey/status/2127178148689109172)中确认，Kandinsky ImageSR 2.0 能将图片宽高放大至 **2 倍或 4 倍**，1024×1024 可升至 4096×4096，发丝和织物纹理还原表现较好。模型权重 **8.1 GB**，本地运行需要约 16 GB 显存，核心权重使用 MIT 协议，可在 Hugging Face 直接下载。高度模糊的文字或五官仍会出现 AI 推断偏移，使用前需留意。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2126825350751719424/vid/avc1/1920x1080/Wad1Kwu0E4LWHx7H.mp4?tag=29"></video>

---

### 3. 物原科技发布物理世界模拟器TensorOrbit

**无须真机也能训练具身智能。** 📌 量子位[物原科技发布物理世界模拟器TensorOrbit](https://www.qbitai.com/2026/11/513865.html)称，**物原科技**发布了物理世界模拟器 TensorOrbit，可在 **10 秒内**生成 AI 自主进化训练场，不依赖传统仿真器或实体机器人即可完成训练，训练完成后可直接部署。这意味着具身智能的迭代周期可以大幅压缩，对想入局物理 AI 的团队来说值得关注。

---

### 4. 用户反映 Gemini Opus 5.5 和 Fable 5.2 出现降智

**多人感觉两个模型变慢变弱了。** 💬 归藏在[即刻动态](https://m.okjike.com/originalPosts/6b0cf6f2320fd7e1b50154ae)中提到，近期群里不少人反映 **Opus** 5.5 和 **Fable** 5.2 体验下滑，认为"模型发布→用量上升→降智→再发新模型"的节奏已趋于常态。目前这仍是用户侧感受，Google 和 Anthropic 均未就此发出官方说明。若你正依赖这两个模型跑关键任务，近期留意输出质量变化是合理的。

---

### 5. DeepSeek Harness 把 AI 从问答变成任务执行框架

**核心架构开源，模型和工具都可替换。** AI探索指南频道[发布了相关介绍视频](https://t.me/aigc1024/27614)，说明 DeepSeek Harness 能将任务、文件和搜索工具组织起来让流程逐步跑完🔧。与现成智能体最大的不同在于**开放性**：模型、工具和技能组件均可自行更换。视频时长**约3分钟**，适合想快速了解其架构思路的开发者。

---

### 6. 西蒙·威利森：写代码变快之后判断力更值钱

**98% 的代码来自模型，剩下的全是难题。** 💻 Lenny's Podcast 收录的[这期访谈整理](https://www.bestblogs.dev/en/video/26e71f333?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)中，威利森回顾了过去半年的工作方式：用浏览器协调多台设备麦克风追踪间歇性异响，让智能体反复试玩策略游戏并调整平衡参数。他指出，发布门槛**降低后竞争者更多**，分发和留存的重要性反而上升。对工程师来说，能定义可验证目标、协调多个智能体，才是当前真正稀缺的能力。


![西蒙·威利森：写代码变快之后判断力更值钱 · 原文封面](https://www.bestblogs.dev/en/video/26e71f333/opengraph-image?1f5282cc6c19f66f "西蒙·威利森：写代码变快之后判断力更值钱 · 原文封面")

---

### 7. 网站交互特效组件 sakuga-vfx 引发 Vibe Coding 圈关注

**静态页面加上交互瞬间有热血动漫既视感。** 开发者 Gorden Sun 在[实测推文中附上了演示视频](https://x.com/Gorden_Sun/status/2127042762533183776)，展示点击等操作触发后的视觉效果🎨。项目仓库地址为 `github.com/finktheartist/sakuga-vfx`，可在线体验画廊页直接预览。在 **Vibe** **Coding** 生成的网站大量同质化的背景下，这套组件提供了一个低门槛的差异化方向。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2127042682564616193/vid/avc1/3014x1674/8OMeJEoymBAX7NLb.mp4?tag=29"></video>

---

### 8. 旧金山机场实时浏览器模型 Tiny SFO 上线

**打开网页就能看飞机起降和塔台转录。** HackerNews 上的[旧金山机场实时浏览器模型 Tiny SFO 上线](https://tinysfo.com/)显示，**Tiny** **SFO** 整合了 OpenStreetMap、adsb.fi、FAA 和 SFO 官网等多个数据源，提供飞机滑行动画、机型信息和机场通报✈️。飞机位置来自航迹数据，但场景属于模型化渲染，不能作为实际运行调度参考；Caltrain 位置使用时刻表估算。有人认为这类难以商业化的小作品能借助 AI 辅助做出来，本身就有价值。


![旧金山机场实时浏览器模型 Tiny SFO 上线 · 原文封面](https://tinysfo.com/og-takeoff.jpg "旧金山机场实时浏览器模型 Tiny SFO 上线 · 原文封面")

---

### 9. Joshua Barretto：排障能力的核心是理解系统行为

**修好了不等于真的懂了。** 💻 **Joshua** Barretto 在[这篇博客](https://blog.jsbarretto.com/post/understanding)中记录了接手遗留代码库的经历：一条内核日志让资深同事联想到五年前的动态链接器缺陷，找出旧补丁后故障消失。他的核心论点是：能快速拿到答案和能解释系统行为是两种不同能力。评论区有人提到，AI 让人很容易在只懂表层时产出看似专业的结果，这反而让"**何时该继续追问**"变得更重要。团队应给追因能力留出培养时间。

---

### 10. Android 模拟器续费 ChatGPT 遭遇无法购买报错

**模拟器环境下部分订阅升级无法完成。** 📌 V2EX 上的[这条帖子](https://www.v2ex.com/t/1260916#reply1)显示，使用 **Android** 模拟器配合 Google Play 续费 **ChatGPT** Plus 已稳定运行大半年，但尝试升级到 Pro 5x 时持续报错 `the item you requested is not available for purchase`。目前帖子未给出已验证的解决方法。这类报错通常与设备环境和 Google Play 的购买资格校验有关，遇到相同情况的用户可以关注后续回复。

---

## **😄 AI趣闻**

### 聊天聊着聊着，聊出了一颗矮行星候选体

天文爱好者 Joshua Wolk 本来只是想分析一批望远镜数据，拉上 **Claude** 当搭档算轨道、筛异常值💬。几轮对话下来，两人——或者说一人一模型——[从公开巡天数据里标出了一个疑似矮行星的天体](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate)。这事发到 Hacker News 拿了 **290 分**，评论区有人认真讨论轨道确认流程，有人沉默了一会儿，然后问：我小时候立志当天文学家，是不是该重新捡起来？

![聊天聊着聊着，聊出了一颗矮行星候选体 · 原文封面](https://joshuawolk.com/_next/image?url=https%3A%2F%2Fh5wg5tjy3d6s6uco.public.blob.vercel-storage.com%2F00_slideshow_hero-7Y6IbTcG8Tt5Pi38wyjC6UvH8n7TJF.gif&w=1200&q=75 "聊天聊着聊着，聊出了一颗矮行星候选体 · 原文封面")

## **❓ 相关问题**

**Gemini 近期被反映有降智迹象，现在还值得订阅 Ultra 吗？**

根据归藏在[即刻的帖子](https://m.okjike.com/originalPosts/6b0cf6f2320fd7e1b50154ae)，Opus 5.5 和 Fable 5.2 的体验下滑目前仍是用户侧感受，Google 尚未发布官方说明，也没有版本变动记录。如果你主要用 Gemini 处理长文档、代码或复杂推理，当前订阅 Ultra 仍能使用这两个模型，只是近期留意输出质量是合理的。