---
layout: default
title: "Horizon Summary: 2026-12-30 (ZH)"
date: 2026-12-30
lang: zh
---

{% raw %}
> 从 47 条内容中筛选出 25 条重要资讯。

---

**科技新闻**
1. [glibc 26 年漏洞允许无密码获取 root 权限](#item-tech-news-1) ⭐️ 8.0/10
2. [ConfusedTCP：Linux 默认配置下的远程内核内存破坏漏洞](#item-tech-news-2) ⭐️ 8.0/10
3. [谷歌 Gemini 端侧离线对话测试，Gemma 4 可下载](#item-tech-news-3) ⭐️ 8.0/10
4. [Telegram 开源 TinyASR 多语言 INT4 语音识别模型](#item-tech-news-4) ⭐️ 8.0/10
5. [英伟达客户考虑谷歌和 AMD 芯片，谷歌 2027 年产量预计与英伟达持平](#item-tech-news-5) ⭐️ 8.0/10
6. [字节跳动发布 SeedWorld 世界模型，5 项基准成绩居首](#item-tech-news-6) ⭐️ 8.0/10
7. [Agent‑Sprite‑Forge：AI 驱动的 2D 游戏资产与浏览器游戏生成工具](#item-tech-news-7) ⭐️ 7.0/10
8. [Horizon：开源 Python AI 新闻聚合工具](#item-tech-news-8) ⭐️ 7.0/10
9. [Raea：基于 Rust/Bevy 与 React 的 AI 渲染引擎](#item-tech-news-9) ⭐️ 7.0/10
10. [infiniflow/ragflow：Go 语言 RAG 引擎](#item-tech-news-10) ⭐️ 7.0/10
11. [Agent-Reach：免费多平台网络浏览 CLI](#item-tech-news-11) ⭐️ 7.0/10
12. [从零构建小型语言模型：Botchen 10M 参数模型演示](#item-tech-news-12) ⭐️ 7.0/10
13. [微信 Windows 客户端 wcprobe.dll 触发 113 项设备检查](#item-tech-news-13) ⭐️ 7.0/10
14. [BitterSecurity/Decepticon：Python 自动化红队工具](#item-tech-news-14) ⭐️ 6.0/10
15. [Rust 开源微信客户端 Agent-WeChat 发布](#item-tech-news-15) ⭐️ 6.0/10
16. [impeccable: Rust 库用于 AI 编码代理的设计词汇和审计工具](#item-tech-news-16) ⭐️ 6.0/10
17. [DeepSeek Web/API 性能下降](#item-tech-news-17) ⭐️ 6.0/10
18. [腾讯“小元”AI 助手上架，仍需邀请码](#item-tech-news-18) ⭐️ 6.0/10
19. [微软 CEO 质疑 AI 是否真正改善普通人生活](#item-tech-news-19) ⭐️ 6.0/10
20. [NHTSA 扩大特斯拉门把手调查至 370 万辆](#item-tech-news-20) ⭐️ 6.0/10
21. [索尼 PlayStation 隐私政策：数据用于 AI 训练](#item-tech-news-21) ⭐️ 6.0/10
22. [OpenAI Codex 额度重置已启动](#item-tech-news-22) ⭐️ 6.0/10

**科技博客**
1. [vLLM-Omni 在 Cloud TPU 上的推理加速](#item-tech-blog-1) ⭐️ 7.0/10

**财经新闻**
1. [2027 年国家补贴政策公布](#item-finance-news-1) ⭐️ 7.0/10
2. [六部门印发城市基础设施建设“十五五”规划](#item-finance-news-2) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [glibc 26 年漏洞允许无密码获取 root 权限](https://wakefield.co/research/glibc-local-privilege-escalation) ⭐️ 8.0/10

2026 年 12 月披露的 CVE‑2026‑136270 是一个自 2020 年引入的 glibc 本地提权缺陷，利用特制的环境变量和 UTF‑7 编码绕过字符串长度检查，使普通用户无需提供密码即可获得 root 权限。该漏洞影响所有使用受影响 glibc 版本的 Linux 发行版，已向 glibc 项目提交补丁。

hackernews · MrFinch · 12月29日 20:01 · [社区讨论](https://news.ycombinator.com/item?id=51109070)

**「背景」** glibc 作为 Linux 系统的 C 标准库，负责环境变量解析和字符集转换。此次漏洞源于 glibc 对 UTF‑7 编码字符集的处理错误以及对以 NUL 分隔的字符串长度计算的缺陷，攻击者可通过构造包含特殊字符的环境变量绕过安全检查。相关研究指出该缺陷自 2020 年的代码更改起即存在，并已在多个主流发行版（如 Debian、Ubuntu、RHEL、Fedora、Amazon Linux、Arch）中复现。

**「影响」** 仍运行未打补丁的 glibc 版本的服务器和工作站在本地可被攻击者直接提升为 root，导致完整系统被完全控制。系统管理员应尽快将 glibc 更新到包含修复的版本或应用发行版提供的安全更新，以消除该风险。

**「社区讨论」** 评论者 BoppreH 指出漏洞利用了大量不必要的字符串操作，包括对特权环境变量名的黑名单遗漏以及 UTF‑7 编码导致的长度误判；而 tux1968 反馈未能获取 exploit.py 进行测试，显示实际利用仍需进一步验证。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://sh3llc0d3.com/blog/zero-to-root-on-the-edge-breaking-down-cisco-secure-fmcs-cvss-100-web-auth-bypass/">CVE- 2026 -20079: Zero to Root on the Edge: Breaking | Sh3llc0d3</a></li>
<li><a href="https://debbugs.gnu.org/db/ix/summary.html">GNU bug report logs - summary index</a></li>
<li><a href="https://wakefield.co/research/glibc-local-privilege-escalation">glibc local root bug, CVE-2026-136270 · Wakefield</a></li>

</ul>
</details>

**标签**: `#security`, `#glibc`, `#privilege escalation`, `#Linux`, `#open source`

---

<a id="item-tech-news-2"></a>
### [ConfusedTCP：Linux 默认配置下的远程内核内存破坏漏洞](https://www.openwall.com/lists/oss-security/2026/12/29/9) ⭐️ 8.0/10

安全研究员报告了名为 ConfusedTCP 的 Linux 内核远程内存破坏漏洞（CVE‑2026‑157840），该缺陷在默认内核配置下即可被利用，攻击者可通过特制的网络报文触发内核指针错误，导致内核崩溃，甚至可能获得远程代码执行权限。漏洞自 Linux 3.6（2012‑09‑30）起存在，影响所有未做额外防护的发行版。

hackernews · agusnicco · 12月29日 20:17 · [社区讨论](https://news.ycombinator.com/item?id=51109304)

**「背景」** ConfusedTCP 利用的是内核在处理特定 TCP 报文时错误地跟随指针到每 CPU 的统计计数器并递增，进而破坏内核内存。该缺陷最早在 Linux 3.6 中出现，随后在默认配置中一直未被修复。

**「影响」** 受影响的系统在遭受精心构造的网络流量后可能出现内核 panic，最坏情况下攻击者能够在受害机器上执行任意代码。管理员应尽快升级到已修补的内核版本或在内核配置中禁用相关 TCP 选项。

**「社区讨论」** 用户 jwilk 提供了一个基于 iptables 的临时防御规则，可在内核补丁发布前阻断利用该漏洞的报文：

sudo iptables -I INPUT \! -i lo -p icmp --icmp-type destination-unreachable -m u32 --u32 "0&gt;&gt;22&amp;0x3C@20=0x7f000006" -j DROP

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.openwall.com/lists/oss-security/2026/12/29/9">oss-security - CVE-2026-157840 &quot; ConfusedTCP &quot;: Linux remote ...</a></li>

</ul>
</details>

**标签**: `#linux`, `#kernel-security`, `#networking`, `#vulnerability`

---

<a id="item-tech-news-3"></a>
### [谷歌 Gemini 端侧离线对话测试，Gemma 4 可下载](https://www.androidauthority.com/google-gemini-offline-chat-apk-teardown-3750608/) ⭐️ 8.0/10

谷歌正在测试 Gemini 的端侧离线对话功能，用户可下载约 2.6 GB 的 Gemma 4 模型，在同一对话中切换云端与端侧模型。该功能目前仅处于测试阶段，尚未公布上线时间，且无法实际测试离线回复效果。

telegram · zaihuapd · 12月29日 15:26

**「背景」** Gemma 4 是 Google DeepMind 开发的可在边缘设备上完全离线运行的多模态模型，支持实时音频和视觉处理，适用于手机、Raspberry Pi 和 Jetson Nano 等设备。Android Authority 的 APK 拆解显示，Gemma 4 已被列为可下载模型，下载包约 2.6 GB，并包含后台下载、校验和失败重试机制。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.androidauthority.com/google-gemini-offline-chat-apk-teardown-3750608/">Google could bring offline chats to Gemini on Android</a></li>
<li><a href="https://deepmind.google/models/gemma/gemma-4/">Gemma 4 — Google DeepMind</a></li>

</ul>
</details>

**标签**: `#Google Gemini`, `#On‑device AI`, `#Large Language Models`, `#Machine Learning`

---

<a id="item-tech-news-4"></a>
### [Telegram 开源 TinyASR 多语言 INT4 语音识别模型](https://github.com/dkaraush/tinyasr) ⭐️ 8.0/10

Telegram 在 GitHub 与 Hugging Face 上发布了 TinyASR，一个 INT4 量化的 Zipformer 语音识别模型，支持 75 种语言。单个模型压缩后约 30–38 MiB，能够在手机、电脑和浏览器（WebAssembly）上离线运行，且对所有人免费开放。

telegram · zaihuapd · 12月29日 16:11

**「背景」** Zipformer 是一种高效的流式语音识别架构，结合 4 位整数（INT4）量化可大幅降低模型体积和内存占用。TinyASR 将该技术实现为约 30–38 MiB 的压缩模型，并提供 C API 与语言识别子模型 tinylid，以支持边缘设备的实时转写。

**「影响」** 开发者现在可以在资源受限的设备上直接集成高质量的多语言语音转文字功能，无需依赖云服务或大型模型，从而降低成本并提升隐私保护。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://huggingface.co/TelegramMessenger/TinyASR">TelegramMessenger/ TinyASR · Hugging Face</a></li>
<li><a href="https://github.com/dkaraush/tinyasr">GitHub - dkaraush/ tinyasr : Lightweight speech recognition library and...</a></li>
<li><a href="https://www.youtube.com/watch?v=KLEEifMZcHw">Telegram Just Open-Sourced a Speech AI in Pure Rust - YouTube</a></li>

</ul>
</details>

**标签**: `#speech-recognition`, `#open-source`, `#multilingual`, `#edge-AI`

---

<a id="item-tech-news-5"></a>
### [英伟达客户考虑谷歌和 AMD 芯片，谷歌 2027 年产量预计与英伟达持平](https://www.reuters.com/world/nvidias-grip-ai-market-loosens-huangs-troubles-persist-2026-12-29/) ⭐️ 8.0/10

随着对英伟达 AI 芯片的需求仍然旺盛，部分客户开始讨论转向谷歌自研的 TPU 以及 AMD 的芯片。谷歌预计其 2027 年在代工厂的 TPU 产量将大致与英伟达持平，Meta 已同意租用该产能的大部分。英伟达仍称供不应求，并预期下一财年收入增长约 75%。与此同时，微软商业业务 CEO 表示将继续自研芯片，以避免依赖单一供应商。

telegram · zaihuapd · 12月30日 02:09

**「背景」** TPU 是谷歌为加速机器学习工作负载而设计的专用处理器，近年来谷歌通过与黑石合资的 Crux AI 加速产能建设。根据路透社报道，谷歌预计 2027 年的 TPU 产量将与英伟达的 AI GPU 产量相当（tool-1-1），而 Meta 正与 Crux AI 洽谈租用约 375 兆瓦的 2027 年 TPU 容量（tool-2-1）。英伟达长期凭借其 GPU 在 AI 训练和推理市场占据主导地位，但近期云服务商开始探索自研或第三方芯片以降低供应链风险。

**「影响」** 如果谷歌和 AMD 的芯片在云平台获得更大份额，英伟达的议价能力可能受到削弱，但公司仍预计因供不应求而实现显著的收入增长，短期财务冲击有限。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.trendforce.com/news/2026/12/30/news-google-closes-in-on-nvidia-with-2027-tpu-production-reportedly-to-match-the-chip-giants-ai-gpu-volumes/">[News] Google Closes In on NVIDIA, with 2027 TPU Production ...</a></li>
<li><a href="https://www.techtimes.com/articles/332116/20261203/google-tpu-lease-meta-nears-deal-75-blackstone-backed-crux-ai-capacity-not-yet-online.htm">Google TPU Lease: Meta Nears Deal for 75% of Blackstone ...</a></li>

</ul>
</details>

**标签**: `#AI hardware`, `#GPU competition`, `#Cloud AI`, `#Semiconductor industry`

---

<a id="item-tech-news-6"></a>
### [字节跳动发布 SeedWorld 世界模型，5 项基准成绩居首](https://mp.weixin.qq.com/s/VaHAb42hmulKEKkz_8ZdrQ) ⭐️ 8.0/10

字节跳动 Seed 团队于 12 月 29 日推出 SeedWorld 1.0 Preview，声称在物理预测、音视频物理、相机控制、交互导航和长时程仿真五项公开基准上均取得最高分，其中物理预测得分 61.00，领先第二名 55.10。该模型支持通过文字或图片提示实时生成并交互式控制虚拟世界，用户可使用键鼠、文字指令或拖拽来操控视角、物体运动和事件，并同步生成音频。预览版仅向受邀企业开放，其他用户可申请候补。

telegram · zaihuapd · 12月30日 03:04

**「背景」** 世界模型是一类能够预测环境物理演化并生成多模态内容的 AI 系统，近年来被用于机器人仿真和虚拟交互。SeedWorld 的技术稿列出其在五个评测维度上实现了 SOTA（工具 2‑1、2‑2），但目前未公开模型权重或推理代码，普通 GPU（16‑96 GB）无法本地运行。

**「影响」** 企业若获邀使用 SeedWorld，可在真实机器人任务中进行虚拟训练，潜在提升实机成功率；但因仅限企业预览，普通开发者和研究者暂时无法直接使用该模型。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://aifrontierdb.com/models/seedworld/">ByteDance SeedWorld 1.0: Weights, 720p 24fps &amp; API</a></li>
<li><a href="https://xiaohu.ai/en/article/seedworld/">ByteDance Seed releases SeedWorld: #1 across five benchmarks ...</a></li>

</ul>
</details>

**标签**: `#world-models`, `#simulation`, `#robotics`, `#AI`

---

<a id="item-tech-news-7"></a>
### [Agent‑Sprite‑Forge：AI 驱动的 2D 游戏资产与浏览器游戏生成工具](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

Agent‑Sprite‑Forge 是一个基于 Python 的开源项目，使用 AI 将文字请求转化为 2D 游戏角色、动作、地图，甚至可直接在浏览器中运行的完整游戏。该仓库在 GitHub 上每日趋势榜单中获得 13,347 星，显示出开发者对 AI 生成游戏内容的强烈兴趣。

github · 0x0funky · 12月30日 03:27

**「背景」** 在过去，生成 2D 游戏素材的工具多为手工绘制或基于规则的批量渲染，近期出现了多款 AI 驱动的精灵生成服务，如 SpritePixel（可通过文本提示生成统一风格角色）和 AnimGen AI（从单张图像生成动画帧），以及开源项目 sprite‑gen 提供的流水线式资产生成流程。这些技术为 Agent‑Sprite‑Forge 的 AI‑pipeline 提供了概念和实现参考。

**「影响」** 根据 2026 年 MDPI 的研究报告，AI 生成工具已显著提升游戏开发的生产力，能够在数分钟内完成传统上需要数小时的素材制作，帮助小团队快速原型化并降低美术成本。Agent‑Sprite‑Forge 的完整游戏生成能力进一步缩短了从概念到可玩原型的周期。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://spritepixel.com/">AI Sprite Generator for 2 D Game Assets | SpritePixel</a></li>
<li><a href="https://github.com/aldegad/sprite-gen">GitHub - aldegad/ sprite -gen: Generate clean 2 D game sprites ...</a></li>
<li><a href="https://animgen.com/">AI Sprite Generator for 2 D Game Animation | AnimGen AI</a></li>
<li><a href="https://www.mdpi.com/2073-431X/15/10/693">The Impact of AI on Game Development: A Scoping Review of ...</a></li>

</ul>
</details>

**标签**: `#AI-generated art`, `#Game development`, `#Python`, `#Generative AI`

---

<a id="item-tech-news-8"></a>
### [Horizon：开源 Python AI 新闻聚合工具](https://github.com/Thysrael/Horizon) ⭐️ 7.0/10

Horizon 是一个用 Python 编写的开源工具，专注于为用户提供个性化的 AI 领域新闻聚合服务。该项目在 GitHub 上每日趋势榜单中位列前茅，累计获得约 23,955 颗星，今日新增 1,197 颗星，显示出社区的高度关注。它通过 AI 技术过滤噪声，提升新闻信号的相关性，适用于希望快速获取 AI 行业动态的个人和开发者。

github · Thysrael · 12月30日 03:27

**「背景」** 随着 AI 技术的快速发展，相关资讯数量激增，传统新闻阅读方式难以高效筛选出有价值的信息。AI 驱动的新闻聚合工具应运而生，旨在利用机器学习模型对海量内容进行筛选和排序，帮助用户聚焦关键动态。

**「影响」** 使用 Horizon 的开发者可以将其集成到个人工作流或团队内部，以自动获取并整理最新的 AI 研究和行业新闻，从而节省手动搜索的时间并保持信息的时效性。

**标签**: `#AI`, `#News Aggregation`, `#Python`, `#Open Source`

---

<a id="item-tech-news-9"></a>
### [Raea：基于 Rust/Bevy 与 React 的 AI 渲染引擎](https://github.com/shinyobjectz/raea) ⭐️ 7.0/10

Raea 是在 GitHub 上新发布的开源项目，提供一个 AI 驱动的渲染引擎，开发者只需通过文字提示即可生成视频、动态图形、3D 场景和游戏。它使用 React 与 TypeScript 构建前端界面，后端则基于 Rust 的 Bevy 引擎，在 macOS、Linux 和 Windows 上直接利用本地 GPU 渲染。

github · shinyobjectz · 12月30日 03:27

**「背景」** 近年来，AI 视频生成模型如 Runway 于 2023 年发布的 Gen‑1（可将图像或文本风格应用于源视频）和 Stable Video Diffusion（2023 年推出的将图片转为短视频的模型）已让生成式视频技术进入公众视野。与此同时，Rust 社区的 Bevy 引擎提供了数据驱动的 ECS 架构，支持跨平台的 2D/3D 渲染。Raea 将这些技术结合，使开发者能够在本地 GPU 上使用 AI 生成的内容。

**「影响」** 开发者可以在本地机器上离线生成高质量的 AI 视频和 3D 内容，降低对云服务的依赖并减少相关成本。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Runway_%28company%29">Runway (company) - Wikipedia</a></li>
<li><a href="https://bevy.org/">A refreshingly simple data-driven game engine built in Rust .</a></li>
<li><a href="https://fliki.ai/blog/stable-video-diffusion">How to use Stable Video Diffusion - Fliki</a></li>

</ul>
</details>

**标签**: `#AI-generated content`, `#Rendering engine`, `#Rust`, `#React`, `#TypeScript`

---

<a id="item-tech-news-10"></a>
### [infiniflow/ragflow：Go 语言 RAG 引擎](https://github.com/infiniflow/ragflow) ⭐️ 7.0/10

infiniflow 发布了 RAGFlow，一个用 Go 编写的 Retrieval‑Augmented Generation 引擎，支持向量搜索、BM25 和自定义评分，并可与代理功能集成。该项目已获得 96,768 星，日增 280 星，表明社区对 Go 生态中 RAG 解决方案的强烈兴趣。

github · infiniflow · 12月30日 03:27

**「背景」** Retrieval‑Augmented Generation（RAG）是将检索与生成结合的技术，常用于提升大型语言模型的上下文相关性。Go 语言因其并发性能和部署便利性，近年来被用于构建 AI 基础设施。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/infiniflow/ragflow">GitHub - infiniflow/ragflow: RAGFlow is an agent-native ...</a></li>

</ul>
</details>

**标签**: `#RAG`, `#Go`, `#OpenSource`, `#AIInfrastructure`

---

<a id="item-tech-news-11"></a>
### [Agent-Reach：免费多平台网络浏览 CLI](https://github.com/Panniantong/Agent-Reach) ⭐️ 7.0/10

Agent‑Reach 是一个 Python CLI，允许 AI 代理免费读取和搜索 Twitter、Reddit、YouTube、GitHub、Bilibili、XiaoHongShu 等平台，零 API 费用。它为开发者提供了无需付费即可让代理访问整个互联网的方式。

github · Panniantong · 12月30日 03:27

**「背景」** 此前，AI 代理要访问这些平台通常需要使用各自的付费 API 或自行爬虫，成本高且受限。Agent‑Reach 通过统一 CLI 接口，消除了这些成本。

**「影响」** 开发者可以直接将 Agent‑Reach 集成到自己的代理框架中，立即获得多平台网络访问能力，而不必为每个平台单独支付 API 费用。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/Panniantong/Agent-Reach">GitHub - Panniantong/Agent-Reach: Give your AI agent eyes to ...</a></li>
<li><a href="https://github.com/Panniantong/Agent-Reach/tree/main/agent_reach">Agent-Reach/agent_reach at main · Panniantong/Agent ... - GitHub</a></li>
<li><a href="https://github.com/Panniantong/Agent-Reach/blob/main/docs/README_en.md">Agent-Reach/docs/README_en.md at main · Panniantong ... - GitHub</a></li>

</ul>
</details>

**标签**: `#AI agents`, `#Web data retrieval`, `#Python CLI`, `#Machine learning tools`

---

<a id="item-tech-news-12"></a>
### [从零构建小型语言模型：Botchen 10M 参数模型演示](https://media.ccc.de/v/40c3-3594-small-quirky-needy-building-language-models-from-scratch) ⭐️ 7.0/10

Aurelie Herbelot 在第 40 届 Chaos Communication Conference 上展示了一个 38 分钟的演讲，演示了如何使用 Flask 应用程序训练一个 10 M 参数的开源语言模型 Botchen。该模型通过对话式数据训练，使用约 3 × 10⁵ 词语，并被调优为关注小动物和环境保护。演讲还指出小型模型在表达否定、量化、泛化等语言特征时的缺陷。

hackernews · freelaptops · 12月29日 16:30 · [社区讨论](https://news.ycombinator.com/item?id=51106023)

**「背景」** 此前的研究已探索使用有限资源训练极小规模 LLM 的可行性，Herbelot 的演示进一步展示了在消费级硬件上实现 10 M 参数模型的实际方法。

**「影响」** 该演示表明，拥有 8 GB VRAM 的开发者可以在相对低成本的硬件上尝试构建和训练小型 LLM，从而降低 AI 研究的门槛。

**「社区讨论」** 一位评论者指出演讲中提到的语言缺失（如否定、量化、泛化等）值得进一步探讨，并询问这些缺失的定义和成因。

**标签**: `#language-models`, `#small‑scale‑training`, `#open‑source‑tools`, `#AI‑ethics`

---

<a id="item-tech-news-13"></a>
### [微信 Windows 客户端 wcprobe.dll 触发 113 项设备检查](https://x.com/sanyueqi879/status/2137759185391739310) ⭐️ 7.0/10

微信 Windows 客户端内嵌的设备检查模块 wcprobe.dll 被曝在多种交互与后台节点中执行 113 项检查，涵盖本机进程、命令行参数、网络信息、硬件序列号、键鼠输入特征、远程桌面、虚拟机、调试器等多维度。

telegram · zaihuapd · 12月29日 09:06

**「背景」** wcprobe.dll 是微信 Windows 端用于设备状态检测的 DLL，负责在用户登录、发消息、截图等操作时收集系统与网络信息。

**「影响」** 该发现引发对微信 Windows 端隐私与合规性的担忧，开发者与系统管理员需关注潜在的敏感数据收集与传输，并等待官方进一步说明与验证。

**标签**: `#privacy`, `#Windows`, `#telemetry`, `#security`

---

<a id="item-tech-news-14"></a>
### [BitterSecurity/Decepticon：Python 自动化红队工具](https://github.com/BitterSecurity/Decepticon) ⭐️ 6.0/10

Decepticon 是一个用 Python 编写的自主红队攻击代理，已在 GitHub 上获得 30,615 颗星，今日新增 2,508 颗星，显示出显著的关注度。该工具旨在自动化渗透测试任务，支持红队演练。它已被标记为“自动化”与“AI”相关技术，但目前尚未公开任何突破性功能。

github · BitterSecurity · 12月30日 03:27

**「背景」** 红队演练通常依赖手工或脚本化工具来模拟攻击，自动化代理可减少人工操作并提升测试效率。

**标签**: `#security`, `#red-team`, `#automation`, `#python`

---

<a id="item-tech-news-15"></a>
### [Rust 开源微信客户端 Agent-WeChat 发布](https://github.com/thisnick/agent-wechat) ⭐️ 6.0/10

2026-12-30，GitHub 仓库 thisnick/agent-wechat 被列为热门项目，提供基于 Rust 的开源微信客户端，支持桌面 UI、命令行和 HTTP API 接口，可用于自动化和 AI 代理集成。该仓库已获得 5,299 颗星，其中 1,877 颗星来自当天。

github · thisnick · 12月30日 03:27

**「背景」** Agent-WeChat 是一个可通过桌面 UI、CLI/HTTP API 或 OpenClaw 操作的微信客户端和自动化平台，所有功能共享 Rust 后端和协议库。它可以使用现有的 Linux 微信配置文件，并以微信原生数据格式存储信息。

**「影响」** 对于需要构建机器人或集成的开发者，Agent-WeChat 提供了一个 Rust 基础的 CLI 与 API，允许在不使用官方微信客户端的情况下实现自动化和 AI 代理功能。

**「社区讨论」** 暂无社区评论。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/thisnick/agent-wechat">GitHub - thisnick / agent - wechat : Open source WeChat client ...</a></li>
<li><a href="https://gitdiagram.com/thisnick/agent-wechat">Agent - wechat architecture diagram ( thisnick / agent - wechat )</a></li>
<li><a href="https://thisnick.github.io/agent-wechat/">agent - wechat | agent - wechat</a></li>

</ul>
</details>

**标签**: `#Rust`, `#WeChat`, `#Open Source`, `#CLI`, `#AI Integration`

---

<a id="item-tech-news-16"></a>
### [impeccable: Rust 库用于 AI 编码代理的设计词汇和审计工具](https://github.com/pbakaus/impeccable) ⭐️ 6.0/10

impeccable 是一个 Rust 库，提供设计词汇和审计工具，帮助 AI 编码代理在生成代码时进行引导、润色和审查。该库已在 GitHub 上获得 133,149 颗星，显示出社区的强烈兴趣。它包含用于“polish”和“bolder”提示的功能，以及用于捕捉 AI 代码缺陷的审计机制。

github · pbakaus · 12月30日 03:27

**「背景」** 该仓库基于 AI 编码助手的兴起，提供了一个 Rust 语言的提示工程和代码审查工具包。

**标签**: `#AI tooling`, `#Rust`, `#code review`, `#prompt engineering`

---

<a id="item-tech-news-17"></a>
### [DeepSeek Web/API 性能下降](https://status.deepseek.com/incidents/7449458497169) ⭐️ 6.0/10

DeepSeek 官方状态页面报告其网页及 API 服务出现性能下降，具体涉及搜索服务、DeepSeek V4 Pro API 以及 DeepSeek V4.1 Flash API。此次故障影响范围覆盖了其主要的模型服务接口，用户在使用这些服务时可能会遇到响应延迟或处理变慢的情况。

telegram · zaihuapd · 12月29日 07:40

**「背景」** DeepSeek 提供兼容 OpenAI ChatCompletions 等多种格式的 API 服务，开发者可将其作为后端模型直接集成到各类 AI 代理和编程助手工具中。

**「影响」** 受影响的开发者在使用 DeepSeek V4 Pro 或 V4.1 Flash API 进行实时交互或批量处理时，可能会遭遇请求超时或响应时间显著增加的问题，需要考虑降级或切换至备用方案。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://apidog.com/blog/deepseek-v4-pro-api-formats-compared/">ChatCompletions vs Anthropic Messages vs Responses API : Testing...</a></li>
<li><a href="https://api-docs.deepseek.com/">Your First API Call | DeepSeek API Docs</a></li>

</ul>
</details>

**标签**: `#DeepSeek`, `#API outage`, `#AI services`, `#performance`

---

<a id="item-tech-news-18"></a>
### [腾讯“小元”AI 助手上架，仍需邀请码](https://m.sohu.com/a/1121425605_115060) ⭐️ 6.0/10

腾讯个人 AI 助手“小元”已在国区 App Store 及小米、vivo、华为等主流安卓应用商店上线，用户可搜索下载安装，但下载后仍需申请内测资格并获取邀请码才能使用。

telegram · zaihuapd · 12月29日 09:50

**「背景」** 腾讯元宝团队在 11 月 27 日启动了“小元”体验官招募，旨在推出与元宝账号互通的个人 AI 助手，进入竞争激烈的个人助手市场。

**「影响」** 目前用户只能下载应用，无法直接使用，必须先完成内测资格申请并获得邀请码，导致即时可用性受限。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://chinaaiwire.com/news/tencent-ant-personal-agents">Tencent and Ant Group launch rival AI personal assistants</a></li>
<li><a href="https://www.gate.com/news/detail/tencent-launches-xiaoyuan-ai-assistant-with-yuanbao-account-integration-26143077">Tencent Launches Xiaoyuan AI Assistant With Yuanbao Account ...</a></li>

</ul>
</details>

**标签**: `#AI assistant`, `#Tencent`, `#mobile applications`

---

<a id="item-tech-news-19"></a>
### [微软 CEO 质疑 AI 是否真正改善普通人生活](https://www.windowscentral.com/microsoft/microsoft-ceo-admits-hes-not-convinced-ai-is-improving-peoples-lives-i-sometimes-catch-myself-wondering-whether-any-of-this-will-actually-leave-people-better-off) ⭐️ 6.0/10

微软 CEO 萨提亚·纳德拉在一篇文章中表示，他对 AI 是否真正改善普通人生活持怀疑态度，认为虽然模型规模不断扩大，但尚未证明能让大多数人受益。

telegram · zaihuapd · 12月29日 13:24

**「背景」** 纳德拉自 2014 年起担任微软 CEO，期间公司大力推进 AI 研发并与多家企业合作开展 AI 透明度计划。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Satya_Nadella">Satya Nadella - Wikipedia</a></li>
<li><a href="https://news.microsoft.com/source/2026/11/17/microsoft-and-organizations-across-industries-launch-ai-transparency-initiative-to-strengthen-enterprise-trust-in-ai-models-and-agents/">Microsoft and organizations across industries launch AI ...</a></li>

</ul>
</details>

**标签**: `#AI`, `#industry commentary`, `#Microsoft`

---

<a id="item-tech-news-20"></a>
### [NHTSA 扩大特斯拉门把手调查至 370 万辆](https://static.nhtsa.gov/odi/inv/2026/INOA-EA26008-95646.pdf) ⭐️ 6.0/10

美国国家公路交通安全管理局（NHTSA）于 12 月 28 日将对特斯拉电子门把手的工程分析范围扩大至约 370 万辆，包括 Model S、X、3、Y 和 Cybertruck。此前的初步评估仅覆盖 174,290 辆。调查已收到 34 起投诉，其中 29 起称乘员被困，另有 1 起受伤。高压系统断电后，门把手和门锁仅靠 12V 电池供电，若电池没电，车主只能使用跨接启动线进入。

telegram · zaihuapd · 12月30日 00:05

**「背景」** 此前，NHTSA 在 2025 年 9 月启动了对特斯拉门把手的初步评估，覆盖 174,290 辆车。2026 年 12 月，监管机构将调查范围扩大至 3,702,444 辆，几乎覆盖所有在美国道路上的特斯拉车辆。

**「影响」** 此次扩大调查可能导致特斯拉召回门把手组件，车主需关注召回通知，并在电池没电时使用跨接启动线以避免被困。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://electrek.co/2026/12/29/nhtsa-tesla-door-handle-probe-3-7-million-cars/">NHTSA expands Tesla door handle probe to 3 . 7 M cars... | Electrek</a></li>
<li><a href="https://www.detroitnews.com/story/business/autos/2026/12/29/nhtsa-widens-probe-of-tesla-door-handles-to-3-7-million-vehicles/93408359007/">NHTSA widens probe of Tesla door handles to 3.7 million vehicles</a></li>
<li><a href="https://theevreport.com/nhtsa-tesla-door-handle-investigation-3-7-million">NHTSA Widens Tesla Door Handle Probe to 3.7 Million Vehicles</a></li>

</ul>
</details>

**标签**: `#automotive`, `#safety`, `#embedded-systems`

---

<a id="item-tech-news-21"></a>
### [索尼 PlayStation 隐私政策：数据用于 AI 训练](https://therecord.media/playstation-privacy-policy-ai) ⭐️ 6.0/10

索尼已更新 PlayStation 隐私政策，允许将用户个人数据用于人工智能和机器学习模型的开发与训练。该政策自 9 月 29 日生效，但用户在圣诞节后才收到邮件通知。新政策不提供拒绝将数据用于模型训练的选项，用户只能限制数据收集范围、关闭定向广告和语音转录收集。

telegram · zaihuapd · 12月30日 01:24

**「背景」** PlayStation 隐私政策规定了 Sony 如何收集、使用和分享玩家数据。此前，用户只能通过限制数据收集或关闭广告来控制数据使用。

**「影响」** 用户将无法选择不让其数据用于 AI 训练，意味着所有收集的数据都有可能被用于模型开发，除非他们主动限制收集范围。

**标签**: `#privacy`, `#AI ethics`, `#gaming`, `#data policy`

---

<a id="item-tech-news-22"></a>
### [OpenAI Codex 额度重置已启动](https://x.com/thsottiaux/status/2138086935554113935) ⭐️ 6.0/10

OpenAI Codex 的使用额度已在美西时间 12 月 29 日 18:00（北京时间 12 月 30 日 10:00）开始重置，且这是最近一次重置。OpenAI 核心产品与平台负责人 Tibo 在 X 上宣布，提醒开发者在重置完成前使用剩余额度。

telegram · zaihuapd · 12月30日 01:42

**「背景」** Codex 是 OpenAI 的代码生成模型，负责为开发者提供自动化编码支持。Tibo（Thibault Sottiaux）是 OpenAI 的核心产品与平台负责人，领导 Codex 团队。

**「影响」** 开发者需要在 12 月 30 日 10:00 前使用完剩余额度，否则将失去未使用的配额。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://sloppeh.com/people/thsottiaux">Tibo · Sloppeh People · Sloppeh</a></li>
<li><a href="https://x.com/thsottiaux">x .com/ thsottiaux</a></li>

</ul>
</details>

**标签**: `#OpenAI`, `#Codex`, `#DeveloperTools`, `#UsageQuota`

---

## 科技博客

<a id="item-tech-blog-1"></a>
### [vLLM-Omni 在 Cloud TPU 上的推理加速](https://vllm.ai/blog/2026-12-30-vllm-omni-torchtpu) ⭐️ 7.0/10

rss · vLLM Blog · 12月30日 00:00

**「背景」** vLLM-Omni 通过统一的 API 支持文本、图像、视频和音频模型，但其推理堆栈原生只在 CPU/GPU 上运行，缺乏对 Cloud TPU 的支持。

**「方案」** Google 与 Inferact 团队发布了 vllm-omni-torchtpu 0.34.0，提供了一个 out‑of‑tree 插件，使 vLLM‑Omni 的管道、调度器和 API 服务器在 TPU v7x 上无修改即可运行。插件在 vllm-torchtpu-core 之上实现了 TPU‑专用层，包含 Pallas flash attention、QK‑norm+RoPE 等自定义核，并通过 torch.compile 可选编译加速 FLUX、Qwen‑Image 与 Wan。支持的模型涵盖 FLUX、Qwen‑Image、Wan、LTX‑2 等四大 diffusion 家族，且可在单主机 8 颗 TPU v7x 上通过张量并行、CFG 并行、Ulysses 序列并行等多维度拆分实现可扩展推理。安装时需使用 Python 3.12，并确保 vllm‑torchtpu 与 vllm‑omni‑torchtpu 版本一致；插件会自动检测并注入 TPU 运行时。首次请求会在 TPU 上编译模型，随后可通过 /v1/videos/sync 等端点生成图像或视频；官方提供 Docker 镜像、pip 安装与完整的并行配置指南。CI 与 nightly 测试在 TPU v7x 上验证输出与 diffusers 参考结果一致，保证了模型精度与稳定性。未来计划扩展多主机支持、TPU v6e 兼容、LTX‑2 torch.compile、FP8 与语音模型等功能。

**「启示」** vLLM‑Omni 现已在 Cloud TPU 上实现高效、可扩展的 diffusion 推理，借助 Pallas 核与多维并行，为大规模图像/视频生成提供了可落地的硬件加速方案。

**标签**: `#vLLM-Omni`, `#TPU`, `#diffusion-model-serving`, `#parallelism`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [2027 年国家补贴政策公布](https://www.news.cn/politics/20261229/4ee5be6c8b7943bca6c143c87052a460/c.html) ⭐️ 7.0/10

中国公布 2027 年设备更新和消费品以旧换新政策，支持住宅电梯更新、清洁机器人购置等。

telegram · zaihuapd · 12月29日 11:22

**「背景」** 此前 2026 年已推出类似补贴，2027 年延续并扩展。

**标签**: `#government policy`, `#infrastructure`, `#consumer subsidies`, `#electric vehicles`, `#cleaning robots`

---

<a id="item-finance-news-2"></a>
### [六部门印发城市基础设施建设“十五五”规划](https://www.bjnews.com.cn/detail/1798547765129904.html) ⭐️ 7.0/10

六部门印发《全国城市基础设施建设“十五五”规划》，目标到 2030 年基本建成系统完备、高效实用、智能绿色、安全可靠的现代化城市基础设施体系。规划提出改造地下管网 77 万公里。

telegram · zaihuapd · 12月29日 15:00

**「背景」** 该规划由住房城乡建设部等六部门联合制定，旨在提升城市基础设施的现代化水平。

**标签**: `#China`, `#Urban Infrastructure`, `#Policy`, `#Construction`, `#15th Five-Year Plan`

---
{% endraw %}
