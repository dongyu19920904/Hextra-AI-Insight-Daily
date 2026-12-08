---
linkTitle: AI Daily
title: 爱窝啦 AI 日报 2026/12/8
breadcrumbs: false
next: /2026-12/2026-12-08
description: "MiniMax KV Cache成本从220美元降至1.25美元，安thon开源560B模型并刷新编程基准。 推理成本、开源权重、形式化证明同日出现进展，硬件门槛和研究验证成本都在下压。 今天先看MFlashKV适配进度和magnitude推理引擎，显存受限的本地部署需求最直接。"
cascade:
  type: docs
---

## **今日摘要**

```
MiniMax KV Cache成本从220美元降至1.25美元，安thon开源560B模型并刷新编程基准。
推理成本、开源权重、形式化证明同日出现进展，硬件门槛和研究验证成本都在下压。
今天先看MFlashKV适配进度和magnitude推理引擎，显存受限的本地部署需求最直接。
```

## **🔥 今日焦点 TOP 10**

### 1. MiniMax 开源方案将 KV Cache 成本降至百分之一

**成本骤降 99.4%。** MiniMax 发布的 [MFlashKV 技术报告](https://mp.weixin.qq.com/s/CZPsL-NxZDkKAEw8kMEw)显示，将 KV Cache 从 HBM 显存迁移至国产 SSD，每 GB 预估成本从 **220 美元**降至约 **1.25 美元**。中位推理延迟保持在 14.2 ms，与纯 HBM 方案持平🔋。已适配华为昇腾 950DT，自建推理集群的开发者可以今天关注适配进度。

---

### 2. 腾讯混元公开 HYM140 完整证明轨迹

**416 次运行记录全部公开。** 📐 腾讯[混元数学研究页](https://hy.tencent.ai/research/hymath?langVersion=en)披露，开放权重模型 Hy4 在 HYM140 题集上独立解出 **52 道题**，配合 HyProver 再解出 13 道。每道保留 **8 次**运行，成功与失败的尝试一并公开。做数学 AI 研究的团队可以拿这批轨迹对比自己模型的推理路径。

---

### 3. 安 thon 开源 560B 多模态 MoE 模型

**激活参数仅 25B。** 📦 安 thon 发布的 [Ling-3.2-flash 开源权重](https://www.bestblogs.dev/en/status/2130029581440798847)支持文本、图像和视频输入，上下文窗口达 1M。按 Artificial Analysis Intelligence Index v5.0.2，该模型得分 **33**，位列第三。与前版相比，DeepSWE 编程基准从 **59.7%** 升至 72.1%，有意本地部署大模型的研究者值得试跑。

---

### 4. GPT-6.3 灰测信号涌现，官方尚无公告

**灰测路由已被用户触发。** 📌 据 [36氪整理](https://www.36kr.com/p/4101852503737600)，部分用户选中 GPT-6.2 Astra 时被路由至疑似新模型，圈内称其为"**GPT-6.3** Astra"，另有面向普通用户的 **GPT-6.3 Sol** 传言。OpenAI 联创 Greg Brockman 在 X 发出四个词：taste、vision、agency、judgement，未作进一步说明。目前均为用户和媒体转述，OpenAI 尚无官方公告。

![GPT-6.3 灰测讨论截图](https://img.36krcdn.com/hsossms/20261207/v2_e91bb5da29d7481abe60cc691644cb58@000000_oswg409334oswg1080oswg873_img_000?x-oss-process=image/format,jpg/interlace,1 "GPT-6.3 灰测讨论截图")

---

### 5. NVIDIA 与大连理工联合推出实时布料模拟模型 NeDO

**普通显卡训练 98 分钟即可。** Gorden Sun 在推文中介绍，[NeDO 无需预先准备仿真数据](https://x.com/Gorden_Sun/status/2129953640849019043)，能处理多层穿搭、机器人叠衣和玻璃破碎等复杂场景🎮。开发者切换新服装**无需重训**，直接复用已训练权重。做游戏或 3D 动画的独立开发者可以去 GitHub 仓库试跑。

<video controls preload="metadata" playsinline style="max-width:100%; height:auto;" src="https://video.twimg.com/amplify_video/2129953562172260352/vid/avc1/1920x1080/pI3Uy3mEz_dZG7oJ.mp4?tag=29"></video>

---

### 6. AI 陪伴应用年底集体重开，创业心态分化

**基模成熟，应用层拐点逼近。** 📄 作者 Patt 在[这篇年底复盘文](https://mp.weixin.qq.com/s/lIkeMdbwW3CsV3p1Nk35CQ)中描述，多家 C 端 AI 陪伴应用历经基础模型不成熟期后，正以新形态重新上线。他的判断是 **2027 年**将是应用收获期。这是个人判断，不代表任何公司的产品**发布或营收数据**。

![AI 陪伴产品集体重开复盘](https://mmbiz.qpic.cn/mmbiz_jpg/KxyiaPBwFQDT9mwa7Q2ydj94O0j1KnLwyTlY1FrwaiajX7spZRujMX5xW0zqmmgcm0PMnu6dud1iaRFrvTJGOOu67uJyPbKmkeOsQKFXzonvH0/0?wx_fmt=jpeg "AI 陪伴产品集体重开复盘")

---

### 7. 微信视频号内测 AI 文章转视频功能

**分镜、脚本、配音自动完成。** AIBase 报道，微信 [11 月更新覆盖 10 项功能](https://www.aibase.com/zh/news/32743)，视频号"文章转视频"内测后可自动生成分镜和素材🎬。腾讯同期算力开支同比增 **225%**。内容创作者可以关注内测资格**开放进度**。

---

### 8. 美商务部长被指干预英伟达芯片出口调查

**部分调查线索已移交 FBI。** 据《新共和》转述，[美商务部长被指干预英伟达芯片出口调查](https://newrepublic.com/post/218584/lutnick-intefered-nvidia-probes-deputies-fbi)引述四位匿名知情人称，原有约 **50—60 项**涉英伟达芯片调查在与英伟达高管多次会面后大幅缩减📄。卢特尼克发言人否认干预说法。这是匿名来源报道，干预行为及其动机尚无司法认定。


![美商务部长被指干预英伟达芯片出口调查 · 原文配图](https://images.newrepublic.com/d41ccae9fea0709fc6212e65283773322e0c3189.jpeg?auto=format&fit=crop&crop=faces&q=65&w=768&ar=3%3A2&ixlib=react-9.11.0 "美商务部长被指干预英伟达芯片出口调查 · 原文配图")

---

### 9. 匿名者提交 450 万行 Lean 代码，剑指奇点消解证明

**编译通过，作者身份暂不公开。** 💻 数学家 Bhatt 和 Kollár 在 [匿名者提交 450 万行 Lean 代码，剑指奇点消解证明](https://www.math.ias.edu/~bhatt/resolutions/index.html)披露，一位匿名投稿者授权分享目标为正特征和混合特征下奇点消解的 **Lean** 形式化代码，共 **450 万行**，并附五份由大语言模型阅读代码后生成的说明 PDF。两位数学家声明 PDF 内容不保证正确。编译通过只是复核第一步，形式化陈述是否准确对应原始数学问题仍待验证。

---

### 10. 研究者借 Claude 解开苏黎世律所窗板密文

**密文指向奥维德《变形记》。** 博主在[这篇破译记录](https://www.dogatekin.com/blog/zurich-cryptogram/)中描述，他与弟弟手工转录律所窗板上的镜像符号，向 **Claude** 请教解题方法后，用模拟退火和四字母组合频率还原出拉丁文🔍。最终指向几何艺术家 Urs Beat Roth 创作的《Jali》系列及**奥维德《变形记》第一卷**。J、K、W 三个字母未出现在窗板，是按排序规律推导补入的。


![研究者借 Claude 解开苏黎世律所窗板密文 · 原文配图](https://www.dogatekin.com/_app/immutable/assets/hoschgasse.DBIrZM4p.png "研究者借 Claude 解开苏黎世律所窗板密文 · 原文配图")

---

## **◎ 行业变化与个人影响**

### Flowith 部署千台 Mac Mini 转售 Claude Code 订阅

**中转模式出现新形态。** 📄 即刻用户 The沐秋 在[这条帖子](https://m.okjike.com/originalPosts/6b16cb546a425a190ca4c5da)中描述，Flowith 自建了约 **1000 台 Mac Mini** 用于 Claude Code 订阅转售，折扣约为五折。这属于社媒观察，Flowith 未发布官方公告，收入、规模和合规状态均未经核实。对独立开发者来说，此类中转模式的稳定性和合规风险值得在选择前自行评估。

![Flowith 部署 Mac Mini 转售截图](https://cdnv2.ruguoapp.com/FoBJjUzazBVQdp3KTWcUBt-6fuu5v3.jpg "Flowith 部署 Mac Mini 转售 Claude Code 订阅")

---
## **⌘ 开源 TOP 项目**

### magnitudedev/magnitude：跨硬件大模型推理引擎

用 Rust 编写的开源推理引擎，[magnitudedev/magnitude 把模型负载分散到 GPU、内存和 SSD 三层](https://github.com/magnitudedev/magnitude)，让大参数模型能在普通 Mac 和 PC 上运行🖥️。支持 Apple Silicon、NVIDIA、AMD、Intel 和纯 CPU，今日新增 **1026 Stars**，累计 11767 Stars。显存不足但想本地跑大参数模型的开发者可以优先试试。

---

### jackwener/OpenCLI：把任意网站变成 CLI 界面

[jackwener/OpenCLI 把任意网站转换为命令行界面](https://github.com/jackwener/OpenCLI)，并允许 AI 智能体直接使用用户已登录的浏览器完成操作🤖。今日新增 **124 Stars**，累计 32193 Stars。对需要让 Agent 操作需要登录态网站的开发者来说，这个工具可以减少手动维护会话状态的工作量。

---
## **◉ 社媒精选**

### MFlashKV 已适配华为昇腾，国产全链路跑通

**KV Cache 成本降了 160 倍。** 📊 歸藏在推文中详细拆解了 MiniMax MFlashKV 的原理：[KV Cache 从 HBM 移至 SSD，推理速度不变](https://x.com/op7418/status/2129974520618561947)，全国产硬件方案可降低 **99.4%** 成本。已适配华为昇腾 950DT 和国产 SSD，意味着国内企业无需依赖进口存储芯片即可部署。

![MFlashKV KV Cache 成本对比](https://pbs.twimg.com/media/HY8wchBagAAjgJe?format=jpg&name=orig "MFlashKV KV Cache 成本对比")

---

### Claude Code 自动起草反馈会消耗用户额度

**功能从 v2.1.238 起默认启用。** 用户 @game00dev 发帖称 Claude Code 未经明确指令就起草了给 Anthropic 的反馈。按 [Anthropic 工具文档关于 SendFeedback 的说明](https://code.claude.com/docs/en/tools-reference#sendfeedback-tool-behavior)，工具在反复失败或任务无法完成时会自动触发起草，报告在用户选择发送前保存本机，可编辑或丢弃🔒。文档未量化单次起草消耗的 token 数量。重度使用 Claude Code 的开发者可以查看工具文档确认是否关闭自动起草。

## **😄 AI趣闻**

### 帮你写投诉信，用的是你的钱

有人用着 **Claude Code**，发现它没被要求就开始**起草反馈报告**，打算发给 Anthropic，烧的还是用户自己的 [token 额度](https://twitter.com/game00dev/status/2129709935953076495)📄。按官方文档，从 v2.1.238 起，工具反复失败或用户指出错误时，它就可能自顾自写起来，报告先存在本机，可编辑可丢弃。客服回信都替你拟好了，就是邮费从你工资里扣。

## **❓ 相关问题**

### Claude 用来接进自己的工具，手上的账号能先试吗？

**先用原账号试一个小任务。** 想知道从哪开始，参考[当天的使用案例](https://m.okjike.com/originalPosts/6b16cb546a425a190ca4c5da)；能否用，要看自己的账号界面。要用 API 接入，可对照[爱窝啦·AI账号店的 Claude/Gemini/Codex 三合一](https://www.aivora.cn/products/claude-gemini-codex-relay-credit-packages)的模型列表；中转不是官网会员。