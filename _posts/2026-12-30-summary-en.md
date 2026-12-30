---
layout: default
title: "Horizon Summary: 2026-12-30 (EN)"
date: 2026-12-30
lang: en
---

{% raw %}
> From 47 items, 25 important content pieces were selected

---

**Technology News**
1. [26‑Year‑Old glibc Bug Enables Password‑less Root Escalation \(CVE‑2026‑136270\)](#item-tech-news-1) ⭐️ 8.0/10
2. [ConfusedTCP Remote Kernel Memory Corruption in Default Linux Kernel](#item-tech-news-2) ⭐️ 8.0/10
3. [Google Tests Offline Gemini Chat with Downloadable Gemma 4 Model](#item-tech-news-3) ⭐️ 8.0/10
4. [Telegram releases TinyASR: INT4‑quantized multilingual ASR model \(75 languages\)](#item-tech-news-4) ⭐️ 8.0/10
5. [Nvidia customers explore Google and AMD chips as Google aims to match Nvidia's 2027 production](#item-tech-news-5) ⭐️ 8.0/10
6. [ByteDance releases SeedWorld world model with top benchmark scores](#item-tech-news-6) ⭐️ 8.0/10
7. [Agent‑Sprite‑Forge: AI‑driven pipeline for generating 2D game assets and browser games](#item-tech-news-7) ⭐️ 7.0/10
8. [Horizon AI News Radar Python Tool Gains 23,955 Stars](#item-tech-news-8) ⭐️ 7.0/10
9. [Render Anything Engine \(RAEA\) – AI‑Driven Video and 3D Rendering via React &amp; Rust](#item-tech-news-9) ⭐️ 7.0/10
10. [RAGFlow: Go‑based Retrieval‑Augmented Generation Engine](#item-tech-news-10) ⭐️ 7.0/10
11. [Agent-Reach: Free Python CLI for AI Agent Web Access](#item-tech-news-11) ⭐️ 7.0/10
12. [Chaos Communication Conference talk on training a 10M-parameter LLM](#item-tech-news-12) ⭐️ 7.0/10
13. [WeChat Windows wcprobe.dll Contains 113 Device Checks](#item-tech-news-13) ⭐️ 7.0/10
14. [BitterSecurity/Decepticon: Autonomous Hacking Agent](#item-tech-news-14) ⭐️ 6.0/10
15. [Rust WeChat client 'agent-wechat'](#item-tech-news-15) ⭐️ 6.0/10
16. [Rust Library 'impeccable' Enhances AI Coding Agents with Design Vocabularies and Critique Tools](#item-tech-news-16) ⭐️ 6.0/10
17. [DeepSeek Web/API Degraded Performance](#item-tech-news-17) ⭐️ 6.0/10
18. [Tencent's Xiao Yuan AI Assistant Now on App Stores, Still Requires Invite Code](#item-tech-news-18) ⭐️ 6.0/10
19. [Microsoft CEO Nadella Questions AI's Real-World Impact](#item-tech-news-19) ⭐️ 6.0/10
20. [NHTSA Expands Tesla Door‑Handle Probe to 3.7 Million Vehicles](#item-tech-news-20) ⭐️ 6.0/10
21. [Sony PlayStation Privacy Policy Update Allows AI Training Use of User Data](#item-tech-news-21) ⭐️ 6.0/10
22. [OpenAI Codex Usage Quota Reset Begins – Last Reset](#item-tech-news-22) ⭐️ 6.0/10

**Technology Blog**
1. [Cloud TPU Backend for vLLM‑Omni](#item-tech-blog-1) ⭐️ 7.0/10

**Financial News**
1. [China Announces 2027 National Subsidy Policy for Residential Elevators and Cleaning Robots](#item-finance-news-1) ⭐️ 7.0/10
2. [Six ministries issue 15‑year urban infrastructure plan](#item-finance-news-2) ⭐️ 7.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [26‑Year‑Old glibc Bug Enables Password‑less Root Escalation \(CVE‑2026‑136270\)](https://wakefield.co/research/glibc-local-privilege-escalation) ⭐️ 8.0/10

A vulnerability in the GNU C Library \(glibc\), tracked as CVE‑2026‑136270, has been disclosed. The flaw, present in glibc since roughly 2000, allows an unprivileged user to obtain a root shell without supplying a password by exploiting malformed UTF‑7 environment variables that bypass string length checks in setuid binaries. The issue affects any Linux distribution that ships the affected glibc versions, including Debian, Ubuntu, RHEL, Fedora, Amazon Linux and Arch. Patches have been submitted to glibc and are being rolled out by major distributions.

hackernews · MrFinch · Dec 29, 20:01 · [Discussion](https://news.ycombinator.com/item?id=51109070)

**「Background」** glibc provides core system functions such as getenv and string handling; many setuid programs rely on it to process environment variables. The bug stems from glibc’s handling of UTF‑7 encoded strings and NUL‑termination, where certain characters are transformed \(e.g., NUL to '+AA'\), causing strlen to compute an incorrect length and allowing privilege‑escalation code to be executed. The vulnerability was introduced by changes made in 2020 but traces back to code added around 1996‑2000.

**「Impact」** Systems that have not yet applied the glibc update remain vulnerable to local‑privilege escalation, so administrators should immediately upgrade to the patched glibc version \(or apply the distribution’s security advisory\) and verify that the fix is present.

**「Community Discussion」** BoppreH highlighted that the exploit relies on a cascade of unnecessary string operations, including a missed blacklist entry for the OUTPUT\_CHARSET variable and the UTF‑7 conversion that changes NUL bytes, underscoring how subtle string‑handling bugs can lead to full root compromise.

<details><summary>References</summary>
<ul>
<li><a href="https://wakefield.co/research/glibc-local-privilege-escalation">glibc local root bug, CVE-2026-136270 · Wakefield</a></li>

</ul>
</details>

**Tags**: `#security`, `#glibc`, `#privilege escalation`, `#Linux`, `#open source`

---

<a id="item-tech-news-2"></a>
### [ConfusedTCP Remote Kernel Memory Corruption in Default Linux Kernel](https://www.openwall.com/lists/oss-security/2026/12/29/9) ⭐️ 8.0/10

The ConfusedTCP vulnerability \(CVE‑2026‑157840\) enables remote kernel memory corruption on Linux systems using the default kernel configuration. It exploits a flaw in the TCP handling code that follows a crafted pointer to a per‑CPU statistics counter and increments it, corrupting kernel memory. The bug can cause a kernel panic or, in the worst case, allow remote code execution. The issue has been disclosed publicly on 2026‑12‑29 and affects kernels dating back to v3.6 \(released 2012\).

hackernews · agusnicco · Dec 29, 20:17 · [Discussion](https://news.ycombinator.com/item?id=51109304)

**「Background」** ConfusedTCP is a remote memory‑corruption bug in the Linux TCP stack that was introduced in kernel version 3.6 \(September 2012\). The vulnerability works by sending specially crafted packets that cause the kernel to dereference a user‑controlled pointer and update a per‑CPU statistics counter, leading to memory corruption. This class of bug has historically allowed attackers to trigger kernel panics or gain code execution on vulnerable hosts.

**「Impact」** Any Linux system running an unpatched kernel with the default configuration is remotely exploitable, so administrators should update to a patched kernel or apply mitigations such as blocking the offending traffic. Failure to do so leaves the host vulnerable to denial‑of‑service or potential remote code execution.

**「Community Discussion」** User jwilk shared a concrete iptables rule to drop the malicious packets: sudo iptables -I INPUT \! -i lo -p icmp --icmp-type destination-unreachable -m u32 --u32 "0&gt;&gt;22&amp;0x3C@20=0x7f000006" -j DROP, offering an immediate mitigation until a kernel update is applied.

<details><summary>References</summary>
<ul>
<li><a href="https://www.openwall.com/lists/oss-security/2026/12/29/9">oss-security - CVE-2026-157840 &quot; ConfusedTCP &quot;: Linux remote ...</a></li>

</ul>
</details>

**Tags**: `#linux`, `#kernel-security`, `#networking`, `#vulnerability`

---

<a id="item-tech-news-3"></a>
### [Google Tests Offline Gemini Chat with Downloadable Gemma 4 Model](https://www.androidauthority.com/google-gemini-offline-chat-apk-teardown-3750608/) ⭐️ 8.0/10

Google is testing an on‑device, offline chat mode for its Gemini large language model on Android, letting users download a 2.6 GB Gemma 4 model that can generate replies locally and be switched with the cloud model within the same conversation. The feature is still in internal testing, has no announced release date, and cannot yet be evaluated for response quality.

telegram · zaihuapd · Dec 29, 15:26

**「Background」** Gemini is Google’s conversational AI platform that currently runs its models in the cloud. The Gemma 4 model, released by DeepMind, is a 2.6 GB open‑source LLM designed for edge devices and supports offline inference with low latency. The Android app’s APK teardown shows a new model picker entry for Gemma 4, indicating Google’s effort to bring Gemini’s capabilities onto phones without network connectivity.

**「Impact」** If the offline mode reaches production, Android developers will be able to embed a fully local Gemini chat experience, eliminating network latency and data‑privacy concerns for on‑device interactions, though they will need to accommodate the 2.6 GB storage requirement for the model.

<details><summary>References</summary>
<ul>
<li><a href="https://www.androidauthority.com/google-gemini-offline-chat-apk-teardown-3750608/">Google could bring offline chats to Gemini on Android</a></li>
<li><a href="https://deepmind.google/models/gemma/gemma-4/">Gemma 4 — Google DeepMind</a></li>

</ul>
</details>

**Tags**: `#Google Gemini`, `#On‑device AI`, `#Large Language Models`, `#Machine Learning`

---

<a id="item-tech-news-4"></a>
### [Telegram releases TinyASR: INT4‑quantized multilingual ASR model \(75 languages\)](https://github.com/dkaraush/tinyasr) ⭐️ 8.0/10

Telegram has open‑sourced TinyASR, an INT4‑quantized Zipformer speech‑recognition model that supports 75 languages. Each model is about 30–38 MiB compressed \(≈40–46 MiB in RAM\) and can run on phones, desktops, and browsers via WebAssembly, and is freely available on GitHub and Hugging Face.

telegram · zaihuapd · Dec 29, 16:11

**「Background」** Zipformer is a streaming‑friendly transformer architecture used for speech recognition, and INT4 quantization stores weights in 4‑bit format to drastically shrink model size while retaining accuracy. TinyASR bundles these techniques to achieve a tiny download footprint and low memory usage, making it suitable for edge devices. The repository also includes a 4‑bit language‑identification model \(tinylid\) and a C API for integration.

**「Impact」** Developers can now add offline, multilingual speech‑to‑text capabilities to mobile apps, desktop software, or web pages without large model downloads or cloud costs, leveraging a free, open‑source solution that covers a broad language set.

<details><summary>References</summary>
<ul>
<li><a href="https://huggingface.co/TelegramMessenger/TinyASR">TelegramMessenger/ TinyASR · Hugging Face</a></li>
<li><a href="https://github.com/dkaraush/tinyasr">GitHub - dkaraush/ tinyasr : Lightweight speech recognition library and...</a></li>
<li><a href="https://www.youtube.com/watch?v=KLEEifMZcHw">Telegram Just Open-Sourced a Speech AI in Pure Rust - YouTube</a></li>

</ul>
</details>

**Tags**: `#speech-recognition`, `#open-source`, `#multilingual`, `#edge-AI`

---

<a id="item-tech-news-5"></a>
### [Nvidia customers explore Google and AMD chips as Google aims to match Nvidia's 2027 production](https://www.reuters.com/world/nvidias-grip-ai-market-loosens-huangs-troubles-persist-2026-12-29/) ⭐️ 8.0/10

Nvidia’s AI‑chip customers are increasingly discussing alternatives from Google and AMD, and Google expects its 2027 TPU production to roughly equal Nvidia’s current output. Meta has agreed to lease most of Google’s 2027 TPU capacity through a joint venture with Blackstone, while Nvidia says supply remains tight and projects a 75% revenue increase for the next fiscal year. Microsoft’s commercial‑cloud chief reiterated a strategy of self‑developed chips, and Jensen Huang briefly stepped down before returning amid U.S. congressional scrutiny.

telegram · zaihuapd · Dec 30, 02:09

**「Background」** Google has been scaling its custom Tensor Processing Unit \(TPU\) line and plans to ramp production in 2027 to volumes comparable with Nvidia’s AI GPUs, according to Reuters sources. The company’s partnership with Blackstone to form Crux AI will lease the majority of that capacity to cloud players such as Meta, reflecting a broader trend of cloud providers building in‑house AI accelerators.

**「Impact」** If customers shift workloads to Google’s TPUs or AMD’s GPUs, Nvidia could face slower market share growth, but the firm still expects a strong near‑term financial performance with a 75% revenue rise forecast for the coming fiscal year.

<details><summary>References</summary>
<ul>
<li><a href="https://www.trendforce.com/news/2026/12/30/news-google-closes-in-on-nvidia-with-2027-tpu-production-reportedly-to-match-the-chip-giants-ai-gpu-volumes/">[News] Google Closes In on NVIDIA, with 2027 TPU Production ...</a></li>
<li><a href="https://www.techtimes.com/articles/332116/20261203/google-tpu-lease-meta-nears-deal-75-blackstone-backed-crux-ai-capacity-not-yet-online.htm">Google TPU Lease: Meta Nears Deal for 75% of Blackstone ...</a></li>

</ul>
</details>

**Tags**: `#AI hardware`, `#GPU competition`, `#Cloud AI`, `#Semiconductor industry`

---

<a id="item-tech-news-6"></a>
### [ByteDance releases SeedWorld world model with top benchmark scores](https://mp.weixin.qq.com/s/VaHAb42hmulKEKkz_8ZdrQ) ⭐️ 8.0/10

ByteDance’s Seed team launched the SeedWorld 1.0 Preview world model, which can generate a real‑time interactive virtual environment from text or image prompts. The company says the model achieved the highest scores on five public benchmarks, including a physical‑prediction score of 61.00 versus the previous best of 55.10. Interaction is possible via keyboard‑mouse controls, drag‑and‑drop trajectories, or textual commands, and the preview is currently available only to invited enterprises, with a waiting list for others.

telegram · zaihuapd · Dec 30, 03:04

**「Background」** World models aim to predict and simulate physical dynamics for tasks such as robotics and virtual environments. SeedWorld builds on this line of research and, according to ByteDance’s technical release, claims state‑of‑the‑art results across five axes—Physical Prediction, Audio‑Visual Physics, Camera Control, Interactive Navigation, and Long‑Horizon Simulation—though the model’s weights and inference code are not publicly released, limiting use to enterprise‑grade hardware. The system also provides real‑time 4D control via keyboard, drag operations, and code prompts, effectively acting as a live 4D engine for creators and robot training.

<details><summary>References</summary>
<ul>
<li><a href="https://aifrontierdb.com/models/seedworld/">ByteDance SeedWorld 1.0: Weights, 720p 24fps &amp; API</a></li>
<li><a href="https://xiaohu.ai/en/article/seedworld/">ByteDance Seed releases SeedWorld: #1 across five benchmarks ...</a></li>

</ul>
</details>

**Tags**: `#world-models`, `#simulation`, `#robotics`, `#AI`

---

<a id="item-tech-news-7"></a>
### [Agent‑Sprite‑Forge: AI‑driven pipeline for generating 2D game assets and browser games](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

The open‑source Python project Agent‑Sprite‑Forge, now trending on GitHub with over 13 k stars, provides an AI‑powered pipeline that converts textual prompts into 2D game assets—characters, moves, maps—and assembles them into playable browser games. The tool ships with agent skills that automate asset generation and game assembly, making it immediately usable for indie developers and hobbyists interested in generative AI for game creation. It is an early‑stage implementation rather than a finished commercial product.

github · 0x0funky · Dec 30, 03:27

**「Background」** AI‑generated sprite tools such as SpritePixel, sprite‑gen, and AnimGen AI already allow developers to create individual 2D characters or animations from text prompts. However, these services focus on isolated assets, whereas Agent‑Sprite‑Forge extends the concept to generate full game components and automatically combine them into a playable browser game. This broader automation builds on the same underlying generative‑AI techniques used by earlier sprite generators.

**「Impact」** A 2026 scoping review of AI in game development found that generative‑AI tools can shorten asset‑creation cycles, allowing developers to prototype functional game levels in hours instead of days. By providing an end‑to‑end pipeline, Agent‑Sprite‑Forge enables indie teams to accelerate early prototyping and reduce manual art production effort.

<details><summary>References</summary>
<ul>
<li><a href="https://spritepixel.com/">AI Sprite Generator for 2 D Game Assets | SpritePixel</a></li>
<li><a href="https://github.com/aldegad/sprite-gen">GitHub - aldegad/ sprite -gen: Generate clean 2 D game sprites ...</a></li>
<li><a href="https://animgen.com/">AI Sprite Generator for 2 D Game Animation | AnimGen AI</a></li>
<li><a href="https://www.mdpi.com/2073-431X/15/10/693">The Impact of AI on Game Development: A Scoping Review of ...</a></li>

</ul>
</details>

**Tags**: `#AI-generated art`, `#Game development`, `#Python`, `#Generative AI`

---

<a id="item-tech-news-8"></a>
### [Horizon AI News Radar Python Tool Gains 23,955 Stars](https://github.com/Thysrael/Horizon) ⭐️ 7.0/10

The Horizon repository, a Python‑based open‑source tool for aggregating AI news, has reached 23,955 stars on GitHub and is trending daily, positioning it as a widely used personal AI news radar. Its description emphasizes reducing noise and delivering focused AI‑related headlines, but it remains a utility rather than a novel technology.

github · Thysrael · Dec 30, 03:27

**「Background」** AI news aggregation tools collect and filter articles from multiple sources to present users with curated, relevant updates, addressing the high volume of AI‑related content online.

**「Impact」** Developers and AI enthusiasts can clone Horizon to obtain a ready‑made news‑curation pipeline, saving time on building their own aggregators, though adoption depends on users’ willingness to run a Python script.

**Tags**: `#AI`, `#News Aggregation`, `#Python`, `#Open Source`

---

<a id="item-tech-news-9"></a>
### [Render Anything Engine \(RAEA\) – AI‑Driven Video and 3D Rendering via React &amp; Rust](https://github.com/shinyobjectz/raea) ⭐️ 7.0/10

The Render Anything Engine \(RAEA\) repository provides a React and TypeScript front‑end that accepts natural‑language prompts to generate videos, motion graphics, 3D scenes, or games, which are rendered locally on the user’s GPU by a Rust + Bevy backend. It supports macOS, Linux and Windows and is publicly available on GitHub, where it has attracted over 8,000 stars and is trending daily. The engine combines AI‑driven content creation with on‑device rendering, eliminating the need for external cloud services for the rendering step.

github · shinyobjectz · Dec 30, 03:27

**「Background」** Recent advances in AI video synthesis—such as Runway’s Gen‑1 model released in February 2023, which applies text or image prompts to existing video structure—have demonstrated the feasibility of prompt‑based video generation. At the same time, the Bevy game engine, a data‑driven ECS framework written in Rust, provides a performant, cross‑platform graphics stack that can be leveraged for real‑time rendering on GPUs. Together, these technologies underpin RAEA’s ability to turn prompts into rendered media on a local machine.

**「Impact」** Developers can now prototype AI‑generated visual content entirely on‑premises, reducing reliance on cloud‑based rendering services, provided they have a compatible GPU and install the required Rust and Node toolchains.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Runway_%28company%29">Runway (company) - Wikipedia</a></li>
<li><a href="https://bevy.org/">A refreshingly simple data-driven game engine built in Rust .</a></li>

</ul>
</details>

**Tags**: `#AI-generated content`, `#Rendering engine`, `#Rust`, `#React`, `#TypeScript`

---

<a id="item-tech-news-10"></a>
### [RAGFlow: Go‑based Retrieval‑Augmented Generation Engine](https://github.com/infiniflow/ragflow) ⭐️ 7.0/10

RAGFlow is an open‑source Retrieval‑Augmented Generation engine written in Go that merges RAG with agent capabilities to form a context layer for large language models. The project has attracted significant attention, accumulating 96,768 stars on GitHub and trending daily with 280 new stars. It offers a streamlined RAG workflow that can be adapted to enterprises of any scale, providing vector search, BM25, and advanced re‑ranking for high‑accuracy answers.

github · infiniflow · Dec 30, 03:27

**「Background」** Retrieval‑Augmented Generation \(RAG\) combines document retrieval with language model generation to provide context‑aware responses. RAGFlow builds on this concept by adding agent‑native database features, enabling developers to create powerful agents that integrate RAG, tools, and multi‑modal pipelines within visual workflows.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/infiniflow/ragflow">GitHub - infiniflow/ragflow: RAGFlow is an agent-native ...</a></li>
<li><a href="https://hub.docker.com/r/infiniflow/ragflow">infiniflow / ragflow - Docker Image</a></li>
<li><a href="https://ragflow.io/">RAGFlow</a></li>

</ul>
</details>

**Tags**: `#RAG`, `#Go`, `#OpenSource`, `#AIInfrastructure`

---

<a id="item-tech-news-11"></a>
### [Agent-Reach: Free Python CLI for AI Agent Web Access](https://github.com/Panniantong/Agent-Reach) ⭐️ 7.0/10

Agent-Reach is a Python CLI tool that enables AI agents to read and search content across major internet platforms, including Twitter, Reddit, YouTube, GitHub, Bilibili, and XiaoHongShu. The project distinguishes itself by offering these capabilities without requiring paid API fees. As of the report date, the repository has accumulated 130,463 total stars, with 1,676 stars added in the last 24 hours.

github · Panniantong · Dec 30, 03:27

**「Context」** The tool addresses a common limitation for AI agents that lack native internet access by providing a unified interface to multiple social and video platforms. Documentation indicates that Agent-Reach can be integrated with other agent frameworks, such as OpenClaw, to extend their capabilities by connecting them to the internet for real-time data retrieval.

**「Developer Impact」** Developers building AI agents can reduce operational costs and complexity by using Agent-Reach to access multi-platform data without managing individual API keys or paying for third-party data services. This allows for more autonomous agent behavior in applications requiring real-time information from diverse online sources.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/Panniantong/Agent-Reach/blob/main/docs/README_en.md">Agent-Reach/docs/README_en.md at main · Panniantong ... - GitHub</a></li>

</ul>
</details>

**Tags**: `#AI agents`, `#Web data retrieval`, `#Python CLI`, `#Machine learning tools`

---

<a id="item-tech-news-12"></a>
### [Chaos Communication Conference talk on training a 10M-parameter LLM](https://media.ccc.de/v/40c3-3594-small-quirky-needy-building-language-models-from-scratch) ⭐️ 7.0/10

Aurelie Herbelot presented a 38-minute talk at the 40th Chaos Communication Conference detailing her team's development of a 10-million-parameter language model. The team utilized a Flask application to train the model, named Botchen, on a dataset of 30,000 words to establish a specific character focused on small animals and environmentalism. The project is framed as an art initiative intended to democratize access to LLM training while highlighting fundamental linguistic deficiencies in current models.

hackernews · freelaptops · Dec 29, 16:30 · [Discussion](https://news.ycombinator.com/item?id=51106023)

**「Context」** The talk was delivered at the 40th Chaos Communication Conference \(40c3\) in 2026. It builds upon the team's prior work in low-resource model training, specifically the creation of the Botchen chatbot, which serves as a practical demonstration of training small-scale models through conversational interaction rather than large-scale pre-training.

**「Implications」** The project provides hands-on developers with open-source tools and a low-resource methodology for experimenting with small language models. It also serves as a case study for identifying specific linguistic gaps, such as the handling of negation, quantification, and modality, which are often omitted in the surface form of language generated by these models.

**「Community Reaction」** Commenters expressed interest in the technical feasibility of the project, with one user asking if the training process is possible with 8GB of VRAM. Another user requested a deeper technical dive into the specific linguistic omissions identified in the presentation, such as the handling of possible worlds and intension, to better understand the causes of these deficiencies.

**Tags**: `#language-models`, `#small‑scale‑training`, `#open‑source‑tools`, `#AI‑ethics`

---

<a id="item-tech-news-13"></a>
### [WeChat Windows wcprobe.dll Contains 113 Device Checks](https://x.com/sanyueqi879/status/2137759185391739310) ⭐️ 7.0/10

The WeChat Windows client’s embedded module wcprobe.dll reportedly performs 113 distinct device checks across a wide range of user interactions and background processes. The checks cover local processes, command‑line arguments, Wi‑Fi and neighbor tables, cross‑process TCP connections, hardware serial numbers, peripheral details, keyboard/mouse input patterns, idle duration, remote‑desktop and remote‑control software, UI automation, virtual‑machine detection, debugger presence, and memory integrity verification. The triggers include login, adding friends, posting moments, opening red envelopes, sending messages, taking screenshots, collapsing chats, as well as idle and scheduled checks. The report notes that privacy boundaries and compliance remain to be clarified by the vendor.

telegram · zaihuapd · Dec 29, 09:06

**「Background」** WeChat’s Windows client incorporates a device‑check component named wcprobe.dll to monitor system characteristics during user interactions.

**「Impact」** The discovery raises privacy concerns for users, prompting them to question the extent of data collected by the app, and may lead developers to reassess compliance with privacy regulations.

**Tags**: `#privacy`, `#Windows`, `#telemetry`, `#security`

---

<a id="item-tech-news-14"></a>
### [BitterSecurity/Decepticon: Autonomous Hacking Agent](https://github.com/BitterSecurity/Decepticon) ⭐️ 6.0/10

BitterSecurity released Decepticon, a Python‑based autonomous hacking agent for red‑team operations, which has accumulated 30,615 stars on GitHub and gained 2,508 new stars today.

github · BitterSecurity · Dec 30, 03:27

**「Background」** Red‑team tools automate penetration testing; autonomous agents use AI‑driven planning to execute attacks.

**Tags**: `#security`, `#red-team`, `#automation`, `#python`

---

<a id="item-tech-news-15"></a>
### [Rust WeChat client 'agent-wechat'](https://github.com/thisnick/agent-wechat) ⭐️ 6.0/10

The Rust‑based open‑source project agent‑wechat provides a desktop client, CLI, HTTP API, and AI‑agent integration \(OpenClaw\) for WeChat. It shares a common Rust backend and protocol libraries, enabling developers to automate or extend WeChat functionality. The repository has attracted 5,299 stars, with 1,877 stars added today, indicating strong community interest.

github · thisnick · Dec 30, 03:27

**「Background」** agent‑wechat is a Rust‑based WeChat client alternative that supports desktop, CLI, and HTTP API access, as well as AI agent integration via OpenClaw. It shares a Rust backend and protocol libraries across its interfaces and can use an existing WeChat Linux profile, preserving chat history and data format.

**「Impact」** Developers can leverage the CLI and HTTP API to build custom WeChat bots or automation tools, reducing reliance on the official client and enabling integration with other Rust projects.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/thisnick/agent-wechat">GitHub - thisnick / agent - wechat : Open source WeChat client ...</a></li>
<li><a href="https://gitdiagram.com/thisnick/agent-wechat">Agent - wechat architecture diagram ( thisnick / agent - wechat )</a></li>
<li><a href="https://thisnick.github.io/agent-wechat/">agent - wechat | agent - wechat</a></li>

</ul>
</details>

**Tags**: `#Rust`, `#WeChat`, `#Open Source`, `#CLI`, `#AI Integration`

---

<a id="item-tech-news-16"></a>
### [Rust Library 'impeccable' Enhances AI Coding Agents with Design Vocabularies and Critique Tools](https://github.com/pbakaus/impeccable) ⭐️ 6.0/10

The Rust library "impeccable" introduces a design vocabulary and critique framework for AI coding agents, allowing developers to steer agent output with polish and bolder directives and audit generated code for slop before shipping. The repository has gained 133,149 stars and is trending on GitHub.

github · pbakaus · Dec 30, 03:27

**「Background」** AI coding agents generate code from prompts; design vocabularies provide a structured set of terms and directives that guide the agent’s style and quality, while critique tools enable automated review and feedback loops.

**Tags**: `#AI tooling`, `#Rust`, `#code review`, `#prompt engineering`

---

<a id="item-tech-news-17"></a>
### [DeepSeek Web/API Degraded Performance](https://status.deepseek.com/incidents/7449458497169) ⭐️ 6.0/10

DeepSeek announced degraded performance on its web interface and API endpoints, affecting users of the Search Service, V4 Pro API, and V4.1 Flash API. The incident was reported on 2026‑12‑29 and indicates that response times or throughput may be slower than normal. No specific resolution timeline was provided.

telegram · zaihuapd · Dec 29, 07:40

**「Background」** DeepSeek provides AI model access through a web interface and REST APIs, with the V4 Pro and V4.1 Flash APIs supporting multiple request formats such as OpenAI ChatCompletions, Anthropic Messages, and a proprietary Responses API.

**「Impact」** Users relying on the Search Service or the V4 Pro and V4.1 Flash APIs may experience slower response times, potentially disrupting applications that depend on real‑time inference.

<details><summary>References</summary>
<ul>
<li><a href="https://apidog.com/blog/deepseek-v4-pro-api-formats-compared/">ChatCompletions vs Anthropic Messages vs Responses API : Testing...</a></li>
<li><a href="https://api-docs.deepseek.com/">Your First API Call | DeepSeek API Docs</a></li>

</ul>
</details>

**Tags**: `#DeepSeek`, `#API outage`, `#AI services`, `#performance`

---

<a id="item-tech-news-18"></a>
### [Tencent's Xiao Yuan AI Assistant Now on App Stores, Still Requires Invite Code](https://m.sohu.com/a/1121425605_115060) ⭐️ 6.0/10

Tencent’s personal AI assistant Xiao Yuan has been released to major Chinese app stores, but users must still obtain an invitation code to access the app. The assistant, built by Tencent’s Yuanbao team, was first opened to beta testers on November 27, 2026.

telegram · zaihuapd · Dec 29, 09:50

**「Background」** Xiao Yuan is a personal AI assistant created by Tencent’s Yuanbao team, announced in late November 2026 and initially available only to beta testers via invitation codes, competing with Ant Group’s Lingguang.

**「Impact」** Because the app is still gated behind an invitation system, users who download it from the App Store or Android marketplaces cannot use it immediately and must apply for beta testing to receive a code.

<details><summary>References</summary>
<ul>
<li><a href="https://chinaaiwire.com/news/tencent-ant-personal-agents">Tencent and Ant Group launch rival AI personal assistants</a></li>
<li><a href="https://www.gate.com/news/detail/tencent-launches-xiaoyuan-ai-assistant-with-yuanbao-account-integration-26143077">Tencent Launches Xiaoyuan AI Assistant With Yuanbao Account ...</a></li>

</ul>
</details>

**Tags**: `#AI assistant`, `#Tencent`, `#mobile applications`

---

<a id="item-tech-news-19"></a>
### [Microsoft CEO Nadella Questions AI's Real-World Impact](https://www.windowscentral.com/microsoft/microsoft-ceo-admits-hes-not-convinced-ai-is-improving-peoples-lives-i-sometimes-catch-myself-wondering-whether-any-of-this-will-actually-leave-people-better-off) ⭐️ 6.0/10

Microsoft CEO Satya Nadella publicly expressed doubt that the current AI boom is genuinely improving everyday lives, noting that while larger models feel like superpowers, it is unclear whether they benefit most people.

telegram · zaihuapd · Dec 29, 13:24

**「Background」** Nadella has served as Microsoft’s chief executive officer since 2014, leading the company’s expansion into AI and related initiatives.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Satya_Nadella">Satya Nadella - Wikipedia</a></li>

</ul>
</details>

**Tags**: `#AI`, `#industry commentary`, `#Microsoft`

---

<a id="item-tech-news-20"></a>
### [NHTSA Expands Tesla Door‑Handle Probe to 3.7 Million Vehicles](https://static.nhtsa.gov/odi/inv/2026/INOA-EA26008-95646.pdf) ⭐️ 6.0/10

The U.S. National Highway Traffic Safety Administration \(NHTSA\) has expanded its investigation of Tesla’s electronic door‑handle failures to an estimated 3.7 million vehicles, covering the Model S, Model X, Model 3, Model Y, and Cybertruck. The probe now includes 34 complaints, 29 of which report occupants trapped in the vehicle and one injury. The expansion follows a preliminary evaluation that began in September 2025 and covered only 174,290 cars. The investigation focuses on failures that occur when the high‑voltage system is shut off, leaving the door handles and locks powered solely by the 12 V battery, which may be depleted.

telegram · zaihuapd · Dec 30, 00:05

**「Background」** The probe was originally launched in September 2025 as a preliminary evaluation of 174,290 Tesla vehicles, but NHTSA has now broadened the scope to include all five models, raising the total to 3.7 million. This expansion reflects growing concerns over the safety of Tesla’s embedded electronic door‑handle systems.

**「Impact」** Owners of the affected Tesla models face a risk of being trapped inside the vehicle if the high‑voltage system is shut off and the 12 V battery is depleted. Until a fix or recall is issued, drivers may need to use jumper cables to power the door handles or rely on the mechanical release lever, which can be difficult to locate or use.

<details><summary>References</summary>
<ul>
<li><a href="https://electrek.co/2026/12/29/nhtsa-tesla-door-handle-probe-3-7-million-cars/">NHTSA expands Tesla door handle probe to 3 . 7 M cars... | Electrek</a></li>

</ul>
</details>

**Tags**: `#automotive`, `#safety`, `#embedded-systems`

---

<a id="item-tech-news-21"></a>
### [Sony PlayStation Privacy Policy Update Allows AI Training Use of User Data](https://therecord.media/playstation-privacy-policy-ai) ⭐️ 6.0/10

Sony updated its PlayStation privacy policy effective September 29, 2026 to permit the use of users’ personal data for the development and training of artificial‑intelligence and machine‑learning models. The new policy gives users no option to opt out of AI training; they can only limit the scope of data collection, disable targeted advertising, or turn off voice‑transcription collection. Sony communicated the change via email after Christmas, although the policy had been in effect since September.

telegram · zaihuapd · Dec 30, 01:24

**「Background」** Prior to this update, PlayStation’s privacy policy did not explicitly allow the use of user data for AI model training, leaving users without a clear mechanism to control such use.

**「Impact」** Because the policy removes an opt‑out option for AI training, PlayStation users may have less control over how their data is used for AI development, potentially raising privacy concerns for both consumers and developers who rely on PlayStation data streams.

**Tags**: `#privacy`, `#AI ethics`, `#gaming`, `#data policy`

---

<a id="item-tech-news-22"></a>
### [OpenAI Codex Usage Quota Reset Begins – Last Reset](https://x.com/thsottiaux/status/2138086935554113935) ⭐️ 6.0/10

OpenAI’s Codex usage‑quota reset has started, with the final reset window closing at 18:00 PST on December 29 \(10:00 CST on December 30\). This is the last reset; developers are urged to take advantage before the quota is fully refreshed.

telegram · zaihuapd · Dec 30, 01:42

**「Background」** Codex is OpenAI’s code‑generation model, and its head of core product &amp; platform, Tibo Sottiaux, announced the reset.

**「Impact」** Developers who rely on Codex will see their usage quota refreshed, allowing continued access to the model. Because this is the final reset, they should plan usage accordingly to avoid hitting limits before the window closes.

<details><summary>References</summary>
<ul>
<li><a href="https://sloppeh.com/people/thsottiaux">Tibo · Sloppeh People · Sloppeh</a></li>

</ul>
</details>

**Tags**: `#OpenAI`, `#Codex`, `#DeveloperTools`, `#UsageQuota`

---

## Technology Blog

<a id="item-tech-blog-1"></a>
### [Cloud TPU Backend for vLLM‑Omni](https://vllm.ai/blog/2026-12-30-vllm-omni-torchtpu) ⭐️ 7.0/10

rss · vLLM Blog · Dec 30, 00:00

**「Background」** vLLM‑Omni provides a unified serving stack for text, image, video, and audio models, but until now it had no native support for Google Cloud TPUs. The new vllm‑omni‑torchtpu package extends the existing vllm‑torchtpu backend to run these omni‑modality pipelines on TPU v7x hardware without modifying model code.

**「Solution」** The plugin is an out‑of‑tree extension that plugs into vLLM‑Omni’s diffusion engine, supplying TPU‑specific layers such as Pallas attention kernels, fused QK‑norm/RoPE kernels, and a distributed setup. Models run eagerly by default, but can be compiled with torch.compile via the VLLM\_OMNI\_COMPILE flag to accelerate FLUX, Qwen‑Image, and Wan transformers; LTX‑2 compilation is planned. Parallelism is configurable across tensor, CFG, Ulysses, and ring dimensions, allowing up to eight TPU v7x devices per host and validated layouts for each supported model family. The release includes CI and nightly tests that compare outputs against diffusers, and a roadmap that targets multi‑host serving, additional model families, and advanced caching and FP8 support.

**「Takeaway」** The Cloud TPU backend brings vLLM‑Omni’s omni‑modality diffusion serving to TPU hardware with efficient custom kernels and scalable parallelism, enabling high‑performance image and video generation without changing model code.

**Tags**: `#vLLM-Omni`, `#TPU`, `#diffusion-model-serving`, `#parallelism`

---

## Financial News

<a id="item-finance-news-1"></a>
### [China Announces 2027 National Subsidy Policy for Residential Elevators and Cleaning Robots](https://www.news.cn/politics/20261229/4ee5be6c8b7943bca6c143c87052a460/c.html) ⭐️ 7.0/10

China announced its 2027 national subsidy policy, extending 2026 support to residential elevator upgrades and cleaning robot purchases.

telegram · zaihuapd · Dec 29, 11:22

**「Background」** The policy builds on the 2026 subsidy program that supported similar upgrades.

**「Impact」** Households with older elevators or cleaning equipment can apply for subsidies, potentially reducing upgrade costs.

**Tags**: `#government policy`, `#infrastructure`, `#consumer subsidies`, `#electric vehicles`, `#cleaning robots`

---

<a id="item-finance-news-2"></a>
### [Six ministries issue 15‑year urban infrastructure plan](https://www.bjnews.com.cn/detail/1798547765129904.html) ⭐️ 7.0/10

Six ministries issued a 15‑year urban infrastructure plan aiming to build a modern, efficient, intelligent, green, and safe system by 2030, including 770,000 km of underground pipe network.

telegram · zaihuapd · Dec 29, 15:00

**「Background」** The plan follows China’s 15th Five‑Year Plan and outlines 9 development indicators, 5 key tasks, 7 major projects, and 6 safeguards.

**Tags**: `#China`, `#Urban Infrastructure`, `#Policy`, `#Construction`, `#15th Five-Year Plan`

---
{% endraw %}
