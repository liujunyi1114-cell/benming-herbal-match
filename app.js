const solarTerms = [
  ["小寒", "温补、藏香、慢慢回暖", "winter"],
  ["大寒", "辛润、暖意、安稳落地", "winter"],
  ["立春", "青芽、舒展、微酸清甜", "spring"],
  ["雨水", "轻润、花香、柔和回甘", "spring"],
  ["惊蛰", "醒神、微辛、清亮开场", "spring"],
  ["春分", "平衡、花果、明快层次", "spring"],
  ["清明", "青绿、舒气、淡雅草香", "spring"],
  ["谷雨", "清润、舒展、微甜回甘", "spring"],
  ["立夏", "明亮、果香、轻盈生津", "summer"],
  ["小满", "清润、谷香、轻盈祛湿", "summer"],
  ["芒种", "醒脑、微苦、利落收束", "summer"],
  ["夏至", "清凉、荷香、酸甜平衡", "summer"],
  ["小暑", "解燥、沁凉、清甜不腻", "summer"],
  ["大暑", "鲜爽、薄荷、果酸提气", "summer"],
  ["立秋", "润白、梨香、温柔回甘", "autumn"],
  ["处暑", "清暑、桂花、柔软收心", "autumn"],
  ["白露", "润肺、蜜香、清澈尾调", "autumn"],
  ["秋分", "圆融、坚果、温润均衡", "autumn"],
  ["寒露", "暖润、姜香、绵长留香", "autumn"],
  ["霜降", "深甜、陈皮、安定收束", "autumn"],
  ["立冬", "温养、黑糖、厚实底味", "winter"],
  ["小雪", "暖香、桂圆、轻甜回暖", "winter"],
  ["大雪", "浓润、焙香、踏实陪伴", "winter"],
  ["冬至", "温补、枣香、圆满能量", "winter"],
];

const herbMap = {
  平和: ["茉莉绿茶", "白桃", "枸杞", "玉米须水"],
  气虚: ["黄芪", "红枣", "桂花", "南瓜子"],
  阳虚: ["姜枣茶", "桂圆", "肉桂", "生姜"],
  阴虚: ["麦冬", "雪梨", "百合", "枸杞"],
  湿热: ["金银花", "青柠", "玉米须水", "薏米"],
  痰湿: ["陈皮", "乌龙茶", "山楂", "南瓜子"],
  气郁: ["玫瑰", "佛手柑", "薄荷", "陈皮"],
  血瘀: ["洛神花", "桑葚", "黑枸杞", "玫瑰"],
};

const ingredientMeta = {
  茉莉绿茶: { price: 2.8, benefit: "清香醒神，适合作为轻盈茶底" },
  白桃: { price: 3.2, benefit: "增加果香甜感，降低草本涩感" },
  枸杞: { price: 2.2, benefit: "补肾明目，适合温和日常养护" },
  玉米须水: { price: 1.8, benefit: "利水消肿，适合水肿困重时的清爽底味" },
  黄芪: { price: 2.4, benefit: "益气固表，帮助提升日常精力感" },
  红枣: { price: 1.8, benefit: "养血和中，带来自然甜感" },
  桂花: { price: 2.2, benefit: "温润芳香，舒缓厚重口感" },
  南瓜子: { price: 2.0, benefit: "食药同源坚果香，偏利水与营养补充" },
  姜枣茶: { price: 3.5, benefit: "温中散寒，适合怕冷人群的暖饮基底" },
  桂圆: { price: 2.6, benefit: "甘温养心，适合做温润尾调" },
  肉桂: { price: 1.9, benefit: "温阳暖香，增加辛甜层次" },
  生姜: { price: 1.2, benefit: "温中驱寒，让饮品更有暖胃感" },
  麦冬: { price: 2.8, benefit: "养阴润燥，适合口干咽燥时的清润感" },
  雪梨: { price: 3.0, benefit: "润燥生津，让口感更清透" },
  百合: { price: 2.5, benefit: "润肺安神，适合夜间烦热和干燥感" },
  金银花: { price: 2.7, benefit: "清热轻爽，适合油腻厚重后的清口感" },
  青柠: { price: 1.5, benefit: "提酸醒味，减少甜腻感" },
  薏米: { price: 1.9, benefit: "食药同源祛湿思路，口感清淡" },
  陈皮: { price: 2.1, benefit: "理气化湿，帮助打开茶饮后调" },
  乌龙茶: { price: 2.6, benefit: "解腻提香，适合痰湿型清爽茶底" },
  山楂: { price: 1.6, benefit: "消食化滞，带来明亮酸感" },
  玫瑰: { price: 2.4, benefit: "疏肝理气，香气有助于情绪舒展" },
  佛手柑: { price: 2.8, benefit: "芳香理气，让饮品更有开阔感" },
  薄荷: { price: 1.3, benefit: "清凉醒神，适合做尾调提气" },
  洛神花: { price: 2.1, benefit: "酸润生津，适合做红润花果调" },
  桑葚: { price: 2.9, benefit: "滋阴养血，增加深色浆果风味" },
  黑枸杞: { price: 3.8, benefit: "花青素丰富，偏滋养明目寓意" },
};

