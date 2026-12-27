---
layout: default
title: 配置指南（中文）
permalink: /zh/configuration/
---

# 配置指南

Horizon 的配置可以理解为三层：**密钥放在环境变量中，运行参数写在 JSON 配置中，AI 的分析与写作规则放在 Profile 中。** 这样可以更换模型或信息源，而不必改动程序代码。

官方详细字段说明：[Configuration Guide（英文原文）](../configuration.md)。

## 1. 配置文件分别负责什么

| 位置 | 用途 | 是否适合保存密钥 |
| --- | --- | --- |
| `.env` / GitHub Secrets | API Key、Webhook 地址等敏感值 | 是 |
| `data/config.json` | AI 模型、信息源、采集时间窗、筛选阈值、发布渠道 | 否，写环境变量名称 |
| `profiles/<profile-id>/` | 内容分类规则、评分标准、摘要与背景分析模板 | 否 |

配置文件默认位于 `data/config.json`，Profile 默认位于 `profiles/`。命令行可用 `--data-dir` 改变数据目录，或用 `--config` 指定配置文件；两者同时使用时，配置文件路径和日报归档目录仍分别生效。

## 2. API Key 的正确写法

**不要把真实密钥写进 `config.json`，更不要提交到 Git。** 配置中填写环境变量名：

```json
{
  "ai": {
    "provider": "gemini",
    "model": "gemini-2.5-flash",
    "api_key_env": "GOOGLE_API_KEY"
  }
}
```

然后在本地 `.env` 或 GitHub Actions Secrets 中设置 `GOOGLE_API_KEY` 的真实值。这里的 `api_key_env` 是变量名，不是 API Key 本身。

常见变量名包括：

| 服务 | 环境变量名示例 |
| --- | --- |
| OpenAI | `OPENAI_API_KEY` |
| Gemini | `GOOGLE_API_KEY` |
| Groq | `GROQ_API_KEY` |
| 智谱 / Zhipu | `ZHIPU_API_KEY` 或配置中实际使用的变量名 |
| OpenRouter | `OPENROUTER_API_KEY` |
| DeepSeek | `DEEPSEEK_API_KEY` |

变量名必须与配置中的 `api_key_env` 完全一致；最终以你当前仓库的工作流和配置为准。

## 3. 多模型回退链

如果希望一个模型限流或服务不可用时自动切换，可以使用 `ai.models` 数组按顺序配置多个模型。每个条目可以分别指定服务商、模型 ID、API Key 环境变量和兼容接口地址。

```json
{
  "ai": {
    "models": [
      {
        "provider": "groq",
        "model": "填写服务商支持的模型 ID",
        "api_key_env": "GROQ_API_KEY"
      },
      {
        "provider": "openai",
        "model": "填写兼容接口模型 ID",
        "base_url": "https://example.com/v1",
        "api_key_env": "EXAMPLE_API_KEY"
      }
    ],
    "languages": ["zh"],
    "temperature": 0.3
  }
}
```

这是结构示例，不是可直接复制使用的模型清单。模型 ID、接口地址和免费额度会变化，必须以服务商官方文档和账户实际权限为准。

Horizon 会从列表前部开始尝试；遇到代码支持回退的限流、服务端错误、连接失败或空响应时，会继续尝试后续模型。回退链不是额度扩容：如果所有服务都达到限额，任务仍可能失败。不同供应商的免费额度也不等价，建议控制采集数量和并发，避免一次运行耗尽额度。

## 4. 信息源、筛选与语言

- `sources`：配置 RSS、Hacker News、Reddit、GitHub 等采集来源。
- `collection.time_window_hours`：控制回看多少小时内发布的内容。
- `processing.profile_settings`：按 Profile 设置评分阈值和主题去重。
- `digest.max_items`：限制日报最终条数；还可以按类别设置配额。
- `ai.languages`：设置日报生成语言，例如 `["zh"]` 或 `["zh", "en"]`。

注意：**生成双语日报与网页界面语言切换是两回事。** 只有在本次运行确实生成了对应语言的日报时，文章页才会出现该语言选项。

## 5. 推荐的配置检查顺序

1. 检查每个 `api_key_env` 是否对应一个已配置的环境变量。
2. 确认模型 ID、`base_url` 和供应商协议匹配。
3. 先用少量信息源和较低条数运行，检查输出质量与 API 用量。
4. 检查每个 Profile 的阈值，避免设置过高导致日报为空。
5. 确认 Pages、邮件、Webhook 或其他投递渠道的凭证也已注入运行环境。

完整参数、模型特殊选项和各发布渠道字段请查阅[英文配置参考](../configuration.md)。
