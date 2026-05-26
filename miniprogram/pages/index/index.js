const stems = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const branches = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const elementMap = {
  甲: "木", 乙: "木", 寅: "木", 卯: "木",
  丙: "火", 丁: "火", 巳: "火", 午: "火",
  戊: "土", 己: "土", 辰: "土", 戌: "土", 丑: "土", 未: "土",
  庚: "金", 辛: "金", 申: "金", 酉: "金",
  壬: "水", 癸: "水", 子: "水", 亥: "水"
};

const herbMap = {
  平和: ["茉莉绿茶", "白桃", "枸杞", "玉米须水"],
  气虚: ["黄芪", "红枣", "桂花", "南瓜子"],
  阳虚: ["姜枣茶", "桂圆", "肉桂", "生姜"],
  阴虚: ["麦冬", "雪梨", "百合", "枸杞"],
  湿热: ["金银花", "青柠", "玉米须水", "薏米"],
  痰湿: ["陈皮", "乌龙茶", "山楂", "南瓜子"],
  气郁: ["玫瑰", "佛手柑", "薄荷", "陈皮"],
  血瘀: ["洛神花", "桑葚", "黑枸杞", "玫瑰"]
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
  黑枸杞: { price: 3.8, benefit: "花青素丰富，偏滋养明目寓意" }
};

const careText = {
  平和: "清润平衡，适合做日常轻养护",
  气虚: "益气醒神，帮助把日常精力慢慢托起来",
  阳虚: "温阳暖胃，适合怕冷和需要回暖的状态",
  阴虚: "滋阴润燥，适合口干烦热时的清润补水",
  湿热: "清利轻爽，减少厚重甜腻带来的负担感",
  痰湿: "理气化浊，适合困重和饭后昏沉的体感",
  气郁: "疏肝理气，让香气带动情绪舒展",
  血瘀: "活络焕色，用酸甜花果感带出流动感"
};

const elementLuck = {
  木: { color: "竹青", good: "生发创意、主动开场", avoid: "憋着不说、计划停滞" },
  火: { color: "朱砂红", good: "表达热情、点亮人缘", avoid: "急躁上头、熬夜过火" },
  土: { color: "山茶米", good: "稳定节奏、整理财务", avoid: "过甜过腻、拖延堆积" },
  金: { color: "月白", good: "做取舍、提升质感", avoid: "过度挑剔、冷场沉默" },
  水: { color: "玄蓝", good: "复盘沉淀、温柔沟通", avoid: "情绪内耗、冰饮过量" }
};

