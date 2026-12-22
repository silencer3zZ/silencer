function recordId(){
  if(typeof crypto.randomUUID==="function")return crypto.randomUUID();
  const bytes=crypto.getRandomValues(new Uint8Array(16));
  bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
  return Array.from(bytes,(b,i)=>([4,6,8,10].includes(i)?"-":"")+b.toString(16).padStart(2,"0")).join("");
}
const FOOD_SEED = [
  // 营养数值按每 100 克保存，目录份量用于换算每份热量。
  {id:'rice',name:'米饭（熟）',cat:'主食',k:116,p:2.6,f:.3,c:25.9,g:150,e:'🍚'},
  {id:'porridge',name:'白粥',cat:'主食',k:46,p:1.1,f:.2,c:9.8,g:250,e:'🥣'},
  {id:'millet',name:'小米粥',cat:'主食',k:46,p:1.4,f:.7,c:8.4,g:250,e:'🥣'},
  {id:'noodle',name:'清汤面（熟）',cat:'主食',k:110,p:3.5,f:1.2,c:21,g:250,e:'🍜'},
  {id:'friedrice',name:'蛋炒饭',cat:'主食',k:185,p:5.2,f:7.1,c:25.5,g:250,e:'🍳'},
  {id:'mantou',name:'馒头',cat:'主食',k:223,p:7,f:1.1,c:46.7,g:80,e:'🥟'},
  {id:'baozi',name:'肉包子',cat:'主食',k:230,p:8.5,f:8,c:30,g:90,e:'🥟'},
  {id:'vegbun',name:'菜包子',cat:'主食',k:190,p:5.5,f:4,c:34,g:90,e:'🥟'},
  {id:'dumplings',name:'猪肉白菜饺子',cat:'主食',k:220,p:9,f:9,c:25,g:200,e:'🥟'},
  {id:'wonton',name:'馄饨（带汤）',cat:'主食',k:110,p:5,f:3.5,c:14,g:300,e:'🍜'},
  {id:'scallion',name:'葱油饼',cat:'主食',k:330,p:7,f:15,c:41,g:100,e:'🫓'},
  {id:'pancake',name:'鸡蛋灌饼',cat:'主食',k:250,p:9,f:11,c:29,g:160,e:'🫓'},
  {id:'sweetpotato',name:'烤红薯（常见一个，可食部）',cat:'主食',k:90,p:2,f:.2,c:20.7,g:160,e:'🍠'},
  {id:'steamedSweetpotato',name:'蒸红薯（可食部）',cat:'主食',k:86,p:1.4,f:.2,c:20.1,g:150,e:'🍠'},
  {id:'corn',name:'玉米（熟）',cat:'主食',k:112,p:4,f:1.2,c:22,g:180,e:'🌽'},
  {id:'potato',name:'土豆（蒸/煮）',cat:'主食',k:81,p:2,f:.1,c:18.5,g:180,e:'🥔'},
  {id:'instant',name:'方便面（1袋泡好，含调料）',cat:'主食',k:130,p:2.6,f:5.4,c:17.8,g:350,e:'🍜'},
  {id:'ricecake',name:'年糕（炒制）',cat:'主食',k:190,p:3,f:4,c:36,g:200,e:'🍡'},
  {id:'frieddough',name:'油条',cat:'主食',k:388,p:6.9,f:17.6,c:51,g:50,e:'🥖'},
  {id:'zongzi',name:'肉粽',cat:'主食',k:200,p:6,f:7,c:29,g:180,e:'🍙'},
  {id:'oatmeal',name:'燕麦粥（熟）',cat:'主食',k:71,p:2.5,f:1.5,c:12,g:250,e:'🥣'},
  {id:'dryOats',name:'纯燕麦片（干重30克）',cat:'主食',k:379,p:13.2,f:6.5,c:67.7,g:30,e:'🌾'},
  {id:'tomatoegg',name:'西红柿炒鸡蛋',cat:'家常菜',k:95,p:5,f:6,c:5,g:180,e:'🍅'},
  {id:'mapotofu',name:'麻婆豆腐',cat:'家常菜',k:125,p:8,f:8,c:6,g:200,e:'🍲'},
  {id:'tofu',name:'家常豆腐',cat:'家常菜',k:145,p:9,f:9,c:7,g:180,e:'🍲'},
  {id:'broccoli',name:'清炒西兰花',cat:'家常菜',k:65,p:3,f:3,c:7,g:180,e:'🥦'},
  {id:'cabbage',name:'炒青菜',cat:'家常菜',k:55,p:2,f:3,c:5,g:180,e:'🥬'},
  {id:'cucumber',name:'拍黄瓜',cat:'家常菜',k:48,p:1.5,f:3,c:4,g:180,e:'🥒'},
  {id:'eggplant',name:'鱼香茄子',cat:'家常菜',k:120,p:2,f:7,c:14,g:180,e:'🍆'},
  {id:'kungpao',name:'宫保鸡丁',cat:'家常菜',k:165,p:13,f:9,c:8,g:180,e:'🍗'},
  {id:'sweetpork',name:'糖醋里脊',cat:'家常菜',k:260,p:13,f:13,c:23,g:160,e:'🍖'},
  {id:'twicepork',name:'回锅肉',cat:'家常菜',k:260,p:13,f:21,c:5,g:160,e:'🥓'},
  {id:'fish',name:'红烧鱼',cat:'家常菜',k:155,p:17,f:8,c:4,g:180,e:'🐟'},
  {id:'eggplantpot',name:'地三鲜',cat:'家常菜',k:135,p:2.5,f:8,c:14,g:180,e:'🍆'},
  {id:'beefnoodle',name:'红烧牛肉面（整碗）',cat:'家常菜',k:105,p:5,f:3,c:14,g:500,e:'🍜'},
  {id:'ricebowl',name:'黄焖鸡米饭（整份）',cat:'家常菜',k:145,p:7,f:5,c:18,g:500,e:'🍛'},
  {id:'hotpot',name:'麻辣烫（平均，含汤）',cat:'家常菜',k:95,p:5,f:5,c:8,g:400,e:'🍲'},
  {id:'sushi',name:'寿司（平均）',cat:'家常菜',k:160,p:6,f:4,c:25,g:180,e:'🍣'},
  {id:'chicken',name:'鸡胸肉（熟）',cat:'肉蛋豆',k:165,p:31,f:3.6,c:0,g:120,e:'🍗'},
  {id:'thigh',name:'鸡腿肉（熟）',cat:'肉蛋豆',k:190,p:25,f:9,c:0,g:120,e:'🍗'},
  {id:'porklean',name:'猪瘦肉（熟）',cat:'肉蛋豆',k:190,p:27,f:8,c:0,g:100,e:'🥩'},
  {id:'porkbelly',name:'五花肉（熟）',cat:'肉蛋豆',k:395,p:14,f:37,c:0,g:80,e:'🥓'},
  {id:'beef',name:'牛肉（熟）',cat:'肉蛋豆',k:217,p:26,f:12,c:0,g:100,e:'🥩'},
  {id:'fishplain',name:'鱼肉（清蒸）',cat:'肉蛋豆',k:125,p:22,f:4,c:0,g:120,e:'🐟'},
  {id:'egg',name:'鸡蛋（水煮）',cat:'肉蛋豆',k:143,p:13,f:10,c:1,g:50,e:'🥚'},
  {id:'friedegg',name:'煎鸡蛋',cat:'肉蛋豆',k:196,p:13,f:15,c:1,g:55,e:'🍳'},
  {id:'soy',name:'豆浆（无糖）',cat:'肉蛋豆',k:31,p:3,f:1.6,c:1.8,g:250,e:'🥛'},
  {id:'tofumilk',name:'豆腐（嫩）',cat:'肉蛋豆',k:55,p:5,f:3,c:2,g:150,e:'◻️'},
  {id:'sausage',name:'火腿肠',cat:'肉蛋豆',k:212,p:12,f:16,c:5,g:40,e:'🌭'},
  {id:'luncheon',name:'午餐肉',cat:'肉蛋豆',k:260,p:12,f:23,c:2,g:50,e:'🥫'},
  {id:'shrimp',name:'虾仁（熟）',cat:'肉蛋豆',k:99,p:24,f:.3,c:0,g:100,e:'🦐'},
  {id:'apple',name:'苹果',cat:'水果蔬菜',k:52,p:.3,f:.2,c:14,g:180,u:'个',e:'🍎'},
  {id:'banana',name:'香蕉',cat:'水果蔬菜',k:89,p:1.1,f:.3,c:23,g:120,u:'个',e:'🍌'},
  {id:'orange',name:'橙子',cat:'水果蔬菜',k:47,p:.9,f:.1,c:12,g:150,u:'个',e:'🍊'},
  {id:'grapes',name:'葡萄',cat:'水果蔬菜',k:69,p:.7,f:.2,c:18,g:150,e:'🍇'},
  {id:'watermelon',name:'西瓜',cat:'水果蔬菜',k:30,p:.6,f:.2,c:7.6,g:250,e:'🍉'},
  {id:'pear',name:'梨',cat:'水果蔬菜',k:57,p:.4,f:.1,c:15,g:165,u:'个',e:'🍐'},
  {id:'strawberry',name:'草莓',cat:'水果蔬菜',k:32,p:.7,f:.3,c:7.7,g:18,u:'个',e:'🍓'},
  {id:'kiwi',name:'猕猴桃',cat:'水果蔬菜',k:61,p:1.1,f:.5,c:14.7,g:75,u:'个',e:'🥝'},
  {id:'mango',name:'芒果',cat:'水果蔬菜',k:60,p:.8,f:.4,c:15,g:200,u:'个',e:'🥭'},
  {id:'pineapple',name:'菠萝',cat:'水果蔬菜',k:50,p:.5,f:.1,c:13.1,g:150,e:'🍍'},
  {id:'peach',name:'桃子',cat:'水果蔬菜',k:39,p:.9,f:.3,c:9.5,g:150,u:'个',e:'🍑'},
  {id:'blueberry',name:'蓝莓',cat:'水果蔬菜',k:57,p:.7,f:.3,c:14.5,g:100,e:'🫐'},
  {id:'plum',name:'李子',cat:'水果蔬菜',k:46,p:.7,f:.3,c:11.4,g:75,u:'个',e:'🍑'},
  {id:'cherry',name:'樱桃',cat:'水果蔬菜',k:63,p:1.1,f:.2,c:16,g:7,u:'个',e:'🍒'},
  {id:'tangerine',name:'橘子',cat:'水果蔬菜',k:53,p:.8,f:.3,c:13.3,g:110,u:'个',e:'🍊'},
  {id:'cantaloupe',name:'哈密瓜',cat:'水果蔬菜',k:34,p:.8,f:.2,c:8.2,g:200,e:'🍈'},
  {id:'papaya',name:'木瓜',cat:'水果蔬菜',k:43,p:.5,f:.3,c:10.8,g:150,e:'🍈'},
  {id:'lychee',name:'荔枝',cat:'水果蔬菜',k:66,p:.8,f:.4,c:16.5,g:15,u:'个',e:'🍒'},
  {id:'pomelo',name:'柚子',cat:'水果蔬菜',k:43,p:.8,f:.2,c:9.5,g:50,u:'瓣',e:'🍊'},
  {id:'tomato',name:'番茄',cat:'水果蔬菜',k:18,p:.9,f:.2,c:3.9,g:150,e:'🍅'},
  {id:'cucumberraw',name:'黄瓜',cat:'水果蔬菜',k:15,p:.7,f:.1,c:3.6,g:150,e:'🥒'},
  {id:'lettuce',name:'生菜',cat:'水果蔬菜',k:15,p:1.4,f:.2,c:2.9,g:100,e:'🥬'},
  {"id":"rawCarrot","name":"胡萝卜（生重）","cat":"水果蔬菜","g":78,"k":38.46153846153846,"p":1.2820512820512822,"c":8.974358974358974,"f":0},
  {"id":"rawPepper","name":"甜椒（生重）","cat":"水果蔬菜","g":148,"k":16.89189189189189,"p":0.6756756756756757,"c":4.054054054054054,"f":0},
  {"id":"rawMushroom","name":"蘑菇（生重）","cat":"水果蔬菜","g":84,"k":23.80952380952381,"p":3.5714285714285716,"c":3.5714285714285716,"f":0},
  {"id":"rawCauli","name":"花菜（生重）","cat":"水果蔬菜","g":99,"k":25.252525252525253,"p":2.0202020202020203,"c":5.05050505050505,"f":0},
  {"id":"rawAsparagus","name":"芦笋（生重）","cat":"水果蔬菜","g":93,"k":21.50537634408602,"p":2.150537634408602,"c":4.301075268817204,"f":0},
  {"id":"rawOnion","name":"洋葱（生重）","cat":"水果蔬菜","g":148,"k":30.405405405405407,"p":0.6756756756756757,"c":7.4324324324324325,"f":0},
  {id:'chips',name:'薯片（原味）',cat:'零食',k:536,p:7,f:35,c:50,g:30,e:'🥔'},
  {id:'spicystrips',name:'辣条',cat:'零食',k:420,p:8,f:22,c:48,g:30,e:'🌶️'},
  {id:'choc',name:'牛奶巧克力',cat:'零食',k:535,p:7,f:30,c:59,g:25,e:'🍫'},
  {id:'cookie',name:'曲奇饼干',cat:'零食',k:490,p:6,f:23,c:66,g:30,e:'🍪'},
  {id:'cracker',name:'苏打饼干',cat:'零食',k:440,p:8,f:15,c:68,g:30,e:'🍘'},
  {id:'cake',name:'奶油蛋糕',cat:'零食',k:350,p:5,f:20,c:38,g:100,e:'🍰'},
  {id:'eggroll',name:'蛋卷',cat:'零食',k:520,p:7,f:28,c:60,g:25,e:'🧇'},
  {id:'nuts',name:'混合坚果',cat:'零食',k:600,p:18,f:52,c:20,g:25,e:'🥜'},
  {id:'sunflower',name:'瓜子仁',cat:'零食',k:584,p:21,f:51,c:20,g:20,e:'🌻'},
  {id:'popcorn',name:'爆米花（甜）',cat:'零食',k:400,p:5,f:12,c:68,g:30,e:'🍿'},
  {id:'icecream',name:'冰淇淋',cat:'零食',k:210,p:3.5,f:11,c:25,g:80,e:'🍦'},
  {id:'jelly',name:'果冻',cat:'零食',k:70,p:.2,f:0,c:17,g:100,e:'🍮'},
  {id:'yogurtfruit',name:'果味酸奶',cat:'乳品',k:95,p:3,f:3,c:14,g:150,e:'🥣'},
  {id:'yogurtplain',name:'原味酸奶',cat:'乳品',k:72,p:3.5,f:3.2,c:7,g:150,e:'🥣'},
  {id:'greek',name:'浓稠酸奶（原味）',cat:'乳品',k:95,p:9,f:4,c:4,g:150,e:'🥣'},
  {id:'milk',name:'纯牛奶（全脂）',cat:'乳品',k:61,p:3.2,f:3.3,c:4.8,g:250,e:'🥛'},
  {id:'lowfatmilk',name:'低脂牛奶',cat:'乳品',k:46,p:3.4,f:1.5,c:5,g:250,e:'🥛'},
  {id:'cheese',name:'奶酪片',cat:'乳品',k:330,p:20,f:27,c:3,g:20,e:'🧀'},
  {id:'milkdrink',name:'乳酸菌饮料',cat:'乳品',k:65,p:1.2,f:1,c:13,g:100,e:'🧃'},
  {id:'cola',name:'可乐（含糖）',cat:'饮料',k:42,p:0,f:0,c:10.6,g:330,e:'🥤'},
  {id:'sugarfreecola',name:'无糖可乐',cat:'饮料',k:1,p:0,f:0,c:0,g:330,e:'🥤'},
  {id:'orangejuice',name:'橙汁（市售）',cat:'饮料',k:45,p:.7,f:.2,c:10,g:250,e:'🧃'},
  {id:'lemontea',name:'柠檬茶（瓶装含糖）',cat:'饮料',k:35,p:0,f:0,c:8.5,g:500,e:'🍋'},
  {id:'milkTea',name:'珍珠奶茶（常规糖）',cat:'饮料',k:85,p:1.5,f:2.5,c:14,g:500,e:'🧋'},
  {id:'latte',name:'拿铁咖啡（含奶无糖）',cat:'饮料',k:50,p:2.5,f:2.5,c:4,g:350,e:'☕'},
  {id:'sweetCoffee',name:'三合一速溶咖啡',cat:'饮料',k:430,p:5,f:12,c:75,g:18,e:'☕'},
  {id:'beer',name:'啤酒',cat:'饮料',k:43,p:.5,f:0,c:3.6,g:330,e:'🍺'},
  {id:'tea',name:'茶（无糖）',cat:'饮料',k:1,p:0,f:0,c:.2,g:300,e:'🍵'},
  {id:'water',name:'白水',cat:'饮料',k:0,p:0,f:0,c:0,g:300,e:'💧'},
  {id:'bigpotrice',name:'大锅菜·米饭',cat:'大锅菜',k:116,p:2.6,f:.3,c:25.9,g:50,e:'🍚'},
  {id:'bigpotpepperpork',name:'青椒豆干肉丝',cat:'大锅菜',k:165,p:12,f:9,c:7,g:100,e:'🍲'},
  {id:'bigpotcucumberpork',name:'黄瓜肉片',cat:'大锅菜',k:145,p:10,f:9,c:6,g:100,e:'🍲'},
  {id:'bigpotkelppork',name:'海带烧肉',cat:'大锅菜',k:145,p:10,f:9,c:7,g:100,e:'🍲'},
  {id:'bigpotmushroompork',name:'木耳肉片',cat:'大锅菜',k:145,p:11,f:8,c:6,g:100,e:'🍲'},
  {id:'bigpotcabbage',name:'清炒包菜',cat:'大锅菜',k:85,p:2,f:5,c:9,g:100,e:'🥬'},
  {id:'bigpotpotatopork',name:'土豆烧肉',cat:'大锅菜',k:175,p:8,f:10,c:14,g:100,e:'🍲'},
  {id:'bigpotpeanutpork',name:'花生烧肉',cat:'大锅菜',k:220,p:11,f:16,c:11,g:100,e:'🍲'},
  {id:'bigpotpeanutpotatopork',name:'花生土豆烧肉',cat:'大锅菜',k:205,p:10,f:13,c:13,g:100,e:'🍲'},
  {id:'bigpotoiltofu',name:'油豆腐烧肉',cat:'大锅菜',k:210,p:12,f:15,c:6,g:100,e:'🍲'},
  {id:'bigpotcrispy',name:'炸酥肉',cat:'大锅菜',k:300,p:17,f:21,c:10,g:80,e:'🍖'},
  {id:'bigpotpotato',name:'酸辣土豆片',cat:'大锅菜',k:125,p:2,f:5,c:18,g:100,e:'🥔'},
  {id:'bigpotpepper',name:'青椒肉丝',cat:'大锅菜',k:160,p:13,f:9,c:6,g:100,e:'🍲'},
  {id:'bigpoteggplant',name:'烧茄子',cat:'大锅菜',k:135,p:2,f:9,c:13,g:100,e:'🍆'},
  {id:'bigpotcelerypork',name:'西芹炒肉',cat:'大锅菜',k:150,p:11,f:9,c:7,g:100,e:'🍲'},
  {id:'bigpotpeas',name:'青豆肉丁',cat:'大锅菜',k:155,p:11,f:8,c:10,g:100,e:'🍲'},
  {id:'bigpotpicklepork',name:'酸菜肉丝',cat:'大锅菜',k:140,p:11,f:8,c:6,g:100,e:'🍲'},
  {id:'bigpotfish',name:'红烧鱼块',cat:'大锅菜',k:185,p:17,f:11,c:5,g:100,e:'🐟'},
  {id:'bigpotchickentip',name:'红烧鸡尖',cat:'大锅菜',k:230,p:19,f:16,c:3,g:100,e:'🍗'},
  {id:'bigpotboiledpork',name:'水煮肉片',cat:'大锅菜',k:220,p:15,f:16,c:5,g:100,e:'🍲'},
  {id:'bigpotbeefpotato',name:'土豆烧牛肉',cat:'大锅菜',k:165,p:12,f:9,c:10,g:100,e:'🍲'},
  {id:'bigpotmincedegg',name:'肉末蒸蛋',cat:'大锅菜',k:145,p:11,f:10,c:3,g:100,e:'🍳'},
  {id:'bigpotmincedeggplant',name:'肉末茄子',cat:'大锅菜',k:155,p:7,f:10,c:11,g:100,e:'🍆'},
  {id:'bigpotgarlicpork',name:'蒜薹炒肉',cat:'大锅菜',k:165,p:12,f:10,c:8,g:100,e:'🍲'},
  {id:'bigpottofupork',name:'腐竹炒肉',cat:'大锅菜',k:190,p:13,f:12,c:8,g:100,e:'🍲'},
  {id:'bigpotcauliflower',name:'花菜炒肉片',cat:'大锅菜',k:145,p:10,f:8,c:8,g:100,e:'🍲'},
  {id:'bigpotbeansprout',name:'韭菜炒豆芽',cat:'大锅菜',k:75,p:4,f:4,c:7,g:100,e:'🥬'},
  {id:'bigpotbraisedchicken',name:'红烧鸡块',cat:'大锅菜',k:205,p:18,f:13,c:4,g:100,e:'🍗'},
  {id:'bigpotlionhead',name:'红烧狮子头',cat:'大锅菜',k:240,p:13,f:18,c:7,g:100,e:'🍖'},
  {id:'bigpotcabbagevermicelli',name:'包菜炒粉条',cat:'大锅菜',k:120,p:2,f:5,c:17,g:100,e:'🥬'},
  {id:'bigpotlettucepork',name:'莴笋炒肉丝',cat:'大锅菜',k:145,p:10,f:8,c:6,g:100,e:'🍲'},
  {id:'bigpotpumpkin',name:'水煮南瓜',cat:'大锅菜',k:40,p:1,f:.2,c:9,g:100,e:'🎃'},
  {id:'bigpotshreddedpotato',name:'炒土豆丝',cat:'大锅菜',k:140,p:2,f:7,c:18,g:100,e:'🥔'},
  {id:'bigpotbraisedtofu',name:'红烧豆腐',cat:'大锅菜',k:150,p:9,f:10,c:7,g:100,e:'🍲'},
  {id:'bigpottomatoegg',name:'番茄炒蛋',cat:'大锅菜',k:105,p:5,f:7,c:5,g:100,e:'🍳'},
  {id:'bigpotertai',name:'炒儿菜',cat:'大锅菜',k:60,p:2.5,f:3,c:6,g:100,e:'🥬'},
  {id:'bigpotcucumberchicken',name:'黄瓜丁炒鸡丁',cat:'大锅菜',k:140,p:13,f:7,c:6,g:100,e:'🍲'},
  {id:'bigpotcabbagechili',name:'炝炒白菜',cat:'大锅菜',k:65,p:2,f:4,c:6,g:100,e:'🥬'},
  // 袁家岗周边及重庆常见快餐、小吃。单店份量和油量会有明显差异。
  {id:'cqnoodle',name:'重庆小面（红油，一碗）',cat:'主食',k:140,p:4,f:5,c:20,g:450,e:'🍜'},
  {id:'cqpeaNoodle',name:'重庆豌杂面（一碗）',cat:'主食',k:180,p:7,f:7,c:24,g:380,e:'🍜'},
  {id:'cqsuanlafen',name:'重庆酸辣粉（一碗）',cat:'主食',k:125,p:1.5,f:6,c:17,g:400,e:'🍜'},
  {id:'cqwonton',name:'红油抄手（一碗）',cat:'主食',k:155,p:7,f:7,c:16,g:350,e:'🥟'},
  {id:'cqintestinenoodle',name:'肥肠面（一碗）',cat:'主食',k:165,p:7,f:7,c:19,g:450,e:'🍜'},
  {id:'cqliangmian',name:'重庆凉面（一碗）',cat:'主食',k:155,p:4,f:5,c:24,g:350,e:'🍜'},
  {id:'cqtofurice',name:'豆花饭（饭、豆花、蘸水）',cat:'主食',k:135,p:6,f:4,c:19,g:450,e:'🍚'},
  {id:'cqriceNoodle',name:'骨汤米线（一碗）',cat:'主食',k:80,p:2.2,f:2.2,c:12.9,g:450,e:'🍜'},
  {id:'tomatoRiceNoodle',name:'番茄米线（食堂一碗）',cat:'主食',k:60,p:1.1,f:1.2,c:11,g:600,e:'🍅'},
  {id:'cqluosifen',name:'螺蛳粉（一碗）',cat:'主食',k:145,p:4,f:5,c:22,g:450,e:'🍜'},
  {id:'cqmaocai',name:'冒菜（荤素混合，含红油）',cat:'家常菜',k:130,p:7,f:7,c:10,g:400,e:'🍲'},
  {id:'cqkaoTuoPi',name:'烤苕皮（含常见馅料，一份）',cat:'零食',k:210,p:4,f:8,c:31,g:150,e:'🍢'},
  {id:'cqzhayang',name:'炸串（混合平均，一份）',cat:'零食',k:280,p:10,f:17,c:22,g:150,e:'🍢'},
  {id:'cqeggCake',name:'蛋烘糕（一个）',cat:'零食',k:320,p:7,f:13,c:43,g:65,e:'🥞'},
  {id:'cqguokui',name:'重庆锅盔（肉馅，一个）',cat:'零食',k:300,p:10,f:13,c:36,g:120,e:'🫓'},
  {id:'cqwolfPotato',name:'狼牙土豆（小份）',cat:'零食',k:190,p:3,f:9,c:25,g:150,e:'🍟'},
  {id:'cqMeicaiPorkPie',name:'梅菜扣肉饼（一个）',cat:'零食',k:290,p:8,f:12,c:36,g:120,e:'🫓'},
  {id:'cqiceJelly',name:'冰粉（红糖花生，一碗）',cat:'零食',k:85,p:1,f:2,c:16,g:300,e:'🍧'},
  {id:'cqliangxia',name:'红糖凉虾（一碗）',cat:'零食',k:90,p:1,f:.5,c:21,g:300,e:'🍧'},
  // 适合学生日常加餐的常见零食。
  {id:'beefJerky',name:'牛肉干',cat:'零食',k:320,p:50,f:10,c:10,g:30,e:'🥩'},
  {id:'seaweedSnack',name:'即食海苔',cat:'零食',k:300,p:30,f:5,c:30,g:5,e:'🍘'},
  {id:'driedFruit',name:'果脯/蜜饯',cat:'零食',k:280,p:1,f:.5,c:68,g:30,e:'🍑'},
  {id:'riceCracker',name:'米饼',cat:'零食',k:390,p:7,f:4,c:82,g:25,e:'🍘'},
  {id:'eggPie',name:'蛋黄派',cat:'零食',k:420,p:6,f:20,c:54,g:45,e:'🧁'},
  {id:'mochi',name:'麻薯（一个）',cat:'零食',k:300,p:4,f:5,c:59,g:40,e:'🍡'},
  {id:'meatFlossBread',name:'肉松面包',cat:'零食',k:330,p:10,f:12,c:44,g:90,e:'🥖'},
  {id:'greenBeanCake',name:'绿豆糕',cat:'零食',k:350,p:8,f:10,c:57,g:50,e:'🍪'},
  // 缙云北门和熙街周边可见的熟食、鸡肉和串烫选择。
  {id:'jinyunShreddedChicken',name:'缙云北门手撕鸡',cat:'熟食',k:190,p:27,f:8,c:2,g:100,e:'🍗'},
  {id:'jinyunMouthwateringChicken',name:'缙云北门口水鸡',cat:'熟食',k:210,p:24,f:13,c:4,g:100,e:'🍗'},
  {id:'jinyunTomatoChicken',name:'番茄骨汤鸡滑肉（一碗）',cat:'熟食',k:86,p:8,f:3,c:6,g:350,e:'🍲'},
  {id:'jinyunRattanChicken',name:'藤椒鸡滑肉（一碗）',cat:'熟食',k:105,p:9,f:6,c:5,g:350,e:'🍲'},
  {id:'jinyunChickenSoupMouthwatering',name:'鸡汤口水鸡（一份）',cat:'熟食',k:168,p:20,f:9,c:3,g:250,e:'🍗'},
  {id:'jinyunChickenSoupPepper',name:'鸡汤椒麻鸡（一份）',cat:'熟食',k:180,p:20,f:11,c:3,g:250,e:'🍗'},
  {id:'xijieGrilledChicken',name:'大学城烤鸡（半只可食部分）',cat:'熟食',k:205,p:25,f:11,c:2,g:300,e:'🍗'},
  {id:'xijieChickenFeet',name:'熙街虎皮鸡爪筋',cat:'熟食',k:220,p:20,f:14,c:4,g:100,e:'🍗'},
  {id:'xijieFriedPork',name:'熙街现炸酥肉',cat:'熟食',k:310,p:17,f:22,c:12,g:100,e:'🍖'},
  {id:'xijieTripes',name:'熙街鲜毛肚（烫熟）',cat:'熟食',k:110,p:17,f:4,c:2,g:100,e:'🍲'},
  {id:'xijieDuckIntestine',name:'熙街鸭肠（烫熟）',cat:'熟食',k:120,p:16,f:6,c:2,g:100,e:'🍲'},
  {id:'xijieSkewerMix',name:'熙街油炸串串（荤素混合）',cat:'熟食',k:190,p:10,f:11,c:14,g:150,e:'🍢'},
  {id:'cqchuanChuan',name:'大学城串串（荤素混合）',cat:'熟食',k:175,p:12,f:10,c:7,g:150,e:'🍢'},
  {id:'cqboBoChicken',name:'大学城钵钵鸡（荤素串平均）',cat:'熟食',k:160,p:12,f:9,c:7,g:150,e:'🍢'},
  {id:'cqbbqPork',name:'熙街五花肉串（两串）',cat:'熟食',k:330,p:16,f:27,c:3,g:60,e:'🍢'}
];