const careText = {
  平和: "清润平衡，适合做日常轻养护",
  气虚: "益气醒神，帮助把日常精力慢慢托起来",
  阳虚: "温阳暖胃，适合怕冷和需要回暖的状态",
  阴虚: "滋阴润燥，适合口干烦热时的清润补水",
  湿热: "清利轻爽，减少厚重甜腻带来的负担感",
  痰湿: "理气化浊，适合困重和饭后昏沉的体感",
  气郁: "疏肝理气，让香气带动情绪舒展",
  血瘀: "活络焕色，用酸甜花果感带出流动感",
};

const stems = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const branches = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const elementMap = {
  甲: "木", 乙: "木", 寅: "木", 卯: "木",
  丙: "火", 丁: "火", 巳: "火", 午: "火",
  戊: "土", 己: "土", 辰: "土", 戌: "土", 丑: "土", 未: "土",
  庚: "金", 辛: "金", 申: "金", 酉: "金",
  壬: "水", 癸: "水", 子: "水", 亥: "水",
};

const elementLuck = {
  木: { color: "竹青", good: "生发创意、主动开场", avoid: "憋着不说、计划停滞" },
  火: { color: "朱砂红", good: "表达热情、点亮人缘", avoid: "急躁上头、熬夜过火" },
  土: { color: "山茶米", good: "稳定节奏、整理财务", avoid: "过甜过腻、拖延堆积" },
  金: { color: "月白", good: "做取舍、提升质感", avoid: "过度挑剔、冷场沉默" },
  水: { color: "玄蓝", good: "复盘沉淀、温柔沟通", avoid: "情绪内耗、冰饮过量" },
};

const gifts = {
  小满: ["艾草驱蚊香膏", "满 680 积分可换，随下一次订单寄出。"],
  芒种: ["五色好运红绳手链", "满 720 积分可换，适合作为夏日开运小礼。"],
  夏至: ["薄荷安神香囊", "满 680 积分可换，清凉醒神。"],
  立秋: ["桂花润燥香牌", "满 760 积分可换，节气更新寄出。"],
  冬至: ["姜枣暖身香囊", "满 760 积分可换，随冬季订单寄出。"],
};

