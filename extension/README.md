# 小羊Plus Account ID 快捷助手（适用于 ChatGPT）

纯本地、开源的 Chrome / Microsoft Edge（Manifest V3）浏览器扩展，帮助国内用户在已登录 `https://chatgpt.com` 的页面一键提取并复制 36 位纯 **Account ID**，避免手误复制双引号或填错 `user-` ID。

## 核心特点
- **最小权限**：仅申请 `activeTab` 和 `scripting`，不申请全站读取权限，安装无高危警告。
- **纯本地零上传**：仅在用户主动点击插件图标时本地读取 `account.id`、`user.email` 和 `account.planType`，绝不触碰密码、验证码或 `accessToken`。
- **实用快捷入口**：内置一键跳转「查看订阅账单（区分银行卡 / App Store）」、「查看 Codex 每周额度重置时间」以及小羊Plus 图文/视频教程。

## 在 Edge 或 Chrome 中加载

1. 克隆仓库或[下载源码 ZIP](https://github.com/zhaozhao010/chatgpt-pluspro-tutorial/archive/refs/heads/main.zip) 并解压。找到包含 `manifest.json` 的 `extension/` 文件夹。
2. 在 Edge 打开 `edge://extensions/`，或在 Chrome 打开 `chrome://extensions/`，启用「开发者模式」。
3. 点击「加载解压缩的扩展」，选择上一步的 `extension/` 文件夹。
4. 登录 `https://chatgpt.com`，在该标签页点击扩展图标。核对弹窗里的邮箱和套餐，再点击「一键复制 36 位 Account ID」。

## 源码与隐私

[扩展清单](manifest.json)声明权限。[弹窗脚本](popup.js)中的 `runCheck` 检查当前标签页，`readLocalAccountInfo` 在该标签页请求 ChatGPT 同源会话接口。浏览器解析响应后，只把账号标识、邮箱和套餐类型传给弹窗。复制按钮只复制账号标识。详见[隐私政策](PRIVACY.md)。
