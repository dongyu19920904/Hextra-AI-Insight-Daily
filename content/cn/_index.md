---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/3
breadcrumbs: false
next: /2026-12/2026-12-03
description: "亚马逊开源 1.1T 参数的 Ergo，vLLM 当天支持部署，腾讯同步将外部模型额度压缩至 10%。 大模型自研与私有化部署在同一天同时提速，行业对外部 API 依赖的重新评估已经开始。 今天优先看 Ergo 和 ty 1.0 两条，前者能部署就试，后者拿现有 Python 项目跑一遍对比。"
cascade:
  type: docs
---

## **今日摘要**

```
亚马逊开源 1.1T 参数的 Ergo，vLLM 当天支持部署，腾讯同步将外部模型额度压缩至 10%。
大模型自研与私有化部署在同一天同时提速，行业对外部 API 依赖的重新评估已经开始。
今天优先看 Ergo 和 ty 1.0 两条，前者能部署就试，后者拿现有 Python 项目跑一遍对比。
```

## **🔥 今日焦点 TOP 10**

### 1. Gemini 4 Live 原生音频模型正式发布

**双模型同步亮相。** Google AI [Gemini 4 Live 原生音频模型正式发布](https://x.com/GoogleAI/status/2128176360392663172)，主打更快速度、更高质量和更自然的多语言对话。两个模型均**支持实时视听体验**，能"看见"用户的真实环境并即时回应🎙️。与前代相比具体速度和延迟数据尚未在素材中披露，实测结果需等候进一步报告。需要实时多语言沟通场景的开发者可以关注后续 API **开放安排**。

---

### 2. 亚马逊开源 Ergo：1.1T 参数代理模型

**亚马逊首发开放权重大模型。** 📦 [About Amazon 页面介绍 Ergo](https://www.aboutamazon.com/amazon-ergo) 总参数 **1.1 万**亿、激活参数 55B、上下文窗口 100 万 token，定位软件工程和长流程代理任务。亚马逊公布的 DeepSWE 成绩为 **74.2%**，同一表格中其他模型在部分测试上仍有领先。Bedrock 标准档报价为每百万 token 输入/输出 1/3 美元；每秒约 2,200 token 的 Turbo 档仍是限量预览，价格未公布。月收入超 2,000 万美元的商业部署需与亚马逊另签协议，自用免费。

![Amazon Ergo 开源模型基准对比](https://pbs.twimg.com/media/HYfbsfHbsAEhmjn?format=jpg&name=orig "Amazon Ergo 开源模型基准对比")

---

### 3. vLLM Day-0 支持 Ergo 1.1T 稀疏 MoE

**Ergo 发布即可部署。** **vLLM** [vLLM Day-0 支持 Ergo 1.1T 稀疏 MoE](https://www.bestblogs.dev/en/status/2127847623948439921?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item) 宣布对 Ergo 的 Day-0 支持，已在 NVIDIA GB300、GB200、B300 和 H200 上验证部署🖥️。配合 DSpark 在 GB300 上，单用户吞吐达 **301.9 token/秒**（batch size=1）；这是特定硬件配置下的指标，普通机器性能会有差异。团队同步加入 LoRA 强化学习支持，自部署 Ergo 的开发者今天可以直接用 vLLM 起步。

---

### 4. ChatGPT Dots 扩展到 Plus 及欧盟地区

**Plus 用户和欧盟今日起可用 Dots。** Sam Altman [在推文中宣布](https://x.com/sama/status/2128248766792618217) Dots 已扩展至 Plus、Pro、Business 和 Enterprise 计划，同时**开放欧盟**、英国、冰岛、挪威、瑞士和列支敦士登。[OpenAI 官方公告](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/) 确认正在滚动推送，并附带 ChatGPT 应用界面重新设计📱。此前 Dots 仅限特定地区，欧盟用户此前受监管因素限制，本次同步**开放值得关注**。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2128136818952699905/vid/avc1/1920x1080/P7eR4iW0biLMf9lq.mp4?tag=29"></video>

---

### 5. OpenAI 模型重返 Cursor（前 Build）平台

**OpenAI 与 SpaceX 达成新协议。** 据[歸藏整理的 OpenAI 官方声明](https://x.com/OpenAI/status/2128275305320399293)，**OpenAI** 模型包括 Astra 已重新上架 **Cursor**（现更名为 Build）。此前因 Cursor 被马斯克收购，OpenAI 曾将模型下架🤝。声明称双方完成了重要技术对接，以保持模型在开发者日常工具中的可用性。日常使用 Cursor 的开发者，可以重新在该平台调用 OpenAI 模型。

---

### 6. 腾讯全面推广混元 Hy4，外部模型额度降至 10%

**腾讯内部大幅压缩外部 AI 额度。** [腾讯全面推广混元 Hy4，外部模型额度降至 10%](https://www.aibase.com/zh/news/32666) 腾讯在全公司推广自研混元 Hy4 大模型，外部大模型使用额度削减至 **10%**。这一举措将真实办公场景作为迭代测试场，同时**降低对外部厂商**的依赖和算力成本📉。外部模型供应商对腾讯的营收贡献将受到直接影响；关注大厂自研替代路线的从业者可以把这次视为典型案例。

---

### 7. Anthropic 研究：AI 使用方式比使用频率更影响幸福感

**使用方式比使用量更关键。** **Anthropic** [官方账号发布研究摘要](https://x.com/AnthropicAI/status/2128191064435802542)，调查约 2,000 名 Claude 用户的生活满意度、能力和人际关系，并在六个月后跟进约 600 人。结果显示，AI 使用频率本身与幸福感关联不强；**有意识地使用 AI** 的人往往也报告更高幸福感🔍。这是付费观察性研究，不能直接推断因果关系。对希望评估 AI 工具对团队影响的管理者，这份数据提供了一个参考维度。

---

### 8. AWS re:Invent 宣布企业可在自有数据中心运行 Claude

**Claude 支持私有数据中心部署。** 据 [AWS re:Invent 宣布企业可在自有数据中心运行 Claude](https://linux.do/t/topic/3290184)，**AWS** 与 Anthropic 宣布企业可以在自己的数据中心运行 **Claude**🏢。具体支持的 Claude 版本、硬件要求和商业条款细节，素材中尚无官方文档来源。对数据留存有合规要求、不愿走公有云的企业用户，这一方向值得等待官方文档确认后再评估。


![AWS re:Invent 宣布企业可在自有数据中心运行 Claude · 原文封面](https://cdn3.ldstatic.com/original/4X/1/1/1/111267c174d232fb5c24b18e6ee042872608e7d9.png "AWS re:Invent 宣布企业可在自有数据中心运行 Claude · 原文封面")

---

### 9. Astral 发布 ty 1.0：面向 Python 的快速类型检查器

**ty 1.0 正式发布，可替代 mypy 和 Pyright。** [Astral 官方博客](https://astral.sh/blog/ty-1.0) 介绍，ty 在 M3 Max 上测试的 **18 个**项目中有 **16 个**无缓存检查最快，17 个编辑器测试中有 14 个最快⚡。新版加入了 Pydantic、Django、pytest 和 attrs 的内置支持，并支持增量诊断更新。OpenAI 内部迁移报告的 24 倍提速是自身场景数据，不代表所有项目的预期收益。已有 Python 项目且类型检查耗时较长的团队，可以今天拿一个小项目试用对比。

---

### 10. Mastodon 创始人卸任后公开列出反对 LLM 的理由

**Eugen Rochko 整理个人反对清单持续更新。** 卸任 **Mastodon** 领导职务后，Rochko 在[个人网站发布意见文章](https://eugenrochko.com/robots)，涵盖伦理、个人和社会三个层面📄。伦理层面他反对未经同意将公开创作用于商业训练；个人层面担忧创作和查证能力被削弱；社会层面担心年轻人在建立判断力之前过度依赖合成答案。这些是个人价值立场，文章没有量化不同使用习惯下的实际风险。


![Mastodon 创始人卸任后公开列出反对 LLM 的理由 · 原文配图](https://eugenrochko.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2F000068080007.32e9e2f3cuk27.jpg&w=640&q=90 "Mastodon 创始人卸任后公开列出反对 LLM 的理由 · 原文配图")

---

## **⌘ 开源 TOP 项目**

### mvanhorn/last30days-skill：跨平台 AI 社交搜索智能体

[mvanhorn/last30days-skill 的核心代码已公开](https://github.com/mvanhorn/last30days-skill)，这是一款 AI 智能体技能，能同时检索 Reddit、X、YouTube、TikTok、HN、Polymarket 及 15 个以上来源，用于研究任意话题的社交动态🔍。今日新增 **693 Stars**，总计 **79,630 Stars**。项目基于 Python，适合需要聚合多平台舆情或做竞品监控的开发者和研究者试用。


![mvanhorn/last30days-skill：跨平台 AI 社交搜索智能体 · READM](https://raw.githubusercontent.com/mvanhorn/last30days-skill/main/media/pr-assets/last30days-ad.gif "mvanhorn/last30days-skill：跨平台 AI 社交搜索智能体 · READM")

---
## **◉ 社媒精选**

### OpenAI 模型重返 Cursor 背后：Sam 与马斯克重新合作

**歸藏注意到一个行业信号。** 在[这条推文](https://x.com/op7418/status/2128286965640704154)中，他指出 OpenAI 模型回归 Cursor（现 Build）平台，并推测 Sam Altman 与马斯克之间有重新合作的趋势，例如 OpenAI 购买 xAI 算力🤝。素材来自 OpenAI 官方声明和歸藏的解读，合作具体内容尚无官方公告。开发者如果之前因模型下架改用其他平台，可以关注 Build 的最新模型列表。

---

### 开发者自制 Token 年鉴：225 亿 Token、188 天记录

**JustCode_Sinyu 把一年的 AI 用量做成了可视化年鉴。** 他在[即刻分享](https://m.okjike.com/originalPosts/6b0eb6bb40ea139aacd251b2)的工具记录了 **225.56 亿 Token**，其中 Codex 占 **89.8%**，支持 Claude Code 等多款工具📊。工具不需要注册，只上传用量汇总文件，不上传对话内容。想直观看清自己今年在哪些工具上烧了多少 token 的开发者，可以试试 [tokens.sinyu1012.cn](https://tokens.sinyu1012.cn/)。

![Token 年鉴年度可视化卡片](https://cdnv2.ruguoapp.com/FtIjaDONH2x68jKE357NvCfZbfTDv3.png "Token 年鉴年度可视化卡片")

---

## **😄 AI趣闻**

### 停顿五分钟，账单悄悄多写一次前缀

用编程代理写代码，中途去倒杯水，回来接着干——就这段空档，钱可能已经多扣了一次📊。Requesty 拿 10 月 24 日到 11 月 22 日的[真实 API 调用和计费数据对比 Claude 与 GPT 的缓存重写成本](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)，发现 5 到 30 分钟的停顿期间，**Claude** 的重写成本占账单的 **15.2%**，**GPT** 是 **0.8%**。两边主要差距指向各自路由的默认缓存过期时间。倒水这件事本身没变，只是有个模型等不了那么久。

![停顿五分钟，账单悄悄多写一次前缀 · 原文配图](https://www.requesty.ai/blog/claude-5-minute-prompt-cache/01-cache-survival.webp "停顿五分钟，账单悄悄多写一次前缀 · 原文配图")

## **❓ 相关问题**

### last30days-skill 适合拿来做什么？

本期提到：这是一款 AI 智能体技能，能同时检索 Reddit、X、YouTube、TikTok、HN、Polymarket 及 15 个以上来源，用于研究任意话题的社交动态。 具体范围可查[项目仓库](https://github.com/mvanhorn/last30days-skill)，再判断是否适合手头的任务。