const products = [
  {
    name: "中科稀苷三七人参精萃粉",
    category: "脑力营养",
    tags: ["人参", "三七", "特殊膳食"],
    price: "",
    fit: ["气虚", "血瘀"],
    summary: "资料中归入中科稀珍创新药食同源系列，适合做精力与循环支持方向展示。",
    benefits: "人参偏补气，三七偏活血化瘀；适合以“精力支持、气血流动感”为卖点做内容包装。",
    contraindications: "孕期、经期量多、出血倾向、正在服用抗凝药物者慎用；慢病用药人群先咨询专业人士。",
    source: "膳行天下产品信息汇总.docx / 中科产品简介",
  },
  {
    name: "植物源神经酸元宝枫籽油",
    category: "脑力营养",
    tags: ["元宝枫籽油", "神经酸", "油脂营养"],
    price: "",
    fit: ["平和", "气虚"],
    summary: "资料显示每粒含元宝枫籽油 400mg，并提示元宝枫籽油食用量不超过 3g/天。",
    benefits: "可做脑力营养、脂质营养与中老年健康管理方向的推荐。",
    contraindications: "油脂过敏、特殊疾病饮食限制、孕哺期及儿童使用前需咨询专业人士；注意每日摄入量。",
    source: "膳行天下产品信息汇总.docx / 中科稀珍集团及产品",
  },
  {
    name: "中科稀珍刺梨后生元",
    category: "肠道免疫",
    tags: ["刺梨", "后生元", "菊粉", "低聚木糖"],
    price: "",
    fit: ["湿热", "痰湿", "平和"],
    summary: "资料中出现菊粉、刺梨粉、低聚木糖、后生元、维生素 B1 等配方线索。",
    benefits: "适合肠道菌群、清爽代谢、膳食纤维补充与维生素支持场景。",
    contraindications: "肠易激、菊粉不耐受、腹胀明显者从小剂量开始；儿童、孕哺期请先咨询专业人士。",
    source: "膳行天下产品信息汇总.docx / 中科产品简介",
  },
  {
    name: "低 GI 营养餐包",
    category: "控糖代谢",
    tags: ["低GI", "营养餐包", "代谢管理"],
    price: "",
    fit: ["痰湿", "湿热", "平和"],
    summary: "资料中有低 GI 产品方案与营养餐包对 2 型糖尿病患者营养干预研究文件。",
    benefits: "适合控糖、体重管理、代谢健康与代餐型营养管理专区。",
    contraindications: "糖尿病患者不可自行替代药物；低血糖风险、肾病、孕期糖尿病人群需医生或营养师指导。",
    source: "膳行天下产品信息汇总.docx / 低GI产品方案",
  },
  {
    name: "欣速霖特殊膳食用食品",
    category: "特医特膳",
    tags: ["特殊膳食", "血糖健康", "营养支持"],
    price: "",
    fit: ["痰湿", "湿热"],
    summary: "桌面资料中出现欣速霖特殊膳食用食品宣介文件，适合作为特膳专区商品。",
    benefits: "适合血糖健康水平支持、营养补充与特殊膳食场景展示。",
    contraindications: "特殊医学/特殊膳食相关产品需严格按标签、适用人群和专业建议使用。",
    source: "膳行天下产品信息汇总.docx / 欣速霖特殊膳食用食品",
  },
  {
    name: "历山本草二十四节气茶",
    category: "草本茶饮",
    tags: ["节气茶", "本草", "文旅康养"],
    price: "",
    fit: ["平和", "气郁", "阴虚"],
    summary: "资料中有二十四节气茶、历山本草品牌手册和产品介绍。",
    benefits: "适合和本命草本饮联名：按节气更新风味、香气与礼品。",
    contraindications: "含茶、花草或药食同源成分者，孕哺期、儿童、过敏体质需先确认配料。",
    source: "膳行天下产品信息汇总.docx / 历山本草",
  },
  {
    name: "霍山石斛及茶叶系列",
    category: "草本茶饮",
    tags: ["石斛", "茶叶", "滋阴润燥"],
    price: "",
    fit: ["阴虚", "平和"],
    summary: "资料中有霍山石斛及茶叶价格表与石斛系列食疗小店文件。",
    benefits: "石斛常用于滋阴润燥语境，适合干燥、熬夜、口干人群的轻养护推荐。",
    contraindications: "脾胃虚寒、腹泻、孕哺期和慢病用药者需谨慎；价格待你确认后录入。",
    source: "膳行天下产品信息汇总.docx / 霍山石斛及茶叶",
  },
  {
    name: "青岛象宝宝健康食品系列",
    category: "肠道免疫",
    tags: ["家庭健康", "儿童营养", "健康食品"],
    price: "",
    fit: ["平和", "气虚"],
    summary: "资料中有品牌及产品简介、产品手卡，适合家庭健康和轻营养专区。",
    benefits: "适合做家庭健康、儿童/亲子营养方向的商城入口。",
    contraindications: "儿童营养品需按年龄段、配料、过敏原和标签建议选择。",
    source: "膳行天下产品信息汇总.docx / 青岛象宝宝健康食品",
  },
];

