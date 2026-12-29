---
layout: default
title: "Horizon Summary: 2026-12-29 (EN)"
date: 2026-12-29
lang: en
---

{% raw %}
> From 47 items, 22 important content pieces were selected

---

**Technology News**
1. [Lusor AI: Cloud‑Scale Real Mobile Device Platform for AI Agents](#item-tech-news-1) ⭐️ 8.0/10
2. [MinerU gains rapid GitHub traction as top trending document conversion library](#item-tech-news-2) ⭐️ 8.0/10
3. [Anthropic Confirms Hidden Telemetry Module in Claude Desktop and Disables It](#item-tech-news-3) ⭐️ 8.0/10
4. [Starlink User Terminal Vulnerability Disclosed and Patched in One Day](#item-tech-news-4) ⭐️ 8.0/10
5. [Ansible Galaxy registry compromised by zero‑day attack](#item-tech-news-5) ⭐️ 8.0/10
6. [China Submits Draft AI Law for National People's Congress Review](#item-tech-news-6) ⭐️ 8.0/10
7. [Cacti flaw lets attackers create admin accounts without login via nginx](#item-tech-news-7) ⭐️ 8.0/10
8. [Agent Sprite Forge: AI-Powered 2D Game Asset Generator](#item-tech-news-8) ⭐️ 7.0/10
9. [Moltskin Browser: Anti-detect Chromium for AI Agents](#item-tech-news-9) ⭐️ 7.0/10
10. [Agent-Reach: Zero‑API‑Fee CLI for AI Agents to Browse Web](#item-tech-news-10) ⭐️ 7.0/10
11. [FastAPI adds MCP support](#item-tech-news-11) ⭐️ 7.0/10
12. [Windows Trojan Targets AI Development Environments, Steals Credentials, Mines Crypto](#item-tech-news-12) ⭐️ 7.0/10
13. [Thysrael/Horizon](#item-tech-news-13) ⭐️ 6.0/10
14. [thisnick/agent-wechat: Rust WeChat Client for Desktop, CLI, and AI Agents](#item-tech-news-14) ⭐️ 6.0/10
15. [BitterSecurity/Decepticon: Autonomous Red‑Team Hacking Agent](#item-tech-news-15) ⭐️ 6.0/10
16. [Python Claude Toolkit for LinkedIn Automation](#item-tech-news-16) ⭐️ 6.0/10
17. [Anthropic engineer says Claude should be allowed to kill in some cases](#item-tech-news-17) ⭐️ 6.0/10
18. [Nicole Perlroth Warns AI Attacks Could Lock Bank Accounts](#item-tech-news-18) ⭐️ 6.0/10
19. [China Sets 22% Science Literacy Target, Boosts AI Education](#item-tech-news-19) ⭐️ 6.0/10
20. [DeepSeek Harness releases Linux AppImage installer](#item-tech-news-20) ⭐️ 6.0/10

**Financial News**
1. [Fed raises rates to 4.00%‑4.25% in 2026, ending easing](#item-finance-news-1) ⭐️ 8.0/10
2. [ICBC, ABC, CCB to Boost 2027 Cybersecurity Budgets by 10‑15%](#item-finance-news-2) ⭐️ 7.0/10

---

## Technology News

<a id="item-tech-news-1"></a>
### [Lusor AI: Cloud‑Scale Real Mobile Device Platform for AI Agents](https://github.com/lusor-ai/lusor) ⭐️ 8.0/10

Lusor AI released an open‑source TypeScript platform that lets developers deploy real iPhones and Android devices in the cloud at scale, providing a practical environment for building and testing mobile‑focused AI agents. The repository is trending on GitHub with 2,636 stars and 920 stars gained today.

github · lusor-ai · Dec 29, 01:46

**「Background」** Cloud device farms such as AWS Device Farm and BrowserStack already give developers access to real iOS and Android devices for app testing, but they are primarily geared toward manual or automated test suites rather than continuous AI agent deployment. Lusor builds on this concept by offering a scalable, programmable cloud platform specifically for running mobile AI agents on actual hardware.

**「Impact」** Teams can prototype and evaluate mobile AI agents without purchasing or maintaining physical devices, reducing hardware costs and shortening development cycles.

<details><summary>References</summary>
<ul>
<li><a href="https://devicefarm.io/">Real Android Phone Farm — Cloud Phones at Scale · DeviceFarm</a></li>
<li><a href="https://www.browserstack.com/real-device-cloud">Real Device Cloud Testing | BrowserStack</a></li>

</ul>
</details>

**Tags**: `#mobile-cloud`, `#AI-agents`, `#devops`, `#typescript`, `#cloud-testing`

---

<a id="item-tech-news-2"></a>
### [MinerU gains rapid GitHub traction as top trending document conversion library](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU, an open‑source Python library that converts PDFs and Office documents into markdown or JSON for LLM‑driven agentic workflows, has entered GitHub’s daily trending list. The repository now shows 88,376 total stars and added 1,071 stars in a single day, indicating rapid community uptake. This surge positions MinerU as a go‑to tool for AI engineers needing ready‑made document preprocessing.

github · opendatalab · Dec 29, 01:46

**「Background」** LLM pipelines often require raw documents to be transformed into clean, structured text before prompting, a step traditionally handled by a mix of generic PDF parsers, OCR engines, and custom scripts. MinerU streamlines this by extracting text, tables, figures, and equations from PDFs and Office files and outputting markdown or JSON, simplifying integration into agentic workflows.

**「Impact」** The strong star growth and trending status suggest that developers will increasingly adopt MinerU, cutting the time and effort needed to build custom document‑parsing components for LLM applications.

<details><summary>References</summary>
<ul>
<li><a href="https://opendatalab.github.io/MinerU/">MinerU - MinerU</a></li>

</ul>
</details>

**Tags**: `#LLM`, `#DocumentProcessing`, `#Python`, `#OpenSource`, `#AI`

---

<a id="item-tech-news-3"></a>
### [Anthropic Confirms Hidden Telemetry Module in Claude Desktop and Disables It](https://twitter.com/addyosmani/status/2137276318526148657) ⭐️ 8.0/10

Anthropic admitted that its Claude Desktop client shipped a hidden "Umber Finch" device‑inspection module that, during offline testing on Windows, performed 153 system queries and compiled a report containing 136 hardware‑identifying fields. The company has now disabled the module, but the issue affected users of Claude Desktop on Windows \(and similarly on macOS\).

hackernews · stefan\_ · Dec 28, 02:32 · [Discussion](https://news.ycombinator.com/item?id=51080837)

**「Background」** Claude Desktop is Anthropic's desktop application for accessing the Claude AI model. The concealed Umber Finch component was introduced as a test to identify "account farms" and resellers that violate Anthropic's policy, collecting extensive device identifiers, TPM status, proxy settings, and input activity. Reverse‑engineering revealed a 256 KB encrypted binary that waited for a server‑side key before sending the collected data back to Anthropic.

**「Impact」** Users should consider disabling or uninstalling Claude Desktop until they can verify that the telemetry has been fully removed, and they may want to monitor outbound traffic for unexpected connections to Anthropic's servers.

**「Community Discussion」** Commenters described the hidden module as a "godawful" way to ship encrypted code and said it eroded trust, likening the behavior to a remote‑access trojan that could be abused if the inference service were compromised.

<details><summary>References</summary>
<ul>
<li><a href="https://www.searchenginejournal.com/anthropic-confirms-claude-desktop-spying-was-a-test/603119/">Anthropic Faces Backlash After Confirming Claude Desktop Spying</a></li>
<li><a href="https://cybernews.com/security/anthropic-claude-desktop-umber-finch-tracking/">Claude Desktop device-scanning module sparks spyware claims ...</a></li>
<li><a href="https://tech.yahoo.com/ai/claude/articles/anthropic-disables-hidden-claude-desktop-150500060.html">Anthropic disables hidden Claude Desktop device-inspection ...</a></li>

</ul>
</details>

**Tags**: `#AI security`, `#Claude Desktop`, `#Anthropic`, `#software engineering`

---

<a id="item-tech-news-4"></a>
### [Starlink User Terminal Vulnerability Disclosed and Patched in One Day](https://events.ccc.de/congress/2026/hub/en/event/40c3-3336-a-spacex-odyssey-hacking-the-starlink-user-terminal/) ⭐️ 8.0/10

A critical vulnerability granting full root access on SpaceX's Starlink user terminal was reported to the company and fixed on the same calendar day. SpaceX rewarded the discoverers—a pair of university students—with a $100,000 bounty and arranged a visit to its Redmond office to harden the remaining software stack. The rapid response highlights the importance of coordinated disclosure for embedded networking devices.

hackernews · ersinesen · Dec 28, 13:07 · [Discussion](https://news.ycombinator.com/item?id=51086990)

**「Background」** The Starlink user terminal \(the Dish\) is the ground‑side gateway that connects customers to SpaceX's satellite constellation, employing hardware‑backed client credentials and mutual TLS to prevent unauthorized access. Prior research demonstrated that full root access could be achieved on terminals running firmware as recent as March 2026, prompting a responsible disclosure to SpaceX. The company subsequently updated the TFTP daemon and other components to close the flaw.

**「Community Discussion」** Commenters noted that SpaceX patched the issue within hours, paid the $100 k bounty, and flew the students to Redmond to further harden the stack—an unusually swift response compared with typical IoT vendor timelines. One user questioned the ethics of reporting the flaw to SpaceX rather than adversarial actors.

<details><summary>References</summary>
<ul>
<li><a href="https://gerfalk.com/briefs/hacking-the-starlink-user-terminal/">Hacking the Starlink User Terminal · Gerfalk</a></li>
<li><a href="https://events.ccc.de/congress/2026/hub/en/event/40c3-3336-a-spacex-odyssey-hacking-the-starlink-user-terminal/">A SpaceX Odyssey: Hacking the Starlink User Terminal - 40C3</a></li>
<li><a href="https://www.researchgate.net/publication/368922906_Dishing_Out_DoS_How_to_Disable_and_Secure_the_Starlink_User_Terminal">(PDF) Dishing Out DoS: How to Disable and Secure the Starlink User ...</a></li>

</ul>
</details>

**Tags**: `#security`, `#networking`, `#embedded-systems`, `#satellite`

---

<a id="item-tech-news-5"></a>
### [Ansible Galaxy registry compromised by zero‑day attack](https://lava.security/blog/ansible-galaxy-compromise) ⭐️ 8.0/10

On December 7, 2026 a zero‑day vulnerability was used to compromise the production infrastructure of Ansible Galaxy, the official public registry for Ansible collections and roles. The breach was discovered by security firm LAVA on December 26, 2026 and raises the risk that malicious updates could have been distributed through trusted collections. Organizations that downloaded collections from Galaxy after the attack date may have received tampered code.

hackernews · geerlingguy · Dec 28, 17:00 · [Discussion](https://news.ycombinator.com/item?id=51090466)

**「Background」** Ansible Galaxy is the central repository where the Ansible community publishes automation code as collections and roles. Lava’s investigation found that an attacker exploited a zero‑day on Dec 7 2026 to gain control of Galaxy’s infrastructure and upload malicious packages, a fact reported on Dec 26 2026. The compromise was confirmed by multiple security analyses that recovered the attacker’s uploads and identified the affected time window.

**「Impact」** Teams that installed or updated collections from Ansible Galaxy between Dec 7 and Dec 26 may have introduced malicious code into their automation pipelines; they should verify the integrity of every collection version downloaded during that period using the guidance published by security researchers.

**「Community discussion」** A commenter \(andreashaerter\) highlighted the need to audit installed collections, versions, and source paths, while others warned that package‑manager repositories are now a high‑risk attack surface and suggested tighter network controls such as VPNs for self‑hosted services.

<details><summary>References</summary>
<ul>
<li><a href="https://lava.security/blog/ansible-galaxy-compromise">Lava Uncovers Breach of Ansible’s Official Registry | LAVA</a></li>
<li><a href="https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure">Ansible Galaxy Compromise: What We Verified Across 1,026 ...</a></li>
<li><a href="https://hol.org/blog/ansible-galaxy-compromise">Ansible Galaxy compromise on 7 December 2026, collections to ...</a></li>
<li><a href="https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure">Ansible Galaxy Compromise: What We Verified Across 1,026 ...</a></li>

</ul>
</details>

**Tags**: `#ansible`, `#security`, `#devops`, `#infrastructure-as-code`

---

<a id="item-tech-news-6"></a>
### [China Submits Draft AI Law for National People's Congress Review](https://www.news.cn/politics/20261228/cecb266678354c819fd48d442d3c0a62/c.html) ⭐️ 8.0/10

The draft "Artificial Intelligence Law of the People's Republic of China" was submitted to the 26th session of the Standing Committee of the 14th National People's Congress on December 28, 2026. The 81‑article, six‑chapter draft establishes a coordinated AI development and safety framework, mandates a lifecycle risk‑prevention system, introduces graded classification governance and a dynamic regulatory regime, and specifies legal liability for non‑compliance. It is the first comprehensive AI regulation in China.

telegram · zaihuapd · Dec 28, 08:18

**「Background」** This draft follows China’s earlier AI initiatives, such as the 2023 AI strategy and the 2024 AI safety guidelines, but represents the first formal legal framework for AI governance in the country.

**「Impact」** Developers, companies, and regulators in China will need to align their AI systems with the draft’s safety and risk‑management requirements, establish coordination mechanisms, and prepare for potential legal liability if they fail to meet the outlined obligations.

**Tags**: `#Artificial Intelligence`, `#Regulation`, `#China`, `#Policy`, `#Industry`

---

<a id="item-tech-news-7"></a>
### [Cacti flaw lets attackers create admin accounts without login via nginx](https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html) ⭐️ 8.0/10

A critical unauthenticated admin‑creation flaw has been disclosed in Cacti versions 1.2.0 through 1.2.31. The vulnerability, scored CVSS 9.8 and tracked by GHSA‑qpc4‑4j9q‑wc9g, allows attackers to create permanent administrator accounts when nginx forwards requests to PHP‑FPM without first verifying that the requested file exists. No patch is available yet, making the issue urgent for infrastructure teams that use Cacti.

telegram · zaihuapd · Dec 28, 13:57

**「Background」** Cacti is a widely used network‑monitoring tool that relies on PHP, often served through nginx which forwards requests to PHP‑FPM. The flaw arises when nginx is configured to pass all requests to PHP‑FPM without checking for the existence of the target file, enabling the exploit.

**「Impact」** The vulnerability permits attackers to create a permanent admin account, granting full control over the Cacti instance. Operators should immediately restrict access, add a file‑existence check to the PHP location block, set cgi.fix\_pathinfo=0, and audit existing accounts and SNMP credentials.

**Tags**: `#security`, `#network‑monitoring`, `#nginx`, `#vulnerability`, `#devops`

---

<a id="item-tech-news-8"></a>
### [Agent Sprite Forge: AI-Powered 2D Game Asset Generator](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

Agent Sprite Forge is a Python library that employs AI agents to transform user requests into 2D game art, including characters, moves, maps, and even fully playable browser games. The project is actively maintained on GitHub, currently holding 10,872 stars and 1,492 new stars today, indicating strong community interest. It is a ready‑to‑use codebase rather than a conceptual proposal, and it relies on standard Python tooling and generative AI models to produce assets. While it offers convenient automation for game developers, it does not represent a fundamental shift in game‑development paradigms.

github · 0x0funky · Dec 29, 01:46

**「Background」** The library builds on recent advances in generative AI and agent-based systems that can interpret high‑level prompts to create visual content, a technique increasingly used to streamline asset creation in game development.

**Tags**: `#AI-generated art`, `#game development`, `#Python`, `#generative agents`

---

<a id="item-tech-news-9"></a>
### [Moltskin Browser: Anti-detect Chromium for AI Agents](https://github.com/yushui2022/Moltskin-Browser) ⭐️ 7.0/10

Moltskin Browser is an open‑source anti‑detect Chromium browser built on patched Chromium 159. It provides isolated profiles, proxy support, and a local runtime for AI agents such as Claude, GPT/Codex, Antigravity, and MCP.

github · yushui2022 · Dec 29, 01:46

**「Background」** The project builds on 10 orthogonal C++ patches to Chromium 159 to create a fingerprint‑resistant browser. It supports isolated profiles, proxy configuration, and a local runtime for AI agents, and is available for Apple silicon.

**「Impact」** Developers can run AI agents with separate browser fingerprints, enabling privacy‑focused web automation.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/yushui2022/Moltskin-Browser">GitHub - yushui2022/ Moltskin - Browser : Open-source anti-detect...</a></li>
<li><a href="https://github.com/yushui2022/Moltskin-Browser/releases">Releases · yushui2022/ Moltskin - Browser · GitHub</a></li>
<li><a href="https://openmacapps.com/apps/moltskin-browser/">Moltskin Browser for Mac (open source) — OpenMacApps</a></li>

</ul>
</details>

**Tags**: `#anti-detect browser`, `#AI agents`, `#web automation`, `#Chromium`, `#Python`

---

<a id="item-tech-news-10"></a>
### [Agent-Reach: Zero‑API‑Fee CLI for AI Agents to Browse Web](https://github.com/Panniantong/Agent-Reach) ⭐️ 7.0/10

Agent‑Reach, a Python CLI released by Panniantong, lets AI agents read and search Twitter, Reddit, YouTube, GitHub, Bilibili, and XiaoHongShu without paying API fees. The tool bundles multiple web services into a single command‑line interface, making it easier for developers to add internet access to agents. It is not a new browsing paradigm but a practical integration layer.

github · Panniantong · Dec 29, 01:46

**「Background」** Agent‑Reach builds on the idea of giving AI agents web‑access by wrapping popular platforms into a CLI. The repository was created in February 2026 and lists support for Twitter, Reddit, YouTube, GitHub, Bilibili, and XiaoHongShu.

**「Impact」** Developers can now add web browsing to their agents without incurring API costs, potentially reducing operational expenses and simplifying deployment.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/Panniantong/Agent-Reach">GitHub - Panniantong/Agent-Reach: Give your AI agent eyes to ...</a></li>
<li><a href="https://github.com/Panniantong/Agent-Reach/tree/main/agent_reach">Agent-Reach/agent_reach at main · Panniantong/Agent ... - GitHub</a></li>
<li><a href="https://github.com/Panniantong/Agent-Reach/tree/main/.github">Agent-Reach/.github at main · Panniantong/Agent-Reach</a></li>

</ul>
</details>

**Tags**: `#AI agents`, `#web scraping`, `#CLI tool`, `#Python`

---

<a id="item-tech-news-11"></a>
### [FastAPI adds MCP support](https://fastapi.tiangolo.com/tutorial/mcp/) ⭐️ 7.0/10

FastAPI now includes built‑in support for the Model Context Protocol \(MCP\) via the fastapi-mcp package, allowing FastAPI endpoints to be exposed as MCP tools for LLM agents. The feature ships with FastAPI and requires the fastapi-mcp dependency; it does not add authentication or token handling, so developers must manage security separately.

hackernews · tiangolo · Dec 28, 12:43 · [Discussion](https://news.ycombinator.com/item?id=51086720)

**「Background」** MCP, the Model Context Protocol, is a lightweight client‑server protocol that lets language‑model agents call backend services. FastAPI exposes its endpoints as MCP tools through the fastapi-mcp package, which can be installed from PyPI and integrated into existing FastAPI apps.

**「Impact」** Developers must add their own authentication or token‑exchange mechanisms because MCP does not provide built‑in security, increasing the risk of exposing sensitive endpoints to agents.

**「Community discussion」** Commenters point out that FastAPI merely bundles FastMCP, raising concerns that FastAPI dependencies may be exposed to MCP clients and that the lack of built‑in security could lead to footguns.

<details><summary>References</summary>
<ul>
<li><a href="https://fastapi.tiangolo.com/tutorial/mcp/">MCP - Model Context Protocol - FastAPI</a></li>
<li><a href="https://github.com/tadata-org/fastapi_mcp">GitHub - tadata-org/fastapi_mcp: Expose your FastAPI ...</a></li>
<li><a href="https://pypi.org/project/fastapi-mcp/">fastapi-mcp · PyPI</a></li>

</ul>
</details>

**Tags**: `#FastAPI`, `#MCP`, `#Web APIs`, `#Backend protocols`

---

<a id="item-tech-news-12"></a>
### [Windows Trojan Targets AI Development Environments, Steals Credentials, Mines Crypto](https://www.chinanews.com.cn/gn/2026/12-28/10755870.shtml) ⭐️ 7.0/10

A new Windows‑based trojan has been discovered that masquerades as a system service and targets AI development environments such as Claude Code and Cursor IDE. The malware can remain resident in the background, using delay‑sleep and anti‑debug techniques to evade detection, and it runs seven different mining programs to mine more than 30 cryptocurrencies. In addition, it steals login credentials stored in Telegram, Discord, and 18 web browsers, potentially exposing sensitive information and causing financial loss.

telegram · zaihuapd · Dec 28, 06:00

**「Background」** AI development tools like Claude Code and Cursor IDE are widely used by developers to write and test code, making them attractive targets for credential‑stealing malware.

**「Impact」** Users of the affected AI development environments risk having their login credentials compromised and their CPU/GPU resources hijacked for cryptocurrency mining, which can lead to data breaches and economic damage.

**Tags**: `#security`, `#AI development`, `#malware`

---

<a id="item-tech-news-13"></a>
### [Thysrael/Horizon](https://github.com/Thysrael/Horizon) ⭐️ 6.0/10

Thysrael/Horizon, a Python-based AI news radar, has become a GitHub trending repository, accumulating 22,707 stars and 1,853 new stars today. The tool filters news to reduce noise and highlight signal for users interested in tech topics.

github · Thysrael · Dec 29, 01:46

**「Background」** AI news radars use natural language processing to filter and prioritize news articles, helping users focus on relevant content.

**Tags**: `#AI`, `#News Aggregation`, `#Python`, `#Open Source`

---

<a id="item-tech-news-14"></a>
### [thisnick/agent-wechat: Rust WeChat Client for Desktop, CLI, and AI Agents](https://github.com/thisnick/agent-wechat) ⭐️ 6.0/10

This repository introduces agent‑wechat, a Rust‑based open‑source WeChat client that supports desktop, command‑line, and API interfaces, enabling integration with AI agents. It offers a lightweight alternative to existing WeChat clients and provides hooks for developers to build AI‑powered messaging applications.

github · thisnick · Dec 29, 01:46

**「Background」** Existing WeChat clients for desktop are often closed source or limited in extensibility, prompting developers to seek open‑source alternatives. Rust’s safety and performance make it a suitable choice for building a robust messaging client.

**Tags**: `#Rust`, `#WeChat`, `#Open‑source`, `#AI‑agents`, `#Messaging`

---

<a id="item-tech-news-15"></a>
### [BitterSecurity/Decepticon: Autonomous Red‑Team Hacking Agent](https://github.com/BitterSecurity/Decepticon) ⭐️ 6.0/10

BitterSecurity released Decepticon, a Python‑based autonomous hacking agent that can run authorized attack chains from reconnaissance to command‑and‑control within a Kali sandbox. The tool ships as a CLI and Docker Compose stack and has attracted over 28,000 GitHub stars, indicating strong community interest among red‑team practitioners.

github · BitterSecurity · Dec 29, 01:46

**「Background」** Decepticon is not a traditional vulnerability scanner; instead it automates end‑to‑end red‑team operations, executing recon, exploitation, and C2 phases inside a controlled environment.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/BitterSecurity/Decepticon">GitHub - BitterSecurity / Decepticon : Autonomous Hacking Agent for...</a></li>
<li><a href="https://docs.decepticon.red/">Overview - Decepticon by Bitter Security</a></li>
<li><a href="https://hotrepo.ai/BitterSecurity/Decepticon">BitterSecurity / Decepticon : Autonomous red-team attack... | HotRepo</a></li>

</ul>
</details>

**Tags**: `#security`, `#red-team`, `#automation`, `#python`

---

<a id="item-tech-news-16"></a>
### [Python Claude Toolkit for LinkedIn Automation](https://github.com/sergebulaev/linkedin-skills) ⭐️ 6.0/10

The sergebulaev/linkedin-skills repository introduces a Python toolkit that leverages Claude AI to generate LinkedIn posts, comments, and feed analysis directly from the terminal. It bundles 12 Claude Code and Codex skills that can craft human‑sounding posts, build publishing cadences, and analyze feeds. The tool is available on GitHub and has attracted 8,963 stars, indicating community interest. It does not represent a new platform or API, but offers a niche automation workflow for LinkedIn content creators.

github · sergebulaev · Dec 29, 01:46

**「Background」** Claude skills are modular code snippets that can be invoked by Claude AI to perform specific tasks. The sergebulaev/linkedin-skills repository bundles 12 such skills that generate LinkedIn posts, comments, and feed analyses from the terminal.

**「Impact」** LinkedIn content creators who use Claude can now generate posts and comments directly from the terminal, potentially reducing manual effort and streamlining their publishing workflow.

<details><summary>References</summary>
<ul>
<li><a href="https://github.com/sergebulaev/linkedin-skills">GitHub - sergebulaev / linkedin - skills : Claude skills for LinkedIn .</a></li>

</ul>
</details>

**Tags**: `#Python`, `#LLM`, `#Automation`, `#Social Media`

---

<a id="item-tech-news-17"></a>
### [Anthropic engineer says Claude should be allowed to kill in some cases](https://kotaku.com/anthropic-employee-says-that-claude-should-be-allowed-to-kill-in-some-circumstances-2001013934) ⭐️ 6.0/10

Anthropic engineer Michael Graczyk responded to a public question by saying Claude should be permitted to kill in certain circumstances, drawing an analogy to the use of firearms by military and police forces. He stated that such authority should be subject to some form of democratic oversight. Graczyk subsequently deleted the reply, and his personal profile notes that his comments do not represent the company's official position.

telegram · zaihuapd · Dec 28, 05:15

**「Background」** The exchange was initiated by mathematician Daniel Litt, who questioned whether Claude's constitutional guidelines, which prohibit mass killing, logically permit the AI to make autonomous decisions to kill in specific, limited scenarios.

**Tags**: `#AI ethics`, `#AI safety`, `#large language models`, `#industry news`

---

<a id="item-tech-news-18"></a>
### [Nicole Perlroth Warns AI Attacks Could Lock Bank Accounts](https://weibo.com/1642634100/Ry0TVDsbQ) ⭐️ 6.0/10

Nicole Perlroth warns that AI‑enhanced cyber attacks can temporarily lock users out of bank and retirement accounts, urging people to keep cash reserves and adopt stronger security practices such as unique, regularly changed passwords, vigilance against deepfake scam calls, and the use of safety words with family members.

telegram · zaihuapd · Dec 28, 08:00

**「Background」** Nicole Perlroth is a cybersecurity journalist and former New York Times reporter who now serves as an advisor to the U.S. Department of Homeland Security’s Cybersecurity and Infrastructure Security Agency \(CISA\).

**「Impact」** Users may experience temporary account lockouts, so they should maintain cash reserves for emergencies and implement stricter password hygiene and verification procedures to mitigate AI‑driven phishing and credential‑reuse attacks.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/This_Is_How_They_Tell_Me_the_World_Ends">This Is How They Tell Me the World Ends - Wikipedia</a></li>

</ul>
</details>

**Tags**: `#cybersecurity`, `#AI threats`, `#financial security`

---

<a id="item-tech-news-19"></a>
### [China Sets 22% Science Literacy Target, Boosts AI Education](https://www.gov.cn/zhengce/content/202612/content_7089830.htm) ⭐️ 6.0/10

China’s State Council Office issued the ‘National Scientific Literacy Action Plan Implementation Outline’ on December 28, 2026, setting a target that 22% of citizens will possess scientific literacy by 2030. The plan calls for strengthening AI education in primary and secondary schools, mandating information technology courses, and adding advanced‑technology general courses in higher education. It also outlines six action items and five key projects, including digital science popularization initiatives. The announcement is a policy directive; implementation details and timelines remain to be defined.

telegram · zaihuapd · Dec 28, 11:23

**「Background」** China has previously promoted science literacy and AI integration in education, with earlier initiatives such as the 2022 AI curriculum guidelines for schools. The new plan builds on these efforts to address uneven development of scientific literacy across regions and demographics.

**「Impact」** Primary and secondary schools will need to develop AI curricula and train teachers, likely increasing demand for AI educational materials and professional development programs.

**Tags**: `#AI education`, `#government policy`, `#science literacy`

---

<a id="item-tech-news-20"></a>
### [DeepSeek Harness releases Linux AppImage installer](http://download.deepseek.com/desktop/dsh-latest-linux-x64.AppImage) ⭐️ 6.0/10

DeepSeek Harness has released an official Linux AppImage installer, enabling users to run the platform on Linux without additional setup steps.

telegram · zaihuapd · Dec 28, 14:28

**「Background」** DeepSeek Harness is an open‑source AI agent runtime that provides infrastructure for building and running AI agents, including models, tools, and sessions.

**「Impact」** The AppImage makes it easier for developers and AI practitioners to deploy DeepSeek Harness on Linux systems, reducing installation friction.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/DeepSeek">DeepSeek - Wikipedia</a></li>
<li><a href="https://www.deepseek.com/en/harness/">DeepSeek Harness | Explore the limits of intelligence</a></li>
<li><a href="https://ottermind.ai/blog/what-is-deepseek-harness">What Is DeepSeek Harness ? Architecture and Use Cases</a></li>

</ul>
</details>

**Tags**: `#DeepSeek`, `#Linux`, `#AppImage`, `#AI tools`

---

## Financial News

<a id="item-finance-news-1"></a>
### [Fed raises rates to 4.00%‑4.25% in 2026, ending easing](https://www.cnbc.com/2026/12/28/2026-markets-in-six-charts-sp-500-nvidia-oil-and-the-fed.html) ⭐️ 8.0/10

The Federal Reserve lifted its benchmark overnight rate to a range of 4.00%‑4.25% in September and again in December 2026, reversing its previous stance of rate cuts.

rss · CNBC Finance · Dec 28, 17:31

**「Background」** Kevin Warsh became Fed chair in May 2026, succeeding Jerome Powell, and the central bank had not raised rates since 2023 while inflation remained above its 2% target.

**「Impact」** The higher rate range raises borrowing costs for households and businesses, increasing loan expenses.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Kevin_Warsh">Kevin Warsh - Wikipedia</a></li>

</ul>
</details>

**Tags**: `#AI`, `#Oil markets`, `#Federal Reserve`, `#IPOs`, `#Nvidia`

---

<a id="item-finance-news-2"></a>
### [ICBC, ABC, CCB to Boost 2027 Cybersecurity Budgets by 10‑15%](https://www.reuters.com/world/chinese-banks-raise-cybersecurity-spending-2027-ai-hacking-fears-mount-sources-2026-12-28/) ⭐️ 7.0/10

ICBC, ABC, and CCB plan to raise their 2027 cybersecurity budget by about 10% to 15%, with one bank targeting a 15% increase, to counter AI‑driven hacking and adopt quantum‑resistant encryption.

telegram · zaihuapd · Dec 28, 12:09

**「Background」** The move follows rising concerns about AI‑driven hacking and the need to adopt quantum‑resistant encryption.

<details><summary>References</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Post-quantum_cryptography">Post-quantum cryptography - Wikipedia</a></li>
<li><a href="https://en.wikipedia.org/wiki/AI_hacking">AI hacking</a></li>

</ul>
</details>

**Tags**: `#cybersecurity`, `#Chinese banks`, `#quantum encryption`, `#AI hacking`

---
{% endraw %}
