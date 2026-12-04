---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/4
breadcrumbs: false
next: /2026-12/2026-12-04
description: "国产安全模型MopMonk以211分刷新ExploitGym榜，反超Claude Opus 5。 从开源榜首MiniMax-M4到DeepSeek基座，便宜的开源模型正拿下各项评测。 安全圈今天最有料，先看MopMonk报告，再试BugHunter前确认授权范围。"
cascade:
  type: docs
---

## **今日摘要**

```
国产安全模型MopMonk以211分刷新ExploitGym榜，反超Claude Opus 5。
从开源榜首MiniMax-M4到DeepSeek基座，便宜的开源模型正拿下各项评测。
安全圈今天最有料，先看MopMonk报告，再试BugHunter前确认授权范围。
```

## **🔥 今日焦点 TOP 10**

### 1. 国产安全模型首破200分，反超Claude Opus 5

**国产模型闯入顶级安全榜。** 📦 MopMonk团队[在ExploitGym榜单公布了211分成绩](https://www.36kr.com/p/4095872020300552)，这是半年来首个来自中国团队的200分以上记录。基座用的是轻量级开源DeepSeek V4.1 Flash，直接裸跑在Anthropic原版**Claude** Code中，总通过率**24.2%**。比原版基座132分多拿79分，也超过了Claude Opus 5的191分。

![MopMonk-DS-1.0技术报告截图](https://img.36krcdn.com/hsossms/20261203/v2_9021fb029567454cbcb2fbf1264279d8@5091053_oswg349735oswg1080oswg1241_img_000?x-oss-process=image/format,jpg/interlace,1 "MopMonk-DS-1.0技术报告截图")

---

### 2. MiniMax-M4登顶开源Agent Arena，成本同步压低

**开源Agent综合第一易主。** 📊 据[Arena.ai指数更新](https://www.bestblogs.dev/en/status/2128512601227452723?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)，MiniMax-M4以1194分拿下开源模型首位，同时在Code Arena: WebDev中也排第一。调用价格$0.35，比上一名Hy4（$0.41）低**15%**，比Kimi K3.1 Pro（$1.28）低73%。**相对上一版MiniMax-M3.1-Flash的1045分，性能提升了149分。**

---

### 3. Google DeepMind开源CellGemma，单卡可模拟细胞药物反应

**生物基础模型🧬正式开源。** Google DeepMind与Google Research联合发布CellGemma，[模型已上传至Hugging Face](https://huggingface.co/google/cellgemma-e4b)，基于Gemma 4构建，能预测人类细胞面对小分子药物、免疫信号或基因编辑时的基因活性变化。与简单统计平均相比，该模型捕获有效生物信号的能力高出**近50%**。**据Gorden Sun整理，该模型已在实验中辅助找到能让耐药肿瘤重新对免疫疗法敏感的候选药物。**

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2127837998150508545/vid/avc1/1920x1080/xXlUUXxkVwVXnAE_.mp4?tag=29"></video>

---

### 4. 八家科技公司联署支持加速后量子密码迁移

**行业集体表态后量子标准。** OpenAI在官网刊出联合声明📄，[八家签署公司公开支持美国政府的指导](https://openai.com/index/joint-statement-post-quantum-cryptography/)，呼吁尽快采用NIST后量子密码标准，并表示正在协助组织和政府实施。声明确认了各公司在迁移方向上的共同立场，没有列出各自产品计划，也没有声明任何现有密码已被破解。关注加密安全的开发者可据此判断主要供应商已明确选边站队。


![八家科技公司联署支持加速后量子密码迁移 · 原文配图](https://images.ctfassets.net/kftzwdyauwt9/7s66NRbeeddt0jh03kqYVr/e24d600e7890401b9ee82255ec7cb915/empowering-cyber-defenders-cover.png?w=640&q=90&fm=webp "八家科技公司联署支持加速后量子密码迁移 · 原文配图")

---

### 5. AI军事误判风险报告：一个虚构案例说清平民代价

**军事AI问责讨论有了可互动素材。** 📄 Airwars与AI Now制作了[一份用虚构情境演示误判链的互动报道](https://ai-killchain.airwars.org)，说明数据不完整、自动化判断出错和人工审核不足如何叠加，最终伤及平民与救援人员。作者明确声明这不是对某次真实事件的重建。报告的核心论点是：看上去精确的系统输出可能掩盖原始信息里的不确定性，时间压力会进一步压缩人工核查空间。做AI安全研究或政策讨论的人，这份互动材料值得留存。

---

### 6. WireGuard开始研究v2协议，现有版本已有量子预共享密钥选项

**WireGuard协议升级进入规划期。** 📄 开发者Jason A. Donenfeld在[邮件列表公开说明了升级思路](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html)，团队已开始研究v2，方向是用协议版本管理密码原语，但尚未公布最终设计或迁移时间表。**现有协议已支持为连接额外配置256位预共享密钥**，前提是双方能安全交换和保管。无法离线预分发时，可考虑额外的后量子密钥协商；这是讨论中的过渡思路，不是现有握手已原生**支持后量子协商的声明**。

---

### 7. Dario Amodei"十年治愈癌症"说法遭Science博主质疑

**AI药研时间表受行业老兵反驳。** 🧪 Derek Lowe在[《Science》In the Pipeline博客](https://www.science.org/content/blog-post/stop-it-just-stop-it)回应了Amodei关于癌症等疾病可能在不到十年内成为过去的说法。Lowe列举了微软**2016年**、时任FDA负责人**2003年**和Fred Hutchinson研究中心2015年三次设定期限后均未兑现的案例。他的核心主张是：比起用时间表争取头条或投资人注意，做研究本身更值得。这篇短文针对的是公开许诺日期的做法，没有评测AI药物研发工具本身。

---

### 8. GPT Astra Ultra额度：一分钟耗尽五小时限额

**Astra Ultra额度极紧，问题还没跑完就清空。** 📌 一位用户在[V2EX发帖记录了这次体验](https://www.v2ex.com/t/1261888#reply6)，重置前想试用6.2 **Astra** Ultra，约一分钟内耗尽全部5小时额度，问题还没得到回答。该帖子目前只有用户自述，没有官方说明额度计算规则或扣费标准。**有意尝试Astra Ultra的用户，需提前评估单次任务的时间消耗。**

![Astra Ultra额度耗尽截图](https://i.imgur.com/Tncbj4g.png "Astra Ultra额度耗尽截图")

---

### 9. 中国AI投资依赖高风险借贷，大企业实际变类金融机构

**AI企业融资风险警示信号出现。** 📊 [一则即刻帖子引述官方表述](https://m.okjike.com/originalPosts/6b111e775448407e4477a887)：有些国家AI投资高度依赖高风险借贷和影子银行，部分大型AI企业债务融资规模快速扩张，并为中小企业提供融资，实际上变成类金融企业。该说法来自社媒转述，尚无官方文件出处可供直接核验。

![AI投资风险相关截图](https://cdnv2.ruguoapp.com/Fh4SvVkudyNfYEpXZx4fF0DijGx9v3.jpg "AI投资风险相关截图")

---

### 10. 创业者年度复盘：AI付费留存率远超互联网产品

**AI产品付费留存率达96%。** 📄 一份Telegram频道[发布的两周年创业复盘](https://t.me/aigc1024/27770)提到，AI产品综合留存率虽不如互联网"killing time"产品，但付费用户留存率可以达到**96%**，**高于42%**的及格线。文章将"信任"列为今年AI Native产品最重要的出发点，以Instinct等公司为例说明充满"人味儿"的产品能获得深度用户信任。这组数字来自文章作者自述，没有给出数据来源或样本范围。

---

## **⌘ 开源 TOP 项目**

### elementalsouls/Claude-BugHunter：漏洞挖掘技能包

**漏洞挖掘技能包🔒今日日榜大涨。** [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter)是一套专为漏洞挖掘和外部红队工作设计的Claude Code技能包，包含85项技能、16个斜杠命令和681个来自已披露报告的漏洞模式，覆盖24个核心漏洞类别，同时提供企业身份与基础设施攻击矩阵。今日新增1422星，总星数已达34462。**适合有合法授权的安全研究员和红队工程师**在Claude Code工作流中直接调用，使用前需确认目标在授权测试范围内。

---

### obra/superpowers：AI智能体开发方法论框架

**智能体开发框架今日新增904星。** 💻 [obra/superpowers](https://github.com/obra/superpowers)是一个以Shell脚本为主的智能体技能框架，同时提供配套的软件开发方法论，帮助开发者组织和扩展AI智能体的能力。总星数已累计332257，今日增长反映社区对可落地智能体工程方法的持续关注。适合正在构建或整理自己智能体工作流的开发者参考。

---

### cursor/plugins：Cursor官方插件规范与官方插件

**Cursor插件规范今日上日榜。** 💻 [cursor/plugins](https://github.com/cursor/plugins)由Cursor官方发布，以TypeScript编写，包含插件开发规范和官方插件实现。今日新增290星，总星数21373。**适合希望扩展Cursor编辑器功能或开发自定义插件的开发者**，可直接参考官方规范进行适配开发。

---
## **◉ 社媒精选**

### 字幕翻译工具集体踩坑同一个问题

**时间轴错位是字幕翻译的共性顽疾。** 📝 向阳乔木用Fable 5.2[做了40多分钟的字幕翻译工具调研](https://x.com/vista8/status/2128152131916255572)，覆盖VideoCaptioner、VideoLingo等多个开源工具。调研发现所有工具都在用LLM重新断句再把时间戳套回去，好处是翻译质量不错，但时间轴错位、重叠、串行的问题目前没有完美解法。**VideoCaptioner用相似度0.5模糊匹配容错更高，但匹配失败时会用上一条填充；VideoLingo精确子串匹配，失败则直接报错。** 正在开发字幕或播客工具的开发者，这份调研结果可以直接拿来对比选型。

---

### 美国议员反驳芯片禁令逻辑：管控的是你，不是中国

**芯片出口管制的真实目标引发争议。** 📄 宝玉转述了[一段12月2日的国会山采访视频](https://x.com/dotey/status/2128593615995953430)，肯塔基州共和党众议员Thomas Massie接受提问时说，芯片管控的真正问题不在中国，而在于政府一旦有权决定谁能买芯片，以后就会想办法让普通人只能在官方服务器上用AI。他还提到，部分芯片在百思买就能买到，中国自己也能造；"你没法禁止数学"，而目前最好的开源模型就来自中国。**这是个人议员立场，不代表美国政府或两党共识**，但对理解当前AI芯片政策讨论的分歧有参考价值。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2128593152344780800/vid/avc1/1920x1080/WlcnL__WngWE5up4.mp4?tag=29"></video>

---
## **◎ 行业变化与个人影响**

### 量子位：顶级黑客承认AI能力已超过自己

**安全圈对AI能力的判断出现转折信号。** 🧪 量子位[报道了这一观点变化](https://www.qbitai.com/2026/12/514845.html)，标题引述的"顶级黑客认输"指向安全领域从业者开始承认AI在某些攻防任务上的能力已超过人类专家。结合本期MopMonk-DS-1.0在ExploitGym榜单的实测成绩，这一判断有了可参照的基准数字。**对网络安全从业者来说，工具选型和技能储备的优先级可能需要重新排序。**

---

## **😄 AI趣闻**

### 改行之前，他先用 AI 修好了二十年前的法语词典

做了**17年**网页外包的老哥，眼看客户用低价 AI 方案自己搞定建站，开始认真考虑关张🔍。可真轮到自己上手，他用 **Claude Code** 把日法词典做成 macOS 原生词典只花几天，带时间轴的字幕几小时跑完，全程还得**逐行核对**，活成了连续的代码审查，见[用AI修词典做字幕的记录](https://marcarea.com/weblog/2026/11/04/ai-and-me)。抢他生意的是AI，替他干活的也是AI，只是后者得他盯着才肯动。

## **❓ 相关问题**

**MiniMax-M4在Agent Arena指数排名第一，普通开发者如何用上它？**

MiniMax-M4目前调用价格为$0.35，是本次测评中开源模型里成本最低的选项之一，[Arena.ai指数更新](https://www.bestblogs.dev/en/status/2128512601227452723?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_in)的数据显示其在Agent任务和WebDev代码场景都排在开源模型首位。具体套餐价格、额度和可用状态以官网实时页面为准，购买前建议确认。