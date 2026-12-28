---
layout: default
title: "Horizon Summary: 2026-12-28 (EN)"
date: 2026-12-28
lang: en
---

{% raw %}
> From 42 items, 22 important content pieces were selected

---

**Technology News**
1. [Thysrael/Horizon: AI-Powered Bilingual News Briefing Tool](#item-tech-news-1) ⭐️ 8.0/10
2. [GPU‑Accelerated JSON Parser 'pleasant' Outperforms simdjson](#item-tech-news-2) ⭐️ 8.0/10
3. [Nvidia AI chips now use up to 9% of global EUV capacity](#item-tech-news-3) ⭐️ 8.0/10
4. [SK Hynix Accelerates HBM4E Production with 32 GB 8‑Layer Variant](#item-tech-news-4) ⭐️ 8.0/10
5. [Seoul University Professor Stops Using Claude After Suspected Leak](#item-tech-news-5) ⭐️ 8.0/10
6. [Trump Declines to Sign Chip Export Control Bill; It Becomes Law on Jan 1, 2027](#item-tech-news-6) ⭐️ 8.0/10
7. [Agent‑Sprite‑Forge: AI‑powered 2D Game Asset Pipeline](#item-tech-news-7) ⭐️ 7.0/10
8. [Agent-Reach CLI for fee‑free web browsing by AI agents](#item-tech-news-8) ⭐️ 7.0/10
9. [Moltskin‑Browser: Anti‑Detect Chromium Browser for AI Agents](#item-tech-news-9) ⭐️ 7.0/10
10. [Asahi Linux 7.4 Adds M5 Support and M3 KVM Virtualization](#item-tech-news-10) ⭐️ 7.0/10
11. [Google Antigravity Enables Direct Cloud Deployment for All Users](#item-tech-news-11) ⭐️ 7.0/10
12. [Kawasaki CEO says humanoid robots ill‑suited for factory mass production](#item-tech-news-12) ⭐️ 7.0/10
13. [DeepMind Adds Cryptanalysis Safeguards to Gemini](#item-tech-news-13) ⭐️ 7.0/10
14. [Japan Low‑Speed Driverless Cars Exempt from Steering Wheel Requirement](#item-tech-news-14) ⭐️ 7.0/10
15. [Python library linkedin-skills: Claude-powered LinkedIn automation](#item-tech-news-15) ⭐️ 6.0/10
16. [google-gemini/demolab: Open-source tools for reproducing Gemini model demos](#item-tech-news-16) ⭐️ 6.0/10
17. [New reduced-round collision attacks on SHA-512](#item-tech-news-17) ⭐️ 6.0/10
18. [40th Chaos Communication Congress Announced](#item-tech-news-18) ⭐️ 6.0/10
19. [AI debt insurance costs hit record high](#item-tech-news-19) ⭐️ 6.0/10
20. [Anthropic launches custom home-screen widgets for Claude](#item-tech-news-20) ⭐️ 6.0/10
21. [ByteDance's PineDrama hits US top 5 and 100M downloads](#item-tech-news-21) ⭐️ 6.0/10

**Financial News**
1. [China Industrial Profits Surge 14.8% in First 11 Months of 2026](#item-finance-news-1) ⭐️ 8.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [Thysrael/Horizon: AI-Powered Bilingual News Briefing Tool](https://github.com/Thysrael/Horizon) ⭐️ 8.0/10

Thysrael/Horizon, a Python-based AI tool, has become a GitHub trending repository, generating daily bilingual news briefings in English and Chinese. It currently holds 21,261 stars and gained 1,579 stars today, indicating strong community interest. The tool uses AI to curate and summarize tech news for engineers.

github · Thysrael · Dec 28, 02:44

**「Background」** Horizon is a Python tool that leverages AI to generate daily news briefings in English and Chinese.

**Tags**: `#AI`, `#News Aggregation`, `#Python`, `#Open Source`

---

<a id="item-tech-news-2"></a>
### [GPU‑Accelerated JSON Parser 'pleasant' Outperforms simdjson](http://chunkofcoal.com/posts/gpu-json/) ⭐️ 8.0/10

A Rust library called pleasant implements a GPU‑based JSON parser that uses parallel prefix scans and monoid composition to parse entire documents on the GPU. Benchmarks from the author claim higher raw throughput and lower energy usage than the CPU‑only simdjson parser, and the code is publicly available on GitHub. The approach is a demonstration; it has not yet been independently benchmarked against simdjson or evaluated for small‑document workloads.

hackernews · matthewmatthew · Dec 27, 16:51 · [Discussion](https://news.ycombinator.com/item?id=51075712)

**「Background」** JSON parsing is traditionally a CPU‑bound task; the state‑of‑the‑art CPU parser simdjson achieves high throughput by exploiting SIMD. Prior work such as cuJSON \(ASPLOS ’26\) has shown that GPUs can parse JSON, but branch‑heavy parsing remains a challenge. The pleasant library builds on these ideas by decomposing parsing into a pipeline of parallel prefix scans and iterator‑based compute primitives, as described in its GitHub repository.

**「Impact」** If the claimed performance holds, developers of data‑intensive applications could offload large JSON workloads to GPUs, reducing CPU load and energy consumption. However, community feedback indicates that for small documents the GPU overhead may outweigh benefits, so the technique is most useful for large files or batched processing where the result remains on the GPU.

**「Community Discussion」** Commenters noted that StringZilla already offers GPU backends, cuJSON provides a similar parser, and that the practical benefit depends on the size of the JSON and whether the result stays on the GPU. One user highlighted that the algorithm is a good illustration of parallel prefix sums applied to parsing.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/friendlymatthew/gpgpujson">GitHub - friendlymatthew/gpgpujson: general purpose GPU JSON ...</a></li>
<li><a href="https://www.startuphub.ai/ai-news/technology/2026/a-rust-library-takes-json-parsing-to-the-gpu">A Rust library takes JSON parsing to the GPU | StartupHub.ai</a></li>
<li><a href="https://github.com/friendlymatthew/pleasant">GitHub - friendlymatthew/pleasant: iterator based GPU ...</a></li>
<li><a href="https://github.com/AutomataLab/cuJSON">AutomataLab / cuJSON : cuJSON : A Highly Parallel JSON Parser for...</a></li>

</ul>
</details>

**Tags**: `#GPU`, `#JSON parsing`, `#Performance engineering`

---

<a id="item-tech-news-3"></a>
### [Nvidia AI chips now use up to 9% of global EUV capacity](https://epoch.ai/data-insights/nvidia-euv-capacity-share) ⭐️ 8.0/10

Nvidia’s AI chips now consume 6–9% of worldwide EUV lithography capacity in 2026, up from roughly 1% in 2023. This steep rise in the share of the limited EUV output devoted to Nvidia’s AI workloads indicates that future AI chip production will increasingly hinge on the growth of ASML’s EUV output.

hackernews · acossta · Dec 27, 13:29 · [Discussion](https://news.ycombinator.com/item?id=51073598)

**「Background」** EUV lithography machines, which enable the smallest transistor features, are produced exclusively by Dutch company ASML. These machines are essential for manufacturing advanced chips at scale.

**「Impact」** The growing dependence on EUV capacity could lengthen lead times and raise costs for AI chip makers, potentially slowing the rollout of new AI hardware and tightening supply chain resilience.

**「Community Discussion」** Commenters noted that the concentration of EUV production in a single Dutch firm creates a single point of failure, and speculated about future supply dynamics and the role of alternative technologies.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/ASML">ASML - Wikipedia</a></li>
<li><a href="https://ru.wikipedia.org/wiki/ASML">ASML — Википедия</a></li>

</ul>
</details>

**Tags**: `#AI hardware`, `#semiconductor manufacturing`, `#EUV lithography`, `#supply chain`

---

<a id="item-tech-news-4"></a>
### [SK Hynix Accelerates HBM4E Production with 32 GB 8‑Layer Variant](https://www.bloomberg.com/news/articles/2026-12-27/sk-hynix-starts-mass-output-of-hbm4e-early-amid-samsung-rivalry) ⭐️ 8.0/10

SK Hynix announced that it has begun mass‑producing its next‑generation HBM4E memory, with the 8‑layer 32 GB variant entering production ahead of schedule. The chips use a sixth‑generation 10 nm DRAM process, a 12 nm substrate, and Advanced MR‑MUF packaging, delivering over 16 Gbps per pin and more than 20 % higher energy efficiency than HBM4. SK Hynix had already shipped samples of a 12‑layer 48 GB version in June, and the early launch is seen as a strategic move to compete with Samsung.

telegram · zaihuapd · Dec 27, 06:06

**「Background」** HBM4E is the next‑generation high‑bandwidth memory designed for AI and machine‑learning workloads, succeeding the HBM4 standard that offers high data rates and low power consumption.

**「Impact」** The early availability of the 32 GB HBM4E variant gives system designers and AI accelerator developers a new, more efficient memory option, potentially accelerating product development cycles and strengthening SK Hynix’s position against competitors such as Samsung.

**Tags**: `#Hardware`, `#AI Accelerators`, `#Memory`, `#Semiconductors`

---

<a id="item-tech-news-5"></a>
### [Seoul University Professor Stops Using Claude After Suspected Leak](https://www.yna.co.kr/view/AKR20261224165100017) ⭐️ 8.0/10

Seoul University computational biology professor Martin Steinegger announced he would no longer use Anthropic’s Claude after suspecting that unpublished research ideas he entered into the model had been leaked via an email from Anthropic staff. He said the content of the email overlapped with the ideas discussed in Claude, though he could not prove causation. The incident highlights concerns about data privacy when using proprietary LLMs for confidential research.

telegram · zaihuapd · Dec 27, 08:45

**「Background」** Computational biology applies computational methods to study biological systems, from cellular signaling to protein interactions, and is a field in which researchers often handle sensitive, unpublished data.

**「Impact」** The incident may prompt researchers and institutions to reconsider using proprietary LLMs such as Claude for confidential or unpublished work, potentially shifting toward open‑source or on‑premise solutions.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Computational_biology">Computational biology - Wikipedia</a></li>

</ul>
</details>

**Tags**: `#AI ethics`, `#large language models`, `#data privacy`, `#computational biology`

---

<a id="item-tech-news-6"></a>
### [Trump Declines to Sign Chip Export Control Bill; It Becomes Law on Jan 1, 2027](https://apnews.com/article/trump-china-chips-nvidia-controls-c71d4ef00d5decd2a4ab04734edd265d) ⭐️ 8.0/10

President Trump declined to sign the Export Controls Modernization Act of 2026, citing unnecessary harm to U.S.–China relations, but also refused to veto it. The bill will automatically take effect on January 1 2027, imposing federal‑law limits on the export of high‑performance AI chips and related technologies to China. It codifies performance thresholds, expands supply‑chain controls, and raises penalties for violations.

telegram · zaihuapd · Dec 28, 01:01

**「Background」** The Export Controls Modernization Act of 2026 expands U.S. export restrictions on advanced semiconductors and AI chips, particularly targeting China.

**「Impact」** Once the bill becomes law, U.S. exporters will need to obtain licenses for certain AI chips and related components destined for China, and penalties for non‑compliance will increase to up to $1.2 million per violation or four times the transaction value.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Export_Controls_Modernization_Act_of_2026">Export Controls Modernization Act of 2026 - Wikipedia</a></li>

</ul>
</details>

**Tags**: `#chip export controls`, `#AI hardware`, `#semiconductor policy`, `#US-China tech relations`

---

<a id="item-tech-news-7"></a>
### [Agent‑Sprite‑Forge: AI‑powered 2D Game Asset Pipeline](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

Agent‑Sprite‑Forge introduces an AI‑based pipeline that uses agent skills to transform user requests into 2D game art, including characters, moves, maps, and complete browser‑playable games. The tool is written in Python and has attracted 9,203 GitHub stars, with 770 new stars today.

github · 0x0funky · Dec 28, 02:44

**「Background」** The project builds on recent advances in generative AI for visual content, applying them to game development by automating the creation of 2D assets and game logic.

**Tags**: `#AI-generated content`, `#game development`, `#Python`, `#generative AI`

---

<a id="item-tech-news-8"></a>
### [Agent-Reach CLI for fee‑free web browsing by AI agents](https://github.com/Panniantong/Agent-Reach) ⭐️ 7.0/10

Agent‑Reach is a Python CLI that lets AI agents read and search Twitter, Reddit, YouTube, GitHub, Bilibili, and XiaoHongShu without paying for API access, enabling developers to add internet browsing to agents at zero cost.

github · Panniantong · Dec 28, 02:44

**「Background」** The tool is built in Python and offers a single command‑line interface to scrape and search multiple major web services, eliminating the need for paid API tokens.

**「Impact」** Developers can integrate real‑time web browsing into AI agents without incurring API fees, reducing development cost and simplifying deployment.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/Panniantong/Agent-Reach">GitHub - Panniantong/ Agent - Reach : Give your AI agent eyes to see...</a></li>
<li><a href="https://codebrowser.org/github/panniantong-agent-reach/">Panniantong/ Agent - Reach GitHub Repository - Stars... - Code Browser</a></li>

</ul>
</details>

**Tags**: `#AI agents`, `#web integration`, `#Python`, `#CLI`, `#internet search`

---

<a id="item-tech-news-9"></a>
### [Moltskin‑Browser: Anti‑Detect Chromium Browser for AI Agents](https://github.com/yushui2022/Moltskin-Browser) ⭐️ 7.0/10

The yushui2022/Moltskin‑Browser repository was added to GitHub’s trending list, offering an open‑source anti‑detect Chromium browser tailored for AI agents. The tool provides isolated profiles, proxy support, and a local runtime, and is written in Python. It has attracted 1,242 stars, with 227 new stars today, indicating growing interest among developers building automation and privacy‑focused AI workflows.

github · yushui2022 · Dec 28, 02:44

**「Background」** Anti‑detect browsers modify browser fingerprints to avoid detection by tracking systems, and are often used by AI agents that need to browse the web without being blocked.

**Tags**: `#browser automation`, `#anti-detect`, `#AI agents`, `#Chromium`

---

<a id="item-tech-news-10"></a>
### [Asahi Linux 7.4 Adds M5 Support and M3 KVM Virtualization](https://asahilinux.org/2026/12/progress-report-7-4/) ⭐️ 7.0/10

Asahi Linux 7.4 has been released, adding support for Apple M5 hardware via new DeviceTrees, introducing M3 KVM virtualization, and fixing M1 audio issues. The release also includes upstreaming of patches and contributions from Yureka and Michael Reeves.

hackernews · hjun1052 · Dec 27, 10:13 · [Discussion](https://news.ycombinator.com/item?id=51072336)

**「Background」** Asahi Linux is a volunteer project that ports the Linux kernel to Apple Silicon Macs, started by Hector Martin.

**「Impact」** Developers can now test Apple M5 hardware and M3 KVM virtualization on Linux 7.4, enabling more realistic development and testing of Apple Silicon features.

**「Community Discussion」** Users praise the detailed reverse engineering but some still wait for Touch ID support before installing.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Asahi_Linux">Asahi Linux - Wikipedia</a></li>

</ul>
</details>

**Tags**: `#Asahi Linux`, `#Apple Silicon`, `#OS Development`, `#Reverse Engineering`

---

<a id="item-tech-news-11"></a>
### [Google Antigravity Enables Direct Cloud Deployment for All Users](https://x.com/_mohansolo/status/2136898716070227969) ⭐️ 7.0/10

Google Antigravity now lets all users deploy applications directly to Google Cloud services such as Cloud Run, Firestore, and Google Login without any local cloud tool configuration. Eligible Google AI Pro or Ultra accounts can publish up to ten online apps for free, with no credit‑card requirement.

telegram · zaihuapd · Dec 27, 03:00

**「Background」** Antigravity 2.0, released earlier this year, introduced a desktop application and SDK that allow developers to build with AI; it is already used by more than 100,000 Googlers daily.

**「Impact」** Users with qualifying AI Pro or Ultra accounts can now deploy up to ten applications to the cloud at no cost, eliminating the need for local configuration or credit‑card verification.

<details><summary>References</summary>
<ul>
<li><a href="https://www.linkedin.com/posts/google_we-tasked-varun-mohan-google-deepmind-director-activity-7465483768426942464-racT">We tasked Varun Mohan , Google DeepMind Director of Engineering...</a></li>
<li><a href="https://yuphora.com/news/google-antigravity-varun-mohan-interview-agents">Google says over 100,000 staff build with Antigravity daily</a></li>

</ul>
</details>

**Tags**: `#cloud-deployment`, `#google-cloud`, `#serverless`, `#ai-tools`, `#low-code`

---

<a id="item-tech-news-12"></a>
### [Kawasaki CEO says humanoid robots ill‑suited for factory mass production](https://www.ft.com/content/b60effa4-4885-4f2b-856d-54e16a80b160) ⭐️ 7.0/10

Kawasaki CEO Yasuhiko Hashimoto says humanoid robots are overhyped and not ready for mass‑production lines, noting no examples of humanoids in real mass‑production work. He calls the competition to deploy humanoids in factories “almost meaningless” and says Kawasaki will instead develop job‑specific robots for its aircraft, helicopter, and shipbuilding plants, testing and improving efficiency before selling the technology to other firms.

telegram · zaihuapd · Dec 27, 09:06

**「Background」** The claim echoes earlier reports that only a small fraction of humanoid robots shipped in 2026 entered manufacturing, and that developers have mistakenly believed general‑purpose robots could outperform specialized hardware on production lines. Kawasaki is building job‑specific machines, such as a magnetic four‑legged welder for its shipyards, and plans a dog‑shaped home robot for older people in 2028.

**「Impact」** Kawasaki’s position may shift industry focus toward specialized robotic solutions rather than general‑purpose humanoids for factory automation, potentially influencing procurement decisions and R&amp;D priorities of other manufacturers.

<details><summary>References</summary>
<ul>
<li><a href="https://www.ft.com/content/b60effa4-4885-4f2b-856d-54e16a80b160?syn-25a6b1a6=1">Forget humanoids for routine factory work, says Japanese ...</a></li>
<li><a href="https://robotsforthat.com/news/kawasaki-ceo-humanoids-almost-meaningless-mass-production-ft/">Kawasaki CEO: humanoids &quot;almost meaningless&quot; for factories</a></li>
<li><a href="https://startupfortune.com/kawasaki-ceo-calls-humanoid-robots-almost-meaningless-for-mass-production/">Kawasaki CEO calls humanoid robots almost meaningless for ...</a></li>

</ul>
</details>

**Tags**: `#robotics`, `#manufacturing`, `#AI`

---

<a id="item-tech-news-13"></a>
### [DeepMind Adds Cryptanalysis Safeguards to Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) ⭐️ 7.0/10

Google DeepMind has begun deploying cryptanalysis safeguards on its latest Gemini models, Carbon and Neon, to block requests that could weaken widely used cryptographic schemes. The safeguards are part of an updated policy that prohibits using Gemini to break encryption, while still allowing developers to use the models for post‑quantum migration, security audits, teaching, and mathematical proof generation.

telegram · zaihuapd · Dec 27, 16:20

**「Background」** The safeguards are a response to growing concerns about AI models being used to analyze or break cryptographic protocols, following a U.S. agency’s December 2 call to accelerate migration to post‑quantum encryption.

**「Impact」** Developers who rely on Gemini for cryptographic analysis will find that most requests aimed at breaking encryption are now blocked, though the service remains usable for code migration to post‑quantum schemes, security reviews, and educational purposes. The policy may also produce false positives, which DeepMind is working to reduce.

<details><summary>References</summary>
<ul>
<li><a href="https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/">Dedicated cryptanalysis safeguards for Gemini - deepmind.google</a></li>

</ul>
</details>

**Tags**: `#AI safety`, `#cryptography`, `#Gemini`, `#post-quantum encryption`

---

<a id="item-tech-news-14"></a>
### [Japan Low‑Speed Driverless Cars Exempt from Steering Wheel Requirement](https://claypier.com/mlit-driverless-vehicle-safety-standards) ⭐️ 7.0/10

Japan's Ministry of Land, Infrastructure, Transport and Tourism revised vehicle safety standards on Dec 25, exempting steering wheels, pedals, and rearview mirrors from low‑speed driverless cars \(≤6 km/h\) starting Dec 27. The exemption applies only to vehicles without a driver seat; collision‑occupant‑protection standards remain for cargo trucks, passenger cars, and buses. The revision also adopts UN 3rd‑ and 4th‑level autonomous standards, requiring safety at least equal to a cautious human driver, with new‑model compliance from Jan 30 2027 and existing‑model compliance from Sep 1 2028.

telegram · zaihuapd · Dec 28, 02:34

**「Background」** Japan had previously mandated that all driverless vehicles include a steering wheel, pedals, and rearview mirrors, and had not yet adopted the UN 3rd‑ and 4th‑level autonomous safety framework.

**「Impact」** Automotive manufacturers targeting the Japanese market can now omit steering wheels and pedals in low‑speed driverless vehicles, potentially lowering weight and cost, but must still meet collision‑occupant‑protection for cargo trucks and comply with UN 3rd/4th‑level safety requirements from 2027 onward.

**Tags**: `#autonomous vehicles`, `#regulation`, `#safety standards`, `#Japan`, `#AI`

---

<a id="item-tech-news-15"></a>
### [Python library linkedin-skills: Claude-powered LinkedIn automation](https://github.com/sergebulaev/linkedin-skills) ⭐️ 6.0/10

A new Python library, linkedin-skills, offers 12 Claude-based skills that generate LinkedIn posts, comments, analyze feeds, and build publishing cadences—all from the terminal. The open‑source project, hosted on GitHub, has already attracted 8,149 stars and 675 stars today, and is released under an MIT license. It is designed for developers and content engineers who want to automate LinkedIn content creation using Anthropic’s Claude model.

github · sergebulaev · Dec 28, 02:44

**「Background」** Claude is a large language model developed by Anthropic, a public‑benefit corporation that trains its models on vast datasets to learn problem‑solving strategies. The model is designed to be safe and trustworthy, and Anthropic publishes research on its inner workings.

**「Impact」** Developers can now script LinkedIn content creation directly from the terminal, reducing manual effort and enabling consistent posting schedules. The library’s MIT license allows easy integration into existing Python workflows.

<details><summary>References</summary>
<ul>
<li><a href="https://tomoris.com/en/lexikon/claude">Claude ( Anthropic ): Models , Use, Data Protection | TOMORIS</a></li>
<li><a href="https://www.anthropic.com/research/tracing-thoughts-language-model">Tracing the thoughts of a large language model \ Anthropic</a></li>
<li><a href="https://www.linkedin.com/top-content/artificial-intelligence/understanding-ai-systems/understanding-anthropic-claude-ai/">Understanding Anthropic Claude AI</a></li>

</ul>
</details>

**Tags**: `#AI-generated content`, `#Claude`, `#Python`, `#Developer tools`, `#Social media automation`

---

<a id="item-tech-news-16"></a>
### [google-gemini/demolab: Open-source tools for reproducing Gemini model demos](https://github.com/google-gemini/demolab) ⭐️ 6.0/10

The \`google-gemini/demolab\` repository has surged in popularity on GitHub, gaining 504 stars in a single day to reach 11,359 total stars. It offers a collection of JavaScript-based skills, prompts, and scripts intended to help developers build and reproduce demonstrations of Google's Gemini multimodal large language models.

github · google-gemini · Dec 28, 02:44

**「Background」** Google Gemini is a multimodal large language model developed by Google DeepMind capable of processing and reasoning over text, images, audio, video, and code. The \`demolab\` repository leverages this model to provide reproducible examples for developers.

**「Impact」** Developers can more easily prototype and test interactions with Google's Gemini models using the provided scripts and prompts, accelerating the development of AI applications.

<details><summary>References</summary>
<ul>
<li><a href="https://grokipedia.com/page/Gemini">Google Gemini (language model)</a></li>
<li><a href="https://deepmind.google/models/gemini/">Gemini — Google DeepMind</a></li>

</ul>
</details>

**Tags**: `#AI`, `#Machine Learning`, `#Open Source`, `#Google Gemini`, `#JavaScript`

---

<a id="item-tech-news-17"></a>
### [New reduced-round collision attacks on SHA-512](https://eprint.iacr.org/2026/3595) ⭐️ 6.0/10

A new paper reports improved collision attacks on reduced-round SHA-512, demonstrating practical collisions down to 38 steps with a computational cost of approximately 2^53.58 compressions. This represents a significant reduction from the 2^99 cost reported for the same step count in 2024, though the full 80-step SHA-512 algorithm remains unbroken. The authors also note that the methods apply to SHA-256 with 38-39 steps.

hackernews · quantumauditlab · Dec 27, 11:10 · [Discussion](https://news.ycombinator.com/item?id=51072633)

**「Background」** SHA-512 is an 80-step cryptographic hash function that has remained secure against full collision attacks for 25 years, unlike MD5 and SHA-1 which were broken within a decade of publication. Recent research has progressively lowered the number of steps required for practical collision attacks, moving from 28 steps in 2024 to 38 steps in the current report.

**「Impact」** Security engineers should note that while the full SHA-512 function is not currently threatened, the rapid decrease in attack complexity for reduced rounds suggests that security margins for SHA-2 family algorithms may be eroding faster than previously assumed. Organizations relying on SHA-512 for long-term security should monitor further reductions in step counts and consider the implications for their cryptographic assumptions.

**「Community Discussion」** Commenters highlight a sharp increase in computational cost between 38 and 39 steps, where work jumps from 2^53.58 to 2^93.01 compressions, indicating a potential barrier to further progress. Some argue that the rapid improvement in attack efficiency, potentially accelerated by AI, warrants favoring cryptographic algorithms with larger security margins, while others emphasize that the full 80-step algorithm remains far from practical attack range.

**Tags**: `#cryptography`, `#security`, `#hash-functions`, `#research`

---

<a id="item-tech-news-18"></a>
### [40th Chaos Communication Congress Announced](https://events.ccc.de/congress/2026/infos/startpage.html) ⭐️ 6.0/10

The 40th Chaos Communication Congress \(40c3\) is scheduled to take place in 2026, featuring a program that includes talks on routing, fuzzing, and formal verification. The event will be accessible via livestreams hosted at streaming.media.ccc.de. This announcement serves as a timely notice for attendees and remote viewers interested in software engineering and security topics.

hackernews · sebastian\_z · Dec 27, 15:05 · [Discussion](https://news.ycombinator.com/item?id=51074580)

**「Background」** The Chaos Communication Congress is an annual event organized by the Chaos Computer Club, a German hackerspace and advocacy group. It is widely recognized in the technology community for its focus on computer security, privacy, and digital rights, often featuring cutting-edge research and practical demonstrations.

**「Community Discussion」** Community members expressed anticipation for specific talks, including "Routing ohne CPU," "Fuzzing is not dead," and "Formal verification in Lean." Some users noted a perceived decline in the selection of interesting talks over the years, while others shared direct links to the livestreams and specific sessions they plan to watch.

**Tags**: `#software engineering`, `#security`, `#formal verification`, `#conference`

---

<a id="item-tech-news-19"></a>
### [AI debt insurance costs hit record high](https://www.ft.com/content/919bc3ef-13a5-41d0-8871-afe4666240de) ⭐️ 6.0/10

AI debt insurance costs have surged to a record level, signaling increased financial risk associated with AI deployments. The specific premiums and market conditions driving this increase are not detailed in the available source material.

hackernews · cs702 · Dec 27, 19:28 · [Discussion](https://news.ycombinator.com/item?id=51077249)

**「Market context」** The rise in insurance costs reflects growing concerns over the financial liabilities and operational risks inherent in deploying artificial intelligence systems. This trend aligns with broader market adjustments as institutions seek to hedge against potential losses from AI-related incidents.

**「User reactions」** Community members compared the current AI insurance trends to the Great Financial Crisis, noting that bank CDS spreads had previously topped out at over 400 basis points. Some users reported personal experiences with insurance policy changes, such as the exclusion of cyber incident coverage, while others speculated on the future pricing of cyber threat insurance.

**Tags**: `#AI`, `#insurance`, `#risk-management`, `#technology-industry`, `#software-engineering`

---

<a id="item-tech-news-20"></a>
### [Anthropic launches custom home-screen widgets for Claude](https://www.wired.com/story/its-official-im-a-widget-guy-now-anthropic-claude/) ⭐️ 6.0/10

Anthropic has introduced a custom widget feature for Claude that allows users to generate and add interactive components to their mobile home screens. The feature, built on Claude's Artifacts capability, is currently in testing on both iOS and Android and is restricted to paid subscribers with plans starting at $20 per month. Users can prompt Claude to create widgets that aggregate data from specific sources, such as tracking the latest videos from multiple YouTube channels.

telegram · zaihuapd · Dec 27, 11:42

**「Background」** This release extends Claude's existing Artifacts feature, which previously allowed the model to generate standalone code and content, into a persistent mobile interface element. By enabling these generated components to function as home-screen widgets, Anthropic is integrating its large language model directly into the mobile operating system's user interface.

**「Impact」** Developers and power users should note that the feature has significant performance and compatibility limitations, including a 30-minute generation time per widget and a restriction that each widget can only connect to a single application. Additionally, the feature consumes the user's standard usage quota and currently blocks integration with certain sensitive applications.

**Tags**: `#AI assistants`, `#mobile development`, `#product feature`

---

<a id="item-tech-news-21"></a>
### [ByteDance's PineDrama hits US top 5 and 100M downloads](https://www.theinformation.com/articles/bytedance-bets-microdramas-next-global-hit) ⭐️ 6.0/10

ByteDance's overseas micro-drama app PineDrama has reached the top five of the US free iPhone app chart and surpassed 100 million cumulative downloads. Launched in January 2026, the app offers 1–3 minute episodes for free, monetized through advertising, and allows users to log in via TikTok. As of late December, it ranked fifth in the US free chart, behind only ChatGPT among the top apps. Sensor Tower data indicates approximately 7 million daily active users as of September, with over 14 million downloads in November alone.

telegram · zaihuapd · Dec 28, 01:49

**「Background」** PineDrama is ByteDance's entry into the global micro-drama market, modeled after its domestic app Hongguo Short Drama. The app competes with established players like ReelShort and DramaBox, which together hold a significant share of the estimated $3.6 billion overseas micro-drama market revenue in 2026. Unlike its competitors, PineDrama utilizes a free, ad-supported model rather than a subscription or pay-per-episode structure.

**「Impact」** PineDrama's rapid growth challenges the dominant paid models of ReelShort and DramaBox, potentially shifting the overseas micro-drama market toward ad-supported monetization. Developers and advertisers in the vertical video space may need to adjust strategies to accommodate this new, high-volume free tier competitor.

<details><summary>References</summary>
<ul>
<li><a href="https://lens.streaming-radar.com/best-vertical-drama-apps">Best Short Drama Apps 2026 : Free and Paid, Compared</a></li>
<li><a href="https://www.admapix.com/blog/ad-intelligence/pinedrama-ad-strategy-2026">PineDrama Ad Strategy 2026 : The Short- Drama Flood... | AdMapix</a></li>

</ul>
</details>

**Tags**: `#bytedance`, `#mobile-apps`, `#media-streaming`, `#advertising`, `#tech-industry`

---

## Financial News

<a id="item-finance-news-1"></a>
### [China Industrial Profits Surge 14.8% in First 11 Months of 2026](https://www.peopleapp.com/column/30053859878-500007847075) ⭐️ 8.0/10

China’s industrial enterprises’ profits rose 14.8% year‑over‑year in the first 11 months of 2026, with electronics equipment manufacturers’ profits doubling \(103.1% increase\).

telegram · zaihuapd · Dec 27, 04:27

**「Background」** The National Bureau of Statistics said AI‑related equipment demand has boosted industrial profits, with November profits up 4.9% YoY.

<details><summary>References</summary>
<ul>
<li><a href="http://www3.xinhuanet.com/fortune/20261227/904b69f70bac4a5bb8c01d45c6ac970b/c.html">国家统计局工业司首席统计师于卫宁解读2026年1—11月份工业企业利润数...</a></li>

</ul>
</details>

**Tags**: `#China economy`, `#Industrial profit`, `#Electronics sector`, `#Macroeconomic data`

---
{% endraw %}
