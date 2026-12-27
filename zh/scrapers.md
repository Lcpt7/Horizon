---
layout: default
title: 信息源采集指南（中文）
permalink: /zh/scrapers/
---

{% include doc-nav.html %}

# 信息源采集指南

Scraper（采集器）负责从外部站点或 API 获取候选内容，并统一转换为 Horizon 内部的内容对象。它只负责“找到内容”，后续的 Profile 路由、AI 分析、评分、去重和摘要生成由处理流水线完成。

官方实现细节：[Source Scrapers（英文原文）]({{ '/scrapers' | relative_url }})。

## 常见信息源

| 来源 | 能采集什么 | 使用提示 |
| --- | --- | --- |
| Hacker News | 热门技术文章、分数、评论 | 适合观察开发者社区正在讨论什么。 |
| RSS / Atom | 博客、研究机构、项目更新 | 最适合长期订阅高质量、主题明确的站点。 |
| Reddit | Subreddit 帖子、用户动态和评论 | 需要关注社区质量、排序方式和请求限制。 |
| GitHub | 用户公开动态、仓库 Release | 适合追踪开源项目、维护者和版本发布。 |
| Telegram | 公开频道消息 | 频道内容质量差异较大，建议精选来源。 |
| Twitter / X | 用户推文及部分搜索结果 | 可能需要第三方服务或已登录浏览器会话。 |
| Google News / GDELT | 按关键词发现新闻 | 适合补充媒体报道，但需要控制重复与噪声。 |
| OpenBB | 公司新闻及可选财报信息 | 属于可选依赖，适合金融相关 Profile。 |

具体可用能力受当前代码、配置和外部平台接口变化影响；上表不是对每种来源都能无条件访问的承诺。

## RSS 是最容易维护的入口

一个 RSS 源通常由名称、Feed URL、启用状态和可选分类组成：

```json
{
  "name": "Example Engineering Blog",
  "url": "https://example.com/feed.xml",
  "enabled": true,
  "category": "programming",
  "profile": "tech-blog"
}
```

- `name`：用于识别来源。
- `url`：RSS 或 Atom 地址。
- `category`：可选的内容分组标签，可供日报配额使用。
- `profile`：可选，指定内容交给哪个 Profile 处理；省略或设为 `auto` 时可交由 AI 路由。

如果需要文章正文而不仅是 Feed 摘要，可为 RSS 源配置全文提取器。提取失败时应保留 Feed 原文，避免整条来源因此丢失。

## 采集失败不等于没有新内容

Horizon 会区分成功、成功但为空、部分失败和整体失败。某个来源请求失败时，其他正常来源仍可贡献内容；缺少凭证、依赖或请求耗尽也不应该被伪装成“成功但没有内容”。

排查某个来源时，建议依次检查：

1. Feed/API 地址是否仍然有效。
2. 是否需要 Token、Cookie 或可选 Python 依赖。
3. 是否遇到 HTTP 403、404、429 或平台反爬限制。
4. 采集时间窗、最低热度分数和条数上限是否过严。
5. 日志中是否有该来源的独立失败记录。

## 选择信息源的建议

与其一次添加大量来源，不如先建立一个小而稳定的集合：

- 每个关注领域先选 3–5 个高质量 RSS 或官方更新源。
- 用 GitHub Release 追踪确实关心的项目。
- 用 Hacker News、Reddit 等社区源发现线索，不把热度直接等同于质量。
- 定期移除失效、重复或长期低价值的来源。

采集器的完整字段、请求策略、返回对象和扩展方式请查阅[英文技术文档]({{ '/scrapers' | relative_url }})。