const siteShell = document.querySelector("#siteShell");
const profileForm = document.querySelector("#profileForm");
const namingMode = document.querySelector("#namingMode");
const customNameWrap = document.querySelector("#customNameWrap");
const solarTermName = document.querySelector("#solarTermName");
const solarTermMood = document.querySelector("#solarTermMood");
const seasonEyebrow = document.querySelector("#seasonEyebrow");
const drinkName = document.querySelector("#drinkName");
const drinkStory = document.querySelector("#drinkStory");
const profileSummary = document.querySelector("#profileSummary");
const ingredientGrid = document.querySelector("#ingredientGrid");
const giftTerm = document.querySelector("#giftTerm");
const giftName = document.querySelector("#giftName");
const giftDesc = document.querySelector("#giftDesc");
const orderUserName = document.querySelector("#orderUserName");
const planInput = document.querySelector("#planInput");
const orderPrice = document.querySelector("#orderPrice");
const supplementRecommend = document.querySelector("#supplementRecommend");
const productGrid = document.querySelector("#productGrid");
const productDialog = document.querySelector("#productDialog");
const dialogClose = document.querySelector("#dialogClose");
const dialogBody = document.querySelector("#dialogBody");

let currentProfile = {};
let activeCategory = "all";

function getTermIndex(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 5);
  const days = Math.max(0, Math.floor((date - start) / 86400000));
  return Math.floor(days / 15.2) % solarTerms.length;
}

function setupSeason() {
  const [term, mood, season] = solarTerms[getTermIndex()];
  solarTermName.textContent = term;
  solarTermMood.textContent = mood;
  seasonEyebrow.textContent = `今日节气 · ${term}`;
  siteShell.classList.add(`season-${season}`);
  const gift = gifts[term] || gifts.小满;
  giftTerm.textContent = `${term}节气礼`;
  giftName.textContent = gift[0];
  giftDesc.textContent = gift[1];
}

