---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/4
breadcrumbs: false
next: /2026-12/2026-12-04
description: "国产安全模型「扫地僧」在漏洞利用榜拿下211分，MiniMax-M4以$0.35单价夺开源Agent榜首。 从密码迁移联署到细胞模型开源，各方都在把高成本专业能力推向更低门槛的基础设施。 今天代码审计和Agent开发者优先看第2、3条，本地部署图像的看第5条实录。"
cascade:
  type: docs
---

## **今日摘要**

```
国产安全模型「扫地僧」在漏洞利用榜拿下211分，MiniMax-M4以$0.35单价夺开源Agent榜首。
从密码迁移联署到细胞模型开源，各方都在把高成本专业能力推向更低门槛的基础设施。
今天代码审计和Agent开发者优先看第2、3条，本地部署图像的看第5条实录。
```

## **🔥 今日焦点 TOP 10**

### 1. 八家AI公司联署加快后量子密码迁移

**密码迁移有了集体承诺。** [OpenAI 官网刊出的联合声明](https://openai.com/index/joint-statement-post-quantum-cryptography/)由八家公司共同签署，呼吁尽快采用 **NIST 后量子密码标准** 🔒。声明确认了各方公开立场，**未列各家具体产品计划**。管理加密基础设施的团队，可以把迁移清单提前排起来。

![八家AI公司联署加快后量子密码迁移 · 原文配图](https://images.ctfassets.net/kftzwdyauwt9/7s66NRbeeddt0jh03kqYVr/e24d600e7890401b9ee82255ec7cb915/empowering-cyber-defenders-cover.png?w=640&q=90&fm=webp "八家AI公司联署加快后量子密码迁移 · 原文配图")

### 2. 国产安全模型首破漏洞榜两百分线

**两百分门槛被推开了。** 据 36氪报道，[「扫地僧」团队放出了 41 页技术报告](https://www.36kr.com/p/4095872020300552)。他们基于轻量 **DeepSeek V4.1 Flash** 深度训练，在漏洞利用榜 ExploitGym 拿下 211 分 🛡️。团队自述总通过率 **24.2%**，反超了 Claude Opus 5 的 191 分。做代码审计的开发者，多了一个国产安全模型可试。

![ExploitGym 榜单分数对比](https://img.36krcdn.com/hsossms/20261203/v2_4b4ef21407e2484e8fed5f2abd1f2796@5091053_img_gif?x-oss-process=image/quality,q_80 "ExploitGym 榜单分数对比")

### 3. MiniMax-M4 以 1194 分夺开源 Agent 榜首

**开源模型换了领跑者。** [MiniMax-M4 以 1194 分夺开源 Agent 榜首](https://www.bestblogs.dev/en/status/2128512601227452723?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)，单次成本 **$0.35**，比 Kimi K3.1 Pro 便宜 **73%** 🤖。相比自家上一代 M3.1-Flash，分数提升 149 分。做 Agent 应用的团队，可以把它纳入候选清单。

### 4. DeepMind 开源单卡可跑的细胞反应模型

**细胞反应预测能在单卡上算了。** Google **DeepMind** 开源了 CellGemma，宝玉转发的[DeepMind 开源单卡可跑的细胞反应模型](https://x.com/Gorden_Sun/status/2128058416765808970)附有模型演示 🔬。它预测人体细胞面对药物、免疫信号或基因编辑时的基因活性变化，官方称捕获有效生物信号比简单统计平均高近 **50%**。模型已上传 HuggingFace，做药物筛选的团队可直接下载。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2127837998150508545/vid/avc1/1920x1080/xXlUUXxkVwVXnAE_.mp4?tag=29"></video>

### 5. SenseNova U1.6 单卡出图路线被跑通

**单卡出图路线通了。** 掘金上的[部署实录记录了完整环境数据](https://juejin.cn/post/7714541774019067930)，作者用 Python 3.11.18 和 PyTorch 2.8.0 建好环境 🖼️。ModelScope 快照约 **44 分钟**落盘，首次生成 **2048×2048** 图片约 98 秒，退出码为 0。想本地部署的开发者，照着这篇能少踩网络坑。

![AutoDL 实例的 vGPU、CPU 和磁盘规格](https://p9-xtjj-sign.byteimg.com/tos-cn-i-73owjymdk6/a442213f7e374f1699203e10d36b6533~tplv-73owjymdk6-jj-mark-v1:0:0:0:0:5o6Y6YeR5oqA5pyv56S-5Yy6IEAg5LiA5Y-q54mb5Y2a:q75.awebp?rk3s=f64ab15b&x-expires=1796812643&x-signature=2zUqXyazsZTkAwkkl6lXjmt3sfg%3D "AutoDL 实例的 vGPU、CPU 和磁盘规格")

### 6. 五小时额度一分钟用完的实测记录

**额度消耗快得反常。** 一名 V2EX 用户在[实测帖中记录了 Astra Ultra 的额度表现](https://www.v2ex.com/t/1261888#reply6)，提问约一分钟，**五小时额度**就被耗尽 ⚠️，问题还没回答完。这是单人单次记录，**机制是否异常**待更多样本核实。重额度用户可以先小额试探再上正式任务。

![额度耗尽时的对话截图](https://i.imgur.com/Tncbj4g.png "额度耗尽时的对话截图")

### 7. 《Science》博客批 Amodei 十年治癌期限

**「十年治愈」说再次被泼冷水。** Derek Lowe 在[《Science》博客回应了 Amodei 的期限说法](https://www.science.org/content/blog-post/stop-it-just-stop-it)，回顾了微软 2016 年等**多次落空的时间表** 📄。Amodei 称癌症等疾病可能在不到十年内成为过去，Lowe 认为这类承诺**超出研究所能支持的判断**。关注 AI 医疗的读者，对"X 年治愈"话术可以多一分警惕。

### 8. WireGuard 启动 v2 研究，现版已支持 PSK

**协议升级提上了日程。** Jason Donenfeld 在[邮件列表说明了 WireGuard v2 的研究方向](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html)，现有协议已可为连接配置 **256 位预共享密钥** 🔐。后量子密钥协商目前只是**过渡思路**，尚无最终设计或迁移时间表。自建 VPN 的运维，可以先给现有隧道配上 PSK。

### 9. 军事 AI 误判链做成了可交互演示页

**误伤链条被做成了互动报道。** Airwars 与 AI Now 发布了[一份虚构情境的军事 AI 交互页面](https://ai-killchain.airwars.org)，演示数据不完整、自动化误判与人工审核不足如何**相互放大**风险 📄。页面明确说这不是真实事件重建，**不代表某国具体流程**。关心 AI 监督问责的读者，可以把链接作为讨论素材。

### 10. AI 企业债务扩张变类金融机构引关注

**融资风险被摆上了台面。** 一名即刻用户[转引了一份关于 AI 债务扩张的说法](https://m.okjike.com/originalPosts/6b111e775448407e4477a887)，原文称部分大型 AI 企业债务融资快速扩张，实际变成**类金融企业** 📄。发帖人猜测指向英伟达，**未获官方证实**。从业者可把它当风险提示，不宜作为定论。

![关于 AI 债务扩张的原帖配图](https://cdnv2.ruguoapp.com/Fh4SvVkudyNfYEpXZx4fF0DijGx9v3.jpg "关于 AI 债务扩张的原帖配图")

---

## **◎ 行业变化与个人影响**

### 创业两年复盘：AI 应用靠信任留住付费用户

**信任成了今年的留存关键词。** 火星电波在 [Telegram 频道的创业两周年复盘](https://t.me/aigc1024/27770)中写道，AI 从业者普遍觉得今年很卷 📄。文中援引说法称，AI 产品付费用户留存可以远超及格线，而"人味儿"是 Instinct 等产品获得深度信任的原因。做 AI 应用的创业者，值得把信任当可量化的产品指标来经营。

### 顶级黑客称 AI 现在比自己更聪明

**从业者自述被 AI 超越了。** 量子位[报道了这篇关于 AI 编程能力的文章](https://www.qbitai.com/2026/12/514845.html)，标题援引一名顶级黑客的说法，称 AI 现在比自己更聪明 🔐。量子位报道未提供可核实的具体对比数据，说法来自受访者自述。做安全研究的从业者，可以把它当作一个行业情绪信号参考。

---
## **⌘ 开源 TOP 项目**

### elementalsouls/Claude-BugHunter：红队漏洞挖掘技能包

**红队工具箱一次配齐。** [Claude-BugHunter 已公开核心代码](https://github.com/elementalsouls/Claude-BugHunter)，这个 Claude Code 技能包含 **85 个技能**、681 个公开披露报告模式，覆盖 24 个核心漏洞类别 🐞。当天新增 **1422 星**，总数 34487。做渗透测试的开发者，可以直接上手试装。

### obra/superpowers：智能体技能与开发方法论框架

**技能组织有了可复用框架。** [obra/superpowers 已开源](https://github.com/obra/superpowers)，提供智能体技能框架和一套软件开发方法论 🧩。当天新增 **904 星**，总数超 33 万。想系统化管理 Agent 技能的团队，值得拿来对照自己的实践。

### cursor/plugins：Cursor 官方插件规范与样例

**插件开发有了官方基准。** [cursor/plugins 收录官方规范和 TypeScript 样例](https://github.com/cursor/plugins)，给出插件结构和实现参考 🔌。当天新增 **290 星**，总数 21380。给 Cursor 写扩展的开发者，可以直接对照规范动手。

---
## **◉ 社媒精选**

### 开源字幕工具普遍卡在时间轴对齐

**字幕翻译的坑被系统盘点了。** 向阳乔木在[开发播客工具时让 Fable 5.2 做了 40 多分钟调研](https://x.com/vista8/status/2128152131916255572)，发现开源工具普遍靠 LLM 重新断句再套回时间戳 🎧。VideoCaptioner 插入式分句比 JSON 重写快 **3 倍**，但时间轴错位仍无完美解法。做视频本地化的开发者，选型前值得读一遍。

### 美议员称芯片管制真正限制的是本国用户

**管制逻辑被当场反驳了。** 宝玉转发了[这段国会山采访视频](https://x.com/dotey/status/2128593615995953430)，肯塔基州议员 Massie 对记者称黄仁勋卖芯片一事"**全都被夸大了**" 🎤。他说"你没法禁止数学"，政府管制的真正风险是限制普通人用 AI。关心芯片政策走向的读者，这段采访提供了另一种声音。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2128593152344780800/vid/avc1/1920x1080/WlcnL__WngWE5up4.mp4?tag=29"></video>

---

## **😄 AI趣闻**

### 干了17年网页外包，最后成了给AI审代码

接了17年网页活的老哥开始认真考虑收摊：客户用AI能低价拿走一部分成果💻。可活并没有真交给机器——他得**逐行核对**模型输出，开发成了连轴转的代码审查。同一批工具他也沾过光，用 **Claude Code** 几天把日法词典做成 **macOS** 原生词典，[写了17年的开发者自述](https://marcarea.com/weblog/2026/11/04/ai-and-me)。省下的时间，转头又花在盯模型改代码上。

## **❓ 相关问题**

### MiniMax-M4 拿了开源 Agent 榜首，不想自己部署怎么用？

**MiniMax-M4 是开源模型，自部署之外也有更省事的路径。** [Arena 指数给出了它的开源榜首成绩](https://www.bestblogs.dev/en/status/2128512601227452723?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)，单次成本 $0.35，适合写作、总结、Agent 调用等日常任务。