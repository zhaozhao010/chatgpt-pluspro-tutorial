# ChatGPT Plus / Pro 微信与支付宝开通步骤简版

小羊Plus 为独立第三方服务平台，非 OpenAI 官方。

**2026 年 12 月 25 日实测** · [5 分 47 秒完整视频](https://xiaoyangplus.com/guide.html)

手机付款、电脑查 ID 时，把原订单页留在手机浏览器里。付款后切回这个标签页，就能看到直充入口。

## 下单前先查两件事

- **原订阅**。网页银行卡订阅没到期，等它到期再转 iOS。原订阅是 App Store，可直接升级覆盖。
- **发票**。公司报销先备好抬头、税号和收票邮箱，结算时选含票价。

## 从付款到到账

1. 打开[小羊Plus套餐页](https://xiaoyangplus.com/packages.html)，选择 ChatGPT Plus、Pro 100 或 Pro 200，检查订阅期限。
2. 选微信或支付宝付款。回到浏览器自动进入站内直充页。页面关了，从「订单查询」进入原订单。
3. 在自己的浏览器中登录目标 ChatGPT 账号，按[本地查询步骤](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial#account-id-lookup)或用[油猴脚本](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial/tree/main/tools)查看 Account ID。
4. 复制完整的 36 位标识，保留四个短横线。只粘贴 ID，去掉引号和空格。直充全程无需提交密码、验证码或 Session。
5. 对照首尾字符，校验通过后提交。系统自动排队，进度在订单页实时更新。
6. 看到「充值已完成」，回到 [ChatGPT](https://chatgpt.com/) 刷新，检查套餐与订阅日期。

## 已经付了钱，下一步找哪里？

| 情况 | 处理方法 |
| --- | --- |
| 微信已扣款，浏览器还在结算页 | 先回原订单查付款状态，保留支付流水，别再付一次 |
| ID 长度不对 | 直接复制原文，避免用截图识别。分组长度依次为 8、4、4、4、12 |
| 手机显示完成，电脑仍显示 Free | 对照两端的邮箱和工作区，检查是否误登了另一个账号 |
| 套餐已续上，Codex 周额度仍低 | 查 Usage 的周刷新日，别为同一周期重复续费 |

[比较直充和官网订阅](chatgpt-chongzhi-daichong-2026.md) · [回主仓库查看七张实测截图](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial#xiaoyangplus-recharge)
