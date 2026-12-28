# 隐私政策（Privacy Policy）

**小羊Plus Account ID 快捷助手（适用于 ChatGPT）** 严格遵守最小权限与纯本地运行原则：

1. **不收集、不存储、不传输任何用户数据**：本扩展没有后端服务器，不接入任何第三方统计/分析 SDK，不将用户的任何信息发送到外部网络。
2. **仅在用户主动点击图标时本地运行**：仅使用 `activeTab` 与 `scripting` 权限，在用户主动点击插件图标且当前标签页为 `https://chatgpt.com` 时，向当前页面同源接口 `/api/auth/session` 发起本地只读请求。
3. **严格最小字段读取**：脚本在浏览器本地仅读取用于展示核对的 `account.id`（36 位 Account ID）、`user.email`（当前登录邮箱）及 `account.planType`（当前套餐类型）；**绝不读取、不打印、不存储、不传输登录密码、邮箱验证码、Cookie 或 `accessToken` 等任何敏感凭据**。
4. **100% 开源可审计**：完整源码公开托管于 GitHub 仓库（`https://github.com/zhaozhao010/chatgpt-pluspro-tutorial`），任何用户均可审查全部代码。

联系与隐私咨询：https://xiaoyangplus.com/privacy.html / 1224806795@qq.com
