---
layout: default
title: 中文文档导览
permalink: /zh/docs/
---

# Horizon 中文文档导览

这里不是英文文档的逐句机翻，而是面向实际使用者的中文说明：先解释每个模块解决什么问题，再链接到持续更新的英文技术细节。涉及配置字段和行为时，以仓库当前版本的英文文档与代码为准。

## 从这里开始

<div class="doc-grid">
  <a class="doc-card" href="{{ '/zh/configuration/' | relative_url }}"><span class="doc-index">01 / SETUP</span><strong>配置指南</strong><span>模型、API Key、信息源、筛选和发布。</span><span class="doc-arrow">↗</span></a>
  <a class="doc-card" href="{{ '/zh/scrapers/' | relative_url }}"><span class="doc-index">02 / SOURCES</span><strong>信息源采集</strong><span>RSS、Hacker News、GitHub、Reddit 等。</span><span class="doc-arrow">↗</span></a>
  <a class="doc-card" href="{{ '/zh/scoring/' | relative_url }}"><span class="doc-index">03 / EDITORIAL</span><strong>评分与筛选</strong><span>AI 如何判断价值、去重并挑选日报内容。</span><span class="doc-arrow">↗</span></a>
</div>

## 其他模块

| 中文说明 | 对应英文文档 | 主要内容 |
| --- | --- | --- |
| [Profile（内容处理方案）]({{ '/profiles' | relative_url }}) | [Processing Profiles]({{ '/profiles' | relative_url }}) | 定义内容适用范围、评分标准和最终输出结构。 |
| [全文提取器]({{ '/extractors' | relative_url }}) | [Content Extractors]({{ '/extractors' | relative_url }}) | 从文章链接提取正文，补足 RSS 摘要。 |
| [版本升级]({{ '/upgrading' | relative_url }}) | [Upgrading Horizon]({{ '/upgrading' | relative_url }}) | 旧版配置迁移、检查和回滚。 |
| [Agent Skill]({{ '/agent-skill' | relative_url }}) | [Agent Skill]({{ '/agent-skill' | relative_url }}) | 让支持 Skill 的 AI 助手协助安装、配置和维护 Horizon。 |
| [ChatGPT 授权接入]({{ '/chatgpt' | relative_url }}) | [Sign in with ChatGPT]({{ '/chatgpt' | relative_url }}) | 使用符合条件的 ChatGPT 订阅授权流程。 |

> 说明：上表为这些英文技术文档提供中文定位和用途说明；链接会打开对应的官方详细文档。后续可逐篇补充完整中文版本。

## 页面与日报

- [返回 Horizon 首页]({{ '/' | relative_url }})
- [查看中文 RSS]({{ '/feed-zh.xml' | relative_url }})
- [查看英文 RSS]({{ '/feed-en.xml' | relative_url }})
- [查看 GitHub 仓库](https://github.com/Lcpt7/Horizon)
