---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/13
breadcrumbs: false
next: /2026-12/2026-12-13
description: "ChatGPT 发布 GPT 6.3 Astra 并将使用额度提升至原来的 3 倍，谷歌同日放出两款语音模型。 AI 工具正在从云端向本地硬件和日常场景延伸，Devin、京东智能体、GitLab 的更新都指向同一方向。 今天优先看 Devin Bots 本地控制和 GitLab 隐藏提示两条，前者…"
cascade:
  type: docs
---

## **今日摘要**

```
ChatGPT 发布 GPT 6.3 Astra 并将使用额度提升至原来的 3 倍，谷歌同日放出两款语音模型。
AI 工具正在从云端向本地硬件和日常场景延伸，Devin、京东智能体、GitLab 的更新都指向同一方向。
今天优先看 Devin Bots 本地控制和 GitLab 隐藏提示两条，前者值得测试，后者需要核查你的实例版本。
```

## **🔥 今日焦点 TOP 10**

### 1. ChatGPT 新模型 6.3 Astra 已上线，额度同步翻三倍

**新模型来了。** 💬 根据 [V2EX 社区的第一手反馈](https://www.v2ex.com/t/1264047#reply8)，OpenAI 发布了 GPT 6.3 Astra，比预期晚了一天，但 X 上多位博主反映**体验明显提升**。为配合新模型上线，官方将使用额度提升至原来的 **3 倍**。正在等待新模型的 ChatGPT 用户，现在可以打开客户端确认是否已更新。

![GPT 6.3 Astra 上线社区截图](https://i.imgur.com/RTymoNJ.jpeg "GPT 6.3 Astra 上线社区截图")

---

### 2. 谷歌同日发布两款语音模型

**谷歌一次放出两款语音模型。** 🎙️ [谷歌同日发布两款语音模型](https://www.qbitai.com/2026/12/516661.html)指出，这两款模型与 DeepMind 是独立发布，并非联合产品。目前来源未披露具体模型名称和参数，细节仍有待官方补充。关注语音赛道的开发者可以留意后续官方文档。

---

### 3. Devin Bots 新增本地设备控制能力

**Devin Bots 从云端延伸到本地硬件。** 开发者 Gorden Sun [Devin Bots 新增本地设备控制能力](https://x.com/Gorden_Sun/status/2131776753366614299)，新功能通过在设备上安装"哨所（Outpost）"，让 Devin Bots 能连接**本地电脑**、GPU 训练环境乃至机械臂，解决了此前纯云端无法使用本地模型和授权软件的问题🤖。来源提到可对接 Modal、Daytona 平台以及家用扫地机器人。需要在**本地运行专有模型**或授权软件的开发者，这个更新值得测试。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2131434589151207424/vid/avc1/3840x2160/QckryKlPIk3WYwEJ.mp4?tag=29"></video>

---

### 4. 京东 Personal Agent 已能代替用户联系家人

**京东的个人智能体扩展到家庭场景。** [量子位的介绍](http://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&mid=2247969655&idx=1&sn=28207ada8a3e63eddf62e5df6b767a93&chksm=e9a12e7d258629211677f46d9e2c8af0646748e3e3a8975f3956b1d44a12c220da5bcf31844f&scene=0&xtrack=1#rd)展示了京东 **Personal** Agent 能代替用户完成与亲属相关的沟通和事务处理。来源未披露该功能的具体**开放条件和覆盖范围**。有类似需求的用户可关注京东 App 内的智能体入口🤝。

![京东 Personal Agent 家庭场景演示](https://mmbiz.qpic.cn/sz_mmbiz_jpg/A6fTew8FFGE0KuFhROXKetv5Q7LrsDFDjD41lcmSUeDqK5ficCtzjZJ1csZia7iay0DoVwXqlT62dyhDpFxWq3sLTYa3zOiaDruoVIsyeviaeK7M/640?wxtype=jpeg&wxfrom=0 "京东 Personal Agent 家庭场景演示")

---

### 5. OpenFace 用种子网络分布式保存开源 AI 模型

**开源模型有了去中心化备份方案。** [OpenFace 项目网站](https://openface.co/)显示，服务以目录和元数据为核心，实际文件通过种子、HTTP WebSeed 和独立镜像分发，下载可用 **SHA-256** 核验。用户可把已有的 Hugging Face **本地缓存贡献给网络**，也可按磁盘预算优先保存副本不足的模型🗄️。项目自称非商业、采用 MIT 许可，但"永久保存"取决于节点持续在线；各模型的再分发权利仍受原许可约束。


![OpenFace 用种子网络分布式保存开源 AI 模型 · 原文封面](https://openface.co/og-card.png?v=3 "OpenFace 用种子网络分布式保存开源 AI 模型 · 原文封面")

---

### 6. GitLab 工作项页面含面向 AI 的隐藏指引，官方已修改措辞

**自托管 GitLab 实例悄悄附带了 AI 操作提示。** 安全研究者 Mubelotix 在[博客文章中指出](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/)，自 **19.2 版**起，工作项页面会向 AI 代理传递仓库上下文和工具指引，19.4 进一步**允许群组设置可继承**的自定义说明。官方合并请求 !280416 已将命令式措辞改为介绍性文字，并改为链接官方 CLI 文档📄。来源未证明有攻击或凭据泄露事件发生。正在使用 AI 编码代理读取 GitLab issue 的团队，可检查当前实例版本。


![GitLab 工作项页面含面向 AI 的隐藏指引，官方已修改措辞 · 原文配图](https://blog.dera.page/images/gitlab-ai-context-horns.png "GitLab 工作项页面含面向 AI 的隐藏指引，官方已修改措辞 · 原文配图")

---

### 7. 本地运行 AI 模型被讽刺文写成"危险警讯"

**一篇讽刺文把本地跑模型写成需要家长监管的行为。** [这篇虚构文章](https://trustmebrocertificateauthority.com/doc/cs/security/2026-12-10-treginaldgibbons-isyoursonanopensourceaihacker.html)借用早期科技讽刺网站的口吻，让"**父亲**"把孩子使用 Hugging Face、自学数学都列为"**警讯**"，挖苦把 AI 判断权让渡给订阅服务商的习惯🫠。页面末尾明确注明内容虚构，HN 上引发了关于技术自主性与供应商锁定的广泛讨论。


![本地运行 AI 模型被讽刺文写成 危险警讯 · 原文封面](https://trustmebrocertificateauthority.com/doc/cs/security/is-your-son-an-open-source-ai-hacker-reginald.png "本地运行 AI 模型被讽刺文写成 危险警讯 · 原文封面")

---

### 8. 《新世纪福音战士》风格 React 组件库上线

**EVA 控制室界面可以直接用进 Web 应用了。** [Evangelion UI 项目页](https://www.ff.bio/ui/evangelion)提供一套可嵌入应用的 **React** 组件库，包含警报面板、相位同步仪表和操作确认清单，采用 MIT 许可并**支持三套主题**。演示数据仅用于展示组件行为，项目未提供生产环境下关键控制场景的验证结果。有人在 HN 评论中建议用于智能家居和 NAS 管理后台🖥️。


![《新世纪福音战士》风格 React 组件库上线 · 原文封面](https://www.ff.bio/eva-ui/og/home.jpg "《新世纪福音战士》风格 React 组件库上线 · 原文封面")

---

### 9. 用户因租车公司系统问题遭索赔近 1.9 万美元

**租车系统故障把顾客变成索赔对象。** 软件工程师 Ron Garret 在[博客中记录](http://blog.rongarret.info/2026/12/worst-car-rental-ever.html)，车辆过热抛锚、救援系统超时后他自行离开，随后代办方 Fleet Response 以冰雹损坏为由提出 **18,970 美元**索赔，与车辆实际状态不符。作者通过照片和天气记录提出异议，来源称代办方已告知结案，但未收到 Avis 官方书面解释。作者怀疑有**自动化系统介入**，但未提供直接证据📄。

---

### 10. Nick Alexander：效率工具挤掉了深度思考的时间

**产出效率和持续专注是两回事。** Nick Alexander 在[这篇文章中](https://nickalexander.org/attention-really-is-all-you-need.html)把"**完成更多任务**"和"在一段时间内反复思考同一件事"区分开来，认为后者对创作和长期判断更不可替代。文章是文化评论，历史类比是论证材料，来源未提供人类整体注意力下降的量化研究。HN 评论区中有人追问：在当前工作考核压力下，个人如何负担这段"**慢下来**"的时间🧠。

---

## **⌘ 开源 TOP 项目**

### CopilotKit/OpenBot：可自托管的开源 AI 机器人框架

**封闭 AI 机器人有了可自托管的替代选项。** [CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot) 定位为生产就绪的开源方案，支持接入任意智能体、模型和工具🤖。今日新增 **229 Stars**，总计 **15,528 Stars**。适合不想依赖封闭平台、需要在自有基础设施上部署对话机器人的团队。

---

### BaaRai/ARTEX：AI 驱动的自主渗透测试系统

**渗透测试流程可以交给 AI 自主完成并附带证据。** [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) 是模型无关、可自托管的渗透测试系统，每项发现均有证据支撑，采用 AGPL-3.0 协议🔒。今日新增 **1,090 Stars**，总计 **39,226 Stars**。由社区从 Autumn-27/ARTEX 延续维护，适合有授权测试需求的安全研究者。


![BaaRai/ARTEX：AI 驱动的自主渗透测试系统 · README 展示图](https://raw.githubusercontent.com/BaaRai/ARTEX/main/screenshots/tasks.png "BaaRai/ARTEX：AI 驱动的自主渗透测试系统 · README 展示图")

---

### cloudflare/security-audit-skill：多阶段安全审计编码智能体技能

**Cloudflare 开源了一套可产出机器可读审计报告的编码智能体技能。** [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) 执行多阶段安全审计，输出经独立验证、机器可读的发现结果🔍。今日新增 **1,416 Stars**，总计 **86,303 Stars**。适合希望把安全审计集成进 CI/CD 流程的开发团队。

---
## **◉ 社媒精选**

### 顶级直播主 xQc 用"怒骂式提示词"现场做游戏

**直播主 xQc 把 Vibe Coding 变成了公开表演。** 他在 [X 上宣布](https://x.com/xQc/status/2131734152277905910)，将用零代码知识、纯"rage prompting"加"swarm"策略现场做一款传统游戏，自称已"蒸发掉了剩余的 token"🎮。歸藏转发时评论说 Vibe Coding 的娱乐化已经开始，制作游戏成了自由度最高的游戏。这个场景让 AI 编程工具的受众从开发者扩展到了直播观众。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/tweet_video/HZVw6S9XcAEBzPC.mp4"></video>

---

## **😄 AI趣闻**

### 请AI帮你挑竞品的刺，它顺手把你的bug也挑出来了

AMD 让 **Claude Code** 和 **Codex** 去做一件苦差事：把 127 个用了 NVIDIA CUDA 的项目，逐行改写成自家 ROCm 能跑的版本🧩。六个月，[消耗逾 1100 万个 token 完成迁移并提交 119 个 PR](https://www.bestblogs.dev/en/status/2131652776296145273?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)，任务完成。顺带在 40 个项目里挖出了 **70 个**原本藏着的 bug，没人叫它找，它自己找到的。想用 AI 证明对手的生态有壁垒，结果先把自己仓库里的漏给补上了。

## **❓ 相关问题**

### ChatGPT 用来做图，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://www.v2ex.com/t/1264047#reply8)；能否用，要看自己的账号界面。原账号能用、会员快到期，再看[爱窝啦·AI账号店的 ChatGPT Pro 200刀档 充值续费（月卡）](https://www.aivora.cn/products/chatgpt-pro-20x-renewal-monthly)的续费说明。