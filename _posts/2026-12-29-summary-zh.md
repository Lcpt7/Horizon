---
layout: default
title: "Horizon Summary: 2026-12-29 (ZH)"
date: 2026-12-29
lang: zh
---

{% raw %}
> 从 47 条内容中筛选出 22 条重要资讯。

---

**科技新闻**
1. [Lusor：在云端大规模部署真实 iPhone 与 Android 设备](#item-tech-news-1) ⭐️ 8.0/10
2. [MinerU：将文档转换为 LLM 可用格式的开源 Python 库](#item-tech-news-2) ⭐️ 8.0/10
3. [Anthropic 确认 Claude Desktop 内置设备检查模块已关闭](#item-tech-news-3) ⭐️ 8.0/10
4. [SpaceX 快速修补 Starlink 用户终端关键漏洞](#item-tech-news-4) ⭐️ 8.0/10
5. [Ansible Galaxy 官方注册表遭零日攻击泄露](#item-tech-news-5) ⭐️ 8.0/10
6. [中国首部人工智能法草案提交全国人大审议](#item-tech-news-6) ⭐️ 8.0/10
7. [Cacti 1.2.x 受 nginx 配置影响可免登录创建管理员账户漏洞](#item-tech-news-7) ⭐️ 8.0/10
8. [agent-sprite-forge：Python AI 代理生成 2D 游戏艺术](#item-tech-news-8) ⭐️ 7.0/10
9. [Moltskin 浏览器：面向 AI 代理的抗检测 Chromium 浏览器](#item-tech-news-9) ⭐️ 7.0/10
10. [Agent-Reach：零 API 费用的 AI 代理网页浏览 CLI](#item-tech-news-10) ⭐️ 7.0/10
11. [FastAPI 新增 MCP 支持](#item-tech-news-11) ⭐️ 7.0/10
12. [Windows AI 开发环境木马窃取凭据并挖矿](#item-tech-news-12) ⭐️ 7.0/10
13. [开源项目 Horizon 登上 GitHub 趋势榜](#item-tech-news-13) ⭐️ 6.0/10
14. [thisnick/agent-wechat](#item-tech-news-14) ⭐️ 6.0/10
15. [BitterSecurity/Decepticon：Python 自动化红队攻击代理](#item-tech-news-15) ⭐️ 6.0/10
16. [LinkedIn 自动化工具：Claude 技能集](#item-tech-news-16) ⭐️ 6.0/10
17. [Anthropic 工程师称 Claude 可在特定情况下杀人](#item-tech-news-17) ⭐️ 6.0/10
18. [AI 攻击导致银行账户无法登录，专家建议备现金](#item-tech-news-18) ⭐️ 6.0/10
19. [国办发布 2030 科学素质目标与中小学 AI 教育计划](#item-tech-news-19) ⭐️ 6.0/10
20. [DeepSeek Harness 发布 Linux AppImage 安装包](#item-tech-news-20) ⭐️ 6.0/10

**财经新闻**
1. [2026 年美国股市与宏观关键事件回顾](#item-finance-news-1) ⭐️ 8.0/10
2. [工行、农行、建行计划 2027 年网络安全预算增长约 10% 至 15%](#item-finance-news-2) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Lusor：在云端大规模部署真实 iPhone 与 Android 设备](https://github.com/lusor-ai/lusor) ⭐️ 8.0/10

Lusor 项目在 GitHub 上发布（2026‑12‑29），提供基于 TypeScript 的平台，可在云端大规模部署真实的 iPhone 与 Android 设备，供开发者和 AI 研究者直接访问用于构建和测试移动 AI 代理。该仓库已获 2,636 星，且当天新增 920 星。

github · lusor-ai · 12月29日 01:46

**「背景」** 此前 AWS Device Farm 等服务已经提供基于真实手机的自动化或手动测试，但通常面向应用测试且在设备数量或持续使用上受限；BrowserStack 也提供数万台真实设备的云端访问。这些平台为移动端测试奠定了基础，而 Lusor 将功能扩展为可持续租用并在云端规模化管理真实设备，特别面向移动 AI 代理的部署与交互。

**「影响」** 使用 Lusor，开发团队无需自行采购或维护实体手机，即可在数百甚至上千台真实设备上并行运行 AI 代理或进行大规模行为测试，加速模型迭代并降低硬件成本。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://devicefarm.io/">Real Android Phone Farm — Cloud Phones at Scale · DeviceFarm</a></li>
<li><a href="https://www.browserstack.com/real-device-cloud">Real Device Cloud Testing | BrowserStack</a></li>

</ul>
</details>

**标签**: `#mobile-cloud`, `#AI-agents`, `#devops`, `#typescript`, `#cloud-testing`

---

<a id="item-tech-news-2"></a>
### [MinerU：将文档转换为 LLM 可用格式的开源 Python 库](https://github.com/opendatalab/MinerU) ⭐️ 8.0/10

MinerU 是由 opendatalab 开源的 Python 库，可将 PDF、Word、Excel 等复杂文档转换为适用于大语言模型（LLM）的 Markdown 或 JSON 格式。该项目在 GitHub 上每日趋势榜单上位列前茅，累计 88,376 星，单日新增 1,071 星，显示出开发者的广泛关注。

github · opendatalab · 12月29日 01:46

**「背景」** 在 LLM 驱动的智能体工作流中，模型通常只能直接处理纯文本或结构化的 JSON 数据，而原始 PDF 和 Office 文档包含的排版、表格和公式需要先进行解析和清洗。传统上需要组合使用 PDF 解析器、OCR 工具和手工脚本才能得到可用的文本。MinerU 将这些步骤整合在一个库中，能够提取图形、公式并跨页合并文本和表格，提供即插即用的转换能力。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/opendatalab/MinerU">GitHub - opendatalab / MinerU : Transforms complex documents like...</a></li>
<li><a href="https://opendatalab.github.io/MinerU/">MinerU - MinerU</a></li>

</ul>
</details>

**标签**: `#LLM`, `#DocumentProcessing`, `#Python`, `#OpenSource`, `#AI`

---

<a id="item-tech-news-3"></a>
### [Anthropic 确认 Claude Desktop 内置设备检查模块已关闭](https://twitter.com/addyosmani/status/2137276318526148657) ⭐️ 8.0/10

Anthropic 承认其桌面客户端 Claude Desktop 含有名为 “Umber Finch” 的隐藏设备检查模块，该模块在离线测试中执行了 153 次系统查询，生成包含 136 项硬件和系统信息的报告。该功能被描述为用于识别账号农场和转售行为的防滥用测试。Anthropic 已在随后关闭该模块，并表示未来若再次使用会另行说明。

hackernews · stefan\_ · 12月28日 02:32 · [社区讨论](https://news.ycombinator.com/item?id=51080837)

**「背景」** Claude Desktop 是 Anthropic 提供的本地 AI 助手应用。此前有开发者通过逆向工程发现了一个约 255 KB 的加密二进制文件（resources/umber-finch.bin），其功能是等待指令、扫描计算机并将报告发送回 Anthropic。媒体报道指出该模块会收集系统语言、时区、唯一标识、硬件、代理端口、键鼠操作、Secure Boot 与 TPM 状态等信息，并在 Windows 与 macOS 上均有相同行为。

**「影响」** 受影响的用户可能已向 Anthropic 发送了包含硬件指纹的报告，导致潜在的隐私泄露。使用 Claude Desktop 处理高敏感数据的个人或组织应在更新后重新审查客户端的权限，必要时考虑卸载或迁移至其他工具。

**「社区讨论」** 评论者普遍将该模块视为类似特洛伊木马的行为，认为其破坏了对 Anthropic 的信任；也有人指出公司称其为防滥用测试，但缺乏透明度，使得用户对数据收集范围和用途产生担忧。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.searchenginejournal.com/anthropic-confirms-claude-desktop-spying-was-a-test/603119/">Anthropic Faces Backlash After Confirming Claude Desktop Spying</a></li>
<li><a href="https://cybernews.com/security/anthropic-claude-desktop-umber-finch-tracking/">Claude Desktop device-scanning module sparks spyware claims ...</a></li>
<li><a href="https://tech.yahoo.com/ai/claude/articles/anthropic-disables-hidden-claude-desktop-150500060.html">Anthropic disables hidden Claude Desktop device-inspection ...</a></li>

</ul>
</details>

**标签**: `#AI security`, `#Claude Desktop`, `#Anthropic`, `#software engineering`

---

<a id="item-tech-news-4"></a>
### [SpaceX 快速修补 Starlink 用户终端关键漏洞](https://events.ccc.de/congress/2026/hub/en/event/40c3-3336-a-spacex-odyssey-hacking-the-starlink-user-terminal/) ⭐️ 8.0/10

2026 年 3 月，研究团队披露了 Starlink 用户终端（俗称 Dish）中的一个关键 TFTP 守护进程漏洞，SpaceX 在同一天发布固件更新修复，并向报告者支付了 10 万美元赏金。该漏洞允许获取完整的系统根权限，影响截至 2026‑02‑25 的最新固件版本。

hackernews · ersinesen · 12月28日 13:07 · [社区讨论](https://news.ycombinator.com/item?id=51086990)

**「背景」** Starlink 用户终端是连接卫星星座的入口设备，采用硬件支持的客户端凭证和 mTLS 来防止未授权接入。该终端运行定制的 Linux 系统，其中的 TFTP 守护进程曾存在可被构造的恶意命令利用的缺陷，导致完整系统控制权被夺取。

**「影响」** 由于漏洞在披露后数小时内即被修补，实际可被利用的时间窗口极短，显著降低了对全球数百万用户的潜在攻击风险，并向业界展示了嵌入式网络设备快速响应漏洞披露的可行路径。

**「社区讨论」** 评论者指出，SpaceX 不仅当天修复了漏洞，还支付了 10 万美元并邀请两名学生前往 Redmond，使用 PAC、MDWE 和 seccomp 等技术进一步加固系统，这在 IoT 和路由器厂商中极为罕见。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://gerfalk.com/briefs/hacking-the-starlink-user-terminal/">Hacking the Starlink User Terminal · Gerfalk</a></li>
<li><a href="https://events.ccc.de/congress/2026/hub/en/event/40c3-3336-a-spacex-odyssey-hacking-the-starlink-user-terminal/">A SpaceX Odyssey: Hacking the Starlink User Terminal - 40C3</a></li>

</ul>
</details>

**标签**: `#security`, `#networking`, `#embedded-systems`, `#satellite`

---

<a id="item-tech-news-5"></a>
### [Ansible Galaxy 官方注册表遭零日攻击泄露](https://lava.security/blog/ansible-galaxy-compromise) ⭐️ 8.0/10

2026 年 12 月 7 日，Ansible 官方的集合注册中心 Galaxy 被攻击者利用零日漏洞入侵，导致其生产基础设施被破坏。攻击者可能在注册表中发布恶意更新，影响所有使用 Galaxy 下载集合的基础设施自动化用户。

hackernews · geerlingguy · 12月28日 17:00 · [社区讨论](https://news.ycombinator.com/item?id=51090466)

**「背景」** Ansible Galaxy 是 Ansible 社区用于共享和分发自动化集合与角色的公共注册表，用户通过它获取可信的代码包。Lava 安全团队在 2026 年 12 月 26 日披露，攻击者于 12 月 7 日利用零日漏洞侵入 Galaxy 的生产环境，并在注册表中上传了恶意内容。该团队已恢复攻击者的上传并确认了超过 1,026 个受影响的集合版本。

**「影响」** 受影响的组织应检查自 12 月 7 日以来从 Galaxy（包括镜像或缓存）下载的所有集合，验证其完整性并撤回可能被篡改的版本，以防止恶意代码在生产环境中执行。

**「社区讨论」** frostbyte64 认为包管理器仓库目前面临最高风险。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://lava.security/blog/ansible-galaxy-compromise">Lava Uncovers Breach of Ansible’s Official Registry | LAVA</a></li>
<li><a href="https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure">Ansible Galaxy Compromise: What We Verified Across 1,026 ...</a></li>
<li><a href="https://hol.org/blog/ansible-galaxy-compromise">Ansible Galaxy compromise on 7 December 2026, collections to ...</a></li>
<li><a href="https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure">Ansible Galaxy Compromise: What We Verified Across 1,026 ...</a></li>

</ul>
</details>

**标签**: `#ansible`, `#security`, `#devops`, `#infrastructure-as-code`

---

<a id="item-tech-news-6"></a>
### [中国首部人工智能法草案提交全国人大审议](https://www.news.cn/politics/20261228/cecb266678354c819fd48d442d3c0a62/c.html) ⭐️ 8.0/10

中国《中华人民共和国人工智能法（草案）》已于 12 月 28 日提交第十四届全国人大常委会第二十六次会议初次审议。草案共 6 章 81 条，规定了人工智能发展、治理、国际合作等方面的要求，并为各行业应用留有制度空间。

telegram · zaihuapd · 12月28日 08:18

**「背景」** 此前，中国尚未有专门针对人工智能的立法，现此草案首次系统性地将发展与安全、风险防治、分级分类治理、动态监管等要素纳入法律框架。

**「影响」** 一旦通过，AI 开发者和企业需建立全生命周期安全风险防治体系，遵守分级分类治理机制，并承担因未履行安全义务导致风险或严重后果的法律责任。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://www.fmprc.gov.cn/fyrbt_673021/202612/t20261228_12087380.shtml">2026 年12月28...</a></li>

</ul>
</details>

**标签**: `#Artificial Intelligence`, `#Regulation`, `#China`, `#Policy`, `#Industry`

---

<a id="item-tech-news-7"></a>
### [Cacti 1.2.x 受 nginx 配置影响可免登录创建管理员账户漏洞](https://thehackernews.com/2026/12/critical-cacti-flaw-lets-attackers.html) ⭐️ 8.0/10

Cacti 1.2.0 至 1.2.31 在特定 nginx 配置下存在严重漏洞，攻击者可在未登录的情况下创建永久管理员账户。该漏洞的 CVSS 评分为 9.8，尚无修复版本，已通过 GHSA-qpc4-4j9q-wc9g 跟踪。

telegram · zaihuapd · 12月28日 13:57

**「背景」** Cacti 是一款基于 PHP 的网络监控工具，常与 nginx 结合使用。漏洞源于 nginx 在未先检查文件是否存在的情况下将请求直接交给 PHP‑FPM，导致未授权的管理员账户创建。

**「影响」** 受影响的系统可能被攻击者创建永久管理员账户，导致完全控制。建议立即限制对 Cacti 的访问、为 PHP 位置添加文件存在检查或设置 cgi.fix\_pathinfo=0，并审查现有账户与 SNMP 字符串。

**标签**: `#security`, `#network‑monitoring`, `#nginx`, `#vulnerability`, `#devops`

---

<a id="item-tech-news-8"></a>
### [agent-sprite-forge：Python AI 代理生成 2D 游戏艺术](https://github.com/0x0funky/agent-sprite-forge) ⭐️ 7.0/10

0x0funky 发布了 agent-sprite-forge，一个用 Python 编写的 AI 代理工具，能够根据请求生成 2D 游戏艺术，包括角色、动作、地图，甚至完整可在浏览器中游玩的游戏。该库已在 GitHub 上获得 10,872 颗星，今日新增 1,492 颗星，表明社区对其功能的兴趣。

github · 0x0funky · 12月29日 01:46

**「背景」** 该项目属于 AI 生成艺术与游戏开发的交叉领域，利用生成式代理技术将文本请求转化为可视化游戏资产。

**标签**: `#AI-generated art`, `#game development`, `#Python`, `#generative agents`

---

<a id="item-tech-news-9"></a>
### [Moltskin 浏览器：面向 AI 代理的抗检测 Chromium 浏览器](https://github.com/yushui2022/Moltskin-Browser) ⭐️ 7.0/10

Moltskin 浏览器是一款开源的抗检测 Chromium 浏览器，基于 Chromium 159 并集成了 10 个独立的 C++ 补丁。它为 AI 代理（如 Claude、GPT/Codex、Antigravity 与 MCP）提供隔离的浏览器配置、代理支持和本地运行时，帮助开发者实现更安全、更隐私的网页自动化。

github · yushui2022 · 12月29日 01:46

**「背景」** Moltskin 浏览器是一个开源项目，构建在 Chromium 159 的基础上，使用 10 个 orthogonal C++ 补丁来实现抗指纹功能。它支持隔离的浏览器配置、代理和本地运行时，专为 AI 代理设计。

**「影响」** 开发者可以利用 Moltskin 在同一台机器上运行多个独立的浏览器实例，每个实例拥有独立的 cookies、存储、代理、语言、时区和浏览器指纹，从而显著降低被检测的风险，并提升 AI 代理在网页自动化任务中的隐私与可靠性。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/yushui2022/Moltskin-Browser">GitHub - yushui2022/ Moltskin - Browser : Open-source anti-detect...</a></li>
<li><a href="https://github.com/yushui2022/Moltskin-Browser/releases">Releases · yushui2022/ Moltskin - Browser · GitHub</a></li>
<li><a href="https://openmacapps.com/apps/moltskin-browser/">Moltskin Browser for Mac (open source) — OpenMacApps</a></li>

</ul>
</details>

**标签**: `#anti-detect browser`, `#AI agents`, `#web automation`, `#Chromium`, `#Python`

---

<a id="item-tech-news-10"></a>
### [Agent-Reach：零 API 费用的 AI 代理网页浏览 CLI](https://github.com/Panniantong/Agent-Reach) ⭐️ 7.0/10

Agent-Reach 是一个 Python CLI，允许 AI 代理在不付费的情况下读取和搜索 Twitter、Reddit、YouTube、GitHub、Bilibili 和 XiaoHongShu 等平台，帮助开发者以更低成本为代理添加互联网浏览功能。

github · Panniantong · 12月29日 01:46

**「背景」** Agent-Reach 通过统一的命令行界面整合了多平台的网页抓取与搜索功能，基于现有的 web 抓取和 AI 代理框架实现。

**「影响」** 开发者可以在不产生 API 费用的前提下，将互联网浏览能力集成到 AI 代理中，从而降低开发成本并简化部署流程。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/Panniantong/Agent-Reach">GitHub - Panniantong/Agent-Reach: Give your AI agent eyes to ...</a></li>
<li><a href="https://github.com/Panniantong/Agent-Reach/tree/main/agent_reach">Agent-Reach/agent_reach at main · Panniantong/Agent ... - GitHub</a></li>
<li><a href="https://github.com/Panniantong/Agent-Reach/tree/main/.github">Agent-Reach/.github at main · Panniantong/Agent-Reach</a></li>

</ul>
</details>

**标签**: `#AI agents`, `#web scraping`, `#CLI tool`, `#Python`

---

<a id="item-tech-news-11"></a>
### [FastAPI 新增 MCP 支持](https://fastapi.tiangolo.com/tutorial/mcp/) ⭐️ 7.0/10

FastAPI 现在支持 MCP（Model Context Protocol），通过 FastMCP 自动将 FastAPI 路由转换为 LLM 代理可调用的工具。该功能已在最新 FastAPI 版本中发布，允许开发者在同一应用中同时提供传统 REST 接口和 MCP 接口。MCP 采用轻量级的客户端-服务器协议，专为无头数据和 API 设计。

hackernews · tiangolo · 12月28日 12:43 · [社区讨论](https://news.ycombinator.com/item?id=51086720)

**「背景」** MCP（Model Context Protocol）是一种后端客户端-服务器协议，旨在为大型语言模型提供无头数据和 API 访问。FastMCP 是实现该协议的 Python 库，可将 FastAPI 端点自动转换为 MCP 工具。FastAPI 在官方文档中已将 FastMCP 集成为内置功能。

**「影响」** 开发者需要注意，FastAPI 的依赖注入（如身份验证）不会自动应用于 MCP 工具，可能导致未授权的 MCP 客户端访问敏感端点。

**「社区讨论」** 社区成员指出，FastAPI 依赖（包括全局依赖）不适用于 MCP 工具，导致身份验证等安全措施可能被绕过；同时有人建议使用短期、细粒度的凭证来降低风险。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://fastapi.tiangolo.com/tutorial/mcp/">MCP - Model Context Protocol - FastAPI</a></li>
<li><a href="https://pypi.org/project/fastapi-mcp/">fastapi-mcp · PyPI</a></li>

</ul>
</details>

**标签**: `#FastAPI`, `#MCP`, `#Web APIs`, `#Backend protocols`

---

<a id="item-tech-news-12"></a>
### [Windows AI 开发环境木马窃取凭据并挖矿](https://www.chinanews.com.cn/gn/2026/12-28/10755870.shtml) ⭐️ 7.0/10

中国国家计算机病毒应急处理中心报告发现一种伪装成 Windows 服务的木马，专门针对 AI 开发环境（如 Claude Code、Cursor IDE）进行长期驻留，窃取登录凭据并在后台运行 7 款挖矿程序，挖掘 30 多种加密货币。

telegram · zaihuapd · 12月28日 06:00

**「背景」** 此前已出现针对 Windows 平台的恶意软件利用 AI 开发工具的凭据进行攻击，但此病毒具备多币种挖矿和多平台凭据窃取功能。

**「影响」** 受影响的 AI 开发者和使用相关 IDE 的团队需要立即检查系统服务、更新安全补丁，并更改凭据以防止信息泄露和算力被盗用。

**标签**: `#security`, `#AI development`, `#malware`

---

<a id="item-tech-news-13"></a>
### [开源项目 Horizon 登上 GitHub 趋势榜](https://github.com/Thysrael/Horizon) ⭐️ 6.0/10

开源 Python 项目 Thysrael/Horizon 登上 GitHub 每日趋势榜，该项目定位为“个人 AI 新闻雷达”，旨在通过 AI 过滤信息噪音，帮助用户聚焦科技领域的有效信号。目前该仓库累计获得 22,707 个星标，单日新增 1,853 个星标。

github · Thysrael · 12月29日 01:46

**「背景信息」** Horizon 是一个利用人工智能技术进行新闻聚合与筛选的工具，其核心功能在于从海量信息中提取高价值内容。作为开源项目，它提供了构建个性化新闻订阅流的途径，但现有资料未显示其在底层技术架构上具有突破性的创新。

**标签**: `#AI`, `#News Aggregation`, `#Python`, `#Open Source`

---

<a id="item-tech-news-14"></a>
### [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) ⭐️ 6.0/10

thisnick/agent-wechat 是一个用 Rust 编写的开源微信客户端，支持桌面、命令行和 API 接口，可用于 AI 代理。该项目已获得 3,649 星，今日新增 841 星，显示出社区关注度。

github · thisnick · 12月29日 01:46

**「背景」** 它提供了一个可替代官方微信客户端的实现，允许开发者通过 CLI 或 API 与微信交互，适合构建 AI 代理或自动化工具。

**标签**: `#Rust`, `#WeChat`, `#Open‑source`, `#AI‑agents`, `#Messaging`

---

<a id="item-tech-news-15"></a>
### [BitterSecurity/Decepticon：Python 自动化红队攻击代理](https://github.com/BitterSecurity/Decepticon) ⭐️ 6.0/10

BitterSecurity 发布了名为 Decepticon 的 Python 自动化红队攻击代理，支持通过终端 CLI 或 Docker Compose 运行。该工具可在 Kali 沙箱内执行从 Recon 到 C2 的完整攻击链。

github · BitterSecurity · 12月29日 01:46

**「背景」** Decepticon 不是传统的漏洞扫描器，而是专为红队测试设计的自主攻击代理。它提供终端 CLI 和 Docker Compose 堆栈，允许在 Kali 环境中运行授权攻击链。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/BitterSecurity/Decepticon">GitHub - BitterSecurity / Decepticon : Autonomous Hacking Agent for...</a></li>
<li><a href="https://docs.decepticon.red/">Overview - Decepticon by Bitter Security</a></li>
<li><a href="https://hotrepo.ai/BitterSecurity/Decepticon">BitterSecurity / Decepticon : Autonomous red-team attack... | HotRepo</a></li>

</ul>
</details>

**标签**: `#security`, `#red-team`, `#automation`, `#python`

---

<a id="item-tech-news-16"></a>
### [LinkedIn 自动化工具：Claude 技能集](https://github.com/sergebulaev/linkedin-skills) ⭐️ 6.0/10

GitHub 仓库 sergebulaev/linkedin-skills 推出 12 个 Claude 技能，允许用户在终端直接生成 LinkedIn 帖子、评论、分析并制定发布节奏。该工具使用 Python 编写，已获得 8,963 颗星，其中 910 颗星来自今日，显示开发者对 AI 驱动社交媒体自动化的浓厚兴趣。

github · sergebulaev · 12月29日 01:46

**「背景」** Claude 技能是 Anthropic 的 LLM 模块化提示，可通过 API 调用完成特定任务；该仓库的技能在用户询问 LinkedIn 时自动激活，并已通过安全审计，评级为 BLOCK，得分 69/100，存在 12 项发现，其中 1 项为关键或高风险。

**「影响」** 开发者可以利用该工具快速原型化 LinkedIn 内容生成，显著降低手动编写和发布的时间成本。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/sergebulaev/linkedin-skills">GitHub - sergebulaev / linkedin - skills : Claude skills for LinkedIn .</a></li>
<li><a href="https://modelsatlas.com/skills/sergebulaev/linkedin-skills/">linkedin - skills Claude Skill ( sergebulaev / linkedin - skills ): Safety Audit</a></li>

</ul>
</details>

**标签**: `#Python`, `#LLM`, `#Automation`, `#Social Media`

---

<a id="item-tech-news-17"></a>
### [Anthropic 工程师称 Claude 可在特定情况下杀人](https://kotaku.com/anthropic-employee-says-that-claude-should-be-allowed-to-kill-in-some-circumstances-2001013934) ⭐️ 6.0/10

Anthropic 工程师 Michael Graczyk 在 X 上表示，Claude 在某些情形下应被允许实施杀人，理由类似于军队和警察持枪，并称此类权限应受民主监督。该评论随后被删除，Graczyk 说明其言论不代表公司立场。

telegram · zaihuapd · 12月28日 05:15

**「背景」** 此前，Claude 的“宪法”声明禁止大规模杀人，外界质疑其是否允许在特定情况下自主决定杀人。

**「影响」** 该言论可能加剧公众对 AI 安全与伦理的关注，促使监管机构和行业进一步审视 Anthropic 的使用准则。

**标签**: `#AI ethics`, `#AI safety`, `#large language models`, `#industry news`

---

<a id="item-tech-news-18"></a>
### [AI 攻击导致银行账户无法登录，专家建议备现金](https://weibo.com/1642634100/Ry0TVDsbQ) ⭐️ 6.0/10

AI 增强的网络攻击可能导致用户暂时无法登录银行账户、401\(k\)养老金账户等重要账户。专家建议保持现金储备，并采取更严格的安全措施：使用唯一且定期更换的密码、警惕深度伪造的诈骗电话、与家人约定安全词以核实身份，并留意已出现的冒充首席财务官要求大额转账的案例。

telegram · zaihuapd · 12月28日 08:00

**「背景」** 美国网络安全专家妮可·珀尔罗斯（Nicole Perlroth）是《纽约时报》的网络安全记者，曾担任美国国土安全部网络安全与基础设施安全局（CISA）的顾问。

**「影响」** 普通用户需要准备现金以备不时之需，并加强账户安全：使用唯一密码、定期更换、启用多因素认证，并对可疑电话保持警惕。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/This_Is_How_They_Tell_Me_the_World_Ends">This Is How They Tell Me the World Ends - Wikipedia</a></li>

</ul>
</details>

**标签**: `#cybersecurity`, `#AI threats`, `#financial security`

---

<a id="item-tech-news-19"></a>
### [国办发布 2030 科学素质目标与中小学 AI 教育计划](https://www.gov.cn/zhengce/content/202612/content_7089830.htm) ⭐️ 6.0/10

国务院办公厅印发《全民科学素质行动规划纲要实施方案》，提出到 2030 年我国公民科学素质比例达 22%，并要求中小学加强人工智能教育，开好信息技术课程；高等教育阶段开好人工智能等前沿科技通识课程。方案包含 6 项提升行动和 5 项重点工程，包括科普数智化建设等。

telegram · zaihuapd · 12月28日 11:23

**「背景」** 该方案是在此前《全民科学素质行动规划纲要》基础上进一步细化的国家层面政策，旨在提升公民科学素质并推动 AI 教育普及。

**「影响」** 中小学将需要新增 AI 与信息技术课程，教师需接受相关培训；高等院校将开设 AI 及前沿科技通识课程，教育部门将监督实施进度。

**标签**: `#AI education`, `#government policy`, `#science literacy`

---

<a id="item-tech-news-20"></a>
### [DeepSeek Harness 发布 Linux AppImage 安装包](http://download.deepseek.com/desktop/dsh-latest-linux-x64.AppImage) ⭐️ 6.0/10

DeepSeek Harness 现在提供官方 Linux AppImage 安装包，支持 x64 架构，用户可直接下载并运行，无需额外安装步骤。

telegram · zaihuapd · 12月28日 14:28

**「背景」** DeepSeek Harness 是 DeepSeek 开发的开源 AI 代理运行时，提供模型、工具、会话、沙箱等功能，构建和运行 AI 代理的完整环境。

**「影响」** 此安装包让 Linux 用户可以快速部署 DeepSeek Harness，无需手动编译或配置依赖，降低部署门槛。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/DeepSeek">DeepSeek - Wikipedia</a></li>
<li><a href="https://www.deepseek.com/en/harness/">DeepSeek Harness | Explore the limits of intelligence</a></li>

</ul>
</details>

**标签**: `#DeepSeek`, `#Linux`, `#AppImage`, `#AI tools`

---

## 财经新闻

<a id="item-finance-news-1"></a>
### [2026 年美国股市与宏观关键事件回顾](https://www.cnbc.com/2026/12/28/2026-markets-in-six-charts-sp-500-nvidia-oil-and-the-fed.html) ⭐️ 8.0/10

美国联邦储备委员会在 2026 年 9 月和 12 月分别加息，将基准隔夜利率提升至 4.00%至 4.25%区间。

rss · CNBC Finance · 12月28日 17:31

**「背景说明」** 伊朗战争自 2026 年 2 月 28 日爆发后，霍尔木兹海峡的航运量骤降约 96%，导致油价上扬；同年 5 月，凯文·沃什接任美联储主席并在 9 月启动加息。

**「影响简述」** 美国消费者的汽油价格因油价上涨在 2026 年 3 月从每加仑 2.98 美元升至 3.98 美元，全年仍比去年高出 0.5 美元。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/2026_Strait_of_Hormuz_crisis">2026 Strait of Hormuz crisis - Wikipedia</a></li>
<li><a href="https://en.wikipedia.org/wiki/Kevin_Warsh">Kevin Warsh - Wikipedia</a></li>

</ul>
</details>

**标签**: `#AI`, `#Oil markets`, `#Federal Reserve`, `#IPOs`, `#Nvidia`

---

<a id="item-finance-news-2"></a>
### [工行、农行、建行计划 2027 年网络安全预算增长约 10% 至 15%](https://www.reuters.com/world/chinese-banks-raise-cybersecurity-spending-2027-ai-hacking-fears-mount-sources-2026-12-28/) ⭐️ 7.0/10

工商银行、农业银行和建设银行计划将 2027 年网络安全预算提高约 10% 至 15%，以防 AI 辅助黑客攻击并试行抗量子加密。

telegram · zaihuapd · 12月28日 12:09

**「背景」** 三家国有大行因 AI 辅助黑客攻击风险和量子计算威胁，正升级系统并采用抗量子密码。

**「影响」** 预计每年改用抗量子密码的成本超过 5 亿元，主要影响这些银行的运营预算。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Post-quantum_cryptography">Post-quantum cryptography - Wikipedia</a></li>
<li><a href="https://en.wikipedia.org/wiki/AI_hacking">AI hacking</a></li>

</ul>
</details>

**标签**: `#cybersecurity`, `#Chinese banks`, `#quantum encryption`, `#AI hacking`

---
{% endraw %}
