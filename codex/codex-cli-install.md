---
layout: default
title: "Codex CLI 安装教程：Windows、macOS 与 Linux"
description: "提供 Codex CLI 在 Windows、macOS 与 Linux 上的官方安装、登录、更新、卸载和常见错误排查步骤。"
permalink: /codex/codex-cli-install.html
tech_article: true
date_modified: "2026-12-27"
keywords:
  - "Codex CLI 安装"
  - "Codex CLI 教程"
---

# Codex CLI 安装教程：Windows、macOS 与 Linux

小羊Plus 为独立第三方服务平台，非 OpenAI 官方。

有 Node.js 和 npm 的电脑可直接安装 Codex CLI。macOS 和 Linux 也可以使用独立安装器。装好后，进入项目目录运行 `codex`，用原来的 ChatGPT 账号登录。

遇到手机验证提示，先确认网页端和 CLI 使用同一个账号，再按[官方验证说明](https://help.openai.com/en/articles/8983040-what-does-phone-verification-look-like)操作。

## 方法一：macOS／Linux 独立安装器

在终端执行官方命令：

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

更新时重新执行同一命令。若不希望直接通过管道执行脚本，可先下载并自行审阅内容，再在确认来源和操作后运行。

## 方法二：使用 npm 安装

先确认系统已安装仍受支持的 Node.js 与 npm：

```bash
node --version
npm --version
```

然后安装官方包：

```bash
npm install -g @openai/codex
```

验证安装：

```bash
codex --version
```

升级 npm 版本的 Codex CLI：

```bash
npm install -g @openai/codex@latest
```

Windows 如果提示找不到 `codex`，先关闭并重新打开 PowerShell，再检查 npm 全局可执行目录是否在 `PATH` 中。Windows 原生环境与 WSL 是两个独立环境；在哪个环境运行，就在那个环境安装并验证。

## 首次登录与运行

进入一个 Git 仓库或项目目录：

```bash
cd path/to/your-project
codex
```

首次运行时按界面选择登录方式。使用 ChatGPT 登录通常消耗账号方案中的 Codex 用量；选择 API Key 等其他可用方式时，可能走独立的 OpenAI API 计费。不要把 API Key 写入仓库、聊天记录或公开截图。

进入交互界面后，可先尝试：

```text
解释这个项目的目录结构，暂时不要修改文件。
```

常用命令包括：

```text
/status
/model
/permissions
/review
```

其中 `/status` 可查看当前会话和用量状态，`/permissions` 用于检查允许 Codex 执行的操作。

## 第一次使用的安全检查

1. 先执行 `git status`，确认项目当前状态。
2. 从只读任务开始，观察 Codex 会读取哪些文件和运行哪些命令。
3. 修改前建立 Git 提交或其他可恢复检查点。
4. 不要在提示中粘贴密码、验证码、Session、Access Token 或 Cookie。
5. 完成后查看 `git diff`，运行测试，再决定是否保留修改。

需要了解 Codex CLI、VS Code、Cursor 与 OpenCode 的安装差异时，可参考[Codex 中文安装登录教程](https://xiaoyangplus.com/guides/codex-2026-cli-vs-code-cursor-opencode.html)。

## 常见问题

### `codex` 命令找不到怎么办？

重新打开终端，运行 `npm prefix -g` 或系统等效命令确认全局安装位置，并检查该位置的可执行目录是否在 `PATH`。如果同时使用 Windows 与 WSL，分别运行 `codex --version`，不要混用两边的安装路径。

### 使用 ChatGPT 登录还是 API Key？

个人交互使用可优先选择 ChatGPT 登录，并按账号方案计算用量；自动化或需要独立 API 账单时，再根据官方认证文档选择适合的方式。两套账单不要混为一谈。

### 如何卸载 npm 版本？

```bash
npm uninstall -g @openai/codex
```

## 官方参考资料

- [Codex CLI — OpenAI Docs](https://learn.chatgpt.com/docs/cli)
- [Codex 认证方式 — OpenAI Docs](https://learn.chatgpt.com/docs/auth)
- [Codex CLI 命令参考 — OpenAI Docs](https://learn.chatgpt.com/docs/developer-commands?surface=cli)

[返回 Codex 知识库](README.md) · [Codex 额度指南](codex-usage-limits.md)
