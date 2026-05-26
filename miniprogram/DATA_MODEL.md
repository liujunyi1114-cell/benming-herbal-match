# 本命草本局小程序数据模型

## collections

### orders

```json
{
  "orderNo": "BM1770000000000",
  "profile": {
    "name": "林知夏",
    "birthdate": "1996-04-18",
    "birthplace": "上海",
    "zodiac": "白羊座",
    "mbti": "ENFP",
    "baziText": "丙子年 壬辰月 甲子日 己巳时",
    "constitution": "平和",
    "weakestElement": "水",
    "dailyGood": "复盘沉淀、温柔沟通",
    "dailyAvoid": "情绪内耗、冰饮过量",
    "luckyColor": "玄蓝"
  },
  "recipe": {
    "drinkName": "林知夏的月光茉莉绿茶",
    "story": "食药同源日常茶饮养护说明",
    "ingredients": [
      { "name": "枸杞", "price": "2.2", "benefit": "补肾明目，适合温和日常养护" }
    ]
  },
  "shipping": {
    "receiver": "收货人",
    "phone": "手机号",
    "address": "收货地址",
    "note": "忌口备注"
  },
  "plan": {
    "label": "单杯尝鲜 ¥19.9",
    "value": "单杯尝鲜",
    "price": 19.9
  },
  "sweetness": "微甜",
  "paymentStatus": "pending",
  "factoryStatus": "pending",
  "fulfillmentDeadline": "接单后 3 天内",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## 自动接单流程

1. 用户在小程序生成配方。
2. 用户填写收货信息并提交订单。
3. `createOrder` 云函数写入 `orders` 集合。
4. 支付接入后，应把推送代工厂动作移动到微信支付成功回调。
5. `pushFactoryOrder` 云函数将订单转成代工厂需要的格式。
6. 代工厂回传快递单号后，更新 `factoryStatus` 和物流字段。