Page({
  data: {
    completed: false,
    form: {
      name: "林知夏",
      birthdate: "1996-04-18",
      birthplace: "上海",
      namingMode: "auto",
      customDrinkName: ""
    },
    birthTimes: [
      { label: "子时 23:00-00:59", value: 23 },
      { label: "丑时 01:00-02:59", value: 1 },
      { label: "寅时 03:00-04:59", value: 3 },
      { label: "卯时 05:00-06:59", value: 5 },
      { label: "辰时 07:00-08:59", value: 7 },
      { label: "巳时 09:00-10:59", value: 9 },
      { label: "午时 11:00-12:59", value: 11 },
      { label: "未时 13:00-14:59", value: 13 },
      { label: "申时 15:00-16:59", value: 15 },
      { label: "酉时 17:00-18:59", value: 17 },
      { label: "戌时 19:00-20:59", value: 19 },
      { label: "亥时 21:00-22:59", value: 21 }
    ],
    birthTimeIndex: 5,
    focusOptions: ["桃花与人缘", "财运与行动力", "专注与事业", "松弛与睡眠"],
    focusIndex: 0,
    mbti: { EI: "E", SN: "N", TF: "F", JP: "P" },
    constitutionQuestions: [
      { type: "气虚", text: "容易疲乏、气短", score: 0 },
      { type: "阳虚", text: "怕冷、手脚偏凉", score: 0 },
      { type: "阴虚", text: "口干咽燥、手心发热", score: 0 },
      { type: "湿热", text: "面部出油、口苦口黏", score: 0 },
      { type: "痰湿", text: "身体困重、容易水肿", score: 0 },
      { type: "气郁", text: "胸闷叹气、情绪憋闷", score: 0 },
      { type: "血瘀", text: "肤色暗沉、局部刺痛", score: 0 }
    ],
    plans: [
      { label: "单杯尝鲜 ¥19.9", value: "单杯尝鲜", price: 19.9 },
      { label: "3 日装 ¥49", value: "3日装", price: 49 },
      { label: "7 日装 ¥99", value: "7日装", price: 99 }
    ],
    planIndex: 0,
    sweetnessOptions: ["少糖", "微甜", "正常甜", "无糖"],
    sweetnessIndex: 1,
    profile: {},
    recipe: {
      drinkName: "本命草本饮",
      story: "生成后显示食药同源养护思路、东玄五行与西玄好运寓意。",
      ingredients: []
    },
    order: {
      receiver: "",
      phone: "",
      address: "",
      note: ""
    }
  },

  onLoad() {
    this.generateRecipe({ silent: true });
  },

  onInput(event) {
    this.setData({ [`form.${event.currentTarget.dataset.key}`]: event.detail.value });
  },

  onBirthdateChange(event) {
    this.setData({ "form.birthdate": event.detail.value });
  },

  onBirthtimeChange(event) {
    this.setData({ birthTimeIndex: Number(event.detail.value) });
  },

  onFocusChange(event) {
    this.setData({ focusIndex: Number(event.detail.value) });
  },

  onPlanChange(event) {
    this.setData({ planIndex: Number(event.detail.value) });
  },

  onSweetnessChange(event) {
    this.setData({ sweetnessIndex: Number(event.detail.value) });
  },

  onMbtiChange(event) {
    this.setData({ [`mbti.${event.currentTarget.dataset.key}`]: event.detail.value });
  },

  onNamingModeChange(event) {
    this.setData({ "form.namingMode": event.detail.value });
  },

  onConstitutionChange(event) {
    const type = event.currentTarget.dataset.type;
    const questions = this.data.constitutionQuestions.map((item) =>
      item.type === type ? { ...item, score: Number(event.detail.value) } : item
    );
    this.setData({ constitutionQuestions: questions });
  },

  onOrderInput(event) {
    this.setData({ [`order.${event.currentTarget.dataset.key}`]: event.detail.value });
  },

  editProfile() {
    this.setData({ completed: false });
  },

  generateRecipe(options = {}) {
    const profile = this.buildProfile();
    const ingredients = herbMap[profile.constitution].map((name) => ({
      name,
      price: ingredientMeta[name].price.toFixed(1),
      benefit: ingredientMeta[name].benefit
    }));
    const suffix = ["月光", "晨雾", "风铃", "蜜露", "星盐", "花火"][this.hash(profile.name + profile.baziText) % 6];
    const drinkName = this.data.form.namingMode === "manual" && this.data.form.customDrinkName
      ? this.data.form.customDrinkName
      : `${profile.name}的${suffix}${ingredients[0].name}`;

    this.setData({
      completed: !options.silent,
      profile,
      recipe: {
        drinkName,
        ingredients,
        story: `${careText[profile.constitution]}。以食药同源中药材做日常茶饮养护；东玄取八字五行补${profile.weakestElement}，西玄取${profile.zodiac}的好运寓意。`
      }
    });

    if (!options.silent) {
      wx.showToast({ title: "配方已生成", icon: "success" });
    }
  },

  async submitOrder() {
    const { order, recipe, profile, plans, planIndex, sweetnessOptions, sweetnessIndex } = this.data;
    if (!order.receiver || !order.phone || !order.address) {
      wx.showToast({ title: "请补全收货信息", icon: "none" });
      return;
    }

    wx.showLoading({ title: "提交中" });
    try {
      const result = await wx.cloud.callFunction({
        name: "createOrder",
        data: {
          profile,
          recipe,
          order,
          plan: plans[planIndex],
          sweetness: sweetnessOptions[sweetnessIndex]
        }
      });
      wx.hideLoading();
      wx.showModal({
        title: "订单已生成",
        content: `订单号：${result.result.orderNo}\n已自动推送代工厂接单。`,
        showCancel: false
      });
    } catch (error) {
      wx.hideLoading();
      wx.showToast({ title: "提交失败，请检查云开发配置", icon: "none" });
    }
  },

  buildProfile() {
    const date = new Date(`${this.data.form.birthdate}T00:00:00`);
    const bazi = this.getBazi(date, this.data.birthTimes[this.data.birthTimeIndex].value);
    const elements = this.summarizeElements(bazi);
    const constitution = this.assessConstitution();
    const weakestLuck = elementLuck[elements.weakest] || elementLuck.木;
    return {
      name: this.data.form.name || "你",
      birthdate: this.data.form.birthdate,
      birthplace: this.data.form.birthplace,
      zodiac: this.getZodiac(date.getMonth() + 1, date.getDate()),
      mbti: `${this.data.mbti.EI}${this.data.mbti.SN}${this.data.mbti.TF}${this.data.mbti.JP}`,
      baziText: `${bazi.year}年 ${bazi.month}月 ${bazi.day}日 ${bazi.hour}时`,
      constitution,
      weakestElement: elements.weakest,
      dailyGood: weakestLuck.good,
      dailyAvoid: weakestLuck.avoid,
      luckyColor: weakestLuck.color
    };
  },

  assessConstitution() {
    const ranked = [...this.data.constitutionQuestions].sort((a, b) => b.score - a.score);
    const total = this.data.constitutionQuestions.reduce((sum, item) => sum + item.score, 0);
    return ranked[0].score <= 1 && total <= 3 ? "平和" : ranked[0].type;
  },

  getZodiac(month, day) {
    const edge = [20, 19, 21, 20, 21, 22, 23, 23, 23, 24, 23, 22];
    const names = ["水瓶座", "双鱼座", "白羊座", "金牛座", "双子座", "巨蟹座", "狮子座", "处女座", "天秤座", "天蝎座", "射手座", "摩羯座"];
    return day < edge[month - 1] ? names[(month + 10) % 12] : names[(month + 11) % 12];
  },

  getBazi(date, hour) {
    const yearForPillar = date.getMonth() === 0 || (date.getMonth() === 1 && date.getDate() < 4) ? date.getFullYear() - 1 : date.getFullYear();
    const yearIndex = yearForPillar - 4;
    let monthOrder = date.getMonth() - 1;
    if (date.getDate() < 5) monthOrder -= 1;
    monthOrder = ((monthOrder % 12) + 12) % 12;
    const startStem = [2, 4, 6, 8, 0][((yearIndex % 10) + 10) % 10 % 5];
    const monthStem = (startStem + monthOrder) % 10;
    const monthBranch = (2 + monthOrder) % 12;
    const dayIndex = this.getJulianDay(date) - this.getJulianDay(new Date(1984, 1, 2));
    const hourBranch = Math.floor((Number(hour) + 1) / 2) % 12;
    const dayStem = ((dayIndex % 10) + 10) % 10;
    const hourStem = ((dayStem % 5) * 2 + hourBranch) % 10;
    return {
      year: this.ganzhi(yearIndex),
      month: `${stems[monthStem]}${branches[monthBranch]}`,
      day: this.ganzhi(dayIndex),
      hour: `${stems[hourStem]}${branches[hourBranch]}`
    };
  },

  ganzhi(index) {
    return `${stems[((index % 10) + 10) % 10]}${branches[((index % 12) + 12) % 12]}`;
  },

  getJulianDay(date) {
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
  },

  summarizeElements(pillars) {
    const counts = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
    Object.values(pillars).join("").split("").forEach((char) => {
      if (elementMap[char]) counts[elementMap[char]] += 1;
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return { strongest: sorted[0][0], weakest: sorted[sorted.length - 1][0], counts };
  },

  hash(text) {
    return Array.from(text).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  }
});
