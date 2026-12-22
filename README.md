# 饭点 · 日常饮食记录

一个可安装到手机主屏幕的轻量 PWA。未登录时，个人资料和饮食记录保存在当前浏览器；也可以登录账号启用跨设备云同步。

## 功能

- 填写年龄、生理性别、身高、体重、活动量和目标，估算 BMI 与每日热量参考。
- 选择减脂、增肌或保持不变；根据年龄和体重状况避免给未成年人生成成人热量目标，也不对低 BMI 用户自动设置减脂缺口。
- 从大锅菜、家常主食、家常菜、肉蛋豆、水果蔬菜、零食、饮料、乳品和熟食中搜索食物。
- 内置食物带有对应的原创矢量小插画，离线显示；用户自定义食物按分类显示插画。
- “最近”分类按最近记录顺序保留 8 种常选食物，便于重复记录固定搭配。
- “大锅菜”分类排在“全部”后面，含米饭、莴笋炒肉丝、水煮南瓜、炒土豆丝、红烧豆腐、番茄炒蛋、炒儿菜、黄瓜丁炒鸡丁和炝炒白菜等常见食堂配菜。熟食含缙云北门鸡肉摊及熙街周边的鸡肉、酥肉、串烫类选择；零食也补充了梅菜扣肉饼、肉松面包、米饼等日常选项。
- 大锅菜米饭按 50 克记录；主食增加食堂番茄米线、蒸红薯和干重 30 克的纯燕麦片。水果增加草莓、猕猴桃、芒果、菠萝、桃子、蓝莓、李子、樱桃、橘子、哈密瓜、木瓜和荔枝。
- “运动”页按运动类型、时长和体重估算消耗热量，也能手动填写手表或器材记录；每日汇总食物摄入、运动消耗和净摄入，可删除单条运动记录。
- 原生应用可在你点击后读取 iPhone Apple 健康或 Android Health Connect 的当日步数；步数折算净活动消耗，和可能重叠的运动取较高值。
- 原生应用可打开系统日历的提醒编辑界面；网页版本导出 `.ics` 文件供你导入，不读取已有日程。
- 按个、瓣或克数记录早餐、午餐、晚餐和加餐，自动换算热量、蛋白质、碳水和脂肪，并提示当天是否超过参考目标。苹果等整果按标准大小输入个数，柚子按瓣数；切块水果继续按克数。
- 添加包装食品或常吃食物的自定义营养信息，导入和导出 JSON 备份。
- 可查看最近 365 天的饮食与运动记录，保留最近日期快捷条；离线缓存。
- 可选 Supabase 邮箱账号登录；饮食、运动、资料和自定义食物同步到个人云端记录，支持新设备登录恢复。

## 在电脑上打开

需要通过本地 HTTP 服务打开，以启用离线缓存：

```powershell
cd D:\MealLog
py -m http.server 8000
```

浏览器打开 `http://localhost:8000`。如果电脑没有 Python，也可用任何静态文件服务器。

## 发布成长期可访问的网址

