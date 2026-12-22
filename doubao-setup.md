# 饭点使用豆包 Mini

1. 登录 [火山方舟控制台](https://console.volcengine.com/ark/region:cn-beijing/overview)，完成账户所需的实名认证。
2. 在模型广场搜索 Seed 2.0 Mini，开通模型。饭点使用的模型 ID 为 `doubao-seed-2-0-mini-260428`，需确保账户可调用此版本。
3. 进入控制台的 API Key 管理，创建有此模型调用权限的 Key。按账户提示检查余额、免费额度和计费方式。
4. 饭点安卓版进入「我的 → 检查网页更新」，更新后重新打开应用。
5. 打开拍照记餐，拍照或选图，在确认餐食页面展开「联网识别 · 豆包 Mini / 百炼」，选择「豆包 Mini · 火山方舟」。
6. 在饭点密钥输入框粘贴自己的 Key，可补充盘子直径或已知米饭重量，点击「同意发送并识别」。每次点击会调用一次接口，可能产生费用。
7. 核对菜名及可食克数，再确认记录。热量由饭点食物库计算。照片可单独保存到回顾，保留 365 天。

Key 只用于本次请求，不写入记录、备份、照片或代码仓库。不要把真实 Key 发到聊天或提交到 GitHub。

当前安卓应用通过已经内置的 Capacitor HTTP 插件调用火山 HTTPS 接口，无需为了本次接入重新安装。手机网页使用浏览器请求，能否直连受服务商跨域规则影响，建议使用安卓版。

图片与菜名表会传给火山方舟。默认关闭深度思考、限制输出长度，并且不自动重试收费请求。实际消耗以火山返回的用量和账单为准，不能把前文举例的 Token 数当作饭点每餐的固定消耗。

401/403 通常需检查 Key 和权限，400/404 需检查模型开通及版本可用性，429 需检查限流、额度和余额。遇到失败可先保存照片，稍后再试。

已完成模拟接口流程测试。尚无真实 Key，未完成实际模型识别测试，也未验证用户手机上的表现。单张照片无法准确测量熟食重量和用油量。

官方资料包括 [模型列表](https://docs.volcengine.com/docs/ark/model-list?lang=zh)、[图片理解](https://console.volcengine.com/ark/region:cn-beijing/docs/image-understanding) 和 [价格表](https://console.volcengine.com/ark/region:cn-beijing/docs/model-pricing)。
