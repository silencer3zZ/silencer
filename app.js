var _b;
function recordId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  return Array.from(bytes, (b, i) => ([4, 6, 8, 10].includes(i) ? "-" : "") + b.toString(16).padStart(2, "0")).join("");
}
const FOOD_SEED = [
  // 营养数值按每 100 克保存，目录份量用于换算每份热量。
  { id: "rice", name: "\u7C73\u996D\uFF08\u719F\uFF09", cat: "\u4E3B\u98DF", k: 116, p: 2.6, f: 0.3, c: 25.9, g: 150, e: "\u{1F35A}" },
  { id: "porridge", name: "\u767D\u7CA5", cat: "\u4E3B\u98DF", k: 46, p: 1.1, f: 0.2, c: 9.8, g: 250, e: "\u{1F963}" },
  { id: "millet", name: "\u5C0F\u7C73\u7CA5", cat: "\u4E3B\u98DF", k: 46, p: 1.4, f: 0.7, c: 8.4, g: 250, e: "\u{1F963}" },
  { id: "noodle", name: "\u6E05\u6C64\u9762\uFF08\u719F\uFF09", cat: "\u4E3B\u98DF", k: 110, p: 3.5, f: 1.2, c: 21, g: 250, e: "\u{1F35C}" },
  { id: "friedrice", name: "\u86CB\u7092\u996D", cat: "\u4E3B\u98DF", k: 185, p: 5.2, f: 7.1, c: 25.5, g: 250, e: "\u{1F373}" },
  { id: "mantou", name: "\u9992\u5934", cat: "\u4E3B\u98DF", k: 223, p: 7, f: 1.1, c: 46.7, g: 80, e: "\u{1F95F}" },
  { id: "baozi", name: "\u8089\u5305\u5B50", cat: "\u4E3B\u98DF", k: 230, p: 8.5, f: 8, c: 30, g: 90, e: "\u{1F95F}" },
  { id: "vegbun", name: "\u83DC\u5305\u5B50", cat: "\u4E3B\u98DF", k: 190, p: 5.5, f: 4, c: 34, g: 90, e: "\u{1F95F}" },
  { id: "dumplings", name: "\u732A\u8089\u767D\u83DC\u997A\u5B50", cat: "\u4E3B\u98DF", k: 220, p: 9, f: 9, c: 25, g: 200, e: "\u{1F95F}" },
  { id: "wonton", name: "\u9984\u9968\uFF08\u5E26\u6C64\uFF09", cat: "\u4E3B\u98DF", k: 110, p: 5, f: 3.5, c: 14, g: 300, e: "\u{1F35C}" },
  { id: "scallion", name: "\u8471\u6CB9\u997C", cat: "\u4E3B\u98DF", k: 330, p: 7, f: 15, c: 41, g: 100, e: "\u{1FAD3}" },
  { id: "pancake", name: "\u9E21\u86CB\u704C\u997C", cat: "\u4E3B\u98DF", k: 250, p: 9, f: 11, c: 29, g: 160, e: "\u{1FAD3}" },
  { id: "sweetpotato", name: "\u70E4\u7EA2\u85AF\uFF08\u5E38\u89C1\u4E00\u4E2A\uFF0C\u53EF\u98DF\u90E8\uFF09", cat: "\u4E3B\u98DF", k: 90, p: 2, f: 0.2, c: 20.7, g: 160, e: "\u{1F360}" },
  { id: "steamedSweetpotato", name: "\u84B8\u7EA2\u85AF\uFF08\u53EF\u98DF\u90E8\uFF09", cat: "\u4E3B\u98DF", k: 86, p: 1.4, f: 0.2, c: 20.1, g: 150, e: "\u{1F360}" },
  { id: "corn", name: "\u7389\u7C73\uFF08\u719F\uFF09", cat: "\u4E3B\u98DF", k: 112, p: 4, f: 1.2, c: 22, g: 180, e: "\u{1F33D}" },
  { id: "potato", name: "\u571F\u8C46\uFF08\u84B8/\u716E\uFF09", cat: "\u4E3B\u98DF", k: 81, p: 2, f: 0.1, c: 18.5, g: 180, e: "\u{1F954}" },
  { id: "instant", name: "\u65B9\u4FBF\u9762\uFF081\u888B\u6CE1\u597D\uFF0C\u542B\u8C03\u6599\uFF09", cat: "\u4E3B\u98DF", k: 130, p: 2.6, f: 5.4, c: 17.8, g: 350, e: "\u{1F35C}" },
  { id: "ricecake", name: "\u5E74\u7CD5\uFF08\u7092\u5236\uFF09", cat: "\u4E3B\u98DF", k: 190, p: 3, f: 4, c: 36, g: 200, e: "\u{1F361}" },
  { id: "frieddough", name: "\u6CB9\u6761", cat: "\u4E3B\u98DF", k: 388, p: 6.9, f: 17.6, c: 51, g: 50, e: "\u{1F956}" },
  { id: "zongzi", name: "\u8089\u7CBD", cat: "\u4E3B\u98DF", k: 200, p: 6, f: 7, c: 29, g: 180, e: "\u{1F359}" },
  { id: "oatmeal", name: "\u71D5\u9EA6\u7CA5\uFF08\u719F\uFF09", cat: "\u4E3B\u98DF", k: 71, p: 2.5, f: 1.5, c: 12, g: 250, e: "\u{1F963}" },
  { id: "dryOats", name: "\u7EAF\u71D5\u9EA6\u7247\uFF08\u5E72\u91CD30\u514B\uFF09", cat: "\u4E3B\u98DF", k: 379, p: 13.2, f: 6.5, c: 67.7, g: 30, e: "\u{1F33E}" },
  { id: "tomatoegg", name: "\u897F\u7EA2\u67FF\u7092\u9E21\u86CB", cat: "\u5BB6\u5E38\u83DC", k: 95, p: 5, f: 6, c: 5, g: 180, e: "\u{1F345}" },
  { id: "mapotofu", name: "\u9EBB\u5A46\u8C46\u8150", cat: "\u5BB6\u5E38\u83DC", k: 125, p: 8, f: 8, c: 6, g: 200, e: "\u{1F372}" },
  { id: "tofu", name: "\u5BB6\u5E38\u8C46\u8150", cat: "\u5BB6\u5E38\u83DC", k: 145, p: 9, f: 9, c: 7, g: 180, e: "\u{1F372}" },
  { id: "broccoli", name: "\u6E05\u7092\u897F\u5170\u82B1", cat: "\u5BB6\u5E38\u83DC", k: 65, p: 3, f: 3, c: 7, g: 180, e: "\u{1F966}" },
  { id: "cabbage", name: "\u7092\u9752\u83DC", cat: "\u5BB6\u5E38\u83DC", k: 55, p: 2, f: 3, c: 5, g: 180, e: "\u{1F96C}" },
  { id: "cucumber", name: "\u62CD\u9EC4\u74DC", cat: "\u5BB6\u5E38\u83DC", k: 48, p: 1.5, f: 3, c: 4, g: 180, e: "\u{1F952}" },
  { id: "eggplant", name: "\u9C7C\u9999\u8304\u5B50", cat: "\u5BB6\u5E38\u83DC", k: 120, p: 2, f: 7, c: 14, g: 180, e: "\u{1F346}" },
  { id: "kungpao", name: "\u5BAB\u4FDD\u9E21\u4E01", cat: "\u5BB6\u5E38\u83DC", k: 165, p: 13, f: 9, c: 8, g: 180, e: "\u{1F357}" },
  { id: "sweetpork", name: "\u7CD6\u918B\u91CC\u810A", cat: "\u5BB6\u5E38\u83DC", k: 260, p: 13, f: 13, c: 23, g: 160, e: "\u{1F356}" },
  { id: "twicepork", name: "\u56DE\u9505\u8089", cat: "\u5BB6\u5E38\u83DC", k: 260, p: 13, f: 21, c: 5, g: 160, e: "\u{1F953}" },
  { id: "fish", name: "\u7EA2\u70E7\u9C7C", cat: "\u5BB6\u5E38\u83DC", k: 155, p: 17, f: 8, c: 4, g: 180, e: "\u{1F41F}" },
  { id: "eggplantpot", name: "\u5730\u4E09\u9C9C", cat: "\u5BB6\u5E38\u83DC", k: 135, p: 2.5, f: 8, c: 14, g: 180, e: "\u{1F346}" },
  { id: "beefnoodle", name: "\u7EA2\u70E7\u725B\u8089\u9762\uFF08\u6574\u7897\uFF09", cat: "\u5BB6\u5E38\u83DC", k: 105, p: 5, f: 3, c: 14, g: 500, e: "\u{1F35C}" },
  { id: "ricebowl", name: "\u9EC4\u7116\u9E21\u7C73\u996D\uFF08\u6574\u4EFD\uFF09", cat: "\u5BB6\u5E38\u83DC", k: 145, p: 7, f: 5, c: 18, g: 500, e: "\u{1F35B}" },
  { id: "hotpot", name: "\u9EBB\u8FA3\u70EB\uFF08\u5E73\u5747\uFF0C\u542B\u6C64\uFF09", cat: "\u5BB6\u5E38\u83DC", k: 95, p: 5, f: 5, c: 8, g: 400, e: "\u{1F372}" },
  { id: "sushi", name: "\u5BFF\u53F8\uFF08\u5E73\u5747\uFF09", cat: "\u5BB6\u5E38\u83DC", k: 160, p: 6, f: 4, c: 25, g: 180, e: "\u{1F363}" },
  { id: "chicken", name: "\u9E21\u80F8\u8089\uFF08\u719F\uFF09", cat: "\u8089\u86CB\u8C46", k: 165, p: 31, f: 3.6, c: 0, g: 120, e: "\u{1F357}" },
  { id: "thigh", name: "\u9E21\u817F\u8089\uFF08\u719F\uFF09", cat: "\u8089\u86CB\u8C46", k: 190, p: 25, f: 9, c: 0, g: 120, e: "\u{1F357}" },
  { id: "porklean", name: "\u732A\u7626\u8089\uFF08\u719F\uFF09", cat: "\u8089\u86CB\u8C46", k: 190, p: 27, f: 8, c: 0, g: 100, e: "\u{1F969}" },
  { id: "porkbelly", name: "\u4E94\u82B1\u8089\uFF08\u719F\uFF09", cat: "\u8089\u86CB\u8C46", k: 395, p: 14, f: 37, c: 0, g: 80, e: "\u{1F953}" },
  { id: "beef", name: "\u725B\u8089\uFF08\u719F\uFF09", cat: "\u8089\u86CB\u8C46", k: 217, p: 26, f: 12, c: 0, g: 100, e: "\u{1F969}" },
  { id: "fishplain", name: "\u9C7C\u8089\uFF08\u6E05\u84B8\uFF09", cat: "\u8089\u86CB\u8C46", k: 125, p: 22, f: 4, c: 0, g: 120, e: "\u{1F41F}" },
  { id: "egg", name: "\u9E21\u86CB\uFF08\u6C34\u716E\uFF09", cat: "\u8089\u86CB\u8C46", k: 143, p: 13, f: 10, c: 1, g: 50, e: "\u{1F95A}" },
  { id: "friedegg", name: "\u714E\u9E21\u86CB", cat: "\u8089\u86CB\u8C46", k: 196, p: 13, f: 15, c: 1, g: 55, e: "\u{1F373}" },
  { id: "soy", name: "\u8C46\u6D46\uFF08\u65E0\u7CD6\uFF09", cat: "\u8089\u86CB\u8C46", k: 31, p: 3, f: 1.6, c: 1.8, g: 250, e: "\u{1F95B}" },
  { id: "tofumilk", name: "\u8C46\u8150\uFF08\u5AE9\uFF09", cat: "\u8089\u86CB\u8C46", k: 55, p: 5, f: 3, c: 2, g: 150, e: "\u25FB\uFE0F" },
  { id: "sausage", name: "\u706B\u817F\u80A0", cat: "\u8089\u86CB\u8C46", k: 212, p: 12, f: 16, c: 5, g: 40, e: "\u{1F32D}" },
  { id: "luncheon", name: "\u5348\u9910\u8089", cat: "\u8089\u86CB\u8C46", k: 260, p: 12, f: 23, c: 2, g: 50, e: "\u{1F96B}" },
  { id: "shrimp", name: "\u867E\u4EC1\uFF08\u719F\uFF09", cat: "\u8089\u86CB\u8C46", k: 99, p: 24, f: 0.3, c: 0, g: 100, e: "\u{1F990}" },
  { id: "apple", name: "\u82F9\u679C", cat: "\u6C34\u679C\u852C\u83DC", k: 52, p: 0.3, f: 0.2, c: 14, g: 180, u: "\u4E2A", e: "\u{1F34E}" },
  { id: "banana", name: "\u9999\u8549", cat: "\u6C34\u679C\u852C\u83DC", k: 89, p: 1.1, f: 0.3, c: 23, g: 120, u: "\u4E2A", e: "\u{1F34C}" },
  { id: "orange", name: "\u6A59\u5B50", cat: "\u6C34\u679C\u852C\u83DC", k: 47, p: 0.9, f: 0.1, c: 12, g: 150, u: "\u4E2A", e: "\u{1F34A}" },
  { id: "grapes", name: "\u8461\u8404", cat: "\u6C34\u679C\u852C\u83DC", k: 69, p: 0.7, f: 0.2, c: 18, g: 150, e: "\u{1F347}" },
  { id: "watermelon", name: "\u897F\u74DC", cat: "\u6C34\u679C\u852C\u83DC", k: 30, p: 0.6, f: 0.2, c: 7.6, g: 250, e: "\u{1F349}" },
  { id: "pear", name: "\u68A8", cat: "\u6C34\u679C\u852C\u83DC", k: 57, p: 0.4, f: 0.1, c: 15, g: 165, u: "\u4E2A", e: "\u{1F350}" },
  { id: "strawberry", name: "\u8349\u8393", cat: "\u6C34\u679C\u852C\u83DC", k: 32, p: 0.7, f: 0.3, c: 7.7, g: 18, u: "\u4E2A", e: "\u{1F353}" },
  { id: "kiwi", name: "\u7315\u7334\u6843", cat: "\u6C34\u679C\u852C\u83DC", k: 61, p: 1.1, f: 0.5, c: 14.7, g: 75, u: "\u4E2A", e: "\u{1F95D}" },
  { id: "mango", name: "\u8292\u679C", cat: "\u6C34\u679C\u852C\u83DC", k: 60, p: 0.8, f: 0.4, c: 15, g: 200, u: "\u4E2A", e: "\u{1F96D}" },
  { id: "pineapple", name: "\u83E0\u841D", cat: "\u6C34\u679C\u852C\u83DC", k: 50, p: 0.5, f: 0.1, c: 13.1, g: 150, e: "\u{1F34D}" },
  { id: "peach", name: "\u6843\u5B50", cat: "\u6C34\u679C\u852C\u83DC", k: 39, p: 0.9, f: 0.3, c: 9.5, g: 150, u: "\u4E2A", e: "\u{1F351}" },
  { id: "blueberry", name: "\u84DD\u8393", cat: "\u6C34\u679C\u852C\u83DC", k: 57, p: 0.7, f: 0.3, c: 14.5, g: 100, e: "\u{1FAD0}" },
  { id: "plum", name: "\u674E\u5B50", cat: "\u6C34\u679C\u852C\u83DC", k: 46, p: 0.7, f: 0.3, c: 11.4, g: 75, u: "\u4E2A", e: "\u{1F351}" },
  { id: "cherry", name: "\u6A31\u6843", cat: "\u6C34\u679C\u852C\u83DC", k: 63, p: 1.1, f: 0.2, c: 16, g: 7, u: "\u4E2A", e: "\u{1F352}" },
  { id: "tangerine", name: "\u6A58\u5B50", cat: "\u6C34\u679C\u852C\u83DC", k: 53, p: 0.8, f: 0.3, c: 13.3, g: 110, u: "\u4E2A", e: "\u{1F34A}" },
  { id: "cantaloupe", name: "\u54C8\u5BC6\u74DC", cat: "\u6C34\u679C\u852C\u83DC", k: 34, p: 0.8, f: 0.2, c: 8.2, g: 200, e: "\u{1F348}" },
  { id: "papaya", name: "\u6728\u74DC", cat: "\u6C34\u679C\u852C\u83DC", k: 43, p: 0.5, f: 0.3, c: 10.8, g: 150, e: "\u{1F348}" },
  { id: "lychee", name: "\u8354\u679D", cat: "\u6C34\u679C\u852C\u83DC", k: 66, p: 0.8, f: 0.4, c: 16.5, g: 15, u: "\u4E2A", e: "\u{1F352}" },
  { id: "pomelo", name: "\u67DA\u5B50", cat: "\u6C34\u679C\u852C\u83DC", k: 43, p: 0.8, f: 0.2, c: 9.5, g: 50, u: "\u74E3", e: "\u{1F34A}" },
  { id: "tomato", name: "\u756A\u8304", cat: "\u6C34\u679C\u852C\u83DC", k: 18, p: 0.9, f: 0.2, c: 3.9, g: 150, e: "\u{1F345}" },
  { id: "cucumberraw", name: "\u9EC4\u74DC", cat: "\u6C34\u679C\u852C\u83DC", k: 15, p: 0.7, f: 0.1, c: 3.6, g: 150, e: "\u{1F952}" },
  { id: "lettuce", name: "\u751F\u83DC", cat: "\u6C34\u679C\u852C\u83DC", k: 15, p: 1.4, f: 0.2, c: 2.9, g: 100, e: "\u{1F96C}" },
  { "id": "rawCarrot", "name": "\u80E1\u841D\u535C\uFF08\u751F\u91CD\uFF09", "cat": "\u6C34\u679C\u852C\u83DC", "g": 78, "k": 38.46153846153846, "p": 1.2820512820512822, "c": 8.974358974358974, "f": 0 },
  { "id": "rawPepper", "name": "\u751C\u6912\uFF08\u751F\u91CD\uFF09", "cat": "\u6C34\u679C\u852C\u83DC", "g": 148, "k": 16.89189189189189, "p": 0.6756756756756757, "c": 4.054054054054054, "f": 0 },
  { "id": "rawMushroom", "name": "\u8611\u83C7\uFF08\u751F\u91CD\uFF09", "cat": "\u6C34\u679C\u852C\u83DC", "g": 84, "k": 23.80952380952381, "p": 3.5714285714285716, "c": 3.5714285714285716, "f": 0 },
  { "id": "rawCauli", "name": "\u82B1\u83DC\uFF08\u751F\u91CD\uFF09", "cat": "\u6C34\u679C\u852C\u83DC", "g": 99, "k": 25.252525252525253, "p": 2.0202020202020203, "c": 5.05050505050505, "f": 0 },
  { "id": "rawAsparagus", "name": "\u82A6\u7B0B\uFF08\u751F\u91CD\uFF09", "cat": "\u6C34\u679C\u852C\u83DC", "g": 93, "k": 21.50537634408602, "p": 2.150537634408602, "c": 4.301075268817204, "f": 0 },
  { "id": "rawOnion", "name": "\u6D0B\u8471\uFF08\u751F\u91CD\uFF09", "cat": "\u6C34\u679C\u852C\u83DC", "g": 148, "k": 30.405405405405407, "p": 0.6756756756756757, "c": 7.4324324324324325, "f": 0 },
  { id: "chips", name: "\u85AF\u7247\uFF08\u539F\u5473\uFF09", cat: "\u96F6\u98DF", k: 536, p: 7, f: 35, c: 50, g: 30, e: "\u{1F954}" },
  { id: "spicystrips", name: "\u8FA3\u6761", cat: "\u96F6\u98DF", k: 420, p: 8, f: 22, c: 48, g: 30, e: "\u{1F336}\uFE0F" },
  { id: "choc", name: "\u725B\u5976\u5DE7\u514B\u529B", cat: "\u96F6\u98DF", k: 535, p: 7, f: 30, c: 59, g: 25, e: "\u{1F36B}" },
  { id: "cookie", name: "\u66F2\u5947\u997C\u5E72", cat: "\u96F6\u98DF", k: 490, p: 6, f: 23, c: 66, g: 30, e: "\u{1F36A}" },
  { id: "cracker", name: "\u82CF\u6253\u997C\u5E72", cat: "\u96F6\u98DF", k: 440, p: 8, f: 15, c: 68, g: 30, e: "\u{1F358}" },
  { id: "cake", name: "\u5976\u6CB9\u86CB\u7CD5", cat: "\u96F6\u98DF", k: 350, p: 5, f: 20, c: 38, g: 100, e: "\u{1F370}" },
  { id: "eggroll", name: "\u86CB\u5377", cat: "\u96F6\u98DF", k: 520, p: 7, f: 28, c: 60, g: 25, e: "\u{1F9C7}" },
  { id: "nuts", name: "\u6DF7\u5408\u575A\u679C", cat: "\u96F6\u98DF", k: 600, p: 18, f: 52, c: 20, g: 25, e: "\u{1F95C}" },
  { id: "sunflower", name: "\u74DC\u5B50\u4EC1", cat: "\u96F6\u98DF", k: 584, p: 21, f: 51, c: 20, g: 20, e: "\u{1F33B}" },
  { id: "popcorn", name: "\u7206\u7C73\u82B1\uFF08\u751C\uFF09", cat: "\u96F6\u98DF", k: 400, p: 5, f: 12, c: 68, g: 30, e: "\u{1F37F}" },
  { id: "icecream", name: "\u51B0\u6DC7\u6DCB", cat: "\u96F6\u98DF", k: 210, p: 3.5, f: 11, c: 25, g: 80, e: "\u{1F366}" },
  { id: "jelly", name: "\u679C\u51BB", cat: "\u96F6\u98DF", k: 70, p: 0.2, f: 0, c: 17, g: 100, e: "\u{1F36E}" },
  { id: "yogurtfruit", name: "\u679C\u5473\u9178\u5976", cat: "\u4E73\u54C1", k: 95, p: 3, f: 3, c: 14, g: 150, e: "\u{1F963}" },
  { id: "yogurtplain", name: "\u539F\u5473\u9178\u5976", cat: "\u4E73\u54C1", k: 72, p: 3.5, f: 3.2, c: 7, g: 150, e: "\u{1F963}" },
  { id: "greek", name: "\u6D53\u7A20\u9178\u5976\uFF08\u539F\u5473\uFF09", cat: "\u4E73\u54C1", k: 95, p: 9, f: 4, c: 4, g: 150, e: "\u{1F963}" },
  { id: "milk", name: "\u7EAF\u725B\u5976\uFF08\u5168\u8102\uFF09", cat: "\u4E73\u54C1", k: 61, p: 3.2, f: 3.3, c: 4.8, g: 250, e: "\u{1F95B}" },
  { id: "lowfatmilk", name: "\u4F4E\u8102\u725B\u5976", cat: "\u4E73\u54C1", k: 46, p: 3.4, f: 1.5, c: 5, g: 250, e: "\u{1F95B}" },
  { id: "cheese", name: "\u5976\u916A\u7247", cat: "\u4E73\u54C1", k: 330, p: 20, f: 27, c: 3, g: 20, e: "\u{1F9C0}" },
  { id: "milkdrink", name: "\u4E73\u9178\u83CC\u996E\u6599", cat: "\u4E73\u54C1", k: 65, p: 1.2, f: 1, c: 13, g: 100, e: "\u{1F9C3}" },
  { id: "cola", name: "\u53EF\u4E50\uFF08\u542B\u7CD6\uFF09", cat: "\u996E\u6599", k: 42, p: 0, f: 0, c: 10.6, g: 330, e: "\u{1F964}" },
  { id: "sugarfreecola", name: "\u65E0\u7CD6\u53EF\u4E50", cat: "\u996E\u6599", k: 1, p: 0, f: 0, c: 0, g: 330, e: "\u{1F964}" },
  { id: "orangejuice", name: "\u6A59\u6C41\uFF08\u5E02\u552E\uFF09", cat: "\u996E\u6599", k: 45, p: 0.7, f: 0.2, c: 10, g: 250, e: "\u{1F9C3}" },
  { id: "lemontea", name: "\u67E0\u6AAC\u8336\uFF08\u74F6\u88C5\u542B\u7CD6\uFF09", cat: "\u996E\u6599", k: 35, p: 0, f: 0, c: 8.5, g: 500, e: "\u{1F34B}" },
  { id: "milkTea", name: "\u73CD\u73E0\u5976\u8336\uFF08\u5E38\u89C4\u7CD6\uFF09", cat: "\u996E\u6599", k: 85, p: 1.5, f: 2.5, c: 14, g: 500, e: "\u{1F9CB}" },
  { id: "latte", name: "\u62FF\u94C1\u5496\u5561\uFF08\u542B\u5976\u65E0\u7CD6\uFF09", cat: "\u996E\u6599", k: 50, p: 2.5, f: 2.5, c: 4, g: 350, e: "\u2615" },
  { id: "sweetCoffee", name: "\u4E09\u5408\u4E00\u901F\u6EB6\u5496\u5561", cat: "\u996E\u6599", k: 430, p: 5, f: 12, c: 75, g: 18, e: "\u2615" },
  { id: "beer", name: "\u5564\u9152", cat: "\u996E\u6599", k: 43, p: 0.5, f: 0, c: 3.6, g: 330, e: "\u{1F37A}" },
  { id: "tea", name: "\u8336\uFF08\u65E0\u7CD6\uFF09", cat: "\u996E\u6599", k: 1, p: 0, f: 0, c: 0.2, g: 300, e: "\u{1F375}" },
  { id: "water", name: "\u767D\u6C34", cat: "\u996E\u6599", k: 0, p: 0, f: 0, c: 0, g: 300, e: "\u{1F4A7}" },
  { id: "bigpotrice", name: "\u5927\u9505\u83DC\xB7\u7C73\u996D", cat: "\u5927\u9505\u83DC", k: 116, p: 2.6, f: 0.3, c: 25.9, g: 50, e: "\u{1F35A}" },
  { id: "bigpotpepperpork", name: "\u9752\u6912\u8C46\u5E72\u8089\u4E1D", cat: "\u5927\u9505\u83DC", k: 165, p: 12, f: 9, c: 7, g: 100, e: "\u{1F372}" },
  { id: "bigpotcucumberpork", name: "\u9EC4\u74DC\u8089\u7247", cat: "\u5927\u9505\u83DC", k: 145, p: 10, f: 9, c: 6, g: 100, e: "\u{1F372}" },
  { id: "bigpotkelppork", name: "\u6D77\u5E26\u70E7\u8089", cat: "\u5927\u9505\u83DC", k: 145, p: 10, f: 9, c: 7, g: 100, e: "\u{1F372}" },
  { id: "bigpotmushroompork", name: "\u6728\u8033\u8089\u7247", cat: "\u5927\u9505\u83DC", k: 145, p: 11, f: 8, c: 6, g: 100, e: "\u{1F372}" },
  { id: "bigpotcabbage", name: "\u6E05\u7092\u5305\u83DC", cat: "\u5927\u9505\u83DC", k: 85, p: 2, f: 5, c: 9, g: 100, e: "\u{1F96C}" },
  { id: "bigpotpotatopork", name: "\u571F\u8C46\u70E7\u8089", cat: "\u5927\u9505\u83DC", k: 175, p: 8, f: 10, c: 14, g: 100, e: "\u{1F372}" },
  { id: "bigpotpeanutpork", name: "\u82B1\u751F\u70E7\u8089", cat: "\u5927\u9505\u83DC", k: 220, p: 11, f: 16, c: 11, g: 100, e: "\u{1F372}" },
  { id: "bigpotpeanutpotatopork", name: "\u82B1\u751F\u571F\u8C46\u70E7\u8089", cat: "\u5927\u9505\u83DC", k: 205, p: 10, f: 13, c: 13, g: 100, e: "\u{1F372}" },
  { id: "bigpotoiltofu", name: "\u6CB9\u8C46\u8150\u70E7\u8089", cat: "\u5927\u9505\u83DC", k: 210, p: 12, f: 15, c: 6, g: 100, e: "\u{1F372}" },
  { id: "bigpotcrispy", name: "\u70B8\u9165\u8089", cat: "\u5927\u9505\u83DC", k: 300, p: 17, f: 21, c: 10, g: 80, e: "\u{1F356}" },
  { id: "bigpotpotato", name: "\u9178\u8FA3\u571F\u8C46\u7247", cat: "\u5927\u9505\u83DC", k: 125, p: 2, f: 5, c: 18, g: 100, e: "\u{1F954}" },
  { id: "bigpotpepper", name: "\u9752\u6912\u8089\u4E1D", cat: "\u5927\u9505\u83DC", k: 160, p: 13, f: 9, c: 6, g: 100, e: "\u{1F372}" },
  { id: "bigpoteggplant", name: "\u70E7\u8304\u5B50", cat: "\u5927\u9505\u83DC", k: 135, p: 2, f: 9, c: 13, g: 100, e: "\u{1F346}" },
  { id: "bigpotcelerypork", name: "\u897F\u82B9\u7092\u8089", cat: "\u5927\u9505\u83DC", k: 150, p: 11, f: 9, c: 7, g: 100, e: "\u{1F372}" },
  { id: "bigpotpeas", name: "\u9752\u8C46\u8089\u4E01", cat: "\u5927\u9505\u83DC", k: 155, p: 11, f: 8, c: 10, g: 100, e: "\u{1F372}" },
  { id: "bigpotpicklepork", name: "\u9178\u83DC\u8089\u4E1D", cat: "\u5927\u9505\u83DC", k: 140, p: 11, f: 8, c: 6, g: 100, e: "\u{1F372}" },
  { id: "bigpotfish", name: "\u7EA2\u70E7\u9C7C\u5757", cat: "\u5927\u9505\u83DC", k: 185, p: 17, f: 11, c: 5, g: 100, e: "\u{1F41F}" },
  { id: "bigpotchickentip", name: "\u7EA2\u70E7\u9E21\u5C16", cat: "\u5927\u9505\u83DC", k: 230, p: 19, f: 16, c: 3, g: 100, e: "\u{1F357}" },
  { id: "bigpotboiledpork", name: "\u6C34\u716E\u8089\u7247", cat: "\u5927\u9505\u83DC", k: 220, p: 15, f: 16, c: 5, g: 100, e: "\u{1F372}" },
  { id: "bigpotbeefpotato", name: "\u571F\u8C46\u70E7\u725B\u8089", cat: "\u5927\u9505\u83DC", k: 165, p: 12, f: 9, c: 10, g: 100, e: "\u{1F372}" },
  { id: "bigpotmincedegg", name: "\u8089\u672B\u84B8\u86CB", cat: "\u5927\u9505\u83DC", k: 145, p: 11, f: 10, c: 3, g: 100, e: "\u{1F373}" },
  { id: "bigpotmincedeggplant", name: "\u8089\u672B\u8304\u5B50", cat: "\u5927\u9505\u83DC", k: 155, p: 7, f: 10, c: 11, g: 100, e: "\u{1F346}" },
  { id: "bigpotgarlicpork", name: "\u849C\u85B9\u7092\u8089", cat: "\u5927\u9505\u83DC", k: 165, p: 12, f: 10, c: 8, g: 100, e: "\u{1F372}" },
  { id: "bigpottofupork", name: "\u8150\u7AF9\u7092\u8089", cat: "\u5927\u9505\u83DC", k: 190, p: 13, f: 12, c: 8, g: 100, e: "\u{1F372}" },
  { id: "bigpotcauliflower", name: "\u82B1\u83DC\u7092\u8089\u7247", cat: "\u5927\u9505\u83DC", k: 145, p: 10, f: 8, c: 8, g: 100, e: "\u{1F372}" },
  { id: "bigpotbeansprout", name: "\u97ED\u83DC\u7092\u8C46\u82BD", cat: "\u5927\u9505\u83DC", k: 75, p: 4, f: 4, c: 7, g: 100, e: "\u{1F96C}" },
  { id: "bigpotbraisedchicken", name: "\u7EA2\u70E7\u9E21\u5757", cat: "\u5927\u9505\u83DC", k: 205, p: 18, f: 13, c: 4, g: 100, e: "\u{1F357}" },
  { id: "bigpotlionhead", name: "\u7EA2\u70E7\u72EE\u5B50\u5934", cat: "\u5927\u9505\u83DC", k: 240, p: 13, f: 18, c: 7, g: 100, e: "\u{1F356}" },
  { id: "bigpotcabbagevermicelli", name: "\u5305\u83DC\u7092\u7C89\u6761", cat: "\u5927\u9505\u83DC", k: 120, p: 2, f: 5, c: 17, g: 100, e: "\u{1F96C}" },
  { id: "bigpotlettucepork", name: "\u83B4\u7B0B\u7092\u8089\u4E1D", cat: "\u5927\u9505\u83DC", k: 145, p: 10, f: 8, c: 6, g: 100, e: "\u{1F372}" },
  { id: "bigpotpumpkin", name: "\u6C34\u716E\u5357\u74DC", cat: "\u5927\u9505\u83DC", k: 40, p: 1, f: 0.2, c: 9, g: 100, e: "\u{1F383}" },
  { id: "bigpotshreddedpotato", name: "\u7092\u571F\u8C46\u4E1D", cat: "\u5927\u9505\u83DC", k: 140, p: 2, f: 7, c: 18, g: 100, e: "\u{1F954}" },
  { id: "bigpotbraisedtofu", name: "\u7EA2\u70E7\u8C46\u8150", cat: "\u5927\u9505\u83DC", k: 150, p: 9, f: 10, c: 7, g: 100, e: "\u{1F372}" },
  { id: "bigpottomatoegg", name: "\u756A\u8304\u7092\u86CB", cat: "\u5927\u9505\u83DC", k: 105, p: 5, f: 7, c: 5, g: 100, e: "\u{1F373}" },
  { id: "bigpotertai", name: "\u7092\u513F\u83DC", cat: "\u5927\u9505\u83DC", k: 60, p: 2.5, f: 3, c: 6, g: 100, e: "\u{1F96C}" },
  { id: "bigpotcucumberchicken", name: "\u9EC4\u74DC\u4E01\u7092\u9E21\u4E01", cat: "\u5927\u9505\u83DC", k: 140, p: 13, f: 7, c: 6, g: 100, e: "\u{1F372}" },
  { id: "bigpotcabbagechili", name: "\u709D\u7092\u767D\u83DC", cat: "\u5927\u9505\u83DC", k: 65, p: 2, f: 4, c: 6, g: 100, e: "\u{1F96C}" },
  // 袁家岗周边及重庆常见快餐、小吃。单店份量和油量会有明显差异。
  { id: "cqnoodle", name: "\u91CD\u5E86\u5C0F\u9762\uFF08\u7EA2\u6CB9\uFF0C\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 140, p: 4, f: 5, c: 20, g: 450, e: "\u{1F35C}" },
  { id: "cqpeaNoodle", name: "\u91CD\u5E86\u8C4C\u6742\u9762\uFF08\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 180, p: 7, f: 7, c: 24, g: 380, e: "\u{1F35C}" },
  { id: "cqsuanlafen", name: "\u91CD\u5E86\u9178\u8FA3\u7C89\uFF08\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 125, p: 1.5, f: 6, c: 17, g: 400, e: "\u{1F35C}" },
  { id: "cqwonton", name: "\u7EA2\u6CB9\u6284\u624B\uFF08\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 155, p: 7, f: 7, c: 16, g: 350, e: "\u{1F95F}" },
  { id: "cqintestinenoodle", name: "\u80A5\u80A0\u9762\uFF08\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 165, p: 7, f: 7, c: 19, g: 450, e: "\u{1F35C}" },
  { id: "cqliangmian", name: "\u91CD\u5E86\u51C9\u9762\uFF08\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 155, p: 4, f: 5, c: 24, g: 350, e: "\u{1F35C}" },
  { id: "cqtofurice", name: "\u8C46\u82B1\u996D\uFF08\u996D\u3001\u8C46\u82B1\u3001\u8638\u6C34\uFF09", cat: "\u4E3B\u98DF", k: 135, p: 6, f: 4, c: 19, g: 450, e: "\u{1F35A}" },
  { id: "cqriceNoodle", name: "\u9AA8\u6C64\u7C73\u7EBF\uFF08\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 80, p: 2.2, f: 2.2, c: 12.9, g: 450, e: "\u{1F35C}" },
  { id: "tomatoRiceNoodle", name: "\u756A\u8304\u7C73\u7EBF\uFF08\u98DF\u5802\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 60, p: 1.1, f: 1.2, c: 11, g: 600, e: "\u{1F345}" },
  { id: "cqluosifen", name: "\u87BA\u86F3\u7C89\uFF08\u4E00\u7897\uFF09", cat: "\u4E3B\u98DF", k: 145, p: 4, f: 5, c: 22, g: 450, e: "\u{1F35C}" },
  { id: "cqmaocai", name: "\u5192\u83DC\uFF08\u8364\u7D20\u6DF7\u5408\uFF0C\u542B\u7EA2\u6CB9\uFF09", cat: "\u5BB6\u5E38\u83DC", k: 130, p: 7, f: 7, c: 10, g: 400, e: "\u{1F372}" },
  { id: "cqkaoTuoPi", name: "\u70E4\u82D5\u76AE\uFF08\u542B\u5E38\u89C1\u9985\u6599\uFF0C\u4E00\u4EFD\uFF09", cat: "\u96F6\u98DF", k: 210, p: 4, f: 8, c: 31, g: 150, e: "\u{1F362}" },
  { id: "cqzhayang", name: "\u70B8\u4E32\uFF08\u6DF7\u5408\u5E73\u5747\uFF0C\u4E00\u4EFD\uFF09", cat: "\u96F6\u98DF", k: 280, p: 10, f: 17, c: 22, g: 150, e: "\u{1F362}" },
  { id: "cqeggCake", name: "\u86CB\u70D8\u7CD5\uFF08\u4E00\u4E2A\uFF09", cat: "\u96F6\u98DF", k: 320, p: 7, f: 13, c: 43, g: 65, e: "\u{1F95E}" },
  { id: "cqguokui", name: "\u91CD\u5E86\u9505\u76D4\uFF08\u8089\u9985\uFF0C\u4E00\u4E2A\uFF09", cat: "\u96F6\u98DF", k: 300, p: 10, f: 13, c: 36, g: 120, e: "\u{1FAD3}" },
  { id: "cqwolfPotato", name: "\u72FC\u7259\u571F\u8C46\uFF08\u5C0F\u4EFD\uFF09", cat: "\u96F6\u98DF", k: 190, p: 3, f: 9, c: 25, g: 150, e: "\u{1F35F}" },
  { id: "cqMeicaiPorkPie", name: "\u6885\u83DC\u6263\u8089\u997C\uFF08\u4E00\u4E2A\uFF09", cat: "\u96F6\u98DF", k: 290, p: 8, f: 12, c: 36, g: 120, e: "\u{1FAD3}" },
  { id: "cqiceJelly", name: "\u51B0\u7C89\uFF08\u7EA2\u7CD6\u82B1\u751F\uFF0C\u4E00\u7897\uFF09", cat: "\u96F6\u98DF", k: 85, p: 1, f: 2, c: 16, g: 300, e: "\u{1F367}" },
  { id: "cqliangxia", name: "\u7EA2\u7CD6\u51C9\u867E\uFF08\u4E00\u7897\uFF09", cat: "\u96F6\u98DF", k: 90, p: 1, f: 0.5, c: 21, g: 300, e: "\u{1F367}" },
  // 适合学生日常加餐的常见零食。
  { id: "beefJerky", name: "\u725B\u8089\u5E72", cat: "\u96F6\u98DF", k: 320, p: 50, f: 10, c: 10, g: 30, e: "\u{1F969}" },
  { id: "seaweedSnack", name: "\u5373\u98DF\u6D77\u82D4", cat: "\u96F6\u98DF", k: 300, p: 30, f: 5, c: 30, g: 5, e: "\u{1F358}" },
  { id: "driedFruit", name: "\u679C\u812F/\u871C\u996F", cat: "\u96F6\u98DF", k: 280, p: 1, f: 0.5, c: 68, g: 30, e: "\u{1F351}" },
  { id: "riceCracker", name: "\u7C73\u997C", cat: "\u96F6\u98DF", k: 390, p: 7, f: 4, c: 82, g: 25, e: "\u{1F358}" },
  { id: "eggPie", name: "\u86CB\u9EC4\u6D3E", cat: "\u96F6\u98DF", k: 420, p: 6, f: 20, c: 54, g: 45, e: "\u{1F9C1}" },
  { id: "mochi", name: "\u9EBB\u85AF\uFF08\u4E00\u4E2A\uFF09", cat: "\u96F6\u98DF", k: 300, p: 4, f: 5, c: 59, g: 40, e: "\u{1F361}" },
  { id: "meatFlossBread", name: "\u8089\u677E\u9762\u5305", cat: "\u96F6\u98DF", k: 330, p: 10, f: 12, c: 44, g: 90, e: "\u{1F956}" },
  { id: "greenBeanCake", name: "\u7EFF\u8C46\u7CD5", cat: "\u96F6\u98DF", k: 350, p: 8, f: 10, c: 57, g: 50, e: "\u{1F36A}" },
  // 缙云北门和熙街周边可见的熟食、鸡肉和串烫选择。
  { id: "jinyunShreddedChicken", name: "\u7F19\u4E91\u5317\u95E8\u624B\u6495\u9E21", cat: "\u719F\u98DF", k: 190, p: 27, f: 8, c: 2, g: 100, e: "\u{1F357}" },
  { id: "jinyunMouthwateringChicken", name: "\u7F19\u4E91\u5317\u95E8\u53E3\u6C34\u9E21", cat: "\u719F\u98DF", k: 210, p: 24, f: 13, c: 4, g: 100, e: "\u{1F357}" },
  { id: "jinyunTomatoChicken", name: "\u756A\u8304\u9AA8\u6C64\u9E21\u6ED1\u8089\uFF08\u4E00\u7897\uFF09", cat: "\u719F\u98DF", k: 86, p: 8, f: 3, c: 6, g: 350, e: "\u{1F372}" },
  { id: "jinyunRattanChicken", name: "\u85E4\u6912\u9E21\u6ED1\u8089\uFF08\u4E00\u7897\uFF09", cat: "\u719F\u98DF", k: 105, p: 9, f: 6, c: 5, g: 350, e: "\u{1F372}" },
  { id: "jinyunChickenSoupMouthwatering", name: "\u9E21\u6C64\u53E3\u6C34\u9E21\uFF08\u4E00\u4EFD\uFF09", cat: "\u719F\u98DF", k: 168, p: 20, f: 9, c: 3, g: 250, e: "\u{1F357}" },
  { id: "jinyunChickenSoupPepper", name: "\u9E21\u6C64\u6912\u9EBB\u9E21\uFF08\u4E00\u4EFD\uFF09", cat: "\u719F\u98DF", k: 180, p: 20, f: 11, c: 3, g: 250, e: "\u{1F357}" },
  { id: "xijieGrilledChicken", name: "\u5927\u5B66\u57CE\u70E4\u9E21\uFF08\u534A\u53EA\u53EF\u98DF\u90E8\u5206\uFF09", cat: "\u719F\u98DF", k: 205, p: 25, f: 11, c: 2, g: 300, e: "\u{1F357}" },
  { id: "xijieChickenFeet", name: "\u7199\u8857\u864E\u76AE\u9E21\u722A\u7B4B", cat: "\u719F\u98DF", k: 220, p: 20, f: 14, c: 4, g: 100, e: "\u{1F357}" },
  { id: "xijieFriedPork", name: "\u7199\u8857\u73B0\u70B8\u9165\u8089", cat: "\u719F\u98DF", k: 310, p: 17, f: 22, c: 12, g: 100, e: "\u{1F356}" },
  { id: "xijieTripes", name: "\u7199\u8857\u9C9C\u6BDB\u809A\uFF08\u70EB\u719F\uFF09", cat: "\u719F\u98DF", k: 110, p: 17, f: 4, c: 2, g: 100, e: "\u{1F372}" },
  { id: "xijieDuckIntestine", name: "\u7199\u8857\u9E2D\u80A0\uFF08\u70EB\u719F\uFF09", cat: "\u719F\u98DF", k: 120, p: 16, f: 6, c: 2, g: 100, e: "\u{1F372}" },
  { id: "xijieSkewerMix", name: "\u7199\u8857\u6CB9\u70B8\u4E32\u4E32\uFF08\u8364\u7D20\u6DF7\u5408\uFF09", cat: "\u719F\u98DF", k: 190, p: 10, f: 11, c: 14, g: 150, e: "\u{1F362}" },
  { id: "cqchuanChuan", name: "\u5927\u5B66\u57CE\u4E32\u4E32\uFF08\u8364\u7D20\u6DF7\u5408\uFF09", cat: "\u719F\u98DF", k: 175, p: 12, f: 10, c: 7, g: 150, e: "\u{1F362}" },
  { id: "cqboBoChicken", name: "\u5927\u5B66\u57CE\u94B5\u94B5\u9E21\uFF08\u8364\u7D20\u4E32\u5E73\u5747\uFF09", cat: "\u719F\u98DF", k: 160, p: 12, f: 9, c: 7, g: 150, e: "\u{1F362}" },
  { id: "cqbbqPork", name: "\u7199\u8857\u4E94\u82B1\u8089\u4E32\uFF08\u4E24\u4E32\uFF09", cat: "\u719F\u98DF", k: 330, p: 16, f: 27, c: 3, g: 60, e: "\u{1F362}" }
];
const MEALS = ["\u65E9\u9910", "\u5348\u9910", "\u665A\u9910", "\u52A0\u9910"];
const CATEGORIES = ["\u5168\u90E8", "\u5927\u9505\u83DC", "\u4E3B\u98DF", "\u5BB6\u5E38\u83DC", "\u8089\u86CB\u8C46", "\u6C34\u679C\u852C\u83DC", "\u96F6\u98DF", "\u996E\u6599", "\u4E73\u54C1", "\u719F\u98DF", "\u6700\u8FD1"];
const ACTIVITY_TYPES = [
  { id: "walk", name: "\u6563\u6B65", met: 3 },
  { id: "brisk-walk", name: "\u5FEB\u8D70", met: 4.8 },
  { id: "jog", name: "\u6162\u8DD1", met: 7.5 },
  { id: "run", name: "\u8DD1\u6B65", met: 8.5 },
  { id: "cycling", name: "\u9A91\u81EA\u884C\u8F66", met: 6.8 },
  { id: "badminton", name: "\u7FBD\u6BDB\u7403", met: 4.5 },
  { id: "basketball", name: "\u7BEE\u7403", met: 6.5 },
  { id: "jump-rope", name: "\u8DF3\u7EF3", met: 11 },
  { id: "strength", name: "\u529B\u91CF\u8BAD\u7EC3", met: 3.5 },
  { id: "swimming", name: "\u6E38\u6CF3", met: 5.8 },
  { id: "dance", name: "\u8DF3\u821E", met: 4.8 },
  { id: "yoga", name: "\u745C\u4F3D / \u62C9\u4F38", met: 2.5 },
  { id: "other", name: "\u5176\u4ED6\u8FD0\u52A8\uFF08\u624B\u52A8\u586B\u70ED\u91CF\uFF09", met: 0 }
];
function foodImage(foodId, label = "\u98DF\u7269", category = "\u5BB6\u5E38\u83DC") {
  const known = allFoods().find((f) => f.id === foodId);
  const rawId = (known == null ? void 0 : known.id) || foodId || "custom";
  const aliases = {
    bigpotrice: "rice",
    steamedSweetpotato: "sweetpotato",
    bigpotpepperpork: "kungpao",
    bigpotcucumberpork: "cucumber",
    bigpotkelppork: "seaweed",
    bigpotmushroompork: "mapotofu",
    bigpotcabbage: "cabbage",
    bigpotpotatopork: "eggplantpot",
    bigpotpeanutpork: "kungpao",
    bigpotpeanutpotatopork: "kungpao",
    bigpotoiltofu: "tofu",
    bigpotcrispy: "sweetpork",
    bigpotpotato: "potato",
    bigpotpepper: "kungpao",
    bigpoteggplant: "eggplant",
    bigpotcelerypork: "kungpao",
    bigpotpeas: "kungpao",
    bigpotpicklepork: "kungpao",
    bigpotfish: "fish",
    bigpotchickentip: "thigh",
    bigpotboiledpork: "kungpao",
    bigpotbeefpotato: "beef",
    bigpotmincedegg: "tomatoegg",
    bigpotmincedeggplant: "eggplant",
    bigpotgarlicpork: "kungpao",
    bigpottofupork: "tofu",
    bigpotcauliflower: "broccoli",
    bigpotbeansprout: "cabbage",
    bigpotbraisedchicken: "thigh",
    bigpotlionhead: "sweetpork",
    bigpotcabbagevermicelli: "cabbage",
    bigpotlettucepork: "kungpao",
    bigpotpumpkin: "sweetpotato",
    bigpotshreddedpotato: "potato",
    bigpotbraisedtofu: "tofu",
    bigpottomatoegg: "tomatoegg",
    bigpotertai: "cabbage",
    bigpotcucumberchicken: "kungpao",
    bigpotcabbagechili: "cabbage",
    cqnoodle: "noodle",
    cqpeaNoodle: "noodle",
    cqsuanlafen: "noodle",
    cqwonton: "dumplings",
    cqintestinenoodle: "noodle",
    cqliangmian: "noodle",
    cqtofurice: "rice",
    cqriceNoodle: "noodle",
    cqluosifen: "noodle",
    cqmaocai: "hotpot",
    cqchuanChuan: "skewer",
    cqboBoChicken: "skewer",
    cqkaoTuoPi: "scallion",
    cqzhayang: "skewer",
    cqeggCake: "cake",
    cqguokui: "pancake",
    cqwolfPotato: "potato",
    cqgrilledsausage: "sausage",
    cqbbqPork: "porkbelly",
    cqiceJelly: "jelly",
    cqliangxia: "jelly",
    beefJerky: "beef",
    seaweedSnack: "seaweedSnack",
    driedFruit: "pear",
    riceCracker: "cracker",
    eggPie: "cake",
    mochi: "ricecake",
    meatFlossBread: "mantou",
    greenBeanCake: "cookie",
    jinyunShreddedChicken: "chicken",
    jinyunMouthwateringChicken: "thigh",
    jinyunTomatoChicken: "hotpot",
    jinyunRattanChicken: "hotpot",
    jinyunChickenSoupMouthwatering: "thigh",
    jinyunChickenSoupPepper: "thigh",
    xijieGrilledChicken: "thigh",
    xijieChickenFeet: "thigh",
    xijieFriedPork: "sweetpork",
    xijieTripes: "hotpot",
    xijieDuckIntestine: "hotpot",
    xijieSkewerMix: "skewer",
    cqMeicaiPorkPie: "pancake",
    cqbbqPork: "skewer",
    cqchuanChuan: "skewer",
    cqboBoChicken: "skewer"
  };
  const id = aliases[rawId] || rawId;
  const cat = (known == null ? void 0 : known.cat) || category;
  const shell = (body2, bg = "#f3efe3") => `<svg class="food-art" viewBox="0 0 56 56" role="img" aria-label="${esc((known == null ? void 0 : known.name) || label)}"><rect x="1" y="1" width="54" height="54" rx="15" fill="${bg}"/>${body2}</svg>`;
  const plate = (food) => `<ellipse cx="28" cy="42" rx="19" ry="4" fill="#bda98c" opacity=".2"/><ellipse cx="28" cy="34" rx="20" ry="13" fill="#fffdf6" stroke="#d7cdbb" stroke-width="1.5"/><ellipse cx="28" cy="32" rx="15" ry="8.5" fill="#f4eee0"/>${food}`;
  const bowl = (food, liquid = "#f7f3e9") => `<ellipse cx="28" cy="43" rx="18" ry="3.5" fill="#bda98c" opacity=".2"/><ellipse cx="28" cy="27" rx="18" ry="10" fill="#fffdf7" stroke="#d7cdbb" stroke-width="1.4"/><ellipse cx="28" cy="27" rx="14" ry="6.5" fill="${liquid}"/>${food}<path d="M11 29c1 9 7 14 17 14s16-5 17-14" fill="#fffdf7" stroke="#d7cdbb" stroke-width="1.5"/><path d="M17 38c5 3 17 3 22 0" fill="none" stroke="#ebe2d2" stroke-width="1.2"/>`;
  const contents = (colors) => colors.map((color, i) => `<circle cx="${19 + i % 4 * 6}" cy="${24 + Math.floor(i / 4) * 5}" r="2.1" fill="${color}"/>`).join("");
  const produce = {
    apple: `<path d="M28 16c-5-5-13-1-14 7-2 11 6 20 13 20 2 0 3-1 5-1s4 1 6 0c6-3 10-11 8-19-2-8-10-12-15-7-1 1-2 1-3 0Z" fill="#e95d4f" stroke="#bb473f" stroke-width="1.5"/><path d="M28 17c1-5 4-8 8-8" fill="none" stroke="#705137" stroke-width="2.2" stroke-linecap="round"/><path d="M31 12c4-5 10-4 11-3-1 5-5 7-10 6" fill="#7da86d"/>`,
    banana: `<path d="M12 17c7 16 18 22 31 11-5 13-18 18-28 9-7-6-9-13-3-20Z" fill="#f3d15f" stroke="#d0a63f" stroke-width="1.5"/><path d="M16 20c6 11 15 15 24 10" fill="none" stroke="#fff0a3" stroke-width="2"/><path d="m11 15 4 1m27 12 4 1" stroke="#7e6541" stroke-width="2" stroke-linecap="round"/>`,
    orange: `<circle cx="28" cy="29" r="16" fill="#f39238" stroke="#d87926" stroke-width="1.5"/><path d="M28 13c2-4 6-5 9-4-1 4-4 6-8 6" fill="#79a762"/><path d="M19 21c4-5 11-7 16-4m-16 20c6 4 13 3 18-1" fill="none" stroke="#ffc26e" stroke-width="2" stroke-linecap="round"/>`,
    grapes: `${Array.from({ length: 10 }, (_, i) => `<circle cx="${22 + i % 3 * 7}" cy="${21 + Math.floor(i / 3) * 6}" r="5" fill="${i % 2 ? "#8873b9" : "#a28bc9"}" stroke="#75639e" stroke-width=".8"/>`).join("")}<path d="M27 16c1-6 5-8 9-8m-7 7c-2-4-6-4-8-2 2 4 5 5 8 4" fill="none" stroke="#628555" stroke-width="2"/>`,
    watermelon: `<path d="M11 24a18 18 0 0 0 34 0Z" fill="#5a9a61"/><path d="M15 24a14 14 0 0 0 26 0Z" fill="#f48777"/><path d="M18 24a10 10 0 0 0 20 0Z" fill="#ef7770"/><g fill="#6d4937"><ellipse cx="23" cy="30" rx="1.2" ry="2"/><ellipse cx="30" cy="34" rx="1.2" ry="2"/><ellipse cx="35" cy="29" rx="1.2" ry="2"/></g>`,
    pear: `<path d="M28 13c-1 7-2 9-8 13-9 6-8 20 1 24 5 2 13 2 18-1 9-5 7-18-2-23-5-3-6-6-6-13Z" fill="#c9d36e" stroke="#a6ad50" stroke-width="1.5"/><path d="M29 14c1-4 4-6 7-6" stroke="#705137" stroke-width="2" stroke-linecap="round"/><path d="M19 34c2-4 5-5 7-5" stroke="#e3e99b" stroke-width="2" stroke-linecap="round"/>`,
    strawberry: `<path d="M13 22c-2 11 8 25 15 27 7-2 17-16 15-27-3-8-11-7-15-4-4-3-12-4-15 4Z" fill="#e65753" stroke="#bb3d3c" stroke-width="1.5"/><path d="m28 19-8-7 1 9-9-1 7 6 9-4 9 4 7-6-9 1 1-9Z" fill="#74a75f"/><g fill="#ffe6a5"><circle cx="21" cy="30" r="1"/><circle cx="31" cy="30" r="1"/><circle cx="26" cy="38" r="1"/><circle cx="35" cy="37" r="1"/></g>`,
    kiwi: `<ellipse cx="28" cy="29" rx="18" ry="16" fill="#9c744f" stroke="#795638" stroke-width="1.5"/><ellipse cx="28" cy="29" rx="15" ry="13" fill="#91bc61"/><ellipse cx="28" cy="29" rx="6" ry="5" fill="#f4eed0"/>${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${28 + 10 * Math.cos(i * Math.PI / 5)}" cy="${29 + 8 * Math.sin(i * Math.PI / 5)}" rx=".9" ry="1.7" fill="#4f4937"/>`).join("")}`,
    mango: `<path d="M14 31c0-12 13-20 25-15 10 4 8 17-1 24-11 9-24 4-24-9Z" fill="#f4ae4e" stroke="#cd8134" stroke-width="1.5"/><path d="M28 15c0-5 5-8 11-6-1 5-5 8-11 8" fill="#73a461"/><path d="M18 30c2-7 8-11 14-11" fill="none" stroke="#ffce7a" stroke-width="2"/>`,
    pineapple: `<path d="M17 23h22l2 14-7 10H22l-7-10Z" fill="#e9bb50" stroke="#ba8f35" stroke-width="1.5"/><path d="m28 24-8-13 8 4 2-9 3 10 9-5-7 13" fill="#72a65b"/><path d="m17 27 22 13m-22 0 22-13m-20 5 18 10m-17 0 18-10" stroke="#c99538" stroke-width="1.3"/>`,
    peach: `<path d="M28 18c-12-8-22 1-19 13 2 10 10 16 19 16s17-6 19-16c3-12-7-21-19-13Z" fill="#f2a572" stroke="#d77b62" stroke-width="1.5"/><path d="M28 18c4-7 9-7 14-5-2 5-7 8-14 8" fill="#79a45f"/><path d="M29 20c-6 6-6 16 0 24" fill="none" stroke="#dd7d69" stroke-width="1.7"/>`,
    blueberry: `${[[19, 23], [30, 20], [39, 28], [20, 36], [31, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#6978ad" stroke="#505f94" stroke-width="1"/><circle cx="${x}" cy="${y}" r="2" fill="#9aa6ca"/>`).join("")}`,
    plum: `<path d="M28 15c-10-6-19 4-18 16 1 10 7 16 18 16s17-6 18-16c1-12-8-22-18-16Z" fill="#855d9c" stroke="#684b80" stroke-width="1.5"/><path d="M28 17c2-6 5-8 10-8" fill="none" stroke="#70513c" stroke-width="2"/><path d="M18 28c1-5 4-8 7-9" fill="none" stroke="#b895c1" stroke-width="2"/>`,
    cherry: `<path d="M20 29c-7-9-7-17 5-22m14 22c5-11 0-18-14-22" fill="none" stroke="#6b8b54" stroke-width="2"/><circle cx="19" cy="34" r="10" fill="#d7474c" stroke="#ac343f" stroke-width="1.3"/><circle cx="39" cy="34" r="10" fill="#cb3c45" stroke="#a82d3a" stroke-width="1.3"/><path d="M25 8c4-4 9-4 12-2-2 4-6 6-11 5" fill="#7aa45b"/>`,
    tangerine: `<circle cx="28" cy="30" r="16" fill="#f0a045" stroke="#d37d2e" stroke-width="1.5"/><path d="M28 14c3-5 8-5 12-3-2 4-6 6-12 6" fill="#77a65b"/><path d="M18 28c5-3 15-3 20 0m-20 7c5 3 15 3 20 0" fill="none" stroke="#ffc67c" stroke-width="1.5"/>`,
    cantaloupe: `<path d="M11 26a17 17 0 0 0 34 0Z" fill="#d6b880" stroke="#a68c5b" stroke-width="1.5"/><path d="M15 26a13 13 0 0 0 26 0Z" fill="#f4b96e"/><path d="M25 29c2 3 4 3 6 0" fill="none" stroke="#fbe1a4" stroke-width="2"/>`,
    papaya: `<path d="M12 29c0-10 7-17 16-17s16 7 16 17-7 17-16 17-16-7-16-17Z" fill="#e8a15d" stroke="#b97842" stroke-width="1.5"/><path d="M16 29c0-8 5-13 12-13s12 5 12 13-5 13-12 13-12-5-12-13Z" fill="#f7c476"/><ellipse cx="28" cy="29" rx="7" ry="11" fill="#6d503a"/><g fill="#3e332d"><circle cx="25" cy="24" r="1.3"/><circle cx="30" cy="27" r="1.3"/><circle cx="27" cy="33" r="1.3"/></g>`,
    lychee: `${[[21, 25], [35, 29], [25, 39]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d98a7c" stroke="#b66661" stroke-width="1.3"/><path d="M${x - 3} ${y - 2}l4 2-2 3" fill="none" stroke="#f2b6a2" stroke-width="1.2"/>`).join("")}<path d="M27 17c1-5 5-8 10-8" fill="none" stroke="#668f51" stroke-width="2"/>`,
    pomelo: `<circle cx="28" cy="29" r="19" fill="#e8d985" stroke="#aaa65e" stroke-width="1.5"/><circle cx="28" cy="29" r="15" fill="#fff7dd"/><circle cx="28" cy="29" r="12" fill="#f8bba4"/><circle cx="28" cy="29" r="2" fill="#fff2db"/>${Array.from({ length: 8 }, (_, i) => `<path d="M28 29l${(28 + 12 * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(29 + 12 * Math.sin(i * Math.PI / 4)).toFixed(1)}" stroke="#fff2db" stroke-width="1.5"/>`).join("")}<path d="M28 10c2-4 6-6 10-4-1 4-5 7-10 7" fill="#82a963"/>`,
    tomato: `<path d="M28 17c-10-7-19 1-17 13 1 9 7 15 17 15s16-6 17-15c2-12-7-20-17-13Z" fill="#ef6952" stroke="#c34e41" stroke-width="1.5"/><path d="m28 18-2-8 5 5 7-4-3 7 7 2-9 1-5 6-1-7-8 1Z" fill="#75a65e"/>`,
    cucumberraw: `<path d="M15 13c6-5 19-4 25 2 5 5 4 18-2 24-6 6-19 5-25-1-6-6-5-19 2-25Z" fill="#8fbd68" stroke="#66904d" stroke-width="1.5"/><path d="M18 19c6-4 15-4 20 1" fill="none" stroke="#c8df9b" stroke-width="3" stroke-linecap="round"/><g fill="#e6e7a4"><circle cx="23" cy="30" r="1.2"/><circle cx="30" cy="34" r="1.2"/><circle cx="35" cy="27" r="1.2"/></g>`,
    lettuce: `<path d="M29 14c-5-9-14-3-12 4-9-3-12 7-5 12-6 7 3 14 9 10 2 9 12 8 14 1 8 5 15-4 10-10 7-6 0-15-7-13-1-8-11-11-15-4Z" fill="#85ad69" stroke="#668d52" stroke-width="1.5"/><path d="M28 17v24m0-16-8-6m8 13 9-8m-9 15-7-5" fill="none" stroke="#c7dba1" stroke-width="2" stroke-linecap="round"/>`
  };
  const veggie = {
    rawCarrot: '<path fill="#f68b36" d="M9 46Q16 17 30 14Q45 17 42 26Q31 39 9 46"/><path stroke="#568848" stroke-width="5" d="M36 19L39 8M37 20L48 15"/>',
    rawPepper: '<path stroke="#598249" stroke-width="5" d="M27 20Q27 7 36 9"/><path fill="#e45637" d="M28 16C8 6 7 43 21 46L29 44C47 52 53 7 28 16"/>',
    rawMushroom: '<path fill="#e2c59d" d="M22 25L18 44Q28 50 38 44L34 25Z"/><ellipse fill="#805438" cx="28" cy="27" rx="20" ry="6"/><path fill="#b5865b" d="M8 27C10 3 53 3 48 27Z"/>',
    rawCauli: '<path fill="#70a65a" d="M6 26Q28 36 50 26Q35 55 21 46Z"/><path fill="#ffeac5" d="M11 34C1 25 9 15 17 17C18 5 35 6 37 16C49 14 53 29 43 34Q28 40 11 34"/>',
    rawAsparagus: '<path stroke="#70a25e" stroke-width="5" d="M10 38L33 11M16 42L39 15M22 46L45 19"/><path stroke="#446b39" stroke-width="6" d="M30 14L34 9M36 18L40 13M42 22L46 17"/>',
    rawOnion: '<path fill="#b07aab" d="M28 6C26 18 9 17 9 32C10 52 46 52 47 32C47 17 30 18 28 6"/><path fill="none" stroke="#e8c1dc" stroke-width="2" d="M26 16Q8 35 26 45M31 17Q45 36 31 45"/>'
  };
  let body = produce[id] || veggie[id];
  if (!body && id === "dryOats") body = `<path d="M15 42c5-5 20-6 27 0" fill="#ead6ac" stroke="#b99b66" stroke-width="1.4"/>${[[19, 27], [28, 23], [37, 28], [23, 36], [32, 35]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#d8b778" stroke="#a98551" stroke-width="1" transform="rotate(-25 ${x} ${y})"/>`).join("")}`;
  if (!body && id === "tomatoRiceNoodle") body = bowl(`<path d="M17 26c5-6 17 6 22-1M18 30c6-5 15 5 21 0" fill="none" stroke="#e8bf79" stroke-width="2"/><circle cx="23" cy="22" r="4" fill="#e26b57"/><circle cx="34" cy="27" r="3" fill="#e26b57"/><path d="m27 29 3-3m-13 0 3 2" stroke="#77a767" stroke-width="2"/>`, "#e5a277");
  if (!body && id === "seaweed") body = `<path d="M13 14c7-4 10 4 17 0s10 1 14-1v28c-7 4-10-4-17 0s-10-1-14 1Z" fill="#33483a" stroke="#25392c" stroke-width="1.5"/><path d="M17 18v18m7-16v20m7-21v19m7-18v17" stroke="#82916a" stroke-width="2" opacity=".8"/><path d="M15 26c8-4 15 5 26 0" fill="none" stroke="#5f7651" stroke-width="1.5"/>`;
  if (!body && id === "seaweedSnack") body = `<path d="m16 14 25 2 1 27-26-2Z" fill="#31483b" stroke="#21372c" stroke-width="1.5"/><path d="m20 20 17 1m-17 6 18 1m-17 6 16 1" stroke="#64795b" stroke-width="1.2"/><path d="M18 17v22" stroke="#8e9a70" stroke-width="1.5"/>`;
  if (!body && id === "skewer") body = `<path d="m13 41 29-28" stroke="#b17a45" stroke-width="2.5" stroke-linecap="round"/><path d="m16 34 6-6 6 5-5 6Zm10-10 6-6 6 5-5 6Zm-4 17 5-6 7 5-5 5Z" fill="#d98058" stroke="#ae5c42" stroke-width="1.2"/><circle cx="23" cy="29" r="2" fill="#83a45f"/><circle cx="33" cy="20" r="2" fill="#f1c761"/>`;
  if (!body && ["rice", "friedrice", "porridge", "millet", "noodle", "instant", "oatmeal", "wonton", "beefnoodle", "hotpot"].includes(id)) {
    const noodles = ["noodle", "instant", "beefnoodle"].includes(id);
    const liquid = id === "hotpot" ? "#d87547" : id === "beefnoodle" ? "#9d704a" : id === "millet" ? "#efd783" : id === "porridge" ? "#eee4c6" : id === "oatmeal" ? "#ddc697" : "#f3ead5";
    const top = noodles ? `<path d="M17 25c2-7 5 7 8 0s6 7 9 0 5 5 7 1M18 29c3-5 5 5 8 0s6 5 9 0 5 3 7 0" fill="none" stroke="#e6b85c" stroke-width="2" stroke-linecap="round"/>${id === "beefnoodle" ? '<path d="M18 21h8v5h-8zm13-1h8v6h-8z" fill="#8e5338"/>' : ""}` : id === "wonton" ? `<path d="M15 26c2-5 7-7 11-4-1 5-5 8-10 7Zm13 6c2-6 8-8 12-4-1 6-6 8-11 7Z" fill="#f4e3bf" stroke="#c8b28c" stroke-width="1.2"/><path d="M22 21c2-4 7-5 10-2-1 4-4 6-8 5Z" fill="#fff4d7" stroke="#c8b28c" stroke-width="1.2"/>` : id === "friedrice" ? `${contents(["#ecc257", "#d1a448", "#8dad5f", "#e6cb77", "#de6d52", "#d7b75a", "#7fa565", "#e8d17d"])}` : id === "rice" ? `<path d="M15 28c2-8 9-12 13-12s11 4 13 12" fill="#fffdf2"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${19 + i * 2.4} 21l2.6 1" stroke="#d8d0bf" stroke-width=".8"/>`).join("")}` : id === "hotpot" ? `${contents(["#c75a38", "#78a45e", "#e2bf63", "#b9543e", "#7d985c", "#cf7a41", "#f0d986", "#ce5948"])}` : `${contents(id === "millet" ? ["#debc55", "#efd472", "#b99a40", "#e8ce73", "#d2aa3d", "#f0d77b"] : id === "oatmeal" ? ["#b18a55", "#d1b079", "#9c754c", "#d9c08e", "#927146"] : ["#e2d5b4", "#f8efda", "#cdbb95", "#efe5ce", "#d6c6a7"])}`;
    body = bowl(top, liquid);
  }
  if (!body && ["mantou", "baozi", "vegbun", "dumplings", "scallion", "pancake", "sweetpotato", "corn", "potato", "ricecake", "frieddough", "zongzi"].includes(id)) {
    const art = {
      mantou: `<ellipse cx="28" cy="31" rx="15" ry="12" fill="#f5e2bb" stroke="#d0b98d" stroke-width="1.5"/><path d="M15 31c1-9 7-15 13-15s12 6 13 15c-8-4-18-4-26 0Z" fill="#fff4d7" stroke="#d9c49b"/><path d="M20 27c4-4 12-5 16-1" fill="none" stroke="#fffdf2" stroke-width="2"/>`,
      baozi: `<path d="M12 34c0-10 7-16 16-16s16 6 16 16c0 8-7 12-16 12s-16-4-16-12Z" fill="#fff4d9" stroke="#d8c298" stroke-width="1.5"/><path d="m28 18-3 5 4-2-1 5 4-4 3 3 1-5" fill="none" stroke="#d6be91" stroke-width="1.5"/>`,
      vegbun: `<path d="M12 34c0-10 7-16 16-16s16 6 16 16c0 8-7 12-16 12s-16-4-16-12Z" fill="#ebefc9" stroke="#b9c28b" stroke-width="1.5"/><path d="m28 18-3 5 4-2-1 5 4-4 3 3 1-5" fill="none" stroke="#9eaa71" stroke-width="1.5"/>`,
      dumplings: `<path d="M9 34c0-7 8-13 15-12-1 7-7 14-15 12Zm15 9c0-8 8-15 16-14 0 8-8 15-16 14Zm8-20c3-7 12-9 18-4-2 7-10 10-18 4Z" fill="#fff2d4" stroke="#d2b98c" stroke-width="1.5"/><path d="m14 29 5 2m9 5 5 2m8-15 4 3" stroke="#d9c7a4" stroke-width="1.1"/>`,
      scallion: `<ellipse cx="28" cy="31" rx="17" ry="14" fill="#d8a14d" stroke="#a97331" stroke-width="1.5"/><ellipse cx="28" cy="31" rx="12" ry="9" fill="#e8bc68" stroke="#bd8439" stroke-width="1.2"/><ellipse cx="28" cy="31" rx="7" ry="4.5" fill="#dca44d"/><path d="M17 28c5-7 17-7 22 0" fill="none" stroke="#f2d28b" stroke-width="2"/>`,
      pancake: `<ellipse cx="28" cy="32" rx="17" ry="12" fill="#d8a453" stroke="#a97539" stroke-width="1.5"/><ellipse cx="28" cy="30" rx="12" ry="7" fill="#f0d17e"/><ellipse cx="28" cy="30" rx="7" ry="4" fill="#f6e8ad"/><path d="M16 37c7 5 18 5 24 0" fill="none" stroke="#bc7d39" stroke-width="1.5"/>`,
      sweetpotato: `<path d="M12 32c0-9 8-17 17-15 4 1 8 6 13 7 6 2 4 12-2 16-8 6-28 3-28-8Z" fill="#c7784f" stroke="#965239" stroke-width="1.5"/><path d="M18 24c6-4 13-4 19 0m-20 12c5 3 12 4 18 2" fill="none" stroke="#efb379" stroke-width="2" stroke-linecap="round"/>`,
      corn: `<path d="M20 12c-5 5-7 20-4 29 2 6 7 8 12 5V13c-3-3-6-4-8-1Z" fill="#e9c94f" stroke="#bd9a37" stroke-width="1.4"/><path d="M28 13c4-4 8-4 10 0 4 8 5 21 2 28-2 6-7 8-12 5Z" fill="#f2d65e" stroke="#bd9a37" stroke-width="1.4"/><path d="M16 37c-4-4-6-2-5 2 2 6 7 10 13 10m16-13c5-5 8-2 6 3-2 5-6 8-11 9" fill="#77a35d"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${20 + i * 2.5} 19l1 2" stroke="#fff0a5" stroke-width="1"/>`).join("")}`,
      potato: `<path d="M13 31c-2-10 6-18 16-17 8 1 16 6 15 15-1 10-7 17-17 16-8-1-13-6-14-14Z" fill="#c89561" stroke="#97704b" stroke-width="1.5"/><circle cx="21" cy="25" r="1.4" fill="#76583e"/><circle cx="35" cy="34" r="1.4" fill="#76583e"/><circle cx="29" cy="21" r="1" fill="#76583e"/>`,
      ricecake: `<ellipse cx="20" cy="29" rx="9" ry="6" fill="#fff5d9" stroke="#d7c9a7" stroke-width="1.3"/><ellipse cx="34" cy="24" rx="9" ry="6" fill="#f1e2bc" stroke="#ccb98d" stroke-width="1.3"/><ellipse cx="34" cy="37" rx="9" ry="6" fill="#fff5d9" stroke="#d7c9a7" stroke-width="1.3"/><path d="M13 28h14m13-5h-12m14 13H29" stroke="#fdfaf0" stroke-width="1.4"/>`,
      frieddough: `<path d="M15 13c-3 0-5 3-4 6l6 24c1 4 5 5 8 2l-5-28c-1-3-2-4-5-4Zm17 0c-3 0-4 2-4 5l2 26c3 3 7 2 8-2l-1-24c0-3-2-5-5-5Z" fill="#d89139" stroke="#ae6b25" stroke-width="1.5"/><path d="m14 20 5-1m-1 9 5-1m9-6 5-1m-4 12 4-1" stroke="#f3ba65" stroke-width="2"/>`,
      zongzi: `<path d="m28 10 18 30-18 7L10 40Z" fill="#77a466" stroke="#537c50" stroke-width="1.5"/><path d="M28 12v32M12 40l16-9 17 9" fill="none" stroke="#d1d88a" stroke-width="1.5"/><path d="m25 30 4-6 5 6-4 6Z" fill="#e9d49d"/>`
    };
    body = art[id];
  }
  if (!body && ["tomatoegg", "mapotofu", "tofu", "broccoli", "cabbage", "cucumber", "eggplant", "kungpao", "sweetpork", "twicepork", "fish", "eggplantpot", "ricebowl", "sushi"].includes(id)) {
    const vegetables = {
      tomatoegg: `<path d="M13 26c2-7 9-8 14-2 4-6 12-5 15 1 3 7-5 12-13 12s-18-4-16-11Z" fill="#f0c65d"/><path d="M15 22c3-6 8-7 13-3l-4 9-11 1Zm17-3c4-5 10-3 12 2l-8 8-7-4Z" fill="#e96a53"/><path d="m20 24 4 2m11-2 4 2" stroke="#fff2b7" stroke-width="2"/>`,
      mapotofu: `${contents(["#ead9b0", "#e8d8b2", "#d55c43", "#bd4c38", "#d2b389", "#df6849", "#77a55b"])}<path d="M15 19h7v6h-7zm11-3h8v7h-8zm8 13h7v6h-7z" fill="#f1dfb9" stroke="#c3ab80" stroke-width="1"/>`,
      tofu: `<path d="m14 22 8-5 9 4-8 5Zm13-5 8-4 8 5-8 5Zm-9 15 8-5 9 4-8 6Z" fill="#f3e7c9" stroke="#ccb98f" stroke-width="1.3"/><path d="m23 26 8-5v8l-8 5Zm12 1 8-5v8l-8 5Z" fill="#e6d5ad"/>`,
      broccoli: `<path d="m25 27-4 17h13l-5-17Z" fill="#91b866"/><circle cx="20" cy="22" r="9" fill="#5c9b58"/><circle cx="31" cy="18" r="11" fill="#6ca65b"/><circle cx="39" cy="25" r="8" fill="#4f8f53"/><circle cx="26" cy="26" r="8" fill="#75aa61"/>`,
      cabbage: `<path d="M28 13c-8-8-16 1-12 7-10-1-11 11-3 13-4 8 6 13 12 7 5 8 15 3 14-3 9 0 11-12 3-15 2-8-7-13-14-9Z" fill="#83ae6b" stroke="#638d54" stroke-width="1.5"/><path d="m28 16-1 24m0-15-8-7m8 14 9-9m-9 13-6-5" stroke="#cfdda6" stroke-width="2" fill="none"/>`,
      cucumber: `<circle cx="20" cy="24" r="10" fill="#7cab61"/><circle cx="36" cy="30" r="11" fill="#91bc72"/><circle cx="20" cy="24" r="6" fill="#d9e8ac"/><circle cx="36" cy="30" r="7" fill="#d9e8ac"/><g fill="#a9b66b"><circle cx="18" cy="22" r="1"/><circle cx="22" cy="25" r="1"/><circle cx="34" cy="28" r="1"/><circle cx="38" cy="32" r="1"/></g>`,
      eggplant: `<path d="M16 17c9-6 22 0 23 10 1 9-10 17-18 15-9-1-13-17-5-25Z" fill="#9273ad" stroke="#6f578a" stroke-width="1.5"/><path d="m16 17-5-4 1 7-5 4 9 1 4-7Z" fill="#77a05b"/><path d="M18 22c-4 5-3 13 2 16" fill="none" stroke="#c0a9d3" stroke-width="2"/>`,
      kungpao: `<path d="M15 24c1-6 8-7 11-2 4-5 11-4 12 1 6 0 8 7 3 10-7 5-24 5-29-1-2-3 0-6 3-8Z" fill="#b9784c"/><path d="M17 23 23 19l5 5-5 5Zm15 6 6-4 5 5-5 4Z" fill="#d69a62"/><circle cx="20" cy="33" r="2.3" fill="#c73e32"/><circle cx="34" cy="21" r="2" fill="#d2ad53"/><circle cx="28" cy="34" r="2" fill="#77a45a"/>`,
      sweetpork: `<rect x="15" y="20" width="10" height="9" rx="3" fill="#e99a45" transform="rotate(-15 20 24)"/><rect x="29" y="16" width="11" height="9" rx="3" fill="#efad56" transform="rotate(14 34 20)"/><rect x="21" y="31" width="11" height="9" rx="3" fill="#e8853e" transform="rotate(10 26 35)"/><path d="M13 37c10 5 21 4 30-1" stroke="#a55235" stroke-width="2"/>`,
      twicepork: `<path d="M13 23c7-5 13-5 20 0l-3 5c-7-4-11-4-16 0Zm7 10c7-5 13-5 20 0l-3 5c-7-4-11-4-16 0Z" fill="#ce7b68" stroke="#9f5c50" stroke-width="1"/><path d="m15 23 4 1m4 0 5 1m4 9 4 1m4 0 4 1" stroke="#f0d0b4" stroke-width="2"/>`,
      fish: `<path d="M11 29c9-13 25-14 35-2-10 13-26 14-35 2Z" fill="#d99a59" stroke="#a8733f" stroke-width="1.5"/><path d="m12 29-6-8 1 16 5-8Z" fill="#c1834b"/><circle cx="37" cy="26" r="1.6" fill="#473a30"/><path d="M18 29c5-4 10-5 15-4" stroke="#f2c27a" stroke-width="2"/>`,
      eggplantpot: `<path d="m13 23 9-7 9 5-8 8Zm16 13 9-7 9 5-8 8Z" fill="#9d7db4"/><path d="m16 32 8-6 9 4-8 7Zm15-15 8-6 9 5-8 7Z" fill="#d5a25c"/><path d="M18 20 13 17m25-5 4-5" stroke="#6f995b" stroke-width="2"/>`,
      ricebowl: `<path d="M15 28c1-8 7-13 13-13 8 0 13 6 14 13Z" fill="#fff6dc"/><path d="M12 29c7-3 26-3 33 0l-3 9c-1 5-25 5-27 0Z" fill="#efc75d" stroke="#bd9844" stroke-width="1.3"/><rect x="18" y="24" width="8" height="7" rx="2" fill="#bd7040"/><rect x="30" y="20" width="8" height="8" rx="2" fill="#a95c39"/><circle cx="25" cy="34" r="2" fill="#e9e1c2"/>`,
      sushi: `<path d="M12 24c5-7 11-7 16 0v13c-5 7-11 7-16 0Zm18 0c5-7 11-7 16 0v13c-5 7-11 7-16 0Z" fill="#253b32" stroke="#172820" stroke-width="1.2"/><path d="M15 25c3-3 7-3 10 0v10c-3 3-7 3-10 0Zm18 0c3-3 7-3 10 0v10c-3 3-7 3-10 0Z" fill="#fff1d0"/><circle cx="20" cy="30" r="3" fill="#e88165"/><circle cx="38" cy="30" r="3" fill="#e88165"/>`
    };
    const inner = vegetables[id];
    body = plate(inner);
  }
  if (!body && ["chicken", "thigh", "porklean", "porkbelly", "beef", "fishplain", "egg", "friedegg", "soy", "tofumilk", "sausage", "luncheon", "shrimp"].includes(id)) {
    const meat = {
      chicken: `<path d="M13 25c1-8 9-12 17-8 7 3 12 12 8 18-4 7-17 9-23 3-4-4-4-9-2-13Z" fill="#d99a63" stroke="#ad734b" stroke-width="1.5"/><path d="m19 24 15 12m-16-5 12-10" stroke="#f0c791" stroke-width="2"/>`,
      thigh: `<path d="M17 20c6-7 17-5 20 2 4 8-2 16-10 17l-6 7-5-4 5-6c-7-3-9-10-4-16Z" fill="#d99a63" stroke="#ad734b" stroke-width="1.5"/><path d="m20 26 12 7" stroke="#f0c791" stroke-width="2"/>`,
      porklean: `<path d="M14 25c2-8 10-11 20-8 7 2 10 10 6 16-4 8-18 10-25 3-3-3-3-7-1-11Z" fill="#ca8274" stroke="#9f5e55" stroke-width="1.5"/><path d="M19 22c6-3 13-2 18 2m-19 8c6 4 13 4 19 0" fill="none" stroke="#efd2b7" stroke-width="2"/>`,
      porkbelly: `<path d="M13 19h30v7H13z" fill="#dc8e7d"/><path d="M13 26h30v7H13z" fill="#f0d7bd"/><path d="M13 33h30v7H13z" fill="#c77669"/><path d="M15 21h26m-26 11h26" stroke="#f3c9ae" stroke-width="2"/>`,
      beef: `<path d="M12 26c4-10 15-12 24-7 8 5 7 16-1 20-9 5-22 1-24-7-1-2 0-4 1-6Z" fill="#9d5e4b" stroke="#744535" stroke-width="1.5"/><path d="m18 22 5 14m6-17 5 16" stroke="#e5ac72" stroke-width="2"/>`,
      fishplain: `<path d="M10 29c9-13 26-14 37 0-11 14-28 13-37 0Z" fill="#d0d5ca" stroke="#849083" stroke-width="1.5"/><path d="m11 29-6-8 1 16 5-8Z" fill="#b7c0b3"/><circle cx="37" cy="26" r="1.7" fill="#4e534b"/><path d="m20 29 7-5 8 5-8 5Z" fill="#eef0e8"/>`,
      egg: `<path d="M28 12c-8 0-14 14-14 22 0 8 6 12 14 12s14-4 14-12c0-8-6-22-14-22Z" fill="#fffaf0" stroke="#d9cdb7" stroke-width="1.5"/><path d="M18 30c3-7 16-8 20 0 3 6-1 11-9 11-9 0-14-5-11-11Z" fill="#f0cf69"/><path d="M21 30c2-3 6-4 9-4" stroke="#f8e8a4" stroke-width="2"/>`,
      friedegg: `<path d="M13 28c-4-7 2-12 8-8 4-8 13-6 14 0 8-2 12 4 7 10 5 7-2 12-8 8-6 6-14 3-14-2-7 2-12-2-7-8Z" fill="#fffaf0" stroke="#d9cdb7" stroke-width="1.5"/><circle cx="29" cy="29" r="8" fill="#efc950"/><circle cx="26" cy="26" r="2" fill="#f8e68d"/>`,
      soy: `<path d="M20 14h16l2 5v25H18V19Z" fill="#f4f0df" stroke="#cfc7b4" stroke-width="1.5"/><path d="M19 27h18v15H19Z" fill="#e6d8b4"/><path d="M24 10h8v5h-8Z" fill="#85a777"/><path d="M23 31h10" stroke="#fff8e9" stroke-width="2"/>`,
      tofumilk: `<rect x="15" y="20" width="12" height="12" rx="2" fill="#f5e9ca" stroke="#cdbb94"/><rect x="29" y="25" width="13" height="13" rx="2" fill="#fff5dc" stroke="#cdbb94"/><path d="M17 17h10v5H17Z" fill="#fbf2dc"/>`,
      sausage: `<path d="M13 30c0-6 6-10 15-10s15 4 15 10-6 10-15 10-15-4-15-10Z" fill="#d67d69" stroke="#a3534b" stroke-width="1.5"/><path d="m14 27-4-2m5 10-5 2m34-10 4-2m-5 10 5 2" stroke="#a3534b" stroke-width="2" stroke-linecap="round"/><path d="M20 26c4-3 12-3 16 0" stroke="#efb19b" stroke-width="2"/>`,
      luncheon: `<path d="M14 22c0-5 6-8 14-8s14 3 14 8v18H14Z" fill="#cbd7d2" stroke="#85948c" stroke-width="1.5"/><ellipse cx="28" cy="22" rx="14" ry="6" fill="#e18d7e" stroke="#a86259" stroke-width="1.5"/><path d="M18 34h20" stroke="#fff1d9" stroke-width="2"/>`,
      shrimp: `<path d="M17 17c10-5 22 2 20 11-1 7-9 12-16 8-5-3-7-9-4-13 3-3 9-1 9 3 0 2-2 3-4 2" fill="none" stroke="#e98169" stroke-width="6" stroke-linecap="round"/><path d="m16 17-4-4m7 2-1-5m6 6 2-5" stroke="#b9574b" stroke-width="1.8"/><circle cx="34" cy="21" r="1.5" fill="#4d4038"/>`
    };
    const item = meat[id === "tofumilk" ? "tofumilk" : id];
    body = item ? plate(item) : "";
  }
  if (!body && ["chips", "spicystrips", "choc", "cookie", "cracker", "cake", "eggroll", "nuts", "sunflower", "popcorn", "icecream", "jelly"].includes(id)) {
    const snack = {
      chips: `<path d="m17 13 23 2 4 28-27-2Z" fill="#e7794f" stroke="#b94e37" stroke-width="1.5"/><path d="m21 19 14 2-1 4-14-2Zm0 8 15 2" stroke="#f8cb76" stroke-width="2"/><path d="M23 34c4-3 10-1 11 4-4 4-10 3-11-4Z" fill="#f4c552"/>`,
      spicystrips: `<path d="m16 13 24 1 3 29-28-2Z" fill="#d84f42" stroke="#a73832" stroke-width="1.5"/><path d="M19 22c6-4 13 5 19 1m-18 6c6-4 12 5 18 1m-18 6c6-4 12 5 18 1" fill="none" stroke="#f4a45a" stroke-width="3" stroke-linecap="round"/>`,
      choc: `<rect x="14" y="17" width="29" height="25" rx="3" fill="#704631" stroke="#4e3025" stroke-width="1.5"/><path d="M23.5 18v23m9-23v23M15 26h27m-27 8h27" stroke="#c29367" stroke-width="1.3"/><rect x="17" y="20" width="5" height="4" rx="1" fill="#987153"/>`,
      cookie: `<circle cx="28" cy="29" r="16" fill="#dba866" stroke="#ad7742" stroke-width="1.5"/><circle cx="21" cy="23" r="2" fill="#754932"/><circle cx="34" cy="22" r="2" fill="#754932"/><circle cx="28" cy="31" r="2" fill="#754932"/><circle cx="20" cy="35" r="2" fill="#754932"/><circle cx="36" cy="35" r="2" fill="#754932"/>`,
      cracker: `<rect x="14" y="16" width="27" height="27" rx="4" fill="#e8c786" stroke="#b99259" stroke-width="1.5"/><path d="M18 21h19M18 28h19M18 35h19M22 18v22m10-22v22" stroke="#f5e1b3" stroke-width="1.4"/><g fill="#a77e49"><circle cx="20" cy="24" r=".8"/><circle cx="36" cy="32" r=".8"/><circle cx="25" cy="38" r=".8"/></g>`,
      cake: `<path d="m12 34 17-18 17 18v10H12Z" fill="#f1d4ad" stroke="#bd9975" stroke-width="1.5"/><path d="M12 34h34v6H12Z" fill="#fff6e7"/><path d="m22 24 7-8 7 8Z" fill="#f7ede0"/><circle cx="29" cy="18" r="3" fill="#e76058"/><path d="m17 36 4-2 4 2 4-2 4 2 4-2 5 2" fill="none" stroke="#d78e78" stroke-width="2"/>`,
      eggroll: `<path d="M15 20c0-4 5-7 11-7s11 3 11 7v17c0 4-5 7-11 7s-11-3-11-7Z" fill="#e1ad58" stroke="#b17b3e" stroke-width="1.5"/><ellipse cx="26" cy="20" rx="11" ry="7" fill="#f1ce7d" stroke="#b17b3e" stroke-width="1.5"/><ellipse cx="26" cy="20" rx="6" ry="3.5" fill="#f7e7b5"/><path d="M17 29h18" stroke="#f5d88f" stroke-width="2"/>`,
      nuts: `<ellipse cx="20" cy="23" rx="6" ry="4" fill="#c8844c" transform="rotate(-35 20 23)"/><ellipse cx="34" cy="21" rx="6" ry="4" fill="#d5a15d" transform="rotate(30 34 21)"/><ellipse cx="28" cy="32" rx="7" ry="4.5" fill="#997249" transform="rotate(-15 28 32)"/><ellipse cx="18" cy="38" rx="5" ry="3" fill="#e1bf7a"/><ellipse cx="39" cy="38" rx="5" ry="3" fill="#be8b5a"/>`,
      sunflower: `<ellipse cx="28" cy="30" rx="15" ry="10" fill="#75614b"/><g fill="#d7b66b"><ellipse cx="19" cy="27" rx="1.8" ry="3"/><ellipse cx="24" cy="24" rx="1.8" ry="3"/><ellipse cx="30" cy="24" rx="1.8" ry="3"/><ellipse cx="36" cy="27" rx="1.8" ry="3"/><ellipse cx="20" cy="33" rx="1.8" ry="3"/><ellipse cx="26" cy="32" rx="1.8" ry="3"/><ellipse cx="33" cy="33" rx="1.8" ry="3"/><ellipse cx="38" cy="32" rx="1.8" ry="3"/></g>`,
      popcorn: `<path d="m16 29 4 15h17l4-15Z" fill="#e16c54" stroke="#b64a3c" stroke-width="1.5"/><path d="M18 29h21" stroke="#f6d97a" stroke-width="2"/><circle cx="19" cy="23" r="6" fill="#fff3ce"/><circle cx="28" cy="19" r="7" fill="#fff6d9"/><circle cx="37" cy="23" r="6" fill="#fff1c8"/><circle cx="27" cy="27" r="6" fill="#f8e6ad"/>`,
      icecream: `<path d="m18 29 10 20 11-20Z" fill="#d29b62" stroke="#a97748" stroke-width="1.5"/><path d="m21 35 13 2m-10 5 6 1" stroke="#f1d09b" stroke-width="1.4"/><path d="M16 24c-1-6 4-10 9-9 3-8 15-6 16 2 7 2 8 11 2 14-8 4-24 3-27-2-2-1-2-3 0-5Z" fill="#f5d8bd" stroke="#cba88d" stroke-width="1.5"/><circle cx="26" cy="22" r="2" fill="#d98a77"/>`,
      jelly: `<path d="M16 20h25l-3 24H19Z" fill="#ed9a8a" stroke="#bc6d68" stroke-width="1.5"/><ellipse cx="28.5" cy="20" rx="12.5" ry="5" fill="#f4c4a7" stroke="#bc6d68" stroke-width="1.5"/><path d="M22 29c4 3 9 3 13 0" fill="none" stroke="#ffd9c1" stroke-width="2"/>`
    };
    body = snack[id];
  }
  if (!body && ["yogurtfruit", "yogurtplain", "greek", "milk", "lowfatmilk", "cheese", "milkdrink"].includes(id)) {
    const dairy = {
      yogurtfruit: `<path d="M17 21h23l-3 24H20Z" fill="#fffaf0" stroke="#d0c4ad" stroke-width="1.5"/><path d="M18 29h21l-2 13H20Z" fill="#f2bfc0"/><ellipse cx="28.5" cy="21" rx="11.5" ry="4" fill="#f7d1c8" stroke="#d0c4ad" stroke-width="1.4"/><circle cx="25" cy="32" r="2" fill="#df756a"/><circle cx="32" cy="37" r="2" fill="#9e668f"/>`,
      yogurtplain: `<path d="M17 21h23l-3 24H20Z" fill="#fffaf0" stroke="#d0c4ad" stroke-width="1.5"/><path d="M19 29h20l-2 13H20Z" fill="#f1ead9"/><ellipse cx="28.5" cy="21" rx="11.5" ry="4" fill="#fff5df" stroke="#d0c4ad" stroke-width="1.4"/><path d="M23 33h11" stroke="#e0d5bd" stroke-width="2"/>`,
      greek: `<path d="M16 20h25l-3 25H19Z" fill="#fffaf0" stroke="#cfc3ac" stroke-width="1.5"/><path d="M18 28h21l-2 14H20Z" fill="#eee7d7"/><ellipse cx="28.5" cy="20" rx="12.5" ry="4.5" fill="#fff8e9" stroke="#cfc3ac" stroke-width="1.4"/>`,
      milk: `<path d="m17 17 7-7h13l5 7v29H17Z" fill="#fffaf0" stroke="#d2c8b8" stroke-width="1.5"/><path d="M17 17h25v8H17Z" fill="#83a978"/><path d="M23 32h13m-13 5h13" stroke="#c9d9c3" stroke-width="2"/><path d="m24 10 3-5h9v5" fill="#e6e0d3"/>`,
      lowfatmilk: `<path d="m17 17 7-7h13l5 7v29H17Z" fill="#fffaf0" stroke="#d2c8b8" stroke-width="1.5"/><path d="M17 17h25v8H17Z" fill="#83a9bd"/><path d="M23 32h13m-13 5h13" stroke="#cadce6" stroke-width="2"/><path d="m24 10 3-5h9v5" fill="#e6e0d3"/>`,
      cheese: `<path d="m12 37 5-18 27 5v18Z" fill="#efc852" stroke="#b99034" stroke-width="1.5"/><path d="m17 19 27 5-6 7-26 6Z" fill="#f5d96b" stroke="#b99034" stroke-width="1.5"/><circle cx="25" cy="31" r="2.5" fill="#d5a936"/><circle cx="37" cy="28" r="1.8" fill="#d5a936"/>`,
      milkdrink: `<path d="m17 17 7-7h13l5 7v29H17Z" fill="#f7f2df" stroke="#d1c6ae" stroke-width="1.5"/><path d="M17 17h25v9H17Z" fill="#e98a91"/><path d="M22 33c4-5 10-5 14 0-4 5-10 5-14 0Z" fill="#fff3de"/><circle cx="28" cy="33" r="2" fill="#df737c"/>`
    };
    body = dairy[id];
  }
  if (!body && ["cola", "sugarfreecola", "orangejuice", "lemontea", "milkTea", "latte", "sweetCoffee", "beer", "tea", "water"].includes(id)) {
    const drink = {
      cola: `<path d="M20 13h16l2 6v25H18V19Z" fill="#8d4d3b" stroke="#693c31" stroke-width="1.5"/><path d="M19 25h18v11H19Z" fill="#ed725b"/><path d="M25 11h6v4h-6Z" fill="#d4cdbd"/><circle cx="24" cy="30" r="1.5" fill="#fff1df"/><circle cx="31" cy="33" r="1.5" fill="#fff1df"/>`,
      sugarfreecola: `<path d="M20 13h16l2 6v25H18V19Z" fill="#444e5a" stroke="#303a43" stroke-width="1.5"/><path d="M19 25h18v11H19Z" fill="#7aa8ad"/><path d="M25 11h6v4h-6Z" fill="#d4cdbd"/><path d="M23 31h10" stroke="#e7f3ed" stroke-width="2"/>`,
      orangejuice: `<path d="m18 17 7-7h12l4 7v29H18Z" fill="#f7f1df" stroke="#d1c6ae" stroke-width="1.5"/><path d="M18 24h23v18H18Z" fill="#f3a542"/><circle cx="29" cy="32" r="6" fill="#ffd476"/><path d="M29 26v12m-6-6h12" stroke="#f19a31" stroke-width="1.3"/>`,
      lemontea: `<path d="M20 13h16l2 6v25H18V19Z" fill="#9a7545" stroke="#725431" stroke-width="1.5"/><path d="M19 25h18v11H19Z" fill="#d4ac5b"/><circle cx="27" cy="30" r="5" fill="#f3df9a"/><path d="M27 26v8m-4-4h8" stroke="#c3a650" stroke-width="1.2"/>`,
      milkTea: `<path d="M16 20h25l-3 26H19Z" fill="#eac28d" stroke="#b88b5b" stroke-width="1.5"/><path d="M26 20 33 9" stroke="#617a70" stroke-width="2.4"/><path d="M19 35h20l-1 8H20Z" fill="#684936"/><g fill="#3d342e"><circle cx="23" cy="39" r="2"/><circle cx="29" cy="41" r="2"/><circle cx="35" cy="38" r="2"/></g><ellipse cx="28.5" cy="20" rx="12.5" ry="4" fill="#f4d7ac" stroke="#b88b5b" stroke-width="1.3"/>`,
      latte: `<path d="M16 21h26l-3 24H19Z" fill="#b98056" stroke="#8b6044" stroke-width="1.5"/><ellipse cx="29" cy="21" rx="13" ry="5" fill="#f6ebd9" stroke="#8b6044" stroke-width="1.4"/><path d="M22 21c2-5 11-5 14 0-3 5-11 5-14 0Z" fill="#bd8e69"/><path d="M26 20c2-2 5-2 7 0-2 2-5 2-7 0Z" fill="#f9f2e6"/>`,
      sweetCoffee: `<path d="M17 21h24l-3 24H20Z" fill="#b47a4e" stroke="#8b6044" stroke-width="1.5"/><ellipse cx="29" cy="21" rx="12" ry="4.5" fill="#6e4635"/><path d="M41 25c8-2 8 11-2 11" fill="none" stroke="#8b6044" stroke-width="3"/><path d="M21 16h16" stroke="#e6c795" stroke-width="2"/>`,
      beer: `<path d="M17 18h23v28H17Z" fill="#e6b94e" stroke="#ae8034" stroke-width="1.5"/><path d="M17 18c0-5 5-7 11-7s12 2 12 7c0 4-5 6-12 6s-11-2-11-6Z" fill="#fff4d8"/><path d="M20 30h17" stroke="#f8d77d" stroke-width="2"/>`,
      tea: `<path d="M17 21h24l-3 24H20Z" fill="#cfa46c" stroke="#99754d" stroke-width="1.5"/><ellipse cx="29" cy="21" rx="12" ry="4.5" fill="#b98c55"/><path d="M22 17c-2-4 1-6 0-9m8 9c-2-4 1-6 0-9" fill="none" stroke="#d5d2bf" stroke-width="1.8" stroke-linecap="round"/>`,
      water: `<path d="M22 12h12l2 5 3 5v23H17V22l3-5Z" fill="#cce2e2" stroke="#8db1b0" stroke-width="1.5"/><path d="M20 29h16v12H20Z" fill="#a8d2d3"/><path d="M24 11h8v5h-8Z" fill="#709b9a"/><path d="M22 32c3-3 8-3 12 0" fill="none" stroke="#eefaf4" stroke-width="2"/>`
    };
    body = drink[id];
  }
  if (!body) {
    const fallback = cat === "\u996E\u6599" ? `<path d="M18 19h22l-3 26H21Z" fill="#d9a16d" stroke="#9b7049" stroke-width="1.5"/><ellipse cx="29" cy="19" rx="11" ry="4" fill="#f1d2a4"/>` : cat === "\u4E73\u54C1" ? `<path d="m17 17 7-7h13l5 7v29H17Z" fill="#fff6e7" stroke="#c9bda8" stroke-width="1.5"/><path d="M17 18h25v7H17Z" fill="#91a985"/>` : cat === "\u6C34\u679C\u852C\u83DC" ? `<circle cx="28" cy="30" r="16" fill="#8eae68"/><path d="M28 15c0-5 5-8 10-8" stroke="#658c52" stroke-width="2"/>` : `${plate(contents(["#d6a65d", "#78a268", "#c97958", "#e4c66b", "#82ad6a"]))}`;
    body = fallback;
  }
  return shell(body, cat === "\u996E\u6599" ? "#edf1e9" : cat === "\u6C34\u679C\u852C\u83DC" ? "#edf1e5" : cat === "\u96F6\u98DF" ? "#f4eee4" : "#f3efe3");
}
const today = () => {
  const d = /* @__PURE__ */ new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const initialState = { profile: null, entries: {}, activities: {}, steps: {}, customFoods: [], weights: [], recentFoods: [] };
let state = loadState();
let activeTab = "home";
const fandianTabHistory = [];
window.fandianModalHistory = [];
let fandianGoingBack = false;
let activeCategory = "\u5168\u90E8";
let searchText = "";
let selectedDate = today();
let toastTimer;
const CLOUD_SESSION_KEY = "fandian-cloud-session";
const CLOUD_META_KEY = "fandian-cloud-meta";
let cloudSession = loadCloudSession();
let cloudStatus = cloudSession ? "\u51C6\u5907\u8FDE\u63A5\u4E91\u7AEF" : "\u672A\u767B\u5F55";
let cloudBusy = false;
let cloudTimer = null;
let applyingCloudData = false;
function loadState() {
  try {
    return { ...initialState, ...JSON.parse(localStorage.getItem("fandian-state") || "{}") };
  } catch {
    return JSON.parse(JSON.stringify(initialState));
  }
}
function save() {
  localStorage.setItem("fandian-state", JSON.stringify(state));
  if (!applyingCloudData && cloudSession) scheduleCloudSync();
}
function loadCloudSession() {
  try {
    return JSON.parse(localStorage.getItem(CLOUD_SESSION_KEY) || "null");
  } catch {
    return null;
  }
}
function saveCloudSession() {
  if (cloudSession) localStorage.setItem(CLOUD_SESSION_KEY, JSON.stringify(cloudSession));
  else localStorage.removeItem(CLOUD_SESSION_KEY);
}
function cloudConfig() {
  const config = window.FANDIAN_SUPABASE || {};
  if (!config.url || !config.publishableKey) throw new Error("\u4E91\u540C\u6B65\u914D\u7F6E\u7F3A\u5C11\u9879\u76EE URL \u6216 Publishable key");
  return { url: String(config.url).replace(/\/$/, ""), key: config.publishableKey };
}
async function cloudRequest(path, { method = "GET", body, session = cloudSession, headers = {} } = {}) {
  const { url, key } = cloudConfig();
  const requestHeaders = { apikey: key, Accept: "application/json", ...headers };
  if (body !== void 0) requestHeaders["Content-Type"] = "application/json";
  if (session == null ? void 0 : session.access_token) requestHeaders.Authorization = `Bearer ${session.access_token}`;
  let response;
  try {
    response = await fetch(`${url}${path}`, { method, headers: requestHeaders, body: body === void 0 ? void 0 : JSON.stringify(body) });
  } catch {
    throw new Error("\u8FDE\u63A5\u4E91\u7AEF\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5");
  }
  const raw = await response.text();
  let data = {};
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = { message: raw };
  }
  if (!response.ok) {
    const message = String(data.msg || data.message || data.error_description || data.error || "");
    if (/invalid login credentials/i.test(message)) throw new Error("\u90AE\u7BB1\u6216\u5BC6\u7801\u4E0D\u6B63\u786E");
    if (/email not confirmed/i.test(message)) throw new Error("\u8BF7\u5148\u6253\u5F00\u90AE\u7BB1\u4E2D\u7684\u9A8C\u8BC1\u90AE\u4EF6\uFF0C\u518D\u767B\u5F55");
    if (/already registered|user already exists/i.test(message)) throw new Error("\u8FD9\u4E2A\u90AE\u7BB1\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55");
    if (response.status === 404 || /relation .* does not exist|could not find the table/i.test(message)) throw new Error("\u4E91\u7AEF\u6570\u636E\u8868\u8FD8\u6CA1\u521B\u5EFA\uFF0C\u8BF7\u5148\u8FD0\u884C supabase/schema.sql");
    throw new Error(message || `\u4E91\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF08${response.status}\uFF09`);
  }
  return data;
}
async function validCloudSession() {
  if (!cloudSession) throw new Error("\u8BF7\u5148\u767B\u5F55\u4E91\u540C\u6B65\u8D26\u53F7");
  if (Number(cloudSession.expiresAt || 0) > Date.now() + 6e4) return cloudSession;
  if (!cloudSession.refresh_token) throw new Error("\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55");
  const refreshed = await cloudRequest("/auth/v1/token?grant_type=refresh_token", { method: "POST", session: null, body: { refresh_token: cloudSession.refresh_token } });
  cloudSession = { ...refreshed, expiresAt: Date.now() + Number(refreshed.expires_in || 3600) * 1e3 };
  saveCloudSession();
  return cloudSession;
}
function accountEmail() {
  var _a;
  return ((_a = cloudSession == null ? void 0 : cloudSession.user) == null ? void 0 : _a.email) || "";
}
function stateSnapshot(value = state) {
  return JSON.stringify({ ...initialState, ...value });
}
function cloudMeta() {
  try {
    return JSON.parse(localStorage.getItem(CLOUD_META_KEY) || "null");
  } catch {
    return null;
  }
}
function saveCloudMeta(updatedAt, snapshot = stateSnapshot()) {
  var _a;
  localStorage.setItem(CLOUD_META_KEY, JSON.stringify({ userId: (_a = cloudSession == null ? void 0 : cloudSession.user) == null ? void 0 : _a.id, updatedAt, snapshot }));
}
function hasLocalRecords() {
  return Boolean(state.profile || Object.values(state.entries || {}).some((items) => items == null ? void 0 : items.length) || Object.values(state.activities || {}).some((items) => items == null ? void 0 : items.length) || Object.keys(state.steps || {}).length || (state.customFoods || []).length || (state.weights || []).length);
}
function applyCloudState(remote) {
  applyingCloudData = true;
  state = { ...initialState, ...remote || {} };
  localStorage.setItem("fandian-state", JSON.stringify(state));
  applyingCloudData = false;
}
function scheduleCloudSync() {
  if (!cloudSession) return;
  clearTimeout(cloudTimer);
  cloudStatus = "\u6709\u66F4\u6539\uFF0C\u7B49\u5F85\u540C\u6B65";
  cloudTimer = setTimeout(() => syncCloudData(), 900);
}
async function uploadCloudState(session, updatedAt = null) {
  const snapshot = stateSnapshot();
  const payload = JSON.parse(snapshot);
  const rows = await cloudRequest("/rest/v1/fandian_user_data?on_conflict=user_id", {
    method: "POST",
    session,
    headers: { Prefer: "resolution=merge-duplicates,return=representation" },
    body: { user_id: session.user.id, data: payload, ...updatedAt ? { updated_at: updatedAt } : {} }
  });
  const row = Array.isArray(rows) ? rows[0] : rows;
  saveCloudMeta((row == null ? void 0 : row.updated_at) || (/* @__PURE__ */ new Date()).toISOString(), snapshot);
  cloudStatus = "\u5DF2\u540C\u6B65\u5230\u4E91\u7AEF";
  return snapshot;
}
async function syncCloudData({ manual = false } = {}) {
  if (!cloudSession || cloudBusy) return;
  cloudBusy = true;
  if (manual) cloudStatus = "\u6B63\u5728\u540C\u6B65\u2026";
  try {
    const session = await validCloudSession();
    const query = new URLSearchParams({ select: "data,updated_at", user_id: `eq.${session.user.id}` });
    const rows = await cloudRequest(`/rest/v1/fandian_user_data?${query}`, { session });
    const row = (rows == null ? void 0 : rows[0]) || null, meta = cloudMeta(), local = stateSnapshot();
    if (!row) {
      await uploadCloudState(session);
    } else {
      const remoteState = { ...initialState, ...row.data }, remote = stateSnapshot(remoteState);
      const sameAccount = (meta == null ? void 0 : meta.userId) === session.user.id;
      const localChanged = sameAccount && meta.snapshot !== local;
      const cloudChanged = sameAccount && meta.updatedAt !== row.updated_at;
      if (sameAccount && localChanged && cloudChanged) {
        const useCloud = window.confirm("\u672C\u673A\u548C\u4E91\u7AEF\u90FD\u51FA\u73B0\u4E86\u65B0\u8BB0\u5F55\u3002\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4F7F\u7528\u4E91\u7AEF\u5185\u5BB9\u8986\u76D6\u672C\u673A\uFF1B\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u628A\u672C\u673A\u5185\u5BB9\u4E0A\u4F20\u5E76\u8986\u76D6\u4E91\u7AEF\u3002");
        if (useCloud) {
          applyCloudState(remoteState);
          saveCloudMeta(row.updated_at, remote);
          cloudStatus = "\u5DF2\u8F7D\u5165\u4E91\u7AEF\u8BB0\u5F55";
        } else await uploadCloudState(session, row.updated_at);
      } else if (sameAccount && localChanged) {
        await uploadCloudState(session, row.updated_at);
      } else if (sameAccount && cloudChanged) {
        applyCloudState(remoteState);
        saveCloudMeta(row.updated_at, remote);
        cloudStatus = "\u5DF2\u8F7D\u5165\u5176\u4ED6\u8BBE\u5907\u7684\u65B0\u8BB0\u5F55";
      } else if (sameAccount && !cloudChanged) {
        cloudStatus = "\u5DF2\u540C\u6B65\u5230\u4E91\u7AEF";
      } else if (!hasLocalRecords() || local === remote) {
        applyCloudState(remoteState);
        saveCloudMeta(row.updated_at, remote);
        cloudStatus = "\u5DF2\u8F7D\u5165\u4E91\u7AEF\u8BB0\u5F55";
      } else {
        const useCloud = window.confirm("\u8FD9\u53F0\u8BBE\u5907\u548C\u4E91\u7AEF\u90FD\u6709\u996E\u98DF\u8BB0\u5F55\u3002\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4E0B\u8F7D\u4E91\u7AEF\u5E76\u8986\u76D6\u672C\u673A\uFF1B\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4FDD\u7559\u672C\u673A\u5E76\u4E0A\u4F20\u5230\u4E91\u7AEF\u3002");
        if (useCloud) {
          applyCloudState(remoteState);
          saveCloudMeta(row.updated_at, remote);
          cloudStatus = "\u5DF2\u8F7D\u5165\u4E91\u7AEF\u8BB0\u5F55";
        } else await uploadCloudState(session, row.updated_at);
      }
    }
  } catch (error) {
    cloudStatus = error.message || "\u4E91\u7AEF\u540C\u6B65\u5931\u8D25";
    if (manual) showToast(cloudStatus);
  } finally {
    cloudBusy = false;
    if (activeTab === "profile") render();
    else if (cloudStatus === "\u5DF2\u8F7D\u5165\u4E91\u7AEF\u8BB0\u5F55") render();
  }
}
function cloudFormValues() {
  var _a, _b2;
  return { email: ((_a = document.getElementById("cloudEmail")) == null ? void 0 : _a.value.trim()) || "", password: ((_b2 = document.getElementById("cloudPassword")) == null ? void 0 : _b2.value) || "" };
}
async function cloudSignUp() {
  const { email, password } = cloudFormValues();
  if (!email || !email.includes("@")) return showToast("\u8BF7\u586B\u5199\u6709\u6548\u90AE\u7BB1");
  if (password.length < 6) return showToast("\u5BC6\u7801\u81F3\u5C11\u9700\u8981 6 \u4F4D");
  cloudBusy = true;
  cloudStatus = "\u6B63\u5728\u521B\u5EFA\u8D26\u53F7\u2026";
  render();
  try {
    const redirectTo = `${location.origin}${location.pathname}`;
    const data = await cloudRequest(`/auth/v1/signup?redirect_to=${encodeURIComponent(redirectTo)}`, { method: "POST", session: null, body: { email, password } });
    if (!data.access_token) {
      cloudStatus = "\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u67E5\u6536\u90AE\u7BB1\u5B8C\u6210\u9A8C\u8BC1\u540E\u767B\u5F55";
      showToast("\u6CE8\u518C\u6210\u529F\uFF0C\u8BF7\u67E5\u6536\u90AE\u7BB1\u9A8C\u8BC1");
    } else {
      cloudSession = { ...data, expiresAt: Date.now() + Number(data.expires_in || 3600) * 1e3 };
      saveCloudSession();
      cloudStatus = "\u8D26\u53F7\u5DF2\u521B\u5EFA";
      cloudBusy = false;
      await syncCloudData();
    }
  } catch (error) {
    cloudStatus = error.message;
    showToast(cloudStatus);
  } finally {
    cloudBusy = false;
    render();
  }
}
async function cloudSignIn() {
  const { email, password } = cloudFormValues();
  if (!email || !password) return showToast("\u8BF7\u8F93\u5165\u90AE\u7BB1\u548C\u5BC6\u7801");
  cloudBusy = true;
  cloudStatus = "\u6B63\u5728\u767B\u5F55\u2026";
  render();
  try {
    const data = await cloudRequest("/auth/v1/token?grant_type=password", { method: "POST", session: null, body: { email, password } });
    cloudSession = { ...data, expiresAt: Date.now() + Number(data.expires_in || 3600) * 1e3 };
    saveCloudSession();
    cloudStatus = "\u767B\u5F55\u6210\u529F";
    cloudBusy = false;
    await syncCloudData();
  } catch (error) {
    cloudStatus = error.message;
    showToast(cloudStatus);
  } finally {
    cloudBusy = false;
    render();
  }
}
async function cloudSignOut() {
  if (cloudSession == null ? void 0 : cloudSession.access_token) cloudRequest("/auth/v1/logout", { method: "POST" }).catch(() => {
  });
  cloudSession = null;
  saveCloudSession();
  localStorage.removeItem(CLOUD_META_KEY);
  cloudStatus = "\u5DF2\u9000\u51FA\u4E91\u540C\u6B65";
  render();
  showToast("\u5DF2\u9000\u51FA\u4E91\u540C\u6B65\uFF0C\u5F53\u524D\u8BBE\u5907\u8BB0\u5F55\u4ECD\u4FDD\u7559");
}
function allFoods() {
  return [...FOOD_SEED, ...state.customFoods || []];
}
function esc(s) {
  return String(s != null ? s : "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function fmt(n, d = 0) {
  return Number(n || 0).toLocaleString("zh-CN", { maximumFractionDigits: d, minimumFractionDigits: d });
}
function foodCountUnit(food) {
  return food.u === "\u4E2A" || food.u === "\u74E3" ? food.u : null;
}
function foodAmountGrams(food, amount) {
  return Number(amount) * (foodCountUnit(food) ? Number(food.g) : 1);
}
function entryAmountLabel(entry) {
  if (entry.unit === "\u6BEB\u5347") return `${fmt(entry.grams)} \u6BEB\u5347`;
  if ((entry.unit === "\u4E2A" || entry.unit === "\u74E3") && Number(entry.quantity) > 0) {
    const quantity = Number(entry.quantity);
    return `${fmt(quantity, Number.isInteger(quantity) ? 0 : 1)} ${entry.unit}\uFF08\u7EA6 ${fmt(entry.grams)} \u514B\uFF09`;
  }
  return `${fmt(entry.grams)} \u514B`;
}
function byDate(date = selectedDate) {
  return state.entries[date] || [];
}
function activitiesByDate(date = selectedDate) {
  return (state.activities || {})[date] || [];
}
function activityBurn(date = selectedDate) {
  var _a, _b2;
  return movement((_a = state.steps) == null ? void 0 : _a[date], activitiesByDate(date), (_b2 = state.profile) == null ? void 0 : _b2.weight).total;
}
function exerciseCalories(met, minutes, weight = ((_a) => (_a = state.profile) == null ? void 0 : _a.weight)()) {
  return Math.round(Math.max(0, (Number(met) - 1) * 3.5 * Number(weight || 0) / 200 * Number(minutes || 0)));
}
function sums(items) {
  return items.reduce((a, x) => ({ k: a.k + x.k, p: a.p + x.p, f: a.f + x.f, c: a.c + x.c }), { k: 0, p: 0, f: 0, c: 0 });
}
function calcPlan(profile = state.profile) {
  if (!profile || Number(profile.age) < 18) return null;
  const w = Number(profile.weight), h = Number(profile.height), age = Number(profile.age);
  const base = 10 * w + 6.25 * h - 5 * age + (profile.sex === "\u7537" ? 5 : profile.sex === "\u5973" ? -161 : -78);
  const factors = { low: 1.2, light: 1.375, moderate: 1.55, high: 1.725 };
  const maintenance = base * (factors[profile.activity] || 1.2);
  let target = maintenance, note = "\u6309\u5F53\u524D\u8D44\u6599\u4F30\u7B97\u7EF4\u6301\u70ED\u91CF";
  if (profile.goal === "\u51CF\u8102") {
    const bmi = w / (h / 100) ** 2;
    if (bmi < 18.5) note = "\u5F53\u524D BMI \u504F\u4F4E\uFF0C\u4E0D\u5EFA\u8BAE\u81EA\u52A8\u8BBE\u7F6E\u51CF\u8102\u7F3A\u53E3";
    else {
      target = maintenance - 300;
      note = "\u51CF\u8102\u53C2\u8003\uFF1A\u6BD4\u4F30\u7B97\u7EF4\u6301\u91CF\u5C11\u7EA6 300 \u5343\u5361";
    }
  }
  if (profile.goal === "\u589E\u808C") {
    target = maintenance + 200;
    note = "\u589E\u808C\u53C2\u8003\uFF1A\u6BD4\u4F30\u7B97\u7EF4\u6301\u91CF\u591A\u7EA6 200 \u5343\u5361";
  }
  target = Math.max(0, target);
  const protein = Math.max(45, w * (profile.goal === "\u589E\u808C" ? 1.6 : 1.3));
  const fat = target * 0.28 / 9;
  const carbs = Math.max(0, (target - protein * 4 - fat * 9) / 4);
  return { bmr: base, maintenance, target, protein, fat, carbs, note };
}
function bmiInfo(p) {
  const bmi = Number(p.weight) / (Number(p.height) / 100) ** 2;
  let label = "";
  if (Number(p.age) >= 20) label = bmi < 18.5 ? "\u504F\u4F4E" : bmi < 25 ? "\u9002\u4E2D" : bmi < 30 ? "\u504F\u9AD8" : "\u8F83\u9AD8";
  else if (Number(p.age) >= 18) label = "\u4EC5\u4F9B\u53C2\u8003";
  return { bmi, label };
}
function dateLabel(date) {
  const d = /* @__PURE__ */ new Date(date + "T12:00:00");
  return new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" }).format(d);
}
function shortWeek(date) {
  return new Intl.DateTimeFormat("zh-CN", { weekday: "short" }).format(/* @__PURE__ */ new Date(date + "T12:00:00"));
}
function recentFoodIds(limit = 8) {
  const entries = Object.values(state.entries || {}).reduce((a, b) => a.concat(b), []).filter((x) => x.foodId);
  entries.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  return [.../* @__PURE__ */ new Set([...state.recentFoods || [], ...entries.map((x) => x.foodId)])].slice(0, limit);
}
function visibleFoods() {
  const catalog = allFoods();
  const ordered = activeCategory === "\u6700\u8FD1" ? recentFoodIds().map((id) => catalog.find((f) => f.id === id)).filter(Boolean) : catalog;
  return ordered.filter((f) => (activeCategory === "\u5168\u90E8" || activeCategory === "\u6700\u8FD1" || f.cat === activeCategory) && (!searchText || f.name.toLowerCase().includes(searchText.toLowerCase())));
}
function setTab(tab) {
  if (!fandianGoingBack && tab !== activeTab) fandianTabHistory.push(activeTab);
  activeTab = tab;
  window.scrollTo(0, 0);
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  render();
}
// Christmas postcard scenes share the inline artwork in index.html.
function winterScene(tab, wide = false) {
  const snow = Array.from({length: 22}, (_, i) =>
    `<circle cx="${(i*47+8)%168}" cy="${(i*73+14)%121}" r="${i%3+1}" fill="#fff" opacity=".72"/>`).join("");
  return `<svg class="winter-scene${wide ? " wide-snow" : ""}" aria-hidden="true" focusable="false" viewBox="0 0 170 144">
    <g class="winter-flakes">${snow}</g>
    <path fill="#f6fffc" d="${wide ? "M-250 138Q-180 122-110 132T20 128Q60 109 95 120Q136 92 170 99T420 127V150H-250" : "M0 144Q52 111 95 120Q136 92 170 99V144Z"}"/>
    <use class="winter-character" href="#noel-${tab}"/>
    <path fill="#d8ebe8" d="${wide ? "M-250 143Q-160 116-70 136T24 137Q56 122 98 134Q136 141 170 125T420 140V150H-250Z" : "M0 144Q48 118 98 134Q136 141 170 125V144Z"}"/>
    <g class="winter-glow"><use href="#noel-star" transform="translate(17 36) scale(.65)"/><use href="#noel-star" transform="translate(147 16) scale(.48)"/></g>
  </svg>`;
}
function winterDecorate(root, tab) {
  if (!["home","foods","profile","activity"].includes(tab)) return;
  const heading = root.querySelector(".page-heading");
  if (heading) {
    heading.classList.add("winter-banner");
    heading.insertAdjacentHTML("beforeend", winterScene(tab));
  }
  const intro = root.querySelector(".intro-art");
  if (intro) intro.innerHTML = winterScene("profile", true);
}

function render() {
  var _a;
  document.getElementById("avatarLetter").textContent = (((_a = state.profile) == null ? void 0 : _a.name) || "\u6211").slice(0, 1);
  const root = document.getElementById("app");
  root.setAttribute("data-current-tab", activeTab);
  if (activeTab === "home") root.innerHTML = renderHome();
  if (activeTab === "foods") root.innerHTML = renderFoods();
  if (activeTab === "activity") root.innerHTML = renderActivity();
  if (activeTab === "profile") root.innerHTML = renderProfile();
  if (activeTab === "diagnostics") root.innerHTML = renderDiagnostics();
  winterDecorate(root, activeTab);
  bindView();
  showUpdateState();
  if (activeTab === "home") showPhotoStrip();
}
function renderDayPicker() {
  const base = /* @__PURE__ */ new Date(today() + "T12:00:00");
  const oldest = new Date(base);
  oldest.setDate(oldest.getDate() - 365);
  const minDate = `${oldest.getFullYear()}-${String(oldest.getMonth() + 1).padStart(2, "0")}-${String(oldest.getDate()).padStart(2, "0")}`;
  return `<section class="history-picker"><div class="history-picker-head"><strong>\u67E5\u770B\u65E5\u671F</strong><span>\u6700\u8FD1\u4E00\u5E74</span><input aria-label="\u9009\u62E9\u8BB0\u5F55\u65E5\u671F" type="date" min="${minDate}" max="${today()}" value="${selectedDate}" data-date-picker></div><div class="history-row">${Array.from({ length: 7 }, (_, i) => {
    const d = new Date(base);
    d.setDate(d.getDate() - (6 - i));
    const value = d.toISOString().slice(0, 10);
    return `<button class="day-button ${value === selectedDate ? "active" : ""}" data-date="${value}"><span>${value === today() ? "\u4ECA\u5929" : shortWeek(value)}</span><strong>${d.getDate()}</strong></button>`;
  }).join("")}</div><p class="note history-picker-note">\u53EF\u9009\u62E9 ${minDate} \u81F3 ${today()} \u7684\u996E\u98DF\u548C\u8FD0\u52A8\u8BB0\u5F55\u3002</p></section>`;
}
function renderHome() {
  var _a, _b2, _c, _d, _e, _f;
  if (!state.profile && !Object.values(state.entries || {}).some((items) => items == null ? void 0 : items.length)) return renderSetup();
  const entries = byDate(), total = sums(entries), plan = calcPlan(), burned = activityBurn(), net = total.k - burned;
  const target = (plan == null ? void 0 : plan.target) || 0, pct = target ? Math.min(total.k / target * 100, 100) : 0;
  const goalText = plan ? `${fmt(target)} kcal` : "\u672A\u8BBE\u7F6E";
  const macroTargets = plan ? { p: plan.protein, f: plan.fat, c: plan.carbs } : null;
  const macroNames = { p: "\u86CB\u767D\u8D28", c: "\u78B3\u6C34", f: "\u8102\u80AA" };
  const macroHtml = ["p", "c", "f"].map((key) => `<div class="macro-card"><div class="macro-head"><i class="macro-dot"></i>${macroNames[key]}</div><div class="macro-value">${fmt(total[key])}<small> / ${macroTargets ? fmt(macroTargets[key]) : "\u2014"} g</small></div><div class="macro-track"><div class="macro-fill" style="width:${macroTargets ? Math.min(total[key] / macroTargets[key] * 100, 100) : 0}%"></div></div></div>`).join("");
  const grouped = MEALS.map((meal) => ({ meal, items: entries.filter((x) => x.meal === meal) })).filter((x) => x.items.length);
  const greeting = Number((/* @__PURE__ */ new Date()).getHours()) < 11 ? "\u65E9\u4E0A\u597D" : Number((/* @__PURE__ */ new Date()).getHours()) < 17 ? "\u4E0B\u5348\u597D" : "\u665A\u4E0A\u597D";
  const bmi = state.profile ? bmiInfo(state.profile) : null;
  let status = Number((_a = state.profile) == null ? void 0 : _a.age) < 18 ? "\u672A\u6EE1 18 \u5C81\uFF0C\u6682\u4E0D\u751F\u6210\u6210\u4EBA\u70ED\u91CF\u76EE\u6807" : "\u4ECA\u5929\u521A\u5F00\u59CB\uFF0C\u6162\u6162\u8BB0\u5F55\u5C31\u597D";
  if (plan && total.k > target) status = `\u6BD4\u4ECA\u65E5\u53C2\u8003\u591A ${fmt(total.k - target)} \u5343\u5361`;
  else if (plan && total.k > target * 0.8) status = "\u63A5\u8FD1\u4ECA\u5929\u7684\u53C2\u8003\u6444\u5165\u91CF\u4E86";
  else if (entries.length) status = "\u8BB0\u5F55\u5F97\u4E0D\u9519\uFF0C\u6309\u81EA\u5DF1\u7684\u8282\u594F\u6765";
  return `<div class="page-heading"><div><div class="eyebrow">${greeting}\uFF0C${esc(((_b2 = state.profile) == null ? void 0 : _b2.name) || "\u4ECA\u5929\u4E5F\u7167\u987E\u597D\u81EA\u5DF1")}</div><h1>\u4ECA\u5929\u5403\u4E86\u4EC0\u4E48\uFF1F</h1><p>\u4E00\u9910\u4E00\u9910\u8BB0\uFF0C\u5FC3\u91CC\u66F4\u6709\u6570\u3002</p></div><div class="date-chip">${dateLabel(selectedDate).replace("\u661F\u671F", "\u5468")}</div></div>
    <div class="dashboard-layout"><div class="dashboard-main">
      <section class="card hero-card"><svg class="hero-plate" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="62" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="70" cy="70" r="48" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M42 80c12-22 27-28 48-28M50 91c11-14 26-18 42-18M53 66c4-13 13-21 24-25" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><ellipse cx="85" cy="88" rx="12" ry="7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><div class="hero-top"><div><div class="hero-label">\u4ECA\u65E5\u5DF2\u6444\u5165</div><div class="hero-calories">${fmt(total.k)}<small>\u5343\u5361</small></div></div><div class="hero-budget">${plan ? "\u53C2\u8003\u76EE\u6807" : "\u76EE\u6807"}<strong>${goalText}</strong></div></div><div class="calorie-track"><div class="calorie-fill" style="width:${pct}%"></div></div><div class="hero-foot"><span>${status}</span><span>${plan ? `${fmt(Math.max(0, target - total.k))} \u5343\u5361\u5269\u4F59` : Number((_c = state.profile) == null ? void 0 : _c.age) < 18 ? "\u53EF\u7EE7\u7EED\u8BB0\u5F55\u6444\u5165" : "\u5B8C\u5584\u8D44\u6599\u540E\u53EF\u4F30\u7B97"}</span></div></section>
      <div class="home-quick"><button type="button" class="home-quick-primary" data-action="goto-foods"><span class="quick-icon">＋</span><span><strong>记一餐</strong><small>搜索食物或拍照</small></span></button><button type="button" class="home-quick-secondary" data-action="goto-activity"><span class="quick-icon">↗</span><span><strong>记运动</strong><small>记录活动和步数</small></span></button></div>
      ${renderDayPicker()}
      <div class="energy-inline"><span>\u8FD0\u52A8\u6D88\u8017 <strong>${fmt(burned)} kcal</strong> \xB7 \u51C0\u6444\u5165 <strong>${fmt(net)} kcal</strong></span><button class="text-button" data-action="goto-activity">\uFF0B \u8BB0\u8FD0\u52A8</button></div>
      <div class="macro-grid">${macroHtml}</div>
      <div id="photoStrip" class="meal-strip"></div>
      <div class="section-heading"><h2>${selectedDate === today() ? "\u4ECA\u5929" : "\u5F53\u5929"}\u7684\u9910\u6B21</h2><button class="text-button" data-action="goto-foods">\uFF0B \u6DFB\u52A0\u98DF\u7269</button></div>
      ${grouped.length ? `<div class="meal-list">${grouped.map(({ meal, items }) => `<section class="card meal-group"><div class="meal-group-title"><span>${meal}</span><span>${fmt(sums(items).k)} kcal</span></div>${items.map((x, i) => `<div class="meal-entry"><div class="entry-emoji">${foodImage(x.foodId, x.name)}</div><div class="entry-info"><strong>${esc(x.name)}</strong><small>${entryAmountLabel(x)} \xB7 ${meal}</small></div><div class="entry-kcal">${fmt(x.k)} kcal</div><button class="delete-entry" aria-label="\u5220\u9664${esc(x.name)}" data-delete="${esc(x.id)}">\xD7</button></div>`).join("")}</section>`).join("")}</div>` : `<section class="card empty-card"><div class="empty-ill">\u{1F962}</div><strong>\u8FD8\u6CA1\u6709\u8BB0\u5F55\u8FD9\u4E00\u9910</strong><p>\u5403\u4E86\u4EC0\u4E48\u5C31\u8BB0\u4E0B\u6765\uFF0C\u4E0D\u7528\u8FFD\u6C42\u5B8C\u7F8E\u3002</p><div style="margin-top:13px"><button class="primary-button" data-action="goto-foods">\u8BB0\u4E0B\u7B2C\u4E00\u53E3</button></div></section>`}
      ${plan ? `<div class="recommendation"><strong>\u4ECA\u65E5\u5C0F\u7ED3</strong>${esc(plan.note)}\u3002\u8FD9\u4E9B\u6570\u5B57\u53EA\u662F\u4F30\u7B97\u53C2\u8003\uFF0C\u5916\u98DF\u505A\u6CD5\u548C\u4EFD\u91CF\u4F1A\u8BA9\u5B9E\u9645\u503C\u6709\u6240\u4E0D\u540C\u3002</div>` : ""}
    </div><aside class="dashboard-side">${!state.profile ? '<button class="secondary-button" data-action="edit-profile">\u5B8C\u5584\u8D44\u6599\u4E0E\u76EE\u6807</button>' : `<div class="section-heading" style="margin-top:0"><h2>\u8EAB\u4F53\u6570\u636E</h2><button class="text-button" data-action="edit-profile">\u7F16\u8F91</button></div><div class="stats-grid"><div class="stat-card"><span>\u8EAB\u9AD8</span><strong>${fmt((_d = state.profile) == null ? void 0 : _d.height)}<small> cm</small></strong></div><div class="stat-card"><span>\u4F53\u91CD</span><strong>${fmt((_e = state.profile) == null ? void 0 : _e.weight, 1)}<small> kg</small></strong></div><div class="stat-card"><span>BMI</span><strong>${fmt(bmi.bmi, 1)}<small>${bmi.label ? " \xB7 " + bmi.label : ""}</small></strong></div></div><p class="note">BMI \u662F\u7B5B\u67E5\u53C2\u8003\u503C\uFF0C\u4E0D\u76F4\u63A5\u4EE3\u8868\u4F53\u8102\u6216\u6574\u4F53\u5065\u5EB7\u72B6\u51B5\u3002${Number((_f = state.profile) == null ? void 0 : _f.age) < 20 ? "\u672A\u6EE1 20 \u5C81\u65F6\u9700\u7ED3\u5408\u5E74\u9F84\u548C\u6027\u522B\u767E\u5206\u4F4D\u89E3\u91CA\u3002" : ""}</p>`}</aside></div>`;
}
function renderSetup() {
  return `<section class="card setup-card"><div class="intro-art"><div class="intro-bowl">\u{1F957}</div></div><div class="eyebrow">\u6B22\u8FCE\u6765\u5230\u996D\u70B9</div><h2>\u5148\u8BA4\u8BC6\u4E00\u4E0B\u4F60\u7684\u65E5\u5E38</h2><p>\u586B\u597D\u8EAB\u4F53\u6570\u636E\u548C\u60F3\u8FBE\u6210\u7684\u76EE\u6807\uFF0C\u6211\u4F1A\u5E2E\u4F60\u4F30\u7B97 BMI \u4E0E\u6BCF\u65E5\u6444\u5165\u53C2\u8003\u3002\u540E\u9762\u60F3\u6539\u4E5F\u5F88\u65B9\u4FBF\u3002</p>${profileFormFields()}<div class="form-actions"><button class="primary-button wide-button" data-action="save-profile">\u5F00\u59CB\u8BB0\u5F55</button></div><p class="note">BMI \u548C\u70ED\u91CF\u76EE\u6807\u5C5E\u4E8E\u4F30\u7B97\u53C2\u8003\uFF0C\u4E0D\u80FD\u66FF\u4EE3\u4E13\u4E1A\u8BCA\u65AD\u6216\u8425\u517B\u5EFA\u8BAE\u3002</p></section>`;
}
function profileFormFields() {
  const p = state.profile || {};
  return `<div class="form-grid"><div class="field"><label for="pName">\u600E\u4E48\u79F0\u547C\u4F60</label><input id="pName" maxlength="20" placeholder="\u4F8B\u5982 \u5C0F\u6797" value="${esc(p.name || "")}"></div><div class="field"><label for="pSex">\u751F\u7406\u6027\u522B\uFF08\u7528\u4E8E\u4F30\u7B97\uFF09</label><select id="pSex"><option ${p.sex === "\u5973" ? "selected" : ""}>\u5973</option><option ${p.sex === "\u7537" ? "selected" : ""}>\u7537</option><option value="\u5176\u4ED6" ${p.sex === "\u5176\u4ED6" ? "selected" : ""}>\u5176\u4ED6 / \u4E0D\u6307\u5B9A</option></select></div><div class="field"><label for="pAge">\u5E74\u9F84</label><input id="pAge" type="number" min="10" max="100" inputmode="numeric" placeholder="\u5C81" value="${esc(p.age || "")}"></div><div class="field"><label for="pHeight">\u8EAB\u9AD8\uFF08\u5398\u7C73\uFF09</label><input id="pHeight" type="number" min="100" max="230" step="0.1" inputmode="decimal" placeholder="cm" value="${esc(p.height || "")}"></div><div class="field"><label for="pWeight">\u4F53\u91CD\uFF08\u516C\u65A4\uFF09</label><input id="pWeight" type="number" min="25" max="300" step="0.1" inputmode="decimal" placeholder="kg" value="${esc(p.weight || "")}"></div><div class="field"><label for="pActivity">\u5E73\u65F6\u6D3B\u52A8\u91CF</label><select id="pActivity"><option value="low" ${p.activity === "low" ? "selected" : ""}>\u4E45\u5750\u4E3A\u4E3B</option><option value="light" ${p.activity === "light" ? "selected" : ""}>\u8F7B\u6D3B\u52A8 / \u6BCF\u5468\u8FD0\u52A8 1\u20133 \u6B21</option><option value="moderate" ${p.activity === "moderate" ? "selected" : ""}>\u4E2D\u7B49\u6D3B\u52A8 / \u6BCF\u5468 3\u20135 \u6B21</option><option value="high" ${p.activity === "high" ? "selected" : ""}>\u9AD8\u6D3B\u52A8 / \u5927\u591A\u6570\u5929\u8FD0\u52A8</option></select></div><div class="field full"><label>\u76EE\u524D\u66F4\u60F3\u8FBE\u6210</label><div class="segmented">${["\u51CF\u8102", "\u589E\u808C", "\u4FDD\u6301\u4E0D\u53D8"].map((g) => `<button type="button" class="segment ${(p.goal || "\u4FDD\u6301\u4E0D\u53D8") === g ? "selected" : ""}" data-goal="${g}">${g}</button>`).join("")}</div></div></div>`;
}
function renderFoods() {
  const foods = visibleFoods();
  return `<div class="page-heading festive-food-heading"><div><div class="eyebrow">\u5403\u4E86\u5C31\u8BB0</div><h1>\u98DF\u7269\u6E05\u5355</h1><p>\u8BB0\u5F55\u5230 ${selectedDate === today() ? "\u4ECA\u5929" : selectedDate}</p></div><button class="secondary-button" data-action="add-custom">\uFF0B \u81EA\u5B9A\u4E49</button></div>
    ${photoActions()}
    <div class="search-wrap"><span class="search-icon">\u2315</span><input id="foodSearch" type="search" placeholder="\u641C\u7C73\u996D\u3001\u5976\u8336\u3001\u9178\u5976\u2026" value="${esc(searchText)}" autocomplete="off"><button class="search-clear" data-action="clear-search" style="${searchText ? "" : "display:none"}">\xD7</button></div>
    <div class="category-row">${CATEGORIES.map((c) => `<button class="category-chip ${activeCategory === c ? "active" : ""}" data-category="${c}">${c}</button>`).join("")}</div>
    <div class="food-list">${renderFoodCards(foods)}</div>`;
}
function renderFoodCards(foods) {
  if (foods.length) return foods.map((f) => {
    const unit = foodCountUnit(f);
    return `<article class="food-card"><div class="food-emoji">${foodImage(f.id, f.name, f.cat)}</div><div class="food-copy"><strong>${esc(f.name)}</strong><small>${esc(f.cat)} \xB7 ${unit ? `1 ${unit}\u7EA6 ${fmt(f.g)} \u514B\u53EF\u98DF\u90E8` : `\u5E38\u89C1\u4EFD\u91CF ${fmt(f.g)} \u514B`}</small></div><div class="food-energy"><span>${fmt(f.k * f.g / 100)}<small>kcal / ${unit || "\u4EFD"}</small></span><button class="add-food" aria-label="\u8BB0\u5F55${esc(f.name)}" data-food="${esc(f.id)}">\uFF0B</button></div></article>`;
  }).join("");
  if (activeCategory === "\u6700\u8FD1" && !searchText) return `<section class="card empty-card"><div class="empty-ill">\u21BB</div><strong>\u6700\u8FD1\u9009\u8FC7\u7684\u98DF\u7269\u4F1A\u653E\u5728\u8FD9\u91CC</strong><p>\u8BB0\u5F55\u98DF\u7269\u540E\uFF0C\u4F1A\u6309\u6700\u8FD1\u4F7F\u7528\u987A\u5E8F\u4FDD\u7559 8 \u79CD\u3002</p></section>`;
  return `<section class="card empty-card"><div class="empty-ill">\u{1F50E}</div><strong>\u6CA1\u6709\u627E\u5230\u8FD9\u4E2A\u98DF\u7269</strong><p>\u8BD5\u8BD5\u6362\u4E2A\u5173\u952E\u8BCD\uFF0C\u6216\u5F55\u5165\u5305\u88C5\u4E0A\u7684\u8425\u517B\u4FE1\u606F\u3002</p><div style="margin-top:12px"><button class="secondary-button" data-action="add-custom">\u6DFB\u52A0\u81EA\u5B9A\u4E49\u98DF\u7269</button></div></section>`;
}
function renderActivity() {
  var _a, _b2;
  if (!state.profile) return `<div class="page-heading"><div><h1>\u8FD0\u52A8\u6D88\u8017</h1><p>\u586B\u5199\u4F53\u91CD\u540E\u5373\u53EF\u628A\u6B65\u6570\u548C\u8FD0\u52A8\u65F6\u95F4\u6362\u7B97\u6210\u5343\u5361\u3002</p></div></div><section class="card"><button class="primary-button wide-button" data-action="edit-profile">\u586B\u5199\u8EAB\u4F53\u8D44\u6599</button></section>`;
  const intake = sums(byDate()).k, burned = activityBurn(), net = intake - burned, plan = calcPlan(), activities = activitiesByDate();
  const stepRecord = (_a = state.steps) == null ? void 0 : _a[selectedDate], nativeAvailable = Boolean((_b2 = window.FandianNativeBridge) == null ? void 0 : _b2.isNative);
  const reminderDefault = `${selectedDate}T18:00`;
  return `<div class="page-heading"><div><div class="eyebrow">\u6BCF\u65E5\u6D3B\u52A8\u8BB0\u5F55</div><h1>\u8FD0\u52A8\u6D88\u8017</h1><p>\u8BB0\u4E0B\u8FD0\u52A8\u65F6\u95F4\uFF0C\u67E5\u770B\u6444\u5165\u3001\u6D88\u8017\u548C\u51C0\u6444\u5165\u3002</p></div><div class="date-chip">${dateLabel(selectedDate).replace("\u661F\u671F", "\u5468")}</div></div>
    ${renderDayPicker()}
    <section class="energy-grid"><div class="energy-stat"><span>\u98DF\u7269\u6444\u5165</span><strong>${fmt(intake)}<small> kcal</small></strong></div><div class="energy-stat"><span>\u8FD0\u52A8\u6D88\u8017</span><strong>${fmt(burned)}<small> kcal</small></strong></div><div class="energy-stat"><span>\u51C0\u6444\u5165</span><strong>${fmt(net)}<small> kcal</small></strong></div></section>
    ${plan ? `<p class="energy-target">\u6BCF\u65E5\u6444\u5165\u76EE\u6807 ${fmt(plan.target)} kcal \xB7 \u6309\u996E\u98DF\u8BB0\u5F55\u8FD8\u5269 ${fmt(Math.max(0, plan.target - intake))} kcal</p>` : ""}
    ${stepPanel(stepRecord, nativeAvailable)}
    <section class="card exercise-form-card"><div class="section-heading" style="margin-top:0"><h2>\u8BB0\u4E00\u9879\u8FD0\u52A8</h2></div>
      <div class="form-grid"><div class="field"><label for="activityType">\u8FD0\u52A8\u7C7B\u578B</label><select id="activityType">${ACTIVITY_TYPES.map((x) => `<option value="${x.id}">${x.name}</option>`).join("")}</select></div><div class="field"><label for="activityMinutes">\u65F6\u957F\uFF08\u5206\u949F\uFF09</label><input id="activityMinutes" type="number" min="1" max="600" step="1" inputmode="numeric" value="30"></div><div class="field full" id="manualExerciseField" style="display:none"><label for="activityManualKcal">\u8FD0\u52A8\u6D88\u8017\uFF08\u5343\u5361\uFF09</label><input id="activityManualKcal" type="number" min="1" max="5000" inputmode="numeric" placeholder="\u586B\u5199\u624B\u8868\u6216\u8FD0\u52A8\u5668\u6750\u8BB0\u5F55"></div></div>
      <div class="exercise-preview" id="exercisePreview"></div><button class="primary-button wide-button" data-action="add-exercise">\u4FDD\u5B58\u8FD0\u52A8</button>
    </section>
    <section class="card calendar-sync-card"><div class="section-heading" style="margin:0 0 11px"><h2>\u6DFB\u52A0\u624B\u673A\u65E5\u5386\u63D0\u9192</h2></div><div class="field"><label for="calendarReminderAt">\u63D0\u9192\u65F6\u95F4</label><input id="calendarReminderAt" type="datetime-local" value="${reminderDefault}"></div><button class="secondary-button wide-button" style="margin-top:11px" data-action="add-calendar-reminder">\uFF0B \u6DFB\u52A0\u63D0\u9192</button><p class="note">\u53EA\u6DFB\u52A0\u4F60\u786E\u8BA4\u7684\u300C\u8BB0\u5F55\u996E\u98DF\u548C\u8FD0\u52A8\u300D\u63D0\u9192\uFF0C\u4E0D\u8BFB\u53D6\u624B\u673A\u91CC\u5DF2\u6709\u7684\u65E5\u7A0B\u3002</p></section>
    <div class="section-heading"><h2>\u5F53\u5929\u8FD0\u52A8\u8BB0\u5F55</h2><span class="note">${activities.length} \u9879</span></div>
    ${activities.length ? `<section class="card exercise-list">${activities.map((x) => `<div class="exercise-entry"><div class="exercise-symbol">\u2197</div><div class="entry-info"><strong>${esc(x.name)}</strong><small>${fmt(x.minutes)} \u5206\u949F${x.met ? ` \xB7 ${fmt(x.met, 1)} MET` : ""}</small></div><div class="entry-kcal">${fmt(x.kcal)} kcal</div><button class="delete-entry" aria-label="\u5220\u9664${esc(x.name)}" data-delete-exercise="${esc(x.id)}">\xD7</button></div>`).join("")}</section>` : `<section class="card empty-card"><div class="empty-ill">\u{1F3C3}</div><strong>\u8FD8\u6CA1\u6709\u624B\u52A8\u6DFB\u52A0\u7684\u8FD0\u52A8</strong><p>\u6709\u6D3B\u52A8\u5C31\u8BB0\u4E0B\u6765\uFF0C\u6D88\u8017\u70ED\u91CF\u4F1A\u8BA1\u5165\u5F53\u5929\u6C47\u603B\u3002</p></section>`}
    <p class="note" style="margin-top:12px">\u8FD0\u52A8\u6D88\u8017\u6839\u636E\u4F53\u91CD\u3001\u8FD0\u52A8\u7C7B\u578B\u548C\u65F6\u957F\u8BA1\u7B97\uFF1B\u201C\u5176\u4ED6\u8FD0\u52A8\u201D\u53EF\u76F4\u63A5\u586B\u5199\u8BBE\u5907\u663E\u793A\u7684\u70ED\u91CF\u3002</p>`;
}
function calendarEscape(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}
function calendarUtcDate(value) {
  return value.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
async function addCalendarReminder() {
  var _a;
  const value = (_a = document.getElementById("calendarReminderAt")) == null ? void 0 : _a.value;
  const startDate = new Date(value || "");
  if (!value || Number.isNaN(startDate.getTime())) return showToast("\u8BF7\u5148\u9009\u62E9\u6709\u6548\u7684\u63D0\u9192\u65F6\u95F4");
  const endDate = new Date(startDate.getTime() + 30 * 60 * 1e3), title = "\u996D\u70B9 \xB7 \u8BB0\u5F55\u996E\u98DF\u548C\u8FD0\u52A8";
  const nativeBridge = window.FandianNativeBridge;
  try {
    if (nativeBridge == null ? void 0 : nativeBridge.isNative) {
      await nativeBridge.createCalendarReminder({ title, startDate: startDate.getTime(), endDate: endDate.getTime() });
      showToast("\u5DF2\u6253\u5F00\u7CFB\u7EDF\u65E5\u5386\uFF0C\u8BF7\u786E\u8BA4\u4FDD\u5B58\u63D0\u9192");
      return;
    }
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Fandian//Meal Log//ZH-CN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:fandian-${selectedDate}-${Math.round(startDate.getTime() / 1e3)}@silencer3zz.github.io`,
      `DTSTAMP:${calendarUtcDate(/* @__PURE__ */ new Date())}`,
      `DTSTART:${calendarUtcDate(startDate)}`,
      `DTEND:${calendarUtcDate(endDate)}`,
      `SUMMARY:${calendarEscape(title)}`,
      `DESCRIPTION:${calendarEscape("\u6253\u5F00\u996D\u70B9\u8BB0\u5F55\u5F53\u5929\u7684\u996E\u98DF\u548C\u8FD0\u52A8\u3002")}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:\u996D\u70B9\u63D0\u9192",
      "TRIGGER:-PT10M",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" }), url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `\u996D\u70B9\u63D0\u9192-${selectedDate}.ics`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    showToast("\u65E5\u5386\u63D0\u9192\u5DF2\u5BFC\u51FA\uFF1B\u6253\u5F00\u6587\u4EF6\u540E\u6DFB\u52A0\u5230\u624B\u673A\u65E5\u5386");
  } catch (error) {
    showToast((error == null ? void 0 : error.message) || "\u6DFB\u52A0\u65E5\u5386\u63D0\u9192\u5931\u8D25");
  }
}
function updateExercisePreview() {
  var _a;
  const select = document.getElementById("activityType"), minutesInput = document.getElementById("activityMinutes"), preview = document.getElementById("exercisePreview");
  if (!select || !minutesInput || !preview) return;
  const type = ACTIVITY_TYPES.find((x) => x.id === select.value) || ACTIVITY_TYPES[0], minutes = Math.max(0, Number(minutesInput.value || 0)), manual = document.getElementById("activityManualKcal"), manualField = document.getElementById("manualExerciseField");
  if (manualField) manualField.style.display = type.id === "other" ? "grid" : "none";
  const kcal = type.id === "other" ? Number((manual == null ? void 0 : manual.value) || 0) : exerciseCalories(type.met, minutes);
  preview.innerHTML = `<span>\u672C\u6B21\u6D88\u8017</span><strong>${fmt(kcal)} kcal</strong>${type.id === "other" ? "" : `<small>${fmt((_a = state.profile) == null ? void 0 : _a.weight, 1)} kg \xD7 ${fmt(minutes)} \u5206\u949F</small>`}`;
}
function addExerciseFromForm() {
  var _a, _b2;
  const type = ACTIVITY_TYPES.find((x) => {
    var _a2;
    return x.id === ((_a2 = document.getElementById("activityType")) == null ? void 0 : _a2.value);
  }), minutes = Number(((_a = document.getElementById("activityMinutes")) == null ? void 0 : _a.value) || 0);
  if (!type || !minutes || minutes < 1 || minutes > 600) return showToast("\u8BF7\u8F93\u5165 1\u2013600 \u5206\u949F\u7684\u8FD0\u52A8\u65F6\u957F");
  const manual = Number(((_b2 = document.getElementById("activityManualKcal")) == null ? void 0 : _b2.value) || 0), kcal = type.id === "other" ? manual : exerciseCalories(type.met, minutes);
  if (!kcal || kcal < 1 || kcal > 5e3) return showToast(type.id === "other" ? "\u8BF7\u586B\u5199\u8FD0\u52A8\u6D88\u8017\u70ED\u91CF" : "\u8BF7\u5B8C\u5584\u4F53\u91CD\u8D44\u6599\u540E\u518D\u8BB0\u5F55\u8FD0\u52A8");
  const entry = { id: recordId(), type: type.id, name: type.name, minutes, kcal, met: type.met || 0, weight: Number(state.profile.weight), createdAt: (/* @__PURE__ */ new Date()).toISOString() };
  state.activities = state.activities || {};
  state.activities[selectedDate] = [...state.activities[selectedDate] || [], entry];
  save();
  render();
  showToast(`\u5DF2\u8BB0\u5F55 ${type.name} \xB7 ${fmt(kcal)} kcal`);
}
function renderCloudSyncCard() {
  var _a;
  const signedIn = Boolean((_a = cloudSession == null ? void 0 : cloudSession.user) == null ? void 0 : _a.id);
  return `<section class="card cloud-card"><div class="section-heading cloud-heading" style="margin-top:0"><div><div class="eyebrow">\u6362\u8BBE\u5907\u7EE7\u7EED\u8BB0\u5F55</div><h2>\u8D26\u53F7\u4E91\u540C\u6B65</h2></div><span class="cloud-status">${esc(cloudStatus)}</span></div>
    ${signedIn ? `<div class="cloud-account"><span>\u5F53\u524D\u8D26\u53F7</span><strong>${esc(accountEmail())}</strong></div><div class="cloud-actions"><button class="secondary-button" data-action="cloud-sync" ${cloudBusy ? "disabled" : ""}>\u21BB \u7ACB\u5373\u540C\u6B65</button><button class="text-button" data-action="cloud-logout">\u9000\u51FA\u8D26\u53F7</button></div>` : `<p class="cloud-description">\u7528\u540C\u4E00\u4E2A\u90AE\u7BB1\u8D26\u53F7\u767B\u5F55 iPhone \u548C\u5B89\u5353\uFF0C\u996E\u98DF\u3001\u8FD0\u52A8\u4E0E\u8EAB\u4F53\u8D44\u6599\u5C31\u80FD\u5728\u4E24\u53F0\u8BBE\u5907\u95F4\u540C\u6B65\u3002</p><div class="cloud-form"><div class="field"><label for="cloudEmail">\u90AE\u7BB1</label><input id="cloudEmail" type="email" autocomplete="email" placeholder="name@example.com"></div><div class="field"><label for="cloudPassword">\u5BC6\u7801</label><input id="cloudPassword" type="password" autocomplete="current-password" minlength="6" placeholder="\u81F3\u5C11 6 \u4F4D"></div></div><div class="cloud-actions"><button class="primary-button" data-action="cloud-login" ${cloudBusy ? "disabled" : ""}>\u767B\u5F55</button><button class="secondary-button" data-action="cloud-signup" ${cloudBusy ? "disabled" : ""}>\u6CE8\u518C\u5E76\u540C\u6B65</button></div>`}
    <p class="note cloud-note">\u672A\u767B\u5F55\u65F6\u6570\u636E\u53EA\u4FDD\u5B58\u5728\u672C\u673A\uFF1B\u767B\u5F55\u540E\uFF0C\u8D44\u6599\u548C\u996E\u98DF\u3001\u8FD0\u52A8\u8BB0\u5F55\u4F1A\u540C\u6B65\u5230\u4F60\u7684 Supabase \u9879\u76EE\uFF08\u4E1C\u4EAC\u533A\u57DF\uFF09\u3002\u9000\u51FA\u8D26\u53F7\u4E0D\u4F1A\u5220\u9664\u672C\u673A\u8BB0\u5F55\u3002</p></section>`;
}
let diagnosticEnabled = false;
let diagnosticEvents = [];
function diagnosticLog(value) {
  if (!diagnosticEnabled) return;
  diagnosticEvents.push(value);
  if (diagnosticEvents.length > 100) diagnosticEvents.shift();
}
function diagnosticTarget(element) {
  var _a;
  const b = (_a = element == null ? void 0 : element.closest) == null ? void 0 : _a.call(element, "button");
  if (!b) return null;
  if (b.hasAttribute("data-photo-tool")) return b.dataset.action === "photo" ? "\u62CD\u7167\u8BB0\u9910" : "\u7167\u7247\u56DE\u987E";
  if (b.hasAttribute("data-food")) return "\u98DF\u7269\u52A0\u53F7";
  if (b.hasAttribute("data-category")) return "\u98DF\u7269\u5206\u7C7B";
  if (b.hasAttribute("data-tab")) return "\u5E95\u90E8\u5BFC\u822A";
  if (b.hasAttribute("data-close-button") || b.classList.contains("modal-close")) return "\u5173\u95ED\u5F39\u7A97";
  if (b.hasAttribute("data-add-entry")) return "\u4FDD\u5B58\u98DF\u7269";
  return null;
}
for (const name of ["pointerdown", "pointerup", "click"]) {
  document.addEventListener(name, (e) => {
    const target = diagnosticTarget(e.target);
    if (!target || !diagnosticEnabled) return;
    diagnosticLog(target + " " + name);
    if (name === "click" && ["\u62CD\u7167\u8BB0\u9910", "\u7167\u7247\u56DE\u987E", "\u98DF\u7269\u52A0\u53F7"].includes(target)) {
      setTimeout(() => {
        const el = document.querySelector("#modalRoot .modal");
        if (!el) return diagnosticLog(target + " \u5F39\u7A97\u672A\u521B\u5EFA");
        const box = el.getBoundingClientRect(), style = getComputedStyle(el);
        const hit = document.elementFromPoint(Math.max(0, Math.min(innerWidth - 1, box.left + box.width / 2)), Math.max(0, Math.min(innerHeight - 1, box.top + Math.min(30, box.height / 2))));
        diagnosticLog(target + " \u5F39\u7A97\u5DF2\u521B\u5EFA " + (box.width > 0 && box.height > 0 && style.display !== "none" && style.visibility !== "hidden" ? "\u6709\u5C3A\u5BF8" : "\u4E0D\u53EF\u89C1") + (hit && (hit === el || el.contains(hit)) ? " \u53EF\u89E6\u8FBE" : " \u53EF\u80FD\u88AB\u906E\u6321"));
      }, 350);
    }
  }, true);
}
window.addEventListener("error", (e) => {
  if (!diagnosticEnabled) return;
  const file = String(e.filename || "").split("/").pop().split("?")[0];
  diagnosticLog("\u7A0B\u5E8F\u9519\u8BEF " + (["app.js", "meals.js", "native-bridge.bundle.js"].includes(file) ? file : "\u5176\u4ED6\u6587\u4EF6") + ":" + (Number(e.lineno) || 0));
});
window.addEventListener("unhandledrejection", () => diagnosticLog("\u5F02\u6B65\u64CD\u4F5C\u5931\u8D25"));
function diagnosticReport() {
  var _a, _b2;
  const ua = navigator.userAgent;
  const android = ((_a = ua.match(/Android [0-9.]+/)) == null ? void 0 : _a[0]) || "\u975E\u5B89\u5353";
  const engine = ((_b2 = ua.match(/(?:Chrome|Chromium)\/([0-9.]+)/)) == null ? void 0 : _b2[1]) || "\u672A\u77E5";
  const build = typeof webVersion === "number" && webVersion ? String(webVersion) : "\u5185\u7F6E\u6216\u7F51\u9875";
  return [
    "\u996D\u70B9\u64CD\u4F5C\u81EA\u68C0",
    "\u5B89\u5353\u7248\u672C " + android,
    "WebView " + engine,
    "\u7F51\u9875\u7248\u672C " + build,
    "\u5C4F\u5E55 " + innerWidth + "\xD7" + innerHeight,
    "\u8BCA\u65AD\u8BB0\u5F55 " + (diagnosticEnabled ? "\u8FDB\u884C\u4E2D" : "\u5DF2\u505C\u6B62"),
    ...diagnosticEvents
  ].join("\n");
}
function renderDiagnostics() {
  return `<div class="page-heading"><div><h1>\u64CD\u4F5C\u81EA\u68C0</h1><p>\u5E2E\u52A9\u6392\u67E5\u6309\u94AE\u6CA1\u6709\u53CD\u5E94\u7684\u95EE\u9898</p></div></div>
    <section class="card"><p class="note">\u5F00\u542F\u540E\uFF0C\u8FD4\u56DE\u95EE\u9898\u9875\u9762\u70B9\u51FB\u65E0\u53CD\u5E94\u7684\u6309\u94AE\uFF0C\u518D\u56DE\u5230\u8FD9\u91CC\u590D\u5236\u7ED3\u679C\u53D1\u7ED9\u6211\u3002\u53EA\u8BB0\u5F55\u6309\u94AE\u4E8B\u4EF6\u3001\u5F39\u7A97\u72B6\u6001\u53CA\u9519\u8BEF\u4F4D\u7F6E\uFF0C\u4E0D\u8BB0\u5F55\u98DF\u7269\u540D\u79F0\u3001\u8D26\u53F7\u3001\u8EAB\u4F53\u6570\u636E\u6216\u7167\u7247\u3002\u9000\u51FA\u5E94\u7528\u540E\u8BB0\u5F55\u6D88\u5931\u3002</p>
    <div class="meal-tools"><button class="primary-button" data-action="diagnostics-start">${diagnosticEnabled ? "\u91CD\u65B0\u5F00\u59CB" : "\u5F00\u59CB\u81EA\u68C0"}</button>
    <button class="secondary-button" data-action="diagnostics-stop">\u505C\u6B62\u8BB0\u5F55</button></div>
    <label for="diagnosticReport">\u81EA\u68C0\u7ED3\u679C</label><textarea id="diagnosticReport" readonly rows="12" style="width:100%;margin:10px 0;padding:10px;font-size:13px;border:1px solid #ccd8cd;border-radius:10px">${esc(diagnosticReport())}</textarea>
    <div class="meal-tools"><button class="primary-button" data-action="diagnostics-copy">\u590D\u5236\u7ED3\u679C</button><button class="secondary-button" data-action="diagnostics-return">\u8FD4\u56DE\u6211\u7684</button></div>
    <p id="diagnosticNotice" class="note" role="status"></p></section>`;
}
function startDiagnostic() {
  diagnosticEvents = [];
  diagnosticEnabled = true;
  diagnosticLog("\u5DF2\u5F00\u59CB");
  render();
  showToast("\u81EA\u68C0\u5DF2\u5F00\u542F\uFF0C\u8BF7\u53BB\u70B9\u51FB\u6709\u95EE\u9898\u7684\u6309\u94AE");
}
function stopDiagnostic() {
  diagnosticLog("\u5DF2\u505C\u6B62");
  diagnosticEnabled = false;
  render();
}
async function copyDiagnostic() {
  var _a;
  const field = document.getElementById("diagnosticReport");
  field.value = diagnosticReport();
  try {
    if (!((_a = navigator.clipboard) == null ? void 0 : _a.writeText)) throw Error();
    await navigator.clipboard.writeText(field.value);
    document.getElementById("diagnosticNotice").textContent = "\u5DF2\u590D\u5236\uFF0C\u53EF\u4EE5\u7C98\u8D34\u53D1\u9001\u3002";
  } catch {
    field.focus();
    field.select();
    document.getElementById("diagnosticNotice").textContent = "\u8BF7\u957F\u6309\u9009\u4E2D\u7684\u5185\u5BB9\u5E76\u590D\u5236\u3002";
  }
}
function renderProfile() {
  var _a, _b2;
  if (!state.profile) return `<div class="page-heading"><div><div class="eyebrow">\u8D44\u6599\u4E0E\u504F\u597D</div><h1>\u6211\u7684\u8BB0\u5F55</h1><p>\u767B\u5F55\u5DF2\u6709\u8D26\u53F7\u53EF\u4EE5\u6062\u590D\u5176\u4ED6\u8BBE\u5907\u4E0A\u7684\u8BB0\u5F55\u3002</p></div></div><button class="setting-row" data-action="diagnostics"><span>\u64CD\u4F5C\u81EA\u68C0</span><span>\u203A</span></button>${((_a = window.FandianNativeBridge) == null ? void 0 : _a.updates) ? '<button class="setting-row" data-action="check-web"><span>\u68C0\u67E5\u7F51\u9875\u66F4\u65B0</span><small></small></button>' : ""}${renderCloudSyncCard()}${renderSetup()}`;
  const p = state.profile, bmi = bmiInfo(p), plan = calcPlan();
  const goalLabels = { \u51CF\u8102: "\u6E29\u548C\u51CF\u8102", \u589E\u808C: "\u589E\u808C\u53C2\u8003", \u4FDD\u6301\u4E0D\u53D8: "\u7EF4\u6301\u73B0\u72B6" };
  return `<div class="page-heading"><div><div class="eyebrow">\u8D44\u6599\u4E0E\u504F\u597D</div><h1>\u6211\u7684\u8BB0\u5F55</h1><p>\u53EF\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u4E5F\u53EF\u767B\u5F55\u8D26\u53F7\u540C\u6B65\u5230\u5176\u4ED6\u8BBE\u5907\u3002</p></div></div>
    <section class="profile-banner"><div class="profile-avatar">${esc((p.name || "\u6211").slice(0, 1))}</div><div><h2>${esc(p.name || "\u996D\u53CB")}</h2><p>${fmt(p.age)} \u5C81 \xB7 ${esc(goalLabels[p.goal] || p.goal)}</p></div></section>
    ${renderCloudSyncCard()}
    <section class="card body-data-actions"><div><strong>\u6E05\u9664\u8EAB\u4F53\u6570\u636E</strong><p class="note">\u6E05\u9664\u4E2A\u4EBA\u8EAB\u4F53\u8D44\u6599\u548C\u4F53\u91CD\u8BB0\u5F55\uFF0C\u4E0D\u5F71\u54CD\u996E\u98DF\u3001\u8FD0\u52A8\u6216\u6B65\u6570\u3002</p></div><button class="secondary-button" data-action="clear-body-data">\u6E05\u9664</button></section>
    <div class="stats-grid"><div class="stat-card"><span>\u8EAB\u9AD8</span><strong>${fmt(p.height)}<small> cm</small></strong></div><div class="stat-card"><span>\u4F53\u91CD</span><strong>${fmt(p.weight, 1)}<small> kg</small></strong></div><div class="stat-card"><span>BMI</span><strong>${fmt(bmi.bmi, 1)}<small>${bmi.label ? " \xB7 " + bmi.label : ""}</small></strong></div></div>
    ${plan ? `<div class="card" style="margin-top:11px"><div class="section-heading" style="margin:0 0 12px"><h2>\u6BCF\u65E5\u6444\u5165\u53C2\u8003</h2></div><div class="macro-value">${fmt(plan.target)} <small>\u5343\u5361 / \u5929</small></div><p class="note">\u4F30\u7B97\u7EF4\u6301\u91CF\u7EA6 ${fmt(plan.maintenance)} \u5343\u5361\u3002${esc(plan.note)}\u3002</p></div>` : `<div class="warning-box" style="margin-top:11px">\u672A\u6EE1 18 \u5C81\u4E0D\u81EA\u52A8\u751F\u6210\u6210\u4EBA\u70ED\u91CF\u76EE\u6807\u3002\u53EF\u4EE5\u7EE7\u7EED\u8BB0\u5F55\u996E\u98DF\uFF1B\u5982\u9700\u4F53\u91CD\u7BA1\u7406\u8BA1\u5212\uFF0C\u8BF7\u548C\u76D1\u62A4\u4EBA\u53CA\u4E13\u4E1A\u4EBA\u5458\u4E00\u8D77\u5236\u5B9A\u3002</div>`}
    <div class="section-heading"><h2>\u6570\u636E\u4E0E\u8BBE\u7F6E</h2></div><div class="settings-list"><button class="setting-row" data-action="diagnostics"><span>\u64CD\u4F5C\u81EA\u68C0</span><span>\u203A</span></button><button class="setting-row" data-action="edit-profile"><span>\u4FEE\u6539\u8EAB\u4F53\u6570\u636E\u4E0E\u76EE\u6807</span><span>\u203A</span></button><button class="setting-row" data-action="add-custom"><span>\u6DFB\u52A0\u81EA\u5DF1\u7684\u98DF\u7269</span><span>\u203A</span></button><button class="setting-row" data-action="export"><span>\u5BFC\u51FA\u6570\u636E\u5907\u4EFD</span><span>\u2193</span></button><button class="setting-row" data-action="import"><span>\u5BFC\u5165\u6570\u636E\u5907\u4EFD</span><span>\u2191</span></button>${((_b2 = window.FandianNativeBridge) == null ? void 0 : _b2.updates) ? '<button class="setting-row" data-action="check-web"><span>\u68C0\u67E5\u7F51\u9875\u66F4\u65B0</span><small></small></button>' : ""}</div>
    <div class="recommendation"><strong>\u4F7F\u7528\u5C0F\u63D0\u793A</strong>BMI \u53EA\u662F\u7B5B\u67E5\u6307\u6807\uFF0C\u4E0D\u80FD\u5355\u72EC\u5224\u65AD\u5065\u5EB7\u3002\u98DF\u7269\u70ED\u91CF\u53D7\u54C1\u724C\u3001\u4EFD\u91CF\u548C\u505A\u6CD5\u5F71\u54CD\uFF0C\u8BB0\u5F55\u9002\u5408\u7528\u6765\u89C2\u5BDF\u8D8B\u52BF\uFF0C\u4E0D\u5FC5\u56E0\u4E3A\u67D0\u4E00\u9910\u8D85\u8FC7\u53C2\u8003\u503C\u800C\u7126\u8651\u3002</div>
    <p class="note" style="margin-top:15px">\u996E\u98DF\u3001\u8FD0\u52A8\u4E0E\u6B65\u6570\u4FDD\u5B58\u5728\u672C\u673A\uFF1B\u767B\u5F55\u8D26\u53F7\u540E\u4F1A\u540C\u6B65\u5230 Supabase\u3002<a href="privacy.html" target="_blank" rel="noopener">\u67E5\u770B\u9690\u79C1\u8BF4\u660E</a></p>`;
}
function bindView() {
  var _a, _b2, _c, _d;
  const search = document.getElementById("foodSearch");
  if (search) search.addEventListener("input", (e) => {
    searchText = e.target.value;
    const foods = visibleFoods();
    document.querySelector(".food-list").innerHTML = renderFoodCards(foods);
    document.querySelector(".search-clear").style.display = searchText ? "" : "none";
  });
  (_a = document.querySelector("[data-date-picker]")) == null ? void 0 : _a.addEventListener("change", (event) => {
    if (event.target.value) {
      selectedDate = event.target.value;
      render();
    }
  });
  (_b2 = document.getElementById("activityType")) == null ? void 0 : _b2.addEventListener("change", updateExercisePreview);
  (_c = document.getElementById("activityMinutes")) == null ? void 0 : _c.addEventListener("input", updateExercisePreview);
  (_d = document.getElementById("activityManualKcal")) == null ? void 0 : _d.addEventListener("input", updateExercisePreview);
  if (document.getElementById("activityType")) updateExercisePreview();
}
document.getElementById("app").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled || b.hasAttribute("data-photo-tool")) return;
  if (b.hasAttribute("data-date")) {
    selectedDate = b.dataset.date;
    render();
  } else if (b.hasAttribute("data-category")) {
    activeCategory = b.dataset.category;
    render();
  } else if (b.hasAttribute("data-food")) openFoodModal(b.dataset.food);
  else if (b.hasAttribute("data-delete")) {
    state.entries[selectedDate] = (state.entries[selectedDate] || []).filter((x) => x.id !== b.dataset.delete);
    save();
    render();
    showToast("\u5DF2\u5220\u9664\u8FD9\u6761\u8BB0\u5F55");
  } else if (b.hasAttribute("data-delete-exercise")) {
    state.activities[selectedDate] = (state.activities[selectedDate] || []).filter((x) => x.id !== b.dataset.deleteExercise);
    save();
    render();
    showToast("\u5DF2\u5220\u9664\u8FD0\u52A8\u8BB0\u5F55");
  } else if (b.hasAttribute("data-goal")) {
    document.getElementById("app").querySelectorAll("[data-goal]").forEach((x) => x.classList.remove("selected"));
    b.classList.add("selected");
  } else if (b.hasAttribute("data-action")) handleAction(b.dataset.action);
});
function handleAction(action) {
  var _a;
  if (action === "diagnostics") {
    setTab("diagnostics");
  }
  if (action === "diagnostics-start") startDiagnostic();
  if (action === "diagnostics-copy") copyDiagnostic();
  if (action === "diagnostics-stop") stopDiagnostic();
  if (action === "diagnostics-return") setTab("profile");
  if (action === "goto-foods") setTab("foods");
  if (action === "goto-activity") setTab("activity");
  if (action === "add-exercise") addExerciseFromForm();
  if (action === "step-edit") editSteps();
  if (action === "check-web") checkWeb(true);
  if (action === "sync-steps") syncPhoneSteps();
  if (action === "add-calendar-reminder") addCalendarReminder();
  if (action === "edit-profile") openProfileModal();
  if (action === "save-profile") saveProfileFromForm();
  if (action === "add-custom") openCustomFoodModal();
  if (action === "clear-search") {
    searchText = "";
    render();
    (_a = document.getElementById("foodSearch")) == null ? void 0 : _a.focus();
  }
  if (action === "export") exportData();
  if (action === "import") document.getElementById("importFile").click();
  if (action === "clear-body-data") clearBodyData();
  if (action === "cloud-signup") cloudSignUp();
  if (action === "cloud-login") cloudSignIn();
  if (action === "cloud-logout") cloudSignOut();
  if (action === "cloud-sync") syncCloudData({ manual: true });
}
function clearBodyData() {
  if (!window.confirm("\u786E\u5B9A\u6E05\u9664\u6027\u522B\u3001\u5E74\u9F84\u3001\u8EAB\u9AD8\u3001\u4F53\u91CD\u3001\u76EE\u6807\u548C\u4F53\u91CD\u8BB0\u5F55\u5417\uFF1F\u6B64\u64CD\u4F5C\u4F1A\u540C\u6B65\u5220\u9664\u4E91\u7AEF\u5BF9\u5E94\u6570\u636E\uFF0C\u4E14\u65E0\u6CD5\u64A4\u9500\u3002\u996E\u98DF\u3001\u8FD0\u52A8\u3001\u6B65\u6570\u8BB0\u5F55\u548C\u81EA\u5B9A\u4E49\u98DF\u7269\u4F1A\u4FDD\u7559\u3002")) return;
  state.profile = null;
  state.weights = [];
  localStorage.removeItem("fd-sensor");
  save();
  render();
  showToast(cloudSession ? "\u8BB0\u5F55\u5DF2\u6E05\u9664\uFF0C\u6B63\u5728\u540C\u6B65\u4E91\u7AEF" : "\u8BB0\u5F55\u5DF2\u4ECE\u672C\u673A\u6E05\u9664");
}
async function openBodyClearLink() {
  const confirmed = window.confirm("\u6B64\u94FE\u63A5\u4F1A\u6E05\u9664\u672C\u673A\u7684\u6027\u522B\u3001\u5E74\u9F84\u3001\u8EAB\u9AD8\u3001\u4F53\u91CD\u3001\u76EE\u6807\u548C\u4F53\u91CD\u8BB0\u5F55\u3002\u767B\u5F55\u4E91\u540C\u6B65\u65F6\u4E5F\u4F1A\u6E05\u9664\u4E91\u7AEF\u5BF9\u5E94\u6570\u636E\u3002\u996E\u98DF\u3001\u8FD0\u52A8\u548C\u6B65\u6570\u8BB0\u5F55\u4F1A\u4FDD\u7559\u3002\u7EE7\u7EED\u5417\uFF1F");
  if (!confirmed) return;
  if (cloudSession) await syncCloudData({ manual: true });
  state.profile = null;
  state.weights = [];
  save();
  activeTab = "home";
  setTab("home");
  if (cloudSession) await syncCloudData({ manual: true });
  showToast(cloudSession ? "\u8EAB\u4F53\u6570\u636E\u5DF2\u6E05\u9664\u5E76\u540C\u6B65" : "\u8EAB\u4F53\u6570\u636E\u5DF2\u6E05\u9664");
}
function readProfileForm() {
  var _a, _b2;
  const form = document.querySelector("#modalRoot .modal") || document.getElementById("app");
  const goal = ((_a = form.querySelector("[data-goal].selected")) == null ? void 0 : _a.dataset.goal) || ((_b2 = state.profile) == null ? void 0 : _b2.goal) || "\u4FDD\u6301\u4E0D\u53D8";
  return { name: form.querySelector("#pName").value.trim(), sex: form.querySelector("#pSex").value, age: Number(form.querySelector("#pAge").value), height: Number(form.querySelector("#pHeight").value), weight: Number(form.querySelector("#pWeight").value), activity: form.querySelector("#pActivity").value, goal };
}
function validateProfile(p) {
  if (!p.age || p.age < 10 || p.age > 100) return "\u5E74\u9F84\u8BF7\u586B\u5199 10\u2013100 \u5C81";
  if (!p.height || p.height < 100 || p.height > 230) return "\u8EAB\u9AD8\u8BF7\u586B\u5199 100\u2013230 \u5398\u7C73";
  if (!p.weight || p.weight < 25 || p.weight > 300) return "\u4F53\u91CD\u8BF7\u586B\u5199 25\u2013300 \u516C\u65A4";
  return "";
}
function saveProfileFromForm() {
  const p = readProfileForm(), err = validateProfile(p);
  if (err) return showToast(err);
  state.profile = p;
  state.weights = state.weights || [];
  state.weights.push({ date: today(), weight: p.weight });
  save();
  closeModal();
  render();
  showToast("\u8D44\u6599\u5DF2\u4FDD\u5B58");
}
function openProfileModal() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-backdrop" data-close><section class="modal" role="dialog" aria-modal="true" aria-label="\u4FEE\u6539\u4E2A\u4EBA\u8D44\u6599"><div class="modal-head"><div><div class="eyebrow">\u4F60\u7684\u8EAB\u4F53\u6570\u636E</div><h2>\u66F4\u65B0\u8D44\u6599</h2></div><button class="modal-close" data-close-button>\xD7</button></div>${profileFormFields()}<div class="form-actions"><button class="primary-button wide-button" data-save-profile>\u4FDD\u5B58\u8D44\u6599</button></div></section></div>`;
  document.querySelector("[data-save-profile]").addEventListener("click", saveProfileFromForm);
  document.querySelector("[data-close-button]").addEventListener("click", closeModal);
  document.querySelector(".modal-backdrop").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  const form = document.querySelector("#modalRoot .modal");
  form.querySelectorAll("[data-goal]").forEach((b) => b.addEventListener("click", () => {
    form.querySelectorAll("[data-goal]").forEach((x) => x.classList.remove("selected"));
    b.classList.add("selected");
  }));
}
function openFoodModal(foodId) {
  const food = allFoods().find((f) => f.id === foodId);
  if (!food) return;
  const unit = foodCountUnit(food), defaultAmount = unit ? 1 : food.g;
  const minAmount = unit === "\u4E2A" ? 0.5 : 1, maxAmount = unit ? 500 : 5e3;
  const hour = (/* @__PURE__ */ new Date()).getHours(), suggestedMeal = hour < 10 ? "\u65E9\u9910" : hour < 15 ? "\u5348\u9910" : hour < 18 ? "\u52A0\u9910" : "\u665A\u9910";
  document.getElementById("modalRoot").innerHTML = `<div class="modal-backdrop" data-close><section class="modal" role="dialog" aria-modal="true" aria-label="\u8BB0\u5F55${esc(food.name)}"><div class="modal-head"><div><div class="eyebrow">\u8BB0\u5F55\u5230 ${dateLabel(selectedDate).replace("\u661F\u671F", "\u5468")}</div></div><button class="modal-close" data-close-button>\xD7</button></div>
    <div class="food-modal-title"><div class="food-emoji">${foodImage(food.id, food.name, food.cat)}</div><div><h2>${esc(food.name)}</h2><p>${unit ? `1 ${unit}\u7EA6 ${fmt(food.g)} \u514B\u53EF\u98DF\u90E8 \xB7 ${fmt(food.k * food.g / 100)} \u5343\u5361` : `\u53C2\u8003\uFF1A\u6BCF 100 \u514B ${fmt(food.k)} \u5343\u5361`}</p></div></div>
    <div class="form-grid"><div class="field"><label for="foodAmount">\u5403\u4E86\u591A\u5C11\uFF08${unit || "\u514B"}\uFF09</label><input id="foodAmount" type="number" min="${minAmount}" max="${maxAmount}" step="${unit === "\u4E2A" ? ".5" : "1"}" inputmode="${unit === "\u74E3" ? "numeric" : "decimal"}" value="${defaultAmount}"></div><div class="field"><label for="foodMeal">\u9910\u6B21</label><select id="foodMeal">${MEALS.map((m) => `<option ${m === suggestedMeal ? "selected" : ""}>${m}</option>`).join("")}</select></div></div>
    <div class="nutrition-preview"><div><small>\u70ED\u91CF</small><strong id="previewK">\u2014 kcal</strong></div><div><small>\u86CB\u767D\u8D28</small><strong id="previewP">\u2014 g</strong></div><div><small>\u78B3\u6C34</small><strong id="previewC">\u2014 g</strong></div><div><small>\u8102\u80AA</small><strong id="previewF">\u2014 g</strong></div></div>
    <button class="primary-button wide-button" data-add-entry>\u52A0\u5165\u4ECA\u65E5\u8BB0\u5F55</button><p class="note" style="margin-bottom:0">${unit ? `\u6309\u6807\u51C6\u5927\u5C0F\u6362\u7B97\uFF0C\u6BCF${unit}\u7EA6 ${fmt(food.g)} \u514B\u53EF\u98DF\u90E8\u3002` : "\u53EF\u6309\u5305\u88C5\u6807\u7B7E\u6216\u79F0\u91CD\u7ED3\u679C\u8C03\u6574\u514B\u6570\uFF0C\u6570\u503C\u4F1A\u6309\u4EFD\u91CF\u6362\u7B97\u3002"}</p></section></div>`;
  const update = () => {
    const ratio = foodAmountGrams(food, document.getElementById("foodAmount").value || 0) / 100;
    document.getElementById("previewK").textContent = `${fmt(food.k * ratio)} kcal`;
    document.getElementById("previewP").textContent = `${fmt(food.p * ratio, 1)} g`;
    document.getElementById("previewC").textContent = `${fmt(food.c * ratio, 1)} g`;
    document.getElementById("previewF").textContent = `${fmt(food.f * ratio, 1)} g`;
  };
  update();
  document.getElementById("foodAmount").addEventListener("input", update);
  document.querySelector("[data-add-entry]").addEventListener("click", () => {
    const amount = Number(document.getElementById("foodAmount").value);
    if (!Number.isFinite(amount) || amount < minAmount || amount > maxAmount || unit === "\u74E3" && !Number.isInteger(amount) || unit === "\u4E2A" && !Number.isInteger(amount * 2)) return showToast(unit === "\u74E3" ? "\u8BF7\u8F93\u5165\u5B8C\u6574\u7684\u74E3\u6570" : unit === "\u4E2A" ? "\u8BF7\u8F93\u5165\u6574\u6570\u6216\u534A\u4E2A" : "\u8BF7\u586B\u5199\u6709\u6548\u4EFD\u91CF");
    const grams = foodAmountGrams(food, amount);
    const entry = mealEntry(food, grams, document.getElementById("foodMeal").value);
    const before = state;
    state = { ...state, entries: { ...state.entries, [selectedDate]: [...byDate(), entry] } };
    state.recentFoods = [food.id, ...(state.recentFoods || []).filter((id) => id !== food.id)].slice(0, 8);
    try {
      save();
    } catch {
      state = before;
      return showToast("\u672A\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u5B58\u50A8\u7A7A\u95F4");
    }
    closeModal();
    setTab("home");
    showToast(`\u5DF2\u8BB0\u4E0B ${food.name}`);
  });
  document.querySelector("[data-close-button]").addEventListener("click", closeModal);
  document.querySelector(".modal-backdrop").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
}
function openCustomFoodModal() {
  document.getElementById("modalRoot").innerHTML = `<div class="modal-backdrop" data-close><section class="modal" role="dialog" aria-modal="true" aria-label="\u6DFB\u52A0\u81EA\u5B9A\u4E49\u98DF\u7269"><div class="modal-head"><div><div class="eyebrow">\u6309\u5305\u88C5\u6216\u5E38\u5403\u505A\u6CD5\u5F55\u5165</div><h2>\u6DFB\u52A0\u81EA\u5B9A\u4E49\u98DF\u7269</h2></div><button class="modal-close" data-close-button>\xD7</button></div>
    <div class="form-grid"><div class="field full"><label for="cfName">\u98DF\u7269\u540D\u79F0</label><input id="cfName" maxlength="40" placeholder="\u4F8B\u5982\uFF1A\u67D0\u54C1\u724C\u8349\u8393\u9178\u5976"></div><div class="field"><label for="cfCat">\u5206\u7C7B</label><select id="cfCat">${CATEGORIES.filter((c) => c !== "\u5168\u90E8" && c !== "\u6700\u8FD1").map((c) => `<option>${c}</option>`).join("")}</select></div><div class="field"><label for="cfPortion">\u5E38\u89C1\u4EFD\u91CF\uFF08\u514B\uFF09</label><input id="cfPortion" type="number" min="1" value="100"></div><div class="field"><label for="cfK">\u70ED\u91CF / 100 \u514B</label><input id="cfK" type="number" min="0" max="1000" step=".1" inputmode="decimal" placeholder="\u5343\u5361"></div><div class="field"><label for="cfP">\u86CB\u767D\u8D28 / 100 \u514B</label><input id="cfP" type="number" min="0" step=".1" inputmode="decimal" value="0"></div><div class="field"><label for="cfC">\u78B3\u6C34 / 100 \u514B</label><input id="cfC" type="number" min="0" step=".1" inputmode="decimal" value="0"></div><div class="field"><label for="cfF">\u8102\u80AA / 100 \u514B</label><input id="cfF" type="number" min="0" step=".1" inputmode="decimal" value="0"></div></div>
    <div class="form-actions"><button class="primary-button wide-button" data-save-food>\u4FDD\u5B58\u98DF\u7269</button></div><p class="note">\u5982\u679C\u8425\u517B\u6807\u7B7E\u6309\u4E00\u74F6/\u4E00\u4EFD\u6807\u793A\uFF0C\u5148\u6309\u51C0\u542B\u91CF\u6362\u7B97\u5230\u6BCF 100 \u514B\uFF0C\u8BB0\u5F55\u4F1A\u66F4\u51C6\u786E\u3002</p></section></div>`;
  document.querySelector("[data-save-food]").addEventListener("click", () => {
    const name = document.getElementById("cfName").value.trim(), k = Number(document.getElementById("cfK").value), g = Number(document.getElementById("cfPortion").value);
    if (!name || !Number.isFinite(k) || !g || g <= 0) return showToast("\u8BF7\u586B\u5199\u540D\u79F0\u3001\u70ED\u91CF\u548C\u5E38\u89C1\u4EFD\u91CF");
    const f = { id: "custom-" + recordId(), name, cat: document.getElementById("cfCat").value, k, p: Number(document.getElementById("cfP").value || 0), c: Number(document.getElementById("cfC").value || 0), f: Number(document.getElementById("cfF").value || 0), g, e: "\u{1F37D}\uFE0F" };
    state.customFoods.push(f);
    save();
    closeModal();
    activeCategory = "\u5168\u90E8";
    searchText = "";
    render();
    showToast("\u81EA\u5B9A\u4E49\u98DF\u7269\u5DF2\u6DFB\u52A0");
  });
  document.querySelector("[data-close-button]").addEventListener("click", closeModal);
  document.querySelector(".modal-backdrop").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
}
function closeModal() {
  window.fandianModalHistory.length = 0;
  document.getElementById("modalRoot").innerHTML = "";
}
function showToast(message) {
  const t = document.getElementById("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2300);
}
function exportData() {
  const blob = new Blob([JSON.stringify({ app: "\u996D\u70B9", version: 1, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), ...state }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `\u996D\u70B9\u5907\u4EFD-${today()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("\u5907\u4EFD\u6587\u4EF6\u5DF2\u5BFC\u51FA");
}
document.querySelectorAll(".nav-item").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
document.getElementById("profileShortcut").addEventListener("click", () => setTab("profile"));
const importInput = document.createElement("input");
importInput.type = "file";
importInput.id = "importFile";
importInput.accept = "application/json,.json";
importInput.hidden = true;
document.body.append(importInput);
importInput.addEventListener("change", async (e) => {
  var _a;
  const file = (_a = e.target.files) == null ? void 0 : _a[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || typeof data !== "object" || !("entries" in data)) throw new Error("\u683C\u5F0F\u4E0D\u6B63\u786E");
    state = { ...initialState, ...data };
    save();
    render();
    showToast("\u5907\u4EFD\u5DF2\u5BFC\u5165");
  } catch {
    showToast("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4E2A\u5907\u4EFD\u6587\u4EF6");
  }
  importInput.value = "";
});
bindPhotoTools(document.getElementById("app"));
render();
const bodyClearLink = new URLSearchParams(location.search).get("reset") === "body";
if (bodyClearLink) {
  history.replaceState(null, "", location.pathname + location.hash);
  openBodyClearLink();
} else if (cloudSession) {
  cloudStatus = "\u6B63\u5728\u8FDE\u63A5\u4E91\u7AEF\u2026";
  syncCloudData();
}
window.addEventListener("online", () => {
  if (cloudSession) syncCloudData();
});
window.addEventListener("focus", () => {
  if (cloudSession) syncCloudData();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && cloudSession) syncCloudData();
});
startUpdates();
startPhotoRetention();
if (!((_b = window.FandianNativeBridge) == null ? void 0 : _b.isNative) && "serviceWorker" in navigator && location.protocol !== "file:") window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {
}));
let fandianLastBack = 0;
window.fandianHandleBack = function() {
  const root = document.getElementById("modalRoot");
  if (root.querySelector(".modal")) {
    root.innerHTML = "";
    const prior = window.fandianModalHistory.pop();
    if (prior) root.appendChild(prior);
    fandianLastBack = 0;
    return false;
  }
  if (fandianTabHistory.length) {
    fandianGoingBack = true;
    try { setTab(fandianTabHistory.pop()); } finally { fandianGoingBack = false; }
    fandianLastBack = 0;
    return false;
  }
  if (activeTab !== "home") { fandianGoingBack = true; try { setTab("home"); } finally { fandianGoingBack = false; } return false; }
  if (Date.now() - fandianLastBack < 2500) { fandianLastBack = 0; return true; }
  fandianLastBack = Date.now(); showToast("再按一次返回键退出"); return false;
};

// One snowfall layer survives navigation between tabs.
(function () {
  const sky = document.createElement("div");
  sky.className = "snowfall";
  sky.setAttribute("aria-hidden", "true");
  const count = Math.min(76, Math.max(32, Math.round(innerWidth / 10)));
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("i");
    const duration = 15 + Math.random() * 14;
    flake.style.left = ((i + Math.random()) / count * 100) + "%";
    flake.style.animationDuration = duration + "s";
    flake.style.animationDelay = -Math.random() * duration + "s";
    flake.style.setProperty("--drift", (Math.random() * 52 - 26) + "px");
    if (i % 4 === 0) flake.textContent = "❄";
    sky.appendChild(flake);
  }
  document.body.appendChild(sky);
})();