此目录是纯静态网页，当前发布在 GitHub Pages。用手机打开 [饭点饮食记录](https://silencer3zz.github.io/silencer/)；页面顶部的“添加到桌面”会调用浏览器安装入口，或显示 Safari、Chrome 的添加说明。Service Worker 会缓存应用文件，之后离线也可以继续记录。

## 接入手机健康与日历

当前 GitHub Pages 网页可以记录饮食、运动，并导出日历提醒文件。普通网页受 iOS 和 Android 系统权限限制，不能直接读取「健康」或 Health Connect 的步数。要读取手机健康平台，需安装本仓库提供的 Capacitor 原生应用：

```powershell
npm install
npm run native:sync
```

Android 原生项目已在 `android/`。用 Android Studio 打开它即可构建和安装。iOS 项目需在 macOS 上首次运行 `npx cap add ios`，再运行 `npm run native:sync`，然后用 Xcode 打开 `ios/App/App.xcworkspace`。首次点击读取时，在系统弹出的权限窗口中允许步数读取。Android 9（API 28）或更高版本且有 Google Play 服务时，饭点从 Health Connect 读取当日总步数；没有 Google Play 服务或 Health Connect 不可用时，回退到 Android 自带计步传感器，无需后台常驻。硬件每天首次读取建立起点，后续用增量估算，重启后重新取起点，可能漏记。该硬件传感器并非所有手机都有。

安卓 2.0 使用独立的应用 ID com.silencer3zz.fandian.live。原调试版可以先保留，用同一账号同步或 JSON 导出、导入迁移记录。安卓打包时请先按工作流安装 Python 依赖并运行 python scripts/prepare-vision.py。GitHub Actions 构建的 fandian-unsigned 需要在本机用固定的发行证书签名后安装。

### 发布网页内容

在持有网页签名密钥的 Windows 账户下修改网页，执行 node scripts/web-release.mjs，连同 web-release.json 一起提交到 Pages 的 (root) 分支。脚本只为清单内文件签名。密钥在用户本机 LocalAppData 下的 FandianBuild 目录，禁止提交。更换电脑前应安全备份两套签名密钥和解锁信息。应用校验 ECDSA P-256 签名、版本及各资源 SHA-256，下载到独立目录，启动成功后才替换旧版。网页更新保留相同的本地来源。原生插件、模型、原生桥、云服务配置和权限变化仍需要重新安装同签名 APK。

### 拍照记餐

「记一餐」支持整图、四格和点选区域。安卓内置 [CLIP 的 ONNX 转换版](https://huggingface.co/Xenova/clip-vit-base-patch32) 以及由 scripts/foods-en.txt 生成的本机菜名向量。模型只做相似度排序，不负责称重。联网估量通过可选的[百炼视觉接口](https://help.aliyun.com/zh/model-studio/qwen-vl-compatible-with-openai)完成。照片和保存时的快照只在本机保留 365 天。费用、数据去向和删除见 privacy.html。

四格结果可以逐格点「重选区域」，再点击照片中对应菜品的中心，其他菜品和份量会保留。保存时勾选「设为常吃餐」，会在本机保留该餐的图像特征、用户确认的菜名和克数 365 天，用于下次识别时提供候选与常吃份量。跨格找到的相似菜品只作为候选，需用户核对。实际分量和用油仍需人工调整。

若本机识别失败，可以直接搜索菜名手动记录，也可以先点「只保存照片到回顾」，以后从「照片回顾」继续记餐。照片单独保存在本机，不随云同步。联网识别支持豆包 2.1 Lite、2.0 Mini（火山方舟）和 Qwen-VL（百炼北京），需要所选服务商自己的 API Key，在明确点击发送后上传照片，可能产生费用。参见 [豆包接入步骤](doubao-setup.md)。

`native:sync` 会把网页文件复制到原生应用，并配置 Android 只读取步数、关闭后台健康数据任务；iOS 会添加健康和日历用途说明及 HealthKit entitlement。安装 iPhone 应用需要 macOS、Xcode 和 Apple 签名配置。原生插件实现基于 [Capacitor Health & Fitness](https://capacitorjs.com/docs/apis/health-fitness) 和 [Capacitor Calendar](https://github.com/ionic-team/capacitor-calendar)。

完整数据处理方式见[隐私说明](privacy.html)。

## 启用云同步

本项目是纯静态 HTML/JavaScript，不使用 Next.js，也不需要安装 `@supabase/ssr`。Supabase 项目已在 `supabase-config.js` 配置公开的 Publishable key；请勿把 Secret 或 service-role key 放入网页。

1. 在 Supabase Dashboard 的 SQL Editor 运行 [`supabase-schema.sql`](supabase-schema.sql)，创建只允许用户读写自己记录的表和 RLS 策略。
2. 在 Supabase **Authentication → URL Configuration** 将 Site URL 和 Redirect URL 设为 `https://silencer3zz.github.io/silencer/`，以便邮箱验证返回饭点。
3. 打开网页的“我的”，注册邮箱账号；在另一台设备登录同一账号即可同步。

未登录时数据只保存在设备本地。登录后，资料、饮食、运动、已导入步数记录和自定义食物会同步到 Supabase 项目。云端同步需要网络；离线期间仍可在本机记录，联网后会继续尝试同步。

## 数值说明

BMI 对成年人使用常见分段；未满 20 岁不显示成人 BMI 分段，未满 18 岁不自动给出成人热量目标。热量目标依赖年龄、身高、体重、活动量和目标，是日常规划估算值，不是医疗或个体化营养建议。

食物卡片按常见份量显示每份热量；整果按每个的常见可食重量换算，柚子按每瓣约 50 克可食部分换算。包装食品可按营养标签添加自定义食物。

本次新增食物和调整项目的份量、换算方法及资料来源见[食物热量依据](nutrition-sources.md)。熟米饭的重量是煮熟后的重量；纯燕麦片的 30 克是未加水前的干重。过去已保存的饮食记录保留记录时的热量，新数值用于今后新增的记录。

BMI 的适用边界参考 [CDC 成人 BMI 分类](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html)。

## 隐私和备份

未登录时，应用不向 Supabase 上传记录，数据只存在于当前设备。登录云同步后，应用会向你的 Supabase 项目上传资料、饮食、运动、已导入步数和自定义食物数据。项目的 RLS 规则限制账号只能读取和修改自己的记录。项目区域为东京。换设备可登录同一账号恢复记录；也可继续使用“导出数据备份”手动迁移 JSON。日历提醒只在系统日历中创建，不会同步至 Supabase。

## 参考项目

交互与功能范围参考了开源饮食记录项目的常见做法；页面、食物目录和代码为本项目独立编写：

- [RoubingMENG/nutrition](https://github.com/RoubingMENG/nutrition)：单页、移动端友好、离线记录和每 100 克营养录入。
- [pkirilin/food-diary](https://github.com/pkirilin/food-diary)：日摄入汇总、营养素统计和个人食物目录。
- [Serkanbyx/fitness-tracker](https://github.com/Serkanbyx/fitness-tracker)：参考运动记录和 MET 活动强度估算思路。
- [2024 Adult Compendium of Physical Activities](https://pacompendium.com/adult-compendium/)：运动代谢当量（MET）参考值；应用按 `(MET − 1) × 3.5 × 体重(kg) ÷ 200 × 分钟` 估算运动高于静息状态的额外消耗。
- [MyFitnessPal：每日食物与运动记录](https://support.myfitnesspal.com/hc/en-us/articles/360032626011-How-MyFitnessPal-works)：参考按日记录饮食、运动和净摄入的常见交互。
- [USDA FoodData Central](https://fdc.nal.usda.gov/)：可用于后续扩展食品营养数据查询。
- [2018《中国居民膳食指南》附录食物成分表](https://www.by.gov.cn/qfgj/lszl/201805/15738128e4814656990e99ef3abaa4da/files/240a8732f9644ca5b3d0c724c21e300a.pdf)：红心甘薯营养数据参考。
- [重庆医科大学缙云校区食堂介绍](https://m.027art.com/chongqingbenke/HTML/17419029.html)：介绍学雅食府、兰苑小食堂。
- [重庆医科大学缙云校区北门手撕鸡摊分享](https://post.smzdm.com/p/apwendn7/)：提到手撕鸡、口水鸡、番茄骨汤鸡滑肉、藤椒鸡滑肉、鸡汤口水鸡和鸡汤椒麻鸡。
- [大学城熙街串串店信息](https://www.zaoseo.com/place/1513377)：可见鸡爪、五花肉串、酥肉、毛肚等菜品。
- [熙街不挂科老火锅菜单信息](https://you.ctrip.com/food/158/7152334.html)：列出毛肚、鸭肠、酥肉、肥肠等菜品；[华龙网大学城美食介绍](https://h5.cqliving.com/info/detail/2198477.html?cid=2198477)提到梅菜扣肉饼、酥肉和烤鸡。
- [丽水学院食堂日常主副食表](https://hq.lsu.edu.cn/2026/0309/c4328a363593/page.htm) 和 [中国农业大学食堂菜品自查手册](https://news.cau.edu.cn/art/2022/5/17/art_10867_859639.html)：用于补充常见高校食堂配菜种类。
