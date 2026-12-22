# 食物热量依据

目录的 `k` 是每 100 克可食部分的千卡数，食物卡片显示 `k × 默认克数 ÷ 100`，记录时可改克数。配菜、汤面、米线等混合餐按食材配比计算，食堂实际份量和用油会不同；包装食品优先按包装上的营养成分表录入。

| 目录项目 | 默认份量 | 每份热量 | 依据 |
| --- | ---: | ---: | --- |
| 大锅菜·米饭 | 熟米饭 50 克 | 58 千卡 | 熟米饭每 100 克 116 千卡，见[中国食物成分表数据平台](https://nlc.chinanutri.cn/fq/foodinfo/287.html) |
| 番茄米线（食堂一碗） | 含汤约 600 克 | 360 千卡 | 熟米线 250 克约 270 千卡、番茄 150 克约 27 千卡、蔬菜约 60 克约 9 千卡、食用油 6 克约 54 千卡；其余为清汤。熟米线每 100 克 108 千卡见[美国农业部食物成分数据](https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg20.pdf#page=271) |
| 蒸红薯 | 可食部分 150 克 | 129 千卡 | 每 100 克取 86 千卡，落在美国农业部[水煮红薯 76 千卡](https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf#page=2016)与[烤红薯 90 千卡](https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf#page=2013)之间；蒸制保水量因品种而异 |
| 纯燕麦片（干重 30 克） | 未加水 30 克 | 114 千卡 | 美国农业部普通/速食纯燕麦干品每 100 克 379 千卡，见[食物成分数据](https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg08.pdf#page=765) |

同时核对并调整了烤红薯（90 千卡/100 克，按美国农业部烤制可食部分）、骨汤米线（360 千卡/450 克，按熟米线、汤与少量配料组成）和方便面（455 千卡/泡好一袋 350 克）。方便面原目录的 665 千卡/份偏高；参考[日清一款原味杯面的每杯营养标签](https://www.nissinfoods.com/product/cup-noodles-4/cup-noodle-original/)并按常见袋装面量调整。不同品牌应以包装标签为准。

新增水果的每 100 克热量参考[美国农业部 FoodData Central](https://fdc.nal.usda.gov/)数据库，并与[美国食品药品监督管理局的生鲜水果营养表](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/raw-fruits-poster-text-version-accessible-version)核对。水果的默认克数都是去皮、去核等之后的可食重量。

整果现在可输入个数，苹果 1 个按 180 克，香蕉 120 克，橙子 150 克，梨 165 克，草莓 18 克，猕猴桃 75 克，芒果 200 克，桃子 150 克，李子 75 克，樱桃 7 克，橘子 110 克，荔枝 15 克。这些是常见大小的可食重量，主要参考[美国食品药品监督管理局的常见食用份量](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/raw-fruits-poster-text-version-accessible-version)；芒果的整果可食重量还参考了[美国农业部消费端食物重量资料](https://ers.usda.gov/sites/default/files/_laserfiche/publications/47570/8043_tb1927.pdf#page=73)。葡萄、蓝莓、西瓜、菠萝、哈密瓜和木瓜仍按克数记录。

柚子以 1 瓣约 50 克可食果肉换算。其每 100 克为 43 千卡，依据[中国食物成分表的柚子条目](https://nlc.chinanutri.cn/fq/foodinfo/711.html)所列 179 千焦换算，每瓣约 22 千卡。瓣的大小有差异，50 克是用于快速记录的标准份量。


## 拍照记录与活动消耗

识别器只能从食物库选候选编号。联网服务可以建议可食克数，热量与三大营养素始终由本地目录和用户确认的数量换算。菜品的配比、酱汁、烹调油和骨重在单张照片里很难确定。混合菜沿用饭点的常见配方参考值，没有学校逐盘称重资料。可以核对[北京市卫健委的熟米饭和粥数据](https://wjw.beijing.gov.cn/bmfw_20143/jkzs/jksh/202411/t20241121_3947159.html)及 [USDA 食物成分库](https://fdc.nal.usda.gov/)。例如熟米饭 150 克为 174 千卡，食堂小份 50 克为 58 千卡。

步行按[活动代谢当量表 17190](https://pacompendium.com/walking/)取 3.8 MET，并用[成人中等强度步频研究](https://pubmed.ncbi.nlm.nih.gov/20543754/)中的每分钟 100 步作粗略假设。净活动千卡按 (3.8 − 1) × 3.5 × 体重公斤 ÷ 200 × 步数 ÷ 100 换算。步速、坡度、身高都会影响结果。步数与走跑、跳绳、球类、舞蹈及手填热量合计取较高者，再加其他运动。无法逐分钟去重，独立活动可能被少算。净摄入只扣已记活动，不能当成全天能量平衡。


## 生鲜蔬菜

参考 [FDA 生鲜蔬菜营养表](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/nutrition-information-raw-vegetables)，按表列可食重量和热量折算每百克数值。胡萝卜 78 克 30 千卡，甜椒 148 克 25 千卡，蘑菇 84 克 20 千卡，花菜 99 克 25 千卡，芦笋 93 克 20 千卡，洋葱 148 克 45 千卡。均按生重，不含油和酱汁。
