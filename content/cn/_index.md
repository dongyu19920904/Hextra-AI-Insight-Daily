---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2027/1/2
breadcrumbs: false
next: /2027-01/2027-01-02
description: "ChatGPT隐私设置有两个独立开关，AI探索指南频道提醒都关才算完成，但OpenAI是否遵守目前没有独立验证手段。 蚂蚁开源的LLaDA3.0-Live支持全双工实时语音交互，量子位报道未给出推理硬件要求，接入前需自行测试延迟。 语音和模型两条都值得今天看，优先级看你的场景：要隐私设置就从Cha…"
cascade:
  type: docs
---

## **今日摘要**

```
ChatGPT隐私设置有两个独立开关，AI探索指南频道提醒都关才算完成，但OpenAI是否遵守目前没有独立验证手段。
蚂蚁开源的LLaDA3.0-Live支持全双工实时语音交互，量子位报道未给出推理硬件要求，接入前需自行测试延迟。
语音和模型两条都值得今天看，优先级看你的场景：要隐私设置就从ChatGPT开关入手，要语音能力就先去Hugging Face确认跑得动再说。
```

## **🔥 今日焦点 TOP 10**

### 1. ChatGPT 数据训练的两个开关要分别关

**两个选项互相独立。** AI探索指南频道的[ChatGPT隐私设置说明](https://t.me/aigc1024/29028)提示，"**为所有用户改进模型**"和"**全局隐私控制**"是两个独立开关，关掉一个不影响另一个。📄 进设置后两项都确认切换，才算完成。频道同时注明，OpenAI 是否真正遵守目前没有独立验证手段。

### 2. 蚂蚁开源全双工语音模型 LLaDA3.0-Live

**扩散与自回归双轨并行。🔊** 量子位[报道了 LLaDA3.0-Live 的技术路线](http://mp.weixin.qq.com/s?__biz=MzIzNjc1NzUzMw==&mid=2247975313&idx=1&sn=dfdfc81ef09c1760e8567c1fbbaec036&chksm=e905b4c13d6f959d3a9a6626f6ad6c3da6f26c6e79c90aebc2f4ad5fb995a18ee3d641f14e9b&scene=0&xtrack=1#rd)：扩散模型与自回归模型同时处理语音，**支持全双工实时交互**，已完整开源。定位是针对 ElevenLabs Skydive 同类能力的开源替代。报道未给出推理硬件要求和具体延迟数字，接入前需自行测试。

![蚂蚁 LLaDA3.0-Live 全双工语音模型](https://mmbiz.qpic.cn/mmbiz_jpg/A6fTew8FFGFHfw2Exy9GiacH1ctAFRichgYfkxsPKmz5PouXhgRqUrXqgsPFvGtD1PlgaEvy5rQShhTOLutqNdqay9e51fGqjnpzichCJjiczXQ/640?wxtype=jpeg&wxfrom=0 "蚂蚁 LLaDA3.0-Live 全双工语音模型")

### 3. 一家盈利 AI Infra 公司把推理引擎代码全放出来了

**核心推理引擎完整开源。** 💻 量子位这篇[AI Infra 企业开源推理引擎的报道](https://www.qbitai.com/2027/01/520603.html)披露，该公司用 **16 张卡**单月利润约 **10 万**，此次将核心代码全部公开。多数同类公司会留住调度和优化核心，这家选择全放。报道未说明开源协议类型，商业使用前需自行确认。

### 4. RiverAI 4 人团队 60 天训出 2.66T 参数模型

**4 人、60 天、2300 张 GB300。** 🧪 Gorden Sun 在推文里给出了 [River-1-Base 的训练规模](https://x.com/Gorden_Sun/status/2138847357643215061)：总参数 2.66T，激活参数 **52.8B**，已上传 Hugging Face。他个人评估能力比 Kimi K3.1 Pro 差一些，这是发帖人横向对比，不是第三方评测结果。想验证的可以直接去 Hugging Face 下载跑基准测试。

![River-1-Base 模型评测截图](https://pbs.twimg.com/media/Ha62UzQaoAAYjmk?format=jpg&name=orig "River-1-Base 模型评测截图")

### 5. Mac 语音输入法 Voco 支持中途改口自动覆盖

**说错直接改口，不用重录。🎙️** 向阳乔木在推文里演示了 [Voco 的改口纠错逻辑](https://x.com/vista8/status/2139084602140729603)：按住右 Option 键说话，松手后文字填入输入框。他测试说出"周四下午三点，不对，周五三点"，输入框只保留 **"周五下午三点"**。项目已开源，网站是 **voco**.qiaomu.ai，素材未说明语音识别后端或网络依赖。

### 6. MIT 研究者：不同模型粗粒度概念自然收敛

**猫的类别能对齐，毛色细节对不上。** 📄 BestBlogs.dev 整理了[MIT 研究者：不同模型粗粒度概念自然收敛](https://www.bestblogs.dev/en/video/741f93e33?utm_source=rss&utm_medium=feed&utm_campaign=resources&entry=rss_article_item)：独立训练的视觉和语言模型会在粗粒度概念上达成相似结构，具体细节仍可能不一致。他还提到 **13 个智能体**在独立环境中运行 30 小时后各自发展出不同行为。对齐能做到什么程度，Isola 明确列为**开放问题**。

![MIT 研究者：不同模型粗粒度概念自然收敛 · 原文封面](https://www.bestblogs.dev/en/video/741f93e33/opengraph-image?16af2e0a15545dfe "MIT 研究者：不同模型粗粒度概念自然收敛 · 原文封面")

### 7. 一位开发者自述戒掉频繁调用 AI 后注意力恢复了

**这是一位用户的个人经历。** 💻 他在 [一位开发者自述戒掉频繁调用 AI 后注意力恢复了](https://linux.do/t/topic/3466542)描述了从"**token 上瘾**"到主动克制的过程：之前同时开着 Codex、看剧、玩游戏、刷抖音，无法看完一部电影；克制使用后他说能看完 **54 集电视剧**，并捡起多年未碰的学科。这是单人自述，不是受控实验。帖子没有否定 AI 辅助本身，他写道改变后"也有 AI 的帮助，但不像以前那样了"。

### 8. V2EX 开发者讨论多机远程开发的分工模式

**笔记本只作终端，Agent 跑测试。** 💻 一位用户在 [V2EX 这个帖子](https://www.v2ex.com/t/1269281#reply0)里描述了自己的工作方式：苹果笔记本只作终端，主力开发在一台 Linux 机器上**远程完成**，其余几台 Linux 机器交给 **Agent** 自动运行测试。这是个人自述，帖子未说明使用的具体 Agent 工具或测试框架。想参考这套分工的可以在帖内跟帖问作者。

### 9. Antigravity 新年重置了全用户 Gemini 配额

**Gemini 配额已重置。** 📄 宝玉在推文里转述了 [Antigravity 新年重置了全用户 Gemini 配额](https://x.com/dotey/status/2139141975789977705)：Varun 宣布年初重置 **2026 年**全部用户的 **Gemini 配额**。这是 Antigravity 平台的操作，不是 Google 官方政策变化。Varun 同时预告 2027 年产品更新力度会超过 2026 年，属于创始人个人表态，尚无具体功能细节。

### 10. HN 同题讨论第二轮：AI 替代开发者后转做什么

**11 个月内第二次出现同题。** 💻 这个 [Hacker News 提问帖](https://news.ycombinator.com/item?id=51146328)已收到 **776 条回复**，帖内附了上一轮同题链接，可以直接对比前后回答的变化。这是开发者社区自发讨论，反映社区情绪，不是确定的行业结论。想看前后观点变化的可以两帖对照读。

---

## **⌘ 开源 TOP 项目**

### DavidHDev/react-bits：React 动画组件库

[react-bits 已公开全部组件代码](https://github.com/DavidHDev/react-bits)，是面向 React 和 Next.js 的动画与交互组件集合，描述中明确写了"为 AI 代理而打造"🎬。今日新增 **397** Stars，总 Stars **56696**。适合需要快速搭建有视觉效果页面的前端开发者，以及想让 AI 代理直接调用现成组件的工程师。

![DavidHDev/react-bits：React 动画组件库 · README 展示图](https://raw.githubusercontent.com/DavidHDev/react-bits/main/public/assets/readme/hero-light.webp "DavidHDev/react-bits：React 动画组件库 · README 展示图")

### t8y2/motty：SSH、VNC 与 AI 助手一体化终端

[motty](https://github.com/t8y2/motty) 把 SSH、SFTP、端口转发、VNC/RDP、AI 助手和 MCP 整合进一个窗口，基于 Go 开发，无需 webview，也支持通过 Docker 在浏览器里跑💻。今日新增 **124** Stars，总 Stars **6906**。经常在多台远程机器之间切换、同时又需要调用 AI 助手的开发者可以直接试。

![t8y2/motty：SSH、VNC 与 AI 助手一体化终端 · README 展示图](https://raw.githubusercontent.com/t8y2/motty/main/assets/readme-hero.png "t8y2/motty：SSH、VNC 与 AI 助手一体化终端 · README 展示图")

### unslothai/unsloth：本地微调和运行 LLM 的提速工具

[unsloth](https://github.com/unslothai/unsloth) 支持在本地对 LLM 和扩散模型进行微调与推理，已适配 DeepSeek-V4.1、Qwen4、Gemma 4、FLUX 等主流模型，支持 GGUF 和 MLX 格式💻。今日新增 **200** Stars，总 Stars **86603**。想在消费级显卡上跑微调的开发者可以从仓库 README 找到对应模型的快速开始脚本。


![unslothai/unsloth：本地微调和运行 LLM 的提速工具 · README 展示图](https://unsloth.ai/cgi/asset/unsloth_promo_rounded_DLzDCbBtPDWoZ1K2U7WZx.webp "unslothai/unsloth：本地微调和运行 LLM 的提速工具 · README 展示图")

---
## **◉ 社媒精选**

### 一位用户预判 2027 年 AI 红利加速流向管道商

WinshareTom 在[即刻这条帖子](https://m.okjike.com/originalPosts/6b36f8aec29b97a463b9f469)里把 2027 年分成三段：早期薄壳应用和数据标注沦为"算力佃农"，中期普通人只能做摩擦套利，后期是**管道商和验收标准制定者**在耦合层崛起📄。这是个人判断，没有数据支撑，也没有说明具体时间点或哪类工具属于"管道商"，结论部分属于推论。

---

## **😄 AI趣闻**

### 一家 AI 公司承诺"让你第一个知道"

Anthropic 工程负责人 Rahul Patil [发文承认连续披露了两起隐私事故](https://x.com/AnthropicAI/status/2138823724597948788)，问题本身倒在其次——他在道歉信里专门提了一句：你们大概在别的地方已经先看到了🧩。一家做"最可信赖 AI"的公司，靠用户自己刷到消息才算通知到位。**Anthropic** 随后宣布将发布隐私原则，承诺**"从小处做起"**。

## **❓ 相关问题**

### ChatGPT 这项更新，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://t.me/aigc1024/29028)；能否用，要看自己的账号界面。想继续用原账号，等会员到期再看[爱窝啦·AI账号店的 ChatGPT Pro 200刀档 充值续费（月卡）](https://www.aivora.cn/products/chatgpt-pro-20x-renewal-monthly)。