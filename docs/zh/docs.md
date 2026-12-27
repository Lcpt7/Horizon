---
layout: default
title: Horizon 中文文档
permalink: /zh/docs/
---

<div class="eyebrow">HORIZON / DOCUMENTATION</div>

# 中文文档

这里整理 Horizon 的主要使用说明。每份指南均提供中文内容，并保留对应英文技术文档入口，方便对照仓库实现。

{% include doc-nav.html %}

## 使用指南

### 01 / 配置指南

从 API Key 的环境变量管理开始，了解模型配置、多模型回退、信息源、筛选阈值与日报发布设置。

[阅读配置指南 →]({{ '/zh/configuration/' | relative_url }})

### 02 / 信息源采集

了解 Horizon 如何从 RSS、Hacker News、Reddit、GitHub 等渠道发现候选内容，以及采集失败时如何排查。

[阅读信息源指南 →]({{ '/zh/scrapers/' | relative_url }})

### 03 / 内容评分机制

了解内容如何经过 Profile 路由、AI 分析、评分、阈值过滤、主题去重和日报配额，最终进入每日简报。

[阅读评分机制 →]({{ '/zh/scoring/' | relative_url }})

---

**说明：** 中文指南用于帮助理解主要概念和常见配置。涉及精确字段、边界行为或代码实现时，请同时参考仓库当前版本及英文原始文档。