const MEALS = ['早餐','午餐','晚餐','加餐'];
const CATEGORIES = ['全部','大锅菜','主食','家常菜','肉蛋豆','水果蔬菜','零食','饮料','乳品','熟食','最近'];
const ACTIVITY_TYPES = [
  {id:'walk',name:'散步',met:3.0},{id:'brisk-walk',name:'快走',met:4.8},{id:'jog',name:'慢跑',met:7.5},
  {id:'run',name:'跑步',met:8.5},{id:'cycling',name:'骑自行车',met:6.8},{id:'badminton',name:'羽毛球',met:4.5},
  {id:'basketball',name:'篮球',met:6.5},{id:'jump-rope',name:'跳绳',met:11},{id:'strength',name:'力量训练',met:3.5},
  {id:'swimming',name:'游泳',met:5.8},{id:'dance',name:'跳舞',met:4.8},{id:'yoga',name:'瑜伽 / 拉伸',met:2.5},
  {id:'other',name:'其他运动（手动填热量）',met:0}
];
// Small, hand-drawn vector food pictures. They are inline SVG, so the app keeps working offline.
function foodImage(foodId, label='食物', category='家常菜') {
  const known=allFoods().find(f=>f.id===foodId);
  const rawId=known?.id||foodId||'custom';
  const aliases={
    bigpotrice:'rice',steamedSweetpotato:'sweetpotato',bigpotpepperpork:'kungpao',bigpotcucumberpork:'cucumber',bigpotkelppork:'seaweed',bigpotmushroompork:'mapotofu',bigpotcabbage:'cabbage',bigpotpotatopork:'eggplantpot',bigpotpeanutpork:'kungpao',bigpotpeanutpotatopork:'kungpao',bigpotoiltofu:'tofu',bigpotcrispy:'sweetpork',bigpotpotato:'potato',bigpotpepper:'kungpao',bigpoteggplant:'eggplant',bigpotcelerypork:'kungpao',bigpotpeas:'kungpao',bigpotpicklepork:'kungpao',bigpotfish:'fish',bigpotchickentip:'thigh',bigpotboiledpork:'kungpao',bigpotbeefpotato:'beef',bigpotmincedegg:'tomatoegg',bigpotmincedeggplant:'eggplant',bigpotgarlicpork:'kungpao',bigpottofupork:'tofu',bigpotcauliflower:'broccoli',bigpotbeansprout:'cabbage',bigpotbraisedchicken:'thigh',bigpotlionhead:'sweetpork',bigpotcabbagevermicelli:'cabbage',bigpotlettucepork:'kungpao',bigpotpumpkin:'sweetpotato',bigpotshreddedpotato:'potato',bigpotbraisedtofu:'tofu',bigpottomatoegg:'tomatoegg',bigpotertai:'cabbage',bigpotcucumberchicken:'kungpao',bigpotcabbagechili:'cabbage',
    cqnoodle:'noodle',cqpeaNoodle:'noodle',cqsuanlafen:'noodle',cqwonton:'dumplings',cqintestinenoodle:'noodle',cqliangmian:'noodle',cqtofurice:'rice',cqriceNoodle:'noodle',cqluosifen:'noodle',cqmaocai:'hotpot',cqchuanChuan:'skewer',cqboBoChicken:'skewer',cqkaoTuoPi:'scallion',cqzhayang:'skewer',cqeggCake:'cake',cqguokui:'pancake',cqwolfPotato:'potato',cqgrilledsausage:'sausage',cqbbqPork:'porkbelly',cqiceJelly:'jelly',cqliangxia:'jelly',
    beefJerky:'beef',seaweedSnack:'seaweedSnack',driedFruit:'pear',riceCracker:'cracker',eggPie:'cake',mochi:'ricecake',meatFlossBread:'mantou',greenBeanCake:'cookie',jinyunShreddedChicken:'chicken',jinyunMouthwateringChicken:'thigh',jinyunTomatoChicken:'hotpot',jinyunRattanChicken:'hotpot',jinyunChickenSoupMouthwatering:'thigh',jinyunChickenSoupPepper:'thigh',xijieGrilledChicken:'thigh',xijieChickenFeet:'thigh',xijieFriedPork:'sweetpork',xijieTripes:'hotpot',xijieDuckIntestine:'hotpot',xijieSkewerMix:'skewer',cqMeicaiPorkPie:'pancake',cqbbqPork:'skewer',cqchuanChuan:'skewer',cqboBoChicken:'skewer'
  };
  const id=aliases[rawId]||rawId;
  const cat=known?.cat||category;
  const shell=(body,bg='#f3efe3')=>`<svg class="food-art" viewBox="0 0 56 56" role="img" aria-label="${esc(known?.name||label)}"><rect x="1" y="1" width="54" height="54" rx="15" fill="${bg}"/>${body}</svg>`;
  const plate=(food)=>`<ellipse cx="28" cy="42" rx="19" ry="4" fill="#bda98c" opacity=".2"/><ellipse cx="28" cy="34" rx="20" ry="13" fill="#fffdf6" stroke="#d7cdbb" stroke-width="1.5"/><ellipse cx="28" cy="32" rx="15" ry="8.5" fill="#f4eee0"/>${food}`;
  const bowl=(food,liquid='#f7f3e9')=>`<ellipse cx="28" cy="43" rx="18" ry="3.5" fill="#bda98c" opacity=".2"/><ellipse cx="28" cy="27" rx="18" ry="10" fill="#fffdf7" stroke="#d7cdbb" stroke-width="1.4"/><ellipse cx="28" cy="27" rx="14" ry="6.5" fill="${liquid}"/>${food}<path d="M11 29c1 9 7 14 17 14s16-5 17-14" fill="#fffdf7" stroke="#d7cdbb" stroke-width="1.5"/><path d="M17 38c5 3 17 3 22 0" fill="none" stroke="#ebe2d2" stroke-width="1.2"/>`;
  const contents=(colors)=>colors.map((color,i)=>`<circle cx="${19+(i%4)*6}" cy="${24+Math.floor(i/4)*5}" r="2.1" fill="${color}"/>`).join('');
  const produce={
    apple:`<path d="M28 16c-5-5-13-1-14 7-2 11 6 20 13 20 2 0 3-1 5-1s4 1 6 0c6-3 10-11 8-19-2-8-10-12-15-7-1 1-2 1-3 0Z" fill="#e95d4f" stroke="#bb473f" stroke-width="1.5"/><path d="M28 17c1-5 4-8 8-8" fill="none" stroke="#705137" stroke-width="2.2" stroke-linecap="round"/><path d="M31 12c4-5 10-4 11-3-1 5-5 7-10 6" fill="#7da86d"/>`,
    banana:`<path d="M12 17c7 16 18 22 31 11-5 13-18 18-28 9-7-6-9-13-3-20Z" fill="#f3d15f" stroke="#d0a63f" stroke-width="1.5"/><path d="M16 20c6 11 15 15 24 10" fill="none" stroke="#fff0a3" stroke-width="2"/><path d="m11 15 4 1m27 12 4 1" stroke="#7e6541" stroke-width="2" stroke-linecap="round"/>`,
    orange:`<circle cx="28" cy="29" r="16" fill="#f39238" stroke="#d87926" stroke-width="1.5"/><path d="M28 13c2-4 6-5 9-4-1 4-4 6-8 6" fill="#79a762"/><path d="M19 21c4-5 11-7 16-4m-16 20c6 4 13 3 18-1" fill="none" stroke="#ffc26e" stroke-width="2" stroke-linecap="round"/>`,
    grapes:`${Array.from({length:10},(_,i)=>`<circle cx="${22+(i%3)*7}" cy="${21+Math.floor(i/3)*6}" r="5" fill="${i%2?'#8873b9':'#a28bc9'}" stroke="#75639e" stroke-width=".8"/>`).join('')}<path d="M27 16c1-6 5-8 9-8m-7 7c-2-4-6-4-8-2 2 4 5 5 8 4" fill="none" stroke="#628555" stroke-width="2"/>`,
    watermelon:`<path d="M11 24a18 18 0 0 0 34 0Z" fill="#5a9a61"/><path d="M15 24a14 14 0 0 0 26 0Z" fill="#f48777"/><path d="M18 24a10 10 0 0 0 20 0Z" fill="#ef7770"/><g fill="#6d4937"><ellipse cx="23" cy="30" rx="1.2" ry="2"/><ellipse cx="30" cy="34" rx="1.2" ry="2"/><ellipse cx="35" cy="29" rx="1.2" ry="2"/></g>`,
    pear:`<path d="M28 13c-1 7-2 9-8 13-9 6-8 20 1 24 5 2 13 2 18-1 9-5 7-18-2-23-5-3-6-6-6-13Z" fill="#c9d36e" stroke="#a6ad50" stroke-width="1.5"/><path d="M29 14c1-4 4-6 7-6" stroke="#705137" stroke-width="2" stroke-linecap="round"/><path d="M19 34c2-4 5-5 7-5" stroke="#e3e99b" stroke-width="2" stroke-linecap="round"/>`,
    strawberry:`<path d="M13 22c-2 11 8 25 15 27 7-2 17-16 15-27-3-8-11-7-15-4-4-3-12-4-15 4Z" fill="#e65753" stroke="#bb3d3c" stroke-width="1.5"/><path d="m28 19-8-7 1 9-9-1 7 6 9-4 9 4 7-6-9 1 1-9Z" fill="#74a75f"/><g fill="#ffe6a5"><circle cx="21" cy="30" r="1"/><circle cx="31" cy="30" r="1"/><circle cx="26" cy="38" r="1"/><circle cx="35" cy="37" r="1"/></g>`,
    kiwi:`<ellipse cx="28" cy="29" rx="18" ry="16" fill="#9c744f" stroke="#795638" stroke-width="1.5"/><ellipse cx="28" cy="29" rx="15" ry="13" fill="#91bc61"/><ellipse cx="28" cy="29" rx="6" ry="5" fill="#f4eed0"/>${Array.from({length:10},(_,i)=>`<ellipse cx="${28+10*Math.cos(i*Math.PI/5)}" cy="${29+8*Math.sin(i*Math.PI/5)}" rx=".9" ry="1.7" fill="#4f4937"/>`).join('')}`,
    mango:`<path d="M14 31c0-12 13-20 25-15 10 4 8 17-1 24-11 9-24 4-24-9Z" fill="#f4ae4e" stroke="#cd8134" stroke-width="1.5"/><path d="M28 15c0-5 5-8 11-6-1 5-5 8-11 8" fill="#73a461"/><path d="M18 30c2-7 8-11 14-11" fill="none" stroke="#ffce7a" stroke-width="2"/>`,
    pineapple:`<path d="M17 23h22l2 14-7 10H22l-7-10Z" fill="#e9bb50" stroke="#ba8f35" stroke-width="1.5"/><path d="m28 24-8-13 8 4 2-9 3 10 9-5-7 13" fill="#72a65b"/><path d="m17 27 22 13m-22 0 22-13m-20 5 18 10m-17 0 18-10" stroke="#c99538" stroke-width="1.3"/>`,
    peach:`<path d="M28 18c-12-8-22 1-19 13 2 10 10 16 19 16s17-6 19-16c3-12-7-21-19-13Z" fill="#f2a572" stroke="#d77b62" stroke-width="1.5"/><path d="M28 18c4-7 9-7 14-5-2 5-7 8-14 8" fill="#79a45f"/><path d="M29 20c-6 6-6 16 0 24" fill="none" stroke="#dd7d69" stroke-width="1.7"/>`,
    blueberry:`${[[19,23],[30,20],[39,28],[20,36],[31,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#6978ad" stroke="#505f94" stroke-width="1"/><circle cx="${x}" cy="${y}" r="2" fill="#9aa6ca"/>`).join('')}`,
    plum:`<path d="M28 15c-10-6-19 4-18 16 1 10 7 16 18 16s17-6 18-16c1-12-8-22-18-16Z" fill="#855d9c" stroke="#684b80" stroke-width="1.5"/><path d="M28 17c2-6 5-8 10-8" fill="none" stroke="#70513c" stroke-width="2"/><path d="M18 28c1-5 4-8 7-9" fill="none" stroke="#b895c1" stroke-width="2"/>`,
    cherry:`<path d="M20 29c-7-9-7-17 5-22m14 22c5-11 0-18-14-22" fill="none" stroke="#6b8b54" stroke-width="2"/><circle cx="19" cy="34" r="10" fill="#d7474c" stroke="#ac343f" stroke-width="1.3"/><circle cx="39" cy="34" r="10" fill="#cb3c45" stroke="#a82d3a" stroke-width="1.3"/><path d="M25 8c4-4 9-4 12-2-2 4-6 6-11 5" fill="#7aa45b"/>`,
    tangerine:`<circle cx="28" cy="30" r="16" fill="#f0a045" stroke="#d37d2e" stroke-width="1.5"/><path d="M28 14c3-5 8-5 12-3-2 4-6 6-12 6" fill="#77a65b"/><path d="M18 28c5-3 15-3 20 0m-20 7c5 3 15 3 20 0" fill="none" stroke="#ffc67c" stroke-width="1.5"/>`,
    cantaloupe:`<path d="M11 26a17 17 0 0 0 34 0Z" fill="#d6b880" stroke="#a68c5b" stroke-width="1.5"/><path d="M15 26a13 13 0 0 0 26 0Z" fill="#f4b96e"/><path d="M25 29c2 3 4 3 6 0" fill="none" stroke="#fbe1a4" stroke-width="2"/>`,
    papaya:`<path d="M12 29c0-10 7-17 16-17s16 7 16 17-7 17-16 17-16-7-16-17Z" fill="#e8a15d" stroke="#b97842" stroke-width="1.5"/><path d="M16 29c0-8 5-13 12-13s12 5 12 13-5 13-12 13-12-5-12-13Z" fill="#f7c476"/><ellipse cx="28" cy="29" rx="7" ry="11" fill="#6d503a"/><g fill="#3e332d"><circle cx="25" cy="24" r="1.3"/><circle cx="30" cy="27" r="1.3"/><circle cx="27" cy="33" r="1.3"/></g>`,
    lychee:`${[[21,25],[35,29],[25,39]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#d98a7c" stroke="#b66661" stroke-width="1.3"/><path d="M${x-3} ${y-2}l4 2-2 3" fill="none" stroke="#f2b6a2" stroke-width="1.2"/>`).join('')}<path d="M27 17c1-5 5-8 10-8" fill="none" stroke="#668f51" stroke-width="2"/>`,
    pomelo:`<circle cx="28" cy="29" r="19" fill="#e8d985" stroke="#aaa65e" stroke-width="1.5"/><circle cx="28" cy="29" r="15" fill="#fff7dd"/><circle cx="28" cy="29" r="12" fill="#f8bba4"/><circle cx="28" cy="29" r="2" fill="#fff2db"/>${Array.from({length:8},(_,i)=>`<path d="M28 29l${(28+12*Math.cos(i*Math.PI/4)).toFixed(1)} ${(29+12*Math.sin(i*Math.PI/4)).toFixed(1)}" stroke="#fff2db" stroke-width="1.5"/>`).join('')}<path d="M28 10c2-4 6-6 10-4-1 4-5 7-10 7" fill="#82a963"/>`,
    tomato:`<path d="M28 17c-10-7-19 1-17 13 1 9 7 15 17 15s16-6 17-15c2-12-7-20-17-13Z" fill="#ef6952" stroke="#c34e41" stroke-width="1.5"/><path d="m28 18-2-8 5 5 7-4-3 7 7 2-9 1-5 6-1-7-8 1Z" fill="#75a65e"/>`,
    cucumberraw:`<path d="M15 13c6-5 19-4 25 2 5 5 4 18-2 24-6 6-19 5-25-1-6-6-5-19 2-25Z" fill="#8fbd68" stroke="#66904d" stroke-width="1.5"/><path d="M18 19c6-4 15-4 20 1" fill="none" stroke="#c8df9b" stroke-width="3" stroke-linecap="round"/><g fill="#e6e7a4"><circle cx="23" cy="30" r="1.2"/><circle cx="30" cy="34" r="1.2"/><circle cx="35" cy="27" r="1.2"/></g>`,
    lettuce:`<path d="M29 14c-5-9-14-3-12 4-9-3-12 7-5 12-6 7 3 14 9 10 2 9 12 8 14 1 8 5 15-4 10-10 7-6 0-15-7-13-1-8-11-11-15-4Z" fill="#85ad69" stroke="#668d52" stroke-width="1.5"/><path d="M28 17v24m0-16-8-6m8 13 9-8m-9 15-7-5" fill="none" stroke="#c7dba1" stroke-width="2" stroke-linecap="round"/>`
  };
  const veggie={
    rawCarrot:'<path fill="#f68b36" d="M9 46Q16 17 30 14Q45 17 42 26Q31 39 9 46"/><path stroke="#568848" stroke-width="5" d="M36 19L39 8M37 20L48 15"/>',
    rawPepper:'<path stroke="#598249" stroke-width="5" d="M27 20Q27 7 36 9"/><path fill="#e45637" d="M28 16C8 6 7 43 21 46L29 44C47 52 53 7 28 16"/>',
    rawMushroom:'<path fill="#e2c59d" d="M22 25L18 44Q28 50 38 44L34 25Z"/><ellipse fill="#805438" cx="28" cy="27" rx="20" ry="6"/><path fill="#b5865b" d="M8 27C10 3 53 3 48 27Z"/>',
    rawCauli:'<path fill="#70a65a" d="M6 26Q28 36 50 26Q35 55 21 46Z"/><path fill="#ffeac5" d="M11 34C1 25 9 15 17 17C18 5 35 6 37 16C49 14 53 29 43 34Q28 40 11 34"/>',
    rawAsparagus:'<path stroke="#70a25e" stroke-width="5" d="M10 38L33 11M16 42L39 15M22 46L45 19"/><path stroke="#446b39" stroke-width="6" d="M30 14L34 9M36 18L40 13M42 22L46 17"/>',
    rawOnion:'<path fill="#b07aab" d="M28 6C26 18 9 17 9 32C10 52 46 52 47 32C47 17 30 18 28 6"/><path fill="none" stroke="#e8c1dc" stroke-width="2" d="M26 16Q8 35 26 45M31 17Q45 36 31 45"/>'
  };
  let body=produce[id]||veggie[id];
  if(!body&&id==='dryOats') body=`<path d="M15 42c5-5 20-6 27 0" fill="#ead6ac" stroke="#b99b66" stroke-width="1.4"/>${[[19,27],[28,23],[37,28],[23,36],[32,35]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#d8b778" stroke="#a98551" stroke-width="1" transform="rotate(-25 ${x} ${y})"/>`).join('')}`;
  if(!body&&id==='tomatoRiceNoodle') body=bowl(`<path d="M17 26c5-6 17 6 22-1M18 30c6-5 15 5 21 0" fill="none" stroke="#e8bf79" stroke-width="2"/><circle cx="23" cy="22" r="4" fill="#e26b57"/><circle cx="34" cy="27" r="3" fill="#e26b57"/><path d="m27 29 3-3m-13 0 3 2" stroke="#77a767" stroke-width="2"/>`,'#e5a277');
  if(!body&&id==='seaweed') body=`<path d="M13 14c7-4 10 4 17 0s10 1 14-1v28c-7 4-10-4-17 0s-10-1-14 1Z" fill="#33483a" stroke="#25392c" stroke-width="1.5"/><path d="M17 18v18m7-16v20m7-21v19m7-18v17" stroke="#82916a" stroke-width="2" opacity=".8"/><path d="M15 26c8-4 15 5 26 0" fill="none" stroke="#5f7651" stroke-width="1.5"/>`;
  if(!body&&id==='seaweedSnack') body=`<path d="m16 14 25 2 1 27-26-2Z" fill="#31483b" stroke="#21372c" stroke-width="1.5"/><path d="m20 20 17 1m-17 6 18 1m-17 6 16 1" stroke="#64795b" stroke-width="1.2"/><path d="M18 17v22" stroke="#8e9a70" stroke-width="1.5"/>`;
  if(!body&&id==='skewer') body=`<path d="m13 41 29-28" stroke="#b17a45" stroke-width="2.5" stroke-linecap="round"/><path d="m16 34 6-6 6 5-5 6Zm10-10 6-6 6 5-5 6Zm-4 17 5-6 7 5-5 5Z" fill="#d98058" stroke="#ae5c42" stroke-width="1.2"/><circle cx="23" cy="29" r="2" fill="#83a45f"/><circle cx="33" cy="20" r="2" fill="#f1c761"/>`;
  if(!body && ['rice','friedrice','porridge','millet','noodle','instant','oatmeal','wonton','beefnoodle','hotpot'].includes(id)) {
    const noodles=['noodle','instant','beefnoodle'].includes(id);
    const liquid=id==='hotpot'?'#d87547':id==='beefnoodle'?'#9d704a':id==='millet'?'#efd783':id==='porridge'?'#eee4c6':id==='oatmeal'?'#ddc697':'#f3ead5';
    const top=noodles?`<path d="M17 25c2-7 5 7 8 0s6 7 9 0 5 5 7 1M18 29c3-5 5 5 8 0s6 5 9 0 5 3 7 0" fill="none" stroke="#e6b85c" stroke-width="2" stroke-linecap="round"/>${id==='beefnoodle'?'<path d="M18 21h8v5h-8zm13-1h8v6h-8z" fill="#8e5338"/>':''}`:id==='wonton'?`<path d="M15 26c2-5 7-7 11-4-1 5-5 8-10 7Zm13 6c2-6 8-8 12-4-1 6-6 8-11 7Z" fill="#f4e3bf" stroke="#c8b28c" stroke-width="1.2"/><path d="M22 21c2-4 7-5 10-2-1 4-4 6-8 5Z" fill="#fff4d7" stroke="#c8b28c" stroke-width="1.2"/>` :id==='friedrice'?`${contents(['#ecc257','#d1a448','#8dad5f','#e6cb77','#de6d52','#d7b75a','#7fa565','#e8d17d'])}`:id==='rice'?`<path d="M15 28c2-8 9-12 13-12s11 4 13 12" fill="#fffdf2"/>${Array.from({length:8},(_,i)=>`<path d="M${19+i*2.4} 21l2.6 1" stroke="#d8d0bf" stroke-width=".8"/>`).join('')}`:id==='hotpot'?`${contents(['#c75a38','#78a45e','#e2bf63','#b9543e','#7d985c','#cf7a41','#f0d986','#ce5948'])}`:`${contents(id==='millet'?['#debc55','#efd472','#b99a40','#e8ce73','#d2aa3d','#f0d77b']:id==='oatmeal'?['#b18a55','#d1b079','#9c754c','#d9c08e','#927146']:['#e2d5b4','#f8efda','#cdbb95','#efe5ce','#d6c6a7'])}`;
    body=bowl(top,liquid);
  }
  if(!body && ['mantou','baozi','vegbun','dumplings','scallion','pancake','sweetpotato','corn','potato','ricecake','frieddough','zongzi'].includes(id)) {
    const art={
      mantou:`<ellipse cx="28" cy="31" rx="15" ry="12" fill="#f5e2bb" stroke="#d0b98d" stroke-width="1.5"/><path d="M15 31c1-9 7-15 13-15s12 6 13 15c-8-4-18-4-26 0Z" fill="#fff4d7" stroke="#d9c49b"/><path d="M20 27c4-4 12-5 16-1" fill="none" stroke="#fffdf2" stroke-width="2"/>`,
      baozi:`<path d="M12 34c0-10 7-16 16-16s16 6 16 16c0 8-7 12-16 12s-16-4-16-12Z" fill="#fff4d9" stroke="#d8c298" stroke-width="1.5"/><path d="m28 18-3 5 4-2-1 5 4-4 3 3 1-5" fill="none" stroke="#d6be91" stroke-width="1.5"/>`,
      vegbun:`<path d="M12 34c0-10 7-16 16-16s16 6 16 16c0 8-7 12-16 12s-16-4-16-12Z" fill="#ebefc9" stroke="#b9c28b" stroke-width="1.5"/><path d="m28 18-3 5 4-2-1 5 4-4 3 3 1-5" fill="none" stroke="#9eaa71" stroke-width="1.5"/>`,
      dumplings:`<path d="M9 34c0-7 8-13 15-12-1 7-7 14-15 12Zm15 9c0-8 8-15 16-14 0 8-8 15-16 14Zm8-20c3-7 12-9 18-4-2 7-10 10-18 4Z" fill="#fff2d4" stroke="#d2b98c" stroke-width="1.5"/><path d="m14 29 5 2m9 5 5 2m8-15 4 3" stroke="#d9c7a4" stroke-width="1.1"/>`,
      scallion:`<ellipse cx="28" cy="31" rx="17" ry="14" fill="#d8a14d" stroke="#a97331" stroke-width="1.5"/><ellipse cx="28" cy="31" rx="12" ry="9" fill="#e8bc68" stroke="#bd8439" stroke-width="1.2"/><ellipse cx="28" cy="31" rx="7" ry="4.5" fill="#dca44d"/><path d="M17 28c5-7 17-7 22 0" fill="none" stroke="#f2d28b" stroke-width="2"/>`,
      pancake:`<ellipse cx="28" cy="32" rx="17" ry="12" fill="#d8a453" stroke="#a97539" stroke-width="1.5"/><ellipse cx="28" cy="30" rx="12" ry="7" fill="#f0d17e"/><ellipse cx="28" cy="30" rx="7" ry="4" fill="#f6e8ad"/><path d="M16 37c7 5 18 5 24 0" fill="none" stroke="#bc7d39" stroke-width="1.5"/>`,
      sweetpotato:`<path d="M12 32c0-9 8-17 17-15 4 1 8 6 13 7 6 2 4 12-2 16-8 6-28 3-28-8Z" fill="#c7784f" stroke="#965239" stroke-width="1.5"/><path d="M18 24c6-4 13-4 19 0m-20 12c5 3 12 4 18 2" fill="none" stroke="#efb379" stroke-width="2" stroke-linecap="round"/>`,
      corn:`<path d="M20 12c-5 5-7 20-4 29 2 6 7 8 12 5V13c-3-3-6-4-8-1Z" fill="#e9c94f" stroke="#bd9a37" stroke-width="1.4"/><path d="M28 13c4-4 8-4 10 0 4 8 5 21 2 28-2 6-7 8-12 5Z" fill="#f2d65e" stroke="#bd9a37" stroke-width="1.4"/><path d="M16 37c-4-4-6-2-5 2 2 6 7 10 13 10m16-13c5-5 8-2 6 3-2 5-6 8-11 9" fill="#77a35d"/>${Array.from({length:6},(_,i)=>`<path d="M${20+i*2.5} 19l1 2" stroke="#fff0a5" stroke-width="1"/>`).join('')}`,
      potato:`<path d="M13 31c-2-10 6-18 16-17 8 1 16 6 15 15-1 10-7 17-17 16-8-1-13-6-14-14Z" fill="#c89561" stroke="#97704b" stroke-width="1.5"/><circle cx="21" cy="25" r="1.4" fill="#76583e"/><circle cx="35" cy="34" r="1.4" fill="#76583e"/><circle cx="29" cy="21" r="1" fill="#76583e"/>`,
      ricecake:`<ellipse cx="20" cy="29" rx="9" ry="6" fill="#fff5d9" stroke="#d7c9a7" stroke-width="1.3"/><ellipse cx="34" cy="24" rx="9" ry="6" fill="#f1e2bc" stroke="#ccb98d" stroke-width="1.3"/><ellipse cx="34" cy="37" rx="9" ry="6" fill="#fff5d9" stroke="#d7c9a7" stroke-width="1.3"/><path d="M13 28h14m13-5h-12m14 13H29" stroke="#fdfaf0" stroke-width="1.4"/>`,
      frieddough:`<path d="M15 13c-3 0-5 3-4 6l6 24c1 4 5 5 8 2l-5-28c-1-3-2-4-5-4Zm17 0c-3 0-4 2-4 5l2 26c3 3 7 2 8-2l-1-24c0-3-2-5-5-5Z" fill="#d89139" stroke="#ae6b25" stroke-width="1.5"/><path d="m14 20 5-1m-1 9 5-1m9-6 5-1m-4 12 4-1" stroke="#f3ba65" stroke-width="2"/>`,
      zongzi:`<path d="m28 10 18 30-18 7L10 40Z" fill="#77a466" stroke="#537c50" stroke-width="1.5"/><path d="M28 12v32M12 40l16-9 17 9" fill="none" stroke="#d1d88a" stroke-width="1.5"/><path d="m25 30 4-6 5 6-4 6Z" fill="#e9d49d"/>`
    };
    body=art[id];
  }
  if(!body && ['tomatoegg','mapotofu','tofu','broccoli','cabbage','cucumber','eggplant','kungpao','sweetpork','twicepork','fish','eggplantpot','ricebowl','sushi'].includes(id)) {
    const vegetables={
      tomatoegg:`<path d="M13 26c2-7 9-8 14-2 4-6 12-5 15 1 3 7-5 12-13 12s-18-4-16-11Z" fill="#f0c65d"/><path d="M15 22c3-6 8-7 13-3l-4 9-11 1Zm17-3c4-5 10-3 12 2l-8 8-7-4Z" fill="#e96a53"/><path d="m20 24 4 2m11-2 4 2" stroke="#fff2b7" stroke-width="2"/>`,
      mapotofu:`${contents(['#ead9b0','#e8d8b2','#d55c43','#bd4c38','#d2b389','#df6849','#77a55b'])}<path d="M15 19h7v6h-7zm11-3h8v7h-8zm8 13h7v6h-7z" fill="#f1dfb9" stroke="#c3ab80" stroke-width="1"/>`,
      tofu:`<path d="m14 22 8-5 9 4-8 5Zm13-5 8-4 8 5-8 5Zm-9 15 8-5 9 4-8 6Z" fill="#f3e7c9" stroke="#ccb98f" stroke-width="1.3"/><path d="m23 26 8-5v8l-8 5Zm12 1 8-5v8l-8 5Z" fill="#e6d5ad"/>`,
      broccoli:`<path d="m25 27-4 17h13l-5-17Z" fill="#91b866"/><circle cx="20" cy="22" r="9" fill="#5c9b58"/><circle cx="31" cy="18" r="11" fill="#6ca65b"/><circle cx="39" cy="25" r="8" fill="#4f8f53"/><circle cx="26" cy="26" r="8" fill="#75aa61"/>`,
      cabbage:`<path d="M28 13c-8-8-16 1-12 7-10-1-11 11-3 13-4 8 6 13 12 7 5 8 15 3 14-3 9 0 11-12 3-15 2-8-7-13-14-9Z" fill="#83ae6b" stroke="#638d54" stroke-width="1.5"/><path d="m28 16-1 24m0-15-8-7m8 14 9-9m-9 13-6-5" stroke="#cfdda6" stroke-width="2" fill="none"/>`,
      cucumber:`<circle cx="20" cy="24" r="10" fill="#7cab61"/><circle cx="36" cy="30" r="11" fill="#91bc72"/><circle cx="20" cy="24" r="6" fill="#d9e8ac"/><circle cx="36" cy="30" r="7" fill="#d9e8ac"/><g fill="#a9b66b"><circle cx="18" cy="22" r="1"/><circle cx="22" cy="25" r="1"/><circle cx="34" cy="28" r="1"/><circle cx="38" cy="32" r="1"/></g>`,
      eggplant:`<path d="M16 17c9-6 22 0 23 10 1 9-10 17-18 15-9-1-13-17-5-25Z" fill="#9273ad" stroke="#6f578a" stroke-width="1.5"/><path d="m16 17-5-4 1 7-5 4 9 1 4-7Z" fill="#77a05b"/><path d="M18 22c-4 5-3 13 2 16" fill="none" stroke="#c0a9d3" stroke-width="2"/>`,
      kungpao:`<path d="M15 24c1-6 8-7 11-2 4-5 11-4 12 1 6 0 8 7 3 10-7 5-24 5-29-1-2-3 0-6 3-8Z" fill="#b9784c"/><path d="M17 23 23 19l5 5-5 5Zm15 6 6-4 5 5-5 4Z" fill="#d69a62"/><circle cx="20" cy="33" r="2.3" fill="#c73e32"/><circle cx="34" cy="21" r="2" fill="#d2ad53"/><circle cx="28" cy="34" r="2" fill="#77a45a"/>`,
      sweetpork:`<rect x="15" y="20" width="10" height="9" rx="3" fill="#e99a45" transform="rotate(-15 20 24)"/><rect x="29" y="16" width="11" height="9" rx="3" fill="#efad56" transform="rotate(14 34 20)"/><rect x="21" y="31" width="11" height="9" rx="3" fill="#e8853e" transform="rotate(10 26 35)"/><path d="M13 37c10 5 21 4 30-1" stroke="#a55235" stroke-width="2"/>`,
      twicepork:`<path d="M13 23c7-5 13-5 20 0l-3 5c-7-4-11-4-16 0Zm7 10c7-5 13-5 20 0l-3 5c-7-4-11-4-16 0Z" fill="#ce7b68" stroke="#9f5c50" stroke-width="1"/><path d="m15 23 4 1m4 0 5 1m4 9 4 1m4 0 4 1" stroke="#f0d0b4" stroke-width="2"/>`,
      fish:`<path d="M11 29c9-13 25-14 35-2-10 13-26 14-35 2Z" fill="#d99a59" stroke="#a8733f" stroke-width="1.5"/><path d="m12 29-6-8 1 16 5-8Z" fill="#c1834b"/><circle cx="37" cy="26" r="1.6" fill="#473a30"/><path d="M18 29c5-4 10-5 15-4" stroke="#f2c27a" stroke-width="2"/>`,
      eggplantpot:`<path d="m13 23 9-7 9 5-8 8Zm16 13 9-7 9 5-8 8Z" fill="#9d7db4"/><path d="m16 32 8-6 9 4-8 7Zm15-15 8-6 9 5-8 7Z" fill="#d5a25c"/><path d="M18 20 13 17m25-5 4-5" stroke="#6f995b" stroke-width="2"/>`,
      ricebowl:`<path d="M15 28c1-8 7-13 13-13 8 0 13 6 14 13Z" fill="#fff6dc"/><path d="M12 29c7-3 26-3 33 0l-3 9c-1 5-25 5-27 0Z" fill="#efc75d" stroke="#bd9844" stroke-width="1.3"/><rect x="18" y="24" width="8" height="7" rx="2" fill="#bd7040"/><rect x="30" y="20" width="8" height="8" rx="2" fill="#a95c39"/><circle cx="25" cy="34" r="2" fill="#e9e1c2"/>`,
      sushi:`<path d="M12 24c5-7 11-7 16 0v13c-5 7-11 7-16 0Zm18 0c5-7 11-7 16 0v13c-5 7-11 7-16 0Z" fill="#253b32" stroke="#172820" stroke-width="1.2"/><path d="M15 25c3-3 7-3 10 0v10c-3 3-7 3-10 0Zm18 0c3-3 7-3 10 0v10c-3 3-7 3-10 0Z" fill="#fff1d0"/><circle cx="20" cy="30" r="3" fill="#e88165"/><circle cx="38" cy="30" r="3" fill="#e88165"/>`
    };
    const inner=vegetables[id];body=plate(inner);
  }
  if(!body && ['chicken','thigh','porklean','porkbelly','beef','fishplain','egg','friedegg','soy','tofumilk','sausage','luncheon','shrimp'].includes(id)) {
    const meat={
      chicken:`<path d="M13 25c1-8 9-12 17-8 7 3 12 12 8 18-4 7-17 9-23 3-4-4-4-9-2-13Z" fill="#d99a63" stroke="#ad734b" stroke-width="1.5"/><path d="m19 24 15 12m-16-5 12-10" stroke="#f0c791" stroke-width="2"/>`,
      thigh:`<path d="M17 20c6-7 17-5 20 2 4 8-2 16-10 17l-6 7-5-4 5-6c-7-3-9-10-4-16Z" fill="#d99a63" stroke="#ad734b" stroke-width="1.5"/><path d="m20 26 12 7" stroke="#f0c791" stroke-width="2"/>`,
      porklean:`<path d="M14 25c2-8 10-11 20-8 7 2 10 10 6 16-4 8-18 10-25 3-3-3-3-7-1-11Z" fill="#ca8274" stroke="#9f5e55" stroke-width="1.5"/><path d="M19 22c6-3 13-2 18 2m-19 8c6 4 13 4 19 0" fill="none" stroke="#efd2b7" stroke-width="2"/>`,
      porkbelly:`<path d="M13 19h30v7H13z" fill="#dc8e7d"/><path d="M13 26h30v7H13z" fill="#f0d7bd"/><path d="M13 33h30v7H13z" fill="#c77669"/><path d="M15 21h26m-26 11h26" stroke="#f3c9ae" stroke-width="2"/>`,
      beef:`<path d="M12 26c4-10 15-12 24-7 8 5 7 16-1 20-9 5-22 1-24-7-1-2 0-4 1-6Z" fill="#9d5e4b" stroke="#744535" stroke-width="1.5"/><path d="m18 22 5 14m6-17 5 16" stroke="#e5ac72" stroke-width="2"/>`,
      fishplain:`<path d="M10 29c9-13 26-14 37 0-11 14-28 13-37 0Z" fill="#d0d5ca" stroke="#849083" stroke-width="1.5"/><path d="m11 29-6-8 1 16 5-8Z" fill="#b7c0b3"/><circle cx="37" cy="26" r="1.7" fill="#4e534b"/><path d="m20 29 7-5 8 5-8 5Z" fill="#eef0e8"/>`,
      egg:`<path d="M28 12c-8 0-14 14-14 22 0 8 6 12 14 12s14-4 14-12c0-8-6-22-14-22Z" fill="#fffaf0" stroke="#d9cdb7" stroke-width="1.5"/><path d="M18 30c3-7 16-8 20 0 3 6-1 11-9 11-9 0-14-5-11-11Z" fill="#f0cf69"/><path d="M21 30c2-3 6-4 9-4" stroke="#f8e8a4" stroke-width="2"/>`,
      friedegg:`<path d="M13 28c-4-7 2-12 8-8 4-8 13-6 14 0 8-2 12 4 7 10 5 7-2 12-8 8-6 6-14 3-14-2-7 2-12-2-7-8Z" fill="#fffaf0" stroke="#d9cdb7" stroke-width="1.5"/><circle cx="29" cy="29" r="8" fill="#efc950"/><circle cx="26" cy="26" r="2" fill="#f8e68d"/>`,
      soy:`<path d="M20 14h16l2 5v25H18V19Z" fill="#f4f0df" stroke="#cfc7b4" stroke-width="1.5"/><path d="M19 27h18v15H19Z" fill="#e6d8b4"/><path d="M24 10h8v5h-8Z" fill="#85a777"/><path d="M23 31h10" stroke="#fff8e9" stroke-width="2"/>`,
      tofumilk:`<rect x="15" y="20" width="12" height="12" rx="2" fill="#f5e9ca" stroke="#cdbb94"/><rect x="29" y="25" width="13" height="13" rx="2" fill="#fff5dc" stroke="#cdbb94"/><path d="M17 17h10v5H17Z" fill="#fbf2dc"/>`,
      sausage:`<path d="M13 30c0-6 6-10 15-10s15 4 15 10-6 10-15 10-15-4-15-10Z" fill="#d67d69" stroke="#a3534b" stroke-width="1.5"/><path d="m14 27-4-2m5 10-5 2m34-10 4-2m-5 10 5 2" stroke="#a3534b" stroke-width="2" stroke-linecap="round"/><path d="M20 26c4-3 12-3 16 0" stroke="#efb19b" stroke-width="2"/>`,
      luncheon:`<path d="M14 22c0-5 6-8 14-8s14 3 14 8v18H14Z" fill="#cbd7d2" stroke="#85948c" stroke-width="1.5"/><ellipse cx="28" cy="22" rx="14" ry="6" fill="#e18d7e" stroke="#a86259" stroke-width="1.5"/><path d="M18 34h20" stroke="#fff1d9" stroke-width="2"/>`,
      shrimp:`<path d="M17 17c10-5 22 2 20 11-1 7-9 12-16 8-5-3-7-9-4-13 3-3 9-1 9 3 0 2-2 3-4 2" fill="none" stroke="#e98169" stroke-width="6" stroke-linecap="round"/><path d="m16 17-4-4m7 2-1-5m6 6 2-5" stroke="#b9574b" stroke-width="1.8"/><circle cx="34" cy="21" r="1.5" fill="#4d4038"/>`
    };
    const item=meat[id==='tofumilk'?'tofumilk':id];body=item?plate(item):'';
  }
  if(!body && ['chips','spicystrips','choc','cookie','cracker','cake','eggroll','nuts','sunflower','popcorn','icecream','jelly'].includes(id)) {
    const snack={
      chips:`<path d="m17 13 23 2 4 28-27-2Z" fill="#e7794f" stroke="#b94e37" stroke-width="1.5"/><path d="m21 19 14 2-1 4-14-2Zm0 8 15 2" stroke="#f8cb76" stroke-width="2"/><path d="M23 34c4-3 10-1 11 4-4 4-10 3-11-4Z" fill="#f4c552"/>`,
      spicystrips:`<path d="m16 13 24 1 3 29-28-2Z" fill="#d84f42" stroke="#a73832" stroke-width="1.5"/><path d="M19 22c6-4 13 5 19 1m-18 6c6-4 12 5 18 1m-18 6c6-4 12 5 18 1" fill="none" stroke="#f4a45a" stroke-width="3" stroke-linecap="round"/>`,
      choc:`<rect x="14" y="17" width="29" height="25" rx="3" fill="#704631" stroke="#4e3025" stroke-width="1.5"/><path d="M23.5 18v23m9-23v23M15 26h27m-27 8h27" stroke="#c29367" stroke-width="1.3"/><rect x="17" y="20" width="5" height="4" rx="1" fill="#987153"/>`,
      cookie:`<circle cx="28" cy="29" r="16" fill="#dba866" stroke="#ad7742" stroke-width="1.5"/><circle cx="21" cy="23" r="2" fill="#754932"/><circle cx="34" cy="22" r="2" fill="#754932"/><circle cx="28" cy="31" r="2" fill="#754932"/><circle cx="20" cy="35" r="2" fill="#754932"/><circle cx="36" cy="35" r="2" fill="#754932"/>`,
      cracker:`<rect x="14" y="16" width="27" height="27" rx="4" fill="#e8c786" stroke="#b99259" stroke-width="1.5"/><path d="M18 21h19M18 28h19M18 35h19M22 18v22m10-22v22" stroke="#f5e1b3" stroke-width="1.4"/><g fill="#a77e49"><circle cx="20" cy="24" r=".8"/><circle cx="36" cy="32" r=".8"/><circle cx="25" cy="38" r=".8"/></g>`,
      cake:`<path d="m12 34 17-18 17 18v10H12Z" fill="#f1d4ad" stroke="#bd9975" stroke-width="1.5"/><path d="M12 34h34v6H12Z" fill="#fff6e7"/><path d="m22 24 7-8 7 8Z" fill="#f7ede0"/><circle cx="29" cy="18" r="3" fill="#e76058"/><path d="m17 36 4-2 4 2 4-2 4 2 4-2 5 2" fill="none" stroke="#d78e78" stroke-width="2"/>`,
      eggroll:`<path d="M15 20c0-4 5-7 11-7s11 3 11 7v17c0 4-5 7-11 7s-11-3-11-7Z" fill="#e1ad58" stroke="#b17b3e" stroke-width="1.5"/><ellipse cx="26" cy="20" rx="11" ry="7" fill="#f1ce7d" stroke="#b17b3e" stroke-width="1.5"/><ellipse cx="26" cy="20" rx="6" ry="3.5" fill="#f7e7b5"/><path d="M17 29h18" stroke="#f5d88f" stroke-width="2"/>`,
      nuts:`<ellipse cx="20" cy="23" rx="6" ry="4" fill="#c8844c" transform="rotate(-35 20 23)"/><ellipse cx="34" cy="21" rx="6" ry="4" fill="#d5a15d" transform="rotate(30 34 21)"/><ellipse cx="28" cy="32" rx="7" ry="4.5" fill="#997249" transform="rotate(-15 28 32)"/><ellipse cx="18" cy="38" rx="5" ry="3" fill="#e1bf7a"/><ellipse cx="39" cy="38" rx="5" ry="3" fill="#be8b5a"/>`,
      sunflower:`<ellipse cx="28" cy="30" rx="15" ry="10" fill="#75614b"/><g fill="#d7b66b"><ellipse cx="19" cy="27" rx="1.8" ry="3"/><ellipse cx="24" cy="24" rx="1.8" ry="3"/><ellipse cx="30" cy="24" rx="1.8" ry="3"/><ellipse cx="36" cy="27" rx="1.8" ry="3"/><ellipse cx="20" cy="33" rx="1.8" ry="3"/><ellipse cx="26" cy="32" rx="1.8" ry="3"/><ellipse cx="33" cy="33" rx="1.8" ry="3"/><ellipse cx="38" cy="32" rx="1.8" ry="3"/></g>`,
      popcorn:`<path d="m16 29 4 15h17l4-15Z" fill="#e16c54" stroke="#b64a3c" stroke-width="1.5"/><path d="M18 29h21" stroke="#f6d97a" stroke-width="2"/><circle cx="19" cy="23" r="6" fill="#fff3ce"/><circle cx="28" cy="19" r="7" fill="#fff6d9"/><circle cx="37" cy="23" r="6" fill="#fff1c8"/><circle cx="27" cy="27" r="6" fill="#f8e6ad"/>`,
      icecream:`<path d="m18 29 10 20 11-20Z" fill="#d29b62" stroke="#a97748" stroke-width="1.5"/><path d="m21 35 13 2m-10 5 6 1" stroke="#f1d09b" stroke-width="1.4"/><path d="M16 24c-1-6 4-10 9-9 3-8 15-6 16 2 7 2 8 11 2 14-8 4-24 3-27-2-2-1-2-3 0-5Z" fill="#f5d8bd" stroke="#cba88d" stroke-width="1.5"/><circle cx="26" cy="22" r="2" fill="#d98a77"/>`,
      jelly:`<path d="M16 20h25l-3 24H19Z" fill="#ed9a8a" stroke="#bc6d68" stroke-width="1.5"/><ellipse cx="28.5" cy="20" rx="12.5" ry="5" fill="#f4c4a7" stroke="#bc6d68" stroke-width="1.5"/><path d="M22 29c4 3 9 3 13 0" fill="none" stroke="#ffd9c1" stroke-width="2"/>`
    };
    body=snack[id];
  }
  if(!body && ['yogurtfruit','yogurtplain','greek','milk','lowfatmilk','cheese','milkdrink'].includes(id)) {
    const dairy={
      yogurtfruit:`<path d="M17 21h23l-3 24H20Z" fill="#fffaf0" stroke="#d0c4ad" stroke-width="1.5"/><path d="M18 29h21l-2 13H20Z" fill="#f2bfc0"/><ellipse cx="28.5" cy="21" rx="11.5" ry="4" fill="#f7d1c8" stroke="#d0c4ad" stroke-width="1.4"/><circle cx="25" cy="32" r="2" fill="#df756a"/><circle cx="32" cy="37" r="2" fill="#9e668f"/>`,
      yogurtplain:`<path d="M17 21h23l-3 24H20Z" fill="#fffaf0" stroke="#d0c4ad" stroke-width="1.5"/><path d="M19 29h20l-2 13H20Z" fill="#f1ead9"/><ellipse cx="28.5" cy="21" rx="11.5" ry="4" fill="#fff5df" stroke="#d0c4ad" stroke-width="1.4"/><path d="M23 33h11" stroke="#e0d5bd" stroke-width="2"/>`,
      greek:`<path d="M16 20h25l-3 25H19Z" fill="#fffaf0" stroke="#cfc3ac" stroke-width="1.5"/><path d="M18 28h21l-2 14H20Z" fill="#eee7d7"/><ellipse cx="28.5" cy="20" rx="12.5" ry="4.5" fill="#fff8e9" stroke="#cfc3ac" stroke-width="1.4"/>`,
      milk:`<path d="m17 17 7-7h13l5 7v29H17Z" fill="#fffaf0" stroke="#d2c8b8" stroke-width="1.5"/><path d="M17 17h25v8H17Z" fill="#83a978"/><path d="M23 32h13m-13 5h13" stroke="#c9d9c3" stroke-width="2"/><path d="m24 10 3-5h9v5" fill="#e6e0d3"/>`,
      lowfatmilk:`<path d="m17 17 7-7h13l5 7v29H17Z" fill="#fffaf0" stroke="#d2c8b8" stroke-width="1.5"/><path d="M17 17h25v8H17Z" fill="#83a9bd"/><path d="M23 32h13m-13 5h13" stroke="#cadce6" stroke-width="2"/><path d="m24 10 3-5h9v5" fill="#e6e0d3"/>`,
      cheese:`<path d="m12 37 5-18 27 5v18Z" fill="#efc852" stroke="#b99034" stroke-width="1.5"/><path d="m17 19 27 5-6 7-26 6Z" fill="#f5d96b" stroke="#b99034" stroke-width="1.5"/><circle cx="25" cy="31" r="2.5" fill="#d5a936"/><circle cx="37" cy="28" r="1.8" fill="#d5a936"/>`,
      milkdrink:`<path d="m17 17 7-7h13l5 7v29H17Z" fill="#f7f2df" stroke="#d1c6ae" stroke-width="1.5"/><path d="M17 17h25v9H17Z" fill="#e98a91"/><path d="M22 33c4-5 10-5 14 0-4 5-10 5-14 0Z" fill="#fff3de"/><circle cx="28" cy="33" r="2" fill="#df737c"/>`
    };
    body=dairy[id];
  }
  if(!body && ['cola','sugarfreecola','orangejuice','lemontea','milkTea','latte','sweetCoffee','beer','tea','water'].includes(id)) {
    const drink={
      cola:`<path d="M20 13h16l2 6v25H18V19Z" fill="#8d4d3b" stroke="#693c31" stroke-width="1.5"/><path d="M19 25h18v11H19Z" fill="#ed725b"/><path d="M25 11h6v4h-6Z" fill="#d4cdbd"/><circle cx="24" cy="30" r="1.5" fill="#fff1df"/><circle cx="31" cy="33" r="1.5" fill="#fff1df"/>`,
      sugarfreecola:`<path d="M20 13h16l2 6v25H18V19Z" fill="#444e5a" stroke="#303a43" stroke-width="1.5"/><path d="M19 25h18v11H19Z" fill="#7aa8ad"/><path d="M25 11h6v4h-6Z" fill="#d4cdbd"/><path d="M23 31h10" stroke="#e7f3ed" stroke-width="2"/>`,
      orangejuice:`<path d="m18 17 7-7h12l4 7v29H18Z" fill="#f7f1df" stroke="#d1c6ae" stroke-width="1.5"/><path d="M18 24h23v18H18Z" fill="#f3a542"/><circle cx="29" cy="32" r="6" fill="#ffd476"/><path d="M29 26v12m-6-6h12" stroke="#f19a31" stroke-width="1.3"/>`,
      lemontea:`<path d="M20 13h16l2 6v25H18V19Z" fill="#9a7545" stroke="#725431" stroke-width="1.5"/><path d="M19 25h18v11H19Z" fill="#d4ac5b"/><circle cx="27" cy="30" r="5" fill="#f3df9a"/><path d="M27 26v8m-4-4h8" stroke="#c3a650" stroke-width="1.2"/>`,
      milkTea:`<path d="M16 20h25l-3 26H19Z" fill="#eac28d" stroke="#b88b5b" stroke-width="1.5"/><path d="M26 20 33 9" stroke="#617a70" stroke-width="2.4"/><path d="M19 35h20l-1 8H20Z" fill="#684936"/><g fill="#3d342e"><circle cx="23" cy="39" r="2"/><circle cx="29" cy="41" r="2"/><circle cx="35" cy="38" r="2"/></g><ellipse cx="28.5" cy="20" rx="12.5" ry="4" fill="#f4d7ac" stroke="#b88b5b" stroke-width="1.3"/>`,
      latte:`<path d="M16 21h26l-3 24H19Z" fill="#b98056" stroke="#8b6044" stroke-width="1.5"/><ellipse cx="29" cy="21" rx="13" ry="5" fill="#f6ebd9" stroke="#8b6044" stroke-width="1.4"/><path d="M22 21c2-5 11-5 14 0-3 5-11 5-14 0Z" fill="#bd8e69"/><path d="M26 20c2-2 5-2 7 0-2 2-5 2-7 0Z" fill="#f9f2e6"/>`,
      sweetCoffee:`<path d="M17 21h24l-3 24H20Z" fill="#b47a4e" stroke="#8b6044" stroke-width="1.5"/><ellipse cx="29" cy="21" rx="12" ry="4.5" fill="#6e4635"/><path d="M41 25c8-2 8 11-2 11" fill="none" stroke="#8b6044" stroke-width="3"/><path d="M21 16h16" stroke="#e6c795" stroke-width="2"/>`,
      beer:`<path d="M17 18h23v28H17Z" fill="#e6b94e" stroke="#ae8034" stroke-width="1.5"/><path d="M17 18c0-5 5-7 11-7s12 2 12 7c0 4-5 6-12 6s-11-2-11-6Z" fill="#fff4d8"/><path d="M20 30h17" stroke="#f8d77d" stroke-width="2"/>`,
      tea:`<path d="M17 21h24l-3 24H20Z" fill="#cfa46c" stroke="#99754d" stroke-width="1.5"/><ellipse cx="29" cy="21" rx="12" ry="4.5" fill="#b98c55"/><path d="M22 17c-2-4 1-6 0-9m8 9c-2-4 1-6 0-9" fill="none" stroke="#d5d2bf" stroke-width="1.8" stroke-linecap="round"/>`,
      water:`<path d="M22 12h12l2 5 3 5v23H17V22l3-5Z" fill="#cce2e2" stroke="#8db1b0" stroke-width="1.5"/><path d="M20 29h16v12H20Z" fill="#a8d2d3"/><path d="M24 11h8v5h-8Z" fill="#709b9a"/><path d="M22 32c3-3 8-3 12 0" fill="none" stroke="#eefaf4" stroke-width="2"/>`
    };
    body=drink[id];
  }
  if(!body) {
    const fallback=cat==='饮料'?`<path d="M18 19h22l-3 26H21Z" fill="#d9a16d" stroke="#9b7049" stroke-width="1.5"/><ellipse cx="29" cy="19" rx="11" ry="4" fill="#f1d2a4"/>`:cat==='乳品'?`<path d="m17 17 7-7h13l5 7v29H17Z" fill="#fff6e7" stroke="#c9bda8" stroke-width="1.5"/><path d="M17 18h25v7H17Z" fill="#91a985"/>`:cat==='水果蔬菜'?`<circle cx="28" cy="30" r="16" fill="#8eae68"/><path d="M28 15c0-5 5-8 10-8" stroke="#658c52" stroke-width="2"/>`:`${plate(contents(['#d6a65d','#78a268','#c97958','#e4c66b','#82ad6a']))}`;
    body=fallback;
  }
  return shell(body,cat==='饮料'?'#edf1e9':cat==='水果蔬菜'?'#edf1e5':cat==='零食'?'#f4eee4':'#f3efe3');
}
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); };
const initialState = {profile:null, entries:{}, activities:{}, steps:{}, customFoods:[], weights:[], recentFoods:[]};
let state = loadState();
let activeTab = 'home';
let activeCategory = '全部';
let searchText = '';
let selectedDate = today();
let toastTimer;
const CLOUD_SESSION_KEY='fandian-cloud-session';
const CLOUD_META_KEY='fandian-cloud-meta';
let cloudSession=loadCloudSession();
let cloudStatus=cloudSession?'准备连接云端':'未登录';
let cloudBusy=false;
let cloudTimer=null;
let applyingCloudData=false;

function loadState() {
  try { return {...initialState,...JSON.parse(localStorage.getItem('fandian-state')||'{}')}; }
  catch { return JSON.parse(JSON.stringify(initialState)); }
}
function save() {
  localStorage.setItem('fandian-state',JSON.stringify(state));
  if(!applyingCloudData && cloudSession) scheduleCloudSync();
}
function loadCloudSession() {
  try { return JSON.parse(localStorage.getItem(CLOUD_SESSION_KEY)||'null'); }
  catch { return null; }
}
function saveCloudSession() {
  if(cloudSession) localStorage.setItem(CLOUD_SESSION_KEY,JSON.stringify(cloudSession));
  else localStorage.removeItem(CLOUD_SESSION_KEY);
}
function cloudConfig() {
  const config=window.FANDIAN_SUPABASE||{};
  if(!config.url||!config.publishableKey) throw new Error('云同步配置缺少项目 URL 或 Publishable key');
  return {url:String(config.url).replace(/\/$/,''),key:config.publishableKey};
}
async function cloudRequest(path,{method='GET',body,session=cloudSession,headers={}}={}) {
  const {url,key}=cloudConfig();
  const requestHeaders={apikey:key,Accept:'application/json',...headers};
  if(body!==undefined) requestHeaders['Content-Type']='application/json';
  if(session?.access_token) requestHeaders.Authorization=`Bearer ${session.access_token}`;
  let response;
  try {
    response=await fetch(`${url}${path}`,{method,headers:requestHeaders,body:body===undefined?undefined:JSON.stringify(body)});
  } catch { throw new Error('连接云端失败，请检查网络后重试'); }
  const raw=await response.text();
  let data={};
  try { data=raw?JSON.parse(raw):{}; } catch { data={message:raw}; }
  if(!response.ok) {
    const message=String(data.msg||data.message||data.error_description||data.error||'');
    if(/invalid login credentials/i.test(message)) throw new Error('邮箱或密码不正确');
    if(/email not confirmed/i.test(message)) throw new Error('请先打开邮箱中的验证邮件，再登录');
    if(/already registered|user already exists/i.test(message)) throw new Error('这个邮箱已注册，请直接登录');
    if(response.status===404||/relation .* does not exist|could not find the table/i.test(message)) throw new Error('云端数据表还没创建，请先运行 supabase/schema.sql');
    throw new Error(message||`云端请求失败（${response.status}）`);
  }
  return data;
}
async function validCloudSession() {
  if(!cloudSession) throw new Error('请先登录云同步账号');
  if(Number(cloudSession.expiresAt||0)>Date.now()+60000) return cloudSession;
  if(!cloudSession.refresh_token) throw new Error('登录已过期，请重新登录');
  const refreshed=await cloudRequest('/auth/v1/token?grant_type=refresh_token',{method:'POST',session:null,body:{refresh_token:cloudSession.refresh_token}});
  cloudSession={...refreshed,expiresAt:Date.now()+Number(refreshed.expires_in||3600)*1000};
  saveCloudSession();
  return cloudSession;
}
function accountEmail() { return cloudSession?.user?.email||''; }
function stateSnapshot(value=state) { return JSON.stringify({...initialState,...value}); }
function cloudMeta() {
  try { return JSON.parse(localStorage.getItem(CLOUD_META_KEY)||'null'); }
  catch { return null; }
}
function saveCloudMeta(updatedAt,snapshot=stateSnapshot()) {
  localStorage.setItem(CLOUD_META_KEY,JSON.stringify({userId:cloudSession?.user?.id,updatedAt,snapshot}));
}
function hasLocalRecords() {
  return Boolean(state.profile||Object.values(state.entries||{}).some(items=>items?.length)||Object.values(state.activities||{}).some(items=>items?.length)||Object.keys(state.steps||{}).length||(state.customFoods||[]).length||(state.weights||[]).length);
}
function applyCloudState(remote) {
  applyingCloudData=true;
  state={...initialState,...(remote||{})};
  localStorage.setItem('fandian-state',JSON.stringify(state));
  applyingCloudData=false;
}
function scheduleCloudSync() {
  if(!cloudSession) return;
  clearTimeout(cloudTimer);
  cloudStatus='有更改，等待同步';
  cloudTimer=setTimeout(()=>syncCloudData(),900);
}
async function uploadCloudState(session,updatedAt=null) {
  const snapshot=stateSnapshot();
  const payload=JSON.parse(snapshot);
  const rows=await cloudRequest('/rest/v1/fandian_user_data?on_conflict=user_id',{
    method:'POST',session,headers:{Prefer:'resolution=merge-duplicates,return=representation'},
    body:{user_id:session.user.id,data:payload,...(updatedAt?{updated_at:updatedAt}:{})}
  });
  const row=Array.isArray(rows)?rows[0]:rows;
  saveCloudMeta(row?.updated_at||new Date().toISOString(),snapshot);
  cloudStatus='已同步到云端';
  return snapshot;
}
async function syncCloudData({manual=false}={}) {
  if(!cloudSession||cloudBusy) return;
  cloudBusy=true;
  if(manual) cloudStatus='正在同步…';
  try {
    const session=await validCloudSession();
    const query=new URLSearchParams({select:'data,updated_at',user_id:`eq.${session.user.id}`});
    const rows=await cloudRequest(`/rest/v1/fandian_user_data?${query}`,{session});
    const row=rows?.[0]||null, meta=cloudMeta(), local=stateSnapshot();
    if(!row) {
      await uploadCloudState(session);
    } else {
      const remoteState={...initialState,...row.data}, remote=stateSnapshot(remoteState);
      const sameAccount=meta?.userId===session.user.id;
      const localChanged=sameAccount&&meta.snapshot!==local;
      const cloudChanged=sameAccount&&meta.updatedAt!==row.updated_at;
      if(sameAccount&&localChanged&&cloudChanged) {
        const useCloud=window.confirm('本机和云端都出现了新记录。点击“确定”使用云端内容覆盖本机；点击“取消”把本机内容上传并覆盖云端。');
        if(useCloud) { applyCloudState(remoteState); saveCloudMeta(row.updated_at,remote); cloudStatus='已载入云端记录'; }
        else await uploadCloudState(session,row.updated_at);
      } else if(sameAccount&&localChanged) {
        await uploadCloudState(session,row.updated_at);
      } else if(sameAccount&&cloudChanged) {
        applyCloudState(remoteState);saveCloudMeta(row.updated_at,remote);cloudStatus='已载入其他设备的新记录';
      } else if(sameAccount&&!cloudChanged) {
        cloudStatus='已同步到云端';
      } else if(!hasLocalRecords()||local===remote) {
        applyCloudState(remoteState); saveCloudMeta(row.updated_at,remote); cloudStatus='已载入云端记录';
      } else {
        const useCloud=window.confirm('这台设备和云端都有饮食记录。点击“确定”下载云端并覆盖本机；点击“取消”保留本机并上传到云端。');
        if(useCloud) { applyCloudState(remoteState); saveCloudMeta(row.updated_at,remote); cloudStatus='已载入云端记录'; }
        else await uploadCloudState(session,row.updated_at);
      }
    }
  } catch(error) {
    cloudStatus=error.message||'云端同步失败';
    if(manual) showToast(cloudStatus);
  } finally {
    cloudBusy=false;
    if(activeTab==='profile') render();
    else if(cloudStatus==='已载入云端记录') render();
  }
}
function cloudFormValues() {
  return {email:document.getElementById('cloudEmail')?.value.trim()||'',password:document.getElementById('cloudPassword')?.value||''};
}
async function cloudSignUp() {
  const {email,password}=cloudFormValues();
  if(!email||!email.includes('@')) return showToast('请填写有效邮箱');
  if(password.length<6) return showToast('密码至少需要 6 位');
  cloudBusy=true;cloudStatus='正在创建账号…';render();
  try {
    const redirectTo=`${location.origin}${location.pathname}`;
    const data=await cloudRequest(`/auth/v1/signup?redirect_to=${encodeURIComponent(redirectTo)}`,{method:'POST',session:null,body:{email,password}});
    if(!data.access_token) {cloudStatus='已注册，请查收邮箱完成验证后登录';showToast('注册成功，请查收邮箱验证');}
    else {
      cloudSession={...data,expiresAt:Date.now()+Number(data.expires_in||3600)*1000};saveCloudSession();
      cloudStatus='账号已创建';cloudBusy=false;await syncCloudData();
    }
  } catch(error) {cloudStatus=error.message;showToast(cloudStatus);}
  finally {cloudBusy=false;render();}
}
async function cloudSignIn() {
  const {email,password}=cloudFormValues();
  if(!email||!password) return showToast('请输入邮箱和密码');
  cloudBusy=true;cloudStatus='正在登录…';render();
  try {
    const data=await cloudRequest('/auth/v1/token?grant_type=password',{method:'POST',session:null,body:{email,password}});
    cloudSession={...data,expiresAt:Date.now()+Number(data.expires_in||3600)*1000};saveCloudSession();
    cloudStatus='登录成功';cloudBusy=false;await syncCloudData();
  } catch(error) {cloudStatus=error.message;showToast(cloudStatus);}
  finally {cloudBusy=false;render();}
}
async function cloudSignOut() {
  if(cloudSession?.access_token) cloudRequest('/auth/v1/logout',{method:'POST'}).catch(()=>{});
  cloudSession=null;saveCloudSession();localStorage.removeItem(CLOUD_META_KEY);cloudStatus='已退出云同步';render();showToast('已退出云同步，当前设备记录仍保留');
}
function allFoods() { return [...FOOD_SEED,...(state.customFoods||[])]; }
function esc(s) { return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function fmt(n,d=0) { return Number(n||0).toLocaleString('zh-CN',{maximumFractionDigits:d,minimumFractionDigits:d}); }
function foodCountUnit(food) { return food.u==='个'||food.u==='瓣'?food.u:null; }
function foodAmountGrams(food,amount) { return Number(amount)*(foodCountUnit(food)?Number(food.g):1); }
function entryAmountLabel(entry) {
  if(entry.unit==='毫升') return `${fmt(entry.grams)} 毫升`;
  if((entry.unit==='个'||entry.unit==='瓣')&&Number(entry.quantity)>0) {
    const quantity=Number(entry.quantity);
    return `${fmt(quantity,Number.isInteger(quantity)?0:1)} ${entry.unit}（约 ${fmt(entry.grams)} 克）`;
  }
  return `${fmt(entry.grams)} 克`;
}
function byDate(date=selectedDate) { return state.entries[date]||[]; }
function activitiesByDate(date=selectedDate) { return (state.activities||{})[date]||[]; }
function activityBurn(date=selectedDate) { return movement(state.steps?.[date],activitiesByDate(date),state.profile?.weight).total; }
function exerciseCalories(met,minutes,weight=state.profile?.weight) { return Math.round(Math.max(0,(Number(met)-1)*3.5*Number(weight||0)/200*Number(minutes||0))); }
function sums(items) { return items.reduce((a,x)=>({k:a.k+x.k,p:a.p+x.p,f:a.f+x.f,c:a.c+x.c}),{k:0,p:0,f:0,c:0}); }
function calcPlan(profile=state.profile) {
  if(!profile || Number(profile.age)<18) return null;
  const w=Number(profile.weight), h=Number(profile.height), age=Number(profile.age);
  const base=10*w+6.25*h-5*age+(profile.sex==='男'?5:profile.sex==='女'?-161:-78);
  const factors={low:1.2,light:1.375,moderate:1.55,high:1.725};
  const maintenance=base*(factors[profile.activity]||1.2);
  let target=maintenance, note='按当前资料估算维持热量';
  if(profile.goal==='减脂') {
    const bmi=w/((h/100)**2);
    if(bmi<18.5) note='当前 BMI 偏低，不建议自动设置减脂缺口';
    else {target=maintenance-300; note='减脂参考：比估算维持量少约 300 千卡';}
  }
  if(profile.goal==='增肌') { target=maintenance+200; note='增肌参考：比估算维持量多约 200 千卡'; }
  target=Math.max(0,target);
  const protein=Math.max(45,w*(profile.goal==='增肌'?1.6:1.3));
  const fat=target*.28/9;
  const carbs=Math.max(0,(target-protein*4-fat*9)/4);
  return {bmr:base,maintenance,target,protein,fat,carbs,note};
}
function bmiInfo(p) {
  const bmi=Number(p.weight)/((Number(p.height)/100)**2);
  let label='';
  if(Number(p.age)>=20) label=bmi<18.5?'偏低':bmi<25?'适中':bmi<30?'偏高':'较高';
  else if(Number(p.age)>=18) label='仅供参考';
  return {bmi,label};
}
function dateLabel(date) {
  const d=new Date(date+'T12:00:00');
  return new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'long'}).format(d);
}
function shortWeek(date) { return new Intl.DateTimeFormat('zh-CN',{weekday:'short'}).format(new Date(date+'T12:00:00')); }
function recentFoodIds(limit=8) {
  const entries=Object.values(state.entries||{}).flat().filter(x=>x.foodId);
  entries.sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0));
  return [...new Set([...(state.recentFoods||[]),...entries.map(x=>x.foodId)])].slice(0,limit);
}
function visibleFoods() {
  const catalog=allFoods();
  const ordered=activeCategory==='最近'?recentFoodIds().map(id=>catalog.find(f=>f.id===id)).filter(Boolean):catalog;
  return ordered.filter(f=>(activeCategory==='全部'||activeCategory==='最近'||f.cat===activeCategory)&&(!searchText||f.name.toLowerCase().includes(searchText.toLowerCase())));
}
function setTab(tab) {
  activeTab=tab;
  window.scrollTo(0,0);
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  render();
}
function render() {
  document.getElementById('avatarLetter').textContent=(state.profile?.name||'我').slice(0,1);
  const root=document.getElementById('app');
  if(activeTab==='home') root.innerHTML=renderHome();
  if(activeTab==='foods') root.innerHTML=renderFoods();
  if(activeTab==='activity') root.innerHTML=renderActivity();
  if(activeTab==='profile') root.innerHTML=renderProfile();
  if(activeTab==='diagnostics') root.innerHTML=renderDiagnostics();
  bindView();
  showUpdateState();
  if(activeTab==="home") showPhotoStrip();
}
function renderDayPicker() {
  const base=new Date(today()+'T12:00:00');
  const oldest=new Date(base);oldest.setDate(oldest.getDate()-365);
  const minDate=`${oldest.getFullYear()}-${String(oldest.getMonth()+1).padStart(2,'0')}-${String(oldest.getDate()).padStart(2,'0')}`;
  return `<section class="history-picker"><div class="history-picker-head"><strong>查看日期</strong><span>最近一年</span><input aria-label="选择记录日期" type="date" min="${minDate}" max="${today()}" value="${selectedDate}" data-date-picker></div><div class="history-row">${Array.from({length:7},(_,i)=>{
    const d=new Date(base);d.setDate(d.getDate()-(6-i));const value=d.toISOString().slice(0,10);
    return `<button class="day-button ${value===selectedDate?'active':''}" data-date="${value}"><span>${value===today()?'今天':shortWeek(value)}</span><strong>${d.getDate()}</strong></button>`;
  }).join('')}</div><p class="note history-picker-note">可选择 ${minDate} 至 ${today()} 的饮食和运动记录。</p></section>`;
}
function renderHome() {
  if(!state.profile&&!Object.values(state.entries||{}).some(items=>items?.length))return renderSetup();
  const entries=byDate(), total=sums(entries), plan=calcPlan(), burned=activityBurn(), net=total.k-burned;
  const target=plan?.target||0, pct=target?Math.min(total.k/target*100,100):0;
  const goalText=plan?`${fmt(target)} kcal`:'未设置';
  const macroTargets=plan?{p:plan.protein,f:plan.fat,c:plan.carbs}:null;
  const macroNames={p:'蛋白质',c:'碳水',f:'脂肪'};
  const macroHtml=['p','c','f'].map(key=>`<div class="macro-card"><div class="macro-head"><i class="macro-dot"></i>${macroNames[key]}</div><div class="macro-value">${fmt(total[key])}<small> / ${macroTargets?fmt(macroTargets[key]):'—'} g</small></div><div class="macro-track"><div class="macro-fill" style="width:${macroTargets?Math.min(total[key]/macroTargets[key]*100,100):0}%"></div></div></div>`).join('');
  const grouped=MEALS.map(meal=>({meal,items:entries.filter(x=>x.meal===meal)})).filter(x=>x.items.length);
  const greeting=Number(new Date().getHours())<11?'早上好':Number(new Date().getHours())<17?'下午好':'晚上好';
  const bmi=state.profile?bmiInfo(state.profile):null;
  let status=Number(state.profile?.age)<18?'未满 18 岁，暂不生成成人热量目标':'今天刚开始，慢慢记录就好';
  if(plan && total.k>target) status=`比今日参考多 ${fmt(total.k-target)} 千卡`;
  else if(plan && total.k>target*.8) status='接近今天的参考摄入量了';
  else if(entries.length) status='记录得不错，按自己的节奏来';
  return `<div class="page-heading"><div><div class="eyebrow">${greeting}，${esc(state.profile?.name||'今天也照顾好自己')}</div><h1>今天吃了什么？</h1><p>一餐一餐记，心里更有数。</p></div><div class="date-chip">${dateLabel(selectedDate).replace('星期','周')}</div></div>
    ${renderDayPicker()}
    <div class="dashboard-layout"><div class="dashboard-main">
      <section class="card hero-card"><div class="hero-top"><div><div class="hero-label">今日已摄入</div><div class="hero-calories">${fmt(total.k)}<small>千卡</small></div></div><div class="hero-budget">${plan?'参考目标':'目标'}<strong>${goalText}</strong></div></div><div class="calorie-track"><div class="calorie-fill" style="width:${pct}%"></div></div><div class="hero-foot"><span>${status}</span><span>${plan?`${fmt(Math.max(0,target-total.k))} 千卡剩余`:Number(state.profile?.age)<18?'可继续记录摄入':'完善资料后可估算'}</span></div></section>
      <div class="energy-inline"><span>运动消耗 <strong>${fmt(burned)} kcal</strong> · 净摄入 <strong>${fmt(net)} kcal</strong></span><button class="text-button" data-action="goto-activity">＋ 记运动</button></div>
      <div class="macro-grid">${macroHtml}</div>
      <div id="photoStrip" class="meal-strip"></div>
      <div class="section-heading"><h2>${selectedDate===today()?"今天":"当天"}的餐次</h2><button class="text-button" data-action="goto-foods">＋ 添加食物</button></div>
      ${grouped.length?`<div class="meal-list">${grouped.map(({meal,items})=>`<section class="card meal-group"><div class="meal-group-title"><span>${meal}</span><span>${fmt(sums(items).k)} kcal</span></div>${items.map((x,i)=>`<div class="meal-entry"><div class="entry-emoji">${foodImage(x.foodId,x.name)}</div><div class="entry-info"><strong>${esc(x.name)}</strong><small>${entryAmountLabel(x)} · ${meal}</small></div><div class="entry-kcal">${fmt(x.k)} kcal</div><button class="delete-entry" aria-label="删除${esc(x.name)}" data-delete="${esc(x.id)}">×</button></div>`).join('')}</section>`).join('')}</div>`:`<section class="card empty-card"><div class="empty-ill">🥢</div><strong>还没有记录这一餐</strong><p>吃了什么就记下来，不用追求完美。</p><div style="margin-top:13px"><button class="primary-button" data-action="goto-foods">记下第一口</button></div></section>`}
      ${plan?`<div class="recommendation"><strong>今日小结</strong>${esc(plan.note)}。这些数字只是估算参考，外食做法和份量会让实际值有所不同。</div>`:''}
    </div><aside class="dashboard-side">${!state.profile?'<button class="secondary-button" data-action="edit-profile">完善资料与目标</button>':`<div class="section-heading" style="margin-top:0"><h2>身体数据</h2><button class="text-button" data-action="edit-profile">编辑</button></div><div class="stats-grid"><div class="stat-card"><span>身高</span><strong>${fmt(state.profile?.height)}<small> cm</small></strong></div><div class="stat-card"><span>体重</span><strong>${fmt(state.profile?.weight,1)}<small> kg</small></strong></div><div class="stat-card"><span>BMI</span><strong>${fmt(bmi.bmi,1)}<small>${bmi.label?' · '+bmi.label:''}</small></strong></div></div><p class="note">BMI 是筛查参考值，不直接代表体脂或整体健康状况。${Number(state.profile?.age)<20?'未满 20 岁时需结合年龄和性别百分位解释。':''}</p>`}</aside></div>`;
}
function renderSetup() {
  return `<section class="card setup-card"><div class="intro-art"><div class="intro-bowl">🥗</div></div><div class="eyebrow">欢迎来到饭点</div><h2>先认识一下你的日常</h2><p>填好身体数据和想达成的目标，我会帮你估算 BMI 与每日摄入参考。后面想改也很方便。</p>${profileFormFields()}<div class="form-actions"><button class="primary-button wide-button" data-action="save-profile">开始记录</button></div><p class="note">BMI 和热量目标属于估算参考，不能替代专业诊断或营养建议。</p></section>`;
}
function profileFormFields() {
  const p=state.profile||{};
  return `<div class="form-grid"><div class="field"><label for="pName">怎么称呼你</label><input id="pName" maxlength="20" placeholder="例如 小林" value="${esc(p.name||'')}"></div><div class="field"><label for="pSex">生理性别（用于估算）</label><select id="pSex"><option ${p.sex==='女'?'selected':''}>女</option><option ${p.sex==='男'?'selected':''}>男</option><option value="其他" ${p.sex==='其他'?'selected':''}>其他 / 不指定</option></select></div><div class="field"><label for="pAge">年龄</label><input id="pAge" type="number" min="10" max="100" inputmode="numeric" placeholder="岁" value="${esc(p.age||'')}"></div><div class="field"><label for="pHeight">身高（厘米）</label><input id="pHeight" type="number" min="100" max="230" step="0.1" inputmode="decimal" placeholder="cm" value="${esc(p.height||'')}"></div><div class="field"><label for="pWeight">体重（公斤）</label><input id="pWeight" type="number" min="25" max="300" step="0.1" inputmode="decimal" placeholder="kg" value="${esc(p.weight||'')}"></div><div class="field"><label for="pActivity">平时活动量</label><select id="pActivity"><option value="low" ${p.activity==='low'?'selected':''}>久坐为主</option><option value="light" ${p.activity==='light'?'selected':''}>轻活动 / 每周运动 1–3 次</option><option value="moderate" ${p.activity==='moderate'?'selected':''}>中等活动 / 每周 3–5 次</option><option value="high" ${p.activity==='high'?'selected':''}>高活动 / 大多数天运动</option></select></div><div class="field full"><label>目前更想达成</label><div class="segmented">${['减脂','增肌','保持不变'].map(g=>`<button type="button" class="segment ${((p.goal||'保持不变')===g)?'selected':''}" data-goal="${g}">${g}</button>`).join('')}</div></div></div>`;
}
function renderFoods() {
  const foods=visibleFoods();
  return `<div class="page-heading"><div><div class="eyebrow">吃了就记</div><h1>食物清单</h1><p>记录到 ${selectedDate===today()?"今天":selectedDate}</p></div><button class="secondary-button" data-action="add-custom">＋ 自定义</button></div>
    ${photoActions()}
    <div class="search-wrap"><span class="search-icon">⌕</span><input id="foodSearch" type="search" placeholder="搜米饭、奶茶、酸奶…" value="${esc(searchText)}" autocomplete="off"><button class="search-clear" data-action="clear-search" style="${searchText?'':'display:none'}">×</button></div>
    <div class="category-row">${CATEGORIES.map(c=>`<button class="category-chip ${activeCategory===c?'active':''}" data-category="${c}">${c}</button>`).join('')}</div>
    <div class="food-list">${renderFoodCards(foods)}</div>`;
}
function renderFoodCards(foods) {
  if(foods.length) return foods.map(f=>{const unit=foodCountUnit(f);return `<article class="food-card"><div class="food-emoji">${foodImage(f.id,f.name,f.cat)}</div><div class="food-copy"><strong>${esc(f.name)}</strong><small>${esc(f.cat)} · ${unit?`1 ${unit}约 ${fmt(f.g)} 克可食部`:`常见份量 ${fmt(f.g)} 克`}</small></div><div class="food-energy"><span>${fmt(f.k*f.g/100)}<small>kcal / ${unit||'份'}</small></span><button class="add-food" aria-label="记录${esc(f.name)}" data-food="${esc(f.id)}">＋</button></div></article>`;}).join('');
  if(activeCategory==='最近'&&!searchText) return `<section class="card empty-card"><div class="empty-ill">↻</div><strong>最近选过的食物会放在这里</strong><p>记录食物后，会按最近使用顺序保留 8 种。</p></section>`;
  return `<section class="card empty-card"><div class="empty-ill">🔎</div><strong>没有找到这个食物</strong><p>试试换个关键词，或录入包装上的营养信息。</p><div style="margin-top:12px"><button class="secondary-button" data-action="add-custom">添加自定义食物</button></div></section>`;
}
function renderActivity() {
  if(!state.profile)return `<div class="page-heading"><div><h1>运动消耗</h1><p>填写体重后即可把步数和运动时间换算成千卡。</p></div></div><section class="card"><button class="primary-button wide-button" data-action="edit-profile">填写身体资料</button></section>`;
  const intake=sums(byDate()).k, burned=activityBurn(), net=intake-burned, plan=calcPlan(), activities=activitiesByDate();
  const stepRecord=state.steps?.[selectedDate], nativeAvailable=Boolean(window.FandianNativeBridge?.isNative);
  const reminderDefault=`${selectedDate}T18:00`;
  return `<div class="page-heading"><div><div class="eyebrow">每日活动记录</div><h1>运动消耗</h1><p>记下运动时间，查看摄入、消耗和净摄入。</p></div><div class="date-chip">${dateLabel(selectedDate).replace('星期','周')}</div></div>
    ${renderDayPicker()}
    <section class="energy-grid"><div class="energy-stat"><span>食物摄入</span><strong>${fmt(intake)}<small> kcal</small></strong></div><div class="energy-stat"><span>运动消耗</span><strong>${fmt(burned)}<small> kcal</small></strong></div><div class="energy-stat"><span>净摄入</span><strong>${fmt(net)}<small> kcal</small></strong></div></section>
    ${plan?`<p class="energy-target">每日摄入目标 ${fmt(plan.target)} kcal · 按饮食记录还剩 ${fmt(Math.max(0,plan.target-intake))} kcal</p>`:''}
    ${stepPanel(stepRecord,nativeAvailable)}
    <section class="card exercise-form-card"><div class="section-heading" style="margin-top:0"><h2>记一项运动</h2></div>
      <div class="form-grid"><div class="field"><label for="activityType">运动类型</label><select id="activityType">${ACTIVITY_TYPES.map(x=>`<option value="${x.id}">${x.name}</option>`).join('')}</select></div><div class="field"><label for="activityMinutes">时长（分钟）</label><input id="activityMinutes" type="number" min="1" max="600" step="1" inputmode="numeric" value="30"></div><div class="field full" id="manualExerciseField" style="display:none"><label for="activityManualKcal">运动消耗（千卡）</label><input id="activityManualKcal" type="number" min="1" max="5000" inputmode="numeric" placeholder="填写手表或运动器材记录"></div></div>
      <div class="exercise-preview" id="exercisePreview"></div><button class="primary-button wide-button" data-action="add-exercise">保存运动</button>
    </section>
    <section class="card calendar-sync-card"><div class="section-heading" style="margin:0 0 11px"><h2>添加手机日历提醒</h2></div><div class="field"><label for="calendarReminderAt">提醒时间</label><input id="calendarReminderAt" type="datetime-local" value="${reminderDefault}"></div><button class="secondary-button wide-button" style="margin-top:11px" data-action="add-calendar-reminder">＋ 添加提醒</button><p class="note">只添加你确认的「记录饮食和运动」提醒，不读取手机里已有的日程。</p></section>
    <div class="section-heading"><h2>当天运动记录</h2><span class="note">${activities.length} 项</span></div>
    ${activities.length?`<section class="card exercise-list">${activities.map(x=>`<div class="exercise-entry"><div class="exercise-symbol">↗</div><div class="entry-info"><strong>${esc(x.name)}</strong><small>${fmt(x.minutes)} 分钟${x.met?` · ${fmt(x.met,1)} MET`:''}</small></div><div class="entry-kcal">${fmt(x.kcal)} kcal</div><button class="delete-entry" aria-label="删除${esc(x.name)}" data-delete-exercise="${esc(x.id)}">×</button></div>`).join('')}</section>`:`<section class="card empty-card"><div class="empty-ill">🏃</div><strong>还没有手动添加的运动</strong><p>有活动就记下来，消耗热量会计入当天汇总。</p></section>`}
    <p class="note" style="margin-top:12px">运动消耗根据体重、运动类型和时长计算；“其他运动”可直接填写设备显示的热量。</p>`;
}
function calendarEscape(value) {
  return String(value).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
}
function calendarUtcDate(value) {
  return value.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
}
async function addCalendarReminder() {
  const value=document.getElementById('calendarReminderAt')?.value;
  const startDate=new Date(value||'');
  if(!value||Number.isNaN(startDate.getTime())) return showToast('请先选择有效的提醒时间');
  const endDate=new Date(startDate.getTime()+30*60*1000), title='饭点 · 记录饮食和运动';
  const nativeBridge=window.FandianNativeBridge;
  try {
    if(nativeBridge?.isNative) {
      await nativeBridge.createCalendarReminder({title,startDate:startDate.getTime(),endDate:endDate.getTime()});
      showToast('已打开系统日历，请确认保存提醒');
      return;
    }
    const ics=[
      'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Fandian//Meal Log//ZH-CN','CALSCALE:GREGORIAN','BEGIN:VEVENT',
      `UID:fandian-${selectedDate}-${Math.round(startDate.getTime()/1000)}@silencer3zz.github.io`,
      `DTSTAMP:${calendarUtcDate(new Date())}`,`DTSTART:${calendarUtcDate(startDate)}`,`DTEND:${calendarUtcDate(endDate)}`,
      `SUMMARY:${calendarEscape(title)}`,`DESCRIPTION:${calendarEscape('打开饭点记录当天的饮食和运动。')}`,
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:饭点提醒','TRIGGER:-PT10M','END:VALARM','END:VEVENT','END:VCALENDAR'
    ].join('\r\n');
    const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'}), url=URL.createObjectURL(blob);
    const link=document.createElement('a');link.href=url;link.download=`饭点提醒-${selectedDate}.ics`;document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    showToast('日历提醒已导出；打开文件后添加到手机日历');
  } catch(error) {
    showToast(error?.message||'添加日历提醒失败');
  }
}
function updateExercisePreview() {
  const select=document.getElementById('activityType'), minutesInput=document.getElementById('activityMinutes'), preview=document.getElementById('exercisePreview');
  if(!select||!minutesInput||!preview) return;
  const type=ACTIVITY_TYPES.find(x=>x.id===select.value)||ACTIVITY_TYPES[0], minutes=Math.max(0,Number(minutesInput.value||0)), manual=document.getElementById('activityManualKcal'), manualField=document.getElementById('manualExerciseField');
  if(manualField) manualField.style.display=type.id==='other'?'grid':'none';
  const kcal=type.id==='other'?Number(manual?.value||0):exerciseCalories(type.met,minutes);
  preview.innerHTML=`<span>本次消耗</span><strong>${fmt(kcal)} kcal</strong>${type.id==='other'?'':`<small>${fmt(state.profile?.weight,1)} kg × ${fmt(minutes)} 分钟</small>`}`;
}
function addExerciseFromForm() {
  const type=ACTIVITY_TYPES.find(x=>x.id===document.getElementById('activityType')?.value), minutes=Number(document.getElementById('activityMinutes')?.value||0);
  if(!type||!minutes||minutes<1||minutes>600) return showToast('请输入 1–600 分钟的运动时长');
  const manual=Number(document.getElementById('activityManualKcal')?.value||0), kcal=type.id==='other'?manual:exerciseCalories(type.met,minutes);
  if(!kcal||kcal<1||kcal>5000) return showToast(type.id==='other'?'请填写运动消耗热量':'请完善体重资料后再记录运动');
  const entry={id:recordId(),type:type.id,name:type.name,minutes,kcal,met:type.met||0,weight:Number(state.profile.weight),createdAt:new Date().toISOString()};
  state.activities=state.activities||{};state.activities[selectedDate]=[...(state.activities[selectedDate]||[]),entry];save();render();showToast(`已记录 ${type.name} · ${fmt(kcal)} kcal`);
}
function renderCloudSyncCard() {
  const signedIn=Boolean(cloudSession?.user?.id);
  return `<section class="card cloud-card"><div class="section-heading cloud-heading" style="margin-top:0"><div><div class="eyebrow">换设备继续记录</div><h2>账号云同步</h2></div><span class="cloud-status">${esc(cloudStatus)}</span></div>
    ${signedIn?`<div class="cloud-account"><span>当前账号</span><strong>${esc(accountEmail())}</strong></div><div class="cloud-actions"><button class="secondary-button" data-action="cloud-sync" ${cloudBusy?'disabled':''}>↻ 立即同步</button><button class="text-button" data-action="cloud-logout">退出账号</button></div>`:`<p class="cloud-description">用同一个邮箱账号登录 iPhone 和安卓，饮食、运动与身体资料就能在两台设备间同步。</p><div class="cloud-form"><div class="field"><label for="cloudEmail">邮箱</label><input id="cloudEmail" type="email" autocomplete="email" placeholder="name@example.com"></div><div class="field"><label for="cloudPassword">密码</label><input id="cloudPassword" type="password" autocomplete="current-password" minlength="6" placeholder="至少 6 位"></div></div><div class="cloud-actions"><button class="primary-button" data-action="cloud-login" ${cloudBusy?'disabled':''}>登录</button><button class="secondary-button" data-action="cloud-signup" ${cloudBusy?'disabled':''}>注册并同步</button></div>`}
    <p class="note cloud-note">未登录时数据只保存在本机；登录后，资料和饮食、运动记录会同步到你的 Supabase 项目（东京区域）。退出账号不会删除本机记录。</p></section>`;
}
// Diagnostics only records a short allowlisted trace while the user enables it.
let diagnosticEnabled=false;
let diagnosticEvents=[];
function diagnosticLog(value){
  if(!diagnosticEnabled)return;
  diagnosticEvents.push(value);
  if(diagnosticEvents.length>100)diagnosticEvents.shift();
}
function diagnosticTarget(element){
  const b=element?.closest?.('button');
  if(!b)return null;
  if(b.hasAttribute('data-photo-tool'))return b.dataset.action==='photo'?'拍照记餐':'照片回顾';
  if(b.hasAttribute('data-food'))return '食物加号';
  if(b.hasAttribute('data-category'))return '食物分类';
  if(b.hasAttribute('data-tab'))return '底部导航';
  if(b.hasAttribute('data-close-button')||b.classList.contains('modal-close'))return '关闭弹窗';
  if(b.hasAttribute('data-add-entry'))return '保存食物';
  return null;
}
for(const name of ['pointerdown','pointerup','click']){
  document.addEventListener(name,e=>{
    const target=diagnosticTarget(e.target);
    if(!target||!diagnosticEnabled)return;
    diagnosticLog(target+' '+name);
    if(name==='click'&&['拍照记餐','照片回顾','食物加号'].includes(target)){
      setTimeout(()=>{
        const el=document.querySelector('#modalRoot .modal');
        if(!el)return diagnosticLog(target+' 弹窗未创建');
        const box=el.getBoundingClientRect(),style=getComputedStyle(el);
        const hit=document.elementFromPoint(Math.max(0,Math.min(innerWidth-1,box.left+box.width/2)),Math.max(0,Math.min(innerHeight-1,box.top+Math.min(30,box.height/2))));
        diagnosticLog(target+' 弹窗已创建 '+(box.width>0&&box.height>0&&style.display!=='none'&&style.visibility!=='hidden'?'有尺寸':'不可见')+
          (hit&&(hit===el||el.contains(hit))?' 可触达':' 可能被遮挡'));
      },350);
    }
  },true);
}
window.addEventListener('error',e=>{
  if(!diagnosticEnabled)return;
  const file=String(e.filename||'').split('/').pop().split('?')[0];
  diagnosticLog('程序错误 '+(['app.js','meals.js','native-bridge.bundle.js'].includes(file)?file:'其他文件')+':'+(Number(e.lineno)||0));
});
window.addEventListener('unhandledrejection',()=>diagnosticLog('异步操作失败'));
function diagnosticReport(){
  const ua=navigator.userAgent;
  const android=ua.match(/Android [0-9.]+/)?.[0]||'非安卓';
  const engine=ua.match(/(?:Chrome|Chromium)\/([0-9.]+)/)?.[1]||'未知';
  const build=typeof webVersion==='number'&&webVersion?String(webVersion):'内置或网页';
  return ['饭点操作自检','安卓版本 '+android,'WebView '+engine,'网页版本 '+build,
    '屏幕 '+innerWidth+'×'+innerHeight,'诊断记录 '+(diagnosticEnabled?'进行中':'已停止'),
    ...diagnosticEvents].join('\n');
}
function renderDiagnostics(){
  return `<div class="page-heading"><div><h1>操作自检</h1><p>帮助排查按钮没有反应的问题</p></div></div>
    <section class="card"><p class="note">开启后，返回问题页面点击无反应的按钮，再回到这里复制结果发给我。只记录按钮事件、弹窗状态及错误位置，不记录食物名称、账号、身体数据或照片。退出应用后记录消失。</p>
    <div class="meal-tools"><button class="primary-button" data-action="diagnostics-start">${diagnosticEnabled?'重新开始':'开始自检'}</button>
    <button class="secondary-button" data-action="diagnostics-stop">停止记录</button></div>
    <label for="diagnosticReport">自检结果</label><textarea id="diagnosticReport" readonly rows="12" style="width:100%;margin:10px 0;padding:10px;font-size:13px;border:1px solid #ccd8cd;border-radius:10px">${esc(diagnosticReport())}</textarea>
    <div class="meal-tools"><button class="primary-button" data-action="diagnostics-copy">复制结果</button><button class="secondary-button" data-action="diagnostics-return">返回我的</button></div>
    <p id="diagnosticNotice" class="note" role="status"></p></section>`;
}
function startDiagnostic(){
  diagnosticEvents=[];diagnosticEnabled=true;diagnosticLog('已开始');
  render();showToast('自检已开启，请去点击有问题的按钮');
}
function stopDiagnostic(){diagnosticLog('已停止');diagnosticEnabled=false;render();}
async function copyDiagnostic(){
  const field=document.getElementById('diagnosticReport');
  field.value=diagnosticReport();
  try{
    if(!navigator.clipboard?.writeText)throw Error();
    await navigator.clipboard.writeText(field.value);
    document.getElementById('diagnosticNotice').textContent='已复制，可以粘贴发送。';
  }catch{
    field.focus();field.select();
    document.getElementById('diagnosticNotice').textContent='请长按选中的内容并复制。';
  }
}
function renderProfile() {
  if(!state.profile) return `<div class="page-heading"><div><div class="eyebrow">资料与偏好</div><h1>我的记录</h1><p>登录已有账号可以恢复其他设备上的记录。</p></div></div><button class="setting-row" data-action="diagnostics"><span>操作自检</span><span>›</span></button>${window.FandianNativeBridge?.updates?'<button class="setting-row" data-action="check-web"><span>检查网页更新</span><small></small></button>':''}${renderCloudSyncCard()}${renderSetup()}`;
  const p=state.profile, bmi=bmiInfo(p), plan=calcPlan();
  const goalLabels={减脂:'温和减脂',增肌:'增肌参考',保持不变:'维持现状'};
  return `<div class="page-heading"><div><div class="eyebrow">资料与偏好</div><h1>我的记录</h1><p>可保存在本机，也可登录账号同步到其他设备。</p></div></div>
    <section class="profile-banner"><div class="profile-avatar">${esc((p.name||'我').slice(0,1))}</div><div><h2>${esc(p.name||'饭友')}</h2><p>${fmt(p.age)} 岁 · ${esc(goalLabels[p.goal]||p.goal)}</p></div></section>
    ${renderCloudSyncCard()}
    <section class="card body-data-actions"><div><strong>清除身体数据</strong><p class="note">清除个人身体资料和体重记录，不影响饮食、运动或步数。</p></div><button class="secondary-button" data-action="clear-body-data">清除</button></section>
    <div class="stats-grid"><div class="stat-card"><span>身高</span><strong>${fmt(p.height)}<small> cm</small></strong></div><div class="stat-card"><span>体重</span><strong>${fmt(p.weight,1)}<small> kg</small></strong></div><div class="stat-card"><span>BMI</span><strong>${fmt(bmi.bmi,1)}<small>${bmi.label?' · '+bmi.label:''}</small></strong></div></div>
    ${plan?`<div class="card" style="margin-top:11px"><div class="section-heading" style="margin:0 0 12px"><h2>每日摄入参考</h2></div><div class="macro-value">${fmt(plan.target)} <small>千卡 / 天</small></div><p class="note">估算维持量约 ${fmt(plan.maintenance)} 千卡。${esc(plan.note)}。</p></div>`:`<div class="warning-box" style="margin-top:11px">未满 18 岁不自动生成成人热量目标。可以继续记录饮食；如需体重管理计划，请和监护人及专业人员一起制定。</div>`}
    <div class="section-heading"><h2>数据与设置</h2></div><div class="settings-list"><button class="setting-row" data-action="diagnostics"><span>操作自检</span><span>›</span></button><button class="setting-row" data-action="edit-profile"><span>修改身体数据与目标</span><span>›</span></button><button class="setting-row" data-action="add-custom"><span>添加自己的食物</span><span>›</span></button><button class="setting-row" data-action="export"><span>导出数据备份</span><span>↓</span></button><button class="setting-row" data-action="import"><span>导入数据备份</span><span>↑</span></button>${window.FandianNativeBridge?.updates?'<button class="setting-row" data-action="check-web"><span>检查网页更新</span><small></small></button>':''}</div>
    <div class="recommendation"><strong>使用小提示</strong>BMI 只是筛查指标，不能单独判断健康。食物热量受品牌、份量和做法影响，记录适合用来观察趋势，不必因为某一餐超过参考值而焦虑。</div>
    <p class="note" style="margin-top:15px">饮食、运动与步数保存在本机；登录账号后会同步到 Supabase。<a href="privacy.html" target="_blank" rel="noopener">查看隐私说明</a></p>`;
}
function bindView() {
  const search=document.getElementById('foodSearch');
  if(search) search.addEventListener('input',e=>{
    searchText=e.target.value;
    const foods=visibleFoods();
    document.querySelector('.food-list').innerHTML=renderFoodCards(foods);
    document.querySelector('.search-clear').style.display=searchText?'':'none';
  });
  document.querySelector('[data-date-picker]')?.addEventListener('change',event=>{if(event.target.value){selectedDate=event.target.value;render();}});
  document.getElementById('activityType')?.addEventListener('change',updateExercisePreview);
  document.getElementById('activityMinutes')?.addEventListener('input',updateExercisePreview);
  document.getElementById('activityManualKcal')?.addEventListener('input',updateExercisePreview);
  if(document.getElementById('activityType')) updateExercisePreview();
}
document.getElementById('app').addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled||b.hasAttribute('data-photo-tool'))return;
  if(b.hasAttribute('data-date')){selectedDate=b.dataset.date;render();}
  else if(b.hasAttribute('data-category')){activeCategory=b.dataset.category;render();}
  else if(b.hasAttribute('data-food'))openFoodModal(b.dataset.food);
  else if(b.hasAttribute('data-delete')){
    state.entries[selectedDate]=(state.entries[selectedDate]||[]).filter(x=>x.id!==b.dataset.delete);
    save();render();showToast('已删除这条记录');
  }else if(b.hasAttribute('data-delete-exercise')){
    state.activities[selectedDate]=(state.activities[selectedDate]||[]).filter(x=>x.id!==b.dataset.deleteExercise);
    save();render();showToast('已删除运动记录');
  }else if(b.hasAttribute('data-goal')){
    document.getElementById('app').querySelectorAll('[data-goal]').forEach(x=>x.classList.remove('selected'));
    b.classList.add('selected');
  }else if(b.hasAttribute('data-action'))handleAction(b.dataset.action);
});
function handleAction(action) {
  if(action==='diagnostics') {activeTab='diagnostics';render();window.scrollTo(0,0);}
  if(action==='diagnostics-start') startDiagnostic();
  if(action==='diagnostics-copy') copyDiagnostic();
  if(action==='diagnostics-stop') stopDiagnostic();
  if(action==='diagnostics-return') setTab('profile');
  if(action==='goto-foods') setTab('foods');
  if(action==='goto-activity') setTab('activity');
  if(action==='add-exercise') addExerciseFromForm();
  if(action==='step-edit') editSteps();
  if(action==='check-web') checkWeb(true);
  if(action==='sync-steps') syncPhoneSteps();
  if(action==='add-calendar-reminder') addCalendarReminder();
  if(action==='edit-profile') openProfileModal();
  if(action==='save-profile') saveProfileFromForm();
  if(action==='add-custom') openCustomFoodModal();
  if(action==='clear-search') {searchText='';render();document.getElementById('foodSearch')?.focus();}
  if(action==='export') exportData();
  if(action==='import') document.getElementById('importFile').click();
  if(action==='clear-body-data') clearBodyData();
  if(action==='cloud-signup') cloudSignUp();
  if(action==='cloud-login') cloudSignIn();
  if(action==='cloud-logout') cloudSignOut();
  if(action==='cloud-sync') syncCloudData({manual:true});
}
function clearBodyData() {
  if(!window.confirm('确定清除性别、年龄、身高、体重、目标和体重记录吗？此操作会同步删除云端对应数据，且无法撤销。饮食、运动、步数记录和自定义食物会保留。')) return;
  state.profile=null;
  state.weights=[];
  localStorage.removeItem("fd-sensor");
  save();
  render();
  showToast(cloudSession?'记录已清除，正在同步云端':'记录已从本机清除');
}
async function openBodyClearLink() {
  const confirmed=window.confirm('此链接会清除本机的性别、年龄、身高、体重、目标和体重记录。登录云同步时也会清除云端对应数据。饮食、运动和步数记录会保留。继续吗？');
  if(!confirmed) return;
  if(cloudSession) await syncCloudData({manual:true});
  state.profile=null;
  state.weights=[];
  save();
  activeTab='home';
  setTab('home');
  if(cloudSession) await syncCloudData({manual:true});
  showToast(cloudSession?'身体数据已清除并同步':'身体数据已清除');
}
function readProfileForm() {
  const form=document.querySelector('#modalRoot .modal')||document.getElementById('app');
  const goal=form.querySelector('[data-goal].selected')?.dataset.goal||state.profile?.goal||'保持不变';
  return {name:form.querySelector('#pName').value.trim(),sex:form.querySelector('#pSex').value,age:Number(form.querySelector('#pAge').value),height:Number(form.querySelector('#pHeight').value),weight:Number(form.querySelector('#pWeight').value),activity:form.querySelector('#pActivity').value,goal};
}
function validateProfile(p) {
  if(!p.age||p.age<10||p.age>100) return '年龄请填写 10–100 岁';
  if(!p.height||p.height<100||p.height>230) return '身高请填写 100–230 厘米';
  if(!p.weight||p.weight<25||p.weight>300) return '体重请填写 25–300 公斤';
  return '';
}
function saveProfileFromForm() {
  const p=readProfileForm(),err=validateProfile(p);
  if(err) return showToast(err);
  state.profile=p;state.weights=state.weights||[];state.weights.push({date:today(),weight:p.weight});save();
  closeModal();render();showToast('资料已保存');
}
function openProfileModal() {
  document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop" data-close><section class="modal" role="dialog" aria-modal="true" aria-label="修改个人资料"><div class="modal-head"><div><div class="eyebrow">你的身体数据</div><h2>更新资料</h2></div><button class="modal-close" data-close-button>×</button></div>${profileFormFields()}<div class="form-actions"><button class="primary-button wide-button" data-save-profile>保存资料</button></div></section></div>`;
  document.querySelector('[data-save-profile]').addEventListener('click',saveProfileFromForm);
  document.querySelector('[data-close-button]').addEventListener('click',closeModal);
  document.querySelector('.modal-backdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
  const form=document.querySelector('#modalRoot .modal');
  form.querySelectorAll('[data-goal]').forEach(b=>b.addEventListener('click',()=>{form.querySelectorAll('[data-goal]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');}));
}
function openFoodModal(foodId) {
  const food=allFoods().find(f=>f.id===foodId);if(!food)return;
  const unit=foodCountUnit(food), defaultAmount=unit?1:food.g;
  const minAmount=unit==='个'?0.5:1, maxAmount=unit?500:5000;
  const hour=new Date().getHours(), suggestedMeal=hour<10?'早餐':hour<15?'午餐':hour<18?'加餐':'晚餐';
  document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop" data-close><section class="modal" role="dialog" aria-modal="true" aria-label="记录${esc(food.name)}"><div class="modal-head"><div><div class="eyebrow">记录到 ${dateLabel(selectedDate).replace('星期','周')}</div></div><button class="modal-close" data-close-button>×</button></div>
    <div class="food-modal-title"><div class="food-emoji">${foodImage(food.id,food.name,food.cat)}</div><div><h2>${esc(food.name)}</h2><p>${unit?`1 ${unit}约 ${fmt(food.g)} 克可食部 · ${fmt(food.k*food.g/100)} 千卡`:`参考：每 100 克 ${fmt(food.k)} 千卡`}</p></div></div>
    <div class="form-grid"><div class="field"><label for="foodAmount">吃了多少（${unit||'克'}）</label><input id="foodAmount" type="number" min="${minAmount}" max="${maxAmount}" step="${unit==='个'?'.5':'1'}" inputmode="${unit==='瓣'?'numeric':'decimal'}" value="${defaultAmount}"></div><div class="field"><label for="foodMeal">餐次</label><select id="foodMeal">${MEALS.map(m=>`<option ${m===suggestedMeal?'selected':''}>${m}</option>`).join('')}</select></div></div>
    <div class="nutrition-preview"><div><small>热量</small><strong id="previewK">— kcal</strong></div><div><small>蛋白质</small><strong id="previewP">— g</strong></div><div><small>碳水</small><strong id="previewC">— g</strong></div><div><small>脂肪</small><strong id="previewF">— g</strong></div></div>
    <button class="primary-button wide-button" data-add-entry>加入今日记录</button><p class="note" style="margin-bottom:0">${unit?`按标准大小换算，每${unit}约 ${fmt(food.g)} 克可食部。`:'可按包装标签或称重结果调整克数，数值会按份量换算。'}</p></section></div>`;
  const update=()=>{const ratio=foodAmountGrams(food,document.getElementById('foodAmount').value||0)/100;document.getElementById('previewK').textContent=`${fmt(food.k*ratio)} kcal`;document.getElementById('previewP').textContent=`${fmt(food.p*ratio,1)} g`;document.getElementById('previewC').textContent=`${fmt(food.c*ratio,1)} g`;document.getElementById('previewF').textContent=`${fmt(food.f*ratio,1)} g`;};
  update();document.getElementById('foodAmount').addEventListener('input',update);
  document.querySelector('[data-add-entry]').addEventListener('click',()=>{
    const amount=Number(document.getElementById('foodAmount').value);
    if(!Number.isFinite(amount)||amount<minAmount||amount>maxAmount||(unit==='瓣'&&!Number.isInteger(amount))||(unit==='个'&&!Number.isInteger(amount*2))) return showToast(unit==='瓣'?'请输入完整的瓣数':unit==='个'?'请输入整数或半个':'请填写有效份量');
    const grams=foodAmountGrams(food,amount);
    const entry=mealEntry(food,grams,document.getElementById('foodMeal').value);
    const before=state;state={...state,entries:{...state.entries,[selectedDate]:[...byDate(),entry]}};
    state.recentFoods=[food.id,...(state.recentFoods||[]).filter(id=>id!==food.id)].slice(0,8);
    try{save();}catch{state=before;return showToast('未保存，请检查设备存储空间');}closeModal();setTab('home');showToast(`已记下 ${food.name}`);
  });
  document.querySelector('[data-close-button]').addEventListener('click',closeModal);
  document.querySelector('.modal-backdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
}
function openCustomFoodModal() {
  document.getElementById('modalRoot').innerHTML=`<div class="modal-backdrop" data-close><section class="modal" role="dialog" aria-modal="true" aria-label="添加自定义食物"><div class="modal-head"><div><div class="eyebrow">按包装或常吃做法录入</div><h2>添加自定义食物</h2></div><button class="modal-close" data-close-button>×</button></div>
    <div class="form-grid"><div class="field full"><label for="cfName">食物名称</label><input id="cfName" maxlength="40" placeholder="例如：某品牌草莓酸奶"></div><div class="field"><label for="cfCat">分类</label><select id="cfCat">${CATEGORIES.filter(c=>c!=='全部'&&c!=='最近').map(c=>`<option>${c}</option>`).join('')}</select></div><div class="field"><label for="cfPortion">常见份量（克）</label><input id="cfPortion" type="number" min="1" value="100"></div><div class="field"><label for="cfK">热量 / 100 克</label><input id="cfK" type="number" min="0" max="1000" step=".1" inputmode="decimal" placeholder="千卡"></div><div class="field"><label for="cfP">蛋白质 / 100 克</label><input id="cfP" type="number" min="0" step=".1" inputmode="decimal" value="0"></div><div class="field"><label for="cfC">碳水 / 100 克</label><input id="cfC" type="number" min="0" step=".1" inputmode="decimal" value="0"></div><div class="field"><label for="cfF">脂肪 / 100 克</label><input id="cfF" type="number" min="0" step=".1" inputmode="decimal" value="0"></div></div>
    <div class="form-actions"><button class="primary-button wide-button" data-save-food>保存食物</button></div><p class="note">如果营养标签按一瓶/一份标示，先按净含量换算到每 100 克，记录会更准确。</p></section></div>`;
  document.querySelector('[data-save-food]').addEventListener('click',()=>{
    const name=document.getElementById('cfName').value.trim(),k=Number(document.getElementById('cfK').value),g=Number(document.getElementById('cfPortion').value);
    if(!name||!Number.isFinite(k)||!g||g<=0)return showToast('请填写名称、热量和常见份量');
    const f={id:'custom-'+recordId(),name,cat:document.getElementById('cfCat').value,k,p:Number(document.getElementById('cfP').value||0),c:Number(document.getElementById('cfC').value||0),f:Number(document.getElementById('cfF').value||0),g,e:'🍽️'};
    state.customFoods.push(f);save();closeModal();activeCategory='全部';searchText='';render();showToast('自定义食物已添加');
  });
  document.querySelector('[data-close-button]').addEventListener('click',closeModal);
  document.querySelector('.modal-backdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
}
function closeModal() { document.getElementById('modalRoot').innerHTML=''; }
function showToast(message) { const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2300); }
function exportData() {
  const blob=new Blob([JSON.stringify({app:'饭点',version:1,exportedAt:new Date().toISOString(),...state},null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`饭点备份-${today()}.json`;a.click();URL.revokeObjectURL(a.href);showToast('备份文件已导出');
}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
document.getElementById('profileShortcut').addEventListener('click',()=>setTab('profile'));
const importInput=document.createElement('input');importInput.type='file';importInput.id='importFile';importInput.accept='application/json,.json';importInput.hidden=true;document.body.append(importInput);
importInput.addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try {const data=JSON.parse(await file.text());if(!data||typeof data!=='object'||!('entries'in data))throw new Error('格式不正确');state={...initialState,...data};save();render();showToast('备份已导入');}
  catch {showToast('无法读取这个备份文件');}
  importInput.value='';
});
bindPhotoTools(document.getElementById('app'));
render();
const bodyClearLink=new URLSearchParams(location.search).get('reset')==='body';
if(bodyClearLink) {
  history.replaceState(null,'',location.pathname+location.hash);
  openBodyClearLink();
} else if(cloudSession) { cloudStatus='正在连接云端…'; syncCloudData(); }
window.addEventListener('online',()=>{if(cloudSession)syncCloudData();});
window.addEventListener('focus',()=>{if(cloudSession)syncCloudData();});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&cloudSession)syncCloudData();});
startUpdates();
startPhotoRetention();
if(!window.FandianNativeBridge?.isNative && 'serviceWorker' in navigator && location.protocol!=='file:') window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
let fandianLastBack=0;
window.fandianHandleBack=function(){
  if(document.querySelector('#modalRoot .modal')){closeModal();setTab('home');fandianLastBack=Date.now();showToast('已返回首页，再按一次返回键退出');return false;}
  if(activeTab!=='home'){setTab('home');fandianLastBack=Date.now();showToast('已返回首页，再按一次返回键退出');return false;}
  if(Date.now()-fandianLastBack<2500){fandianLastBack=0;return true;}
  fandianLastBack=Date.now();showToast('再按一次返回键退出');return false;
};
