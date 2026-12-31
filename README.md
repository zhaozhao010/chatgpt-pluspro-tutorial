<a id="2026-国内-chatgpt充值与chatgpt代充指南微信支付宝开通-pluspro"></a>

# 2027 年 1 月实测｜国内 ChatGPT充值与ChatGPT代充指南：微信／支付宝开通 Plus、Pro

[小羊Plus](https://xiaoyangplus.com) 为独立第三方服务平台，非 OpenAI 官方。

**2027 年 1 月 1 日流程复核** · [5 分 47 秒完整视频与图文教程](https://xiaoyangplus.com/guide.html) · [订阅故障速查表](https://zhaozhao010.github.io/chatgpt-pluspro-tutorial/)

ChatGPT Plus、Pro 100 和 Pro 200 都可以用微信或支付宝付款。付款后，浏览器自动进入小羊Plus站内直充页。填入自己的 **36 位 Account ID**，就能查看排队进度，全程无需向平台提供密码、验证码、Session、Access Token 或 Cookie。下方七张图记录了 2026 年 12 月 25 日一笔 Plus 订单从选套餐到确认到账的过程。

## 目录

- [项目介绍](#overview)
- [ChatGPT充值与代充教程](#tutorial)
  - [小羊Plus站内直充](#xiaoyangplus-recharge)
  - [如何查询 Account ID](#account-id-lookup)
  - [ChatGPT 官网直接订阅](#official-subscription)
- [常见问题排查](#before-subscribe)
- [Plus、Pro 与 Codex 对比](#comparison)
- [Codex 教程](#codex-guides)
- [Account ID 与订单安全](#risk-guide)
- [常见问题 FAQ](#faq)
- [官方参考资料](#official-references)
- [售后与问题反馈](#support)
- [更新日志](#changelog)

<a id="overview"></a>

## 项目介绍

第一次开通，先确认[所在地区是否支持 ChatGPT](https://help.openai.com/en/articles/7947663-chatgpt-supported-countries)，再登录准备升级的账号。已有订阅的用户，先打开「设置 → 账户」查原付款渠道和到期日。**网页银行卡订阅还没到期时，先别买 iOS 渠道的续费。**

只想比付款方式和售后，可以看[渠道对比表](chatgpt-chongzhi-daichong-2026.md)。手机上边付款边操作，打开[微信／支付宝直充简版](chatgpt-plus-pro-weChat-alipay.md)更方便。

<a id="tutorial"></a>

## ChatGPT充值与代充教程

<a id="xiaoyangplus-recharge"></a>

### 方法一：小羊Plus站内直充

#### 1. 选择套餐

打开[套餐价格页](https://xiaoyangplus.com/packages.html)，找到 ChatGPT Plus、Pro 100 或 Pro 200。这里也列有 Codex 点数和 Gemini Pro。给 ChatGPT 续费时，先确认商品名和订阅周期，别误买成 Codex 点数。

![选择 ChatGPT Plus、Pro 100 或 Pro 200 套餐](https://xiaoyangplus.com/assets/guide/02-packages.png?v=20261225)

#### 2. 选微信或支付宝，报销先勾含票价

企业采购或个人垫付后需要公司报销，先跟财务核对开票资料。勾选「需要开票」，检查含票价，填写公司抬头、税号和收票邮箱，再付款。增值税电子普通发票会发到预留邮箱。个人抬头和公司抬头容易选错，付款前看一遍[发票报销指南](https://xiaoyangplus.com/guides/chatgpt-gemini-invoice-reimbursement-2026.html)。

![结算页的微信、支付宝和开票选项](https://xiaoyangplus.com/assets/guide/03-checkout.png?v=20261225)

#### 3. 付款后回到原浏览器

从支付应用切回刚才的浏览器标签页，等待自动跳转到站内直充页。关掉了标签页也能继续，打开小羊Plus「订单查询」，找到刚付的订单，进入直充页即可。

![付款完成后自动进入小羊Plus站内直充页](https://xiaoyangplus.com/assets/guide/05-card-issued.png?v=20261225)

<a id="account-id-lookup"></a>

#### 4. 如何安全查询自己的 ChatGPT Account ID

装有 Tampermonkey 的用户可以直接安装 [Greasy Fork 上的「小羊Plus ChatGPT Account ID 快捷复制助手」](https://greasyfork.org/zh-CN/scripts/613585-%E5%B0%8F%E7%BE%8Aplus-chatgpt-account-id-%E5%BF%AB%E6%8D%B7%E5%A4%8D%E5%88%B6%E5%8A%A9%E6%89%8B)。脚本采用 MIT 许可，在已登录的 ChatGPT 页面请求同源接口，在浏览器内提取 36 位 ID。

在电脑的 Chrome 或 Edge 中登录 [ChatGPT](https://chatgpt.com/)，确认头像菜单里的邮箱和工作区。按 `F12`，打开 Console（控制台）。读懂下面的代码后，在当前 ChatGPT 标签页执行，它只打印 `account.id`。

```javascript
fetch('/api/auth/session').then(r=>r.json()).then(s=>console.log('Account ID:', s?.account?.id || '未找到'))
```

只复制 `Account ID:` 后面的值。**36 个字符包含 4 个短横线**，分组为 `8-4-4-4-12`。别带引号、空格或字段名，也别填 `user-` 开头的用户编号。显示「未找到」时先检查登录状态，再刷新重试。

![对照 Account ID 的分组和短横线检查格式](https://xiaoyangplus.com/assets/guide/06-redeem-verify.png?v=20261225)

**开源工具与延伸阅读**

- [Account ID 浏览器扩展源码与安装说明](./extension/README.md) · 已提交 Chrome Web Store、Microsoft Edge Add-ons 和 Firefox Add-ons 审核。
- [油猴脚本与网络自检工具](./tools/README.md) · 对照 Greasy Fork 快捷复制版和仓库菜单查询版，按需安装一种。

#### 5. 提交 Account ID，查看排队进度

把 36 位纯 Account ID 粘贴到直充页，点击「校验 Account ID 并下一步」。格式通过后，再对照原文核对首尾两组字符，确认目标账号再提交。系统自动排队，直充页实时显示进度。

![站内直充页填写 36 位 Account ID 并提交校验](https://xiaoyangplus.com/assets/guide/07-account-id-input.png?v=20261225)

#### 6. 回到 ChatGPT 确认到账

等原订单显示「充值已完成」，切回 chatgpt.com 并刷新。先看套餐名称，再打开设置核对订阅日期。下面两张图分别对应订单完成和 Plus 生效。

![小羊Plus订单显示充值已完成](https://xiaoyangplus.com/assets/guide/08-recharge-success.png?v=20261225)

![刷新 ChatGPT 后账号显示 Plus 已生效](https://xiaoyangplus.com/assets/guide/09-plus-active.png?v=20261225)

<a id="official-subscription"></a>

### 方法二：ChatGPT 官网直接订阅

1. 登录目标账号，在头像菜单选择「升级方案」。
2. 选择 Plus 或 Pro，核对结算币种、税费和下一次扣款日期。
3. 填写与发卡行记录一致的账单地址，完成银行验证，保存收据。
4. 回到「设置 → 账户」确认方案。若银行已有扣款记录，先查订单状态再决定是否重试。

<a id="recharge-vs-service"></a>

**官方直订和 ChatGPT代充有什么区别？** 最容易混淆的是查单入口。官网直订从账号账单查收据，App Store 内购从 Apple 订阅查，站内直充先查小羊Plus订单。微信或支付宝流水能证明付款，最终到账要看目标账号里的套餐。

<a id="before-subscribe"></a>
<a id="12-月常见问题排查"></a>

## 常见问题排查

### 银行卡订阅还没到期，能用 iOS 渠道升级吗？

按小羊Plus的 iOS 直充流程，先查原订阅来源。手机上安装了 ChatGPT，并不意味着订阅由 Apple 管理。

| 原订阅 | 下一步 |
| --- | --- |
| 网页银行卡扣款，仍在有效期 | 无法直接覆盖。准备换渠道时，先取消原订阅自动续费，等到期恢复 Free 再充 |
| iOS App Store 订阅 | 支持直接升级覆盖。Plus 升 Pro 前核对新周期起算日和全额费用，别按剩余天数估算补差价 |
| 记不清付款渠道 | 搜上次收据，分别查 ChatGPT 账单和 Apple 订阅，再决定何时续费 |

### Pro 100 / Pro 200 续费后，Codex 周额度为什么没回满？

**续费日和周额度刷新日分开看。** 打开「Settings → Usage」，记下 Weekly limit 旁的重置时间。比如周二续了同一档 Pro，原窗口周五才结束，周二看到的剩余额度仍可能低于 100%。如果只是为了继续跑任务，先查周刷新日，再决定何时续费。

### QQ、163、126 邮箱能用吗？桌面端要求手机验证怎么办？

新用户可以选「使用邮箱继续」，用能稳定收信的 QQ、163 或 126 邮箱注册和登录。这样少一次 Google 授权，换网络时也少一个可能触发额外验证的环节。已有账号沿用注册时的登录方式，尤其是用 Google 或 Apple 创建的账号。

准备从 Free 升级，可以先在网页端完成订阅并确认到账，再用同一账号登录桌面端。小羊Plus的排查手册提到，部分用户按这个顺序登录时少遇到手机验证。桌面端仍提示验证时，按[官方手机验证说明](https://help.openai.com/en/articles/8983040-what-does-phone-verification-look-like)操作。

<a id="payment-declined"></a>

### 银行卡被拒，或者扣了钱还显示 Free？

- **没有扣款**。查余额、有效期、账单邮编和跨境周期扣款权限，再向发卡行询问拒付原因。详见[银行卡支付失败排查](https://xiaoyangplus.com/guides/chatgpt-plus-payment-failed-guide.html)。
- **有待处理交易**。先向银行确认是预授权还是已入账，别连续提交。
- **订单已完成**。核对登录邮箱、登录方式和个人工作区。使用 Apple 隐藏邮箱时，检查中继邮箱。还有异常，按[常见排查手册](https://xiaoyangplus.com/guides/chatgpt-recharge-troubleshooting-2026.html)逐项核对。

<a id="comparison"></a>

## Plus、Pro 与 Codex 对比

| 选择 | 适合的工作 | 先看哪项数据 |
| --- | --- | --- |
| ChatGPT Plus | 日常写作、查资料、处理文件和小规模代码修改 | 常用任务能否在现有使用窗口内完成 |
| ChatGPT Pro 100 / Pro 200 | 经常处理多文件改动、长时间推理或密集编程 | 过去几周触及限额的频率，再比较两档费用 |
| Codex | 读仓库、写代码、跑测试和审查变更 | 用 ChatGPT 登录看套餐用量，用 API Key 看独立 API 账单 |

<a id="codex-guides"></a>

## Codex 教程

- [Codex 中文知识库入口](codex/README.md)
- [查询剩余额度与周重置时间](codex/codex-usage-limits.md)
- [额度用完后如何使用 Credits](codex/codex-credits.md)
- [安装并登录 Codex CLI](codex/codex-cli-install.md)

<a id="account-security"></a>
<a id="risk-guide"></a>

## Account ID 与订单安全

账号标识只填在原订单的直充页。不要把控制台截图、登录凭据或订单详情贴到公开 Issue。若同时登录了工作账号和个人账号，先切到目标工作区再取值。字段区别见 [Account ID 原理与操作说明](https://xiaoyangplus.com/guides/chatgpt-account-id-vs-session-guide-2026.html)。

<a id="faq"></a>

## 常见问题 FAQ

### ChatGPT Plus 国内怎么开通？

先查地区支持和现有订阅。能直接结算的账号可在官网升级，使用微信或支付宝可看[站内直充与官网订阅步骤](#tutorial)。

### ChatGPT代充需要把账号交给客服吗？

小羊Plus直充只需填写 Account ID，自己就能完成。提交前看一遍[账号与订单安全检查](#risk-guide)。

### 付款后页面关了，要重新下单吗？

打开「订单查询」继续原订单。看到排队进度就等这笔处理完，重复付款会多出一笔订单。

### Plus 和 Pro 都能用 Codex 吗？额度用完怎么办？

两者都包含 Codex。在 CLI 输入 `/status` 或打开 Usage，检查触发的是哪一项限额。可以等对应窗口重置，或查看账号中可用的 Credits 选项。

<a id="official-references"></a>

## 官方参考资料

- [ChatGPT Plus](https://help.openai.com/en/articles/6950777) · [ChatGPT Pro 档位](https://help.openai.com/en/articles/9793128)
- [通过 ChatGPT 使用 Codex](https://help.openai.com/en/articles/11369540) · [额度及重置时间](https://learn.chatgpt.com/docs/pricing)
- [银行卡拒付](https://help.openai.com/en/articles/7232916-why-was-my-credit-card-declined) · [账号登录排查](https://help.openai.com/en/articles/7426629-why-cant-i-log-in-to-chatgpt) · [服务状态](https://status.openai.com/)

<a id="xiaoyangplus"></a>
<a id="support"></a>

## 售后与问题反馈

小羊Plus订单、退款和发票问题，从官网客服入口提交订单号和异常时间。官网直订问题联系 [OpenAI 帮助中心](https://help.openai.com/)。教程有错漏可在仓库提 Issue，附上章节名称和复现步骤。

<a id="changelog"></a>

## 更新日志

- 2027-01-01：复核 Plus、Pro 100、Pro 200 站内免密直充流程，新增 Greasy Fork 开源脚本入口。浏览器扩展已提交 Chrome、Edge 和 Firefox 三家商店审核。
- 2026-12-27：升级为 Account ID 站内直充流程，更新 5 分 47 秒视频和七张实测截图，新增订阅渠道冲突、Codex 周额度、桌面登录及开票排查。
