const cloud = require("wx-server-sdk");

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event) => {
  const orderNo = `BM${Date.now()}`;
  const now = new Date();
  const payload = {
    orderNo,
    profile: event.profile,
    recipe: event.recipe,
    shipping: event.order,
    plan: event.plan,
    sweetness: event.sweetness,
    paymentStatus: "pending",
    factoryStatus: "pending",
    fulfillmentDeadline: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
    createdAt: now,
    updatedAt: now
  };

  await db.collection("orders").add({ data: payload });

  // MVP: order is created first. In production, move this to the WeChat Pay success callback.
  await cloud.callFunction({
    name: "pushFactoryOrder",
    data: payload
  });

  return {
    orderNo,
    factoryStatus: "pushed"
  };
};
