---
layout: default
title: "Codex 中文知识库：从入门到额度与 CLI"
description: "介绍 OpenAI Codex 的用途、使用界面、套餐与 API 计费区别，并链接额度、Credits 和 CLI 中文教程。"
permalink: /codex/
tech_article: true
date_modified: "2026-12-27"
keywords:
  - "Codex 中文教程"
  - "Codex 入门"
---

# Codex 中文知识库：从入门到额度与 CLI

小羊Plus 为独立第三方服务平台，非 OpenAI 官方。

第一次用 Codex，可以从一个具体问题开始，比如让它在当前项目里找出“登录按钮点击后调用了哪个函数”。先读它给出的文件路径和调用顺序，确认找对位置，再让它改代码、跑测试。

Codex 可以从网页、桌面端、终端或 IDE 里使用。开始前先确认当前工作区和登录方式，尤其是同时使用个人订阅和 API Key 时。

## 从哪里开始

| 你的问题 | 建议阅读 |
| --- | --- |
| Codex 是什么，适合做什么 | 当前页面 |
| Plus／Pro 的 Codex 额度怎么算 | [Codex 额度指南](codex-usage-limits.md) |
| 套餐额度用完后如何使用 Credits | [Codex Credits 指南](codex-credits.md) |
| 如何在终端安装和运行 Codex | [Codex CLI 安装指南](codex-cli-install.md) |

## Codex 适合哪些任务

- 阅读陌生仓库，解释目录、依赖和调用关系；
- 在明确需求下修改一个或多个文件；
- 运行测试、构建、Lint 和类型检查；
- 分析错误日志并修复可复现的问题；
- 审查 Git diff，指出回归风险；
- 将可重复的开发步骤编排为脚本或自动化任务。

例如修复登录按钮时，先复现错误，再让 Codex 修改相关文件。用 `git diff` 检查改动，分别测试登录成功、密码错误和网络超时三种情况。

## ChatGPT 套餐与 API 计费要分开

OpenAI 当前将 Codex 纳入多个 ChatGPT 方案，但不同计划的可用量不同。使用 ChatGPT 账号登录时，通常使用方案所含用量；在支持的本地场景改用 API Key 时，则按 OpenAI API 账户单独计费。购买 ChatGPT Plus 或 Pro 不会自动赠送 API 余额。

Plus／Pro 的限额也不是“固定能发多少条”。模型、上下文长度、任务复杂度、推理强度、工具调用以及本地或云端执行方式都会影响消耗。详见 [Codex 官方定价与用量说明](https://learn.chatgpt.com/docs/pricing)。

## 安全使用原则

1. 只让 Codex 访问完成任务所需的仓库和工具。
2. 执行命令前检查目标路径、影响范围和是否可恢复。
3. 不在提示词、配置文件或仓库中粘贴密码、验证码、Session、Access Token 或 Cookie。
4. 使用环境变量或专用密钥管理工具保存必要凭证，并避免提交到 Git。
5. 合并前查看 diff，并执行与风险匹配的测试。

[Codex CLI、VS Code、Cursor 与 OpenCode 使用教程](https://xiaoyangplus.com/guides/codex-2026-cli-vs-code-cursor-opencode.html)可作为中文扩展阅读。

## 官方参考资料

- [Codex 官方文档](https://learn.chatgpt.com/docs)
- [Codex 定价与使用量](https://learn.chatgpt.com/docs/pricing)
- [Codex CLI](https://learn.chatgpt.com/docs/cli)
- [在 ChatGPT 套餐中使用 Codex — OpenAI Help Center](https://help.openai.com/en/articles/11369540)

[返回仓库 README](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial) · [安装 Codex CLI](codex-cli-install.md)
