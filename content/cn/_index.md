---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/11/30
breadcrumbs: false
next: /2026-11/2026-11-30
description: "壹横壹竖月收入50万、支出超百万仍裁员，AI内容爆款救不了错配的成本结构。 从短剧困境到模型降智再到开发者98%交代码，行业共同暴露的是：工具门槛低了，判断和节奏的代价却在升高。 今天先看短剧裁员和威利森播客两条，再决定自己的算力账期算法和工程判断是否还跟得上。"
cascade:
  type: docs
---

## **今日摘要**

```
壹横壹竖月收入50万、支出超百万仍裁员，AI内容爆款救不了错配的成本结构。
从短剧困境到模型降智再到开发者98%交代码，行业共同暴露的是：工具门槛低了，判断和节奏的代价却在升高。
今天先看短剧裁员和威利森播客两条，再决定自己的算力账期算法和工程判断是否还跟得上。
```

## **🔥 今日焦点 TOP 10**

### 1. AI短剧公司爆款之后反手裁员三分之二

**爆了也没用。** 36氪报道，[杭州壹横壹竖一部剧播放量逼近20亿](https://www.36kr.com/p/4091435677940358)，却在同年9月砍掉三分之二员工。当月收入**50万**，工资加算力支出**超过100万**🏭，是收入的两倍。这个案例说明，AI工具能压低内容制作门槛，但算力成本和人员扩张的节奏一旦脱钩，爆款也救不了现金流。

![AI短剧公司高速扩张后裁员](https://img.36krcdn.com/hsossms/20261130/v2_658750be77584a9da3ad03f8ce35e95f@5091053_oswg800615oswg1080oswg540_img_000?x-oss-process=image/format,jpg/interlace,1 "AI短剧公司高速扩张后裁员")

---

### 2. Kandinsky ImageSR 2.0 本地图片放大实测效果好

**开源放大模型，实测可用。** 开发者宝玉在[实测推文中记录](https://x.com/dotey/status/2127178148689109172)，Kandinsky Lab 开源的 ImageSR 2.0 能将图片放大至2倍或4倍，发丝和织物纹理还原不错。模型文件**8.1 GB**，本地运行需要约 **16 GB GPU 显存**，核心权重采用 MIT 协议，可在 Hugging Face 直接下载。高度模糊的文字或五官仍会出现 AI 推断偏移，使用前需留意原图质量🖼️。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2126825350751719424/vid/avc1/1920x1080/Wad1Kwu0E4LWHx7H.mp4?tag=29"></video>

---

### 3. 多位用户反映 Claude Opus 5.5 和 Fable 5.2 降智

**用量上升后模型质量下滑，已成规律性讨论。** 归藏在[即刻帖子中转述](https://m.okjike.com/originalPosts/6b0cf6f2320fd7e1b50154ae)，近期群内多人反映 **Opus** 5.5 与 Fable 5.2 体验变差，认为"爆款模型用量冲高后降智、再靠新模型接力"已经**常态化**。这是用户层面的主观感受，Anthropic 官方未就此发布说明📄。12月第一周若无新模型，下一次更新可能要等到1月以后。

---

### 4. 物原科技发布物理世界模拟器 TensorOrbit

**无需真机也能训练具身智能。** 量子位[物原科技发布物理世界模拟器 TensorOrbit](https://www.qbitai.com/2026/11/513865.html)，**物原科技**推出物理世界模拟器 TensorOrbit，宣称**10秒**可生成 AI 自主进化的训练场景🤖。该系统定位是替代传统仿真器与真实机器人，让物理智能进入 Scaling 路线。目前报道来自媒体转述，具体能力边界和开放渠道以官方后续公告为准。

---

### 5. 西蒙·威利森：写代码98%靠模型，判断力反而更关键

**代码交出去了，难题留下来了。** 播客整理显示，[威利森在 Lenny's Podcast 中估计](https://www.bestblogs.dev/en/video/26e71f333?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)过去半年约 **98%** 的代码由模型生成，但他强调定义可验证目标、协调多个智能体的判断负担同步上升。发布门槛**降低后竞争者更多**，分发与留存的权重随之上升🔧。这是他基于自身经验的观察，对2027年的推演他本人也明确标注为预测。


![西蒙·威利森：写代码98%靠模型，判断力反而更关键 · 原文封面](https://www.bestblogs.dev/en/video/26e71f333/opengraph-image?1f5282cc6c19f66f "西蒙·威利森：写代码98%靠模型，判断力反而更关键 · 原文封面")

---

### 6. DeepSeek Harness 把任务执行与开放架构结合

**从"回答你"变成"替你干活"。** AI探索指南频道[发布了3分钟讲解视频](https://t.me/aigc1024/27614)，介绍 **DeepSeek** Harness 如何将任务、文件和搜索工具组织成可逐步执行的流程⚙️。与现成商业智能体的主要区别是**开放性**：核心架构开源，模型、工具和技能模块均可替换。视频内容来自频道整理，具体能力以官方文档为准。

---

### 7. 网页动效组件库 sakuga-vfx 带热血动漫风格交互

**静态页面点击后出现动漫特效。** 开发者 Gorden Sun 在[推文中介绍](https://x.com/Gorden_Sun/status/2127042762533183776)，开源组件库 **sakuga-vfx** 在用户交互时触发热血动漫风格的视觉效果，**不需要写提示词**即可嵌入✨。仓库已在 GitHub 公开，可在线体验。Vibe Coding 生成的网站同质化严重，这类差异化动效有一定实用价值。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2127042682564616193/vid/avc1/3014x1674/8OMeJEoymBAX7NLb.mp4?tag=29"></video>

---

### 8. HN 热议：修 bug 前先搞懂系统为何如此运作

**能快速出答案和能解释系统行为是两种能力。** Joshua Barretto 在[博客文章](https://blog.jsbarretto.com/post/understanding)中描述，接手旧代码时一位同事凭一条内核日志联想到五年前的动态链接器缺陷，找出了旧补丁才解决问题。文章明确指出，AI 工具让人容易在只懂表层时做出看似专业的产出🔍，因此判断"**何时继续追问**"的能力更值得培养。技术细节经过改写，案例细节以原文为准。

---

### 9. Tiny SFO：浏览器里的旧金山机场实时模型

**打开网页就能看飞机滑行起降。** [Tiny SFO](https://tinysfo.com/) 是一个可互动的旧金山国际机场模型，数据来自 adsb.fi 航迹、OpenStreetMap 和 FAA，**支持涂装收藏**与电视模式🛫。Caltrain 位置基于时刻表估算而非实时追踪，飞机场景是模型化呈现，不能等同于现场调度数据。HN 上有评论认为此类难以商业化的小作品能被完整做出本身就有价值。


![Tiny SFO：浏览器里的旧金山机场实时模型 · 原文封面](https://tinysfo.com/og-takeoff.jpg "Tiny SFO：浏览器里的旧金山机场实时模型 · 原文封面")

---

### 10. Android 模拟器环境下 Google Play 升级 ChatGPT Pro 失败

**模拟器环境购买部分商品存在限制。** V2EX 用户反映，[Android 模拟器环境下 Google Play 升级 ChatGPT Pro 失败](https://www.v2ex.com/t/1260916#reply1)，但尝试升级到 **Pro** 套餐时出现 "the item you requested is not available for purchase" 报错。这是用户自述的个案，OpenAI 官方未就模拟器环境的购买限制发布说明📄。遇到同样问题的用户可尝试切换到真机或 iOS 端操作。

---

## **😄 AI趣闻**

### 聊着聊着，聊出了一颗矮行星候选体

作者本来只是拿着望远镜数据跟 **Claude** 闲聊，让它帮忙筛选异常光点📄。来回几轮之后，[两人一起盯出了一个矮行星候选体](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate)，连《科学美国人》都跟进报道了。这位业余天文爱好者没有博士学位，没有超算，就一台普通设备加一个对话框——下次再有人问 AI 能干嘛，"**找行星**"这个答案可能比大多数人预想的更字面。

![聊着聊着，聊出了一颗矮行星候选体 · 原文封面](https://joshuawolk.com/_next/image?url=https%3A%2F%2Fh5wg5tjy3d6s6uco.public.blob.vercel-storage.com%2F00_slideshow_hero-7Y6IbTcG8Tt5Pi38wyjC6UvH8n7TJF.gif&w=1200&q=75 "聊着聊着，聊出了一颗矮行星候选体 · 原文封面")

## **❓ 相关问题**

**感觉 Claude 最近变笨了，升级套餐会有改善吗？**

用户在社媒上反映的 Opus 5.5 和 Fable 5.2 体验下滑，属于主观感受，Anthropic 目前没有官方回应，升级套餐与模型质量之间也没有直接对应关系。如果你主要在意的是模型权限和使用额度，[归藏的即刻帖子](https://m.okjike.com/originalPosts/6b0cf6f2320fd7e1b50154ae)里提到12月第一周若无新发布，下次更新可能要等到明年1月。