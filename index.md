---
layout: default
title: "2027 年 1 月实测｜ChatGPT Account ID 站内直充与订阅故障速查表"
description: "按订单状态排查付款未跳转、Account ID 格式错误、iOS 订阅冲突、Pro 续费后 Codex 周额度未重置和发票问题。"
permalink: /
---

<a id="chatgpt-plus--pro-订阅进度核验与异常速查中心"></a>

# 2027 年 1 月实测｜ChatGPT Plus / Pro 订阅进度核验与异常速查中心

小羊Plus 为独立第三方服务平台，非 OpenAI 官方。

**2027 年 1 月 1 日流程复核** · [观看 5 分 47 秒站内直充视频](https://xiaoyangplus.com/guide.html)

[GitHub 主仓库 · ChatGPT充值与代充完整图文教程](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial) ｜ [小羊Plus官网 · 订单查询与站内直充](https://xiaoyangplus.com)

<a id="tutorial"></a>

## 按当前进度速查

微信或支付宝付款后，回到原浏览器填写 36 位 Account ID。订单页看排队进度，ChatGPT 账号里看最终套餐。

| 你卡在哪一步 | 现在做什么 |
| --- | --- |
| 不确定买哪一档 | 对照[渠道对比表](chatgpt-chongzhi-daichong-2026.md)，核对 Plus、Pro 100 或 Pro 200 的期限和含票价 |
| 银行提示拒付 | 先查是否已扣款。没有流水，再查跨境扣款权限。[银行卡被拒排查 Issue](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial/issues/4) |
| 付款后没有自动跳转 | 从「订单查询」找原订单，进入直充页。[直充简版](chatgpt-plus-pro-weChat-alipay.md) · [付款问答](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial/issues/3) |
| Account ID 格式错误 | 看是否带有引号、空格、字段名。按 [ID 查询步骤](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial#account-id-lookup)重新复制 |
| 正在排队 | 记下订单号。关掉浏览器后仍可从原订单查看实时进度 |
| 已完成，仍显示 Free | 刷新 chatgpt.com，核对邮箱、登录方式和工作区，再对照[套餐生效截图](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial#xiaoyangplus-recharge) |

## 查询 Account ID 的开源工具

已安装 Tampermonkey，可用 [Greasy Fork 快捷复制助手](https://greasyfork.org/zh-CN/scripts/613585-%E5%B0%8F%E7%BE%8Aplus-chatgpt-account-id-%E5%BF%AB%E6%8D%B7%E5%A4%8D%E5%88%B6%E5%8A%A9%E6%89%8B)。在已登录的 ChatGPT 页面复制 ID 后，核对首尾字符再提交。

[浏览器扩展](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial/tree/main/extension)已开源，并已提交 Chrome、Edge 和 Firefox 三家商店审核。

<a id="12-月续费与开票排查"></a>

## 续费与开票排查

### 订阅还没到期，能直接升级吗？

查上次收据。网页银行卡订阅仍有效时，等原周期到期再用小羊Plus的 iOS 渠道。原订阅走 Apple App Store，可直接升级覆盖，先确认新周期从哪天开始。

### Pro 续费成功，为什么 Codex 周额度没到 100%？

打开 Settings → Usage，对照订阅到期日和每周用量重置时间。原用量周期还没结束时，续费后仍会显示本周已用部分。[查询 Codex 剩余额度]({{ '/codex/codex-usage-limits.html' | relative_url }})

### 公司报销，付款前要填哪些信息？

勾选含票价，核对公司全称、税号和收票邮箱。个人垫付也要先问清财务要求的抬头。[查看开票步骤](https://xiaoyangplus.com/guides/chatgpt-gemini-invoice-reimbursement-2026.html)

<a id="risk-guide"></a>

### 直充需要登录验证码吗？

直充页只填 Account ID。密码、验证码和 Session 都留在自己设备上。若桌面端要求身份验证，先在网页端核对已开通的账号，再用原登录方式完成验证。