function hashText(text) {
  return Array.from(text).reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

function getZodiac(month, day) {
  const edge = [20, 19, 21, 20, 21, 22, 23, 23, 23, 24, 23, 22];
  const names = ["水瓶座", "双鱼座", "白羊座", "金牛座", "双子座", "巨蟹座", "狮子座", "处女座", "天秤座", "天蝎座", "射手座", "摩羯座"];
  return day < edge[month - 1] ? names[(month + 10) % 12] : names[(month + 11) % 12];
}

function getJulianDay(date) {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  const day = date.getDate();
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const a = Math.floor(year / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + b - 1524;
}

function ganzhi(index) {
  return `${stems[((index % 10) + 10) % 10]}${branches[((index % 12) + 12) % 12]}`;
}

function getBazi(date, hour) {
  const yearForPillar = date.getMonth() === 0 || (date.getMonth() === 1 && date.getDate() < 4) ? date.getFullYear() - 1 : date.getFullYear();
  const yearIndex = yearForPillar - 4;
  let monthOrder = date.getMonth() - 1;
  if (date.getDate() < 5) monthOrder -= 1;
  monthOrder = ((monthOrder % 12) + 12) % 12;
  const startStem = [2, 4, 6, 8, 0][((yearIndex % 10) + 10) % 10 % 5];
  const monthStem = (startStem + monthOrder) % 10;
  const monthBranch = (2 + monthOrder) % 12;
  const dayIndex = getJulianDay(date) - getJulianDay(new Date(1984, 1, 2));
  const hourBranch = Math.floor((Number(hour) + 1) / 2) % 12;
  const dayStem = ((dayIndex % 10) + 10) % 10;
  const hourStem = ((dayStem % 5) * 2 + hourBranch) % 10;
  return {
    year: ganzhi(yearIndex),
    month: `${stems[monthStem]}${branches[monthBranch]}`,
    day: ganzhi(dayIndex),
    hour: `${stems[hourStem]}${branches[hourBranch]}`,
  };
}

function summarizeElements(pillars) {
  const counts = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  Object.values(pillars).join("").split("").forEach((char) => {
    if (elementMap[char]) counts[elementMap[char]] += 1;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return { strongest: sorted[0][0], weakest: sorted[sorted.length - 1][0], counts };
}

function assessConstitution() {
  const rows = Array.from(document.querySelectorAll("#constitutionScales label")).map((label) => ({
    type: label.dataset.constitution,
    score: Number(label.querySelector("input").value),
  }));
  const ranked = rows.sort((a, b) => b.score - a.score);
  const total = rows.reduce((sum, item) => sum + item.score, 0);
  return ranked[0].score <= 1 && total <= 3 ? "平和" : ranked[0].type;
}

function buildProfile(formData) {
  const date = new Date(`${formData.get("birthdate")}T00:00:00`);
  const bazi = getBazi(date, formData.get("birthtime"));
  const elements = summarizeElements(bazi);
  const weakestLuck = elementLuck[elements.weakest] || elementLuck.木;
  return {
    name: formData.get("name").trim() || "你",
    zodiac: getZodiac(date.getMonth() + 1, date.getDate()),
    mbti: `${formData.get("qEI")}${formData.get("qSN")}${formData.get("qTF")}${formData.get("qJP")}`,
    baziText: `${bazi.year}年 ${bazi.month}月 ${bazi.day}日 ${bazi.hour}时`,
    constitution: assessConstitution(),
    weakestElement: elements.weakest,
    dailyGood: weakestLuck.good,
    dailyAvoid: weakestLuck.avoid,
    luckyColor: weakestLuck.color,
    focus: formData.get("focus"),
    mood: formData.get("mood"),
  };
}

function renderFormula(profile, formData) {
  const herbs = herbMap[profile.constitution] || herbMap.平和;
  const suffix = ["月光", "晨雾", "风铃", "蜜露", "星盐", "花火"][hashText(profile.name + profile.baziText) % 6];
  const customName = formData.get("customDrinkName")?.trim();
  const name = formData.get("namingMode") === "manual" && customName ? customName : `${profile.name}的${suffix}${herbs[0]}`;
  drinkName.textContent = name;
  drinkStory.textContent = `${careText[profile.constitution]}。以食药同源中药材做日常茶饮养护；东玄取八字五行补${profile.weakestElement}，西玄取${profile.zodiac}的好运寓意，今日宜${profile.dailyGood}，忌${profile.dailyAvoid}。`;
  profileSummary.innerHTML = [
    ["星座", profile.zodiac],
    ["MBTI", profile.mbti],
    ["八字命盘", profile.baziText],
    ["中医体质", profile.constitution],
    ["今日宜", profile.dailyGood],
    ["今日忌", profile.dailyAvoid],
    ["幸运色", profile.luckyColor],
    ["补益寓意", `五行补${profile.weakestElement}`],
  ].map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("");
  ingredientGrid.innerHTML = herbs.map((item) => {
    const detail = ingredientMeta[item];
    return `<article class="ingredient-card"><div><strong>${item}</strong><span>¥${detail.price.toFixed(1)}</span></div><p>${detail.benefit}</p></article>`;
  }).join("");
  orderUserName.textContent = profile.name;
}

function renderProducts() {
  const filtered = products.filter((product) => activeCategory === "all" || product.category === activeCategory);
  productGrid.innerHTML = filtered.map((product, index) => `
    <article class="product-card">
      <div class="product-tags">
        <span>${product.category}</span>
        ${product.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
      <h3>${product.name}</h3>
      <p>${product.summary}</p>
      <strong class="price">${product.price ? `¥${product.price}` : "价格待补"}</strong>
      <button class="ghost-button" data-product="${products.indexOf(product)}">查看功效与禁忌</button>
    </article>
  `).join("");
}

function updateRecommend() {
  const fit = products.filter((product) => product.fit.includes(currentProfile.constitution)).slice(0, 3);
  supplementRecommend.innerHTML = `<span>个性化推荐</span><strong>${currentProfile.constitution}体质：${fit.map((product) => product.name).join("、") || "优先选择轻养护基础营养产品"}。</strong>`;
}

function submitProfile(event) {
  event.preventDefault();
  const formData = new FormData(profileForm);
  currentProfile = buildProfile(formData);
  renderFormula(currentProfile, formData);
  updateRecommend();
}

function showProduct(index) {
  const product = products[index];
  dialogBody.innerHTML = `
    <span class="eyebrow">${product.category}</span>
    <h2>${product.name}</h2>
    <p>${product.summary}</p>
    <h3>主要功效信息</h3>
    <p>${product.benefits}</p>
    <h3>禁忌证 / 注意事项</h3>
    <p>${product.contraindications}</p>
    <h3>资料来源</h3>
    <p>${product.source}</p>
  `;
  productDialog.showModal();
}

profileForm.addEventListener("submit", submitProfile);
namingMode.addEventListener("change", () => {
  customNameWrap.classList.toggle("is-hidden", namingMode.value !== "manual");
});
planInput.addEventListener("change", () => {
  const price = planInput.selectedOptions[0].dataset.price;
  orderPrice.textContent = `¥${price}`;
});
document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});
productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (button) showProduct(Number(button.dataset.product));
});
dialogClose.addEventListener("click", () => productDialog.close());

setupSeason();
renderProducts();
submitProfile(new Event("submit"));
